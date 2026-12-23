import { useEffect, useRef, useState } from 'preact/hooks';
import { onSpeak, sfx } from '../core/audio';

export type PipMood = 'idle' | 'happy' | 'think' | 'wave' | 'oops' | 'talk';
/** Frames in each rendered strip, and how long one loop lasts. */
const REEL: Record<PipMood, [number, number]> = { idle: [16, 2.6], talk: [8, 0.62], happy: [12, 0.8], wave: [12, 1.2], think: [8, 1.8], oops: [8, 0.9] };

/** Pip, played from film strips rendered in the 3D studio: lively, and almost free for a small phone to show. */
export function Pip({ mood = 'idle', on, cls = '' }: { mood?: PipMood; on?: () => void; cls?: string }) {
  const [speaking, setSpeaking] = useState(false), [poke, setPoke] = useState(false), t = useRef(0);
  useEffect(() => onSpeak(s => setSpeaking(!!s)), []);
  useEffect(() => () => clearTimeout(t.current), []);
  const m: PipMood = poke ? 'happy' : speaking && (mood === 'idle' || mood === 'wave') ? 'talk' : mood, [n, d] = REEL[m];
  return <button class={'pip ' + cls} aria-label="Pip" onClick={() => { sfx.chirp(); setPoke(true); clearTimeout(t.current); t.current = window.setTimeout(() => setPoke(false), 800); on?.(); }}>
    <i key={m} style={{ backgroundImage: `url(/pip/${m}.webp)`, backgroundSize: `${n * 100}% 100%`, animation: `reel ${d}s steps(${n}, jump-none) infinite` }} />
  </button>;
}
