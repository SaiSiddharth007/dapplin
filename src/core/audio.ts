import { clipId, type Line } from './types';
import { save } from './store';

let ctx: AudioContext | null = null;
let master: GainNode, voiceBus: GainNode, fxBus: GainNode, musicBus: GainNode, meter: AnalyserNode;

/** Must be called from a tap: phones only allow sound after a touch. */
export function wake() {
  if (!ctx) {
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    const lim = ctx.createDynamicsCompressor();
    lim.threshold.value = -8; lim.ratio.value = 8;
    master.connect(lim).connect(ctx.destination);
    const bus = (v: number) => { const g = ctx!.createGain(); g.gain.value = v; g.connect(master); return g; };
    voiceBus = bus(1.15); fxBus = bus(0.5); musicBus = bus(0);
    meter = ctx.createAnalyser(); meter.fftSize = 256; voiceBus.connect(meter);
  }
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
}
document.addEventListener('visibilitychange', () => {
  if (!ctx) return;
  if (document.hidden) ctx.suspend(); else ctx.resume().catch(() => {});
});

/* ---------- Voice ---------- */
const cache = new Map<string, Promise<AudioBuffer | null>>();
const url = (l: Line) => `/v/${l[0]}/${clipId(l)}.mp3`;
const fetchClip = (l: Line) => {
  const u = url(l);
  let p = cache.get(u);
  if (!p) {
    p = (async () => {
      for (let i = 0; i < 3; i++) {
        try {
          const r = await fetch(u);
          if (r.status === 404) return null;
          if (r.ok) return await ctx!.decodeAudioData(await r.arrayBuffer());
        } catch { /* retry */ }
        await new Promise(r => setTimeout(r, 300 * (i + 1)));
      }
      cache.delete(u);
      return null;
    })();
    cache.set(u, p);
    if (cache.size > 90) cache.delete(cache.keys().next().value!);
  }
  return p;
};
export const preload = (ls: Line[]) => { if (ctx) ls.forEach(fetchClip); };

export type Speaking = { line: Line; i: number; at: number; dur: number } | null;
let run = 0, src: AudioBufferSourceNode | null = null, now: Speaking = null;
const ears = new Set<(s: Speaking) => void>();
export const onSpeak = (f: (s: Speaking) => void) => { ears.add(f); return () => { ears.delete(f); }; };
const shout = (s: Speaking) => { now = s; ears.forEach(f => f(s)); };
/** 0..1 loudness of Pip's voice, for moving the beak. */
export const mouth = () => {
  if (!now || !meter) return 0;
  const b = new Uint8Array(64); meter.getByteFrequencyData(b);
  let s = 0; for (let i = 2; i < 40; i++) s += b[i];
  return Math.min(1, s / 38 / 120);
};
export const clock = () => (ctx && now ? ctx.currentTime - now.at : 0);

const BCP = { en: 'en-GB', hi: 'hi-IN', te: 'te-IN' };
const robot = (l: Line, ok: () => boolean) => new Promise<void>(res => {
  // Only if a recording cannot be reached: use the voice built into the device.
  if (!('speechSynthesis' in window)) return void setTimeout(res, 500);
  const u = new SpeechSynthesisUtterance(l[1]);
  u.lang = BCP[l[0]]; u.pitch = 1.25; u.rate = 0.9;
  const t = setInterval(() => { if (!ok()) { speechSynthesis.cancel(); end(); } }, 150);
  const end = () => { clearInterval(t); clearTimeout(cap); res(); };
  const cap = setTimeout(end, 1500 + l[1].length * 110);
  u.onend = u.onerror = end;
  speechSynthesis.speak(u);
});

let last = -1;
/** Lets the line being spoken right now finish, starts nothing after it, and then resolves. */
export const lineOver = () => new Promise<void>(res => {
  if (!now) return res();
  last = run;
  const line = now.line, off = onSpeak(s => { if (!s || s.line !== line) { off(); clearTimeout(t); res(); } }), t = setTimeout(() => { off(); res(); }, 25000);
});
export const speaking = () => now;
export function hush() { run++; try { src?.stop(); } catch { /* not started */ } src = null; duck(false); if (now) shout(null); }

/** Speaks lines one after another. Resolves true when it reached the end, false when interrupted. */
export async function speak(lines: Line[], gap = 0.12): Promise<boolean> {
  hush();
  const me = run, ok = () => me === run;
  if (!save.voice || !ctx) { await new Promise(r => setTimeout(r, 250)); return ok(); }
  preload(lines); duck(true);
  for (let i = 0; i < lines.length; i++) {
    const b = await fetchClip(lines[i]);
    if (!ok()) return false;
    if (b) {
      await new Promise<void>(res => {
        const s = ctx!.createBufferSource(); s.buffer = b; s.connect(voiceBus);
        s.onended = () => res(); src = s; s.start();
        shout({ line: lines[i], i, at: ctx!.currentTime, dur: b.duration });
      });
    } else {
      shout({ line: lines[i], i, at: ctx!.currentTime, dur: lines[i][1].length * 0.08 });
      await robot(lines[i], ok);
    }
    if (!ok()) return false;
    if (last === me) { shout(null); duck(false); return false; }
    if (i < lines.length - 1) await new Promise(r => setTimeout(r, gap * 1000));
    if (!ok()) return false;
    if (last === me) { shout(null); duck(false); return false; }
  }
  shout(null); duck(false);
  return true;
}

