import type { Lang, T3 } from '../core/types';
/** eg row: text | English | Hindi | Telugu meaning (optional) | picture (optional) */
export type Slide = { t: T3; b: T3; eg?: string };
export type Quiz = { q: T3; show?: string; o: (string | T3)[] }; // the first option is the right one
export type Sort = { q: T3; bins: (string | T3)[]; items: string[] }; // one string per bin, words split by |
export type Gram = { id: string; pic: string; title: T3; slides: Slide[]; sorts?: Sort[]; quiz: Quiz[]; build?: { w: string; m: T3 }[] };
export type GramSet = { L: Lang; list: Gram[] };
