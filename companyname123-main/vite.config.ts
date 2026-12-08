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

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  resolve: {
    dedupe: ['react', 'react-dom', 'react-router-dom', 'framer-motion'],
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'framer-motion', 'react-error-boundary'],
  },
  plugins: [
    react(),
    netlifyFunctionsDev(loadEnv(mode, process.cwd(), '')),
    preloadMainFonts(),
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
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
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