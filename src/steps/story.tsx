import { useEffect, useMemo, useState } from 'preact/hooks';
import { shuffle, type Lang, type Step } from '../core/types';
import type { Play } from '../ui/player';
import { onSpeak, sfx, speak } from '../core/audio';
import { burst, tx } from '../ui/bits';
type P<K extends Step['k']> = { s: Extract<Step, { k: K }>; m: Lang; p: Play };

/** One film still from the 3D studio, drifting gently while Pip reads. */
export function Scene({ s }: P<'scene'>) {
  return <div class="still"><img src={`/s/${s.img}.webp`} alt="" draggable={false} /></div>;
}
/** Pip reads each choice aloud as it lights up, so nobody needs to be able to read yet. */
export function Choice({ s, m, p }: P<'choice'>) {
  const os = useMemo(() => shuffle(s.opts), []), [no, setNo] = useState<string[]>([]), [yes, setYes] = useState(''), [lit, setLit] = useState(-1);
  useEffect(() => onSpeak(x => setLit(x ? os.findIndex(o => o.t === x.line[1]) : -1)), []);
  return <div class="choices">{os.map((o, i) => <button class={'choice c' + i + (no.includes(o.t) ? ' bad' : '') + (yes === o.t ? ' won' : '') + (lit === i ? ' lit' : '')} disabled={no.includes(o.t) || !!yes} onClick={() => { if (o.good) { setYes(o.t); p.ok([m, o.re]); } else { sfx.oops(); setNo([...no, o.t]); speak([[m, o.re]]); } }}><b>{'AB'[i]}</b><span>{o.t}</span></button>)}</div>;
}
export function Mission({ s }: P<'mission'>) {
  useEffect(() => { setTimeout(() => { sfx.spark(); burst(20); }, 150); }, []);
  return <div class="mission"><img src="/c/land-heart.webp" alt="" /><small>{tx('mission')}</small><h2>{s.title}</h2></div>;
}
