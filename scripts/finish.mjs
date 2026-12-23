// After the Vite build: writes the offline worker with the exact file list, the voice packs and word timings.
import { readFileSync, writeFileSync, readdirSync, copyFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
const assets = readdirSync('dist/assets').filter(f => !/vietnamese|latin-ext/.test(f)).map(f => '/assets/' + f);
const files = ['/', '/manifest.webmanifest', '/icon-192.png', '/c/hero.webp', '/c/herotall.webp', '/pip/idle.webp', '/pip/wave.webp', '/pip/talk.webp', '/pip/happy.webp', ...assets];
const v = createHash('sha1').update(files.join() + readFileSync('dist/index.html', 'utf8')).digest('hex').slice(0, 10);
writeFileSync('dist/sw.js', readFileSync('src/sw.js', 'utf8').replace('__VERSION__', v).replace('__FILES__', JSON.stringify(files)));
copyFileSync('scripts/timings.json', 'dist/v/timings.json');
const kb = files.slice(1).reduce((a, f) => a + statSync('dist' + f).size, 0) / 1024;
console.log('offline shell', files.length, 'files', Math.round(kb), 'KB, version', v);
