import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';

// Dev-only middleware: proxy /.netlify/functions/* to the function handlers.
// Lets `npm run dev` invoke Netlify Functions without needing `netlify dev`.
function netlifyFunctionsDev(env: Record<string, string>): Plugin {
  return {
    name: 'netlify-functions-dev',
    configureServer(server) {
      // Make function env vars available to handlers loaded below.
      for (const [k, v] of Object.entries(env)) {
        if (!process.env[k]) process.env[k] = v;
      }
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/.netlify/functions/')) return next();
        const fnName = req.url.replace('/.netlify/functions/', '').split('?')[0];
        try {
          const mod = await server.ssrLoadModule(`/netlify/functions/${fnName}.ts`);
          const chunks: Buffer[] = [];
          for await (const chunk of req) chunks.push(chunk as Buffer);
          const body = Buffer.concat(chunks).toString('utf8');
          const result = await mod.handler({ httpMethod: req.method || 'GET', body });
          res.statusCode = result.statusCode;
          for (const [k, v] of Object.entries(result.headers || {})) res.setHeader(k, v as string);
          res.end(result.body);
        } catch (err) {
          console.error(`[netlify-fn dev] ${fnName} failed:`, err);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Function failed in dev', detail: String(err) }));
        }
      });
    },
  };
}

// Build-only: preload the Latin files of the two main fonts so text renders in
// its final font sooner. Their file names carry a content hash, so the links
// are added after bundling.
function preloadMainFonts(): Plugin {
  const pattern = /(rubik|montserrat)-latin-wght-normal-[\w-]+\.woff2$/;
  return {
    name: 'preload-main-fonts',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        return Object.keys(ctx.bundle ?? {})
          .filter((file) => pattern.test(file))
          .map((file) => ({
            tag: 'link',
            attrs: { rel: 'preload', href: `/${file}`, as: 'font', type: 'font/woff2', crossorigin: '' },
            injectTo: 'head' as const,
          }));
      },
    },
  };
}

// Build-only: start downloading the current route's page chunk (and its
// language and navbar) right away, in parallel with React, instead of only
// after the app has started. A tiny inline script picks the files for the
// URL being opened, so other pages download nothing extra.
function preloadRouteChunks(): Plugin {
  const pages: Record<string, string> = {
    '/': 'src/pages/HomePage.tsx',
    '/about': 'src/pages/AboutPage.tsx',
    '/about/overview': 'src/pages/AboutUsPage.tsx',
    '/what-we-do/command-control': 'src/pages/CommandControlPage.tsx',
    '/what-we-do/telecommunications': 'src/pages/TelecommunicationsPage.tsx',
    '/what-we-do/fixed-wireless-access': 'src/pages/FixedWirelessAccessPage.tsx',
    '/customers': 'src/pages/CustomersPage.tsx',
    '/partners': 'src/pages/PartnersPage.tsx',
    '/contact': 'src/pages/ContactPage.tsx',
    '/privacy': 'src/pages/PrivacyPage.tsx',
    '/terms': 'src/pages/TermsPage.tsx',
    '/sitemap': 'src/pages/SitemapPage.tsx',
  };
  const extra = {
    en: 'src/i18n/translations/en.ts',
    ar: 'src/i18n/translations/ar.ts',
    dark: 'src/components/Navbar.tsx',
    light: 'src/components/WhiteBgNavbar.tsx',
    form: 'src/components/StickyContactForm.tsx',
  };
  return {
    name: 'preload-route-chunks',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        const bundle = ctx.bundle ?? {};
        const chunks = Object.values(bundle).filter((c) => c.type === 'chunk');
        const entry = chunks.find((c) => c.isEntry);
        if (!entry) return [];
        // Files the entry already loads on its own.
        const base = new Set<string>();
        const walk = (file: string, into: Set<string>) => {
          if (into.has(file)) return;
          into.add(file);
          const c = bundle[file];
          if (c?.type === 'chunk') c.imports.forEach((f) => walk(f, into));
        };
        walk(entry.fileName, base);
        const filesFor = (src: string) => {
          const chunk = chunks.find((c) => c.facadeModuleId?.replace(/\\/g, '/').endsWith(src));
          if (!chunk) throw new Error(`preload-route-chunks: no chunk for ${src}`);
          const files = new Set<string>();
          walk(chunk.fileName, files);
          const out: string[] = [];
          for (const f of files) {
            if (base.has(f)) continue;
            out.push(f);
            const css = (bundle[f] as { viteMetadata?: { importedCss: Set<string> } }).viteMetadata?.importedCss;
            css?.forEach((c) => out.push(c));
          }
          return out;
        };
        const routes = Object.fromEntries(Object.entries(pages).map(([p, src]) => [p, filesFor(src)]));
        const more = Object.fromEntries(Object.entries(extra).map(([k, src]) => [k, filesFor(src)]));
        const code =
          `(function(){var R=${JSON.stringify(routes)},X=${JSON.stringify(more)};` +
          `var p=location.pathname.replace(/\\/+$/,'')||'/',ar=/^\\/ar(\\/|$)/.test(p),b=ar?(p.slice(3)||'/'):p;` +
          `if(!R[b])return;var l=R[b].concat(ar?X.ar:X.en,b==='/'||b==='/about/overview'?X.dark:X.light,X.form),s={};` +
          `l.forEach(function(f){if(s[f])return;s[f]=1;var e=document.createElement('link');` +
          `if(/\\.css$/.test(f)){e.rel='preload';e.as='style'}else{e.rel='modulepreload'}e.crossOrigin='';` +
          `e.href='/'+f;document.head.appendChild(e)})})();`;
        return [{ tag: 'script', children: code, injectTo: 'head' as const }];
      },
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  resolve: {
    dedupe: ['react', 'react-dom', 'react-router-dom', 'framer-motion'],
  },
  // The build-time prerender (scripts/prerender.mjs) bundles its dependencies
  // so Node does not have to load CommonJS packages like react-helmet-async.
  ssr: { noExternal: true },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'framer-motion', 'react-error-boundary'],
  },
  plugins: [
    react(),
    netlifyFunctionsDev(loadEnv(mode, process.cwd(), '')),
    preloadMainFonts(),
    preloadRouteChunks(),
    // Bundle treemap (stats.html) only for `npm run analyze`.
    // Netlify compresses responses itself and images are pre-optimized with
    // `npm run optimize-images`, so no compression/image plugins run here.
    mode === 'analyze' &&
      visualizer({
        open: false,
        gzipSize: true,
        brotliSize: true,
        template: 'treemap',
      }),
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react-vendor';
        },
      },
    },
    // Hashed build output goes to /static/ (cached for a year in
    // netlify.toml), separate from the unhashed images in public/assets/.
    assetsDir: 'static',
    chunkSizeWarningLimit: 1000,
    cssCodeSplit: true,
    sourcemap: false,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
  },
}));