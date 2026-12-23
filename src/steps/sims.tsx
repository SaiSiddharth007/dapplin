import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { shuffle, type Lang, type Step } from '../core/types';
import type { Play } from '../ui/player';
import { sfx, speak } from '../core/audio';
import { Pic, burst } from '../ui/bits';
import type { SimView } from '../three/scenes';
type S = Extract<Step, { k: 'sim' }>;
type V = { cur: string; seen: string[]; tap: (k: string) => void; s: S; n: number };
/** Experiments shown as film stills from the 3D studio, one for each step. */
const STILL: Record<string, string> = { water: 'cycle', floats: 'float', magnet: 'magnet', gravity: 'gravity', butterfly: 'fly', organs: 'organs', senses: 'senses', chain: 'chain' };
const D3 = ['solar', 'daynight', 'states', 'plant'];

/** Explore first, then learn the word for it. Every part answers when touched. */
export function Sim({ s, m, p }: { s: S; m: Lang; p: Play }) {
  const [cur, setCur] = useState(''), [seen, setSeen] = useState<string[]>([]), [n, setN] = useState(0), view = useRef<SimView | null>(null), wow = useRef(false), chain = ['water', 'butterfly', 'chain', 'circuit'].includes(s.id);
  const st = useRef(seen); st.current = seen;
  const tap = (k: string) => {
    const h = s.hots.find(x => x.k === k), i = s.hots.findIndex(x => x.k === k); if (!h) return;
    if (chain && i > st.current.length) { sfx.oops(); return; }
    sfx.note(4 + i); if (['water', 'floats'].includes(s.id)) sfx.splash(); if (s.id === 'gravity') sfx.whoosh();
    setCur(k); setN(x => x + 1); view.current?.show(k); const l = st.current.includes(k) ? st.current : [...st.current, k]; setSeen(l);
    speak([[m, h.say]]).then(ok => { if (l.length === s.hots.length) { p.ready(); if (ok && !wow.current && s.wow) { wow.current = true; sfx.spark(); burst(26); speak([s.wow]); } } });
    if (l.length === s.hots.length) setTimeout(p.ready, 4000);
  };
  const Flat = ({ circuit: Circuit, mix: Mix, sound: Sound } as Record<string, (v: V) => any>)[s.id], still = STILL[s.id];
  const v = { cur, seen, tap, s, n };
  return <div class={'sim x-' + s.id + (STILL[s.id] ? ' words' : '')}><div class="screen">{D3.includes(s.id) ? <Three id={s.id} tap={tap} view={view} cur={cur} s={s} /> : Flat ? <Flat {...v} /> : still ? <div class="still"><img key={cur} src={`/s/x-${still}-${cur || s.hots[0].k}.webp`} alt="" draggable={false} onClick={() => { const nx = s.hots.find(h => !st.current.includes(h.k)); if (nx) tap(nx.k); }} /></div> : null}</div>
    <div class="hots">{s.hots.map((h, i) => <button style={{ '--i': i }} class={'hot' + (h.k === cur ? ' on' : '') + (seen.includes(h.k) ? ' seen' : '') + (chain ? (i === seen.length ? ' next' : i > seen.length ? ' wait' : '') : '')} onClick={() => tap(h.k)}>{!still && <Pic e={h.pic!} />}<span>{h.label}</span></button>)}</div></div>;
}
function Three({ id, tap, view, cur, s }: { id: string; tap: (k: string) => void; view: { current: SimView | null }; cur: string; s: S }) {
  const ref = useRef<HTMLCanvasElement>(null), [flat, setFlat] = useState(false), t = useRef(tap); t.current = tap;
  useEffect(() => { let dead = false; (async () => { const g = await import('../three/stage'); if (!g.has3D()) return setFlat(true); const x = await import('../three/scenes'); if (dead || !ref.current) return; const f = (k: string) => t.current(k); view.current = id === 'solar' ? x.solar(ref.current, f) : id === 'daynight' ? x.daynight(ref.current, f) : id === 'states' ? x.states(ref.current) : x.plant(ref.current); })().catch(() => setFlat(true)); return () => { dead = true; view.current?.end(); view.current = null; }; }, []);
  const f = (k: string) => t.current(k); void f;
  return flat ? <div class="center"><Pic e={s.hots.find(h => h.k === cur)?.pic || s.hots[0].pic!} c="hop" key={cur} /></div> : <canvas ref={ref} />;
}
const say = (v: V, k: string) => () => v.tap(k);
const Circuit = (v: V) => { const o = (k: string) => v.seen.includes(k), lit = o('switch'); return <svg class={'circ' + (lit ? ' lit' : '')} viewBox="0 0 360 250"><rect x="60" y="60" width="240" height="140" rx="26" class={'wire' + (o('wire') ? ' on' : '')} /><rect x="60" y="60" width="240" height="140" rx="26" class="flow" /><g class={'prt' + (o('battery') ? ' on' : '')} onClick={say(v, 'battery')}><rect x="130" y="174" width="96" height="50" rx="10" fill="#e8402a" /><rect x="130" y="174" width="34" height="50" rx="10" fill="#3a1a3c" /><rect x="226" y="188" width="10" height="22" rx="4" fill="#ffb800" /><text x="190" y="207" fill="#fff">+</text><text x="146" y="207" fill="#fff">−</text></g><g class={'prt' + (o('bulb') ? ' on' : '')} onClick={say(v, 'bulb')}><circle class="halo" cx="180" cy="44" r="62" /><path d="M158 66q-20-14-18-36a40 40 0 0180 0q2 22-18 36v8h-44z" class="glass" /><rect x="162" y="72" width="36" height="16" rx="5" fill="#8d94a8" /><path d="M170 66l4-22 6 8 6-8 4 22" class="fil" /></g><g class={'prt' + (o('switch') ? ' on' : '')} onClick={say(v, 'switch')}><rect x="272" y="100" width="58" height="60" rx="14" fill="#35b04a" /><rect x="282" y={lit ? 106 : 130} width="38" height="24" rx="8" fill="#fff3d9" style="transition:.25s" /></g></svg>; };
const Mix = (v: V) => { const C: Record<string, [string, string, string]> = { ry: ['#e8301f', '#ffd21f', '#ff8a1a'], yb: ['#ffd21f', '#1f6fe8', '#2fae4a'], rb: ['#e8301f', '#1f6fe8', '#8a35b8'] }, c = C[v.cur]; return <svg class="mix" viewBox="0 0 360 230" key={v.n}><ellipse cx="180" cy="150" rx="150" ry="62" fill="#c98a55" /><ellipse cx="180" cy="142" rx="150" ry="62" fill="#e3bd8a" /><ellipse cx="180" cy="142" rx="124" ry="46" fill="#fff3d9" />{c ? <><g class="pa"><ellipse cx="180" cy="140" rx="70" ry="28" fill={c[0]} /></g><g class="pb"><ellipse cx="180" cy="140" rx="70" ry="28" fill={c[1]} /></g><g class="pc"><ellipse cx="180" cy="140" rx="96" ry="37" fill={c[2]} /><ellipse cx="150" cy="128" rx="26" ry="7" fill="#fff" opacity=".45" /></g></> : null}</svg>; };
function Sound(v: V) {
  const rows: [string, number, number, string][] = [['low', 146.8, 300, '#4a4fc4'], ['mid', 293.7, 210, '#35b04a'], ['high', 587.3, 120, '#f0508f']];
  return <svg class="harp" viewBox="0 0 360 230"><path d="M22 20h30l0 190H22z" fill="#a5673f" />{rows.map(([k, f, w, c], i) => <g onClick={() => { sfx.tone(f); v.tap(k); }}><rect x="40" y={26 + i * 66} width="310" height="58" fill="transparent" /><g key={k + (v.cur === k ? v.n : '')} class={'str ' + (v.cur === k ? 'go s' + i : '')}><path d={`M52 ${55 + i * 66}Q${52 + w / 2} ${55 + i * 66} ${52 + w} ${55 + i * 66}`} stroke={c} stroke-width={9 - i * 2.5} fill="none" stroke-linecap="round">{v.cur === k && <animate attributeName="d" dur={[.32, .17, .08][i] + 's'} repeatCount={[9, 17, 34][i]} values={[1, -1, 1].map(q => `M52 ${55 + i * 66}Q${52 + w / 2} ${55 + i * 66 + q * 34} ${52 + w} ${55 + i * 66}`).join(';')} />}</path></g><circle cx={52 + w} cy={55 + i * 66} r="9" fill="#ffb800" /><circle cx="52" cy={55 + i * 66} r="9" fill="#ffb800" /></g>)}</svg>;
}
void useMemo; void shuffle;
