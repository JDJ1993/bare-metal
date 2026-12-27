/* Bare Metal Manual: the truck's body, shaped after a real 1951 Advance Design 3100 step-side. Wheelbase, length, width, height
   and tread are published figures (docs/specs/body-dimensions.md); everything in between is shaped by eye from photos.
   Never add manufacturer logos, badges, script or plate text here. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { V, mesh, surface, sweep, rrect, tubeMesh } from './core.js';
import { makeShell, shellGeometry, wheelwells, greenhouse } from './sheetmetal.js';
import { truck } from './likeness-kit.js';

const lerp = (a, b, t) => a + (b - a) * t;

/* Advance Design, 1950-55 first series: five-bar grille and split windshield through 1953, crossbar grille and one-piece windshield from 1954 */
const adFace = (c, z, y, o = 0) => V(2.225 - .26 * z * z + o, y, z);
function adGrille(c, late) {
  const { M, add } = c, bar = (pts, t, h, mat = M.chrome) => add(mesh(sweep(rrect(t, h, Math.min(t, h) * .45, 5), new THREE.CatmullRomCurve3(pts, false, 'catmullrom', .3).getSpacedPoints(40), V(0, 1, 0)), mat));
  const flat = (y0, y1, w0, w1, off, mat) => add(mesh(surface((u, v) => { const w = lerp(w0, w1, v); return adFace(c, lerp(-w, w, u), lerp(y0, y1, v), off); }, 32, 2), mat));
  const row = (z0, z1, y, off, n = 14) => Array.from({ length: n + 1 }, (_, i) => adFace(c, lerp(z0, z1, i / n), y, off));
  add(mesh(surface((u, v) => { const z = lerp(-.66, .66, u), p = adFace(c, z, .885, -.03); return V(p.x - .22 * v, p.y + .055 * Math.sin(v * Math.PI / 2), z); }, 32, 10), M.paint)); // sheet metal above the grille
  if (!late) {
    flat(.42, .868, .655, .655, -.03, M.wheelhouse);
    for (const y of [.858, .768, .678, .588, .498]) {
      bar(row(-.40, .40, y, .02), .034, .046); for (const s of [1, -1]) bar(row(s * .385, s * .66, y, -.004), .030, .042);
    }
    for (const s of [1, -1]) { const p = adFace(c, s * .535, 0.813, -.012), b = mesh(new RoundedBoxGeometry(.02, .040, .15, 3, .008), M.lens); b.position.copy(p); b.rotation.y = s * .27; add(b); }
    return;
  }
  flat(.44, .89, .655, .655, -.034, M.paint); flat(.685, .86, .585, .45, -.030, M.wheelhouse); flat(.475, .63, .62, .62, -.030, M.wheelhouse);
  const top = [[-.63, .675], [-.555, .755], [-.49, .835], [-.40, .872], [-.2, .885], [0, .89], [.2, .885], [.40, .872], [.49, .835], [.555, .755], [.63, .675]];
  bar(top.map(([z, y]) => adFace(c, z, y, .012)), .060, .062);
  bar(Array.from({ length: 21 }, (_, i) => { const z = lerp(-.69, .69, i / 20); return adFace(c, z, .655 - .022 * Math.exp(-((z / .13) ** 2)), .018 + .02 * Math.exp(-((z / .2) ** 2))); }), .062, .070);
  bar(row(-.64, .64, .480, .0), .040, .042);
  for (const s of [1, -1]) {
    const post = mesh(new RoundedBoxGeometry(.05, .20, .045, 4, .018), M.chrome); post.position.copy(adFace(c, s * .655, .56, .004)); post.rotation.y = s * .33; add(post);
    const g = new THREE.Group(); g.position.copy(adFace(c, s * .555, .55, -.004)); g.rotation.y = s * .28;
    g.add(mesh(new RoundedBoxGeometry(.03, .105, .15, 4, .012), M.chrome), mesh(new RoundedBoxGeometry(.03, .080, .125, 4, .010), M.lens, .006)); add(g);
  }
}
const advance = o => {
  const y = o.year, late = y >= 1954, gray = y === 1952; // 1952: painted bumpers and hubcaps
  return truck({ size: [116, 191.3, 74.5, 75.6, 56.75, 61], fo: 33, gap: [.12, .10], lugs: 6, box: 'step', boxW: .635, rail: 1.13, floor: .755, interW: .38, WR: .36, rimR: .205, tireW: .085, wheel: 'dome', capMat: gray && 'grayPaint', bumpMat: gray && 'grayPaint', rocker: .40, rearBump: 0, torqueTube: y <= 1954, railTop: late ? 'flat' : 'angled', doorX: .665, seatY: .86, bat: V(.40, .52, .30), mc: V(.42, .46, -.33),
    sh: [[2.2, .895], [1.9, 1.0], [1.47, 1.05], [1.0, 1.10], [.70, 1.17], [-.5, 1.20]], shIn: .01, shR: .10,
    edge: [[2.2, .912], [2.14, .985], [1.9, 1.09], [1.47, 1.17], [1.0, 1.22], [.70, 1.285], [-.5, 1.285]], edgeZ: [[2.2, .84], [1.47, .88], [.9, .93], [.7, .95], [-.5, .95]],
    top: [[2.2, .925], [2.17, 1.01], [2.12, 1.08], [1.95, 1.18], [1.7, 1.25], [1.47, 1.29], [1.0, 1.34], [.7, 1.355], [-.5, 1.30]], hoodZ: [[2.2, .50], [1.47, .54], [.7, .60]], hoodStep: .84, hoodSeam: 0, seamZ: .92, hoodR: .24,
    rows: [[.40, .03], [.58, .012, .07], [[[2.2, .88], [1.0, .92], [-.5, .92]], 0, .09]], nose: { c: .115, p: 2.1, hi: [.93, -.35], lo: [.6, .1] }, blend: .30,
    pontoon: { w: [[2.2, .445], [1.9, .50], [1.47, .555], [1.15, .625], [.90, .725], [.70, .785], [.45, .81], [-.46, .81]], botK: [[2.2, .86], [1.95, .82], [1.47, .70], [1.0, .55], [.8, .40], [-.5, .40]], base: [[2.12, .42], [1.90, .40], [1.05, .28], [.63, .27]], inner: .62, R: .425,
      top: [[2.12, .97], [1.95, 1.0], [1.7, 1.02], [1.47, 1.015], [1.2, .985], [.98, .93], [.63, .86]], lamp: [2.165, .865, .785, .088],
      round: { xa: 2.125, xb: .635, z0: .43, z1: .942, nose: [.20, .30, 2.5, .70], tail: [.42, .36, 2.1, .30], drop: .20, n: 2.2 }, board: [.72, -1.0, .335, .62, .90], radY: .79, radW: .26 },
    roof: { A: .70, B: .50, C: -.35, D: -.46, cA: .86, dB: .165, dC: .125, w: .765, lean: .20, pow: 2.6, vent: y === 1950 ? 0 : 1, split: !late, P: -.20, yb: 1.285, bl: { t: .60, a: .26, b: .76, t2: .58 }, ws: { t: .93, a: .07, b: .94 } },
    front: [],
    extra: [c => adGrille(c, late), c => adTrim(c, y, late, gray)],
    fend: { R: .425, lamp: 0, round: { xa: -.92, xb: -2.22, z0: .60, z1: .942, nose: [.40, .42, 2.1, .32], tail: [.30, .42, 2.2, .46], drop: .17, n: 2.2, inner: .70, top: [[-.92, .97], [-1.3, 1.0], [-1.6, 1.0], [-1.9, .97], [-2.22, .90]], base: [[-.92, .30], [-1.1, .29], [-1.9, .40], [-2.22, .42]] } } });
};
/* bumpers, rear lamps and the driver-side cowl vent */
function adTrim(c, y, late, gray) {
  const { M, add } = c, mat = gray ? M.grayPaint : M.chrome;
  const face = h => [[-.022, -h / 2], [-.008, -h / 2 - .003], [.010, -h * .36], [.020, -h * .12], [.020, h * .12], [.010, h * .36], [-.008, h / 2 + .003], [-.022, h / 2]]; // rolled blade, fuller in the middle
  const bumper = (p, yy, h) => { const q = p.map(([x, z]) => V(x, yy, z)), all = q.slice().reverse().map(v => V(v.x, v.y, -v.z)).concat(q.filter(v => v.z > 1e-4)), d = Math.sign(p[0][0]); add(mesh(sweep((d > 0 ? face(h) : face(h).reverse()).map(([a, b]) => [a * d, b]), new THREE.CatmullRomCurve3(all, false, 'catmullrom', .4).getSpacedPoints(90), V(0, 1, 0)), mat)); };
  bumper([[2.292, 0], [2.285, .25], [2.262, .5], [2.215, .74], [2.15, .90], [2.09, .945]], .435, .14);
  for (const z of [.30, .62]) for (const s of [1, -1]) { const b = mesh(new THREE.SphereGeometry(.013, 14, 8), mat); b.position.set(2.312 - .068 * (z / .62) ** 2.2, .435, s * z); add(b); }
  const xt = -2.51; // back of the tailgate
  if (!gray) { bumper([[xt - .152, 0], [xt - .148, .5], [xt - .12, .74], [xt - .05, .90]], .47, .115); for (const s of [1, -1]) add(mesh(new RoundedBoxGeometry(.30, .05, .012, 2, .004), M.chassis, xt, .50, s * .43)); }
  for (const s of [1, -1]) {
    const z = .725, yy = .79, xl = -2.41; add(tubeMesh([V(-2.36, yy - .03, s * .62), V(xl + .02, yy, s * z)], .010, M.blackPaint));
    if (late) { const k = mesh(new THREE.CylinderGeometry(.052, .045, .06, 32), M.blackPaint, xl, yy, s * z); k.rotation.z = Math.PI / 2; add(k); const e = mesh(new THREE.CylinderGeometry(.043, .043, .012, 32), M.redLens, xl - .034, yy, s * z); e.rotation.z = Math.PI / 2; add(e); }
    else if (s < 0) { add(mesh(new RoundedBoxGeometry(.055, .075, .115, 4, .014), M.blackPaint, xl, yy, s * z)); add(mesh(new RoundedBoxGeometry(.014, .052, .088, 4, .006), M.redLens, xl - .029, yy, s * z)); }
  }
  { const x = -.36, yy = 1.06, k = mesh(new THREE.CylinderGeometry(.038, .040, .022, 28), M.chrome, x, yy, c.sh.sideZ(x, yy) + .008); k.rotation.x = Math.PI / 2; add(k); } // filler for the tank behind the seat
  if (y === 1950) { const x = .80, q = c.sh.sideZ(x, 1.02), b = mesh(new RoundedBoxGeometry(.10, .16, .016, 3, .007), M.paint, x, 1.02, -(q + .004)); b.rotation.y = -.42; add(b); }
}

export function buildLikeness(M, spec, add, { interior }) {
  const A = advance(spec), sh = makeShell(A.S), bed = A.B ? makeShell(A.B) : null;
  A.prep?.(M);
  add(mesh(shellGeometry(sh), M.paint)); wheelwells(sh, M, add);
  if (bed) { add(mesh(shellGeometry(bed), M.paint)); wheelwells(bed, M, add, .2); }
  if (!A.GH.screen) greenhouse(A.GH, M, add);
  A.detail(sh, M, add, bed); interior(M, add, A.inter);
  // the shape buildVehicle() expects from an archetype
  const g = A.GH, yb = g.rail[0][1], yr = Math.max(...g.ctr.map(p => p[1]));
  return { A: { ...A, S: [{ ...A.S, top: x => sh.topY(x) }].concat(A.B ? [A.B] : []), GH: [{ yb, yr, F: y => y > (yb + yr) / 2 ? g.rail[g.seg[0]][0] : g.rail[0][0] }] } };
}
