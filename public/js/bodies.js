/* Bare Metal Manual: generic era bodies, and buildVehicle(), which picks the body for a catalog vehicle.
   Model lines shaped after the real car live in likeness.js. Every other line uses a shape from this file: a TYPE
   of vehicle (a '60s slab-side pickup, a '60s intermediate hardtop, a long-hood fastback, ...) built from simple
   lofted sections. No body carries logos, badges or script. Mechanical layout comes from chassis.js.
   Axes: +x forward, +y up, -z driver (left) side. Units: meters. The wheelbase is centered on x = 0. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { V, kf, se, surface, sweep, rrect, lathe, tubeMesh, mesh } from './core.js';
import { buildChassis } from './chassis.js';
import { buildLikeness, hasLikeness } from './likeness.js';

const TAU = Math.PI * 2;
const cl = (x, a, b) => Math.max(a, Math.min(b, x));

/* ---------- lower body shell: a loft of superellipse sections along x ---------- */
function makeShell(S) {
  const n = S.n, ridge = S.ridge || (() => 0), rp = S.ridgeP || 6;
  const endE = t => { t = cl(t, 0, 1); return (1 - (1 - t) ** 3) ** (1 / 3); };
  const endK = x => Math.min(endE((S.x0 - x) / S.rF), endE((x - S.x1) / S.rR));
  const geo = x => { const yt = S.top(x), yb = S.bot(x); return { k: endK(x), cy: (yt + yb) / 2, hh: (yt - yb) / 2, w: S.wid(x) }; };
  const pt = (x, th) => {
    const { k, cy, hh, w } = geo(x), [c, s] = se(th, 1, 1, n);
    const tk = 1 - (S.tuck || 0) * Math.max(0, s) ** 2, sp = Math.max(0, s);
    return V(x, cy + s * hh * k + sp * ridge(x) * Math.abs(c) ** rp * k, c * w * k * tk);
  };
  const ease = v => v - .88 * Math.sin(TAU * v) / TAU;
  const X = v => S.x0 - (S.x0 - S.x1) * ease(v);
  const inside = (x, y, z) => { const { k, cy, hh, w } = geo(x); if (k <= 0) return false; return Math.abs(z / (w * k)) ** n + Math.abs((y - cy) / (hh * k)) ** n < 1; };
  const endX = (y, z, dir) => { // dir +1: front face, -1: rear face
    let a = dir > 0 ? S.x0 : S.x1, step = -dir * .004;
    for (let i = 0; i < 200 && !inside(a, y, z); i++) a += step;
    return a;
  };
  const sideZ = (x, y) => { // right-side z of the surface at (x, y)
    let lo = -Math.PI / 2 + 1e-4, hi = Math.PI / 2 - 1e-4;
    for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (pt(x, m).y < y) lo = m; else hi = m; }
    return pt(x, (lo + hi) / 2).z;
  };
  return { S, pt, X, geo, endX, sideZ, inside };
}
function shellMesh(sh, M, opts = {}) {
  const { S, pt, X } = sh, arches = S.arches || [], open = S.open || [];
  const mask = (u, v) => {
    const th = (1 - u) * TAU, x = X(v), p = pt(x, th), w = S.wid(x);
    for (const a of arches) if (Math.abs(p.z) > .35 * w && (p.x - a.x) ** 2 + (p.y - a.y) ** 2 < a.R * a.R) return true;
    for (const o of open) if (x < o.xa && x > o.xb && th > o.t0 && th < o.t1) return true;
    return false;
  };
  return mesh(surface((u, v) => pt(X(v), (1 - u) * TAU), opts.nu || 200, opts.nv || 240, { wrapU: true, mask }), M.paint);
}

/* ---------- greenhouse: vertical loft of plan-view rings (same method as the step-side cab) ---------- */
function makeGreenhouse(G) {
  const { yb, yr, crown } = G, VB = .86;
  const vY = v => v < VB ? yb + (yr - yb) * v / VB : yr + crown * Math.sin((v - VB) / (1 - VB) * Math.PI / 2);
  const vS = v => v < VB ? 1 : Math.cos((v - VB) / (1 - VB) * Math.PI / 2) ** .42;
  const yV = y => (y - yb) / (yr - yb) * VB;
  const pt = (th, v, k = 1) => {
    const y = vY(v), yy = Math.min(y, yr), s = vS(v) * k, f = G.F(yy), r = G.R(yy), cx = (f + r) / 2, L = (f - r) / 2;
    const [a, b] = se(th, L * s, G.W(yy) * s, G.n);
    return V(cx + a, y, b);
  };
  const inWin = (th, y) => {
    for (const k in G.win) {
      const w = G.win[k]; let t = th; if (w.t0 < 0 && t > Math.PI) t -= TAU;
      if (t > w.t0 && t < w.t1 && y > w.y0 && y < w.y1) { if (w.bar && Math.abs(t - w.bar[0]) < w.bar[1]) return false; return k; }
    }
    return false;
  };
  return { G, pt, vY, yV, inWin };
}
function greenhouseMesh(gh, M, add, trimMat) {
  const { G, pt, yV, vY, inWin } = gh;
  add(mesh(surface((u, v) => pt(u * TAU, v), 280, 120, { wrapU: true, mask: (u, v) => !!inWin(u * TAU, vY(v)) }), G.roofMat || M.paint));
  for (const k in G.win) {
    const w = G.win[k], halves = w.bar ? [[w.t0, w.bar[0] - w.bar[1]], [w.bar[0] + w.bar[1], w.t1]] : [[w.t0, w.t1]];
    for (const [t0, t1] of halves) {
      add(mesh(surface((s, t) => pt(t0 + (t1 - t0) * s, yV(w.y0 + (w.y1 - w.y0) * t), .994), 28, 12), M.glass));
      const ring = [];
      for (let i = 0; i <= 14; i++) ring.push(pt(t0 + (t1 - t0) * i / 14, yV(w.y0), 1.001));
      for (let i = 1; i <= 8; i++) ring.push(pt(t1, yV(w.y0 + (w.y1 - w.y0) * i / 8), 1.001));
      for (let i = 1; i <= 14; i++) ring.push(pt(t1 - (t1 - t0) * i / 14, yV(w.y1), 1.001));
      for (let i = 1; i <= 8; i++) ring.push(pt(t0, yV(w.y1 - (w.y1 - w.y0) * i / 8), 1.001));
      add(tubeMesh(ring, .0055, trimMat, 6, 0));
    }
  }
}

