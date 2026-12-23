import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { save } from '../core/store';

/** Can this device draw 3D at all? Very old phones fall back to flat pictures. */
let ok: boolean | null = null;
export const has3D = () => {
  if (ok !== null) return ok;
  if (/[?&]flat/.test(location.search)) return (ok = false);
  try { const c = document.createElement('canvas'); const g = c.getContext('webgl2'); ok = !!g; g?.getExtension('WEBGL_lose_context')?.loseContext(); } catch { ok = false; }
  return ok;
};
const weak = () => ((navigator as any).deviceMemory || 4) <= 2 || (navigator.hardwareConcurrency || 4) <= 4;

/** A small stage that draws only while it is visible, and lowers its own detail if the phone struggles. */
export class Stage {
  r: THREE.WebGLRenderer; scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(38, 1, .1, 120);
  w = 1; h = 1; t = 0; private raf = 0; private last = 0; private ro: ResizeObserver; private slow = 0; private seen = 0; private dpr: number;
  tick: (t: number, dt: number) => void = () => {}; fit: () => void = () => {};
  constructor(public el: HTMLCanvasElement, shadows = false) {
    this.r = new THREE.WebGLRenderer({ canvas: el, alpha: true, antialias: !weak(), powerPreference: 'default' });
    this.dpr = Math.min(devicePixelRatio || 1, weak() ? 1.25 : 2); this.r.setPixelRatio(this.dpr);
    this.r.toneMapping = THREE.NeutralToneMapping; this.r.toneMappingExposure = .92;
    const p = new THREE.PMREMGenerator(this.r); this.scene.environment = p.fromScene(new RoomEnvironment(), .04).texture; this.scene.environmentIntensity = .5; p.dispose();
    const sun = new THREE.DirectionalLight('#fff4e0', 2.1); sun.position.set(4, 9, 7); this.scene.add(sun, new THREE.HemisphereLight('#ffffff', '#ffd9b0', .75));
    if (shadows && !weak()) { this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFShadowMap; sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 30 }); sun.shadow.bias = -.0008; sun.shadow.normalBias = .03; sun.shadow.radius = 5; }
    this.ro = new ResizeObserver(() => this.size()); this.ro.observe(el.parentElement!); this.size();
    el.addEventListener('webglcontextlost', e => { e.preventDefault(); this.stop(); }); el.addEventListener('webglcontextrestored', () => this.start());
  }
  size() { const b = this.el.parentElement!.getBoundingClientRect(); if (!b.width || !b.height) return; this.w = b.width; this.h = b.height; this.r.setSize(this.w, this.h, false); this.cam.aspect = this.w / this.h; this.fit(); this.cam.updateProjectionMatrix(); }
  start() { if (this.raf) return; this.last = performance.now(); const go = (n: number) => { this.raf = requestAnimationFrame(go); if (document.hidden) { this.last = n; return; } const real = (n - this.last) / 1000, dt = Math.min(.05, real); this.last = n; this.t += dt; this.tick(this.t, dt); this.r.render(this.scene, this.cam);
    if (++this.seen > 30 && real < .5) { this.slow += real > .036 ? 1 : -.5; if (this.slow < 0) this.slow = 0; if (this.slow > 40 && this.dpr > .8) { this.slow = 0; this.dpr = Math.max(.75, this.dpr * .75); this.r.shadowMap.enabled = false; this.r.setPixelRatio(this.dpr); this.size(); } } }; this.raf = requestAnimationFrame(go); }
  stop() { cancelAnimationFrame(this.raf); this.raf = 0; }
  end() { this.stop(); this.ro.disconnect(); this.scene.traverse((o: any) => { o.geometry?.dispose?.(); }); this.r.dispose(); this.r.forceContextLoss(); }
  ray(x: number, y: number, objs: THREE.Object3D[]) { const b = this.el.getBoundingClientRect(), r = new THREE.Raycaster(); r.setFromCamera(new THREE.Vector2((x - b.left) / b.width * 2 - 1, -(y - b.top) / b.height * 2 + 1), this.cam); return r.intersectObjects(objs, true)[0]; }
}
export const calm = () => save.calm || matchMedia('(prefers-reduced-motion: reduce)').matches;
