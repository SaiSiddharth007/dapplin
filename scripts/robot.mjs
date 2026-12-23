// A robot child: plays real lessons by touching things until they work, and reports anything that gets stuck.
// node scripts/robot.mjs <base> <lang> <landId/lessonId,...> [WxH]
import { chromium } from 'playwright';
const [base, lang, list, wh = '390x844'] = process.argv.slice(2), [width, height] = wh.split('x').map(Number), q = list.split(',');
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }); let bad = 0;
const act = `(() => { const $ = s => [...document.querySelectorAll(s)].filter(e => !e.disabled && e.offsetParent !== null), pick = a => a[Math.floor(Math.random() * a.length)], hit = e => { if (!e) return; const r = e.getBoundingClientRect(), o = { bubbles: true, pointerId: 1, clientX: r.x + r.width / 2, clientY: r.y + r.height / 2 }; try { e.dispatchEvent(new PointerEvent('pointerdown', o)); e.dispatchEvent(new PointerEvent('pointerup', o)); } catch {} e.click(); };
 const k = document.querySelector('main')?.className.match(/k-(\\w+)/)?.[1]; if (!k) return;
 if (k === 'pop') { const f = document.elementFromPoint; $('.loon:not(.gone)').forEach(hit); return; }
 if (k === 'match') { const c = [...document.querySelectorAll('.col')].map(c => [...c.querySelectorAll('.tile:not(.won)')]); if (c[0]?.length) { hit(c[0][0]); setTimeout(() => hit(pick([...document.querySelectorAll('.col')][1].querySelectorAll('.tile:not(.won)') && [...[...document.querySelectorAll('.col')][1].querySelectorAll('.tile:not(.won)')])), 40); } return; }
 if (k === 'sort') return hit(pick($('.bin'))); if (k === 'build') return hit(pick($('.chip')));
 if (k === 'sim') { const n = $('.hot.next')[0] || $('.hot:not(.seen)')[0]; if (n) return hit(n); }
 if (k === 'choice') return hit(pick($('.choice')));
 if (k === 'math') { const t = $('.tile:not(.bad)'); if (t.length) return hit(pick(t)); const g = $('.thing:not(.got):not(.away), .bead:not(.gone), .pile, .bars > button'); if (g.length) return hit(pick(g)); const c = $('.stage .btn.wide'); if (c.length) return hit(c[0]);
   const sum = document.querySelector('.places') && [...document.querySelectorAll('.sum b')].map(e => +e.textContent); if (sum) { const d = sum[0] - sum[1], p = $('.places .btn'); return hit([...document.querySelectorAll('.places .btn')][d >= 10 ? 1 : 3]); }
   const pay = document.querySelector('.tag b'); if (pay) { const left = +pay.textContent.slice(1) - +document.querySelector('.till b').textContent.slice(1); return hit($('.purse .cash').filter(e => +e.textContent <= left).pop()); }
   const pt = [...document.querySelectorAll('.roti path:not(.on)')]; if (pt.length) return pt[0].dispatchEvent(new MouseEvent('click', { bubbles: true })); const kn = $('.stage .pm .btn'); if (kn.length) return hit(kn[kn.length - 1]); }
 if (k === 'pick') return hit(pick($('.tile:not(.bad)')));
})()`;
async function play(id) {
  const c = await b.newContext({ viewport: { width, height }, hasTouch: true }), p = await c.newPage(), er = new Set();
  p.on('pageerror', e => er.add('JS ' + e.message)); p.on('response', r => r.status() >= 400 && er.add(r.status() + ' ' + new URL(r.url()).pathname));
  await p.addInitScript(() => localStorage.setItem('dapplin.v1', JSON.stringify({ met: true, cls: 3, music: false, voice: false, done: {} })));
  await p.goto(`${base}/#/play/${id}`); await p.click(`.door[lang=${lang}]`); let last = -1, since = Date.now(), kind = '', slow = []; const t0 = Date.now();
  for (;;) {
    const s = await p.evaluate(() => { if (document.querySelector('.fin')) return { fin: 1 }; const st = document.querySelector('.stage'), w = document.documentElement.scrollWidth - innerWidth, over = st && getComputedStyle(st).overflowY !== 'hidden' ? st.scrollHeight - st.clientHeight : 0; return { n: +document.querySelector('.track')?.getAttribute('aria-valuenow'), k: document.querySelector('main')?.className.match(/k-(\w+)/)?.[1], go: !!document.querySelector('.foot .nextbtn:not(:disabled)'), w, over, left: document.querySelectorAll('.hot:not(.seen)').length }; });
    if (s.fin) break; if (s.w > 1) er.add(`sideways scroll ${s.w}px on ${s.k} ${s.n}`); if (s.over > 6) er.add(`needs scrolling ${s.over}px on ${s.k} step ${s.n}`);
    if (s.n !== last) { last = s.n; since = Date.now(); kind = s.k; } if (Date.now() - since > 24000) { er.add(`STUCK on step ${s.n} ${s.k}`); break; }
    if (s.k === 'trace' || s.k === 'rangoli') { const r = await (await p.$('.stage canvas'))?.boundingBox(); if (!r) continue; await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.mouse.down(); for (let i = 0; i < 13; i++) { const y = r.y + r.height * (i + .5) / 13; await p.mouse.move(r.x + (i % 2 ? r.width - 6 : 6), y, { steps: 3 }); await p.mouse.move(r.x + (i % 2 ? 6 : r.width - 6), y, { steps: 3 }); } await p.mouse.up(); }
    if (s.go && !(s.k === 'sim' && s.left)) await p.evaluate(() => document.querySelector('.foot .nextbtn').click()); else await p.evaluate(act);
    await p.waitForTimeout(90);
  }
  const real = [...er]; if (real.length) bad++; console.log(lang, wh, id, `${((Date.now() - t0) / 1000).toFixed(0)}s`, real.length ? 'PROBLEM ' + real.join(' | ') : 'ok'); await c.close();
}
setTimeout(() => { console.log('TIME LIMIT, left:', q.join()); process.exit(2); }, 85000);
await Promise.all(Array.from({ length: +(process.env.N || 4) }, async () => { while (q.length) { const id = q.shift(); await play(id).catch(e => { bad++; console.log(id, 'FAIL', e.message.slice(0, 160)); }); } })); await b.close(); process.exit(bad ? 1 : 0);