/* ---------- details ---------- */
function seamAlong(sh, th, xa, xb, M, add, k = 1.002) { const pts = []; for (let i = 0; i <= 30; i++) { const x = xa + (xb - xa) * i / 30; const p = sh.pt(x, th); pts.push(V(p.x, p.y, p.z * k)); } add(tubeMesh(pts, .0026, M.dark, 5)); }
function seamVert(sh, x, ya, yb, side, M, add) { const pts = []; for (let i = 0; i <= 16; i++) { const y = ya + (yb - ya) * i / 16; pts.push(V(x, y, side * (sh.sideZ(x, y) + .002))); } add(tubeMesh(pts, .0026, M.dark, 5)); }
function sideStrip(sh, y, xa, xb, M, add, r = .006, side = [1, -1], mat) {
  for (const sd of side) { const pts = []; for (let i = 0; i <= 40; i++) { const x = xa + (xb - xa) * i / 40; pts.push(V(x, y, sd * (sh.sideZ(x, y) + r * .6))); } add(tubeMesh(pts, r, mat || M.chrome, 8)); }
}
function bumper(sh, y, h, dir, M, add, wrap = .2) {
  const S = sh.S, pts = [], zs = S.wid(dir > 0 ? S.x0 - .2 : S.x1 + .2) * .97, gap = .035;
  for (let i = 0; i <= 30; i++) { const z = -zs + 2 * zs * i / 30; pts.push(V(sh.endX(y, z * .985, dir) + dir * gap, y, z)); }
  const e0 = pts[0], e1 = pts[pts.length - 1];
  pts.unshift(V(e0.x - dir * wrap, y, e0.z - .02)); pts.push(V(e1.x - dir * wrap, y, e1.z + .02));
  const prof = rrect(.045, h, .018, 4);
  add(mesh(sweep(prof, pts, V(0, 1, 0)), M.chrome));
}
function lamp(x, y, z, r, dir, M, add, red) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = dir > 0 ? 0 : Math.PI;
  const lens = mesh(new THREE.SphereGeometry(r, 32, 12, 0, TAU, 0, .6), red ? M.redLens : M.lens); lens.rotation.z = -Math.PI / 2; lens.scale.set(1, .45, 1); g.add(lens);
  const bz = mesh(new THREE.TorusGeometry(r + .004, .006, 10, 40), M.chrome); bz.rotation.y = Math.PI / 2; bz.position.x = .004; g.add(bz);
  const cup = mesh(new THREE.CylinderGeometry(r + .01, r + .01, .03, 32), M.dark, -.012, 0, 0); cup.rotation.z = Math.PI / 2; g.add(cup);
  add(g);
}
function grille(sh, g, M, add) {
  // recessed dark panel with a chrome surround and bars, conformed to the front face
  const xs = (y, z) => sh.endX(y, z, 1);
  const { y0, y1, w } = g, ny = 12, nz = 24, pos = [];
  const pts = [];
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nz; i++) { const y = y0 + (y1 - y0) * j / ny, z = -w + 2 * w * i / nz; pts.push(V(xs(y, z) - .012, y, z)); }
  const geoP = new THREE.BufferGeometry().setFromPoints(pts), idx = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nz; i++) { const a = j * (nz + 1) + i, b = a + 1, c = a + nz + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
  geoP.setIndex(idx); geoP.computeVertexNormals(); add(new THREE.Mesh(geoP, M.dark));
  const sur = []; const corner = [[-w, y0], [w, y0], [w, y1], [-w, y1], [-w, y0]];
  for (let s = 0; s < 4; s++) { const [za, ya] = corner[s], [zb, yb] = corner[s + 1]; for (let i = 0; i < 12; i++) { const z = za + (zb - za) * i / 12, y = ya + (yb - ya) * i / 12; sur.push(V(xs(y, z) + .004, y, z)); } }
  sur.push(sur[0].clone()); add(tubeMesh(sur, .009, M.chrome, 8, 0));
  const hb = g.hbars ?? 3;
  for (let k = 1; k <= hb; k++) { const y = y0 + (y1 - y0) * k / (hb + 1), b = []; for (let i = 0; i <= 20; i++) { const z = -w + .02 + (2 * w - .04) * i / 20; b.push(V(xs(y, z) - .002, y, z)); } add(tubeMesh(b, g.hr || .006, M.chrome, 8)); }
  const vb = g.vbars ?? 0;
  for (let k = 1; k <= vb; k++) { const z = -w + 2 * w * k / (vb + 1), b = []; for (let i = 0; i <= 6; i++) { const y = y0 + .01 + (y1 - y0 - .02) * i / 6; b.push(V(xs(y, z) - .006, y, z)); } add(tubeMesh(b, .0035, M.satinChrome, 6)); }
}
function wheelhouses(sh, M, add) {
  const S = sh.S;
  for (const a of S.arches) for (const sd of [1, -1]) {
    const d = a.depth || .3, yb = S.bot(a.x), al = Math.asin(cl((a.y - yb) / a.R, 0, 1));
    let w = 9; for (let i = 0; i <= 16; i++) { const t = -al + (Math.PI + 2 * al) * i / 16, x = a.x + a.R * Math.cos(t), y = a.y + a.R * Math.sin(t); w = Math.min(w, sh.sideZ(x, y)); }
    const g = new THREE.CylinderGeometry(a.R - .004, a.R - .004, d, 40, 1, true, Math.PI / 2 - al, Math.PI + 2 * al); g.rotateX(Math.PI / 2);
    add(mesh(g, M.wheelhouse, a.x, a.y, sd * (w - d / 2 - .01)));
    const disk = mesh(new THREE.CircleGeometry(a.R, 40, -al, Math.PI + 2 * al), M.wheelhouse, a.x, a.y, sd * (w - d - .005)); add(disk);
    const lip = []; for (let i = 0; i <= 40; i++) { const t = -al + (Math.PI + 2 * al) * i / 40, x = a.x + a.R * Math.cos(t), y = a.y + a.R * Math.sin(t); lip.push(V(x, y, sd * (sh.sideZ(x, y) - .006))); }
    add(tubeMesh(lip, a.lipR || .008, a.lipMat || M.paint, 8));
  }
}
function interior(M, add, I) {
  // I: { dashX, dashY, seatX, seatY, w, bench, wheelY, colZ }
  const cush = mesh(new RoundedBoxGeometry(.48, .12, I.bench ? I.w * 2 : .5, 4, .05), M.vinyl, I.seatX, I.seatY, I.bench ? 0 : -I.w * .5);
  add(cush); if (!I.bench) add(mesh(new RoundedBoxGeometry(.48, .12, .5, 4, .05), M.vinyl, I.seatX, I.seatY, I.w * .5));
  for (const z of I.bench ? [0] : [-I.w * .5, I.w * .5]) { const b = mesh(new RoundedBoxGeometry(.11, .44, I.bench ? I.w * 2 : .5, 4, .05), M.vinyl, I.seatX - .25, I.seatY + .25, z); b.rotation.z = -.25; add(b); }
  add(mesh(new RoundedBoxGeometry(.22, .14, I.w * 2.05, 3, .05), M.dash, I.dashX, I.dashY, 0));
  for (const z of [-.45, -.3]) { const gg = mesh(new THREE.CylinderGeometry(.04, .04, .01, 32), M.gauge, I.dashX - .13, I.dashY, z); gg.rotation.z = Math.PI / 2; add(gg); }
  const sw = new THREE.Group(); sw.position.set(I.dashX - .26, I.wheelY, -.38); sw.rotation.z = -.5;
  const rim = mesh(new THREE.TorusGeometry(I.wheelR || .19, .012, 12, 64), M.blackPaint); rim.rotation.y = Math.PI / 2; sw.add(rim);
  for (const a of [Math.PI / 2 + .2, Math.PI / 2 - .2, -Math.PI / 2]) { const sp = mesh(new THREE.CylinderGeometry(.007, .007, (I.wheelR || .19), 8), M.satinChrome); sp.position.set(0, Math.sin(a) * .09, Math.cos(a) * .09); sp.rotation.x = -a + Math.PI / 2; sw.add(sp); }
  add(sw);
}

