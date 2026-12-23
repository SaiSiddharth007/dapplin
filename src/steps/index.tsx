import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { shuffle, type Lang, type Opt, type Step } from '../core/types';
import type { Play } from '../ui/player';
import { onSpeak, sfx, speak } from '../core/audio';
import { Face, Icon, Knob, Pic, burst, size, tx } from '../ui/bits';
import { MathStep, Rangoli } from './math';
import { Sim } from './sims';
import { Choice, Mission, Scene } from './story';

type P<K extends Step['k']> = { s: Extract<Step, { k: K }>; m: Lang; p: Play };

export function StepView({ s, m, p }: { s: Step; m: Lang; p: Play }) {
  switch (s.k) {
    case 'letter': return <Letter {...{ s, m, p }} />;
    case 'trace': return <Trace {...{ s, m, p }} />;
    case 'card': return <Card {...{ s, m, p }} />;
    case 'pick': return <Pick {...{ s, m, p }} />;
    case 'pop': return <Pop {...{ s, m, p }} />;
    case 'match': return <Match {...{ s, m, p }} />;
    case 'build': return <Build {...{ s, m, p }} />;
    case 'sort': return <Sort {...{ s, m, p }} />;
    case 'tell': return <Tell {...{ s, m, p }} />;
    case 'math': return <MathStep {...{ s, m, p }} />;
    case 'rangoli': return <Rangoli {...{ s, m, p }} />;
    case 'sim': return <Sim {...{ s, m, p }} />;
    case 'scene': return <Scene {...{ s, m, p }} />;
    case 'choice': return <Choice {...{ s, m, p }} />;
    case 'mission': return <Mission {...{ s, m, p }} />;
  }
}

function Letter({ s, p }: P<'letter'>) {
  return <div class="duo"><button class="block" lang={s.L} onClick={() => { sfx.tap(); speak([[s.L, s.name]]); }}><span class={size(s.ch)}>{s.ch}</span></button>
    <button class="word" onClick={() => { sfx.pop(); speak([[s.L, s.word]]); }}><Pic e={s.pic} c="hop" /><strong lang={s.L}>{s.word}</strong>{s.mean && <em>{s.mean}</em>}</button></div>;
}
function Card({ s, p }: P<'card'>) {
  return <button class={'card ' + (s.pic ? '' : 'num')} onClick={() => { sfx.pop(); speak([[s.L, s.word]]); }}>{s.pic ? <Pic e={s.pic} c="hop" /> : <b class="n">{s.mean}</b>}<strong lang={s.L} class={size(s.word)}>{s.word}</strong>{s.pic && s.mean && <em>{s.mean}</em>}</button>;
}

