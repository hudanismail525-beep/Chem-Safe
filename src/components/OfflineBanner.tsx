import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineBanner: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print border-b border-amber-300 bg-amber-50 px-4 py-2 text-xs text-amber-950"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 text-center font-medium">
        <WifiOff className="w-4 h-4 shrink-0 text-amber-700" />
        <span>
          Mode Offline Aktif — Anda sedang mengakses data keselamatan yang tersimpan di cache perangkat. Data baru atau tautan eksternal yang belum tersimpan mungkin tidak tersedia.
        </span>
      </div>
    </div>
  );
};