/* ======================= ARCHETYPES ======================= */
/* Each returns { S (shells), GH (greenhouses), det (details fn), P (chassis params) }. o = per-vehicle options. */
const ARCH = {};

/* Mid-'60s-early-'70s intermediate / compact two-door hardtop (notchback). o.hip adds a late-'60s haunch. */
ARCH.mid = o => {
  const wb = o.wb || 2.9, FX = wb / 2, RX = -wb / 2, x0 = FX + (o.fo || .95), x1 = RX - (o.ro || 1.12), WR = .33, hip = o.hip || 0;
  const belt = o.belt || .97, W = o.w || .94;
  const S = {
    x0, x1, n: 4.2, tuck: .07, rF: .13, rR: .12,
    top: kf([[x0, belt - .1], [FX + .2, belt - .05], [FX - .85, belt], [RX, belt + .005], [x1 + .2, belt - .02], [x1, belt - .05]]),
    bot: kf([[x0, .38], [FX + .45, .3], [FX - .5, .25], [RX + .5, .25], [x1 + .3, .31], [x1, .4]]),
    wid: kf([[x0, W - .07], [FX, W - .02], [FX - .8, W - .01], [(FX + RX) / 2, W - .015 - hip * .5], [RX, W + hip * .5], [x1 + .25, W - .02], [x1, W - .06]]),
    ridge: kf([[x0, 0], [FX, .012], [RX, .012 + hip], [x1, .01]]), ridgeP: 8,
    arches: [{ x: FX, y: WR + .01, R: .41 }, { x: RX, y: WR + .01, R: .41 }],
  };
  const ws = FX - .88, yb = belt - .05, yr = o.roof || 1.37;
  const GH = [{
    yb, yr, crown: .07, n: 4.2,
    F: kf([[yb, ws], [yr, ws - .62]]), R: kf([[yb, RX - .38], [yb + .12, RX - .22], [yr, RX + .35]]), W: kf([[yb, W - .09], [yr, W - .3]]),
    win: { ws: { t0: -.72, t1: .72, y0: yb + .06, y1: yr - .03 }, sl: { t0: .9, t1: 2.05, y0: yb + .07, y1: yr - .04 }, sr: { t0: TAU - 2.05, t1: TAU - .9, y0: yb + .07, y1: yr - .04 }, rw: { t0: Math.PI - .66, t1: Math.PI + .66, y0: yb + .07, y1: yr - .04 } },
  }];
  return {
    S: [S], GH, WR, FX, RX,
    doors: [[FX - .78, FX - 1.95]], trunk: [RX - .38, x1 + .1], hood: [x0 - .08, ws - .02], scoop: o.scoop ? { x: FX - .35, y: 0, l: .6, w: .32 } : null,
    grille: { y0: .5, y1: .72, w: W - .3, hbars: 2, vbars: 14 }, heads: o.quad ? [[.62, W - .2, .075], [.62, W - .37, .075]] : [[.62, W - .22, .09]],
    tails: o.tails || 'bar', bumpF: .45, bumpR: .5, strip: belt - .2,
    inter: { dashX: ws - .32, dashY: belt + .08, seatX: -.35, seatY: .5, w: .38, bench: !!o.bench, wheelY: belt + .1 },
    P: { FX, RX, TF: .76, TR: .76, WR, FY: .3, FW: .4, EX: FX - .3, frame: o.frame || 'ladder', tireW: .1, rimR: .19, wheel: o.wheel || 'cap', radX: FX + .55, tank: { x: RX - .65, y: .38, w: .9, l: .45, h: .18 } },
  };
};

