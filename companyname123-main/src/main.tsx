import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import AppShell from './AppShell';
import { loadTranslations, localeFromPath } from './i18n/useTranslation';
// Self-hosted fonts (same families the site used from Google Fonts).
import './fonts.css';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import './index.css';

const container = document.getElementById('root')!;
const app = <AppShell router={BrowserRouter} />;

// Pages are prerendered at build time (scripts/prerender.mjs). When the HTML
// is there, React takes it over in place; otherwise (dev server, unknown
// URLs) it renders from scratch.
if (container.hasChildNodes()) {
  // Hydration has to match the prerendered HTML, so wait for this page's
  // language before starting.
  loadTranslations(localeFromPath(window.location.pathname)).then(
    () => hydrateRoot(container, app),
    () => createRoot(container).render(app),
  );
} else {
  // Fetch this page's language right away, in parallel with the page chunk.
  loadTranslations(localeFromPath(window.location.pathname)).catch(() => {});
  createRoot(container).render(app);
}
