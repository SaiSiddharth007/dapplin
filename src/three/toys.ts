import * as THREE from 'three';

import { DYE } from './dye';
export { DYE };
export const DARK = '#2b1840', IVORY = '#fff6e4';
const mats = new Map<string, THREE.MeshStandardMaterial>();
export const lac = (c: string, fresh = false) => {
  if (!fresh && mats.has(c)) return mats.get(c)!;
  const m = new THREE.MeshStandardMaterial({ color: c, roughness: 0.62, metalness: 0 });
  if (!fresh) mats.set(c, m);
  return m;
};
type M = THREE.Material | string;
const mat = (m: M) => (typeof m === 'string' ? lac(m) : m);
export const mesh = (g: THREE.BufferGeometry, m: M, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, mat(m)); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
/** A piece turned on a lathe: [radius, height] points, smoothed. */
export const turn = (pts: [number, number][], m: M, smooth = true) => {
  const v = pts.map(p => new THREE.Vector2(Math.max(0.0001, p[0]), p[1]));
  return mesh(new THREE.LatheGeometry(smooth ? new THREE.SplineCurve(v).getPoints(pts.length * 5) : v, 28), m);
};