/* Long-hood, short-deck pony / muscle fastback or semi-fastback coupe. */
ARCH.pony = o => {
  const wb = o.wb || 2.74, FX = wb / 2, RX = -wb / 2, x0 = FX + (o.fo || .9), x1 = RX - (o.ro || .95), WR = .33;
  const belt = o.belt || .94, W = o.w || .92, fb = o.fast ?? .85;
  const S = {
    x0, x1, n: 4.4, tuck: .08, rF: .13, rR: .1,
    top: kf([[x0, belt - .14], [FX + .1, belt - .07], [FX - 1.0, belt - .02], [RX + .3, belt], [x1 + .12, belt + .02], [x1, belt - .02]]),
    bot: kf([[x0, .35], [FX + .45, .28], [FX - .5, .24], [RX + .5, .25], [x1 + .25, .32], [x1, .39]]),
    wid: kf([[x0, W - .1], [FX, W - .02], [FX - 1.05, W - .03], [(FX + RX) / 2 - .2, W - .05], [RX, W + .01], [x1 + .2, W - .03], [x1, W - .08]]),
    ridge: kf([[x0, .0], [FX, .03], [FX - .8, .01], [RX + .2, .035], [x1, .02]]), ridgeP: 9,
    arches: [{ x: FX, y: WR + .01, R: .4 }, { x: RX, y: WR + .01, R: .4 }],
  };
  const ws = FX - 1.02, yb = belt - .05, yr = o.roof || 1.3;
  const rTop = RX + .55 - fb * .25, rBot = RX - .35 - fb * .45;
  const GH = [{
    yb, yr, crown: .055, n: 4.2,
    F: kf([[yb, ws], [yr, ws - .66]]), R: kf([[yb, rBot], [yr, rTop]]), W: kf([[yb, W - .1], [yr, W - .32]]),
    win: { ws: { t0: -.72, t1: .72, y0: yb + .05, y1: yr - .03 }, sl: { t0: .9, t1: 1.75 + (1 - fb) * .25, y0: yb + .07, y1: yr - .04 }, sr: { t0: TAU - 1.75 - (1 - fb) * .25, t1: TAU - .9, y0: yb + .07, y1: yr - .04 }, rw: { t0: Math.PI - .7, t1: Math.PI + .7, y0: yb + .05, y1: yr - .03 } },
  }];
  return {
    S: [S], GH, WR, FX, RX,
    doors: [[FX - .82, FX - 2.0]], trunk: [rBot - .02, x1 + .1], hood: [x0 - .1, ws - .02], scoop: o.scoop ? { x: FX - .4, y: 0, l: .62, w: .3 } : null,
    grille: { y0: .5, y1: .7, w: W - .14, hbars: 1, vbars: 18, inset: true }, heads: o.quad ? [[.6, W - .2, .07], [.6, W - .36, .07]] : [[.6, W - .2, .085]],
    tails: 'bar', bumpF: .44, bumpR: .5, strip: null,
    inter: { dashX: ws - .32, dashY: belt + .04, seatX: -.4, seatY: .45, w: .36, bench: false, wheelY: belt + .07 },
    P: { FX, RX, TF: .74, TR: .74, WR, FY: .29, FW: .4, EX: FX - .38, frame: o.frame || 'unibody', tireW: .11, rimR: .19, wheel: o.wheel || 'rally', radX: FX + .5, tank: { x: RX - .55, y: .4, w: .8, l: .4, h: .16 } },
  };
};

/* Full-size hardtop. o.fins: late-'50s/early-'60s rear fins; otherwise long flat-deck '60s-'70s shape. */
ARCH.full = o => {
  const wb = o.wb || 3.0, FX = wb / 2, RX = -wb / 2, x0 = FX + (o.fo || 1.0), x1 = RX - (o.ro || 1.42), WR = .34;
  const belt = o.belt || .95, W = o.w || 1.0, fin = o.fins ? .15 : 0;
  const S = {
    x0, x1, n: 4.6, tuck: .05, rF: .12, rR: .1,
    top: kf([[x0, belt - .08], [FX, belt - .04], [FX - .9, belt], [RX, belt], [x1, belt - .02]]),
    bot: kf([[x0, .37], [FX + .45, .3], [FX - .5, .26], [RX + .6, .26], [x1 + .35, .32], [x1, .4]]),
    wid: kf([[x0, W - .05], [FX, W - .01], [0, W], [RX, W], [x1, W - .04]]),
    ridge: kf([[x0, .015], [FX, .02], [FX - 1, .01], [RX + .4, .01 + fin * .2], [x1 + .2, .02 + fin], [x1, .02 + fin * 1.1]]), ridgeP: o.fins ? 9 : 8,
    arches: [{ x: FX, y: WR + .01, R: .41 }, { x: RX, y: WR + .01, R: .4 }],
  };
  const ws = FX - .9, yb = belt - .05, yr = o.roof || 1.38;
  const GH = [{
    yb, yr, crown: .06, n: 4.5,
    F: kf([[yb, ws], [yr, ws - .62]]), R: kf([[yb, RX - .2], [yb + .1, RX - .06], [yr, RX + .5]]), W: kf([[yb, W - .1], [yr, W - .29]]),
    win: { ws: { t0: -.74, t1: .74, y0: yb + .06, y1: yr - .03 }, sl: { t0: .88, t1: 2.1, y0: yb + .07, y1: yr - .04, bar: o.bpillar ? [1.5, .03] : null }, sr: { t0: TAU - 2.1, t1: TAU - .88, y0: yb + .07, y1: yr - .04, bar: o.bpillar ? [TAU - 1.5, .03] : null }, rw: { t0: Math.PI - .7, t1: Math.PI + .7, y0: yb + .07, y1: yr - .04 } },
  }];
  return {
    S: [S], GH, WR, FX, RX,
    doors: [[FX - .82, FX - 2.0]], trunk: [RX - .2, x1 + .1], hood: [x0 - .08, ws - .02],
    grille: { y0: .48, y1: .72, w: W - .12, hbars: 3, vbars: 10 }, heads: [[.64, W - .18, .075], [.64, W - .35, .075]],
    tails: o.fins ? 'round2' : 'bar', bumpF: .45, bumpR: .5, strip: belt - .12, fin,
    inter: { dashX: ws - .32, dashY: belt + .07, seatX: -.4, seatY: .5, w: .4, bench: true, wheelY: belt + .1, wheelR: .21 },
    P: { FX, RX, TF: .8, TR: .8, WR, FY: .31, FW: .42, EX: FX - .3, frame: 'ladder', tireW: .1, rimR: .19, wheel: o.wheel || 'cap', radX: FX + .58, tank: { x: RX - .7, y: .4, w: 1.0, l: .45, h: .18 } },
  };
};

