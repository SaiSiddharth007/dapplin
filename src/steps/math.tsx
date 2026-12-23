import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { LANGS, shuffle, type Lang, type Step } from '../core/types';
import type { Play } from '../ui/player';
import { NUMS } from '../content/words';
import { sfx, speak } from '../core/audio';
import { Icon, Knob, Obj as Pic, tx } from '../ui/bits';
import { DYE } from '../three/dye';
import { Solid } from './solid';
type P<K extends Step['k']> = { s: Extract<Step, { k: K }>; m: Lang; p: Play };
type Q = P<'math'>;
const CS = Object.values(DYE);
const num = (m: Lang, n: number) => n > 0 && n <= 20 && speak([[m, NUMS[n - 1][LANGS.indexOf(m)]]]);

/** Three number tiles; appears once the child has worked it out with their hands. */
function Answer({ a, p, s, near }: { a: number; p: Play; s: Q['s']; near?: number[] }) {
  const os = useMemo(() => shuffle([...new Set([a, ...(near || [a + 1, a > 1 ? a - 1 : a + 2])])].slice(0, 3)), []), [bad, setBad] = useState<number[]>([]), [won, setWon] = useState(false);
  return <div class="tiles n3 answer">{os.map((o, i) => <button style={{ '--i': i }} class={'tile' + (bad.includes(o) ? ' bad' : '') + (won && o === a ? ' won' : '') + (bad.length > 1 && o === a ? ' hint' : '')} disabled={won || bad.includes(o)} onClick={() => { if (o === a) { setWon(true); p.ok(s.why); } else { setBad([...bad, o]); p.no(); } }}><span class="t s1">{o}</span></button>)}</div>;
}
export function MathStep(q: Q) {
  switch (q.s.m) {
    case 'count': return <Count {...q} />; case 'add': return <Add {...q} />; case 'take': return <Take {...q} />; case 'compare': return <Compare {...q} />;
    case 'line': return <Line {...q} />; case 'place': return <Place {...q} />; case 'array': return <Rows {...q} />; case 'share': return <Share {...q} />;
    case 'fraction': return <Roti {...q} />; case 'pattern': return <Pattern {...q} />; case 'clock': return <Clock {...q} />; case 'money': return <Money {...q} />;
    case 'measure': return <Measure {...q} />; case 'bars': return <Bars {...q} />; case 'solid': return <Solid {...q} />;
  }
}
const Thing = ({ e, on, cls = '', i = 0 }: { e: string; on?: () => void; cls?: string; i?: number }) => <button class={'thing ' + cls} style={{ '--i': i }} onClick={on}><Pic e={e} /></button>;

