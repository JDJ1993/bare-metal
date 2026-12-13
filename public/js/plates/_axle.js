/* Shared geometry for the rear axle plates (4-1 GM 10/12-bolt, 4-2 Ford 9-inch, 4-3 Chrysler 8-3/4).
   Not a plate itself (no registry line). Geometry in inches.
   Axes: +x toward the passenger (right) side, +y up, +z toward the front of the car. Axle centerline is the x axis.
   Every size here is proportional unless a plate's facts say otherwise: these are generic drawings, not factory prints. */
import * as THREE from 'three';
import { V, lathe, tubeMesh, hexGeo, mesh } from '../core.js';

/* lathe about x / about z (profile is [[r, along], ...]) */
export const LX = (pts, m, seg = 48) => { const o = mesh(lathe(pts, seg), m); o.rotation.z = -Math.PI / 2; return o; };
export const LZ = (pts, m, seg = 48) => { const o = mesh(lathe(pts, seg), m); o.rotation.x = Math.PI / 2; return o; };
/* closed ring profile helper: inner r0, outer r1 from a to b */
export const ring = (r0, r1, a, b) => [[r0, a], [r1, a], [r1, b], [r0, b], [r0, a]];

/* tapered roller bearing about an axis ('x' or 'z'), centered at `at` along that axis.
   Returns {cone, cup}: cone = inner race with rollers, cup = outer race. dir flips the taper. */
export function taper(axis, rIn, rOut, w, at, m, dir = 1, n = 14) {
  const L = axis === 'x' ? LX : LZ, a = at - w / 2, b = at + w / 2;
  const rm = (rIn + rOut) / 2, t = (rOut - rIn);
  const cone = new THREE.Group(), cup = new THREE.Group();
  const s = dir > 0 ? [a, b] : [b, a];
  cone.add(L([[rIn, s[0]], [rm - t * .12, s[0]], [rm - t * .2, s[1]], [rIn, s[1]], [rIn, s[0]]], m.steel, 40));
  cup.add(L([[rm + t * .12, s[0]], [rOut, s[0]], [rOut, s[1]], [rm + t * .02, s[1]], [rm + t * .12, s[0]]], m.steel, 40));
  // rollers between the races, tilted with the taper
  const rr = t * .16, len = w * .78, g = new THREE.CylinderGeometry(rr * .85, rr * 1.05, len, 10);
  for (let i = 0; i < n; i++) {
    const ang = i / n * Math.PI * 2, rad = rm - t * .05;
    const o = mesh(g, m.chrome);
    if (axis === 'x') { o.rotation.z = -Math.PI / 2 * dir; o.position.set(at, Math.cos(ang) * rad, Math.sin(ang) * rad); }
    else { o.rotation.x = Math.PI / 2 * dir; o.position.set(Math.cos(ang) * rad, Math.sin(ang) * rad, at); }
    cone.add(o);
  }
  return { cone, cup };
}

/* ring gear about x. Back face at xb, teeth face toward +x. R = outer radius. Bolt circle at rb. */
export function ringGear(R, xb, m, { teeth = 41, rb = R * .62, bolts = 10 } = {}) {
  const g = new THREE.Group(), ri = R * .52, xf = xb + R * .2;
  g.add(LX([[ri, xb], [R * .98, xb], [R, xb + .25], [R, xf - .15], [R - .1, xf], [R * .78, xf + .05], [R * .68, xf - .25], [ri, xf - .25], [ri, xb]], m.steel, 96));
  // teeth: radial lands on the conical face, swept a little for the spiral look
  const tw = (2 * Math.PI * R * .85) / teeth * .5, tl = R * .26, geo = new THREE.BoxGeometry(.32, tl, tw);
  for (let i = 0; i < teeth; i++) {
    const a = i / teeth * Math.PI * 2, r = R * .84;
    const o = mesh(geo, m.steel, xf - .1, Math.cos(a) * r, Math.sin(a) * r); o.rotation.x = a + .28; g.add(o);
  }
  return g;
}
/* ring gear bolts: heads on the back (-x) side of the flange. Returns a group with one child per bolt. */
export function ringBolts(rb, xb, n, m, af = .6) {
  const g = new THREE.Group();
  for (let i = 0; i < n; i++) { const a = (i + .5) / n * Math.PI * 2; const h = mesh(hexGeo(af, .32), m.steel); h.rotation.z = Math.PI / 2; h.position.set(xb - .16, Math.cos(a) * rb, Math.sin(a) * rb); g.add(h); }
  return g;
}

