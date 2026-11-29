import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  ShieldCheck,
  BookOpen,
  AlertTriangle,
  QrCode,
  CheckCircle2,
} from 'lucide-react';
import { GHS_CATEGORIES } from '../data/ghsCategories';
import { CHEMICALS, getChemicalsByGhsCode } from '../data/chemicals';
import { GHSPictogram } from '../components/GHSPictogram';
import { ChemicalCard } from '../components/ChemicalCard';

export const HomePage: React.FC = () => {
  const [heroQuery, setHeroQuery] = useState('');
  const navigate = useNavigate();

  const totalChemicals = CHEMICALS.length;
  const multiHazardCount = CHEMICALS.filter((c) => c.ghsCodes.length > 1).length;
  const verificationCount = CHEMICALS.filter((c) => c.needsVerification).length;
  const commonlyUsed = CHEMICALS.filter((c) => c.isCommonlyUsed).slice(0, 6);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = heroQuery.trim();
    if (trimmed) {
      navigate(`/bahan?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/bahan');
    }
  };

  return (
    <div>
      {/* Hero Header, Petunjuk Penggunaan, dan Pencarian Bahan Kimia */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-12">
          {/* Judul & Identitas Utama */}
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-sky-700">
              CHEM-SAFE · Chemical Laboratory Safety Information System · SMA Negeri 1 Malang
            </p>
            <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-[#0F294A] sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
              Kenali Bahaya, Utamakan Keselamatan
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Sistem informasi keselamatan bahan kimia Laboratorium Kimia SMA Negeri 1 Malang.
              Pahami petunjuk penggunaan di bawah ini terlebih dahulu sebelum mencari bahan kimia,
              memeriksa simbol GHS, dan mengakses panduan darurat.
            </p>
          </div>

          {/* Petunjuk Penggunaan Website CHEM-SAFE (di atas pencarian bahan kimia) */}
          <div className="mt-7 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
              <div className="max-w-2xl">
                <h2 className="text-xl font-bold text-[#0F294A] sm:text-2xl">
                  Petunjuk Penggunaan Website CHEM-SAFE
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Ikuti empat langkah berikut agar Anda mudah menelusuri informasi keselamatan
                  bahan kimia praktikum.
                </p>
              </div>
              <Link
                to="/tentang#petunjuk"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-[#0F294A] whitespace-nowrap shrink-0"
              >
                <span>Baca Panduan Lengkap</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <ol className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4 text-sm">
              <li className="rounded-lg border border-slate-200 bg-white p-4">
                <p className="font-mono text-xs font-semibold text-sky-700">Langkah 01</p>
                <h3 className="mt-1 text-sm font-bold text-slate-900">Cari Bahan atau Rumus</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Masukkan nama bahan atau rumus kimia (misalnya{' '}
                  <span className="font-mono">H₂SO₄</span> atau{' '}
                  <span className="font-mono">H2SO4</span>) di kotak pencarian di bawah atau saring
                  kategori GHS di menu Daftar Bahan.
                </p>
              </li>

              <li className="rounded-lg border border-slate-200 bg-white p-4">
                <p className="font-mono text-xs font-semibold text-sky-700">Langkah 02</p>
                <h3 className="mt-1 text-sm font-bold text-slate-900">Periksa Simbol &amp; APD</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Buka halaman detail bahan untuk membaca klasifikasi GHS, poin tindakan
                  pencegahan wajib, APD yang diperlukan, dan aturan penyimpanan.
                </p>
              </li>

              <li className="rounded-lg border border-slate-200 bg-white p-4">
                <p className="font-mono text-xs font-semibold text-sky-700">Langkah 03</p>
                <h3 className="mt-1 text-sm font-bold text-slate-900">Pindai atau Cetak QR Code</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Gunakan fitur <strong>Tampilkan QR Code</strong> pada detail bahan untuk
                  mengunduh label PNG botol reagen atau memindainya dengan kamera ponsel.
                </p>
              </li>

              <li className="rounded-lg border border-slate-200 bg-white p-4">
                <p className="font-mono text-xs font-semibold text-sky-700">Langkah 04</p>
                <h3 className="mt-1 text-sm font-bold text-slate-900">Siapkan Darurat &amp; Offline</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Buka menu <strong>Darurat</strong> saat terjadi paparan/tumpahan, dan simpan data
                  ke cache perangkat lewat menu <strong>Tentang</strong> untuk akses offline.
                </p>
              </li>
            </ol>
          </div>

          {/* Pencarian Bahan Kimia & Ringkasan Inventaris */}
          <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
              <h2 className="text-lg font-bold text-[#0F294A]">
                Pencarian Bahan Kimia Laboratorium
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Ketik nama bahan atau rumus kimia untuk langsung melihat tingkat bahaya, APD, dan
                prosedur keselamatannya.
              </p>

              {/* Quick Search */}
              <form onSubmit={handleHeroSearch} className="mt-4 flex flex-col sm:flex-row gap-2.5">
                <label htmlFor="hero-chem-search" className="sr-only">
                  Cari nama bahan kimia atau rumus kimia
                </label>
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    id="hero-chem-search"
                    type="text"
                    value={heroQuery}
                    onChange={(e) => setHeroQuery(e.target.value)}
                    placeholder="Cari nama atau rumus kimia (mis. H2SO4, NaOH, Ethanol)..."
                    className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Cari Bahan
                </button>
              </form>

              {/* Primary CTAs */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  to="/bahan"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0F294A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Jelajahi Bahan Kimia</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/darurat"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Panduan Keselamatan</span>
                </Link>
              </div>
            </div>

            {/* Right Clinical Overview Panel */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-200 bg-[#0F294A] p-6 text-white">
              <div>
                <p className="text-xs font-mono text-sky-300">
                  Ringkasan Inventaris Terdata
                </p>
                <h2 className="mt-1.5 text-lg font-bold text-white">
                  Laboratorium Kimia SMA Negeri 1 Malang
                </h2>
                <p className="mt-2 text-sm text-slate-200 leading-relaxed">
                  Seluruh angka dihitung langsung dari basis data inventaris aktif. Bahan dengan
                  lebih dari satu bahaya muncul di setiap kategori GHS terkait.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/15 pt-5">
                <div>
                  <p className="text-xs text-sky-200">Total Entri</p>
                  <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
                    {totalChemicals}
                  </p>
                  <p className="text-[11px] text-slate-300">Sediaan &amp; Alat</p>
                </div>
                <div>
                  <p className="text-xs text-sky-200">Multi-Bahaya</p>
                  <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
                    {multiHazardCount}
                  </p>
                  <p className="text-[11px] text-slate-300">≥ 2 Simbol GHS</p>
                </div>
                <div>
                  <p className="text-xs text-sky-200">Verifikasi</p>
                  <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-amber-300">
                    {verificationCount}
                  </p>
                  <p className="text-[11px] text-slate-300">Cek label fisik</p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 rounded-lg bg-white/10 px-4 py-3 text-xs text-sky-100">
                <div className="flex items-center gap-2.5">
                  <QrCode className="w-4 h-4 shrink-0 text-sky-300" />
                  <span>Setiap bahan memiliki QR Code khusus untuk ditempel di botol reagen.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ringkasan Jumlah Bahan per Kategori GHS (Tabel Ringkas + Kartu Kategori) */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#0F294A]">
              Klasifikasi Simbol Bahaya GHS
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
              Sembilan kelompok klasifikasi bahaya di Laboratorium Kimia SMA Negeri 1 Malang.
              Klik salah satu kategori untuk melihat daftar lengkap bahan kimia di dalamnya.
            </p>
          </div>
          <Link
            to="/simbol-ghs"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-[#0F294A] whitespace-nowrap shrink-0"
          >
            <span>Lihat Penjelasan 9 Kategori</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 9 Cards Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GHS_CATEGORIES.map((category) => {
            const count = getChemicalsByGhsCode(category.code).length;
            return (
              <Link
                key={category.code}
                to={`/simbol-ghs?kategori=${encodeURIComponent(category.code)}`}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-sky-400"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <GHSPictogram code={category.code} size="md" />
                    <div className="text-right">
                      <span className="font-mono text-xs font-semibold text-slate-500">
                        {category.code}
                      </span>
                      <p className="mt-0.5 font-mono text-2xl font-bold tabular-nums text-[#0F294A]">
                        {count}
                      </p>
                      <p className="text-xs text-slate-500">bahan tercatat</p>
                    </div>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900 group-hover:text-[#0F294A]">
                    {category.name}
                  </h3>
                  <p className="text-xs font-medium text-sky-800 mt-0.5">
                    {category.englishName}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-2">
                    {category.shortDescription}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0F294A] group-hover:text-sky-700">
                  <span>Buka daftar bahan</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Bahan Kimia yang Sering Digunakan */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-[#0F294A]">
                Bahan Kimia yang Sering Digunakan
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Akses cepat informasi keselamatan untuk reagen yang paling umum dipakai saat
                praktikum kimia SMA.
              </p>
            </div>
            <Link
              to="/bahan"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-[#0F294A] whitespace-nowrap shrink-0"
            >
              <span>Lihat Semua {totalChemicals} Bahan</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {commonlyUsed.map((chemical) => (
              <ChemicalCard key={chemical.id} chemical={chemical} />
            ))}
          </div>
        </div>
      </section>

      {/* Pentingnya Keselamatan Sebelum Praktikum */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-[#0F294A]">
              Mengapa Keselamatan Harus Dipahami Sebelum Praktikum?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Sebagian besar kecelakaan laboratorium terjadi karena kurangnya pemahaman terhadap
              sifat bahan, pencampuran zat yang tidak kompatibel, atau kesalahan tindakan pertama
              saat tumpahan dan kontak tubuh.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <ShieldCheck className="w-5 h-5 text-[#0F294A]" />
              <h3 className="mt-3 text-sm font-bold text-slate-900">1. Cek Label & Simbol GHS</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Pastikan nama bahan, konsentrasi, serta simbol bahaya sebelum membuka botol reagen
                atau memindahkan larutan.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <BookOpen className="w-5 h-5 text-sky-700" />
              <h3 className="mt-3 text-sm font-bold text-slate-900">2. Gunakan APD & Lemari Asam</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Kenakan jas lab, kacamata pelindung, dan sarung tangan. Bahan volatil/korosif
                berasap wajib dikerjakan di lemari asam.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <AlertTriangle className="w-5 h-5 text-amber-700" />
              <h3 className="mt-3 text-sm font-bold text-slate-900">3. Ketahui Reaksi Berbahaya</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Jangan mencampur sembarang bahan (mis. asam kuat + Ferisianat melepas gas HCN;
                logam Na/K + air memicu ledakan).
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <CheckCircle2 className="w-5 h-5 text-teal-700" />
              <h3 className="mt-3 text-sm font-bold text-slate-900">4. Buang Limbah ke Jerigen B3</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Sisa logam berat dan bahan bertanda GHS09 dilarang dibuang ke wastafel. Tampung di
                jerigen limbah B3 berlabel.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
