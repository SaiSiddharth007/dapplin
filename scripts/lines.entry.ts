import { writeFileSync, mkdirSync } from 'node:fs';
import { LANGS, clipId } from '../src/core/types';
import { allLines } from '../src/content/lines';
import { land, landOrder } from '../src/content/course';
mkdirSync('.tmp', { recursive: true });
const all = new Map<string, { id: string; l: string; t: string }>();
const packs: Record<string, string[]> = {};
for (const m of LANGS) {
  packs[m] = allLines(m).map(l => { const id = clipId(l); const k = l[0] + '/' + id; all.set(k, { id, l: l[0], t: l[1] }); return k; });
}
writeFileSync('.tmp/lines.json', JSON.stringify([...all.values()]));
writeFileSync('.tmp/packs.json', JSON.stringify(packs));
const course = Object.fromEntries(LANGS.map(m => [m, landOrder(m).map(id => land(id, m))]));
writeFileSync('.tmp/course.json', JSON.stringify(course));
const n = (m: string) => (course as any)[m].map((l: any) => `${l.id}:${l.lessons.length}`).join(' ');
console.log('lines', all.size, 'chars', [...all.values()].reduce((a, b) => a + b.t.length, 0));
for (const m of LANGS) console.log(m, packs[m].length, n(m), 'steps', (course as any)[m].flatMap((l: any) => l.lessons).reduce((a: number, l: any) => a + l.steps.length, 0));
import { existsSync } from 'node:fs';
if (existsSync('public/v')) for (const m of LANGS) writeFileSync(`public/v/pack-${m}.json`, JSON.stringify(packs[m]));
