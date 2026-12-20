import { defineConfig } from 'vite';

// Served from https://yh5050.github.io/Zelig_Design/
export default defineConfig({
  base: '/Zelig_Design/',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
});
