import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  plugins: [react()],
  // Scheduled articles: content/articles/*.md dated after the build date are left out of the live site.
  // Vercel previews show them so they can be reviewed before their date.
  define: {
    __BUILD_DATE__: JSON.stringify(process.env.BUILD_DATE ?? new Date().toISOString().slice(0, 10)),
    __SHOW_SCHEDULED__: JSON.stringify(process.env.VERCEL_ENV === 'preview' || process.env.SHOW_SCHEDULED === '1'),
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  // `vite build --ssr entry-server.tsx --outDir dist-ssr` is a build-time prerender bundle imported by
  // scripts/postbuild.mjs. Bundle these so Node ESM resolution of their CJS/ESM builds can't break it.
  ssr: {
    noExternal: ['framer-motion', 'lucide-react'],
  },
  build: {
    rollupOptions: {
      onwarn(warning, warn) {
        // entry-server.tsx imports every page eagerly on purpose (renderToString can't resolve React.lazy).
        if (isSsrBuild && /dynamic import will not move module into another chunk/.test(warning.message)) return;
        warn(warning);
      },
    },
  },
}));
