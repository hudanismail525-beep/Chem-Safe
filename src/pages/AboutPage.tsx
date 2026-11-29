import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Database,
  HardDriveDownload,
  CheckCircle2,
  Building2,
  Users,
  Target,
  FileText,
  HelpCircle,
  ArrowRight,
} from 'lucide-react';
import { CHEMICALS } from '../data/chemicals';
import { GHS_CATEGORIES, REFERENCE_MSDS_PDF_URL } from '../data/ghsCategories';
import {
  cacheAllCatalogForOffline,
  getCacheSummary,
  OfflineCacheSummary,
} from '../utils/offlineDb';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { PWAInstallButton } from '../components/PWAInstallButton';

export const AboutPage: React.FC = () => {
  const isOnline = useOnlineStatus();
  const [cacheSummary, setCacheSummary] = useState<OfflineCacheSummary>({
    cachedCount: 0,
    cachedIds: [],
    lastSyncedAt: null,
    allCached: false,
  });
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    getCacheSummary(CHEMICALS.length).then(setCacheSummary);
  }, []);

  const handleSyncOffline = async () => {
    setSyncing(true);
    const summary = await cacheAllCatalogForOffline(CHEMICALS, GHS_CATEGORIES);
    setCacheSummary(summary);
    setSyncing(false);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 space-y-8">
      {/* Header */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <p className="text-xs font-semibold text-sky-700">
          Tentang Sistem Informasi Keselamatan Laboratorium
        </p>
        <h1 className="mt-1.5 text-3xl font-bold text-[#0F294A]">Tentang CHEM-SAFE</h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 max-w-3xl">
          <strong>CHEM-SAFE</strong> (<em>Chemical Laboratory Safety Information System</em>) adalah
          aplikasi web informasi keselamatan bahan kimia yang dirancang khusus untuk mendukung
          kegiatan praktikum yang aman, tertib, dan terstandar di{' '}
          <strong>Laboratorium Kimia SMA Negeri 1 Malang</strong>.
        </p>
      </section>

      {/* Core Information Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2.5 text-[#0F294A]">
            <Target className="w-5 h-5" />
            <h2 className="text-lg font-bold">Tujuan Pengembangan</h2>
          </div>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600 list-disc list-inside">
            <li>
              Membantu siswa mengenali 9 kategori simbol dan klasifikasi bahaya bahan kimia
              berdasarkan standar GHS (<em>Globally Harmonized System</em>).
            </li>
            <li>
              Menyediakan pencarian cepat bahan kimia yang tersedia di inventaris laboratorium
              beserta rumus kimia, konsentrasi, dan bentuk sediaannya.
            </li>
            <li>
              Menyajikan tindakan pencegahan, alat pelindung diri (APD), serta panduan penanganan
              darurat sebelum dan selama praktikum berlangsung.
            </li>
            <li>
              Mendukung pemindaian QR Code pada botol reagen untuk membuka halaman detail
              keselamatan secara instan.
            </li>
          </ul>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2.5 text-[#0F294A]">
            <ShieldCheck className="w-5 h-5" />
            <h2 className="text-lg font-bold">Manfaat bagi Siswa</h2>
          </div>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600 list-disc list-inside">
            <li>
              Bahasa Indonesia yang sederhana, lugas, dan mudah dipahami oleh siswa SMA sebelum
              memulai percobaan kimia.
            </li>
            <li>
              Mengurangi risiko salah penanganan bahan reaktif air (Na, K, CaC₂), asam/basa korosif,
              bahan beracun akut, maupun pembuangan limbah B3 ke wastafel.
            </li>
            <li>
              Memberikan panduan langkah pertama yang tepat apabila terjadi kontak mata, kontak
              kulit, terhirup uap, atau tumpahan di meja praktikum.
            </li>
            <li>
              Dapat dipasang sebagai aplikasi (PWA) dan dibuka kembali saat koneksi internet di
              ruang laboratorium terbatas.
            </li>
          </ul>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2.5 text-[#0F294A]">
            <Users className="w-5 h-5" />
            <h2 className="text-lg font-bold">Sasaran Pengguna</h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Pengguna utama CHEM-SAFE adalah seluruh <strong>siswa SMA Negeri 1 Malang</strong> yang
            melaksanakan praktikum kimia, dengan dukungan{' '}
            <strong>guru mata pelajaran kimia dan pengelola/laboran laboratorium</strong> sebagai
            pendamping serta verifikator data inventaris fisik di ruang laboratorium.
          </p>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2.5 text-[#0F294A]">
            <Building2 className="w-5 h-5" />
            <h2 className="text-lg font-bold">Identitas Laboratorium</h2>
          </div>
          <dl className="mt-3 space-y-2 text-sm text-slate-600">
            <div>
              <dt className="text-xs font-semibold text-slate-500">Instansi</dt>
              <dd className="font-medium text-slate-900">
                Laboratorium Kimia SMA Negeri 1 Malang
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-500">Sumber Data Utama</dt>
              <dd>
                Dokumen Klasifikasi Bahan Kimia per Simbol Bahaya GHS (MSDS) &amp; Panduan
                Penanganan Darurat — Inventaris Lengkap Lab Kimia SMAN 1 Malang.
              </dd>
            </div>
            <div className="pt-2">
              <a
                href={REFERENCE_MSDS_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-[#0F294A]"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Buka Dokumen Referensi Inventaris GHS (PDF)</span>
              </a>
            </div>
          </dl>
        </section>
      </div>

      {/* Petunjuk Penggunaan Website CHEM-SAFE */}
      <section
        id="petunjuk"
        className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 scroll-mt-20"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-[#0F294A]">
              <HelpCircle className="w-5 h-5" />
              <h2 className="text-xl font-bold">Petunjuk Penggunaan Website CHEM-SAFE</h2>
            </div>
            <p className="mt-1.5 text-sm text-slate-600">
              Panduan langkah demi langkah bagi siswa, guru pembimbing, dan laboran dalam
              menggunakan seluruh fitur CHEM-SAFE.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <h3 className="text-sm font-bold text-[#0F294A]">
              01. Mengenali Simbol Bahaya GHS
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 list-disc pl-4">
              <li>
                Buka menu <strong>Simbol GHS</strong> di bilah navigasi atas untuk melihat 9
                kategori bahaya (GHS01–GHS09 dan Non-GHS).
              </li>
              <li>
                Klik salah satu kartu simbol untuk menampilkan seluruh bahan kimia laboratorium
                yang memiliki bahaya tersebut.
              </li>
              <li>
                Bahan dengan lebih dari satu simbol bahaya akan muncul di semua kategori yang
                relevan.
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <h3 className="text-sm font-bold text-[#0F294A]">
              02. Mencari &amp; Memfilter Bahan Kimia
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 list-disc pl-4">
              <li>
                Buka menu <strong>Daftar Bahan</strong> atau gunakan kotak pencarian langsung di
                halaman Beranda.
              </li>
              <li>
                Ketik nama bahan (misalnya <em>Asam Sulfat</em>) atau rumus kimia (seperti{' '}
                <span className="font-mono">H₂SO₄</span>, <span className="font-mono">KMnO₄</span>,{' '}
                <span className="font-mono">NaOH</span>).
              </li>
              <li>
                Gunakan filter kategori GHS, bentuk sediaan, pengurutan alfabetis, atau tampilan{' '}
                <strong>Kartu / Tabel</strong>. Perhatikan label <em>Perlu Verifikasi</em> pada
                bahan yang memerlukan pengecekan fisik oleh laboran.
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <h3 className="text-sm font-bold text-[#0F294A]">
              03. Membaca Detail Keselamatan, APD &amp; P3K
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 list-disc pl-4">
              <li>
                Klik <strong>Lihat Detail</strong> pada salah satu bahan untuk membuka halaman
                informasinya.
              </li>
              <li>
                Gunakan tab <em>Klasifikasi &amp; Bahaya</em>,{' '}
                <em>Pencegahan, APD &amp; Simpan</em>, <em>Pertolongan Pertama</em>, serta{' '}
                <em>Tumpahan, Kebakaran &amp; SDS</em>.
              </li>
              <li>
                Klik <strong>Cetak Informasi</strong> bila ingin mencetak lembar keselamatan, atau{' '}
                <strong>Lihat Dokumen MSDS (PDF)</strong> untuk membuka sumber rujukan resmi.
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <h3 className="text-sm font-bold text-[#0F294A]">
              04. Membuat &amp; Memindai QR Code Botol Reagen
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 list-disc pl-4">
              <li>
                Pada halaman detail bahan, klik tombol <strong>Tampilkan QR Code</strong>.
              </li>
              <li>
                Pilih <strong>Tautan Halaman Detail</strong> (membuka halaman web langsung saat
                dipindai) atau <strong>Teks Ringkas Offline</strong> (informasi utama terbaca
                langsung oleh aplikasi pemindai tanpa internet).
              </li>
              <li>
                Klik <strong>Unduh PNG</strong> atau <strong>Cetak QR</strong> untuk membuat stiker
                label pada botol bahan kimia di laboratorium.
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <h3 className="text-sm font-bold text-[#0F294A]">
              05. Prosedur Penanganan Darurat
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 list-disc pl-4">
              <li>
                Buka menu <strong>Darurat</strong> (atau tombol <strong>Prosedur Darurat</strong>{' '}
                di pojok kanan atas) saat terjadi insiden praktikum.
              </li>
              <li>
                Pilih kategori simbol bahaya yang tertera pada botol untuk membaca langkah cepat
                penanganan kontak kulit/mata, terhirup/tertelan, serta pemadaman dan tumpahan.
              </li>
              <li>
                Selalu segera lapor kepada guru pembimbing atau laboran saat terjadi paparan atau
                tumpahan bahan berbahaya.
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <h3 className="text-sm font-bold text-[#0F294A]">
              06. Menggunakan Mode Offline &amp; Pemasangan Aplikasi (PWA)
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 list-disc pl-4">
              <li>
                Setiap halaman bahan yang pernah dibuka otomatis tersimpan di penyimpanan perangkat
                (IndexedDB).
              </li>
              <li>
                Klik tombol <strong>Simpan Semua Data untuk Mode Offline</strong> di bawah ini
                sebelum praktikum agar seluruh database tetap dapat dibuka meskipun sinyal internet
                lemah.
              </li>
              <li>
                Gunakan tombol <strong>Pasang Aplikasi</strong> bila tersedia di peramban untuk
                menambahkan CHEM-SAFE ke layar utama perangkat.
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            to="/simbol-ghs"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-[#0F294A]"
          >
            <span>Mulai dari Simbol Bahaya GHS</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <Link
            to="/bahan"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-[#0F294A]"
          >
            <span>Cari di Daftar Bahan Kimia</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <Link
            to="/darurat"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-[#0F294A]"
          >
            <span>Lihat Panduan Darurat</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* Offline & PWA Cache Management Panel */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-[#0F294A]">
              <Database className="w-5 h-5" />
              <h2 className="text-lg font-bold">Status Mode Offline & Cache Perangkat</h2>
            </div>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl leading-relaxed">
              Halaman utama dan detail bahan kimia yang pernah Anda buka otomatis disimpan di
              IndexedDB. Anda juga dapat menyimpan seluruh basis data sekarang agar seluruh{' '}
              <span className="font-mono font-semibold">{CHEMICALS.length}</span> entri bahan kimia
              dapat diakses saat perangkat offline.
            </p>
          </div>

          <div className="shrink-0">
            <PWAInstallButton variant="card" />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm">
          <div>
            <p className="text-xs text-slate-500">Status Jaringan Saat Ini</p>
            <p className={`mt-1 font-semibold ${isOnline ? 'text-teal-700' : 'text-amber-700'}`}>
              {isOnline ? 'Online (Terhubung)' : 'Offline (Menggunakan Cache)'}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Data Bahan Tersimpan di IndexedDB</p>
            <p className="mt-1 font-mono font-bold tabular-nums text-[#0F294A]">
              {cacheSummary.cachedCount} / {CHEMICALS.length} bahan
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Sinkronisasi Penuh Terakhir</p>
            <p className="mt-1 text-xs font-medium text-slate-700">
              {cacheSummary.lastSyncedAt
                ? new Date(cacheSummary.lastSyncedAt).toLocaleString('id-ID')
                : 'Belum pernah disinkronkan penuh'}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleSyncOffline}
            disabled={syncing}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0F294A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60 transition-colors cursor-pointer"
          >
            {cacheSummary.allCached ? (
              <CheckCircle2 className="w-4 h-4 text-sky-300" />
            ) : (
              <HardDriveDownload className="w-4 h-4" />
            )}
            <span>
              {syncing
                ? 'Menyimpan ke IndexedDB...'
                : cacheSummary.allCached
                  ? 'Perbarui Cache Offline Lengkap'
                  : 'Simpan Semua Data untuk Mode Offline'}
            </span>
          </button>

          <Link
            to="/bahan"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            <span>Buka Daftar Bahan Kimia</span>
          </Link>
        </div>
      </section>
    </div>
  );
};
