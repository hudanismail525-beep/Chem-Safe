import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, X, Wifi, WifiOff, ShieldAlert } from 'lucide-react';
import { OfflineBanner } from './OfflineBanner';
import { PWAInstallButton } from './PWAInstallButton';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

const NAV_ITEMS = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/simbol-ghs', label: 'Simbol GHS' },
  { to: '/bahan', label: 'Daftar Bahan' },
  { to: '/darurat', label: 'Darurat' },
  { to: '/tentang', label: 'Tentang' },
];

export const Layout: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isOnline = useOnlineStatus();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#0F294A] whitespace-nowrap shrink-0"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 512 512"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="512" height="512" rx="108" fill="#0F294A" />
              <path d="M214 118H298" stroke="#E0F2FE" strokeWidth="24" strokeLinecap="round" />
              <path
                d="M226 118V204L142 354C133.5 369 144.3 388 161.6 388H350.4C367.7 388 378.5 369 370 354L286 204V118"
                stroke="#FFFFFF"
                strokeWidth="24"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M174 318H338L358 354C361.5 360.2 357 368 349.8 368H162.2C155 368 150.5 360.2 154 354L174 318Z"
                fill="#0284C7"
              />
              <rect
                x="356"
                y="102"
                width="54"
                height="54"
                rx="6"
                transform="rotate(45 383 129)"
                fill="#FFFFFF"
                stroke="#DC2626"
                strokeWidth="12"
              />
            </svg>
            <span>CHEM-SAFE</span>
          </Link>

          {/* Zone 2: Primary Text Navigation */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'border-[#0F294A] text-[#0F294A] font-semibold'
                      : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Primary Action & Connectivity Status */}
          <div className="flex items-center gap-3 shrink-0">
            <span
              className={`hidden lg:inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap ${
                isOnline ? 'text-teal-700' : 'text-amber-700'
              }`}
              title={
                isOnline
                  ? 'Perangkat terhubung ke internet'
                  : 'Perangkat offline — menggunakan cache lokal'
              }
            >
              {isOnline ? (
                <Wifi className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{isOnline ? 'Online' : 'Offline'}</span>
            </span>

            <PWAInstallButton variant="header" />

            <Link
              to="/darurat"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#0F294A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Prosedur Darurat</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-label="Buka menu navigasi"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 text-xs">
              <span className="font-medium text-slate-500">Lab Kimia SMAN 1 Malang</span>
              <span
                className={`inline-flex items-center gap-1 font-medium ${
                  isOnline ? 'text-teal-700' : 'text-amber-700'
                }`}
              >
                {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
                <span>{isOnline ? 'Online' : 'Mode Offline'}</span>
              </span>
            </div>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-sky-50 text-[#0F294A] font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-2">
              <PWAInstallButton variant="card" />
            </div>
          </div>
        )}
      </header>

      <OfflineBanner />

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="no-print border-t border-slate-200 bg-white mt-16">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="max-w-md">
              <p className="font-display text-base font-bold text-[#0F294A]">
                CHEM-SAFE · Laboratorium Kimia SMA Negeri 1 Malang
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Sistem informasi keselamatan bahan kimia berbasis klasifikasi GHS dan rujukan
                MSDS terkelompok untuk mendukung praktikum siswa yang aman dan tertib.
              </p>
              <p className="mt-3 text-xs text-slate-500">
                Status koneksi:{' '}
                <span className={isOnline ? 'text-teal-700 font-medium' : 'text-amber-700 font-medium'}>
                  {isOnline ? 'Terhubung (Online)' : 'Offline — menggunakan cache perangkat'}
                </span>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 text-sm">
              <div>
                <p className="font-semibold text-slate-900">Menu Utama</p>
                <ul className="mt-2.5 space-y-2 text-slate-600">
                  <li>
                    <Link to="/" className="hover:text-[#0F294A]">
                      Beranda
                    </Link>
                  </li>
                  <li>
                    <Link to="/simbol-ghs" className="hover:text-[#0F294A]">
                      Simbol Bahaya GHS
                    </Link>
                  </li>
                  <li>
                    <Link to="/bahan" className="hover:text-[#0F294A]">
                      Daftar Bahan Kimia
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Keselamatan</p>
                <ul className="mt-2.5 space-y-2 text-slate-600">
                  <li>
                    <Link to="/darurat" className="hover:text-[#0F294A]">
                      Penanganan Darurat
                    </Link>
                  </li>
                  <li>
                    <Link to="/tentang" className="hover:text-[#0F294A]">
                      Tentang CHEM-SAFE
                    </Link>
                  </li>
                  <li>
                    <a
                      href="/assets/aistudio/KONSEP_PITIOGRAM_HKI_revisi_c2e203f7.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#0F294A]"
                    >
                      Dokumen Referensi GHS (PDF)
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500">
            <p>
              Sumber data utama: Inventaris Lengkap Lab Kimia SMA Negeri 1 Malang. Selalu konfirmasi label botol sebelum praktikum.
            </p>
            <p className="font-mono">CHEM-SAFE · SMAN 1 Malang</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
