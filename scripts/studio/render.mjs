// node scripts/studio/render.mjs <kenney folder> <font folder> <out folder> <samples> name:WxH ...
import { chromium } from 'playwright'; import { createServer } from 'vite'; import { writeFileSync, mkdirSync, readFileSync, existsSync } from 'node:fs';
const [k, f, out, n, ...jobs] = process.argv.slice(2); mkdirSync(out, { recursive: true });
const s = await createServer({ configFile: false, root: 'scripts/studio', server: { port: 4200 + (process.pid % 90), hmr: false, fs: { strict: false } }, logLevel: 'error', optimizeDeps: { entries: ['studio.html'] } }); await s.listen(); const url = s.resolvedUrls.local[0];
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1400, height: 900 } }); p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => /error|warn/.test(m.type()) && console.log('LOG', m.text().slice(0, 200)));
p.on('response', r => r.status() >= 400 && console.log('HTTP', r.status(), r.url().slice(-90)));
await p.goto(`${url}studio.html?k=${encodeURIComponent(k)}&f=${encodeURIComponent(f)}`); await p.waitForFunction(() => window.ready, null, { timeout: 20000 });
// Jobs are name:WxH, or a .json list of { id, w, h, spec }. Finished pictures are skipped, so a run can be repeated.
const list = jobs.flatMap(j => j.endsWith('.json') ? JSON.parse(readFileSync(j, 'utf8')) : [{ id: j.split(':')[0], w: +j.split(':')[1].split('x')[0], h: +j.split('x')[1], again: 1 }]);
const at0 = +(process.env.FROM || 0) * list.length | 0; list.push(...list.splice(0, at0)); if (process.env.BACK) list.reverse();
let done = 0; for (const { id, w, h, spec, again, n: m } of list) { const file = `${out}/${id}.webp`; if (!again && existsSync(file)) continue; try { let r, buf; for (let go = 0; go < 4; go++) { if (go || (done && done % 24 === 0)) { await p.reload(); await p.waitForFunction(() => window.ready, null, { timeout: 30000 }); } r = await p.evaluate(a => window.shoot(...a), [spec || id, w, h, m || +n]); buf = Buffer.from(r.url.split(',')[1], 'base64'); if (buf.length > w * h * .022) break; buf = null; } if (!buf) throw new Error('came out blank'); writeFileSync(file, buf); done++; if (list.length < 12 || done % 20 === 0) console.log(id, r.ms + 'ms', 'setup', r.tm, 'tris', r.tris, 'all', r.all, done + '/' + list.length); } catch (e) { console.log(id, 'FAIL', e.message.slice(0, 200)); } }
console.log('rendered', done);
await b.close(); await s.close(); process.exit(0);
