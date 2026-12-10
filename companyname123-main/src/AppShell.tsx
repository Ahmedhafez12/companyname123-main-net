import { StrictMode, Suspense, type ReactNode } from 'react';
import { AnimatePresence, LazyMotion, domAnimation } from 'framer-motion';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import { LocaleProvider } from './i18n';
import LoadingScreen from './components/LoadingScreen';
import App from './App';

/**
 * Everything inside the router. Shared by the browser entry (main.tsx) and
 * the build-time prerender (entry-server.tsx) so both render the same tree.
 */
export default function AppShell({
  router: Router,
  helmetContext,
}: {
  router: (props: { children: ReactNode }) => JSX.Element;
  helmetContext?: { helmet?: HelmetServerState };
}) {
  return (
    <StrictMode>
      <HelmetProvider context={helmetContext}>
        <Router>
          <LocaleProvider>
            {/* Components use the lightweight `m` (imported as `motion`); the
                animation features load here once. Pages with layout
                animations add domMax themselves. */}
            <LazyMotion features={domAnimation} strict>
              <AnimatePresence mode="wait">
                <Suspense fallback={<LoadingScreen />}>
                  <App />
                </Suspense>
              </AnimatePresence>
            </LazyMotion>
          </LocaleProvider>
        </Router>
      </HelmetProvider>
    </StrictMode>
  );
}