/* drive pinion about z at height y. Head (gear) spans z0..z1 toward the ring gear; stem runs forward to zs. */
export function pinion(y, z0, z1, zs, m, { rh = 1.3, rs = .62, tail = 0, teeth = 11 } = {}) {
  const g = new THREE.Group();
  const prof = [[0, z0 - tail], ...(tail ? [[rs * .7, z0 - tail], [rs * .7, z0 - .05]] : []), [rh * .62, z0], [rh, z1 - .2], [rh * .9, z1], [rs * 1.25, z1 + .1], [rs * 1.25, z1 + 1.2], [rs, z1 + 1.5], [rs, zs - 1.2], [rs * .85, zs - 1.1], [rs * .85, zs], [0, zs]];
  g.add(LZ(prof, m.steel, 48));
  const geo = new THREE.BoxGeometry(.28, .32, (z1 - z0) * .95);
  for (let i = 0; i < teeth; i++) {
    const a = i / teeth * Math.PI * 2, r = rh * .86;
    const o = mesh(geo, m.steel, Math.cos(a) * r, Math.sin(a) * r, (z0 + z1) / 2); o.rotation.z = a; o.rotateX(.3); g.add(o);
  }
  // splines on the stem end
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; g.add(mesh(new THREE.BoxGeometry(.08, .08, 1.6), m.steel, Math.cos(a) * rs * .86, Math.sin(a) * rs * .86, zs - 1.2)); }
  g.position.y = y; return g;
}

/* pinion yoke (U-joint ears) about z, hub from z0 forward */
export function yoke(y, z0, m) {
  const g = new THREE.Group();
  g.add(LZ([[.55, z0], [1.05, z0], [1.05, z0 + .4], [.95, z0 + 1.9], [1.25, z0 + 2.1], [1.25, z0 + 2.5], [.55, z0 + 2.5], [.55, z0]], m.steel, 40));
  for (const s of [-1, 1]) {
    const ear = mesh(new THREE.BoxGeometry(.5, 1.3, 2.0), m.steel, s * 1.25, 0, z0 + 3.3); g.add(ear);
    const eye = mesh(new THREE.CylinderGeometry(.55, .55, .5, 20), m.steel, s * 1.25, 0, z0 + 4.0); eye.rotation.z = Math.PI / 2; g.add(eye);
  }
  g.position.y = y; return g;
}
export function pinionNut(y, z, m) {
  const g = new THREE.Group(); const n = mesh(hexGeo(1.1, .45), m.steel); n.rotation.x = Math.PI / 2; n.position.set(0, y, z + .3); g.add(n);
  g.add(LZ(ring(.5, .95, z - .1, z + .05), m.steel).translateY(0)); g.children[1].position.y = y; return g;
}
/* lip seal about z (pinion) or x (axle) */
export const sealZ = (y, z, r0, r1, m) => { const o = LZ([[r0, z - .25], [r1, z - .25], [r1, z + .25], [r1 - .12, z + .25], [r1 - .12, z - .1], [r0 + .1, z + .15], [r0, z + .05], [r0, z - .25]], m.rubber, 40); o.position.y = y; return o; };
export const sealX = (x, r0, r1, m) => LX([[r0, x - .25], [r1, x - .25], [r1, x + .25], [r1 - .12, x + .25], [r1 - .12, x - .1], [r0 + .1, x + .15], [r0, x + .05], [r0, x - .25]], m.rubber, 40);

/* differential case about x with the ring gear flange at xf (left side). Bearing journals at +-xj. */
export function diffCase(xf, xj, rf, m, { body = 2.1, two = false } = {}) {
  const g = new THREE.Group();
  g.add(LX([[0, -xj - .9], [.82, -xj - .9], [.82, -xj + .7], [1.15, -xj + .9], [1.15, xf - .55], [rf, xf - .45], [rf, xf], [body, xf + .05], [body * 1.08, 0], [body, xj - 1.6], [1.15, xj - .9], [.82, xj - .7], [.82, xj + .9], [0, xj + .9]], m.iron, 64));
  // cast windows suggested by dark patches on the body
  for (const s of [-1, 1]) { const w = mesh(new THREE.BoxGeometry(2.0, 1.2, .2), m.dark, .3, 0, s * body * 1.05); g.add(w); }
  if (two) for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const h = mesh(hexGeo(.45, .25), m.steel); h.rotation.z = Math.PI / 2; h.position.set(xj - 1.75, Math.cos(a) * body * .85, Math.sin(a) * body * .85); g.add(h); }
  return g;
}

