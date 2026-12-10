import { Writable } from 'node:stream';
import { renderToPipeableStream, renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import type { ReactNode } from 'react';
import type { HelmetServerState } from 'react-helmet-async';
import AppShell from './AppShell';
import { loadTranslations, localeFromPath } from './i18n/useTranslation';
export { SITE_URL } from './utils/PageSEO';

function tree(url: string, helmetContext: { helmet?: HelmetServerState }) {
  const Router = ({ children }: { children: ReactNode }) => (
    <StaticRouter location={url}>{children}</StaticRouter>
  );
  return <AppShell router={Router} helmetContext={helmetContext} />;
}

/** Render one URL to HTML, with its lazy page chunks and language loaded. */
export async function render(url: string): Promise<{ html: string; helmet: HelmetServerState }> {
  await loadTranslations(localeFromPath(url));
  // Pass 1 waits for every lazy component on the page to load. Its output
  // is discarded: React 18's streaming encoder can corrupt long runs of
  // multi-byte (Arabic) text at chunk boundaries.
  await new Promise<void>((resolve, reject) => {
    const discard = new Writable({ write: (_chunk, _enc, done) => done() });
    discard.on('finish', resolve);
    const stream = renderToPipeableStream(tree(url, {}), {
      onAllReady: () => stream.pipe(discard),
      onShellError: reject,
      onError: reject,
    });
  });
  // Pass 2: everything is loaded now, so nothing suspends.
  const helmetContext: { helmet?: HelmetServerState } = {};
  const html = renderToString(tree(url, helmetContext));
  return { html, helmet: helmetContext.helmet! };
}
