// Checks every lesson in every learning language without a browser.
import { readFileSync, existsSync, statSync } from 'node:fs';
const C = JSON.parse(readFileSync('.tmp/course.json')), lines = JSON.parse(readFileSync('.tmp/lines.json')), bad = []; let steps = 0, lessons = 0;
const file = (f, w) => { if (!existsSync('public' + f)) bad.push(`${w}: no picture ${f}`); else if (statSync('public' + f).size < 1500) bad.push(`${w}: blank picture ${f}`); };
const id = e => [...e].map(c => c.codePointAt(0).toString(16)).filter(c => c !== 'fe0f').join('-');
const drawn = ['🐍', '🥕', '✏️'];
const cover = (L, l) => l.story ? `/s/${l.id}-1.webp` : ['te', 'hi', 'en'].includes(L) && (/^[a-z]+[01]$/.test(l.id) && !/^([vcag]|snd)\d$/.test(l.id) || /^(t-|s\d$|[ndm]\d$)/.test(l.id)) ? `/c/w-${l.id}.webp` : `/c/c-${L}-${l.id}.webp`;
const face = o => (o.t || '') + '|' + (o.pic || '');
for (const [m, lands] of Object.entries(C)) for (const L of lands) { const ids = new Set(); for (const l of L.lessons) { lessons++; const w0 = `${m}/${L.id}/${l.id}`; if (ids.has(l.id)) bad.push(w0 + ' repeated id'); ids.add(l.id); if (!l.title) bad.push(w0 + ' no title'); file(cover(L.id, l), w0);
  l.steps.forEach((s, i) => { steps++; const w = `${w0}#${i} ${s.k}`; if (!s.ask?.length || s.ask.some(a => !a[1]?.trim())) bad.push(w + ': empty speech'); JSON.stringify(s, (k, v) => { if (k === 'pic' && v && !(s.k === 'math' && drawn.includes(v)) && !['tell', 'letterless', 'choice', 'mission', 'build0'].includes(s.k)) file(`/${s.k === 'math' ? 'k' : 'p'}/${id(v)}.webp`, w); if (v === undefined || v === 'undefined') bad.push(w + ': undefined ' + k); return v; });
    if (s.k === 'pick') { if (s.opts.length < 2) bad.push(w + ': one option'); if (new Set(s.opts.map(face)).size !== s.opts.length) bad.push(w + ': same option twice: ' + s.opts.map(face)); }
    if (s.k === 'match') { if (new Set(s.pairs.map(p => face(p.a))).size !== s.pairs.length || new Set(s.pairs.map(p => face(p.b))).size !== s.pairs.length) bad.push(w + ': pairs look alike: ' + s.pairs.map(p => face(p.a) + face(p.b))); }
    if (s.k === 'pop' && s.bad.some(x => face(x) === face(s.good[0]))) bad.push(w + ': wrong balloon looks right');
    if (s.k === 'sort') { if (s.items.some(x => !s.bins[x.bin])) bad.push(w + ': item without a basket'); if (new Set(s.items.map(face)).size !== s.items.length) bad.push(w + ': repeated item'); }
    if (s.k === 'build' && s.words.length < 2) bad.push(w + ': too short');
    if (s.k === 'choice' && s.opts.filter(o => o.good).length !== 1) bad.push(w + ': needs exactly one good choice');
    if (s.k === 'scene') file(`/s/${s.img}.webp`, w); }); } }
let miss = 0; for (const x of lines) { const f = `public/v/${x.l}/${x.id}.mp3`; if (!existsSync(f) || statSync(f).size < 700) { miss++; bad.push('no voice clip: ' + x.l + ' ' + x.t.slice(0, 50)); } }
const ours = { hi: /[\u0900-\u097f]/, te: /[\u0c00-\u0c7f]/ }; for (const x of lines) if (ours[x.l] && !ours[x.l].test(x.t) && !/^[\d\s–×½¼₹A-Za-z.,]+$/.test(x.t)) bad.push('wrong script: ' + x.l + ' ' + x.t);
console.log(`${lessons} lessons, ${steps} steps, ${lines.length} voice clips, ${bad.length} problems`); [...new Set(bad.map(b => b.replace(/^.*?: /, '')))].slice(0, 60).forEach(b => console.log(' -', b)); process.exit(bad.length ? 1 : 0);