/* Early-to-mid-'50s full-size car: rounded sections, raised front and rear fender lines, tall rounded roof. */
ARCH.round50 = o => {
  const wb = o.wb || 2.92, FX = wb / 2, RX = -wb / 2, x0 = FX + (o.fo || .85), x1 = RX - (o.ro || 1.15), WR = .36;
  const belt = o.belt || 1.0, W = o.w || .93;
  const S = {
    x0, x1, n: 3.2, tuck: .1, rF: .2, rR: .2,
    top: kf([[x0, .82], [FX + .3, .93], [FX - .8, belt - .02], [RX + .2, belt - .02], [x1 + .35, .93], [x1, .84]]),
    bot: kf([[x0, .4], [FX + .45, .34], [FX - .5, .29], [RX + .5, .29], [x1 + .3, .35], [x1, .43]]),
    wid: kf([[x0, W - .1], [FX, W - .01], [0, W - .02], [RX, W], [x1, W - .1]]),
    ridge: kf([[x0, .0], [FX + .1, .06], [FX - .6, .02], [RX + .6, .01], [RX - .1, .06], [x1, .02]]), ridgeP: 5,
    arches: [{ x: FX, y: WR + .01, R: .43 }, { x: RX, y: WR + .02, R: .42 }],
  };
  const ws = FX - .82, yb = belt - .06, yr = o.roof || 1.5;
  const GH = [{
    yb, yr, crown: .1, n: 3.6,
    F: kf([[yb, ws], [yr, ws - .45]]), R: kf([[yb, RX - .3], [yb + .15, RX - .15], [yr, RX + .55]]), W: kf([[yb, W - .14], [yr, W - .32]]),
    win: { ws: { t0: -.7, t1: .7, y0: yb + .06, y1: yr - .04, bar: [0, .012] }, sl: { t0: .95, t1: 2.0, y0: yb + .08, y1: yr - .05, bar: [1.5, .04] }, sr: { t0: TAU - 2.0, t1: TAU - .95, y0: yb + .08, y1: yr - .05, bar: [TAU - 1.5, .04] }, rw: { t0: Math.PI - .55, t1: Math.PI + .55, y0: yb + .1, y1: yr - .07 } },
  }];
  return {
    S: [S], GH, WR, FX, RX,
    doors: [[FX - .75, FX - 1.8]], trunk: [RX - .35, x1 + .12], hood: [x0 - .12, ws - .02],
    grille: { y0: .52, y1: .72, w: W - .3, hbars: 2, vbars: 0, hr: .012 }, heads: [[.76, W - .17, .09]],
    tails: 'round', bumpF: .47, bumpR: .5, strip: .7,
    inter: { dashX: ws - .32, dashY: belt + .08, seatX: -.35, seatY: .55, w: .4, bench: true, wheelY: belt + .12, wheelR: .21 },
    P: { FX, RX, TF: .73, TR: .74, WR, FY: .34, FW: .4, EX: FX - .25, frame: 'ladder', tireW: .095, rimR: .17, wheel: o.wheel || 'cap', radX: FX + .5, tank: { x: RX - .7, y: .42, w: .8, l: .45, h: .18 } },
  };
};

/* Two-seat sports car: open roadster (o.coupe false) or low fastback sports coupe (o.coupe true). */
ARCH.sports = o => {
  const wb = o.wb || 2.55, FX = wb / 2, RX = -wb / 2, x0 = FX + (o.fo || .95), x1 = RX - (o.ro || .95), WR = .33;
  const belt = o.belt || .82, W = o.w || .9;
  const ck0 = FX - 1.15, ck1 = RX + .25;
  const S = {
    x0, x1, n: 3.6, tuck: .1, rF: .22, rR: .16,
    top: kf([[x0, .62], [FX + .2, .76], [FX - .5, .83], [FX - 1.05, belt + .01], [RX + .3, belt], [x1 + .2, belt - .02], [x1, belt - .1]]),
    bot: kf([[x0, .3], [FX + .45, .26], [FX - .5, .23], [RX + .5, .24], [x1 + .25, .3], [x1, .36]]),
    wid: kf([[x0, W - .14], [FX, W], [(FX + RX) / 2, W - .06], [RX, W], [x1, W - .1]]),
    ridge: kf([[x0, .0], [FX + .1, .07], [FX - .7, .0], [RX + .5, .0], [RX - .05, .06], [x1, .02]]), ridgeP: 4,
    arches: [{ x: FX, y: WR + .01, R: .4 }, { x: RX, y: WR + .01, R: .4 }],
    open: o.coupe ? [] : [{ xa: ck0, xb: ck1, t0: Math.PI / 2 - .8, t1: Math.PI / 2 + .8 }],
  };
  const ws = ck0 + .02, yb = belt - .06, yr = o.coupe ? 1.22 : 1.1;
  const GH = o.coupe ? [{
    yb, yr, crown: .05, n: 4,
    F: kf([[yb, ws], [yr, ws - .66]]), R: kf([[yb, RX - .45], [yr, RX + .45]]), W: kf([[yb, W - .2], [yr, W - .36]]),
    win: { ws: { t0: -.74, t1: .74, y0: yb + .04, y1: yr - .03 }, sl: { t0: .9, t1: 1.7, y0: yb + .06, y1: yr - .04 }, sr: { t0: TAU - 1.7, t1: TAU - .9, y0: yb + .06, y1: yr - .04 }, rw: { t0: Math.PI - .55, t1: Math.PI + .55, y0: yb + .05, y1: yr - .04 } },
  }] : [];
  return {
    S: [S], GH, WR, FX, RX, screen: o.coupe ? null : { x: ws, y0: belt - .02, y1: 1.1, w: W - .17 },
    doors: [[ck0 + .02, ck0 - .95]], trunk: [RX - .4, x1 + .15], hood: [x0 - .1, ws - .04],
    grille: { y0: .4, y1: .55, w: W - .4, hbars: 0, vbars: 12 }, heads: o.hideaway ? [] : [[.62, W - .24, .08]],
    tails: 'round2', bumpF: .38, bumpR: .45, strip: null, bumperW: .22,
    inter: { dashX: ws - .32, dashY: belt + .02, seatX: -.25, seatY: .4, w: .36, bench: false, wheelY: belt + .06, wheelR: .18 },
    P: { FX, RX, TF: .74, TR: .74, WR, FY: .28, FW: .4, EX: FX - .55, frame: 'ladder', tireW: .1, rimR: .19, wheel: o.wheel || 'cap', radX: FX + .45, tank: { x: RX - .55, y: .4, w: .7, l: .35, h: .16 } },
  };
};

/* Car-based pickup: mid-size front, short cab, open bed in the rear deck. */
ARCH.ute = o => {
  const a = ARCH.mid({ ...o, belt: o.belt || 1.0 }), S = a.S[0], FX = a.FX, RX = a.RX;
  const cabR = RX + 1.25;
  S.open = [{ xa: cabR - .08, xb: S.x1 + .1, t0: Math.PI / 2 - 1.05, t1: Math.PI / 2 + 1.05 }];
  const g = a.GH[0], yb = g.yb;
  g.R = kf([[yb, cabR], [g.yr, cabR + .08]]);
  g.win.sl.t1 = 2.2; g.win.sr.t0 = TAU - 2.2; g.win.rw = { t0: Math.PI - .5, t1: Math.PI + .5, y0: yb + .1, y1: g.yr - .06 };
  a.bed = { xa: cabR - .08, xb: S.x1 + .1, floor: .62, w: S.wid(RX) - .1 };
  a.trunk = null; a.tailgate = S.x1 + .02;
  return a;
};

