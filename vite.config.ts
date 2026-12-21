import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    host: true,
  },
  preview: {
    port: 4173,
    host: true,
  },
  build: {
    target: ['es2020', 'safari15'],
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          motion: ['framer-motion'],
          dexie: ['dexie'],
          literature: [
            './src/data/waite1910.ts',
            './src/data/waite1910.zh.ts',
            './src/data/bookT.ts',
            './src/data/primarySources.ts',
            './src/data/traditionLiterature.ts',
          ],
        },
      },
    },
  },
});
