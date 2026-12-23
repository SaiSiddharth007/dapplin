import { LANGS, type Lang, type Lesson, type Line, type Step } from '../core/types';
import { land, landOrder } from './course';
import { NUMS } from './words';
import { PRAISE, RETRY, SAY, LAND } from './ui';

/** Everything a step can say out loud. The recorder and the preloader both use this list. */
export function linesOf(s: Step, m: Lang): Line[] {
  const r: Line[] = [...s.ask];
  const o = (x: { say?: Line }) => { if (x.say) r.push(x.say); };
  if (s.k === 'pick') { s.opts.forEach(o); if (s.why) r.push(s.why); }
  if (s.k === 'pop') s.good.forEach(o);
  if (s.k === 'match') s.pairs.forEach(p => { o(p.a); o(p.b); });
  if (s.k === 'sort') { s.items.forEach(o); s.bins.forEach(b => { if (b.t) r.push(b.say || [b.L || m, b.t]); }); }
  if (s.k === 'build') s.words.forEach(w => r.push([s.L, w]));
  if (s.k === 'math') {
    if (s.why) r.push(s.why);
    const top = { count: s.n[0], add: s.n[0] + s.n[1], take: s.n[1], share: s.n[0], measure: s.n[0] }[s.m as string] || 0;
    NUMS.slice(0, Math.min(20, top)).forEach(t => r.push([m, t[LANGS.indexOf(m)]]));
  }
  if (s.k === 'sim') { s.hots.forEach(h => r.push([m, h.say])); if (s.wow) r.push(s.wow); }
  if (s.k === 'choice') s.opts.forEach(c => { r.push([m, c.t], [m, c.re]); });
  return r;
}
/** How a lesson's name is spoken: letters in their own language, everything else in the learning language. */
export const titleLine = (l: Lesson, m: Lang): Line | null => {
  const own = /[\u0900-\u097f]/.test(l.title) ? 'hi' : /[\u0c00-\u0c7f]/.test(l.title) ? 'te' : 'en';
  if (/^-|^(ch|ee|oo|th) /.test(l.title) || /^[\d –]+$/.test(l.title)) return null;
  return [own === 'en' && m !== 'en' && !/^[A-Z]( [A-Z])+$/.test(l.title) ? m : own, l.title.replace(' ✦', '')];
};
export const commonLines = (m: Lang): Line[] => {
  const i = LANGS.indexOf(m);
  return [...PRAISE, ...RETRY, ...Object.values(SAY), ...Object.values(LAND).flatMap(l => [l.name, l.hello]), ...NUMS].map(t => [m, t[i]]);
};
export function allLines(m: Lang): Line[] {
  const seen = new Map<string, Line>();
  const add = (l: Line) => seen.set(l[0] + '|' + l[1], l);
  commonLines(m).forEach(add);
  landOrder(m).forEach(id => land(id, m).lessons.forEach(l => { const t = titleLine(l, m); if (t) add(t); l.steps.forEach(s => linesOf(s, m).forEach(add)); }));
  return [...seen.values()];
}
