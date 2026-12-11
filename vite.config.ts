import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves this project from a sub-path (/PORTFOLIOMADHAN/), so asset
// URLs must carry that prefix there. Vercel serves the same app from the domain
// root and sets VERCEL=1 during its builds, so the base stays '/' in that case.
const base = process.env.VERCEL ? '/' : '/PORTFOLIOMADHAN/';

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
