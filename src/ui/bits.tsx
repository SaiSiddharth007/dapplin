import { useEffect, useRef, useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import { at, clipId, picId, type LandId, type Lang, type Line, type Opt } from '../core/types';
import { DEEP, DYE } from '../three/dye';
import { TXT } from '../content/ui';
import { clock, onSpeak, sfx, speak, type Speaking } from '../core/audio';
import { save } from '../core/store';

/** A word's picture: a real photograph, or a scene from the 3D studio. */
export const Pic = ({ e, c = '' }: { e: string; c?: string }) => <img class={'pic ' + c} src={`/p/${picId(e)}.webp`} alt="" draggable={false} decoding="async" />;
/** A see-through 3D object, for counting and sorting by hand. */
export const Obj = ({ e, c = '' }: { e: string; c?: string }) => <img class={'pic obj ' + c} src={`/k/${picId(e)}.webp`} alt="" draggable={false} decoding="async" />;
export const tx = (k: keyof typeof TXT) => at(TXT[k], save.medium);
const I: Record<string, string> = {
  back: 'M15 5l-8 7 8 7', next: 'M9 5l8 7-8 7', home: 'M4 11.5L12 5l8 6.5M6.5 10v9h11v-9', cog: 'M5 7h14M5 12h14M5 17h14M9 5v4M15 10v4M8 15v4',
  ear: 'M5 9.5v5h3.2l4.3 3.8V5.700L8.2 9.500zM16 9a4.5 4.5 0 010 6M18.5 6.500a8 8 0 010 11', shelf: 'M4 9h16M4 18h16M7 9V5h3v4M14 9a2 2 0 110-4 2 2 0 010 4M8 18v-4.500h4V18M17 18l-2-4h4z', x: 'M6 6l12 12M18 6L6 18', check: 'M5 12.500l4.5 4.500L19 7', again: 'M5 12a7 7 0 112.3 5.200M5 19v-4.500h4.5', paw: 'M12 12c-3 0-5.5 2.5-5.5 5 0 1.7 1.3 2.5 2.8 2.5 1.2 0 1.7-.5 2.7-.5s1.5.5 2.7.5c1.5 0 2.8-.8 2.8-2.5 0-2.5-2.5-5-5.5-5M5.5 9.200v1.600M9.3 5v1.800M14.7 5v1.800M18.5 9.200v1.6', info: 'M12 8.5a3 3 0 100-6 3 3 0 000 6M5 20.5c.5-5 3-7.5 7-7.5s6.5 2.5 7 7.5', link: 'M14 5h5v5M19 5l-8 8M10 6H6.5A1.5 1.5 0 005 7.5v10A1.5 1.5 0 006.5 19h10a1.5 1.5 0 001.5-1.5V14', globe: 'M12 4a8 8 0 100 16 8 8 0 000-16M4.5 12h15M12 4c-5 5-5 11 0 16M12 4c5 5 5 11 0 16',
};
export const Icon = ({ n }: { n: string }) => <svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d={I[n]} fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round" /></svg>;
const EDGE: Record<string, string> = Object.fromEntries((Object.keys(DYE) as LandId[]).map(k => [DYE[k], DEEP[k]]));
const LIGHT = [DYE.te, DYE.hi, DYE.world];
/** Every pressable thing: one flat colour, one edge that goes flat under the finger. */
export const skin = (c: string) => ({ '--c': c, '--d': EDGE[c], '--on': LIGHT.includes(c) ? 'var(--ink)' : '#fff' });
export const Knob = ({ c, on, cls = '', label, children, off }: { c?: string; on: () => void; cls?: string; label?: string; children: ComponentChildren; off?: boolean }) =>
  <button class={'btn ' + (c && EDGE[c] ? '' : 'plain-btn ') + cls} style={c && EDGE[c] ? skin(c) : undefined} disabled={off} aria-label={label} onClick={() => { sfx.tap(); on(); }}>{children}</button>;
export const Say = ({ t, L }: { t?: string; L?: Lang }) => <span lang={L}>{t}</span>;
export const Face = ({ o }: { o: Opt }) => <>{o.pic && <Pic e={o.pic} />}{o.t && <span lang={o.L} class={'t ' + size(o.t)}>{o.t}</span>}</>;
export const size = (t: string) => { const n = [...t].filter(c => !/\p{M}/u.test(c)).length; return n < 3 ? 's1' : n < 7 ? 's2' : n < 14 ? 's3' : n < 28 ? 's4' : 's5'; };
export const colour = (l: LandId) => DYE[l];

/** What Pip is saying, lighting up word by word so children read along. */
let TIMES: Record<string, number[]> | null = null;
export const loadTimes = () => { if (!TIMES) fetch('/v/timings.json').then(r => r.json()).then(j => { TIMES = j; }).catch(() => {}); };
export function Caption({ ask, big }: { ask: Line[]; big?: boolean }) {
  const [sp, set] = useState<Speaking>(null); const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => onSpeak(set), []);
  const line = sp?.line || ask[0];
  useEffect(() => {
    if (!sp) return; let raf = 0; const ws = sp.line[1].split(/\s+/), ts = TIMES?.[clipId(sp.line)], total = sp.line[1].length;
    let c = 0; const starts = ts?.length === ws.length ? ts.map(x => x / 100) : ws.map(w => { const s = c / total * sp.dur; c += w.length + 1; return s; });
    const go = () => { raf = requestAnimationFrame(go); const t = clock() + .06; ref.current?.querySelectorAll('i').forEach((e, i) => e.classList.toggle('lit', starts[i] <= t)); };
    raf = requestAnimationFrame(go); return () => cancelAnimationFrame(raf);
  }, [sp]);
  if (!line) return null;
  return <p ref={ref} class={'cap' + (big ? ' big' : '') + (sp ? ' on' : '')} lang={line[0]} onClick={() => speak(ask)}>{line[1].split(/\s+/).map((w, i) => <><i key={line[1] + i}>{w}</i>{' '}</>)}</p>;
}

/** Beads and sparkles from the middle of the screen. */
export function burst(n = 26, x = .5, y = .45) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || save.calm) return;
  const box = document.createElement('div'); box.className = 'burst'; const cs = Object.values(DYE);
  for (let i = 0; i < n; i++) { const b = document.createElement('b'), a = Math.random() * 6.283, d = 18 + Math.random() * 46; b.style.cssText = `left:${x * 100}%;top:${y * 100}%;--c:${cs[i % 9]};--x:${Math.cos(a) * d}vmin;--y:${Math.sin(a) * d - 12}vmin;--s:${.5 + Math.random()};--d:${.8 + Math.random() * .8}s`; if (i % 4 === 0) b.className = 'ring'; box.append(b); }
  document.body.append(box); setTimeout(() => box.remove(), 1900);
}
