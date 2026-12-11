import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

// EDIT: If deploying to GitHub Pages under a repo subpath (e.g., https://username.github.io/repo-name/),
// set `base: '/repo-name/'` below. For custom domains, Vercel, or Netlify, keep `base: '/'`.
export default defineConfig({
  plugins: [react()],
  base: '/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
