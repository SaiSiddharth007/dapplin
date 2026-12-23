import * as THREE from 'three';
import { Stage } from './stage';
import { DYE, IVORY, DARK, lac, mesh, turn } from './toys';

/** Drag to spin with a little momentum. Returns the live angles. */
function orbit(el: HTMLElement, onTap?: (x: number, y: number) => void) {
  const o = { x: 0, y: 0, vx: 0, vy: .25, held: false, moved: 0 }; let id = -1, px = 0, py = 0, d = 0;
  el.addEventListener('pointerdown', e => { id = e.pointerId; el.setPointerCapture(id); px = e.clientX; py = e.clientY; d = 0; o.held = true; });
  el.addEventListener('pointermove', e => { if (!o.held || e.pointerId !== id) return; const dx = e.clientX - px, dy = e.clientY - py; px = e.clientX; py = e.clientY; d += Math.abs(dx) + Math.abs(dy); o.moved += Math.abs(dx) + Math.abs(dy); o.vy = dx * .3; o.vx = dy * .3; o.y += dx * .01; o.x += dy * .01; });
  const up = (e: PointerEvent) => { if (!o.held) return; o.held = false; if (d < 8) onTap?.(e.clientX, e.clientY); }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', () => { o.held = false; });
  return { o, step: (dt: number, rest = .25) => { if (!o.held) { o.y += o.vy * dt; o.x += o.vx * dt; o.vy += (rest - o.vy) * dt * 1.6; o.vx += (0 - o.vx) * dt * 3; } } };
}
export function solid(el: HTMLCanvasElement, i: number, told: () => void) {
  const s = new Stage(el), g = new THREE.Group(), c = [DYE.grammar, DYE.en, DYE.hi, DYE.maths, DYE.stories][i];
  const geo = [() => new THREE.BoxGeometry(2, 2, 2), () => new THREE.SphereGeometry(1.3, 48, 32), () => new THREE.ConeGeometry(1.2, 2.4, 48), () => new THREE.CylinderGeometry(1.05, 1.05, 2.2, 48), () => new THREE.ConeGeometry(1.6, 2.1, 4)][i]();
  g.add(mesh(geo, lac(c)));
  if (i !== 1) { const e = new THREE.EdgesGeometry(geo, 25); g.add(new THREE.LineSegments(e, new THREE.LineBasicMaterial({ color: IVORY }))); }
  if (i === 0 || i === 4) { const v = new Set<string>(), p = geo.attributes.position; for (let k = 0; k < p.count; k++) v.add([p.getX(k), p.getY(k), p.getZ(k)].map(n => n.toFixed(2)).join()); v.forEach(q => { const [x, y, z] = q.split(',').map(Number); g.add(mesh(new THREE.SphereGeometry(.13, 16, 12), DYE.te, x, y, z)); }); }
  if (i === 1) [-.5, 0, .5].forEach(y => { const t = mesh(new THREE.TorusGeometry(Math.sqrt(1.69 - y * y) + .005, .035, 8, 60), IVORY, 0, y); t.rotation.x = Math.PI / 2; g.add(t); });
  if (i === 2) g.add(mesh(new THREE.SphereGeometry(.13, 16, 12), DYE.te, 0, 1.2));
  g.rotation.x = .45; s.scene.add(g); s.cam.position.set(0, 0, 7); s.fit = () => { s.cam.fov = s.w < s.h ? 44 : 34; }; s.size(); const c0 = orbit(el);
  s.tick = (_, dt) => { c0.step(dt, .6); g.rotation.set(.42 + c0.o.x, c0.o.y, 0); if (c0.o.moved > 160) told(); }; s.start(); return () => s.end();
}
export type SimView = { show: (k: string) => void; end: () => void };

