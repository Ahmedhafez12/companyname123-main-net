import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, LazyMotion, domAnimation } from 'framer-motion';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { LocaleProvider } from './i18n';
import { loadTranslations, localeFromPath } from './i18n/useTranslation';
import LoadingScreen from './components/LoadingScreen';
// Self-hosted fonts (same families the site used from Google Fonts).
import './fonts.css';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import './index.css';

const App = lazy(() => import('./App'));

// Fetch this page's language in parallel with the App chunk.
loadTranslations(localeFromPath(window.location.pathname)).catch(() => {});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <LocaleProvider>
          {/* Components use the lightweight `m` (imported as `motion`); the
              animation features load here once. domMax includes layout
              animations, which a few pages use. */}
          <LazyMotion features={domAnimation} strict>
            <AnimatePresence mode="wait">
              <Suspense fallback={<LoadingScreen />}>
                <App />
              </Suspense>
            </AnimatePresence>
          </LazyMotion>
        </LocaleProvider>
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);