/* axle shaft, driver side: inner splined end at xi (toward center), flange at xo (negative x). */
export function axleShaft(xi, xo, m, { r = .72, flangeR = 3.1, studs = 5, bc = 2.25, button = false } = {}) {
  const g = new THREE.Group();
  g.add(LX([[0, xo - .3], [flangeR, xo - .3], [flangeR, xo + .15], [1.3, xo + .35], [1.05, xo + .9], [r * 1.25, xo + 1.6], [r * 1.25, xo + 3.0], [r, xo + 3.6], [r, xi + 2.2], [r * .9, xi + 2], [r * .9, xi], [0, xi]], m.steel, 40));
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; g.add(mesh(new THREE.BoxGeometry(1.8, .07, .07), m.steel, xi + .95, Math.cos(a) * r * .9, Math.sin(a) * r * .9)); }
  if (button) g.add(LX(ring(.25, .55, xi + .25, xi + .45), m.dark, 24)); // C-clip groove
  for (let i = 0; i < studs; i++) { const a = i / studs * Math.PI * 2; const s = mesh(new THREE.CylinderGeometry(.22, .22, 1.4, 12), m.steel, xo - 1.0, Math.cos(a) * bc, Math.sin(a) * bc); s.rotation.z = Math.PI / 2; g.add(s); }
  return g;
}

/* bearing cap over a side bearing at x: half ring on the rear (-z) side, two bolts along z */
export function bearingCap(x, R, m) {
  const g = new THREE.Group(), ro = R + .6, sh = new THREE.Shape();
  // shape coords (u, v) map to (-z, y) after the rotation below; u > 0 is the rear half
  sh.moveTo(0, ro + .5); sh.lineTo(.7, ro + .5); sh.lineTo(.7, ro); sh.absarc(0, 0, ro, Math.PI / 2, -Math.PI / 2, true); sh.lineTo(.7, -ro); sh.lineTo(.7, -ro - .5); sh.lineTo(0, -ro - .5); sh.lineTo(0, -R);
  sh.absarc(0, 0, R, -Math.PI / 2, Math.PI / 2, false); sh.lineTo(0, ro + .5);
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 1.1, bevelEnabled: false, curveSegments: 24 });
  const o = mesh(geo, m.iron); o.rotation.y = Math.PI / 2; o.position.x = x - .55; g.add(o);
  for (const s of [-1, 1]) { const b = mesh(hexGeo(.6, .4), m.steel); b.rotation.x = Math.PI / 2; b.position.set(x, s * (ro + .25), -1.0); g.add(b); }
  return g;
}

/* simple bevel gear about an axis (side gears and spider gears) */
export function bevel(axis, at, r0, r1, len, m, dir = 1, teeth = 16) {
  const L = axis === 'x' ? LX : LZ, g = new THREE.Group();
  const a = at, b = at + dir * len;
  g.add(L(dir > 0 ? [[.35, a], [r1, a], [r0, b], [.35, b], [.35, a]] : [[.35, b], [r0, b], [r1, a], [.35, a], [.35, b]], m.steel, 32));
  for (let i = 0; i < teeth; i++) {
    const ang = i / teeth * Math.PI * 2, r = (r0 + r1) / 2 + .05;
    const o = mesh(new THREE.BoxGeometry(.16, .16, len * .9), m.steel);
    if (axis === 'x') { o.rotation.y = Math.PI / 2; o.position.set((a + b) / 2, Math.cos(ang) * r, Math.sin(ang) * r); }
    else o.position.set(Math.cos(ang) * r, Math.sin(ang) * r, (a + b) / 2);
    g.add(o);
  }
  return g;
}
export const washerX = (x, r0, r1, m) => LX(ring(r0, r1, x - .05, x + .05), m, 32);
export const washerZ = (z, r0, r1, m) => LZ(ring(r0, r1, z - .05, z + .05), m, 32);

/* bolt circle of hex heads on a face normal to z */
export function boltsZ(n, r, z, y, m, af = .6, h = .35, phase = .5) {
  const g = new THREE.Group();
  for (let i = 0; i < n; i++) { const a = (i + phase) / n * Math.PI * 2; const b = mesh(hexGeo(af, h), m.steel); b.rotation.x = Math.PI / 2; b.position.set(Math.cos(a) * r, y + Math.sin(a) * r, z); g.add(b); }
  return g;
}

/* ghosted housing pieces */
export function axleTubes(xl, xr, r, m, xin = 4.6) {
  const g = new THREE.Group();
  g.add(LX(ring(r - .18, r, xl, -xin), m, 32));
  g.add(LX(ring(r - .18, r, xin, xr), m, 32));
  return g;
}
export { tubeMesh, V };