/** Colour in the letter. The paint only sticks inside the lines, so every child makes something beautiful. */
function Trace({ s, p }: P<'trace'>) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, B = 560; c.width = c.height = B; const x = c.getContext('2d')!;
    const mk = () => { const k = document.createElement('canvas'); k.width = k.height = B; return k; };
    const mask = mk(), paint = mk(), tmp = mk(), mx = mask.getContext('2d', { willReadFrequently: true })!, px = paint.getContext('2d')!, tx2 = tmp.getContext('2d')!;
    const c1 = getComputedStyle(c).getPropertyValue('--c').trim() || '#e8402a';
    let cells: { x: number; y: number }[] = [], total = 1, over = false, gone = false, raf = 0;
    const R = 40, G = 14;
    const setup = () => {
      mx.clearRect(0, 0, B, B); let f = 430; const font = () => { mx.font = `700 ${f}px "Baloo 2 Variable","Baloo Tammudu 2 Variable",sans-serif`; }; font();
      let b = mx.measureText(s.ch); const w = () => b.actualBoundingBoxLeft + b.actualBoundingBoxRight, h = () => b.actualBoundingBoxAscent + b.actualBoundingBoxDescent;
      while ((w() > B * .86 || h() > B * .82) && f > 60) { f -= 10; font(); b = mx.measureText(s.ch); }
      mx.fillStyle = '#000'; mx.lineJoin = 'round'; mx.lineWidth = Math.max(6, f * .03); mx.strokeStyle = '#000'; const X = (B - w()) / 2 + b.actualBoundingBoxLeft, Y = (B - h()) / 2 + b.actualBoundingBoxAscent; mx.fillText(s.ch, X, Y); mx.strokeText(s.ch, X, Y);
      const d = mx.getImageData(0, 0, B, B).data; cells = []; for (let j = G / 2; j < B; j += G) for (let i = G / 2; i < B; i += G) if (d[((j | 0) * B + (i | 0)) * 4 + 3] > 128) cells.push({ x: i, y: j }); total = cells.length || 1; draw();
    };
    const tint = (src: HTMLCanvasElement | null, col: string | CanvasGradient, dy = 0) => { tx2.globalCompositeOperation = 'source-over'; tx2.clearRect(0, 0, B, B); tx2.drawImage(mask, 0, 0); if (src) { tx2.globalCompositeOperation = 'source-in'; tx2.drawImage(src, 0, 0); } tx2.globalCompositeOperation = 'source-in'; if (!src) { tx2.fillStyle = col; tx2.fillRect(0, 0, B, B); } x.drawImage(tmp, 0, dy); };
    const draw = () => { x.clearRect(0, 0, B, B); tint(null, 'rgba(58,26,60,.20)', 7); tint(null, '#fff'); tint(paint, c1); };
    let last: { x: number; y: number } | null = null, seen = 0;
    const at = (e: PointerEvent) => { const b = c.getBoundingClientRect(); return { x: (e.clientX - b.left) / b.width * B, y: (e.clientY - b.top) / b.height * B }; };
    const dab = (a: { x: number; y: number }, b: { x: number; y: number }) => {
      const g = px.createLinearGradient(0, 0, B, B); g.addColorStop(0, `color-mix(in oklab, ${c1}, white 22%)`); g.addColorStop(1, c1); px.strokeStyle = g; px.lineWidth = R * 2; px.lineCap = 'round'; px.beginPath(); px.moveTo(a.x, a.y); px.lineTo(b.x, b.y + .1); px.stroke();
      const dx = b.x - a.x, dy = b.y - a.y, l = dx * dx + dy * dy || 1; cells = cells.filter(q => { const u = Math.max(0, Math.min(1, ((q.x - a.x) * dx + (q.y - a.y) * dy) / l)); return Math.hypot(q.x - a.x - u * dx, q.y - a.y - u * dy) > R; });
      const done = 1 - cells.length / total, st = Math.floor(done * 10); if (st > seen) { seen = st; sfx.note(st + 3); }
      if (done > .9 && !over) { over = true; px.fillStyle = g; px.fillRect(0, 0, B, B); setTimeout(() => { if (!gone) { burst(26); p.ok([s.L, s.name]); } }, 120); }
      cancelAnimationFrame(raf); raf = requestAnimationFrame(draw);
    };
    const dn = (e: PointerEvent) => { c.setPointerCapture(e.pointerId); last = at(e); dab(last, last); }, mv = (e: PointerEvent) => { if (!last) return; const q = at(e); dab(last, q); last = q; }, up = () => { last = null; };
    c.addEventListener('pointerdown', dn); c.addEventListener('pointermove', mv); c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    document.fonts.load(`700 100px "Baloo 2 Variable"`, s.ch).then(() => document.fonts.load(`700 100px "Baloo Tammudu 2 Variable"`, s.ch)).finally(() => { if (!gone && !last && !over) setup(); }); setup();
    const t = setTimeout(p.ready, 9000); return () => { gone = true; clearTimeout(t); };
  }, []);
  return <div class="slate"><canvas ref={ref} aria-label={s.ch} /><i class="finger" aria-hidden="true">👆</i></div>;
}

function Pick({ s, p }: P<'pick'>) {
  const os = useMemo(() => shuffle(s.opts.map((o, i) => ({ o, i }))), []), [bad, setBad] = useState<number[]>([]), [won, setWon] = useState(false);
  const text = s.opts.some(o => o.t && [...o.t].length > 12), pics = s.opts.every(o => o.pic);
  return <div class="ask">{(s.show || s.pic) && <div class="show">{s.pic && <Pic e={s.pic} c="hop" />}{s.show && <span lang={s.showL} class={size(s.show)}>{s.show.replace('…', ' ◌◌ ')}</span>}</div>}
    <div class={'tiles n' + os.length + (text ? ' text' : '') + (pics ? ' pics' : '')}>{os.map(({ o, i }, k) => <button style={{ '--i': k }} class={'tile' + (bad.includes(i) ? ' bad' : '') + (won && i === s.a ? ' won' : '') + (bad.length > 1 && i === s.a ? ' hint' : '')} disabled={bad.includes(i) || won} onClick={() => { if (i === s.a) { setWon(true); p.ok(s.why || o.say); } else { setBad([...bad, i]); p.no(); } }}><Face o={o} /></button>)}</div></div>;
}

