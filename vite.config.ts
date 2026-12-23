import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
export default defineConfig({ plugins: [preact()], build: { target: ['es2020', 'chrome87', 'safari15', 'firefox90'], cssTarget: ['chrome111'], assetsInlineLimit: 2048, chunkSizeWarningLimit: 900 } });