/* '60s-'70s slab-side (fleetside) pickup: boxy cab with flat sides, full-width hood, separate slab-sided bed. */
ARCH.pickup = o => {
  const L = o.lift || 0, wb = o.wb || 2.92, FX = wb / 2, RX = -wb / 2, WR = o.WR || .37, W = o.w || .99, belt = (o.belt || 1.15) + L, AR = WR + .07;
  const x0 = FX + (o.fo || .72), cabR = FX - 2.05, bx0 = cabR - .07, x1 = RX - (o.ro || 1.2);
  const Sf = {
    x0, x1: cabR, n: o.round ? 4.5 : 7, tuck: .04, rF: o.round ? .2 : .1, rR: .05,
    top: kf([[x0, belt - .1], [FX + .2, belt - .05], [FX - .95, belt], [cabR, belt]]),
    bot: kf([[x0, .55 + L], [FX + .35, .58 + L], [FX - .5, .56 + L], [cabR, .56 + L]]),
    wid: kf([[x0, W - .04], [FX, W], [cabR, W]]),
    ridge: o.round ? kf([[x0, .02], [FX, .07], [FX - .7, .02], [cabR, .02]]) : kf([[x0, .02], [cabR, .02]]), ridgeP: o.round ? 4 : 10,
    arches: [{ x: FX, y: WR + .03, R: AR }],
  };
  const Sb = {
    x0: bx0, x1, n: 9, tuck: .02, rF: .04, rR: .05,
    top: kf([[bx0, belt - .03], [x1, belt - .03]]), bot: kf([[bx0, .58 + L], [x1, .6 + L]]), wid: kf([[bx0, W], [x1, W]]),
    arches: [{ x: RX, y: WR + .03, R: AR }],
    open: [{ xa: bx0 - .04, xb: x1 + .04, t0: Math.PI / 2 - 1.25, t1: Math.PI / 2 + 1.25 }],
  };
  const ws = FX - .95, yb = belt - .05, yr = (o.roof || 1.78) + L;
  const GH = [{
    yb, yr, crown: .05, n: 6,
    F: kf([[yb, ws], [yr, ws - .42]]), R: kf([[yb, cabR + .01], [yr, cabR + .05]]), W: kf([[yb, W - .08], [yr, W - .2]]),
    win: { ws: { t0: -.72, t1: .72, y0: yb + .07, y1: yr - .04 }, sl: { t0: .85, t1: 1.95, y0: yb + .08, y1: yr - .05, bar: [1.0, .02] }, sr: { t0: TAU - 1.95, t1: TAU - .85, y0: yb + .08, y1: yr - .05, bar: [TAU - 1.0, .02] }, rw: { t0: Math.PI - .55, t1: Math.PI + .55, y0: yb + .17, y1: yr - .1 } },
  }];
  return {
    S: [Sf, Sb], GH, WR, FX, RX, truck: true,
    doors: [[FX - .95, cabR + .06]], hood: [x0 - .06, ws - .02], bed: { xa: bx0 - .04, xb: x1 + .04, floor: .72 + L, w: W - .06 }, tailgate: x1 + .03,
    grille: { y0: .66 + L, y1: .92 + L, w: W - .08, hbars: 2, vbars: 6 }, heads: o.quad ? [[.8 + L, W - .14, .065], [.8 + L, W - .3, .065]] : [[.8 + L, W - .17, .085]],
    tails: 'vert', bumpF: .58 + L, bumpR: .6 + L, strip: o.strip ? belt - .2 : null,
    inter: { dashX: ws - .3, dashY: belt + .1, seatX: cabR + .38, seatY: .82 + L, w: .42, bench: true, wheelY: belt + .14, wheelR: .22 },
    P: { FX, RX, TF: .8, TR: .8, WR, FY: .55 + L * .5, FW: .44, EX: FX - .3, frame: 'ladder', tireW: .1, rimR: .19, wheel: o.wheel || 'steel', lugs: 6, radX: FX + .52, radH: .5, tank: o.tankCab ? { x: cabR + .1, y: 1.02, w: 1.1, l: .14, h: .36 } : { x: RX + .75, y: .5, w: .25, l: .7, h: .28, z: -.62 } },
  };
};

/* Short-wheelbase 4x4 utility wagon: pickup-style front, full-length removable top, high ride, big tires. */
ARCH.utility = o => {
  const wb = o.wb || 2.5, FX = wb / 2, RX = -wb / 2, WR = .4, W = o.w || .9, belt = o.belt || 1.27;
  const x0 = FX + (o.fo || .68), x1 = RX - (o.ro || .82);
  const S = {
    x0, x1, n: 7.5, tuck: .03, rF: .08, rR: .07,
    top: kf([[x0, belt - .1], [FX + .2, belt - .04], [FX - .85, belt], [x1, belt]]),
    bot: kf([[x0, .66], [FX, .68], [x1, .7]]), wid: kf([[x0, W - .04], [FX, W], [x1, W]]),
    arches: [{ x: FX, y: WR + .04, R: .48 }, { x: RX, y: WR + .04, R: .48 }],
  };
  const ws = FX - .82, yb = belt - .05, yr = o.roof || 1.86;
  const GH = [{
    yb, yr, crown: .035, n: 8,
    F: kf([[yb, ws], [yr, ws - .3]]), R: kf([[yb, x1 + .04], [yr, x1 + .08]]), W: kf([[yb, W - .06], [yr, W - .14]]),
    roofMat: o.white ? 'white' : null,
    win: { ws: { t0: -.62, t1: .62, y0: yb + .06, y1: yr - .04 }, sl: { t0: .78, t1: 2.45, y0: yb + .07, y1: yr - .06, bar: [1.32, .035] }, sr: { t0: TAU - 2.45, t1: TAU - .78, y0: yb + .07, y1: yr - .06, bar: [TAU - 1.32, .035] }, rw: { t0: Math.PI - .5, t1: Math.PI + .5, y0: yb + .1, y1: yr - .08 } },
  }];
  return {
    S: [S], GH, WR, FX, RX, truck: true,
    doors: [[FX - .82, FX - 1.85]], hood: [x0 - .06, ws - .02], tailgate: x1 + .02,
    grille: { y0: .82, y1: 1.06, w: W - .16, hbars: 2, vbars: 5 }, heads: [[.95, W - .16, .085]],
    tails: 'vert', bumpF: .68, bumpR: .7, strip: null, flares: true,
    inter: { dashX: ws - .3, dashY: belt + .1, seatX: (FX + RX) / 2 - .1, seatY: .95, w: .36, bench: false, wheelY: belt + .14, wheelR: .2 },
    P: { FX, RX, TF: .76, TR: .76, WR, FY: .62, FW: .4, EX: FX - .25, frame: 'ladder', tireW: .13, rimR: .2, wheel: o.wheel || 'steel', lugs: 5, radX: FX + .48, radH: .45, tank: { x: RX - .4, y: .62, w: .7, l: .45, h: .2 } },
  };
};

