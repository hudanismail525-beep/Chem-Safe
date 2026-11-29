import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Search, ShieldAlert, AlertTriangle } from 'lucide-react';
import { GHS_CATEGORIES, GHS_CATEGORY_MAP } from '../data/ghsCategories';
import { getChemicalsByGhsCode } from '../data/chemicals';
import { GhsCode } from '../types/chemical';
import { GHSPictogram } from '../components/GHSPictogram';
import { ChemicalCard } from '../components/ChemicalCard';
import { normalizeChemicalSearch } from '../utils/formatFormula';

const VALID_CODES = new Set<GhsCode>(GHS_CATEGORIES.map((c) => c.code));

export const GhsClassificationPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCode = searchParams.get('kategori') as GhsCode | null;
  const initialSelected: GhsCode =
    paramCode && VALID_CODES.has(paramCode) ? paramCode : 'GHS01';

  const [selectedCode, setSelectedCode] = useState<GhsCode>(initialSelected);
  const [categoryQuery, setCategoryQuery] = useState('');
  const detailPanelRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (paramCode && VALID_CODES.has(paramCode)) {
      setSelectedCode(paramCode);
    }
  }, [paramCode]);

  const handleSelectCategory = (code: GhsCode) => {
    setSelectedCode(code);
    setCategoryQuery('');
    setSearchParams({ kategori: code });
    setTimeout(() => {
      detailPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const activeCategory = GHS_CATEGORY_MAP[selectedCode];
  const categoryChemicals = useMemo(() => {
    const list = getChemicalsByGhsCode(selectedCode);
    const q = normalizeChemicalSearch(categoryQuery.trim());
    if (!q) return list;
    return list.filter(
      (c) =>
        normalizeChemicalSearch(c.name).includes(q) ||
        normalizeChemicalSearch(c.formula).includes(q) ||
        normalizeChemicalSearch(c.concentrationOrForm).includes(q)
    );
  }, [selectedCode, categoryQuery]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-sky-700">
          Standar Globally Harmonized System (GHS)
        </p>
        <h1 className="mt-1.5 text-3xl font-bold text-[#0F294A]">
          Klasifikasi Simbol Bahaya GHS
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
          Klik kartu kategori di bawah untuk melihat daftar bahan kimia di Laboratorium Kimia SMA
          Negeri 1 Malang yang memiliki simbol bahaya tersebut. Bahan dengan multi-bahaya akan
          muncul pada setiap kategori GHS yang relevan.
        </p>
      </div>

      {/* 9 GHS Category Cards */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GHS_CATEGORIES.map((category) => {
          const count = getChemicalsByGhsCode(category.code).length;
          const isSelected = category.code === selectedCode;
          return (
            <button
              key={category.code}
              type="button"
              onClick={() => handleSelectCategory(category.code)}
              aria-pressed={isSelected}
              className={`text-left flex flex-col justify-between rounded-xl border p-5 transition-colors cursor-pointer ${
                isSelected
                  ? 'border-[#0F294A] bg-sky-50/70 ring-1 ring-[#0F294A]'
                  : 'border-slate-200 bg-white hover:border-sky-300'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <GHSPictogram code={category.code} size="md" />
                  <div className="text-right">
                    <span className="font-mono text-xs font-semibold text-slate-600">
                      {category.code}
                    </span>
                    <p className="mt-0.5 font-mono text-2xl font-bold tabular-nums text-[#0F294A]">
                      {count}
                    </p>
                    <p className="text-xs text-slate-500">bahan</p>
                  </div>
                </div>

                <h2 className="mt-4 text-base font-bold text-slate-900">{category.name}</h2>
                <p className="mt-0.5 text-xs font-medium text-sky-800">{category.englishName}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {category.shortDescription}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs font-semibold text-[#0F294A]">
                <span>{isSelected ? 'Sedang ditampilkan' : 'Lihat daftar bahan kimia'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Category Chemical List Panel */}
      <section
        ref={detailPanelRef}
        aria-live="polite"
        className="mt-10 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 scroll-mt-20"
      >
        <div className="flex flex-col gap-6 border-b border-slate-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <GHSPictogram code={activeCategory.code} size="lg" />
            <div>
              <p className="font-mono text-xs font-semibold text-sky-700">
                {activeCategory.code} · {getChemicalsByGhsCode(activeCategory.code).length} Bahan
                Terdaftar
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#0F294A]">
                {activeCategory.name} — {activeCategory.englishName}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
                {activeCategory.primaryRisk}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              to={`/darurat?ghs=${encodeURIComponent(activeCategory.code)}`}
              className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-red-800 hover:bg-red-100 transition-colors whitespace-nowrap"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Penanganan Darurat {activeCategory.code}</span>
            </Link>
            <Link
              to={`/bahan?ghs=${encodeURIComponent(activeCategory.code)}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F294A] px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap"
            >
              <span>Buka di Database</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {activeCategory.secondaryExplosionNote && (
          <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
            <AlertTriangle className="w-4 h-4 shrink-0 text-amber-700 mt-0.5" />
            <p>{activeCategory.secondaryExplosionNote}</p>
          </div>
        )}

        {/* Filter inside selected category */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h3 className="text-base font-bold text-slate-900">
            Daftar Bahan Kimia Kategori {activeCategory.code}
          </h3>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={categoryQuery}
              onChange={(e) => setCategoryQuery(e.target.value)}
              placeholder={`Cari dalam ${activeCategory.code}...`}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {categoryChemicals.length === 0 ? (
          <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-8 text-center">
            <p className="text-sm font-medium text-slate-700">
              Tidak ada bahan kimia pada kategori {activeCategory.code} yang cocok dengan kata
              kunci &ldquo;{categoryQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setCategoryQuery('')}
              className="mt-3 text-xs font-semibold text-sky-700 hover:underline cursor-pointer"
            >
              Tampilkan semua bahan {activeCategory.code}
            </button>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categoryChemicals.map((chemical) => (
              <ChemicalCard key={chemical.id} chemical={chemical} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