function Count({ s, m, p }: Q) {
  const n = s.n[0], [got, setGot] = useState<number[]>([]);
  return <div class="mbox"><div class={'field q' + (n > 12 ? 3 : n > 6 ? 2 : 1)}>{Array.from({ length: n }, (_, i) => <button class={'thing' + (got.includes(i) ? ' got' : '')} style={{ '--i': i }} onClick={() => { if (got.includes(i)) return; const g = [...got, i]; setGot(g); sfx.note(3 + g.length % 10); num(m, g.length); }}><Pic e={s.pic!} />{got.includes(i) && <b>{got.indexOf(i) + 1}</b>}</button>)}</div>{got.length === n ? <Answer a={n} {...{ p, s }} /> : <div class="bign">{got.length || '\u00a0'}</div>}</div>;
}
function Add({ s, m, p }: Q) {
  const [a, b] = s.n, [k, setK] = useState(0), all = a + b, seat = (i: number) => i < k;
  const side = (from: number, to: number) => <div class="tray2">{Array.from({ length: to - from }, (_, j) => { const i = from + j; return <button class={'bead' + (seat(i) ? ' gone' : '')} style={{ '--c': from ? CS[3] : CS[1] }} onClick={() => { if (!seat(i)) { setK(k + 1); sfx.note(3 + k); num(m, k + 1); } }}><Pic e={s.pic!} /></button>; })}</div>;
  return <div class="mbox"><div class="sum"><b style={{ '--c': CS[1] }}>{a}</b><i>+</i><b style={{ '--c': CS[3] }}>{b}</b><i>=</i><b class="q">{k === all ? '?' : k || '?'}</b></div><div class="two">{side(0, a)}{side(a, all)}</div><div class="bowl">{Array.from({ length: k }, (_, i) => <span class="drop"><Pic e={s.pic!} /></span>)}</div>{k === all && <Answer a={all} {...{ p, s }} />}</div>;
}
function Take({ s, m, p }: Q) {
  const [a, b] = s.n, [out, setOut] = useState<number[]>([]), done = out.length === b;
  return <div class="mbox"><div class="sum"><b style={{ '--c': CS[1] }}>{a}</b><i>−</i><b style={{ '--c': CS[3] }}>{b}</b><i>=</i><b class="q">?</b></div><div class="field q2">{Array.from({ length: a }, (_, i) => <button class={'thing' + (out.includes(i) ? ' away' : '')} style={{ '--i': i }} onClick={() => { if (done || out.includes(i)) return; setOut([...out, i]); sfx.whoosh(); num(m, out.length + 1); }}><Pic e={s.pic!} /></button>)}</div>{done && <Answer a={a - b} {...{ p, s }} />}</div>;
}
function Compare({ s, p }: Q) {
  const [a, b] = s.n, [w, setW] = useState(0), big = a > b ? -1 : 1;
  const side = (n: number, d: number) => <button class={'pile' + (w === d ? ' won' : '')} disabled={!!w} onClick={() => { if (d === big) { setW(d); sfx.whoosh(); p.ok(s.why); } else p.no(); }}><div>{Array.from({ length: n }, () => <Pic e={s.pic!} />)}</div><b>{n}</b></button>;
  return <div class="cmp">{side(a, -1)}<div class={'croc' + (w ? ' eat' : '')} style={{ '--f': w === 1 ? -1 : 1 }}><svg viewBox="0 0 120 100"><g class="up"><path d="M112 50Q60 8 8 14q-6 8 4 12l12 2 2 8 9-5 4 8 9-4 5 7 9-3 5 6 9-1 6 5Z" fill="#35b04a" /><circle cx="84" cy="22" r="11" fill="#fff" /><circle cx="81" cy="23" r="5.5" fill="#3a1a3c" /></g><g class="dn"><path d="M112 50Q60 92 8 86q-6-8 4-12l12-2 2-8 9 5 4-8 9 4 5-7 9 3 5-6 9 1 6-5Z" fill="#249a3c" /></g></svg></div>{side(b, 1)}</div>;
}
function Line({ s, m, p }: Q) {
  const [a, b] = s.n, [h, setH] = useState(0), lo = Math.max(0, a - 1), hi = a + b + 1, N = hi - lo;
  return <div class="mbox"><div class="nline"><div class="frog" style={{ left: `calc(${(a + h - lo + .5) / (N + 1) * 100}%)`, '--h': h }} key={h}><Pic e="🐸" /></div>{Array.from({ length: N + 1 }, (_, i) => <b class={lo + i === a + h ? 'on' : lo + i > a && lo + i < a + h ? 'was' : ''}>{lo + i}</b>)}</div>{h < b ? <Knob c={DYE.maths} cls="wide" on={() => { setH(h + 1); sfx.pop(); num(m, h + 1); }}>{tx('hop')} {b - h}</Knob> : <Answer a={a + b} {...{ p, s }} />}</div>;
}
function Place({ s, p }: Q) {
  const n = s.n[0], [t, setT] = useState(0), [o, setO] = useState(0), v = t * 10 + o, won = useRef(false);
  useEffect(() => { if (v === n && !won.current) { won.current = true; p.ok(s.why); } }, [v]);
  const lock = v === n;
  return <div class="mbox"><div class="sum"><b style={{ '--c': CS[1] }}>{n}</b><i>=</i><b class={'q' + (v > n ? ' over' : '')}>{v}</b></div><div class="places"><div><div class="rods">{Array.from({ length: t }, () => <u>{Array.from({ length: 10 }, () => <i />)}</u>)}</div><div class="pm"><Knob cls="icon" label="-10" off={!t || lock} on={() => setT(t - 1)}>−</Knob><b>10</b><Knob c={DYE.grammar} cls="icon" label="+10" off={t > 9 || lock} on={() => { setT(t + 1); sfx.note(4 + t); }}>+</Knob></div></div><div><div class="ones">{Array.from({ length: o }, () => <i />)}</div><div class="pm"><Knob cls="icon" label="-1" off={!o || lock} on={() => setO(o - 1)}>−</Knob><b>1</b><Knob c={DYE.en} cls="icon" label="+1" off={o > 8 || lock} on={() => { setO(o + 1); sfx.note(6 + o); }}>+</Knob></div></div></div></div>;
}
function Rows({ s, p }: Q) {
  const [r, c] = s.n, [k, setK] = useState(0);
  return <div class="mbox"><div class="sum"><b style={{ '--c': CS[1] }}>{r}</b><i>×</i><b style={{ '--c': CS[3] }}>{c}</b><i>=</i><b class="q">{k ? k * c : '?'}</b></div><div class="grid" style={{ '--n': c }}>{Array.from({ length: r }, (_, i) => <div class={i < k ? 'on' : ''}>{Array.from({ length: c }, (_, j) => <span style={{ '--i': j }}>{i < k && <Pic e={s.pic!} />}</span>)}</div>)}</div>{k < r ? <Knob c={DYE.maths} cls="wide" on={() => { setK(k + 1); for (let i = 0; i < c; i++) setTimeout(() => sfx.note(3 + k + i), i * 55); }}>{tx('row')}</Knob> : <Answer a={r * c} near={[r * c + c, r * c - 1]} {...{ p, s }} />}</div>;
}
function Share({ s, p }: Q) {
  const [n, k] = s.n, [d, setD] = useState(0), kids = ['🐶', '🐇', '🐱', '🐁', '🐘'];
  return <div class="mbox"><div class="bowl short">{Array.from({ length: n - d }, () => <span><Pic e={s.pic!} /></span>)}</div><div class="kids">{Array.from({ length: k }, (_, i) => <div><div class="plate">{Array.from({ length: Math.floor(d / k) + (i < d % k ? 1 : 0) }, () => <span class="drop"><Pic e={s.pic!} /></span>)}</div><Pic e={kids[i % 5]} /></div>)}</div>{d < n ? <Knob c={DYE.maths} cls="wide" on={() => { setD(d + 1); sfx.drop(); sfx.note(4 + d % 9); }}>{tx('deal')}</Knob> : <Answer a={n / k} {...{ p, s }} />}</div>;
}
function Roti({ s, p }: Q) {
  const [a, b] = s.n, [on, setOn] = useState<number[]>([]), won = useRef(false);
  const arc = (i: number) => { const t = (x: number) => [100 + 84 * Math.sin(x / b * 6.2832), 100 - 84 * Math.cos(x / b * 6.2832)], [x1, y1] = t(i), [x2, y2] = t(i + 1); return `M100 100L${x1} ${y1}A84 84 0 ${1 / b > .5 ? 1 : 0} 1 ${x2} ${y2}Z`; };
  const tap = (i: number) => { if (won.current) return; const n = on.includes(i) ? on.filter(x => x !== i) : [...on, i]; setOn(n); sfx.note(4 + n.length * 2); if (n.length === a) { won.current = true; p.ok(s.why); } };
  return <div class="mbox"><svg class="roti" viewBox="0 0 200 200"><circle cx="100" cy="106" r="92" fill="#7a3d22" opacity=".25" /><circle cx="100" cy="100" r="92" fill="#d99a55" /><circle cx="100" cy="100" r="86" fill="#f2cc8f" />{Array.from({ length: b }, (_, i) => <path d={arc(i)} class={on.includes(i) ? 'on' : ''} onClick={() => tap(i)} />)}<g fill="#b8733a" opacity=".45" pointer-events="none">{[[70, 60, 6], [130, 72, 8], [80, 130, 9], [126, 138, 6], [100, 40, 4], [52, 100, 5], [150, 108, 5]].map(([x, y, r]) => <ellipse cx={x} cy={y} rx={r} ry={r * .7} />)}</g></svg><div class="frac"><b>{on.length}</b><i /><b>{b}</b></div></div>;
}
function Pattern({ s, p }: Q) {
  const seq = s.opts!.slice(0, s.a!), os = useMemo(() => shuffle(s.opts!.slice(s.a!).map((o, i) => ({ o, i }))), []), [won, setWon] = useState(false), [bad, setBad] = useState<number[]>([]);
  return <div class="mbox"><div class="thread">{seq.map((o, i) => <span style={{ '--i': i }}><Pic e={o.pic!} /></span>)}<span class={'hole' + (won ? ' ok' : '')}>{won ? <Pic e={s.opts![s.a!].pic!} /> : '?'}</span></div><div class="tiles n3">{os.map(({ o, i }) => <button class={'tile' + (bad.includes(i) ? ' bad' : '') + (won && !i ? ' won' : '')} disabled={won || bad.includes(i)} onClick={() => { if (!i) { setWon(true); p.ok(s.why); } else { setBad([...bad, i]); p.no(); } }}><Pic e={o.pic!} /></button>)}</div></div>;
}
function Clock({ s, p }: Q) {
  const [h, mi] = s.n, [t, setT] = useState(12 * 60), won = useRef(false), ref = useRef<SVGSVGElement>(null), drag = useRef<number | null>(null), goal = (h % 12) * 60 + mi, now = ((t % 720) + 720) % 720;
  const check = (x: number) => { if ((((Math.round(x / 30) * 30) % 720) + 720) % 720 === goal && !won.current) { won.current = true; setT(goal + 720); p.ok(s.why); } };
  const ang = (e: PointerEvent) => { const b = ref.current!.getBoundingClientRect(); return Math.atan2(e.clientX - b.left - b.width / 2, -(e.clientY - b.top - b.height / 2)) / 6.2832 * 60; };
  const add = (d: number) => { if (won.current) return; const n = Math.round((t + d) / 30) * 30; setT(n); sfx.tap(); setTimeout(() => check(n), 250); };
  return <div class="mbox"><svg ref={ref} class="clock" viewBox="0 0 200 200" onPointerDown={e => { if (won.current) return; drag.current = ang(e); (e.currentTarget as Element).setPointerCapture(e.pointerId); }} onPointerMove={e => { if (drag.current === null || won.current) return; const a = ang(e); let d = a - drag.current; if (d > 30) d -= 60; if (d < -30) d += 60; drag.current = a; setT(x => x + d); }} onPointerUp={() => { drag.current = null; const n = Math.round(t / 30) * 30; if (!won.current) { setT(n); check(n); } }}>
    <circle cx="100" cy="104" r="94" fill="#3a1a3c" opacity=".2" /><circle cx="100" cy="100" r="94" fill={DYE.maths} /><circle cx="100" cy="100" r="85" fill={DYE.te} /><circle cx="100" cy="100" r="78" fill="#fffaf0" />{Array.from({ length: 12 }, (_, i) => <text x={100 + 62 * Math.sin((i + 1) / 12 * 6.2832)} y={107 - 62 * Math.cos((i + 1) / 12 * 6.2832)} text-anchor="middle">{i + 1}</text>)}
    <g transform={`rotate(${t / 2} 100 100)`}><path d="M100 104V62" stroke={DYE.grammar} stroke-width="11" stroke-linecap="round" /></g><g transform={`rotate(${t * 6} 100 100)`}><path d="M100 106V40" stroke={DYE.science} stroke-width="7" stroke-linecap="round" /></g><circle cx="100" cy="100" r="8" fill="#3a1a3c" /></svg><div class="pm"><Knob cls="icon" label="back" on={() => add(-30)}>−</Knob><b class="digi">{Math.floor(now / 60) || 12}:{String(Math.floor(now % 60)).padStart(2, '0')}</b><Knob c={DYE.maths} cls="icon" label="forward" on={() => add(30)}>+</Knob></div></div>;
}
const CASH: [number, string][] = [[1, 'coin'], [2, 'coin'], [5, 'coin gold'], [10, 'note n10'], [20, 'note n20'], [50, 'note n50']];
function Money({ s, p }: Q) {
  const n = s.n[0], [paid, setPaid] = useState<number[]>([]), sum = paid.reduce((a, b) => a + b, 0), won = useRef(false);
  const list = CASH.filter(([v]) => v <= n);
  return <div class="mbox"><div class="shop"><div class="tag"><Pic e={s.pic!} /><b>₹{n}</b></div><div class={'till' + (sum > n ? ' over' : sum === n ? ' ok' : '')}><b>₹{sum}</b><div>{paid.map((v, i) => <button class={'cash ' + CASH.find(c => c[0] === v)![1]} onClick={() => { if (!won.current) { setPaid(paid.filter((_, j) => j !== i)); sfx.drop(); } }}>{v}</button>)}</div></div></div><div class="purse">{list.map(([v, c]) => <button class={'cash ' + c} disabled={sum >= n} onClick={() => { const x = sum + v; setPaid([...paid, v]); sfx.tone(700 + v * 18); if (x === n && !won.current) { won.current = true; p.ok(s.why); } else if (x > n) p.no(); }}>{v}</button>)}</div></div>;
}
function Measure({ s, m, p }: Q) {
  const n = s.n[0], [k, setK] = useState(0), won = useRef(false);
  return <div class="mbox"><div class="ruler" style={{ '--n': n + 1 }}><div class="obj" style={{ '--w': n }}><Bar e={s.pic!} /></div><div class="blocks">{Array.from({ length: k }, (_, i) => <i class="drop" style={{ '--c': CS[i % 9] }}>{i + 1}</i>)}</div></div><div class="pm"><Knob cls="icon" label="-1" off={!k} on={() => { if (!won.current) setK(k - 1); }}>−</Knob><Knob c={DYE.maths} cls="icon" label="+1" off={k > n} on={() => { if (won.current) return; const x = k + 1; setK(x); num(m, x); sfx.note(3 + x); if (x === n) { won.current = true; setTimeout(() => p.ok(s.why), 700); } }}>+</Knob></div></div>;
}
/** A pencil, a snake or a carrot, drawn to an exact length. */
const Bar = ({ e }: { e: string }) => <svg viewBox="0 0 200 34" preserveAspectRatio="none">{e === '🐍' ? <><path d="M2 20q12-18 25 0t25 0 25 0 25 0 25 0 25 0 25 0" fill="none" stroke="#35b04a" stroke-width="13" /><path d="M176 20q4-14 14-14t9 13-12 12-13-6z" fill="#249a3c" /><circle cx="190" cy="15" r="2.5" fill="#fff" /></> : e === '🥕' ? <><path d="M200 17L36 4q-14 13 0 26z" fill="#ff7a1a" /><path d="M36 10L2 3l18 12L0 18l20 3L4 32l32-8z" fill="#35b04a" /></> : <><path d="M0 5h16v24H0z" fill="#f0508f" /><path d="M16 5h10v24H16z" fill="#c9ccd6" /><path d="M26 5h140v24H26z" fill="#ffb800" /><path d="M26 13h140v8H26z" fill="#ff9d1a" /><path d="M166 5l34 12-34 12z" fill="#f2cc8f" /><path d="M189 13l11 4-11 4z" fill="#3a1a3c" /></>}</svg>;
function Bars({ s, p }: Q) {
  const [won, setWon] = useState(-1), [bad, setBad] = useState<number[]>([]);
  return <div class="bars">{s.n.map((v, i) => <button class={(won === i ? 'won' : '') + (bad.includes(i) ? ' bad' : '')} disabled={won >= 0 || bad.includes(i)} onClick={() => { if (i === s.a) { setWon(i); p.ok(s.why); } else { setBad([...bad, i]); p.no(); } }}><div>{Array.from({ length: v }, (_, k) => <i style={{ '--c': CS[(i * 2 + 1) % 9], '--i': k }} />)}</div><b>{v}</b><Pic e={s.opts![i].pic!} /></button>)}</div>;
}