/* ======================= BUILD ======================= */
export function buildBody(M, spec, G, B) {
  const A = ARCH[spec.arch](spec);
  const gB = G.gBody, add = o => B(gB.add(o));
  const shells = A.S.map(makeShell);
  for (const sh of shells) { add(shellMesh(sh, M)); if (sh.S.arches) wheelhouses(sh, M, add); }
  const main = shells[0], last = shells[shells.length - 1], S = main.S;
  // tops (greenhouse) and glass
  for (const G0 of A.GH) { if (G0.roofMat === 'white') G0.roofMat = M.whiteTop; greenhouseMesh(makeGreenhouse(G0), M, add, A.truck ? M.rubber : M.chrome); }
  // open roadster: windshield frame and glass
  if (A.screen) {
    const s = A.screen, gl = surface((u, v) => { const z = -s.w + 2 * s.w * u, y = s.y0 + (s.y1 - s.y0) * v; return V(s.x - (y - s.y0) * .75 - .25 * (z / s.w) ** 2, y, z * (1 - .12 * v)); }, 24, 8);
    add(mesh(gl, M.glass));
    const fr = []; for (const [u, v] of [[0, 0], [0, 1], [.25, 1], [.5, 1], [.75, 1], [1, 1], [1, 0]]) { const z = -s.w + 2 * s.w * u, y = s.y0 + (s.y1 - s.y0) * v; fr.push(V(s.x - (y - s.y0) * .75 - .25 * (z / s.w) ** 2, y, z * (1 - .12 * v))); }
    add(tubeMesh(fr, .012, M.chrome, 8, 0));
  }
  // seams: hood, doors, trunk
  const sideT = Math.atan2(1, 1) * .55; // shoulder angle used for top parting lines
  if (A.hood) for (const t of [Math.PI / 2 - 1.0, Math.PI / 2 + 1.0]) seamAlong(main, t, A.hood[0], A.hood[1], M, add);
  if (A.hood) { const pts = []; for (let i = 0; i <= 30; i++) { const p = main.pt(A.hood[1], Math.PI / 2 - 1.0 + 2.0 * i / 30); pts.push(p.add(V(0, .003, 0))); } add(tubeMesh(pts, .0026, M.dark, 5)); }
  void sideT;
  for (const sd of [1, -1]) for (const [xf, xr] of A.doors || []) {
    const dsh = shells.find(s => xf <= s.S.x0 && xr >= s.S.x1) || main;
    const yb = dsh.S.bot((xf + xr) / 2) + .04, yt = dsh.S.top((xf + xr) / 2) - .02;
    seamVert(dsh, xf, yb, yt, sd, M, add); seamVert(dsh, xr, yb, yt, sd, M, add);
    const hx = xr + .12, hy = yt - .08; add(mesh(new RoundedBoxGeometry(.1, .016, .02, 2, .007), M.chrome, hx, hy, sd * (dsh.sideZ(hx, hy) + .008)));
  }
  if (A.trunk) { const [xa, xb] = A.trunk; for (const t of [Math.PI / 2 - .95, Math.PI / 2 + .95]) seamAlong(main, t, xa, xb, M, add); const pts = []; for (let i = 0; i <= 30; i++) pts.push(main.pt(xa, Math.PI / 2 - .95 + 1.9 * i / 30).add(V(0, .003, 0))); add(tubeMesh(pts, .0026, M.dark, 5)); }
  // side trim
  if (A.strip) sideStrip(main, A.strip, S.x0 - .2, S.x1 + .15, M, add, .005);
  // bed: floor, inner walls, tailgate seam
  if (A.bed) {
    const b = A.bed, L = b.xa - b.xb, cx = (b.xa + b.xb) / 2, top = last.S.top(cx);
    add(mesh(new THREE.BoxGeometry(L, .02, b.w * 2), A.truck ? M.bedFloor : M.paintInner, cx, b.floor, 0));
    for (const sd of [1, -1]) add(mesh(new THREE.BoxGeometry(L, top - b.floor, .015), M.paintInner, cx, (top + b.floor) / 2, sd * (b.w + .005)));
    for (const x of [b.xa, b.xb + .01]) add(mesh(new THREE.BoxGeometry(.02, top - b.floor, b.w * 2), M.paintInner, x, (top + b.floor) / 2, 0));
    for (const sd of [1, -1]) add(mesh(new RoundedBoxGeometry(L, .025, .07, 2, .01), M.paint, cx, top + .005, sd * (b.w + .03)));
  }
  if (A.tailgate) { const sh = last; for (const sd of [1, -1]) { const x = A.tailgate, z = sh.S.wid(x) * .97; seamVert(sh, x + .03, sh.S.bot(x) + .05, sh.S.top(x) - .03, sd, M, add); void z; } }
  // grille, lights, bumpers on the front of the first shell and the rear of the last
  grille(main, A.grille, M, add);
  for (const [y, z, r] of A.heads) for (const sd of [1, -1]) lamp(main.endX(y, sd * z, 1) - .006, y, sd * z, r, 1, M, add);
  {
    const sh = last, ty = A.tails === 'vert' ? sh.S.top(sh.S.x1 + .1) - .2 : (sh.S.top(sh.S.x1) + sh.S.bot(sh.S.x1)) / 2 + .06, wz = sh.S.wid(sh.S.x1 + .1);
    for (const sd of [1, -1]) {
      if (A.tails === 'bar') { const z0 = wz - .5, z1 = wz - .1; const pts = []; for (let i = 0; i <= 10; i++) { const z = sd * (z0 + (z1 - z0) * i / 10); pts.push(V(sh.endX(ty, z, -1) - .004, ty, z)); } add(tubeMesh(pts, .035, M.redLens, 10)); }
      else if (A.tails === 'vert') { const z = sd * (wz - .04); const pts = []; for (let i = 0; i <= 6; i++) { const y = ty - .1 + .2 * i / 6; pts.push(V(sh.endX(y, z, -1) - .006, y, z)); } add(tubeMesh(pts, .03, M.redLens, 10)); }
      else for (const z of A.tails === 'round2' ? [wz - .2, wz - .4] : [wz - .2]) lamp(sh.endX(ty, sd * z, -1) + .006, ty, sd * z, .055, -1, M, add, true);
    }
  }
  bumper(main, A.bumpF, A.truck ? .14 : .11, 1, M, add, A.truck ? .05 : A.bumperW || .2);
  bumper(last, A.bumpR, A.truck ? .12 : .1, -1, M, add, A.truck ? .05 : A.bumperW || .2);
  // hood scoop
  if (A.scoop) {
    const s = A.scoop, slope = Math.atan2(S.top(s.x + .2) - S.top(s.x - .2), .4), y = S.top(s.x) - .005;
    const sc = mesh(new RoundedBoxGeometry(s.l, .06, s.w, 5, .028), M.paint, s.x, y, 0); sc.rotation.z = slope; sc.scale.y = .9; add(sc);
    const mouth = mesh(new RoundedBoxGeometry(.012, .03, s.w - .07, 2, .006), M.dark, s.x + s.l / 2 * Math.cos(slope) - .004, y + s.l / 2 * Math.sin(slope) + .012, 0); add(mouth);
  }
  // 4x4 fender flares
  if (A.flares) for (const a of S.arches) for (const sd of [1, -1]) { const pts = []; for (let i = 0; i <= 24; i++) { const t = Math.PI * i / 24, x = a.x + (a.R + .02) * Math.cos(t), y = a.y + (a.R + .02) * Math.sin(t); if (y > S.bot(x)) pts.push(V(x, y, sd * (main.sideZ(x, y) + .01))); } add(tubeMesh(pts, .022, M.blackPaint, 8)); }
  // mirror
  { const x = A.GH[0] ? A.GH[0].F(A.GH[0].yb) - .12 : S.x0 - 1.4, y = S.top(x) + .05, z = -(main.sideZ(x, S.top(x) - .03) + .02); add(tubeMesh([V(x, y - .04, z + .01), V(x + .02, y + .03, z - .05)], .008, M.chrome, 6)); const h = mesh(new THREE.CylinderGeometry(.05, .05, .02, 28), M.chrome, x + .02, y + .05, z - .07); h.rotation.z = Math.PI / 2; add(h); }
  interior(M, add, A.inter);
  return { A, main, shells };
}

