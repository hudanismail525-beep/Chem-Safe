import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { GhsClassificationPage } from './pages/GhsClassificationPage';
import { ChemicalListPage } from './pages/ChemicalListPage';
import { ChemicalDetailPage } from './pages/ChemicalDetailPage';
import { EmergencyPage } from './pages/EmergencyPage';
import { AboutPage } from './pages/AboutPage';

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
};

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="simbol-ghs" element={<GhsClassificationPage />} />
          <Route path="bahan" element={<ChemicalListPage />} />
          <Route path="bahan/:id" element={<ChemicalDetailPage />} />
          <Route path="darurat" element={<EmergencyPage />} />
          <Route path="tentang" element={<AboutPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
