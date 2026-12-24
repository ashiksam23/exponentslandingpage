import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { contentPlugin } from './scripts/vite-content';

// Scheduled articles: content/articles/*.md dated after the build date are left out of the live site.
// Vercel previews show them so they can be reviewed before their date.
const BUILD_DATE = process.env.BUILD_DATE ?? new Date().toISOString().slice(0, 10);
const SHOW_SCHEDULED = process.env.VERCEL_ENV === 'preview' || process.env.SHOW_SCHEDULED === '1';

export default defineConfig(({ isSsrBuild }) => ({
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  plugins: [react(), contentPlugin({ root: __dirname, isLive: (date) => SHOW_SCHEDULED || date <= BUILD_DATE })],
  define: {
    __BUILD_DATE__: JSON.stringify(BUILD_DATE),
    __SHOW_SCHEDULED__: JSON.stringify(SHOW_SCHEDULED),
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  // `vite build --ssr entry-server.tsx --outDir dist-ssr` is a build-time prerender bundle imported by
  // scripts/postbuild.mjs. Bundle these so Node ESM resolution of their CJS/ESM builds can't break it.
  ssr: {
    noExternal: ['lucide-react'],
  },
  build: {
    // Read (then deleted) by scripts/postbuild.mjs to preload each route's own chunks.
    manifest: !isSsrBuild,
    rollupOptions: {
      onwarn(warning, warn) {
        // entry-server.tsx imports every page eagerly on purpose (renderToString can't resolve React.lazy).
        if (isSsrBuild && /dynamic import will not move module into another chunk/.test(warning.message)) return;
        warn(warning);
      },
    },
  },
}));
