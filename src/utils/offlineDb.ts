import { ChemicalProduct, GhsCategory } from '../types/chemical';

const DB_NAME = 'chem_safe_sman1mlg_db';
const DB_VERSION = 1;
const STORE_CHEMICALS = 'chemicals';
const STORE_CATEGORIES = 'ghs_categories';
const STORE_META = 'cache_meta';

export interface OfflineCacheSummary {
  cachedCount: number;
  cachedIds: string[];
  lastSyncedAt: string | null;
  allCached: boolean;
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB tidak tersedia pada peramban ini.'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_CHEMICALS)) {
        db.createObjectStore(STORE_CHEMICALS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_CATEGORIES)) {
        db.createObjectStore(STORE_CATEGORIES, { keyPath: 'code' });
      }
      if (!db.objectStoreNames.contains(STORE_META)) {
        db.createObjectStore(STORE_META, { keyPath: 'key' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Gagal membuka IndexedDB.'));
  });
}

export async function cacheChemicalRecord(chemical: ChemicalProduct): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction([STORE_CHEMICALS, STORE_META], 'readwrite');
      tx.objectStore(STORE_CHEMICALS).put({
        ...chemical,
        _cachedAt: new Date().toISOString(),
      });
      tx.objectStore(STORE_META).put({
        key: 'lastViewedAt',
        value: new Date().toISOString(),
      });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Fallback gracefully to localStorage tracking if IndexedDB is restricted
    try {
      const existing = JSON.parse(localStorage.getItem('chemsafe_cached_ids') || '[]') as string[];
      if (!existing.includes(chemical.id)) {
        localStorage.setItem('chemsafe_cached_ids', JSON.stringify([...existing, chemical.id]));
      }
    } catch {
      // Ignore storage quota errors
    }
  }
}

export async function cacheAllCatalogForOffline(
  chemicals: ChemicalProduct[],
  categories: GhsCategory[]
): Promise<OfflineCacheSummary> {
  const now = new Date().toISOString();
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction([STORE_CHEMICALS, STORE_CATEGORIES, STORE_META], 'readwrite');
      const chemStore = tx.objectStore(STORE_CHEMICALS);
      const catStore = tx.objectStore(STORE_CATEGORIES);
      const metaStore = tx.objectStore(STORE_META);

      for (const chem of chemicals) {
        chemStore.put({ ...chem, _cachedAt: now });
      }
      for (const cat of categories) {
        catStore.put(cat);
      }
      metaStore.put({ key: 'lastFullSync', value: now });
      metaStore.put({ key: 'allCachedCount', value: chemicals.length });

      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();

    return {
      cachedCount: chemicals.length,
      cachedIds: chemicals.map((c) => c.id),
      lastSyncedAt: now,
      allCached: true,
    };
  } catch {
    return {
      cachedCount: 0,
      cachedIds: [],
      lastSyncedAt: null,
      allCached: false,
    };
  }
}

export async function getCachedChemicalById(id: string): Promise<ChemicalProduct | null> {
  try {
    const db = await openDatabase();
    const record = await new Promise<ChemicalProduct | null>((resolve, reject) => {
      const tx = db.transaction(STORE_CHEMICALS, 'readonly');
      const req = tx.objectStore(STORE_CHEMICALS).get(id);
      req.onsuccess = () => resolve((req.result as ChemicalProduct | undefined) ?? null);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return record;
  } catch {
    return null;
  }
}

export async function getCacheSummary(totalCatalogCount: number): Promise<OfflineCacheSummary> {
  try {
    const db = await openDatabase();
    const result = await new Promise<OfflineCacheSummary>((resolve, reject) => {
      const tx = db.transaction([STORE_CHEMICALS, STORE_META], 'readonly');
      const keysReq = tx.objectStore(STORE_CHEMICALS).getAllKeys();
      const syncReq = tx.objectStore(STORE_META).get('lastFullSync');

      tx.oncomplete = () => {
        const cachedIds = (keysReq.result as string[]) || [];
        const syncMeta = syncReq.result as { key: string; value: string } | undefined;
        resolve({
          cachedCount: cachedIds.length,
          cachedIds,
          lastSyncedAt: syncMeta?.value ?? null,
          allCached: cachedIds.length >= totalCatalogCount && totalCatalogCount > 0,
        });
      };
      tx.onerror = () => reject(tx.error);
    });
    db.close();
    return result;
  } catch {
    return {
      cachedCount: 0,
      cachedIds: [],
      lastSyncedAt: null,
      allCached: false,
    };
  }
}
