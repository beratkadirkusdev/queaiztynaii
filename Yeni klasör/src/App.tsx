import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider, useApp } from './context/AppContext';
import { FloatingPillHeader } from './components/layout/FloatingPillHeader';
import { StudioMenuDrawer } from './components/layout/StudioMenuDrawer';
import { StudioFooter } from './components/layout/StudioFooter';
import { GlobalAltQOverlay } from './components/overlay/GlobalAltQOverlay';

const HomePage = lazy(() => import('./pages/HomePage'));
const FeaturesPage = lazy(() => import('./pages/FeaturesPage'));
const CharactersPage = lazy(() => import('./pages/CharactersPage'));
const RoadmapPage = lazy(() => import('./pages/RoadmapPage'));
const EarlyAccessPage = lazy(() => import('./pages/EarlyAccessPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function RouteLoader() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center pt-28">
      <div className="studio-ceramic rounded-full px-5 py-2 font-mono text-xs font-semibold text-studio-slate">
        Quee — by Quezityn
      </div>
    </div>
  );
}

function AppShell() {
  const location = useLocation();
  const { setIsMenuOpen, prefersReducedMotion } = useApp();

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, setIsMenuOpen]);

  return (
    <div className="flex min-h-screen flex-col bg-studio-stone text-studio-ink">
      <FloatingPillHeader />
      <StudioMenuDrawer />

      <main className="flex-1">
        <Suspense fallback={<RouteLoader />}>
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.18, ease: 'easeOut' }}
            >
              <Routes location={location}>
                <Route path="/" element={<HomePage />} />
                <Route path="/features" element={<FeaturesPage />} />
                <Route path="/characters" element={<CharactersPage />} />
                <Route path="/roadmap" element={<RoadmapPage />} />
                <Route path="/early-access" element={<EarlyAccessPage />} />
                <Route path="/legal/privacy" element={<PrivacyPage />} />
                <Route path="/legal/terms" element={<TermsPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </Suspense>
      </main>

      <StudioFooter />
      <GlobalAltQOverlay />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </AppProvider>
  );
}
