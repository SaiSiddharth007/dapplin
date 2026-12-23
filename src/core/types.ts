export type Lang = 'en' | 'hi' | 'te';
/** English, Hindi, Telugu, always in this order. */
export type T3 = readonly [string, string, string];
export const LANGS: Lang[] = ['en', 'hi', 'te'];
export const at = (t: T3, l: Lang) => t[LANGS.indexOf(l)];

/** One spoken line. Every line has a recorded clip; see scripts/voices.py. */
export type Line = readonly [Lang, string];

export type Opt = { t?: string; L?: Lang; pic?: string; say?: Line };
export type Eg = { t: string; L: Lang; mean?: string; pic?: string };
export type Hot = { k: string; pic?: string; label: string; say: string };

export type Step =
  | { k: 'letter'; L: Lang; ch: string; name: string; word: string; pic: string; mean?: string; ask: Line[] }
  | { k: 'trace'; L: Lang; ch: string; name: string; ask: Line[] }
  | { k: 'card'; L: Lang; word: string; pic?: string; mean?: string; ask: Line[] }
  | { k: 'pick'; ask: Line[]; show?: string; showL?: Lang; pic?: string; opts: Opt[]; a: number; why?: Line }
  | { k: 'pop'; ask: Line[]; L: Lang; good: Opt[]; bad: Opt[] }
  | { k: 'match'; ask: Line[]; pairs: { a: Opt; b: Opt }[] }
  | { k: 'build'; ask: Line[]; L: Lang; words: string[]; mean?: string; pic?: string }
  | { k: 'sort'; ask: Line[]; bins: Opt[]; items: (Opt & { bin: number })[] }
  | { k: 'tell'; title: string; pic: string; ask: Line[]; eg: Eg[] }
  | { k: 'math'; m: MathKind; ask: Line[]; n: number[]; pic?: string; opts?: Opt[]; a?: number; why?: Line }
  | { k: 'sim'; id: string; ask: Line[]; hots: Hot[]; wow?: Line }
  | { k: 'scene'; img: string; bg: string; cast: Cast[]; ask: Line[] }
  | { k: 'choice'; ask: Line[]; bg: string; opts: { pic: string; t: string; good: boolean; re: string }[] }
  | { k: 'mission'; pic: string; title: string; ask: Line[] }
  | { k: 'rangoli'; ask: Line[] };

export type MathKind =
  | 'count' | 'add' | 'take' | 'compare' | 'line' | 'place' | 'array' | 'share'
  | 'fraction' | 'solid' | 'pattern' | 'clock' | 'money' | 'measure' | 'bars';

/** picture, x% , size (1 = normal), motion */
export type Cast = readonly [string, number, number?, string?];

export type Lesson = { id: string; title: string; pic: string; L?: Lang; steps: Step[]; story?: boolean; part?: string; /** first and last class it suits; 0 is Kindergarten */ c?: [number, number]; /** what the picture studio puts on the cover */ art?: string };
export type LandId = 'en' | 'hi' | 'te' | 'grammar' | 'maths' | 'science' | 'life' | 'stories' | 'heart' | 'world';
export type Land = { id: LandId; name: string; hello: string; lessons: Lesson[] };

export const cyr = (s: string) => {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
};
export const clipId = ([l, s]: Line) => cyr(l + '|' + s);
export const picId = (e: string) => [...e].map(c => c.codePointAt(0)!.toString(16)).filter(c => c !== 'fe0f').join('-');

export const shuffle = <T,>(a: readonly T[]): T[] => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
};