/** Balloons drift up. Pop the ones Pip asks for. */
function Pop({ s, p }: P<'pop'>) {
  const NEED = 5, [n, setN] = useState(0), box = useRef<HTMLDivElement>(null), hit = useRef(0);
  type B = { id: number; o: Opt; good: boolean; x: number; d: number; c: number; gone?: boolean };
  const [bs, setBs] = useState<B[]>([]);
  useEffect(() => {
    let id = 0, since = 0; const add = () => { if (document.hidden || hit.current >= NEED) return; const good = since >= 2 || Math.random() < .45; since = good ? 0 : since + 1; const o = good ? s.good[0] : s.bad[Math.floor(Math.random() * s.bad.length)] || s.good[0]; const b: B = { id: id++, o, good: good || !s.bad.length, x: 6 + ((id * 37) % 76), d: 6.5 + Math.random() * 2, c: id % 6 }; setBs(a => [...a.slice(-13), b]); };
    add(); const t = setInterval(add, 850), r = setTimeout(p.ready, 25000); return () => { clearInterval(t); clearTimeout(r); };
  }, []);
  const tap = (b: B) => { if (b.gone || hit.current >= NEED) return; if (b.good) { sfx.pop(); sfx.note(5 + hit.current); hit.current++; setN(hit.current); setBs(a => a.map(q => q.id === b.id ? { ...q, gone: true } : q)); if (hit.current >= NEED) p.ok(b.o.say); else if (b.o.say) speak([b.o.say]); } else { sfx.oops(); const e = box.current?.querySelector(`[data-b="${b.id}"]`); e?.classList.remove('no'); void (e as HTMLElement)?.offsetWidth; e?.classList.add('no'); } };
  return <div class="popper" ref={box}><div class="tally">{Array.from({ length: NEED }, (_, i) => <i class={i < n ? 'on' : ''} />)}</div>{bs.map(b => <button key={b.id} data-b={b.id} class={'loon c' + b.c + (b.gone ? ' gone' : '')} style={{ left: b.x + '%', animationDuration: b.d + 's' }} onPointerDown={() => tap(b)}><span><Face o={b.o} /></span></button>)}</div>;
}

function Match({ s, p }: P<'match'>) {
  const A = useMemo(() => shuffle(s.pairs.map((_, i) => i)), []), B = useMemo(() => { let r = shuffle(A); while (A.length > 1 && r.join() === A.join()) r = shuffle(A); return r; }, []);
  const [sel, setSel] = useState<[number, number] | null>(null), [ok, setOk] = useState<number[]>([]), [no, setNo] = useState(-1);
  const tap = (side: number, i: number) => {
    if (ok.includes(i)) return; const o = side ? s.pairs[i].b : s.pairs[i].a;
    if (!sel || sel[0] === side) { sfx.tap(); setSel([side, i]); if (o.say && !side) speak([o.say]); return; }
    if (sel[1] === i) { const n = [...ok, i]; setOk(n); setSel(null); sfx.good(n.length); if (n.length === s.pairs.length) p.ok(o.say); else if (o.say) speak([o.say]); }
    else { sfx.oops(); setNo(i); setSel(null); setTimeout(() => setNo(-1), 450); }
  };
  const col = (side: number, l: number[]) => <div class="col">{l.map((i, k) => <button key={i} style={{ '--i': k, '--m': i }} class={'tile' + (ok.includes(i) ? ' won m' + i : '') + (sel && sel[0] === side && sel[1] === i ? ' sel' : '') + (no === i ? ' bad' : '')} onClick={() => tap(side, i)}><Face o={side ? s.pairs[i].b : s.pairs[i].a} /></button>)}</div>;
  return <div class="match">{col(0, A)}{col(1, B)}</div>;
}

