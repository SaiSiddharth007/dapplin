// Pictures of people, feelings, actions, colours and objects (t-*), and see-through objects for counting (k-*).
import { writeFileSync } from 'node:fs';
const key = e => [...e].map(c => c.codePointAt(0).toString(16)).filter(c => c !== 'fe0f').join('-');
const girl = { long: 1, shirt: '#ff5a8a' }, boy = { shirt: '#2f8fee', low: '#3b4a6b' }, mum = { bun: 1, shirt: '#e8503c', low: '#ffb21a', bindi: 1 }, dad = { shirt: '#23a877', low: '#4a3a5c' };
const B = ['#ffe3c2', '#d9ecff', '#ffd9e4', '#d8f5e4', '#e8dcff'];
const one = o => ({ kids: [[o]] }), ball = c => ({ balls: [[0.62, c]] }), thing = (id, h = 1.2, t = -20, look) => ({ put: [[id, 0, 0, t, h]], look });
const T = {
  '👩': one(mum), '👨': one(dad), '👧': one(girl), '👦': one(boy),
  '👵': one({ bun: 1, hair: '#dcd6de', shirt: '#7a52c9', low: '#5a38a6', bindi: 1, glasses: 1 }),
  '👴': one({ bald: 1, shirt: '#ffffff', beard: '#efeaf0' }),
  '👶': { kids: [[{ hair: '#4a3830', shirt: '#ffe08a', joy: 1 }, 0, 0, 0.7]], look: 0.5 },
  '🤝': { kids: [[{ ...girl, wr: 1.2 }, -0.52, 0, 0.75, 12], [{ ...boy, wl: 1.2 }, 0.52, 0, 0.75, -12]] },
  '👩‍🏫': one({ bun: 1, shirt: '#fff1d6', low: '#e8503c', bindi: 1, wr: 2.2 }),
  '👸': { kids: [[{ long: 1, crown: 1, shirt: '#8f4fe0', low: '#5a2fa8', bindi: 1 }, 0, 0, 0.8]] },
  '😊': one({ ...girl, joy: 1 }), '😢': one({ ...boy, sad: 1, tear: 1, brow: -0.35 }), '😠': one({ ...boy, sad: 1, brow: 0.45, shirt: '#ef3e36' }),
  '😨': one({ ...girl, ooh: 1, brow: -0.4, wl: 2.2, wr: 2.2 }), '😴': one({ ...boy, closed: 1, lean: 0.2, shirt: '#7a80f0' }), '😮': one({ ...girl, ooh: 1, brow: 0, shirt: '#ffb21a' }),
  '🤒': one({ ...boy, sad: 1, brow: -0.25, closed: 1, shirt: '#9fd8c0' }), '😂': one({ ...boy, joy: 1, lean: -0.15, wl: 1.2, wr: 1.2, shirt: '#ff8438' }),
  '🏃': one({ ...boy, lean: -0.28, wl: 1.3, wr: 0.9, joy: 1 }), '🚶': one({ ...girl, lean: -0.08, wl: 0.5, wr: 0.1 }),
  '😋': { kids: [[{ ...girl, joy: 1 }, -0.25]], put: [['f/bowl-soup', 0.55, 0.55, 0, 0.3]] },
  '💃': one({ ...girl, wl: 2.6, wr: 1.6, lean: 0.16, joy: 1, shirt: '#e8503c', low: '#ffb21a' }),
  '🎤': { kids: [[{ ...girl, ooh: 1, wr: 1.1, shirt: '#8f4fe0' }, -0.1]], balls: [[0.12, '#22123a', 0.42, 0.55, 0.55]] },
  '📚': { kids: [[boy, -0.3]], put: [['u/books', 0.5, 0.5, 20, 0.38]] },
  '✍️': { put: [['u/desk', 0, 0.35, 0, 0.55]], kids: [[girl, 0, -0.35, 0.85]] },
  '🏊': { cast: [['🪷', -0.9, 0.6, 1]], kids: [[{ ...boy, joy: 1, wl: 2.3, wr: 2.3 }, 0, 0, 0.9]] },
  '🔴': ball('#ee2f2b'), '🔵': ball('#1f6fe8'), '🟢': ball('#23a845'), '🟡': ball('#ffd21a'), '⚫': ball('#15121a'), '⚪': ball('#ffffff'), '🟠': ball('#ff8a1a'), '🟤': ball('#7a4526'), '🟣': ball('#7a35c8'),
  '🍎': thing('f/apple'), '🥥': thing('f/coconut-half'), '🍌': thing('f/banana', 1, 0, .5), '🍍': thing('f/pineapple', 1.35, 0, .7), '🍉': thing('f/watermelon', .9, 0, .45), '🥚': thing('f/egg', 1, 0, .5), '🥕': thing('f/carrot', 1.2), '🍪': thing('f/cookie-chocolate', 0.5, 0, 0.3), '🌽': thing('f/corn', 0.7, 0, 0.4), '🧄': { tintOnion: 1 }, '🪵': thing('n/log_stack', 0.9, 30, 0.4), '🐥': thing('p/chick'), '⭐': { star: '#ffc21f' },
  '🚪': thing('u/doorwayFront', 1.35), '🏠': { house: ['#fff1d6', '#e8503c'] }, '🏫': { house: ['#ffe08a', '#2f8fee'] }, '📿': { garland: 1 }, '🎂': thing('f/cake-birthday', 1), '🧁': thing('f/cupcake'), '🍬': thing('f/lollypop'),
  '🆘': one({ ...boy, ooh: 1, brow: -0.4, wl: 2.4, wr: 2.4 }), '🌑': ball('#a39a98'), '🍖': thing('f/meat-cooked', 0.8, -20, 0.4), '🍛': thing('f/plate-dinner', 0.4, -20, 0.2), '🎉': thing('f/ice-cream', 1.3), '🏆': { cast: [['🏆', 0, 0, 1]] },
  '🏷️': one({ ...girl, wr: 0.9, joy: 1, shirt: '#8f4fe0' }), '👅': one({ ...boy, joy: 1, shirt: '#ff5a8a' }), '👋': one({ ...girl, joy: 1, wr: 2.4 }), '💚': { heart: '#2fb36b' }, '❤️': { heart: '#ef3e36' }, '💨': { balls: [[0.42, '#ffffff', 0, 0.62], [0.32, '#ffffff', -0.42, 0.52], [0.34, '#ffffff', 0.42, 0.54], [0.26, '#ffffff', 0.2, 0.88]] },
  '🔁': one({ ...boy, wr: 1.9, lean: 0.12, shirt: '#ff8438' }), '🔄': { kids: [[{ ...girl, joy: 1 }, -0.5, 0, 0.72], [{ ...boy, wr: 2.2 }, 0.5, 0, 0.72]] }, '🔘': { button: 1 }, '➰': { wire: 1 }, '🔟': { text: '10' }, '🔤': { text: 'ABC', pal: ['#ef3e36', '#ffb21a', '#2f7fe8'] }, '🖐️': { text: '5' }, '☝️': { text: '1' },
  '😔': one({ ...boy, sad: 1, brow: -0.35 }), '🙋': one({ ...girl, wr: 2.7, joy: 1, shirt: '#2fb36b' }), '🙏': one({ ...mum, closed: 1 }), '🤔': one({ ...boy, look: 1, brow: 0.15, wr: 1.4, lean: 0.12 }), '🤗': { kids: [[{ ...mum, joy: 1, wr: 1.3 }, -0.45, 0, 0.85, 14], [{ ...girl, joy: 1, wl: 1.3 }, 0.5, 0.1, 0.65, -14]] },
  '👨‍⚕️': one({ shirt: '#ffffff', low: '#5cc3ec', glasses: 1, wr: 1.9 }), '👨‍🌾': { kids: [[{ turban: '#ffffff', shirt: '#5fae4a', low: '#fff1d6', joy: 1 }, -.2]], put: [['n/crops_wheatStageB', .62, .3, 0, .75], ['n/crops_wheatStageB', .8, -.1, 60, .8]] },
  '👮‍♂️': one({ shirt: '#c9a46a', low: '#a8854e', hat: ['cap', '#b08a50'], beard: null, wr: 2.4 }), '👨‍🍳': { kids: [[{ shirt: '#ffffff', low: '#ef3e36', hat: ['cook'], joy: 1 }, -.3]], put: [['f/pot-stew', .62, .4, 0, .55]] },
  '🧑‍✈️': one({ shirt: '#ffffff', low: '#22306a', hat: ['cap', '#22306a'], wr: 2.4, joy: 1 }), '👷': { kids: [[{ shirt: '#ff8a1a', low: '#3b4a6b', hat: ['hard', '#ffd21a'] }, -.25]], props: [['pots', 9, 9, .01]], put: [['u/cardboardBoxClosed', .65, .35, 20, .45]] },
  '🧑‍🎨': { kids: [[{ long: 1, shirt: '#8f4fe0', hat: ['beret', '#ef3e36'], joy: 1, wr: 1.6 }, -.25]], balls: [[.14, '#ef3e36', .5, .14, .6], [.14, '#ffc21f', .78, .14, .45], [.14, '#2f8fee', .62, .14, .15], [.14, '#23a877', .92, .14, .1]] }, '🧑‍🚒': one({ shirt: '#ef3e36', low: '#3b3550', hat: ['hard', '#ef3e36'], wl: 1.4, wr: 1.4 }),
  '🧢': one({ ...boy, hat: ['sport', '#ef3e36'], joy: 1 }), '💍': { props: [['ring']], look: .75 }, '👉': one({ ...girl, wl: 1.6, joy: 1, shirt: '#2fb36b' }),
  '🛝': { props: [['swing']], look: .78, fov: 17 }, '🏑': { kids: [[{ ...boy, joy: 1, wr: 1.3, shirt: '#2fb36b' }, -.25]], props: [['hockey']] },
  '🪽': thing('p/parrot'), '🫘': { balls: [[0.36, '#8fbf4a', 0, 0.9], [0.4, '#7aa83c', 0, 0.55], [0.28, '#6a9632', 0, 0.22]] },
  '🏡': { kids: [[dad, -0.62, -0.1, 0.8, 8], [mum, 0.1, -0.15, 0.8, 0], [girl, 0.66, 0.25, 0.62, -10], [boy, -0.22, 0.5, 0.55, 4]], fov: 17 },
};
const K = { '🍎': 'f/apple', '🐥': 'p/chick', '🐝': 'p/bee', '🐘': 'p/elephant', '🐟': 'p/fish', '🍓': 'f/strawberry', '🍉': 'f/watermelon', '🥚': 'f/egg', '🍊': 'f/orange', '🍪': 'f/cookie', '🧁': 'f/cupcake', '🍩': 'f/donut-sprinkles', '🍭': 'f/lollypop', '🐦': 'p/parrot', '🐸': 'p/caterpillar', '🐁': 'p/mouse', '🐶': 'p/dog', '🐱': 'p/cat', '🍌': 'f/banana', '🐇': 'p/bunny' };
const J = Object.entries(T).map(([e, s], i) => ({ id: 't-' + key(e), w: 360, h: 360, n: 70, spec: { kind: 'thing', bg: B[i % 5], ...s } }));
for (const [e, id] of Object.entries(K)) J.push({ id: 'k-' + key(e), w: 200, h: 200, n: 60, spec: { kind: 'thing', clear: 1, put: [[id, 0, 0, -22, 1.2]], fov: 14.5 } });
J.push({ id: 'k-' + key('⭐'), w: 200, h: 200, n: 60, spec: { kind: 'thing', clear: 1, star: '#ffc21f' } }, { id: 'k-' + key('⚽'), w: 200, h: 200, n: 60, spec: { kind: 'thing', clear: 1, balls: [[0.6, '#ef3e36']] } });
J.push({ id: 'k-train', w: 300, h: 220, n: 60, spec: { kind: 'thing', clear: 1, put: [['t/train-locomotive-a', 0, 0, 78, 1.2]], fov: 19 } });
J.push({ id: 't-' + key('🌻'), w: 360, h: 360, n: 60, spec: { bg: '#8fd3f7', flower: 1, isl: '#6fd88a' } });
writeFileSync('.tmp/things.json', JSON.stringify(J));
console.log(J.length);