/** Draw a rangoli: every stroke is mirrored twelve ways. */
export function Rangoli({ p }: P<'rangoli'>) {
  const ref = useRef<HTMLCanvasElement>(null), hue = useRef(CS[1]), [c, setC] = useState(CS[1]), [k, setK] = useState(0);
  useEffect(() => {
    const el = ref.current!, B = 720; el.width = el.height = B; const x = el.getContext('2d')!; x.lineCap = 'round'; let last: number[] | null = null, len = 0;
    x.fillStyle = 'rgba(255,255,255,.35)'; for (let r = 1; r < 8; r++) for (let a = 0; a < 6 * r; a++) { x.beginPath(); x.arc(B / 2 + r * 44 * Math.cos(a / (6 * r) * 6.2832), B / 2 + r * 44 * Math.sin(a / (6 * r) * 6.2832), 3.5, 0, 7); x.fill(); }
    const at = (e: PointerEvent) => { const b = el.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * B - B / 2, (e.clientY - b.top) / b.height * B - B / 2]; };
    const mv = (e: PointerEvent) => { if (!last) return; const q = at(e), d = Math.hypot(q[0] - last[0], q[1] - last[1]); if (d < 3) return; const was = Math.floor(len / 140); len += d; if (Math.floor(len / 140) > was) sfx.note(3 + Math.floor(Math.hypot(q[0], q[1]) / 34)); if (len > 900) p.ready();
      for (let i = 0; i < 12; i++) { x.save(); x.translate(B / 2, B / 2); x.rotate(Math.floor(i / 2) * Math.PI / 3); if (i % 2) x.scale(1, -1); x.strokeStyle = hue.current; x.lineWidth = 11; x.beginPath(); x.moveTo(last[0], last[1]); x.lineTo(q[0], q[1]); x.stroke(); x.strokeStyle = 'rgba(255,255,255,.4)'; x.lineWidth = 3; x.beginPath(); x.moveTo(last[0] - 2, last[1] - 2); x.lineTo(q[0] - 2, q[1] - 2); x.stroke(); x.restore(); } last = q; };
    const up = () => { last = null; }; el.addEventListener('pointerdown', e => { el.setPointerCapture(e.pointerId); last = at(e); }); el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  }, [k]);
  return <div class="rang"><canvas key={k} ref={ref} /><div class="paints">{CS.map(x => <button class={x === c ? 'on' : ''} style={{ '--c': x }} aria-label="colour" onClick={() => { hue.current = x; setC(x); sfx.tap(); }} />)}<Knob cls="icon" label={tx('clear')} on={() => setK(k + 1)}><Icon n="again" /></Knob></div></div>;
}
void Thing;
