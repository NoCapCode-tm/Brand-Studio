import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Supports root domain (https://brandstudio.nocapcode.cloud) and dynamic sub-path via VITE_BASE_PATH
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || '/',
  css: {
    modules: {
      localsConvention: 'camelCase',
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('gsap')) return 'gsap-vendor';
            if (id.includes('lucide-react')) return 'icons-vendor';
            if (id.includes('react-helmet-async')) return 'helmet-vendor';
            if (id.includes('react')) return 'react-vendor';
          }
        },
      },
    },
  },
  ssr: {
    noExternal: ['react-helmet-async'],
  },
});
