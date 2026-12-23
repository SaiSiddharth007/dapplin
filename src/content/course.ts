import { LANGS, at, type Eg, type Land, type LandId, type Lang, type Lesson, type Line, type Opt, type Step, type T3 } from '../core/types';
import { DAYS, MONTHS, THEMES, NUMS, TENS, TALK, SENT, type W } from './words';
import * as LT from './letters';
import type { Lt } from './letters';
import type { Gram, GramSet } from './gram';
import { GRAMMAR_TE } from './grammarTe';
import { GRAMMAR_EN } from './grammarEn';
import { GRAMMAR_HI } from './grammarHi';
import { maths } from './maths';
import { science, life } from './science';
import { stories, heart } from './stories';
import { LAND, PARTS, SAY } from './ui';
import { MATHS_UP, SCIENCE_UP, ENGLISH_UP, HINDI_UP, type Up } from './upper';
import { ENGLISH_MORE, HINDI_MORE, LIFE_MORE, MATHS_MORE, SCIENCE_MORE, TELUGU_UP, WORLD } from './upper2';

const ix = (l: Lang) => LANGS.indexOf(l);
const chunk = <T,>(a: T[], n: number): T[][] => { const r: T[][] = []; for (let i = 0; i < a.length; i += n) r.push(a.slice(i, i + n)); if (r.length > 1 && r[r.length - 1].length < Math.min(3, n)) { const l = r.pop()!; r[r.length - 1].push(...l); } return r; };
const other = <T,>(a: T[], i: number, n: number) => Array.from({ length: Math.min(n, a.length - 1) }, (_, k) => a[(i + k + 1) % a.length]);

