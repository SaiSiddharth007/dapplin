import { useEffect, useState } from 'preact/hooks';
import type { LandId, Lang } from './types';

/** Everything a child does stays on this device. Nothing here is ever sent anywhere. */
type Save = {
  medium: Lang; cls: number; met: boolean; music: boolean; voice: boolean; calm: boolean;
  /** lesson key -> { n: times finished, s: best stars, t: last played, due: next review } */
  done: Record<string, { n: number; s: number; t: number; due: number }>;
};
const KEY = 'dapplin.v1';
const fresh: Save = { medium: 'en', cls: 1, met: false, music: true, voice: true, calm: false, done: {} };
const load = (): Save => {
  try { return { ...fresh, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return { ...fresh }; }
};
export const save: Save = load();
const subs = new Set<() => void>();
export const set = (p: Partial<Save>) => {
  Object.assign(save, p);
  try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* private mode: play on without saving */ }
  subs.forEach(f => f());
};
export const useSave = () => {
  const [, tick] = useState(0);
  useEffect(() => { const f = () => tick(n => n + 1); subs.add(f); return () => { subs.delete(f); }; }, []);
  return save;
};
const DAY = 864e5;
/** Spaced review: 1, 3, 7, 16, 35 days when it went well, tomorrow when it was hard. */
const GAPS = [1, 3, 7, 16, 35];
export const finish = (land: LandId, id: string, stars: number) => {
  const key = land + '/' + id, old = save.done[key], n = (old?.n || 0) + 1;
  const gap = stars < 2 ? 1 : GAPS[Math.min(n - 1, GAPS.length - 1)];
  set({ done: { ...save.done, [key]: { n, s: Math.max(stars, old?.s || 0), t: Date.now(), due: Date.now() + gap * DAY } } });
};
export const isDone = (land: LandId, id: string) => save.done[land + '/' + id];
export const countDone = (land?: LandId) => Object.keys(save.done).filter(k => !land || k.startsWith(land + '/')).length;
export const LAND_ORDER: LandId[] = ['te', 'grammar', 'hi', 'en', 'maths', 'science', 'life', 'stories', 'heart', 'world'];
export const colours = () => LAND_ORDER.map(l => countDone(l) > 0);
