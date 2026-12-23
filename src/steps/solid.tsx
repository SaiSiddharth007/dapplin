import { useEffect, useRef, useState } from 'preact/hooks';
import type { Lang, Step } from '../core/types';
import type { Play } from '../ui/player';
import { sfx, speak } from '../core/audio';
import { Pic } from '../ui/bits';

export function Solid({ s, p }: { s: Extract<Step, { k: 'math' }>; m: Lang; p: Play }) {
  const ref = useRef<HTMLCanvasElement>(null), [flat, setFlat] = useState(false);
  useEffect(() => {
    let end = () => {}, dead = false, told = false; const tell = () => { if (!told) { told = true; sfx.spark(); if (s.why) speak([s.why]).then(ok => { if (ok) p.ready(); }); setTimeout(p.ready, 5000); } };
    const t = setTimeout(tell, 9000);
    (async () => { const st = await import('../three/stage'); if (!st.has3D()) { setFlat(true); return; } const { solid } = await import('../three/scenes'); if (!dead && ref.current) end = solid(ref.current, s.n[0], tell); })().catch(() => setFlat(true));
    return () => { dead = true; clearTimeout(t); end(); };
  }, []);
  return <div class="three">{flat ? <Pic e={['📦', '⚽', '🍦', '🥁', '⛺'][s.n[0]]} c="hop" /> : <canvas ref={ref} />}</div>;
}