/** One language, taught through the medium m. */
function language(L: Lang, m: Lang): Lesson[] {
  const own = L === m, i = ix(L), out: Lesson[] = [];
  const s = (k: keyof typeof SAY): Line => [m, at(SAY[k], m)];
  const T = (t: T3) => at(t, m);
  const name = (ch: string) => (L === 'en' ? ch.toUpperCase() : ch.replace(/^అం$/, 'అం').replace(/^ం$/, 'సున్న'));
  const show = (ch: string) => (L === 'en' ? ch + ch.toLowerCase() : ch);

  /* letters */
  const letterSet = (set: Lt[], id: string, part?: T3) => chunk(set, 4).forEach((g, n) => {
    const steps: Step[] = [];
    g.forEach((x, k) => {
      steps.push({ k: 'letter', L, ch: show(x.ch), name: name(x.ch), word: x.word, pic: x.pic, mean: own ? undefined : T(x.m), ask: [[L, name(x.ch)], [L, x.word], ...(own ? [] : [[m, T(x.m)] as Line])] });
      steps.push({ k: 'trace', L, ch: show(x.ch), name: name(x.ch), ask: [s('paint'), [L, name(x.ch)]] });
      if (k % 2) {
        const o = [g[k], ...other(g, k, 2)];
        steps.push({ k: 'pick', ask: [s('which'), [L, name(x.ch)]], opts: o.map(z => ({ t: show(z.ch), L, say: [L, name(z.ch)] as Line })), a: 0 });
      }
    });
    const t = g[0];
    steps.push({ k: 'pop', L, ask: [s('popit'), [L, name(t.ch)]], good: [{ t: show(t.ch), L, say: [L, name(t.ch)] }], bad: g.slice(1).map(z => ({ t: show(z.ch), L })) });
    steps.push({ k: 'match', ask: [s('match')], pairs: g.slice(0, 4).map(z => ({ a: { t: show(z.ch), L, say: [L, name(z.ch)] as Line }, b: { pic: z.pic, say: [L, z.word] as Line } })) });
    out.push({ id: id + n, L, pic: g[0].pic, title: g.map(z => z.ch).join(' '), part: !n && part ? T(part) : undefined, steps });
  });
  if (L === 'te') { letterSet(LT.TE_V, 'v', PARTS.letters); letterSet(LT.TE_C, 'c'); }
  if (L === 'hi') { letterSet(LT.HI_V, 'v', PARTS.letters); letterSet(LT.HI_C, 'c'); }
  if (L === 'en') letterSet(LT.EN_A, 'a', PARTS.letters);

  /* vowel signs, or English sound families */
  if (L !== 'en') letterSet(L === 'te' ? LT.TE_GW : LT.HI_GW, 'g', PARTS.signs);
  else chunk(LT.EN_S, 2).forEach((g, n) => out.push({ id: 'snd' + n, L, pic: g[0].rows[0][0], title: g.map(x => x.pat).join('  '), part: n ? undefined : T(PARTS.signs), steps: g.flatMap((f, fi): Step[] => {
    const o = g[1 - fi] || g[0];
    return [
      { k: 'tell', title: f.pat, pic: f.rows[0][0], ask: [s('same'), ...f.rows.map(r => [L, r[1]] as Line)], eg: f.rows.map(([pic, t]): Eg => ({ t, L, pic })) },
      { k: 'pick', ask: [s('spell'), [L, f.rows[1][1]]], pic: undefined, opts: [f.rows[1], f.rows[2], o.rows[0]].map(r => ({ t: r[1], L, say: [L, r[1]] as Line })), a: 0 },
      { k: 'match', ask: [s('match')], pairs: f.rows.map(r => ({ a: { t: r[1], L, say: [L, r[1]] as Line }, b: { pic: r[0], say: [L, r[1]] as Line } })) }];
  }) }));

  /* picture words */
  const card = (w: W): Step => ({ k: 'card', L, word: w.t[i], pic: w.pic, mean: own ? undefined : T(w.t), ask: [[L, w.t[i]], ...(own ? [] : [[m, T(w.t)] as Line, [L, w.t[i]] as Line])] });
  const hear = (ws: W[], k: number): Step => ({ k: 'pick', ask: [s('which'), [L, ws[k].t[i]]], show: ws[k].t[i], showL: L, opts: [ws[k], ...other(ws, k, 3)].map(w => ({ pic: w.pic, say: [L, w.t[i]] as Line })), a: 0 });
  const read = (ws: W[], k: number): Step => ({ k: 'pick', ask: [s('spell'), [L, ws[k].t[i]]], pic: ws[k].pic, opts: [ws[k], ...other(ws, k, 2)].map(w => ({ t: w.t[i], L, say: [L, w.t[i]] as Line })), a: 0 });
  THEMES.forEach((th, n) => chunk(th.words, 4).forEach((ws, h) => out.push({ id: th.id + h, L, pic: h ? ws[0].pic : th.pic, title: T(th.title) + (h ? ' ✦' : ''), part: !n && !h ? T(PARTS.words) : undefined, steps: [
    card(ws[0]), card(ws[1]), hear(ws, 0), card(ws[2]), card(ws[3]), hear(ws, 3),
    { k: 'pop', L, ask: [s('popword'), [L, ws[1].t[i]]], good: [{ pic: ws[1].pic, say: [L, ws[1].t[i]] }], bad: [ws[0], ws[2], ws[3]].map(w => ({ pic: w.pic })) },
    read(ws, 2),
    { k: 'match', ask: [s('match')], pairs: ws.map(w => ({ a: { t: w.t[i], L, say: [L, w.t[i]] as Line }, b: { pic: w.pic, say: [L, w.t[i]] as Line } })) }] })));

  /* numbers */
  const nums = [...NUMS.map((t, k) => ({ n: k + 1, t })), ...TENS.slice(2).map((t, k) => ({ n: (k + 3) * 10, t }))];
  chunk(nums, 5).forEach((g, n) => out.push({ id: 'n' + n, L, pic: '🔢', title: `${g[0].n} – ${g[g.length - 1].n}`, part: n ? undefined : T(PARTS.numbers), steps: [
    ...g.map((x): Step => ({ k: 'card', L, word: x.t[i], mean: String(x.n), ask: [[L, x.t[i]]] })),
    ...[1, g.length - 1].map((k): Step => ({ k: 'pick', ask: [s('which'), [L, g[k].t[i]]], show: g[k].t[i], showL: L, opts: [g[k], ...other(g, k, 2)].map(x => ({ t: String(x.n) })), a: 0 })),
    { k: 'match', ask: [s('match')], pairs: g.slice(0, 4).map(x => ({ a: { t: x.t[i], L, say: [L, x.t[i]] as Line }, b: { t: String(x.n), say: [L, x.t[i]] as Line } })) }] }));

  /* days and months */
  ([[DAYS, 'd', ['Days of the week', 'सप्ताह के दिन', 'వారంలో రోజులు']], [MONTHS, 'm', ['Months of the year', 'साल के महीने', 'సంవత్సరంలో నెలలు']]] as [T3[], string, T3][]).forEach(([list, id, title]) => chunk(list.map((t, k) => ({ n: k + 1, t })), id === 'd' ? 7 : 6).forEach((g, n) => out.push({ id: id + n, L, pic: '', title: T(title) + (n ? ' ✦' : ''), part: id === 'd' ? T(PARTS.time) : undefined, steps: [
    ...g.slice(0, 4).map((x): Step => ({ k: 'card', L, word: x.t[i], mean: own ? String(x.n) : `${x.n}. ${T(x.t)}`, ask: [[L, x.t[i]], ...(own ? [] : [[m, T(x.t)] as Line, [L, x.t[i]] as Line])] })),
    { k: 'pick', ask: [s('which'), [L, g[2].t[i]]], opts: [g[2], g[0], g[1]].map(x => ({ t: x.t[i], L, say: [L, x.t[i]] as Line })), a: 0 },
    ...g.slice(4).map((x): Step => ({ k: 'card', L, word: x.t[i], mean: own ? String(x.n) : `${x.n}. ${T(x.t)}`, ask: [[L, x.t[i]], ...(own ? [] : [[m, T(x.t)] as Line])] })),
    { k: 'pick', ask: [[m, T(['What comes next?', 'इसके बाद क्या आएगा?', 'దీని తర్వాత ఏమి వస్తుంది?'])], [L, g[4].t[i]]], show: g[4].t[i], showL: L, opts: [g[5], g[1], g[3]].map(x => ({ t: x.t[i], L, say: [L, x.t[i]] as Line })), a: 0 },
    { k: 'match', ask: [s('match')], pairs: g.slice(0, 4).map(x => ({ a: { t: x.t[i], L, say: [L, x.t[i]] as Line }, b: { t: String(x.n), say: [L, x.t[i]] as Line } })) }] })));

  /* talk */
  TALK.forEach((t, n) => out.push({ id: 't-' + t.id, L, pic: t.pic, title: T(t.title), part: n ? undefined : T(PARTS.talk), steps: [
    card(t.rows[0]), card(t.rows[1]), hear(t.rows, 1), card(t.rows[2]), card(t.rows[3]), hear(t.rows, 3), card(t.rows[4]), card(t.rows[5]), hear(t.rows, 5), read(t.rows, 0)] }));

  /* sentence trains */
  SENT.forEach((t, n) => out.push({ id: t.id, L, pic: t.rows[0].pic, title: T(t.title), part: n ? undefined : T(PARTS.sentences), steps: t.rows.flatMap((r, k): Step[] => [
    ...(k < 2 ? [card(r)] : []),
    { k: 'build', L, pic: r.pic, words: r.t[i].split(' '), mean: own ? undefined : T(r.t), ask: [s('build'), [L, r.t[i]]] }]) }));

  if (L === 'te') out.push(...upper(TELUGU_UP, m, 'te'));
  if (L !== 'te') out.push(...grammar(L === 'en' ? GRAMMAR_EN : GRAMMAR_HI, m, true), ...upper(L === 'en' ? [...ENGLISH_UP, ...ENGLISH_MORE] : [...HINDI_UP, ...HINDI_MORE], m, L));
  return out;
}

