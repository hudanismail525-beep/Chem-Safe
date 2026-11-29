import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Download, Printer, X, Copy, Check, ExternalLink } from 'lucide-react';
import { ChemicalProduct } from '../types/chemical';
import { GHS_CATEGORY_MAP } from '../data/ghsCategories';
import { ChemicalFormula } from './ChemicalFormula';
import { formatFormulaToUnicode } from '../utils/formatFormula';

interface ChemicalQrModalProps {
  chemical: ChemicalProduct;
  isOpen: boolean;
  onClose: () => void;
}

type QrPayloadMode = 'url' | 'text';

export const ChemicalQrModal: React.FC<ChemicalQrModalProps> = ({
  chemical,
  isOpen,
  onClose,
}) => {
  const [mode, setMode] = useState<QrPayloadMode>('url');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [qrError, setQrError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const detailPath = `/bahan/${chemical.id}`;
  const fullUrl =
    typeof window !== 'undefined' ? `${window.location.origin}${detailPath}` : detailPath;

  const isLocalOrPrivatePreview =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname.startsWith('ais-dev-'));

  const primaryFocus =
    chemical.ghsCodes
      .map((code) => `${code}: ${GHS_CATEGORY_MAP[code].focusEmergency}`)
      .join(' | ') || 'Gunakan APD standar lab';

  const formattedFormula = formatFormulaToUnicode(chemical.formula);

  const offlineTextPayload = [
    'CHEM-SAFE | Lab Kimia SMAN 1 Malang',
    `ID: ${chemical.qrCodeId}`,
    `Bahan: ${chemical.name}`,
    `Rumus: ${formattedFormula}`,
    `Sediaan: ${chemical.concentrationOrForm}`,
    `Simbol GHS: ${chemical.ghsCodes.join(', ')}`,
    `Bahaya: ${chemical.shortHazardSummary}`,
    `Darurat: ${primaryFocus}`,
  ].join('\n');

  const qrContent = mode === 'url' ? fullUrl : offlineTextPayload;

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    setQrError('');

    QRCode.toDataURL(qrContent, {
      width: 260,
      margin: 2,
      color: {
        dark: '#0F294A',
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (!cancelled) {
          setQrDataUrl(url);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setQrError(err instanceof Error ? err.message : 'Gagal membuat gambar QR Code.');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, qrContent]);

  if (!isOpen) return null;

  const handleDownloadPng = async () => {
    const exportCanvas = document.createElement('canvas');
    const width = 640;
    const height = 800;
    exportCanvas.width = width;
    exportCanvas.height = height;
    const ctx = exportCanvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = '#0F294A';
    ctx.fillRect(0, 0, width, 96);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('CHEM-SAFE · Lab Kimia SMAN 1 Malang', 32, 42);
    ctx.fillStyle = '#BAE6FD';
    ctx.font = '16px monospace';
    ctx.fillText(`ID Produk: ${chemical.qrCodeId}`, 32, 74);

    const qrCanvas = document.createElement('canvas');
    await QRCode.toCanvas(qrCanvas, qrContent, {
      width: 440,
      margin: 2,
      color: { dark: '#0F294A', light: '#FFFFFF' },
      errorCorrectionLevel: 'M',
    });
    ctx.drawImage(qrCanvas, 100, 124);

    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 23px sans-serif';
    const title = chemical.name.length > 42 ? `${chemical.name.slice(0, 39)}...` : chemical.name;
    ctx.fillText(title, 32, 616);

    ctx.fillStyle = '#334155';
    ctx.font = '18px monospace';
    ctx.fillText(`Rumus: ${formattedFormula}`, 32, 654);

    ctx.fillStyle = '#475569';
    ctx.font = '16px sans-serif';
    const formText =
      chemical.concentrationOrForm.length > 56
        ? `${chemical.concentrationOrForm.slice(0, 53)}...`
        : chemical.concentrationOrForm;
    ctx.fillText(`Sediaan: ${formText}`, 32, 686);

    ctx.fillStyle = '#B91C1C';
    ctx.font = 'bold 16px monospace';
    ctx.fillText(`Klasifikasi: ${chemical.ghsCodes.join(' · ')}`, 32, 722);

    ctx.fillStyle = '#64748B';
    ctx.font = '12px monospace';
    const footerLabel =
      mode === 'url' ? fullUrl : `Teks Offline (${chemical.qrCodeId})`;
    ctx.fillText(footerLabel.slice(0, 76), 32, 762);

    const dataUrl = exportCanvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `QR-CHEMSAFE-${chemical.id}-${mode}.png`;
    link.click();
  };

  const handlePrintQr = () => {
    window.print();
  };

  const handleCopyContent = async () => {
    try {
      await navigator.clipboard.writeText(qrContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 my-auto">
        <div className="no-print flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-mono text-sky-700">QR Code Produk Bahan Kimia</p>
            <h2 id="qr-modal-title" className="mt-1 text-lg font-bold text-slate-900">
              {chemical.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
            aria-label="Tutup modal QR"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Selector: URL Halaman Detail vs Teks Ringkas Offline */}
        <div className="no-print mt-4">
          <p className="text-xs font-semibold text-slate-700 mb-1.5">Isi Data di dalam QR Code:</p>
          <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-slate-200 bg-slate-50 p-1">
            <button
              type="button"
              onClick={() => setMode('url')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'url'
                  ? 'bg-[#0F294A] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tautan Halaman Detail
            </button>
            <button
              type="button"
              onClick={() => setMode('text')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'text'
                  ? 'bg-[#0F294A] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Teks Ringkas Offline
            </button>
          </div>
        </div>

        {/* Printable Label Card */}
        <div className="mt-4 flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50 p-5 text-center">
          <div className="rounded-lg border border-slate-200 bg-white p-3">
            {qrError ? (
              <div className="flex h-[240px] w-[240px] items-center justify-center p-4 text-xs text-red-700">
                {qrError}
              </div>
            ) : qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={`QR Code untuk ${chemical.name}`}
                width={240}
                height={240}
                className="block h-[240px] w-[240px]"
              />
            ) : (
              <div className="flex h-[240px] w-[240px] items-center justify-center text-xs text-slate-500">
                Membuat QR Code...
              </div>
            )}
          </div>
          <p className="mt-3 font-mono text-xs font-semibold text-[#0F294A]">
            {chemical.qrCodeId}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            <ChemicalFormula formula={chemical.formula} className="font-mono font-medium text-[#0F294A]" /> · {chemical.concentrationOrForm}
          </p>
          <p className="mt-1 text-xs font-medium text-red-700">
            {chemical.ghsCodes.join(' · ')}
          </p>
        </div>

        {/* Transparansi Isi QR Code */}
        <div className="no-print mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-700">
              {mode === 'url'
                ? 'Isi QR Code (URL Halaman Detail):'
                : 'Isi QR Code (Teks Langsung Tanpa Internet):'}
            </span>
            <button
              type="button"
              onClick={handleCopyContent}
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-teal-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copied ? 'Disalin' : 'Salin'}</span>
            </button>
          </div>

          <pre className="max-h-24 overflow-auto whitespace-pre-wrap break-all rounded-md border border-slate-200 bg-white p-2 font-mono text-[11px] text-slate-700">
            {qrContent}
          </pre>

          {mode === 'url' && (
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="text-slate-600">
                {isLocalOrPrivatePreview
                  ? 'Catatan: URL preview dev bersifat privat. Gunakan URL publik/deploy atau mode Teks Ringkas Offline saat dipindai dari HP lain.'
                  : 'Saat dipindai kamera HP, tautan ini langsung membuka halaman detail bahan kimia.'}
              </span>
              <a
                href={detailPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-sky-700 hover:underline whitespace-nowrap shrink-0"
              >
                <span>Buka</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
        </div>

        <div className="no-print mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleDownloadPng}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F294A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Unduh PNG</span>
          </button>
          <button
            type="button"
            onClick={handlePrintQr}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak QR</span>
          </button>
        </div>
      </div>
    </div>
  );
};
