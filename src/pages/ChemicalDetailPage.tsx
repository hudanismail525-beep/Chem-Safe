import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Printer,
  QrCode,
  FileText,
  AlertTriangle,
  ShieldAlert,
  HardHat,
  HeartPulse,
  Flame,
  Database,
  CheckCircle2,
} from 'lucide-react';
import { getChemicalById } from '../data/chemicals';
import { GHS_CATEGORY_MAP } from '../data/ghsCategories';
import { ChemicalProduct } from '../types/chemical';
import { cacheChemicalRecord, getCachedChemicalById } from '../utils/offlineDb';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { GHSPictogram } from '../components/GHSPictogram';
import { ChemicalQrModal } from '../components/ChemicalQrModal';
import { BulletList } from '../components/BulletList';
import { ChemicalFormula } from '../components/ChemicalFormula';

type DetailTab = 'bahaya' | 'pencegahan' | 'p3k' | 'darurat-sds';

export const ChemicalDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isOnline = useOnlineStatus();

  const [chemical, setChemical] = useState<ChemicalProduct | undefined>(() =>
    id ? getChemicalById(id) : undefined
  );
  const [loadedFromCache, setLoadedFromCache] = useState(false);
  const [savedOffline, setSavedOffline] = useState(false);
  const [activeTab, setActiveTab] = useState<DetailTab>('bahaya');
  const [showAllSections, setShowAllSections] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);

  useEffect(() => {
    if (!id) return;
    const localRecord = getChemicalById(id);

    if (localRecord) {
      setChemical(localRecord);
      setLoadedFromCache(false);
      cacheChemicalRecord(localRecord).then(() => {
        setSavedOffline(true);
      });
    } else {
      getCachedChemicalById(id).then((cached) => {
        if (cached) {
          setChemical(cached);
          setLoadedFromCache(true);
          setSavedOffline(true);
        } else {
          setChemical(undefined);
        }
      });
    }
  }, [id]);

  if (!chemical) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 text-center">
        <div className="rounded-xl border border-slate-200 bg-white p-8">
          <h1 className="text-2xl font-bold text-[#0F294A]">Bahan Kimia Tidak Ditemukan</h1>
          <p className="mt-2 text-sm text-slate-600">
            Data bahan kimia dengan ID <span className="font-mono">{id}</span> tidak ditemukan di
            basis data maupun cache offline perangkat.
          </p>
          <Link
            to="/bahan"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0F294A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Daftar Bahan Kimia</span>
          </Link>
        </div>
      </div>
    );
  }

  const handlePrint = () => {
    setShowAllSections(true);
    setTimeout(() => {
      window.print();
    }, 80);
  };

  const renderSection = (tab: DetailTab) => showAllSections || activeTab === tab;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      {/* Top Action & Back Bar */}
      <div className="no-print flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={() => navigate('/bahan')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F294A] hover:text-sky-700 self-start cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar Bahan Kimia</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setQrOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
          >
            <QrCode className="w-4 h-4 text-[#0F294A]" />
            <span>Tampilkan QR Code</span>
          </button>

          <a
            href={chemical.sds.referencePdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            <FileText className="w-4 h-4 text-sky-700" />
            <span>Lihat Dokumen MSDS (PDF)</span>
          </a>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0F294A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak Informasi</span>
          </button>
        </div>
      </div>

      {/* Header Card */}
      <section className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-mono font-semibold text-[#0F294A]">
                ID: {chemical.qrCodeId}
              </span>
              <span aria-hidden="true">·</span>
              <span>{chemical.physicalForm}</span>
              <span aria-hidden="true">·</span>
              <span>Lab Kimia SMA Negeri 1 Malang</span>
            </div>

            <h1 className="text-2xl font-bold text-[#0F294A] sm:text-3xl">{chemical.name}</h1>

            <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-700">
              <span>
                Rumus Kimia:{' '}
                <strong className="font-mono text-[#0F294A]">
                  <ChemicalFormula formula={chemical.formula} />
                </strong>
              </span>
              <span aria-hidden="true" className="text-slate-300">
                |
              </span>
              <span>
                Sediaan / Konsentrasi:{' '}
                <strong className="font-medium text-slate-900">
                  {chemical.concentrationOrForm}
                </strong>
              </span>
            </div>

            <p className="text-xs text-slate-500">
              Nomor CAS:{' '}
              <span className="font-mono">
                {chemical.casNumber ?? 'Data belum tersedia (perlu verifikasi label botol / SDS produsen)'}
              </span>
            </p>
          </div>

          {/* Official GHS Pictograms */}
          <div className="flex flex-wrap items-center gap-3 shrink-0 rounded-lg border border-slate-200 bg-slate-50 p-3.5">
            {chemical.ghsCodes.map((code) => {
              const cat = GHS_CATEGORY_MAP[code];
              return (
                <Link
                  key={code}
                  to={`/simbol-ghs?kategori=${encodeURIComponent(code)}`}
                  className="flex flex-col items-center text-center group"
                  title={`${code} — ${cat.name}`}
                >
                  <GHSPictogram code={code} size="md" />
                  <span className="mt-1 font-mono text-[11px] font-bold text-slate-800 group-hover:text-sky-700">
                    {code}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Verification & Offline Cache Notices */}
        <div className="mt-5 space-y-2.5">
          {chemical.needsVerification && (
            <div className="flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950">
              <AlertTriangle className="w-4 h-4 shrink-0 text-amber-700 mt-0.5" />
              <div>
                <p className="font-bold">Catatan Verifikasi Pengelola Laboratorium</p>
                <p className="mt-0.5 leading-relaxed">
                  {chemical.verificationReason ||
                    'Sebagian informasi bahan ini perlu konfirmasi ulang oleh laboran atau guru pembimbing.'}
                </p>
              </div>
            </div>
          )}

          {chemical.conditionalReactionNote && (
            <div className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3.5 text-xs text-red-950">
              <ShieldAlert className="w-4 h-4 shrink-0 text-red-700 mt-0.5" />
              <div>
                <p className="font-bold">Peringatan Reaksi Khusus / Kondisional</p>
                <p className="mt-0.5 leading-relaxed">{chemical.conditionalReactionNote}</p>
              </div>
            </div>
          )}

          <div className="no-print flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              {savedOffline ? (
                <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
              ) : (
                <Database className="w-4 h-4 text-slate-500 shrink-0" />
              )}
              <span>
                {loadedFromCache
                  ? 'Ditampilkan dari penyimpanan cache offline (IndexedDB).'
                  : savedOffline
                    ? 'Informasi bahan ini telah tersimpan di cache perangkat untuk akses offline.'
                    : 'Menyimpan ke cache perangkat...'}
              </span>
            </div>
            {!isOnline && (
              <span className="font-semibold text-amber-700">Status Perangkat: Offline</span>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Tabs + Toggle All */}
      <div className="no-print mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div
          role="tablist"
          aria-label="Bagian informasi keselamatan"
          className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!showAllSections && activeTab === 'bahaya'}
            onClick={() => {
              setShowAllSections(false);
              setActiveTab('bahaya');
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              !showAllSections && activeTab === 'bahaya'
                ? 'bg-[#0F294A] text-white'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Klasifikasi & Bahaya</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={!showAllSections && activeTab === 'pencegahan'}
            onClick={() => {
              setShowAllSections(false);
              setActiveTab('pencegahan');
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              !showAllSections && activeTab === 'pencegahan'
                ? 'bg-[#0F294A] text-white'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <HardHat className="w-3.5 h-3.5" />
            <span>Pencegahan, APD & Simpan</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={!showAllSections && activeTab === 'p3k'}
            onClick={() => {
              setShowAllSections(false);
              setActiveTab('p3k');
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              !showAllSections && activeTab === 'p3k'
                ? 'bg-[#0F294A] text-white'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <HeartPulse className="w-3.5 h-3.5" />
            <span>Pertolongan Pertama</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={!showAllSections && activeTab === 'darurat-sds'}
            onClick={() => {
              setShowAllSections(false);
              setActiveTab('darurat-sds');
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              !showAllSections && activeTab === 'darurat-sds'
                ? 'bg-[#0F294A] text-white'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Tumpahan, Kebakaran & SDS</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowAllSections((prev) => !prev)}
          className="text-xs font-semibold text-sky-700 hover:text-[#0F294A] self-start sm:self-center cursor-pointer whitespace-nowrap"
        >
          {showAllSections ? 'Tampilkan per Tab' : 'Tampilkan Semua Bagian'}
        </button>
      </div>

      {/* Content Sections */}
      <div className="mt-5 space-y-5">
        {renderSection('bahaya') && (
          <section className="print-break-inside-avoid rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-[#0F294A]">
              1. Klasifikasi & Informasi Potensi Bahaya
            </h2>
            <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-4">
                <dt className="text-xs font-semibold text-slate-500">Klasifikasi Bahaya GHS</dt>
                <dd className="mt-1.5 text-sm font-medium text-slate-900 leading-relaxed">
                  {chemical.safety.hazardClassification}
                </dd>
              </div>
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-4">
                <dt className="text-xs font-semibold text-slate-500">
                  Konsentrasi / Bentuk Sediaan
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-slate-900 leading-relaxed">
                  {chemical.concentrationOrForm} ({chemical.physicalForm})
                </dd>
              </div>
            </dl>
            <div className="mt-4 rounded-lg border border-slate-100 bg-slate-50 p-4">
              <h3 className="text-xs font-semibold text-slate-500">Informasi Potensi Bahaya</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                {chemical.safety.potentialHazards}
              </p>
            </div>
          </section>
        )}

        {renderSection('pencegahan') && (
          <section className="print-break-inside-avoid rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#0F294A]">
              2. Tindakan Pencegahan, APD & Penyimpanan
            </h2>

            <div className="rounded-lg border border-slate-100 bg-slate-50 p-4">
              <h3 className="text-xs font-semibold text-slate-500">Tindakan Pencegahan Wajib</h3>
              <BulletList items={chemical.safety.preventiveMeasures} />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-4">
                <h3 className="text-xs font-semibold text-slate-500">
                  Alat Pelindung Diri (APD)
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                  {chemical.safety.ppeRequired}
                </p>
              </div>
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-4">
                <h3 className="text-xs font-semibold text-slate-500">
                  Penanganan dan Penyimpanan
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                  {chemical.safety.handlingAndStorage}
                </p>
              </div>
            </div>
          </section>
        )}

        {renderSection('p3k') && (
          <section className="print-break-inside-avoid rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#0F294A]">
              3. Pertolongan Pertama pada Kecelakaan (P3K)
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-4">
                <h3 className="text-xs font-semibold text-slate-500">Kontak Kulit</h3>
                <BulletList items={chemical.safety.firstAid.skinContact} />
              </div>
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-4">
                <h3 className="text-xs font-semibold text-slate-500">Kontak Mata</h3>
                <BulletList items={chemical.safety.firstAid.eyeContact} />
              </div>
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-4">
                <h3 className="text-xs font-semibold text-slate-500">Terhirup</h3>
                <BulletList items={chemical.safety.firstAid.inhalation} />
              </div>
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-4">
                <h3 className="text-xs font-semibold text-slate-500">Tertelan</h3>
                <BulletList items={chemical.safety.firstAid.ingestion} />
              </div>
            </div>
          </section>
        )}

        {renderSection('darurat-sds') && (
          <section className="print-break-inside-avoid rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#0F294A]">
              4. Penanganan Tumpahan, Kebakaran & Informasi SDS/MSDS
            </h2>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-4">
                <h3 className="text-xs font-semibold text-slate-500">Penanganan Tumpahan</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                  {chemical.safety.spillHandling}
                </p>
              </div>
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-4">
                <h3 className="text-xs font-semibold text-slate-500">Penanganan Kebakaran</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                  {chemical.safety.fireHandling}
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-4">
              <h3 className="text-xs font-semibold text-[#0F294A]">
                Informasi Dokumen SDS / MSDS
              </h3>
              <p className="mt-1.5 text-sm text-slate-800">
                <strong>Sumber Terverifikasi:</strong> {chemical.sds.sourceLabel}
              </p>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                <strong>Status SDS Produsen Individu:</strong> {chemical.sds.individualSdsStatus}
              </p>
              <div className="no-print mt-3 flex flex-wrap gap-2">
                <a
                  href={chemical.sds.referencePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0F294A] px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Buka Dokumen Klasifikasi GHS & Darurat (PDF)</span>
                </a>
                <button
                  type="button"
                  onClick={() => setQrOpen(true)}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
                >
                  <QrCode className="w-3.5 h-3.5" />
                  <span>QR Code Produk ({chemical.qrCodeId})</span>
                </button>
              </div>
            </div>
          </section>
        )}
      </div>

      <ChemicalQrModal chemical={chemical} isOpen={qrOpen} onClose={() => setQrOpen(false)} />
    </div>
  );
};
