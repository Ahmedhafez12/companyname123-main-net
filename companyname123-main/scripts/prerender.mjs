#!/usr/bin/env node
// Build step (runs after `vite build` and the SSR build, see package.json):
// render every route to static HTML so that link previews (WhatsApp,
// LinkedIn, X, Slack...) and search engines get each page's own title,
// description and content without running JavaScript. The browser then
// hydrates the HTML (src/main.tsx).
//
// Output, using Netlify's pretty URLs (/about is served from about.html):
//   dist/index.html, dist/about.html, dist/ar.html, dist/ar/about.html, ...
//   dist/spa.html     the untouched app shell, used for any other URL
//   dist/sitemap.xml  English and Arabic pages with hreflang alternates

import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');

// Keep in step with the <Route>s in src/App.tsx.
const PAGES = [
  '/',
  '/about',
  '/about/overview',
  '/what-we-do/telecommunications',
  '/what-we-do/command-control',
  '/what-we-do/fixed-wireless-access',
  '/customers',
  '/partners',
  '/contact',
  '/privacy',
  '/terms',
  '/sitemap',
];
const arabic = (p) => (p === '/' ? '/ar' : `/ar${p}`);

// React warns that layout effects do not run on the server; that is expected
// here (they run after hydration), so keep the build log readable.
const consoleError = console.error;
console.error = (msg, ...rest) => {
  if (typeof msg === 'string' && msg.includes('useLayoutEffect does nothing on the server')) return;
  consoleError(msg, ...rest);
};

const { render, SITE_URL } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
const shell = await readFile(join(dist, 'index.html'), 'utf8');
await writeFile(join(dist, 'spa.html'), shell);

// Tags the shell carries for the home page; each page brings its own.
const stripPageTags = (html) =>
  html
    .replace(/<title>[\s\S]*?<\/title>\s*/, '')
    .replace(/<meta\s[^>]*?(?:name="description"|property="og:|name="twitter:)[^>]*>\s*/g, '');

const failures = [];
for (const url of PAGES.flatMap((p) => [p, arabic(p)])) {
  try {
    const { html, helmet } = await render(url);
    const head = ['title', 'meta', 'link', 'script']
      .map((k) => helmet[k].toString())
      .filter(Boolean)
      .join('\n    ');
    const page = stripPageTags(shell)
      .replace(/<html[^>]*>/, `<html ${helmet.htmlAttributes.toString()}>`)
      .replace('</head>', `    ${head}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
    if (!page.includes(html)) throw new Error('could not place the rendered HTML');
    const file = url === '/' ? 'index.html' : `${url.slice(1)}.html`;
    await mkdir(dirname(join(dist, file)), { recursive: true });
    await writeFile(join(dist, file), page);
    console.log(`prerendered ${url.padEnd(34)} -> dist/${file}`);
  } catch (err) {
    failures.push(url);
    console.error(`prerender failed for ${url}:`, err);
  }
}
if (failures.length) {
  console.error(`prerender: ${failures.length} page(s) failed: ${failures.join(', ')}`);
  process.exit(1);
}

const entry = (p) => {
  const en = `${SITE_URL}${p === '/' ? '/' : p}`;
  const ar = `${SITE_URL}${arabic(p)}`;
  const alts =
    `      <xhtml:link rel="alternate" hreflang="en" href="${en}"/>\n` +
    `      <xhtml:link rel="alternate" hreflang="ar" href="${ar}"/>\n` +
    `      <xhtml:link rel="alternate" hreflang="x-default" href="${en}"/>\n`;
  return [en, ar].map((loc) => `  <url>\n    <loc>${loc}</loc>\n${alts}  </url>`).join('\n');
};
await writeFile(
  join(dist, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    PAGES.map(entry).join('\n') +
    '\n</urlset>\n',
);
console.log(`sitemap.xml: ${PAGES.length * 2} URLs`);

await rm(ssrDir, { recursive: true, force: true });