/** The dash that marks a gap should never be read aloud. */
const quiet = (s: string) => s.replace(/_+/g, '…').trim();
const SIGNS: Record<string, string> = { 'ం': 'సున్న', 'ఁ': 'అరసున్న', 'ః': 'విసర్గ', '।': 'पूर्ण विराम' };
const sayable = (s: string, L: Lang): string | null => {
  if (SIGNS[s]) return SIGNS[s];
  if (/_|→|×|\bU\b|\bI\b(?! )|[=+?"“]|^\W+$/.test(s) && !(L === 'en' && /[a-z]{3}/.test(s))) {
    // Speak the result side of "a + b = ab", and both halves of pairs.
    const t = s.replace(/=/g, ',').replace(/[+→×]/g, ',').replace(/_+/g, '').replace(/["“”]/g, '').replace(/\s+,/g, ',').replace(/\s{2,}[UI ]+$/, '').trim();
    return /[\u0900-\u0d7fA-Za-z]/.test(t) ? t : null;
  }
  return s.replace(/_+/g, '').replace(/ → /g, ', ').replace(/\s{2,}[UI ]+$/, '').trim();
};
function grammar(set: GramSet, m: Lang, inLand = false): Lesson[] {
  const L = set.L, T = (t: T3) => at(t, m), own = L === m;
  const opt = (o: string | T3): Opt => {
    if (typeof o !== 'string') return { t: T(o), L: m, say: [m, T(o)] };
    const v = /^[UI]( [UI])+$/.test(o) ? o.replace(/U/g, 'గురువు').replace(/I/g, 'లఘువు').replace(/ /g, ', ') : sayable(o, L); return { t: o, L, say: v && /[\u0900-\u0d7fA-Za-z]/.test(v) ? [L, v] : undefined };
  };
  return set.list.map((g: Gram, n): Lesson => {
    const tells: Step[] = g.slides.map(sl => {
      const eg = (sl.eg || '').split('\n').filter(Boolean).map((r): Eg => { const c = r.split('|').map(x => x.trim()); return { t: c[0], L, mean: L === 'te' ? (m === 'te' ? undefined : c[m === 'en' ? 1 : 2]) : c[m === 'en' ? 1 : m === 'hi' ? 2 : 3] || undefined, pic: c[4] }; });
      return { k: 'tell', title: T(sl.t), pic: g.pic, ask: [[m, T(sl.b)], ...eg.map(e => sayable(e.t, L)).filter(Boolean).map(v => [L, v!] as Line)], eg };
    });
    const games: Step[] = [
      ...(g.sorts || []).map((x): Step => ({ k: 'sort', ask: [[m, T(x.q)]], bins: x.bins.map(opt), items: x.items.flatMap((r, bin) => r.split('|').map(t => ({ ...opt(t), bin }))) })),
      ...g.quiz.map((x): Step => ({ k: 'pick', ask: [[m, T(x.q)], ...(x.show && sayable(x.show, L) ? [[L, sayable(x.show, L)!] as Line] : [])], show: x.show && quiet(x.show), showL: L, opts: x.o.map(opt), a: 0 })),
      ...(g.build || []).map((x): Step => ({ k: 'build', L, words: x.w.split(' '), mean: own ? undefined : T(x.m), ask: [[m, at(SAY.build, m)], [L, x.w]] }))];
    // Teach a little, play a little: never more than two rules before a game.
    const steps: Step[] = [];
    tells.forEach((t, k) => { steps.push(t); if (k % 2 === 1 && games.length > 1) steps.push(games.shift()!); });
    steps.push(...games);
    return { id: 'g-' + g.id, L, pic: g.pic, title: T(g.title), part: inLand && !n ? T(PARTS.grammar) : undefined, steps };
  });
}

/** Class 3 to 7 lessons: learn one idea, see it worked, then prove it. */
function upper(list: Up[], m: Lang, L: Lang | null): Lesson[] {
  const T = (t: T3) => at(t, m), own = L || m;
  // Sums are shown, not read out; words in the language being learned are spoken.
  const say = (s: string): Line | null => (L && s && !/[=+×÷]|\?/.test(s) ? [L, s.replace(/_+/g, ' ').replace(/[“”]/g, '').trim()] : null);
  return list.map((u): Lesson => ({ id: 'u-' + u.id, L: L || undefined, pic: '', title: T(u.title), c: u.c, art: (u as { art?: string }).art, steps: [
    ...u.teach.map((x): Step => { const eg = (x.eg || '').split('\n').filter(Boolean).map((r): Eg => { const c = r.split('|'); return { t: c[0], L: own, mean: c[m === 'en' ? 1 : m === 'hi' ? 2 : 3] }; }); return { k: 'tell', title: T(x.t), pic: '', ask: [[m, T(x.b)], ...eg.map(e => say(e.t)).filter(Boolean) as Line[]], eg }; }),
    ...(u.sort ? [{ k: 'sort', ask: [[m, T(u.sort.q)]], bins: u.sort.bins.map(b => ({ t: T(b), L: m })), items: [u.sort.a, u.sort.b].flatMap((g, bin) => g.split(' ').map(pic => ({ pic, bin }))) } as Step] : []),
    ...(u.ask || []).map(([q, ...o]): Step => ({ k: 'pick', ask: [[m, T(q)]], opts: o.map(t => ({ t: T(t), L: m, say: [m, T(t)] as Line })), a: 0 })),
    ...u.quiz.map(([q, show, ...o]): Step => ({ k: 'pick', ask: [[m, T(q)]], show: show ? show.replace(/_+/g, '…') : undefined, showL: own, opts: o.map(t => ({ t, L: own, say: say(t) || undefined })), a: 0 })),
  ] }));
}
/** Which classes a lesson is for. 0 is Kindergarten. */
export function classOf(land: LandId, id: string): [number, number] {
  if (land === 'maths') { const M: Record<string, [number, number]> = { c5: [0, 1], c10: [0, 1], c20: [0, 2], cmp: [0, 2], add1: [0, 2], add2: [1, 3], sub1: [1, 3], pv: [1, 3], skip: [1, 3], mul1: [2, 4], mul2: [2, 5], div: [2, 5], frac: [2, 5], solid: [1, 5], patt: [0, 2], rang: [0, 7], clock: [1, 4], money: [1, 5], meas: [1, 3], graph: [2, 6] }; return M[id] || [0, 7]; }
  if (land === 'science') return ({ solar: [2, 7], day: [1, 4], states: [2, 6], cycle: [2, 6], float: [0, 4], magnet: [2, 6], circuit: [3, 7], mix: [0, 3], sound: [2, 6], gravity: [3, 7] } as Record<string, [number, number]>)[id] || [0, 7];
  if (land === 'life') return ({ alive: [0, 3], plant: [1, 5], fly: [0, 4], organs: [2, 7], senses: [0, 3], homes: [0, 4], chain: [3, 7], health: [0, 4] } as Record<string, [number, number]>)[id] || [0, 7];
  if (land === 'stories') return ({ kalam: [2, 7], raman: [3, 7], gaura: [3, 7], savitri: [3, 7], well: [1, 7], jackal: [1, 7], cats: [0, 7], mice: [1, 7], hare: [0, 7], croc: [1, 7], doves: [0, 7], moon: [0, 6], tortoise: [1, 7], tenali: [2, 6] } as Record<string, [number, number]>)[id] || [0, 5];
  if (land === 'heart') return [0, 7];
  if (land === 'grammar') { const i = GRAMMAR_TE.list.findIndex(g => 'g-' + g.id === id); return i < 5 ? [1, 5] : i < 13 ? [2, 7] : [5, 7]; }
  if (/^[vca]\d/.test(id)) return [0, 2]; if (/^(g\d|snd)/.test(id)) return [1, 3]; if (/^n\d/.test(id)) return [0, 3]; if (/^[dm]\d$/.test(id)) return [1, 4]; if (/^t-/.test(id)) return [1, 5]; if (/^s\d/.test(id)) return [2, 5]; if (/^g-/.test(id)) return [2, 6];
  return [0, 4];
}

const memo = new Map<string, Land>();
export function land(id: LandId, m: Lang): Land {
  const key = id + m;
  if (!memo.has(key)) {
    const lessons = id === 'grammar' ? grammar(GRAMMAR_TE, m) : id === 'maths' ? [...maths(m), ...upper([...MATHS_UP, ...MATHS_MORE], m, null)] : id === 'science' ? [...science(m), ...upper([...SCIENCE_UP, ...SCIENCE_MORE], m, null)] : id === 'life' ? [...life(m), ...upper(LIFE_MORE, m, null)] : id === 'world' ? upper(WORLD, m, null) : id === 'stories' ? stories(m) : id === 'heart' ? heart(m) : language(id, m);
    lessons.forEach(l => { l.c ||= classOf(id, l.id); });
    memo.set(key, { id, name: at(LAND[id].name, m), hello: at(LAND[id].hello, m), lessons });
  }
  return memo.get(key)!;
}
/** The two languages a child is here to learn come first, then their own. */
export const landOrder = (m: Lang): LandId[] => {
  const langs: LandId[] = m === 'te' ? ['en', 'hi', 'te', 'grammar'] : m === 'hi' ? ['te', 'grammar', 'en', 'hi'] : ['te', 'grammar', 'hi', 'en'];
  return [langs[0], 'maths', 'stories', ...langs.slice(1, 2), 'science', 'world', ...langs.slice(2, 3), 'life', 'heart', langs[3]];
};
