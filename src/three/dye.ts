import type { LandId } from '../core/types';
/** One flat colour, one deeper edge and one readable text colour for each land. */
export const DYE: Record<LandId, string> = { te: '#ffb81f', grammar: '#ef4a3e', hi: '#ff8438', en: '#2f9fee', maths: '#2fb36b', science: '#4a51c9', life: '#12a2a0', stories: '#8f55d8', heart: '#f7639a', world: '#8cc63f' };
export const DEEP: Record<LandId, string> = { te: '#dc8f00', grammar: '#bb2b27', hi: '#d55f14', en: '#1b74bd', maths: '#1d8549', science: '#31368f', life: '#0b7577', stories: '#6837a8', heart: '#c93c73', world: '#5f9020' };