export function solar(el: HTMLCanvasElement, tap: (k: string) => void): SimView {
  const s = new Stage(el), sys = new THREE.Group(); s.scene.add(sys); sys.rotation.x = .1;
  const P: [string, number, number, string, number][] = [['mercury', 1.75, .16, '#b9a08c', 1.6], ['venus', 2.3, .24, '#f2a541', 1.2], ['earth', 2.95, .27, '#2f8fe0', 1], ['mars', 3.55, .2, '#e0512f', .8], ['jupiter', 4.6, .58, '#d99a62', .45], ['saturn', 5.9, .48, '#f0c869', .33], ['uranus', 7, .34, '#7fd8de', .23], ['neptune', 7.9, .33, '#3f5fe0', .18]];
  const sunM = new THREE.MeshStandardMaterial({ color: '#ffb800', emissive: '#ff9000', emissiveIntensity: .9, roughness: .5 }), sun = mesh(new THREE.SphereGeometry(1.1, 36, 24), sunM); (sun as any).k = 'sun'; sys.add(sun);
  const glow = mesh(new THREE.SphereGeometry(1.32, 32, 20), new THREE.MeshBasicMaterial({ color: '#ffc94a', transparent: true, opacity: .18 })); (glow as any).k = 'sun'; sys.add(glow);
  const bodies = P.map(([k, r, z, c, v], i) => {
    const ring = mesh(new THREE.TorusGeometry(r, .012, 6, 90), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .28 })); ring.rotation.x = Math.PI / 2; sys.add(ring);
    const b = new THREE.Group(), m = mesh(new THREE.SphereGeometry(z, 28, 20), c); b.add(m); (b as any).k = k;
    if (k === 'earth') { [[.5, .3, .8], [-.6, .1, .7], [.1, -.5, .85], [-.2, .8, -.5], [.8, -.2, -.5]].forEach(([x, y, q]) => { const l = mesh(new THREE.SphereGeometry(z * .45, 12, 10), '#3fb55a'); l.position.set(x, y, q).normalize().multiplyScalar(z * .66); b.add(l); }); }
    if (k === 'jupiter') { [-.25, 0, .25].forEach(y => { const t = mesh(new THREE.TorusGeometry(Math.sqrt(z * z - y * y), .035, 8, 40), y ? '#a5603a' : IVORY, 0, y); t.rotation.x = Math.PI / 2; b.add(t); }); const sp = mesh(new THREE.SphereGeometry(.13, 12, 10), '#e0402f', .3, -.16, .43); b.add(sp); }
    if (k === 'saturn') { const t = mesh(new THREE.RingGeometry(z * 1.35, z * 2.1, 60), new THREE.MeshStandardMaterial({ color: '#f7dfa5', side: THREE.DoubleSide, roughness: .5 })); t.rotation.x = Math.PI / 2 - .35; b.add(t); }
    const hit = new THREE.Mesh(new THREE.SphereGeometry(Math.max(.5, z * 1.3), 8, 6), new THREE.MeshBasicMaterial({ visible: false })); b.add(hit); sys.add(b); return { b, k, r, z, v, a: i * 2.4 };
  });
  const stars = new Float32Array(900); for (let i = 0; i < 300; i++) { const v = new THREE.Vector3().randomDirection().multiplyScalar(45); v.toArray(stars, i * 3); } const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(stars, 3)); s.scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: '#fff6d6', size: .22 })));
  let on = ''; const look = new THREE.Vector3(), eye = new THREE.Vector3(0, 9, 14);
  const c = orbit(el, (x, y) => { const h = s.ray(x, y, sys.children); let q: THREE.Object3D | null = h?.object || null; while (q && !(q as any).k) q = q.parent; if (q) tap((q as any).k); });
  s.cam.position.copy(eye); s.fit = () => { s.cam.fov = s.w < s.h ? 62 : 40; };  s.size();
  s.tick = (t, dt) => {
    c.step(dt, .05); sys.rotation.y = c.o.y; bodies.forEach(p => { if (on !== p.k) p.a += dt * p.v * .55; p.b.position.set(Math.cos(p.a) * p.r, 0, Math.sin(p.a) * p.r); p.b.rotation.y += dt * 1.1; if (p.k === 'uranus') p.b.rotation.z = 1.5; });
    sun.scale.setScalar(1 + Math.sin(t * 2) * .02); glow.scale.setScalar(1 + Math.sin(t * 2.4) * .05); const f = bodies.find(p => p.k === on), w = new THREE.Vector3(), e = new THREE.Vector3(0, 9, 14);
    if (f) { f.b.getWorldPosition(w); e.copy(w).add(new THREE.Vector3(0, f.z * 2.2, f.z * 7.5 + .8)); } else if (on === 'sun') e.set(0, 2.5, 6); const q = 1 - Math.exp(-dt * 3); look.lerp(w, q); s.cam.position.lerp(e, q); s.cam.lookAt(look);
  };
  s.start(); return { show: k => { on = k; }, end: () => s.end() };
}
export function daynight(el: HTMLCanvasElement, tap: (k: string) => void): SimView {
  const s = new Stage(el); s.scene.environmentIntensity = .07; s.scene.children.filter(o => (o as any).isLight).forEach(o => s.scene.remove(o)); const l = new THREE.DirectionalLight('#fff0cf', 4); l.position.set(-8, 1, 3); s.scene.add(l);
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d')!; x.fillStyle = '#2a8fe0'; x.fillRect(0, 0, 1024, 512); x.fillStyle = '#4cc062';
  // Simple hand-drawn continents: Africa and Europe, Asia with India, Australia, the Americas.
  const land = (p: number[][]) => { x.beginPath(); p.forEach(([a, b], i) => { const X = (a + 180) / 360 * 1024, Y = (90 - b) / 180 * 512; i ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.closePath(); x.lineJoin = 'round'; x.strokeStyle = x.fillStyle; x.lineWidth = 9; x.stroke(); x.fill(); };
  land([[-16, 15], [-6, 34], [10, 36], [32, 31], [43, 12], [51, 11], [40, -4], [40, -18], [30, -32], [19, -34], [12, -18], [9, 3], [-7, 5]]); land([[-9, 38], [-9, 43], [0, 48], [8, 55], [12, 64], [28, 70], [60, 69], [100, 76], [140, 72], [178, 67], [160, 60], [142, 52], [130, 42], [121, 38], [121, 28], [108, 20], [106, 10], [102, 3], [98, 12], [92, 21], [80, 13], [77, 8], [73, 18], [67, 24], [57, 26], [57, 18], [44, 13], [35, 28], [36, 36], [27, 38], [18, 40]]); land([[114, -22], [130, -12], [142, -11], [153, -27], [148, -38], [130, -32], [115, -34]]); land([[-165, 65], [-125, 70], [-85, 70], [-60, 52], [-75, 40], [-81, 27], [-97, 24], [-90, 16], [-80, 9], [-105, 20], [-122, 36], [-126, 50], [-150, 60]]); land([[-78, 8], [-60, 8], [-36, -6], [-40, -22], [-56, -36], [-68, -54], [-73, -40], [-71, -18], [-81, -4]]); land([[-50, 62], [-25, 70], [-30, 82], [-58, 78]]); x.fillStyle = '#f4faff'; x.fillRect(0, 470, 1024, 42); x.fillRect(0, 0, 1024, 16);
  const X = (78 + 180) / 360 * 1024, Y = (90 - 17) / 180 * 512; x.fillStyle = '#ffb800'; x.beginPath(); x.arc(X, Y, 9, 0, 7); x.fill(); x.fillStyle = '#e8402a'; x.beginPath(); x.arc(X, Y, 5, 0, 7); x.fill();
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; const g = new THREE.Group(), e = mesh(new THREE.SphereGeometry(1.75, 56, 40), new THREE.MeshStandardMaterial({ map: tex, roughness: .55 })); g.add(e); g.rotation.z = -.41; s.scene.add(g);
  // A tiny house marks the child's home on the globe.
  const home = new THREE.Group(); const roof = mesh(new THREE.ConeGeometry(.13, .12, 4), DYE.grammar, 0, .2); roof.rotation.y = .785; home.add(mesh(new THREE.BoxGeometry(.16, .14, .16), IVORY, 0, .07), roof); const la = 17 * Math.PI / 180, lo = 78 * Math.PI / 180, n = new THREE.Vector3(Math.cos(la) * Math.cos(lo), Math.sin(la), -Math.cos(la) * Math.sin(lo)); home.position.copy(n).multiplyScalar(1.76); home.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n); e.add(home);
  const sunM = new THREE.MeshBasicMaterial({ color: '#ffc21f' }), sun = new THREE.Mesh(new THREE.SphereGeometry(.7, 28, 20), sunM); s.scene.add(sun); const moon = new THREE.Mesh(new THREE.SphereGeometry(.26, 20, 14), new THREE.MeshBasicMaterial({ color: '#e9e6ff' })); s.scene.add(moon);
  s.cam.position.set(0, .3, 8); s.fit = () => { const port = s.w < s.h; s.cam.fov = port ? 52 : 38; sun.position.set(port ? -1.6 : -4.3, port ? 2.9 : .9, -1); moon.position.set(port ? 1.7 : 4, port ? 2.7 : 1.2, -.5); l.position.set(port ? -5 : -8, port ? 4 : 1.4, 1.6); }; s.size();
  let want: number | null = null; const o = orbit(el, (a, b) => { const h = s.ray(a, b, [sun, moon, e]); if (h) tap(h.object === sun ? 'day' : h.object === moon ? 'night' : 'spin'); }); o.o.y = 3; let extra = 0;
  s.tick = (_, dt) => { if (want !== null && !o.o.held) { let d = (want - o.o.y) % 6.2832; if (d > Math.PI) d -= 6.2832; if (d < -Math.PI) d += 6.2832; o.o.y += d * Math.min(1, dt * 3); o.o.vy = 0; } else { o.step(dt, .3 + extra); want = null; } extra = Math.max(0, extra - dt * .9); e.rotation.y = o.o.y; };
  s.start(); return { show: k => { if (k === 'day') want = -Math.PI / 2 - .9 + lo - .15; else if (k === 'night') want = Math.PI / 2 - .5 + lo; else { want = null; extra = 5; } }, end: () => s.end() };
}
/** Particles in a glass box: hold tight, slide, or fly. */
export function states(el: HTMLCanvasElement): SimView {
  const s = new Stage(el), N = 125, im = new THREE.InstancedMesh(new THREE.SphereGeometry(.2, 18, 14), new THREE.MeshStandardMaterial({ roughness: .2 }), N), M = new THREE.Matrix4(), g = new THREE.Group(), H = 1.5; g.add(im); s.scene.add(g);
  const p = Array.from({ length: N }, (_, i) => ({ h: new THREE.Vector3((i % 5 - 2) * .42, (Math.floor(i / 25) - 2) * .42 - .55, (Math.floor(i / 5) % 5 - 2) * .42), x: new THREE.Vector3(), v: new THREE.Vector3().randomDirection().multiplyScalar(.5) })); p.forEach(q => q.x.copy(q.h));
  const box = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(3.4, 3.4, 3.4)), new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: .7 })); g.add(box, mesh(new THREE.BoxGeometry(3.6, .14, 3.6), DYE.te, 0, -1.8)); const cold = new THREE.Color('#8fe3ff'), wat = new THREE.Color('#1f7fe8'), hot = new THREE.Color('#ff6a3a'), c = new THREE.Color();
  let mode = 0, T = 0; s.cam.position.set(0, 1.4, 8.4); s.cam.lookAt(0, -.1, 0); s.fit = () => { s.cam.fov = s.w < s.h ? 50 : 36; }; s.size(); const o = orbit(el);
  s.tick = (t, dt) => { o.step(dt, .2); g.rotation.y = .5 + o.o.y; T += (mode - T) * dt * 1.6; c.copy(cold).lerp(wat, Math.min(1, T)).lerp(hot, Math.max(0, T - 1));
    p.forEach((q, i) => { if (mode === 0) { q.x.lerp(q.h, Math.min(1, dt * 4)); q.x.x += Math.sin(t * 17 + i) * .008; q.x.y += Math.cos(t * 15 + i * 2) * .008; } else { const sp = mode === 1 ? .9 : 3.4; if (mode === 1) { q.v.y -= dt * 4.5; q.v.x += (Math.random() - .5) * dt * 9; q.v.z += (Math.random() - .5) * dt * 9; } if (q.v.lengthSq() < .01) q.v.randomDirection(); q.v.setLength(Math.max(mode === 2 ? sp : 0, Math.min(sp, q.v.length()))); q.x.addScaledVector(q.v, dt); (['x', 'y', 'z'] as const).forEach(k => { if (Math.abs(q.x[k]) > H) { q.x[k] = Math.sign(q.x[k]) * H; q.v[k] *= -(mode === 1 ? .4 : 1); } }); } });
    if (mode === 1) for (let a = 0; a < N; a++) for (let b = a + 1; b < N; b++) { const d = p[a].x.distanceToSquared(p[b].x); if (d < .14 && d > 1e-5) { const w = Math.sqrt(d), k = (.374 - w) / w * .5; const dx = (p[a].x.x - p[b].x.x) * k, dy = (p[a].x.y - p[b].x.y) * k, dz = (p[a].x.z - p[b].x.z) * k; p[a].x.x += dx; p[a].x.y += dy; p[a].x.z += dz; p[b].x.x -= dx; p[b].x.y -= dy; p[b].x.z -= dz; } }
    p.forEach((q, i) => { M.makeTranslation(q.x.x, q.x.y, q.x.z); im.setMatrixAt(i, M); im.setColorAt(i, c); }); im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; };
  s.start(); return { show: k => { mode = { solid: 0, liquid: 1, gas: 2 }[k] ?? 0; }, end: () => s.end() };
}
/** A sunflower that grows a little with each gift. */
export function plant(el: HTMLCanvasElement): SimView {
  const s = new Stage(el), g = new THREE.Group(); s.scene.add(g); let goal = 0, a = 0, fx = '', ft = 0;
  g.add(turn([[0, 0], [.85, 0], [1.05, .9], [1.2, .95], [1.2, 1.15], [1, 1.15], [0, 1.1]], DYE.grammar), turn([[1.09, .3], [1.12, .42], [1.13, .55]], IVORY), mesh(new THREE.CylinderGeometry(1, 1, .06, 32), '#6b3d22', 0, 1.13));
  const stem = mesh(new THREE.CylinderGeometry(.08, .11, 1, 14), DYE.maths), leaves = [0, 1, 2, 3].map(i => { const l = mesh(new THREE.SphereGeometry(.45, 18, 12), i % 2 ? '#49c05f' : DYE.maths); l.scale.set(1, .16, .5); l.position.x = .42; const h = new THREE.Group(); h.add(l); h.rotation.y = i * 2.3; const o = new THREE.Group(); o.add(h); l.rotation.z = .45; g.add(o); return o; });
  const head = new THREE.Group(); for (let i = 0; i < 18; i++) { const p = mesh(new THREE.SphereGeometry(.34, 14, 10), i % 2 ? DYE.te : '#ffcf3f', .68, 0, i % 2 ? .02 : -.05); p.scale.set(1, .4, .2); const h = new THREE.Group(); h.add(p); h.rotation.z = i / 18 * 6.2832; head.add(h); } const mid = mesh(new THREE.SphereGeometry(.45, 24, 16), '#7a3d22', 0, 0, .06); mid.scale.z = .45; head.add(mid); [-.14, .14].forEach(x => head.add(mesh(new THREE.SphereGeometry(.05, 10, 8), DARK, x, .08, .27))); const smile = mesh(new THREE.TorusGeometry(.13, .025, 8, 20, Math.PI), DARK, 0, -.03, .27); smile.rotation.z = Math.PI; head.add(smile); g.add(stem, head);
  const drops = Array.from({ length: 26 }, () => { const d = mesh(new THREE.SphereGeometry(.07, 10, 8), '#ffffff'); d.visible = false; d.material = new THREE.MeshStandardMaterial({ roughness: .2 }); s.scene.add(d); return d; });
  g.position.y = -1.7; s.cam.position.set(0, .9, 9); s.cam.lookAt(0, .3, 0); s.fit = () => { s.cam.fov = s.w < s.h ? 48 : 36; }; s.size(); const o = orbit(el);
  s.tick = (t, dt) => { o.step(dt, .15); g.rotation.y = Math.sin(o.o.y) * .9; a += (goal - a) * dt * 1.3; const h = Math.max(.02, a * .68); stem.scale.y = h; stem.position.y = 1.15 + h / 2; leaves.forEach((l, i) => { const at = .3 + i * .55, k = Math.max(0, Math.min(1, (a - at - .3) * 1.6)); l.position.y = 1.15 + at * .62; l.scale.setScalar(k * (1 - i * .1) + .001); l.rotation.z = Math.sin(t * 1.5 + i) * .05; }); const b = Math.max(0, Math.min(1, (a - 2.6) / 1.2)); head.scale.setScalar(.12 + b * .95 + (a < .1 ? -.1 : 0)); head.position.set(0, 1.2 + h, .1); head.rotation.x = -.05 + Math.sin(t * 1.2) * .06; head.rotation.z = Math.sin(t) * .05;
    ft -= dt; const col = fx === 'water' ? '#3fb4ff' : fx === 'sun' ? '#ffd23f' : fx === 'love' ? '#ff5f95' : '#ffffff'; drops.forEach((d, i) => { d.visible = ft > 0; if (ft > 0) { const u = (t * (fx === 'air' ? .5 : .9) + i / 26) % 1; (d.material as THREE.MeshStandardMaterial).color.set(col); if (fx === 'air') d.position.set(-3 + u * 6, -.3 + Math.sin(i * 3 + u * 6) * .9 + .6, 1); else if (fx === 'love') d.position.set(Math.sin(i * 2.4) * 1.6, -1 + u * 4, Math.cos(i * 2.4)); else d.position.set(Math.sin(i * 5) * 1.3, 3 - u * 3.6, Math.cos(i * 7) * .9 + .3); } }); };
  const got = new Set<string>(); s.start(); return { show: k => { got.add(k); goal = got.size; fx = k; ft = 2.6; }, end: () => s.end() };
}