/* ---------- Toy-box sounds. Everything is tuned to raga Mohanam, so any two sounds agree. ---------- */
const MOH = [0, 2, 4, 7, 9];
const hz = (deg: number, base = 293.66) => base * 2 ** ((MOH[((deg % 5) + 5) % 5] + 12 * Math.floor(deg / 5)) / 12);
function wood(f: number, t = 0, v = 0.5, long = 0.5, to: AudioNode = fxBus) {
  if (!ctx) return;
  const at = ctx.currentTime + t;
  for (const [m, a, d] of [[1, 1, long], [3.93, 0.28, long * 0.28], [9.6, 0.1, 0.05]]) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = f * m;
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v * a, at + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0004, at + d);
    o.connect(g).connect(to); o.start(at); o.stop(at + d + 0.02);
  }
}
function slide(a: number, b: number, d: number, v = 0.3, type: OscillatorType = 'sine', t = 0) {
  if (!ctx) return;
  const at = ctx.currentTime + t, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(a, at); o.frequency.exponentialRampToValueAtTime(b, at + d);
  g.gain.setValueAtTime(v, at); g.gain.exponentialRampToValueAtTime(0.0005, at + d);
  o.connect(g).connect(fxBus); o.start(at); o.stop(at + d + 0.02);
}
function air(d: number, f0: number, f1: number, v = 0.2) {
  if (!ctx) return;
  const n = Math.floor(ctx.sampleRate * d), b = ctx.createBuffer(1, n, ctx.sampleRate), c = b.getChannelData(0);
  for (let i = 0; i < n; i++) c[i] = Math.random() * 2 - 1;
  const s = ctx.createBufferSource(), q = ctx.createBiquadFilter(), g = ctx.createGain(), at = ctx.currentTime;
  s.buffer = b; q.type = 'bandpass'; q.Q.value = 1.4;
  q.frequency.setValueAtTime(f0, at); q.frequency.exponentialRampToValueAtTime(f1, at + d);
  g.gain.setValueAtTime(0.001, at); g.gain.linearRampToValueAtTime(v, at + d * 0.35); g.gain.linearRampToValueAtTime(0.001, at + d);
  s.connect(q).connect(g).connect(fxBus); s.start();
}
let climb = 0;
export const sfx = {
  tap: () => { wake(); wood(hz(5 + (climb = (climb + 1) % 5)), 0, 0.4, 0.22); },
  note: (d: number) => { wake(); wood(hz(d), 0, 0.5, 0.6); },
  tone: (f: number) => { wake(); wood(f, 0, 0.6, 1.1); },
  good: (streak = 0) => { [0, 2, 4].forEach((d, i) => wood(hz(5 + d + Math.min(streak, 5)), i * 0.07, 0.5, 0.7)); },
  oops: () => { wood(hz(2), 0, 0.35, 0.25); wood(hz(1), 0.12, 0.3, 0.3); },
  pop: () => { slide(320, 1250, 0.09, 0.4); air(0.08, 2500, 900, 0.25); },
  whoosh: () => air(0.45, 350, 2600, 0.28),
  drop: () => slide(900, 260, 0.16, 0.3),
  chirp: () => { slide(2100, 3300, 0.08, 0.16); slide(2500, 3700, 0.09, 0.16, 'sine', 0.13); slide(3000, 2300, 0.12, 0.13, 'sine', 0.27); },
  splash: () => air(0.5, 1800, 400, 0.4),
  spark: () => [10, 12, 14, 15, 17, 19].forEach((d, i) => wood(hz(d), i * 0.05, 0.18, 0.5)),
  win: () => { [0, 1, 2, 4, 5, 7, 9, 10].forEach((d, i) => wood(hz(5 + d), i * 0.085, 0.5, 0.9)); [5, 7, 9].forEach(d => wood(hz(5 + d), 0.8, 0.4, 1.6)); },
};

/* ---------- A small endless marimba tune that never repeats exactly and hushes when Pip talks ---------- */
let tune = 0, beat = 0, walk = 5;
export function music(on: boolean) {
  if (!ctx) return;
  if (!on || !save.music) { clearInterval(tune); tune = 0; musicBus.gain.setTargetAtTime(0, ctx.currentTime, 0.4); return; }
  musicBus.gain.setTargetAtTime(0.16, ctx.currentTime, 1.2);
  if (tune) return;
  tune = window.setInterval(() => {
    if (!ctx || ctx.state !== 'running') return;
    const b = beat++ % 16;
    if (b % 8 === 0) wood(hz(b ? -2 : -5), 0, 0.6, 1.8, musicBus);
    if (b % 4 === 2) wood(hz(0), 0, 0.22, 0.6, musicBus);
    if ([0, 3, 4, 6, 8, 11, 12, 14].includes(b) && Math.random() < 0.72) {
      walk = Math.max(3, Math.min(12, walk + [-2, -1, -1, 1, 1, 2][Math.floor(Math.random() * 6)]));
      wood(hz(walk), 0, 0.4, 0.8, musicBus);
    }
  }, 260);
}
function duck(d: boolean) { if (ctx && tune) musicBus.gain.setTargetAtTime(d ? 0.05 : 0.16, ctx.currentTime, 0.25); }
