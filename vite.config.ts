import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base keeps the static build portable across GitHub Pages,
// Netlify, Vercel, and local previews without changing asset URLs.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2022',
  },
});
