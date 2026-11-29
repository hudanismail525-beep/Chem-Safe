import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  LayoutGrid,
  Table as TableIcon,
  AlertTriangle,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import { CHEMICALS } from '../data/chemicals';
import { GHS_CATEGORIES } from '../data/ghsCategories';
import { GhsCode, PhysicalForm } from '../types/chemical';
import { ChemicalCard } from '../components/ChemicalCard';
import { GHSPictogram } from '../components/GHSPictogram';
import { ChemicalFormula } from '../components/ChemicalFormula';
import { normalizeChemicalSearch } from '../utils/formatFormula';

type SortOption = 'name-asc' | 'name-desc' | 'hazards-desc';
type ViewMode = 'grid' | 'table';

const PHYSICAL_FORMS: Array<'Semua' | PhysicalForm> = [
  'Semua',
  'Cairan / Larutan',
  'Padatan / Serbuk',
  'Logam / Padatan Reaktif',
  'Alat Bantu & Indikator',
];

export const ChemicalListPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialQuery = searchParams.get('q') || '';
  const initialGhs = (searchParams.get('ghs') as GhsCode | 'Semua') || 'Semua';

  const [query, setQuery] = useState(initialQuery);
  const [selectedGhs, setSelectedGhs] = useState<GhsCode | 'Semua'>(initialGhs);
  const [selectedForm, setSelectedForm] = useState<'Semua' | PhysicalForm>('Semua');
  const [onlyVerification, setOnlyVerification] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('name-asc');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const handleGhsChange = (ghs: GhsCode | 'Semua') => {
    setSelectedGhs(ghs);
    const nextParams = new URLSearchParams(searchParams);
    if (ghs === 'Semua') nextParams.delete('ghs');
    else nextParams.set('ghs', ghs);
    setSearchParams(nextParams, { replace: true });
  };

  const handleQueryChange = (val: string) => {
    setQuery(val);
    const nextParams = new URLSearchParams(searchParams);
    if (!val.trim()) nextParams.delete('q');
    else nextParams.set('q', val);
    setSearchParams(nextParams, { replace: true });
  };

  const handleReset = () => {
    setQuery('');
    setSelectedGhs('Semua');
    setSelectedForm('Semua');
    setOnlyVerification(false);
    setSortBy('name-asc');
    setSearchParams({}, { replace: true });
  };

  const filteredChemicals = useMemo(() => {
    const q = normalizeChemicalSearch(query.trim());

    const filtered = CHEMICALS.filter((chem) => {
      if (selectedGhs !== 'Semua' && !chem.ghsCodes.includes(selectedGhs)) {
        return false;
      }
      if (selectedForm !== 'Semua' && chem.physicalForm !== selectedForm) {
        return false;
      }
      if (onlyVerification && !chem.needsVerification) {
        return false;
      }
      if (q) {
        const matchName = normalizeChemicalSearch(chem.name).includes(q);
        const matchFormula = normalizeChemicalSearch(chem.formula).includes(q);
        const matchForm = normalizeChemicalSearch(chem.concentrationOrForm).includes(q);
        if (!matchName && !matchFormula && !matchForm) {
          return false;
        }
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'name-asc') {
        return a.name.localeCompare(b.name, 'id');
      }
      if (sortBy === 'name-desc') {
        return b.name.localeCompare(a.name, 'id');
      }
      return b.ghsCodes.length - a.ghsCodes.length || a.name.localeCompare(b.name, 'id');
    });
  }, [query, selectedGhs, selectedForm, onlyVerification, sortBy]);

  const hasActiveFilter =
    query.trim() !== '' ||
    selectedGhs !== 'Semua' ||
    selectedForm !== 'Semua' ||
    onlyVerification;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-sky-700">
            Database Keselamatan Laboratorium Kimia SMAN 1 Malang
          </p>
          <h1 className="mt-1.5 text-3xl font-bold text-[#0F294A]">Daftar Bahan Kimia</h1>
          <p className="mt-2 text-sm text-slate-600 max-w-2xl">
            Cari berdasarkan nama bahan atau rumus kimia, saring menurut kategori simbol bahaya
            GHS maupun bentuk sediaan, dan buka detail prosedur keselamatannya.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 shrink-0 self-start">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              viewMode === 'grid'
                ? 'bg-[#0F294A] text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Kartu</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('table')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              viewMode === 'table'
                ? 'bg-[#0F294A] text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <TableIcon className="w-3.5 h-3.5" />
            <span>Tabel</span>
          </button>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          {/* Search Input */}
          <div className="md:col-span-5">
            <label htmlFor="chem-search" className="block text-xs font-medium text-slate-700 mb-1">
              Cari Nama atau Rumus Kimia
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                id="chem-search"
                type="text"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Contoh: Asam Sulfat, H2SO4, KMnO4, NaOH..."
                className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Physical Form Filter */}
          <div className="md:col-span-4">
            <label htmlFor="form-filter" className="block text-xs font-medium text-slate-700 mb-1">
              Bentuk / Jenis Sediaan
            </label>
            <select
              id="form-filter"
              value={selectedForm}
              onChange={(e) => setSelectedForm(e.target.value as 'Semua' | PhysicalForm)}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none"
            >
              {PHYSICAL_FORMS.map((form) => (
                <option key={form} value={form}>
                  {form === 'Semua' ? 'Semua Bentuk Sediaan' : form}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="md:col-span-3">
            <label htmlFor="sort-select" className="block text-xs font-medium text-slate-700 mb-1">
              Urutkan
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none"
            >
              <option value="name-asc">Nama Alfabetis (A – Z)</option>
              <option value="name-desc">Nama Alfabetis (Z – A)</option>
              <option value="hazards-desc">Simbol Bahaya Terbanyak</option>
            </select>
          </div>
        </div>

        {/* Interactive GHS Filter Buttons */}
        <div>
          <span className="block text-xs font-medium text-slate-700 mb-2">
            Filter Kategori Simbol Bahaya GHS
          </span>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => handleGhsChange('Semua')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                selectedGhs === 'Semua'
                  ? 'bg-[#0F294A] text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              Semua ({CHEMICALS.length})
            </button>
            {GHS_CATEGORIES.map((cat) => {
              const active = selectedGhs === cat.code;
              return (
                <button
                  key={cat.code}
                  type="button"
                  onClick={() => handleGhsChange(cat.code)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0F294A] text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {cat.code} · {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={onlyVerification}
              onChange={(e) => setOnlyVerification(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-[#0F294A] focus:ring-sky-600"
            />
            <span>Tampilkan hanya data yang perlu verifikasi pengelola lab</span>
          </label>

          <div className="flex items-center gap-4 text-xs text-slate-600">
            <span>
              Menampilkan{' '}
              <strong className="font-mono tabular-nums text-[#0F294A]">
                {filteredChemicals.length}
              </strong>{' '}
              dari{' '}
              <span className="font-mono tabular-nums">{CHEMICALS.length}</span> entri
            </span>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 font-semibold text-sky-700 hover:text-[#0F294A] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Filter</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Area */}
      {filteredChemicals.length === 0 ? (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-base font-semibold text-slate-900">
            Tidak ditemukan bahan kimia yang sesuai kriteria pencarian.
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Coba ubah kata kunci pencarian atau reset filter kategori GHS.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#0F294A] px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Semua Filter</span>
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredChemicals.map((chem) => (
            <ChemicalCard key={chem.id} chemical={chem} />
          ))}
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-700">
              <tr>
                <th scope="col" className="px-4 py-3">
                  No
                </th>
                <th scope="col" className="px-4 py-3">
                  Nama Bahan Kimia
                </th>
                <th scope="col" className="px-4 py-3">
                  Rumus Kimia
                </th>
                <th scope="col" className="px-4 py-3">
                  Konsentrasi / Sediaan
                </th>
                <th scope="col" className="px-4 py-3">
                  Simbol GHS
                </th>
                <th scope="col" className="px-4 py-3 text-right">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredChemicals.map((chem, idx) => (
                <tr key={chem.id} className="hover:bg-slate-50/80">
                  <td className="px-4 py-3 font-mono text-xs tabular-nums text-slate-500">
                    {idx + 1}
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      to={`/bahan/${chem.id}`}
                      className="font-semibold text-slate-900 hover:text-sky-700"
                    >
                      {chem.name}
                    </Link>
                    {chem.needsVerification && (
                      <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-amber-800 ml-2">
                        <AlertTriangle className="w-3 h-3 text-amber-600" />
                        <span>Perlu verifikasi</span>
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-[#0F294A]">
                    <ChemicalFormula formula={chem.formula} />
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600">
                    {chem.concentrationOrForm}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {chem.ghsCodes.map((code) => (
                        <span
                          key={code}
                          className="inline-flex items-center gap-1 text-xs font-mono text-slate-700"
                        >
                          <GHSPictogram code={code} size="xs" />
                          <span>{code}</span>
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <Link
                      to={`/bahan/${chem.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F294A] hover:text-sky-700"
                    >
                      <span>Detail</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
