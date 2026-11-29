import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, AlertTriangle } from 'lucide-react';
import { ChemicalProduct } from '../types/chemical';
import { GHSPictogram } from './GHSPictogram';
import { ChemicalFormula } from './ChemicalFormula';

interface ChemicalCardProps {
  chemical: ChemicalProduct;
}

export const ChemicalCard: React.FC<ChemicalCardProps> = ({ chemical }) => {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-sky-300">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-base font-bold leading-snug text-slate-900">
              <Link to={`/bahan/${chemical.id}`} className="hover:text-[#0F294A]">
                {chemical.name}
              </Link>
            </h3>
            <p className="mt-1 text-xs text-slate-600">
              <ChemicalFormula
                formula={chemical.formula}
                className="font-mono font-medium text-[#0F294A]"
              />
              <span aria-hidden="true" className="mx-1.5 text-slate-400">·</span>
              <span>{chemical.concentrationOrForm}</span>
            </p>
          </div>
        </div>

        {/* Official GHS Pictograms Row */}
        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          {chemical.ghsCodes.map((code) => (
            <div
              key={code}
              className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-slate-700"
              title={code}
            >
              <GHSPictogram code={code} size="xs" />
              <span>{code}</span>
            </div>
          ))}
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 line-clamp-3">
          {chemical.shortHazardSummary}
        </p>

        {chemical.needsVerification && (
          <div className="mt-3 flex items-start gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-2 text-xs text-amber-900">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-700" />
            <span>Perlu verifikasi pengelola lab</span>
          </div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <span className="text-xs text-slate-500">{chemical.physicalForm}</span>
        <Link
          to={`/bahan/${chemical.id}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F294A] hover:text-sky-700 whitespace-nowrap shrink-0"
        >
          <span>Lihat Detail</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
};
