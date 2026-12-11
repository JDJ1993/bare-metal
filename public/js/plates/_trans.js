/* Shared geometry for the transmission plates (7-x). Everything is in inches and runs along +x
   (front of the transmission, the engine side, toward -x; tailshaft toward +x). Shapes are proportional, not measured. */
import * as THREE from 'three';
import { V, lathe, mesh, hexGeo, coil } from '../core.js';

const TAU = Math.PI * 2;
/* lathe a [r, x] profile around the x axis */
export const revX = (pts, m, seg = 48) => { const o = mesh(lathe(pts, seg), m); o.rotation.z = -Math.PI / 2; return o; };
/* closed ring (tube) from x0 to x1 */
export const ringX = (ri, ro, x0, x1, m, seg = 48) => revX([[ri, x0], [ro, x0], [ro, x1], [ri, x1], [ri, x0]], m, seg);
export const cylX = (r, x0, x1, m, seg = 32) => revX([[0, x0], [r, x0], [r, x1], [0, x1]], m, seg);
/* place a mesh/group on a parallel axis */
export const at = (o, x = 0, y = 0, z = 0) => { o.position.x += x; o.position.y += y; o.position.z += z; return o; };

/* toothed outline (external teeth when tipOut, internal when not) */
function toothPath(path, rRoot, rTip, n, phase = 0) {
  for (let i = 0; i <= n; i++) {
    const a = phase + i / n * TAU, d = TAU / n, pts = [[rRoot, a], [rTip, a + d * .2], [rTip, a + d * .45], [rRoot, a + d * .65]];
    for (let k = 0; k < (i === n ? 1 : 4); k++) { const [r, b] = pts[k], x = Math.cos(b) * r, y = Math.sin(b) * r; if (i === 0 && k === 0) path.moveTo(x, y); else path.lineTo(x, y); }
  }
}
/* geometry extruded along z, then laid along x; helix twists the teeth (radians over the face width) */
function layX(g, width, helix) {
  g.translate(0, 0, -width / 2);
  if (helix) { const p = g.attributes.position, v = V(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const a = helix * v.z / width, c = Math.cos(a), s = Math.sin(a); p.setXYZ(i, v.x * c - v.y * s, v.x * s + v.y * c, v.z); } }
  g.rotateY(Math.PI / 2); g.computeVertexNormals(); return g;
}
/* external spur/helical gear centered on x, face width w */
export function gearGeo(rTip, teeth, w, { bore = 0, helix = 0, depth = .09 } = {}) {
  const s = new THREE.Shape(); toothPath(s, rTip * (1 - depth), rTip, teeth);
  if (bore) { const h = new THREE.Path(); h.absarc(0, 0, bore, 0, TAU, true); s.holes.push(h); }
  return layX(new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false, curveSegments: 6 }), w, helix);
}
export const gear = (rTip, teeth, x, w, m, o = {}) => at(mesh(gearGeo(rTip, teeth, w, o), m), x);
/* internal (ring) gear: plain outside, teeth inside */
export function ringGear(rOut, rTip, teeth, x, w, m) {
  const s = new THREE.Shape(); s.absarc(0, 0, rOut, 0, TAU, false);
  const h = new THREE.Path(); toothPath(h, rTip * 1.08, rTip, teeth); s.holes.push(h);
  return at(mesh(layX(new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false, curveSegments: 24 }), w, 0), m), x);
}
/* planetary carrier: two side plates, pinion pins, n pinions at radius rp */
export function carrier(x, w, rp, rPin, n, m, mPin, { plate = .22, hub = 0 } = {}) {
  const g = new THREE.Group(), ro = rp + rPin * 1.25;
  g.add(ringX(hub || rp - rPin * 1.6, ro, x - w / 2 - plate, x - w / 2, m), ringX(rp - rPin * 1.4, ro, x + w / 2, x + w / 2 + plate, m));
  for (let i = 0; i < n; i++) { const a = i / n * TAU + .3, y = Math.cos(a) * rp, z = Math.sin(a) * rp;
    g.add(at(mesh(gearGeo(rPin, 16, w * .92), mPin), x, y, z), at(cylX(rPin * .28, x - w / 2 - plate - .05, x + w / 2 + plate + .05, m, 12), 0, y, z)); }
  return g;
}
/* stack of clutch plates: friction (lined) and steel alternating; returns {fr, st} groups */
export function clutchPack(x0, n, ri, ro, m, { t = .09, gap = .03, tabs = 6 } = {}) {
  const fr = new THREE.Group(), st = new THREE.Group(); let x = x0;
  for (let i = 0; i < n; i++) {
    st.add(ringX(ri + .25, ro, x, x + t * .8, m.steel, 40));
    for (let k = 0; k < tabs; k++) { const a = k / tabs * TAU; st.add(mesh(new THREE.BoxGeometry(t * .8, .22, .32), m.steel, x + t * .4, Math.cos(a) * (ro + .08), Math.sin(a) * (ro + .08))).rotation.x = -a; }
    x += t * .8 + gap;
    fr.add(ringX(ri, ro - .2, x, x + t, m.lining, 40)); x += t + gap;
  }
  st.add(ringX(ri + .25, ro, x, x + t * 2, m.steel, 40)); // pressure / backing plate
  return { fr, st, x1: x + t * 2 };
}
/* clutch drum: open cup (open toward +x when dir=1), with hub bore */
export function drum(x0, len, rIn, rOut, rHub, m, dir = 1) {
  const x1 = x0 + len * dir, b = x0 + .35 * dir;
  return revX(dir > 0 ? [[rHub, x0 - .8], [rHub + .4, x0 - .8], [rHub + .4, x0], [rOut, x0], [rOut, x1], [rIn, x1], [rIn, b], [rHub, b], [rHub, x0 - .8]]
    : [[rHub, x0 + .8], [rHub, b], [rIn, b], [rIn, x1], [rOut, x1], [rOut, x0], [rHub + .4, x0], [rHub + .4, x0 + .8], [rHub, x0 + .8]], m, 56);
}
/* return-spring circle inside a drum */
export function springRing(x, r, n, m, len = .9) { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const a = i / n * TAU; g.add(coil(V(x, Math.cos(a) * r, Math.sin(a) * r), V(x + len, Math.cos(a) * r, Math.sin(a) * r), .16, 5, .035, m)); } return g; }
/* brake band wrapped around x axis, gap and apply lugs at gapAt: -PI/2 bottom, PI toward +z, 0 toward -z */
export function band(x, w, r, m, { t = .14, gapAt = -Math.PI / 2, gap = .5 } = {}) {
  const s = new THREE.Shape(), a0 = gapAt + gap / 2, a1 = gapAt + TAU - gap / 2;
  s.absarc(0, 0, r + t, a0, a1, false); s.absarc(0, 0, r, a1, a0, true);
  const g = new THREE.Group(); g.add(at(mesh(layX(new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false, curveSegments: 48 }), w, 0), m), x));
  for (const a of [a0, a1]) { const l = mesh(new THREE.BoxGeometry(w * .7, .55, .3), m, x, Math.sin(a) * (r + .35), -Math.cos(a) * (r + .35)); l.rotation.x = a - Math.PI / 2; g.add(l); }
  return g;
}
/* torque converter (front face toward -x) */
export function converter(x, R, m) {
  const g = new THREE.Group(), w = R * .62;
  g.add(revX([[.9, x - w * .5 - .6], [1.3, x - w * .5 - .6], [1.4, x - w * .5], [R * .55, x - w * .52], [R * .9, x - w * .45], [R, x - w * .25], [R, x + w * .05], [R * .92, x + w * .32], [R * .7, x + w * .5], [R * .4, x + w * .52], [1.6, x + w * .5], [1.4, x + w * .5 + 1.4], [1.15, x + w * .5 + 1.4], [1.15, x + w * .5]], m.steel, 64));
  for (let i = 0; i < 3; i++) { const a = i / 3 * TAU; g.add(at(cylX(.4, x - w * .5 - .5, x - w * .5 + .1, m.steel, 12), 0, Math.cos(a) * R * .72, Math.sin(a) * R * .72)); }
  g.add(ringX(1.15, 1.32, x + w * .5 + 1.2, x + w * .5 + 1.4, m.dark, 32)); // pump drive hub lugs (suggested)
  return g;
}
/* cast pan below the case with a flange; pop: a raised square boss */
export function pan(x0, x1, z0, z1, y, depth, m, pop = 0) {
  const g = new THREE.Group(), w = x1 - x0, d = z1 - z0;
  g.add(mesh(new THREE.BoxGeometry(w + .8, .12, d + .8), m, (x0 + x1) / 2, y, (z0 + z1) / 2));
  g.add(mesh(new THREE.BoxGeometry(w, depth, d), m, (x0 + x1) / 2, y - depth / 2, (z0 + z1) / 2));
  if (pop) g.add(mesh(new THREE.BoxGeometry(w * .45, pop, d * .5), m, x0 + w * .3, y - depth - pop / 2, (z0 + z1) / 2));
  for (let i = 0; i < 4; i++) for (const zz of [z0 - .2, z1 + .2]) g.add(mesh(hexGeo(.35, .2), m, x0 + w * (i + .5) / 4, y - .15, zz));
  return g;
}
/* valve body: stacked castings with a separator plate, spool bores suggested */
export function valveBody(x0, x1, z0, z1, y, m) {
  const g = new THREE.Group(), w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  g.add(mesh(new THREE.BoxGeometry(w, .7, d), m.iron, cx, y - .35, cz), mesh(new THREE.BoxGeometry(w * .9, .55, d * .8), m.iron, cx, y - .98, cz));
  for (let i = 0; i < 5; i++) g.add(at(cylX(.17, x0 + .3, x1 - .3, m.steel, 12), 0, y - .98, z0 + d * (i + .8) / 6.2));
  return g;
}
/* oil filter / strainer screen */
export const strainer = (x0, x1, z0, z1, y, m) => mesh(new THREE.BoxGeometry(x1 - x0, .35, z1 - z0), m, (x0 + x1) / 2, y, (z0 + z1) / 2);
/* bolt circle of hex heads facing -x or +x */
export function boltCircle(x, r, n, m, size = .5) { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const a = i / n * TAU + .2, h = mesh(hexGeo(size, .25), m, x, Math.cos(a) * r, Math.sin(a) * r); h.rotation.z = Math.PI / 2; g.add(h); } return g; }
