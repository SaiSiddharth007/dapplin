import { useCallback, useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { at, shuffle, type LandId, type Lesson, type Line, type Step } from '../core/types';
import { land } from '../content/course';
import { linesOf } from '../content/lines';
import { PRAISE, RETRY, SAY } from '../content/ui';
import { hush, lineOver, music, preload, sfx, speak, speaking } from '../core/audio';
import { finish, save } from '../core/store';
import { FRIENDS, friendCount } from './friends';
import { Caption, Icon, Knob, burst, colour, skin, tx } from './bits';
import { Pip, type PipMood } from './pip';
import { StepView } from '../steps';

export type Play = {
  say: (l: Line[]) => Promise<boolean>;
  /** Right: cheer, then move on. */
  ok: (why?: Line) => void;
  /** Not yet: encourage and ask again. */
  no: () => void;
  /** Ready to move on whenever the child is. */
  ready: () => void;
  ask: () => Promise<boolean>;
};
const isGame = (s: Step) => ['pick', 'pop', 'match', 'build', 'sort', 'math'].includes(s.k);

export function Player({ landId, id, review, from = 0, leave, next }: { landId: LandId; id: string; review?: boolean; from?: number; leave: (won?: boolean) => void; next: () => void }) {
  const m = save.medium, L = useMemo(() => land(landId, m), [landId, m]);
  const lesson = L.lessons.find(l => l.id === id) || L.lessons[0];
  const steps = useMemo(() => (review ? shuffle(lesson.steps.filter(isGame)).slice(0, 5) : lesson.steps), [lesson, review]);
  const [n, setN] = useState(Math.min(from, steps.length - 1)), [mood, setMood] = useState<PipMood>('idle'), [ready, setReady] = useState(() => !isGame(steps[Math.min(from, steps.length - 1)])), [over, setOver] = useState(0), [cheer, setCheer] = useState('');
  const miss = useRef(0), streak = useRef(0), busy = useRef(false), idle = useRef(0), nudges = useRef(0);
  const s = steps[n], cur = useRef(n); cur.current = n;
  const ask = useCallback(() => speak(s.ask), [s]);
  const go = useCallback(() => {
    busy.current = false; setReady(!!steps[n + 1] && !isGame(steps[n + 1])); setMood('idle'); setCheer('');
    if (n + 1 < steps.length) setN(n + 1);
    else { const stars = miss.current <= 1 ? 3 : miss.current <= 4 ? 2 : 1, was = friendCount(); finish(landId, lesson.id, stars); hush(); sfx.win(); burst(70); setOver(friendCount() > was ? stars + 10 : stars); }
  }, [n, steps, lesson, landId]);
  const wakeIdle = useCallback(() => { clearTimeout(idle.current); idle.current = window.setTimeout(() => { if (nudges.current++ < 2 && !document.hidden && !over) { ask(); document.querySelector('.stage')?.classList.add('nudge'); setTimeout(() => document.querySelector('.stage')?.classList.remove('nudge'), 1500); } }, 15000); }, [ask, over]);
  useEffect(() => { if (over) return; busy.current = false; nudges.current = 0; ask(); if (steps[n + 1]) preload(linesOf(steps[n + 1], m).slice(0, 8)); wakeIdle(); return () => clearTimeout(idle.current); }, [n, over]);
  useEffect(() => { music(false); return () => { hush(); }; }, []);
  const play: Play = {
    say: speak, ask, ready: () => { if (!ready) setReady(true); },
    ok: why => {
      if (busy.current) return; busy.current = true; clearTimeout(idle.current); streak.current++;
      sfx.good(streak.current); burst(streak.current % 3 === 0 ? 34 : 16); setMood('happy'); setReady(true);
      const p = PRAISE[Math.floor(Math.random() * PRAISE.length)]; setCheer(at(p, m)); const stay = n, here = () => stay === cur.current && busy.current;
      // Pip always finishes what she is saying. Only then, after a breath, does the lesson move on. The child can press Next sooner.
      (async () => {
        const now = speaking(); if (now && !s.ask.some(a => a[1] === now.line[1])) await lineOver();
        if (!here()) return;
        await speak(why ? [[m, at(p, m)], why] : [[m, at(p, m)]]);
        // If the child asked to hear something again, wait for that too.
        for (let calm = 0; calm < 2;) { await new Promise(r => setTimeout(r, 450)); if (!here()) return; calm = speaking() ? 0 : calm + 1; }
        go();
      })();
    },
    no: () => { miss.current++; streak.current = 0; sfx.oops(); setMood('oops'); wakeIdle(); const r = RETRY[Math.floor(Math.random() * RETRY.length)]; speak([[m, at(r, m)], ...s.ask]).then(() => { if (!busy.current) setMood('idle'); }); },
  };
  if (over) return <Finish landId={landId} lesson={lesson} stars={over % 10} first={over > 10} leave={leave} next={next} again={() => { miss.current = 0; streak.current = 0; setN(0); setOver(0); }} />;
  return <main class={'play k-' + s.k + (lesson.story ? ' story' : '')} style={skin(colour(landId))} onPointerDown={wakeIdle}>
    <header class="bar">
      <Knob cls="icon" on={() => leave()} label="Close"><Icon n="x" /></Knob>
      <div class="track" role="progressbar" aria-valuenow={n} aria-valuemax={steps.length}><i style={{ transform: `scaleX(${(n + (cheer ? 1 : .35)) / steps.length})` }} /></div>
      <Knob cls="icon" on={ask} label="Hear it again"><Icon n="ear" /></Knob>
    </header>
    <section class="stage" key={n + (review ? 'r' : '')}><StepView s={s} m={m} p={play} /></section>
    <footer class={'foot' + (cheer ? ' yay' : '')}><Pip mood={mood} on={ask} />{cheer ? <strong class="cheer">{cheer}</strong> : <Caption ask={s.ask} big={s.k === 'scene'} />}<Knob c={cheer ? colour('maths') : colour(landId)} cls="nextbtn" on={go} off={!ready} label={tx('next')}><Icon n="next" /></Knob></footer>
  </main>;
}

function Finish({ landId, stars, first, leave, next, again }: { landId: LandId; lesson: Lesson; stars: number; first: boolean; leave: (won?: boolean) => void; next: () => void; again: () => void }) {
  const m = save.medium, f = FRIENDS[(friendCount() - 1) % FRIENDS.length];
  useEffect(() => { const t = setTimeout(() => speak(first ? [[m, at(SAY.end, m)], [m, at(SAY.friend, m)]] : [[m, at(SAY.end, m)]]), 450); return () => clearTimeout(t); }, []);
  return <main class="fin" style={skin(colour(landId))}>
    <div class="stars">{[1, 2, 3].map(i => <Star on={i <= stars} i={i} />)}</div>
    <div class="podium"><Pip mood="happy" />{first && <img class="friend" src={`/z/${f}.webp`} alt="" />}</div>{first && <strong class="newtoy">{tx('newfriend')}</strong>}
    <div class="row"><Knob cls="icon" on={again} label={tx('again')}><Icon n="again" /></Knob><Knob c={colour('te')} cls="playbtn" on={next}>{tx('next')}<Icon n="next" /></Knob><Knob cls="icon" on={() => leave()} label={tx('home')}><Icon n="home" /></Knob></div>
  </main>;
}
export const Star = ({ on, i = 0 }: { on: boolean; i?: number }) => <svg viewBox="0 0 60 60" class={'star' + (on ? ' on' : '')} style={{ '--i': i }} aria-hidden="true"><path d="m30 7 6.8 14.600 16 2-11.800 11 3 15.800L30 42.700 16 50.400l3-15.800-11.800-11 16-2z" stroke-width="7" stroke-linejoin="round" /></svg>;
