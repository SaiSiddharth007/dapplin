import { defineConfig } from 'vite';
export default defineConfig({ publicDir: false, build: { ssr: 'scripts/lines.entry.ts', outDir: '.tmp', emptyOutDir: false, rollupOptions: { output: { entryFileNames: 'lines.js' } } } });