/** Words climb aboard a train in order. */
function Build({ s, p }: P<'build'>) {
  const os = useMemo(() => { let r = shuffle(s.words.map((w, i) => ({ w, i }))); if (s.words.length > 1 && r.every((x, i) => x.i === i)) r = [...r.slice(1), r[0]]; return r; }, []);
  const [n, setN] = useState(0), [used, setUsed] = useState<number[]>([]), [no, setNo] = useState(-1), miss = useRef(0);
  const tap = (w: string, i: number) => { if (w === s.words[n]) { sfx.note(5 + n); setUsed([...used, i]); setN(n + 1); if (n + 1 === s.words.length) { sfx.whoosh(); p.ok([s.L, s.words.join(' ')]); } else speak([[s.L, w]]); } else { setNo(i); setTimeout(() => setNo(-1), 450); if (++miss.current % 3 === 0) p.no(); else sfx.oops(); } };
  return <div class="build">{(s.pic || s.mean) && <div class="show">{s.pic && <Pic e={s.pic} />}{s.mean && <em>{s.mean}</em>}</div>}
    <div class={'train' + (n === s.words.length ? ' off' : '')}><div class="engine"><img src="/k/train.webp" alt="" /></div>{s.words.map((w, i) => <div class={'car' + (i < n ? ' on' : i === n ? ' now' : '')} lang={s.L}>{i < n ? w : ''}</div>)}</div>
    <div class="tray">{os.map(({ w, i }) => <button lang={s.L} class={'chip' + (used.includes(i) ? ' used' : '') + (no === i ? ' bad' : '') + (miss.current > 3 && w === s.words[n] && !used.includes(i) ? ' hint' : '')} disabled={used.includes(i)} onClick={() => tap(w, i)}>{w}</button>)}</div></div>;
}

function Sort({ s, p }: P<'sort'>) {
  const items = useMemo(() => shuffle(s.items), []), [n, setN] = useState(0), [no, setNo] = useState(-1), [fly, setFly] = useState(-1), miss = useRef(0), drag = useRef<HTMLDivElement>(null), d = useRef<{ x: number; y: number } | null>(null);
  const it = items[n];
  useEffect(() => { if (n && it?.say) speak([it.say]); }, [n]);
  const drop = (b: number) => { if (fly >= 0 || !it) return; if (it.bin === b) { sfx.drop(); sfx.note(5 + n); setFly(b); setTimeout(() => { setFly(-1); if (n + 1 === items.length) p.ok(); setN(n + 1); }, 180); } else { setNo(b); setTimeout(() => setNo(-1), 450); if (++miss.current % 3 === 0) p.no(); else sfx.oops(); } };
  const end = (e: PointerEvent) => { if (!d.current) return; d.current = null; if (drag.current) { drag.current.style.transform = ''; drag.current.style.pointerEvents = 'none'; const t = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-bin]'); drag.current.style.pointerEvents = ''; if (t) drop(+(t as HTMLElement).dataset.bin!); } };
  return <div class="sort"><div class="tally">{items.map((_, i) => <i class={i < n ? 'on' : ''} />)}</div>
    <div class="hold">{it && <div key={n} ref={drag} class={'tile item' + (fly >= 0 ? ' toss f' + fly + ' of' + s.bins.length : '')} onPointerDown={e => { d.current = { x: e.clientX, y: e.clientY }; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); if (it.say) speak([it.say]); }} onPointerMove={e => { if (d.current && drag.current) drag.current.style.transform = `translate(${e.clientX - d.current.x}px,${e.clientY - d.current.y}px) scale(1.06) rotate(-3deg)`; }} onPointerUp={end} onPointerCancel={end}><Face o={it} /></div>}</div>
    <div class="bins">{s.bins.map((b, i) => <button data-bin={i} class={'bin b' + i + (no === i ? ' bad' : '') + (miss.current > 3 && it?.bin === i ? ' hint' : '')} onClick={() => drop(i)}><div class="heap">{items.slice(0, n).filter(x => x.bin === i).map(x => <span><Face o={x} /></span>)}</div><div class="lab"><Face o={b} /></div></button>)}</div></div>;
}

/** One small rule, with examples that light up as Pip reads them. */
function Tell({ s, p }: P<'tell'>) {
  const [i, setI] = useState(-1);
  useEffect(() => onSpeak(x => { if (x) setI(s.eg.findIndex(e => x.line[1] && (e.t === x.line[1] || strip(e.t).startsWith(strip(x.line[1]).slice(0, 8))))); }), []);
  return <div class="tell"><h2>{s.title}</h2><ul class={s.eg.length > 4 ? 'many' : ''}>{s.eg.map((e, k) => <li style={{ '--i': k }}><button class={k === i ? 'lit' : ''} onClick={() => { sfx.note(4 + k); const l = s.ask.find(a => a[0] === e.L && strip(e.t).startsWith(strip(a[1]).slice(0, 8))); if (l) speak([l]); }}>{e.pic && <Pic e={e.pic} />}<span lang={e.L} class="x">{e.t}</span>{e.mean && <em>{e.mean}</em>}</button></li>)}</ul></div>;
}
const strip = (t: string) => t.replace(/[^\u0900-\u0d7fA-Za-z]/g, '');
void Icon; void Knob; void tx;
