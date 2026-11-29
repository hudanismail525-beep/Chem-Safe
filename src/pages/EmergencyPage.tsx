import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ShieldAlert, AlertTriangle, ArrowRight, FileText } from 'lucide-react';
import { GHS_CATEGORIES, REFERENCE_MSDS_PDF_URL } from '../data/ghsCategories';
import { getChemicalsByGhsCode } from '../data/chemicals';
import { GhsCode } from '../types/chemical';
import { GHSPictogram } from '../components/GHSPictogram';
import { BulletList } from '../components/BulletList';
import { ChemicalFormula } from '../components/ChemicalFormula';

export const EmergencyPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramGhs = (searchParams.get('ghs') as GhsCode | 'Semua') || 'Semua';
  const [selectedGhs, setSelectedGhs] = useState<GhsCode | 'Semua'>(paramGhs);

  const handleSelect = (val: GhsCode | 'Semua') => {
    setSelectedGhs(val);
    if (val === 'Semua') setSearchParams({}, { replace: true });
    else setSearchParams({ ghs: val }, { replace: true });
  };

  const visibleCategories = useMemo(() => {
    if (selectedGhs === 'Semua') return GHS_CATEGORIES;
    return GHS_CATEGORIES.filter((c) => c.code === selectedGhs);
  }, [selectedGhs]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="rounded-xl border border-red-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700">
              <ShieldAlert className="w-4 h-4" />
              <span>Panduan Keselamatan & Tanggap Darurat Lab Kimia SMA Negeri 1 Malang</span>
            </p>
            <h1 className="mt-2 text-2xl font-bold text-[#0F294A] sm:text-3xl">
              Daftar Bahan & Penanganan Darurat Terkelompok per Simbol Bahaya
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Pilih simbol bahaya GHS untuk melihat daftar bahan terkait, risiko utama, tindakan
              pencegahan wajib, prosedur pertolongan pertama, serta langkah penanganan kebakaran dan
              tumpahan secara cepat.
            </p>
          </div>

          <a
            href={REFERENCE_MSDS_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-[#0F294A] hover:bg-slate-100 whitespace-nowrap shrink-0 self-start"
          >
            <FileText className="w-4 h-4 text-sky-700" />
            <span>Unduh Sumber Resmi PDF</span>
          </a>
        </div>

        {/* General Emergency Reminder */}
        <div className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-100 pt-5 sm:grid-cols-3 text-xs">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
            <p className="font-bold text-[#0F294A]">1. Lapor Segera ke Guru / Laboran</p>
            <p className="mt-1 text-slate-600 leading-relaxed">
              Setiap tumpahan, percikan ke mata/kulit, atau bau gas menyengat wajib segera
              dilaporkan ke guru pembimbing atau pengelola laboratorium.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
            <p className="font-bold text-[#0F294A]">2. Bilas Air Mengalir 15–20 Menit</p>
            <p className="mt-1 text-slate-600 leading-relaxed">
              Untuk kontak kulit/mata bahan kimia umum, gunakan eyewash/keran air mengalir deras
              15–20 menit (kecuali logam reaktif air: bersihkan kering dahulu).
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
            <p className="font-bold text-[#0F294A]">3. Evakuasi & Rujuk ke IGD</p>
            <p className="mt-1 text-slate-600 leading-relaxed">
              Pada risiko ledakan (GHS01) atau paparan racun akut (GHS06), utamakan evakuasi
              ruangan dan segera bawa korban ke IGD beserta identitas bahan.
            </p>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4">
        <p className="text-xs font-semibold text-slate-700 mb-2.5">
          Pilih Simbol Bahaya GHS untuk Ditampilkan:
        </p>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => handleSelect('Semua')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              selectedGhs === 'Semua'
                ? 'bg-[#0F294A] text-white'
                : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Semua Kategori (9)
          </button>
          {GHS_CATEGORIES.map((cat) => (
            <button
              key={cat.code}
              type="button"
              onClick={() => handleSelect(cat.code)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                selectedGhs === cat.code
                  ? 'bg-[#0F294A] text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {cat.code} · {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Grouped Emergency Sections */}
      <div className="mt-6 space-y-6">
        {visibleCategories.map((cat) => {
          const chemList = getChemicalsByGhsCode(cat.code);
          return (
            <section
              key={cat.code}
              className="rounded-xl border border-slate-200 bg-white overflow-hidden"
            >
              {/* Navy Group Banner */}
              <div className="border-b border-slate-200 bg-[#0F294A] px-6 py-4 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="rounded-lg bg-white p-1">
                    <GHSPictogram code={cat.code} size="sm" />
                  </div>
                  <div>
                    <p className="font-mono text-xs text-sky-300">
                      {cat.code} · {chemList.length} Bahan Tercatat
                    </p>
                    <h2 className="text-lg font-bold text-white">
                      {cat.name} ({cat.englishName})
                    </h2>
                  </div>
                </div>
                <span className="text-xs font-medium text-sky-100 bg-white/10 rounded-lg px-3 py-1.5 self-start sm:self-center">
                  Fokus: {cat.focusEmergency}
                </span>
              </div>

              <div className="p-6 space-y-6">
                {/* Risiko Utama & Pencegahan Wajib */}
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">
                      Risiko Utama
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-800">
                      {cat.primaryRisk}
                    </p>
                    {cat.secondaryExplosionNote && (
                      <p className="mt-2.5 text-xs font-medium text-amber-900 bg-amber-50 border border-amber-200 rounded-md p-2.5">
                        {cat.secondaryExplosionNote}
                      </p>
                    )}
                  </div>

                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">
                      Tindakan Pencegahan Wajib
                    </h3>
                    <BulletList
                      items={cat.mandatoryPrevention}
                      className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-800 list-disc pl-5"
                    />
                  </div>
                </div>

                {/* Panduan Penanganan Darurat & P3K Umum */}
                <div className="rounded-lg border border-red-200 bg-red-50/50 p-5 space-y-3">
                  <h3 className="text-sm font-bold text-red-900">
                    Panduan Penanganan Darurat &amp; Pertolongan Pertama
                  </h3>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-3 text-xs leading-relaxed text-slate-800">
                    <div className="rounded-lg border border-red-100 bg-white p-3.5">
                      <p className="font-bold text-red-900">Kontak Kulit / Mata</p>
                      <BulletList
                        items={cat.emergencySteps.skinEye}
                        className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-800 list-disc pl-4"
                      />
                    </div>
                    <div className="rounded-lg border border-red-100 bg-white p-3.5">
                      <p className="font-bold text-red-900">Terhirup / Tertelan</p>
                      <BulletList
                        items={cat.emergencySteps.inhalationIngestion}
                        className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-800 list-disc pl-4"
                      />
                    </div>
                    <div className="rounded-lg border border-red-100 bg-white p-3.5">
                      <p className="font-bold text-red-900">Kebakaran, Ledakan &amp; Tumpahan</p>
                      <BulletList
                        items={cat.emergencySteps.fireExplosionSpill}
                        className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-800 list-disc pl-4"
                      />
                    </div>
                  </div>
                  <div className="rounded-lg border border-red-100 bg-white p-3.5 text-xs text-slate-800">
                    <p className="font-bold text-red-900">Ringkasan Pertolongan Pertama Umum</p>
                    <BulletList
                      items={cat.firstAidGeneral}
                      className="mt-1.5 space-y-1 text-xs leading-relaxed text-slate-700 list-disc pl-4"
                    />
                  </div>
                </div>

                {/* Daftar Bahan dalam Kelompok Ini */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="text-sm font-bold text-[#0F294A]">
                      Daftar Bahan Kimia Kategori {cat.code} ({chemList.length})
                    </h3>
                    <Link
                      to={`/bahan?ghs=${encodeURIComponent(cat.code)}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-[#0F294A]"
                    >
                      <span>Buka filter di Daftar Bahan</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {chemList.map((chem) => (
                      <Link
                        key={chem.id}
                        to={`/bahan/${chem.id}`}
                        className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs hover:border-sky-400 hover:bg-white transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900 truncate">{chem.name}</p>
                          <p className="font-mono text-[11px] text-slate-500 truncate">
                            <ChemicalFormula formula={chem.formula} /> · {chem.concentrationOrForm}
                          </p>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Penanda Verifikasi */}
                <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-amber-700 mt-0.5" />
                  <p>{cat.verificationNote}</p>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