/* full vehicle: body + chassis + system groups. */
export function buildVehicle(M, spec) {
  const root = new THREE.Group(), body = [], sys = {};
  const S = (k) => { const g = new THREE.Group(); g.name = k; root.add(g); sys[k] = { group: g, anchor: V() }; return g; };
  const B = o => { o.traverse(c => c.isMesh && body.push(c)); return o; };
  const G = { root };
  for (const k of ['body', 'frame', 'engine', 'drivetrain', 'suspension', 'brakes', 'exhaust', 'cooling', 'fuel', 'electrical', 'wheels']) G['g' + { body: 'Body', frame: 'Frame', engine: 'Engine', drivetrain: 'Drive', suspension: 'Susp', brakes: 'Brakes', exhaust: 'Exhaust', cooling: 'Cool', fuel: 'Fuel', electrical: 'Elec', wheels: 'Wheels' }[k]] = S(k);
  const { A } = hasLikeness(spec.like) ? buildLikeness(M, spec, o => B(G.gBody.add(o)), { interior }) : buildBody(M, spec, G, B);
  const P = { ...A.P, ...spec.P };
  const S0 = A.S[0];
  P.x0 = S0.x0; P.x1 = A.xEnd ?? A.S[A.S.length - 1].x1; // step-side boxes are separate parts, so they give their own end
  // engine height: air cleaner just under the hood line
  const off = P.engine === 'v8' ? .6 : .63;
  P.EY = P.EY ?? Math.max(P.WR - .05, S0.top(P.EX + .05) - .045 - off);
  P.colX = A.inter.dashX - .08; P.colY = A.inter.wheelY - .12;
  P.mc ??= V(A.GH[0] ? A.GH[0].F(A.GH[0].yb) + .12 : P.EX - .7, P.EY + .42, -.45);
  P.bat ??= V(P.radX - .22, P.EY + .28, P.FW + .17);
  const wheels = buildChassis(M, P, G);
  // power bulge where the engine stands taller than the hood line
  { const hy = S0.top(P.EX), need = P.airTop + .025 - hy;
    if (need > 0) { const bl = mesh(new THREE.SphereGeometry(1, 48, 24, 0, TAU, 0, Math.PI / 2), M.paint, P.EX + .02, hy - .03, 0); bl.scale.set(.5, need + .035, .27); B(G.gBody.add(bl)); } }
  // shadow blob sizing and anchors for the callouts
  const { FX, RX, TF, WR, EX, EY, FY } = P;
  sys.body.anchor.set(A.GH[0] ? A.GH[0].F(A.GH[0].yr) - .3 : 0, A.GH[0] ? A.GH[0].yr + .05 : S0.top(0), -.4);
  sys.frame.anchor.set(RX - .7, FY + .05, -P.FW);
  sys.engine.anchor.set(EX, EY + .5, -.15);
  sys.drivetrain.anchor.set((FX + RX) / 2 - .2, FY - .05, 0);
  sys.suspension.anchor.set(FX + .1, WR + .1, -(P.FW + .02));
  sys.brakes.anchor.set(FX, WR + .17, -TF + .12);
  sys.exhaust.anchor.set((FX + RX) / 2 - .5, FY - .12, .3);
  sys.cooling.anchor.set(P.radX, EY + .35, .25);
  sys.fuel.anchor.set(P.tank.x, P.tank.y + .1, P.tank.z || .3);
  sys.electrical.anchor.set(P.bat.x, P.bat.y + .1, P.bat.z);
  sys.wheels.anchor.set(RX, WR + .36, -P.TR - .05);
  for (const k in sys) sys[k].group.traverse(o => { if (o.isMesh && !o.userData.sys) o.userData.sys = k; });
  root.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  const dim = { FX, RX, TF, TRR: P.TR, WR, len: S0.x0 - P.x1, mid: (S0.x0 + P.x1) / 2, h: (A.GH[0] ? A.GH[0].yr : 1.2) };
  return { root, body, sys, wheels, dim, P, A };
}
