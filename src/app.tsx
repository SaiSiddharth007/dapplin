import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { at, type LandId, type Lang, type Lesson } from './core/types';
import { land, landOrder } from './content/course';
import { titleLine } from './content/lines';
import { LAND, SAY } from './content/ui';
import { hush, music, sfx, speak, wake } from './core/audio';
import { LAND_ORDER, countDone, isDone, save, set, useSave } from './core/store';
import { Caption, Icon, Knob, burst, colour, loadTimes, skin, tx } from './ui/bits';
import { Pip, type PipMood } from './ui/pip';
import { FRIENDS, friendCount } from './ui/friends';
import { Player, Star } from './ui/player';
import { Grown } from './ui/grown';
import { About, CreatorCard } from './ui/about';

type Route = { v: 'home' | 'land' | 'play' | 'shelf' | 'grown' | 'about'; land?: LandId; id?: string; review?: boolean; from?: number };
const read = (): Route => {
  const [v, l, i, r] = location.hash.replace(/^#\/?/, '').split('/');
  return (v === 'land' || v === 'play') && LAND_ORDER.includes(l as LandId) ? { v, land: l as LandId, id: i, review: r === 'review', from: +r || 0 } : v === 'shelf' || v === 'grown' || v === 'about' ? { v } : { v: 'home' };
};
const nav = (h: string) => { location.hash = h; };

/** The wordmark: one solid word with a dapple of colour in every bowl. */
export const Logo = () => <h1 class="logo" aria-label="Dapplin"><svg viewBox="2 -8 354 118" aria-hidden="true"><ellipse cx="32" cy="54" rx="13" ry="16" fill="#ffb81f" /><ellipse cx="88" cy="62" rx="12" ry="11" fill="#ef4a3e" /><ellipse cx="153" cy="54" rx="13" ry="16" fill="#2fb36b" /><ellipse cx="213" cy="54" rx="13" ry="16" fill="#2f9fee" /><text x="4" y="80">dapplın</text><circle cx="282" cy="9" r="11" fill="#f7639a" /></svg></h1>;

const CLASSES = ['KG', '1', '2', '3', '4', '5', '6', '7'];
const fits = (x: Lesson) => !x.c || (x.c[0] <= save.cls && save.cls <= x.c[1]);
/** Lessons for this child's class. If a subject has none, the nearest ones are offered instead. */
const mine = (l: LandId, m: Lang) => { const all = land(l, m).lessons, f = all.filter(fits); return f.length ? f : [...all].sort((a, b) => Math.abs((a.c?.[0] ?? 0) - save.cls) - Math.abs((b.c?.[0] ?? 0) - save.cls)).slice(0, 8); };

export const coverOf = (l: LandId, x: Lesson) => {
  if (x.story) return `/s/${x.id}-1.webp`;
  if (l === 'te' || l === 'hi' || l === 'en') { if (/^[a-z]+[01]$/.test(x.id) && !/^([vcag]|snd)\d$/.test(x.id)) return `/c/w-${x.id}.webp`; if (/^(t-|s\d$)/.test(x.id)) return `/c/w-${x.id}.webp`; if (/^[ndm]\d$/.test(x.id)) return `/c/w-${x.id}.webp`; }
  return `/c/c-${l}-${x.id}.webp`;
};
const nextIn = (l: LandId, m: Lang) => { const ls = mine(l, m); return ls.find(x => !isDone(l, x.id)) || ls[0]; };
/** What should this child do next? Things due for review first, then the subject they have visited least. */
function pickNext(m: Lang): { l: LandId; x: Lesson; review: boolean } {
  const now = Date.now(), due = Object.entries(save.done).filter(([, d]) => d.due < now).sort((a, b) => a[1].due - b[1].due)[0];
  if (due) { const [l, i] = due[0].split('/') as [LandId, string], x = land(l, m).lessons.find(q => q.id === i && !q.story); if (x) return { l, x, review: true }; }
  const l = [...landOrder(m)].sort((a, b) => countDone(a) - countDone(b))[0]; return { l, x: nextIn(l, m), review: false };
}
const after = (l: LandId, id: string, m: Lang) => { const ls = mine(l, m), i = ls.findIndex(x => x.id === id); return ls.slice(i + 1).find(x => !isDone(l, x.id)) || ls.find(x => !isDone(l, x.id)) || ls[(i + 1) % ls.length]; };

const Card = ({ l, x, m, tag }: { l: LandId; x: Lesson; m: Lang; tag?: boolean }) => {
  const d = isDone(l, x.id);
  return <button class={'card3' + (d ? ' got' : '')} style={skin(colour(l))} onClick={() => { sfx.tap(); const t = titleLine(x, m); void t; nav(`/play/${l}/${x.id}`); }}>
    <span class="pict"><img src={coverOf(l, x)} alt="" loading="lazy" decoding="async" draggable={false} />{d && <em aria-label={d.s + ' stars'}>{[1, 2, 3].map(k => <Star on={k <= d.s} />)}</em>}</span>
    <strong lang={x.L && !/[a-z]/i.test(x.title) ? x.L : undefined}>{x.title}</strong>{tag && <small>{at(LAND[l].name, m)}</small>}</button>;
};
const Row = ({ title, children, more }: { title: string; children: any; more?: () => void }) => <section class="row3"><header><h2>{title}</h2>{more && <button class="more" onClick={() => { sfx.tap(); more(); }}>{tx('all')}<Icon n="next" /></button>}</header><div class="rail">{children}</div></section>;
const ClassBar = ({ on }: { on?: () => void }) => <div class="classes" role="group" aria-label={tx('klass')}><b>{tx('klass')}</b>{CLASSES.map((c, i) => <button class={save.cls === i ? 'on' : ''} aria-pressed={save.cls === i} onClick={() => { sfx.note(4 + i); set({ cls: i }); on?.(); }}>{c}</button>)}</div>;

export function App() {
  const s = useSave(), m = s.medium, order = useMemo(() => landOrder(m), [m]);
  const [picked, setPicked] = useState(false), [r, setR] = useState(read), [mood, setMood] = useState<PipMood>('wave'), [cap, setCap] = useState<readonly [string, string, string]>(SAY.back), [asking, setAsking] = useState(false);
  const run = useRef(0), won = useRef(false);
  useEffect(() => { const f = () => { hush(); setR(read()); scrollTo(0, 0); }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  useEffect(() => { document.documentElement.lang = m; }, [m]);
  useEffect(() => { if (picked) music(r.v === 'home'); }, [r, picked, s.music]);
  const say = (k: readonly [string, string, string], lang = m) => { setCap(k); return speak([[lang, at(k, lang)]]); };

  async function choose(l: Lang) {
    wake(); sfx.good(3); set({ medium: l }); setPicked(true); loadTimes(); const me = ++run.current; setMood('happy'); setTimeout(() => setMood('idle'), 900);
    if (save.met) { if (read().v === 'home') { music(true); say(SAY.back, l); } return; }
    nav('/'); setAsking(true); if (await say(SAY.intro1, l) && me === run.current) say(SAY.klass, l);
  }
  function start() { run.current++; set({ met: true }); setAsking(false); music(true); burst(26); setMood('happy'); setTimeout(() => setMood('idle'), 1000); say(SAY.start); }
  function leave(l: LandId, w?: boolean) { won.current = !!w; nav(w ? '/' : `/land/${l}`); }
  useEffect(() => { if (r.v !== 'home' || !won.current || !picked) return; won.current = false; setMood('happy'); setTimeout(() => setMood('idle'), 1300); say(SAY.back); }, [r]);
  useEffect(() => { // A kind reminder to rest, every 20 minutes.
    const t = setInterval(() => { if (picked && !document.hidden) { document.body.classList.add('rest'); speak([[save.medium, at(SAY.rest, save.medium)]]); } }, 20 * 6e4); return () => clearInterval(t);
  }, [picked]);

  if (!picked) return <main class="gate"><picture><source media="(max-aspect-ratio: 1/1)" srcset="/c/herotall.webp" /><img class="world" src="/c/hero.webp" alt="" /></picture><Logo />
    <div class="gatefoot"><Pip mood="wave" /><div class="doors" role="group" aria-label="Choose your language / अपनी भाषा चुनो / మీ భాషను ఎంచుకోండి">{([['en', 'A', 'English', 'en'], ['hi', 'अ', 'हिन्दी', 'hi'], ['te', 'అ', 'తెలుగు', 'maths']] as const).map(([l, g, n, col]) => <button class={'btn door' + (l === m ? ' main' : '')} lang={l} style={skin(colour(col))} onClick={() => choose(l)}><b>{g}</b><span>{n}</span></button>)}</div></div></main>;
  if (asking) return <main class="gate ask"><picture><source media="(max-aspect-ratio: 1/1)" srcset="/c/herotall.webp" /><img class="world" src="/c/hero.webp" alt="" /></picture>
    <h2>{at(SAY.klass, m)}</h2><div class="gatefoot"><Pip mood="idle" /><div class="grades">{CLASSES.map((c, i) => <button class="btn" style={skin(colour(LAND_ORDER[i]))} onClick={() => { set({ cls: i }); start(); }}>{c}</button>)}</div></div></main>;

  const n = r.v === 'home' ? pickNext(m) : null;
  return <>
    {r.v !== 'play' && <Top m={m} v={r.v} lang={() => { run.current++; hush(); music(false); setPicked(false); }} />}
    {n && <main class="home">
      <section class="hero"><picture><source media="(max-aspect-ratio: 1/1)" srcset="/c/herotall.webp" /><img src="/c/hero.webp" alt="" /></picture>
        <div class="herotext"><small>{at(LAND[n.l].name, m)}</small><h2 lang={n.x.L && !/[a-z]/i.test(n.x.title) ? n.x.L : undefined}>{n.x.title}</h2><Knob c={colour('te')} cls="playbtn" on={() => nav(`/play/${n.l}/${n.x.id}${n.review ? '/review' : ''}`)}>{tx('play')}<Icon n="next" /></Knob></div>
        <div class="heropip"><div class="bub"><Caption ask={[[m, at(cap, m)]]} /></div><Pip mood={mood} on={() => say(cap)} /></div></section>
      <ClassBar />
      <nav class="subjects" aria-label={tx('subjects')}>{order.map(l => <button style={skin(colour(l))} onClick={() => { sfx.tap(); nav('/land/' + l); }}><img src={`/c/land-${l}.webp`} alt="" decoding="async" draggable={false} /><strong>{at(LAND[l].name, m)}</strong></button>)}</nav>
      <Row title={tx('nextup')}>{order.filter(l => l !== 'stories' && l !== 'heart').map(l => <Card l={l} x={nextIn(l, m)} m={m} tag />)}</Row>
      <Row title={at(LAND.stories.name, m)} more={() => nav('/land/stories')}>{land('stories', m).lessons.map(x => <Card l="stories" x={x} m={m} />)}</Row>
      <Row title={at(LAND.heart.name, m)} more={() => nav('/land/heart')}>{land('heart', m).lessons.map(x => <Card l="heart" x={x} m={m} />)}</Row>
      <CreatorCard open={() => { sfx.tap(); nav('/about'); }} />
    </main>}
    {r.v === 'land' && <Course key={r.land! + m} l={r.land!} m={m} />}
    {r.v === 'play' && <Player key={r.land! + r.id + m} landId={r.land!} id={r.id!} review={r.review} from={r.from} leave={x => leave(r.land!, x)} next={() => nav(`/play/${r.land}/${after(r.land!, r.id!, m).id}`)} />}
    {r.v === 'shelf' && <Friends />}
    {r.v === 'grown' && <Grown />}
    {r.v === 'about' && <About />}
    <div class="resting" onClick={() => { document.body.classList.remove('rest'); hush(); }}><Pip mood="wave" /><p>{at(SAY.rest, m)}</p></div>
  </>;
}

function Top({ m, v, lang }: { m: Lang; v: string; lang: () => void }) {
  const go = (h: string) => () => { sfx.tap(); nav(h); }, n = friendCount();
  return <header class="top"><button class="logobtn" onClick={go('/')} aria-label={tx('home')}><Logo /></button>
    <nav><button class={v === 'home' || v === 'land' ? 'on' : ''} onClick={go('/')}><Icon n="home" /><span>{tx('home')}</span></button><button class={v === 'shelf' ? 'on' : ''} onClick={go('/shelf')}><Icon n="paw" /><span>{tx('friends')}</span>{n > 0 && <b>{n}</b>}</button><button class={v === 'grown' ? 'on' : ''} onClick={go('/grown')}><Icon n="cog" /><span>{tx('grown')}</span></button><button class={v === 'about' ? 'on' : ''} onClick={go('/about')}><Icon n="info" /><span>{tx('about')}</span></button></nav>
    <button class="langbtn" onClick={() => { sfx.tap(); lang(); }}><Icon n="globe" /><span>{{ en: 'English', hi: 'हिन्दी', te: 'తెలుగు' }[m]}</span></button></header>;
}

/** One subject: its own picture, then every lesson for the chosen class as a picture card. */
function Course({ l, m }: { l: LandId; m: Lang }) {
  const L = land(l, m), [all, setAll] = useState(false), list = all ? L.lessons : mine(l, m), nx = nextIn(l, m), n = L.lessons.filter(x => isDone(l, x.id)).length;
  useEffect(() => { const t = setTimeout(() => speak([[m, L.hello]]), 80); return () => clearTimeout(t); }, []);
  const groups: { part?: string; items: Lesson[] }[] = []; let part: string | undefined;
  const partOf = new Map<string, string | undefined>(); L.lessons.forEach(x => { if (x.part) part = x.part; if (/^u-/.test(x.id)) part = tx('higher'); partOf.set(x.id, part); });
  list.forEach(x => { const p = partOf.get(x.id), g = groups[groups.length - 1]; if (g && g.part === p) g.items.push(x); else groups.push({ part: p, items: [x] }); });
  return <main class="course" style={skin(colour(l))}>
    <section class="banner"><img src={`/c/land-${l}.webp`} alt="" /><div><h2>{L.name}</h2><p>{n} / {L.lessons.length}</p><Knob cls="playbtn" on={() => nav(`/play/${l}/${nx.id}`)}>{tx('play')}<Icon n="next" /></Knob></div></section>
    <ClassBar on={() => setAll(false)} />
    {groups.map(g => <section class="unit">{g.part && <h3>{g.part}</h3>}<div class="shelf3">{g.items.map(x => <Card l={l} x={x} m={m} />)}</div></section>)}
    {!all && list.length < L.lessons.length && <div class="everything"><Knob on={() => setAll(true)}>{tx('every')}</Knob></div>}
  </main>;
}

/** Every finished lesson brings one animal friend home. */
function Friends() {
  const n = friendCount(), [sel, setSel] = useState(-1);
  return <main class="friends"><header><h2>{tx('friends')}</h2><p>{Math.min(n, FRIENDS.length)} / {FRIENDS.length}</p></header><div class="zoo">{FRIENDS.map((f, i) => <button class={(i < n ? 'in' : '') + (sel === i ? ' sel' : '')} disabled={i >= n} aria-label={i < n ? f : '?'} onClick={() => { sfx.note(i % 12); setSel(i); setTimeout(() => setSel(-1), 700); }}><img src={`/z/${f}.webp`} alt="" loading="lazy" draggable={false} /></button>)}</div></main>;
}
