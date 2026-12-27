/* Bare Metal Manual: builds an Advance Design-style pickup body from the short record in likeness.js: the published size, a
   handful of heights along the truck, a roof outline, and lists of grille, lamp, bumper and trim pieces. Sizes come from
   docs/specs/body-dimensions.md; everything between them is shaped by eye from photos.
   Never add manufacturer logos, badges, script or plate text. Units: meters, except `size` and `fo` (inches). */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { V, IN, kf, mesh, surface, tubeMesh, se } from './core.js';
import { tub, rearSeat, handle, mirror } from './likeness-parts.js';
import { endFace, roundPoly, seam, topSeam, headlamp, blade, loop, line, patch } from './sheetmetal.js';

const lerp = (a, b, t) => a + (b - a) * t;
const m = (M, k) => typeof k === 'string' ? M[k] : k;
const box3 = (l, h, w, r) => new RoundedBoxGeometry(l, h, w, 4, Math.min(r ?? .012, l * .48, h * .48, w * .48));

const DBL = new Map(); const dbl = x => { if (x.side === THREE.DoubleSide) return x; if (!DBL.has(x)) DBL.set(x, Object.assign(x.clone(), { side: THREE.DoubleSide })); return DBL.get(x); };
const run = (list, c) => { for (const f of list || []) if (typeof f === 'function') f(c); };
const faceOf = (sh, which, list, M, add) => endFace(sh, which, (list || []).filter(i => i.cut).map(({ cut: k }) => ({ ...k, back: m(M, k.back), wall: m(M, k.wall), trimMat: m(M, k.trimMat) })), M, add);

/* ---------- pickups and truck-based wagons ----------
   size: [wheelbase, length, width, height, front tread, rear tread] in inches; fo as for cars
   sh, edge, top: heights at [nose, front axle, cowl, cab rear]; rows: [height, inset, radius] with four insets for the cab and an optional fifth for the box
   roof: { A, B, C, D } as for cars; box: 'slab' | 'step'; pontoon: separate front fenders over a narrow hood */
export function truck(d) {
  const [wb, len, wid, hi, tf, tr] = d.size, FX = wb / 2 * IN, RX = -FX, WR = d.WR || .365, W = wid / 2 * IN - .005, H = hi * IN, g = d.roof, wagon = d.wagon, lift = d.lift || 0;
  const xF = FX + d.fo * IN, x0 = xF - (d.gap?.[0] ?? .075), cr = g.D - .015, xEnd = xF - len * IN + (d.gap?.[1] ?? .075), bx0 = cr - .025, x1 = wagon ? xEnd : cr, X = [x0, FX, g.A, x1];
  const prof = v => typeof v === 'function' ? v : typeof v === 'number' ? () => v : Array.isArray(v[0]) ? kf(v) : kf(X.map((x, i) => [x, v[i]]));
  const sh = prof(d.sh), edge = prof(d.edge || d.sh.map(y => y + .012)), top = prof(d.top), ez = prof(d.edgeZ || .80), shIn = prof(d.shIn || [.08, .06, .08, .08]), hoodZ = prof(d.hoodZ || .72), yr = d.rocker ?? .50;
  const [pf] = d.plan || [.04], taper = kf([[x0, pf], [x0 - .25, pf * .5], [FX, 0]]), pw = d.pontoon ? prof(d.pontoon.w) : null; // pontoon trucks: half width of hood and cab
  const zz = (i, fx = 0) => { const q = prof(i); return x => (pw ? pw(x) : W) - q(x) - taper(x) - fx; };
  const S = {
    x0, x1, side: d.rows.length, blend: d.blend || .24, arches: d.pontoon ? [] : (d.arch || [[.435, .425, 2.4], [.435, .41, 2.4]]).slice(0, wagon ? 2 : 1).map(([rx, ry, p], i) => ({ x: i ? RX : FX, y: WR + .01, rx, ry, p, lip: d.lipR ?? .008 })),
    bot: d.pontoon?.botK ? kf(d.pontoon.botK) : kf(d.pontoon ? [[x0, d.pontoon.bot ?? .62], [FX, d.pontoon.bot ?? .62], [g.A + .3, .62], [g.A, yr], [x1, yr]] : [[x0, d.lipF ?? yr + .10], [FX + .5, yr + .08], [FX + .42, yr], [FX - .46, yr], [x1, yr + (wagon ? .06 : 0)]]),
    lines: [...d.rows.map(([y, i, r]) => ({ y: prof(y), z: zz(Array.isArray(i) ? i.slice(0, 4) : i), r: r ?? .04 })),
      { y: sh, z: zz(d.shIn || [.08, .06, .08, .08]), r: d.shR ?? .03 },
      { y: edge, z: x => ez(x) * (pw ? pw(x) : W), r: .035 },
      { y: x => lerp(edge(x), top(x), d.hoodStep ?? .86), z: x => hoodZ(x) * (pw ? pw(x) : W), r: d.hoodR ?? .035 }, { y: top, z: 0 }],
    open: [g.A + .04, x1 + .02, d.rows.length + 1],
  };
  const N = { c: .05, p: 3, v: 0, lo: [.72, .3], hi: [1.02, -.4], ...d.nose }; S.nose = (y, z) => -N.c * (z / W) ** N.p - N.v * z - (y < N.lo[0] ? (N.lo[0] - y) * N.lo[1] : 0) + (y > N.hi[0] ? (y - N.hi[0]) * N.hi[1] : 0); S.tail = () => 0;
  let B = null; const slab = d.box === 'slab', rail = d.rail ?? 1.115 + lift, fl = d.floor ?? .70 + lift, rowB = i => Array.isArray(i) ? i[4] ?? i[3] : i;
  if (slab) B = {
    x0: bx0, x1: xEnd, side: d.rows.length, blend: .1, hollow: d.rows.length + 2, bot: kf([[bx0, yr], [RX, yr + .02], [xEnd, yr + .06]]),
    lines: [...d.rows.map(([y, i, r]) => ({ y: Array.isArray(y) ? y[3] : y, z: W - rowB(i), r: r ?? .04 })), { y: rail, z: W - (d.boxIn ?? .065), r: .02 }, { y: rail + .007, z: W - .10, r: .008 }, { y: rail - .015, z: W - .108 }, { y: rail - .015, z: 0 }],
    arches: [{ x: RX, y: WR + .01, rx: (d.arch?.[1] || [.435])[0], ry: (d.arch?.[1] || [0, .405])[1], p: d.arch?.[1]?.[2] || 2.4, lip: d.lipR ?? .008 }],
  };
  const { A, B: Bx, C, D } = g, yb = g.yb ?? edge(A) - .004, sw = g.w ?? (pw ? pw(A) : W) - .10, yB = H - (g.dB ?? .115), yC = H - (g.dC ?? .085), yR = H - .058, cA = g.cA ?? A + (g.wrap ? .27 : .15), yt = yB - .042, y0 = yb + (g.sill ?? .04), P = g.P ?? D + .13;
  const GH = {
    rail: [[A, yb], [lerp(A, Bx, .46), lerp(yb, yB, .5)], [Bx, yB], [Bx - .15, H - .075], [C + .20, yR], [C, yC], [lerp(C, D, .7), lerp(yC, yb, .45)], [D, yb]],
    ctr: [[cA, top(cA) - .004], [lerp(cA, Bx + .05, .5), lerp(yb + .05, yB + .045, .5)], [Bx + .05, yB + .045], [Bx - .14, H - .02], [C + .20, H], [C - .03, yC + .04], [lerp(C, D, .8) - .025, lerp(yC, yb, .45)], [D - .02, yb]],
    seg: [2, 5], pow: g.pow || 4, backPow: g.sail, side: (x, y) => sw - Math.max(0, y - yb) * (g.lean ?? .19) - Math.max(0, y - yb - .44) * .25, belt: () => yb - .016, bl: g.bl || { t: .82, a: .18, b: .74, t2: .84 }, ws: g.wrap ? { t: .97, a: .06, b: .92 } : g.ws,
    dlo: [roundPoly([[A - (g.wrap ? .045 : .115), y0], [Bx - (g.wrap ? .05 : .045), yt], [Bx - .13, yt + .035], [P + .06, yt + .045], [P, yt + .005, .05], [P - .01, y0]], .03)].concat(wagon ? [roundPoly([[P - .20, y0 + .03], [P - .19, yt + .03], [D + .22, yt + .02], [D + .14, y0 + .03]], .05)] : []),
    posts: g.vent === 0 ? [] : [[A - (g.wrap ? .25 : .34), y0, Bx - .075, yt + .02, .009]],
  };
  if (g.corner) GH.bl = { t: .97, a: .16, b: .76, t2: .97 }; // wraparound rear glass
  return {
    S, B, GH, FX, RX, WR, xEnd, truck: true,
    prep(M) { if (g.mat) { GH.roofMat = m(M, g.mat); if (g.sideMat !== 0) GH.sideMat = m(M, g.mat); } },
    detail(s0, M, add, bed) {
      const c = { sh: s0, M, add, W: pw ? W : W, H, x0, x1, FX, RX, bed }, F = { ...c, front: true };
      faceOf(s0, 'front', d.front, M, add); run(d.front, F); run(d.side, c); run(d.extra, c);
      if (g.split) add(tubeMesh(GH.ctr.slice(0, 3).map(([x, y]) => V(x + .003, y + .003, 0)), .011, M.rubber, 8)); // two flat panes with a center bar
      const xd = [d.doorX ?? A - .08, P - .055], hz = (d.seamZ ?? hoodZ(FX) + .03);
      for (const s of [1, -1]) {
        for (const x of xd) seam(s0, [[x, yr + .03], [x, lerp(yr, sh(x), .5)], [x, sh(x) - .012]], s, M, add);
        if (d.hoodSeam === 0) continue; const zn = hz * (pw ? pw(x0) : W); topSeam(s0, [[x0 + Math.min(0, S.nose(sh(x0), zn)) - .03, s * zn], [FX, s * hz * (pw ? pw(FX) : W)], [cA + .01, s * hz * (pw ? pw(cA) : W)]], M, add);
      }
      const zw = hz * (pw ? pw(cA) : W); topSeam(s0, Array.from({ length: 13 }, (_, i) => { const z = -zw + 2 * zw * i / 12; return [cA + .01 - .07 * (z / zw) ** 2, z]; }), M, add);
      if (d.box === 'step') { const q = s0.trimmed(x1).filter(([y]) => y <= yb).map(([y, z]) => [z, y]), k = [[0, q[0][1]], ...q, [0, q[q.length - 1][1]]].filter((a, i, l) => !i || Math.hypot(a[0] - l[i - 1][0], a[1] - l[i - 1][1]) > 1e-4); for (const s of [1, -1]) add(new THREE.Mesh(patch(k, [], (z, y) => V(x1 - .003, y, s * z)), dbl(M.paint))); } // painted back of the cab, visible beside a narrow box
      if (d.pontoon) pontoon(d.pontoon, c, d);
      if (slab) slabBox(d, { bed, bx0, x1: xEnd, cr, RX, W, rail, fl, yr }, M, add); else if (d.box === 'step') stepBox(d, { bx0, x1: xEnd, RX, WR, W, rail, fl, yr }, M, add);
      if (wagon) { faceOf(s0, 'rear', d.rear, M, add); run(d.rear, { ...c, front: false }); }
      handle(s0, P + .06, sh(P) - .075, M, add); mirror(s0, A - .14, sh(A) + .02, M, add); tub(M, add, A, wagon ? x1 + .04 : cr + .02, (pw ? pw(A) : W) - (pw ? .135 : .055 + shIn(x1)), yr + .03, yb - .012);
      if (wagon && d.backSeat !== 0) rearSeat(M, add, (P + D) / 2 - .02, .84 + lift, .46);
    },
    inter: { dashX: A - .14, dashY: yb + .035, seatX: Math.max(A - .68, D + .36) + (d.seatDX || 0), seatY: (d.seatY ?? .84) + lift, w: d.interW ?? .42, bench: !wagon, wheelY: yb + .105, wheelR: .21 },
    P: { FX, RX, TF: tf * IN / 2, TR: tr * IN / 2, WR, FY: d.FY ?? .53 + lift, FW: d.FW ?? .43, EX: FX - .28, frame: 'ladder', tireW: d.tireW ?? .10, rimR: d.rimR ?? .19, wheel: d.wheel || 'cap', capMat: d.capMat, lugs: d.lugs || 6, torqueTube: d.torqueTube, radX: Math.min(FX + .46, x0 - .22), bat: d.bat, mc: d.mc, radW: d.pontoon?.radW ?? (pw ? pw(x0) - .13 : .38), radH: pw ? .40 : .46, radY: d.pontoon?.radY ?? Math.min(sh(FX + .4), edge(FX + .4)) - (pw ? .27 : .29), tank: wagon ? { x: RX - .45, y: .60, w: .8, l: .4, h: .2 } : { x: cr + .09, y: 1.0 + lift, w: 1.05, l: .12, h: .34 } },
  };
}
function gate(x, zt, y0, y1, M, add) { for (const s of [1, -1]) line([V(x, y0, s * zt), V(x, y1, s * zt)], .003, M.dark, add); line([V(x, y0 + .005, -zt), V(x, y0 + .005, zt)], .003, M.dark, add); }
/* smooth-sided pickup box */
function slabBox(d, { bed, bx0, x1, cr, RX, W, rail, fl, yr }, M, add) {
  const tp = rail - .015, k = d.rows.length + 2, zi = W - .108, BL = bx0 - x1, cx = (bx0 + x1) / 2;
  const rear = { ...bed, trimmed: x => bed.trimmed(x).slice(0, bed.lineRow(k)).concat([[tp, zi], [tp, 0]]) };
  endFace(rear, 'rear', (d.rear || []).filter(i => i.cut).map(({ cut: q }) => ({ ...q, back: m(M, q.back), wall: m(M, q.wall), trimMat: m(M, q.trimMat) })), M, add);
  run(d.rear, { sh: bed, M, add, W, front: false, x1 }); run(d.bedSide, { sh: bed, M, add, W, x1 }); gate(x1 - .002, d.gateZ ?? W - .13, yr + .10, tp - .005, M, add);
  add(mesh(new THREE.BoxGeometry(BL, .02, zi * 2), M.bedFloor, cx, fl, 0)); for (let i = 0; i < 8; i++) add(mesh(new THREE.BoxGeometry(BL - .04, .008, .012), M.satinChrome, cx, fl + .013, -.77 + i * .22));
  for (const s of [1, -1]) { add(mesh(new THREE.BoxGeometry(BL, tp - fl, .012), M.paint, cx, (tp + fl) / 2, s * (zi - .005))); add(mesh(new RoundedBoxGeometry(.98, .15, .24, 5, .05), M.paint, RX, fl + .17, s * (zi - .118))); add(mesh(new THREE.BoxGeometry(.96, .12, .01), M.paint, RX, fl + .055, s * (zi - .228))); }
  add(mesh(new THREE.BoxGeometry(.025, tp - fl + .02, zi * 2), M.paint, bx0 - .012, (tp + fl) / 2, 0)); add(mesh(new THREE.BoxGeometry(.03, tp - fl, zi * 2 - .03), M.paint, x1 + .018, (tp + fl) / 2, 0));
  for (const x of [bx0 - .004, cr + .004]) add(mesh(new THREE.BoxGeometry(.012, tp - yr, W * 1.84), M.paint, x, (tp + yr) / 2, 0));
}
/* arch section shared by the round fenders: outer side, crown, inner side */
function archPt(t, zc, a, ys, yt, yo, yi, n) {
  const s1 = Math.max(0, ys - yo), s3 = Math.max(0, ys - yi), arc = Math.PI / 2 * (a + (yt - ys)) * .9, k = t * (s1 + arc + s3 || 1);
  if (k < s1) return [zc + a, yo + k]; if (k < s1 + arc) { const [z, y] = se((k - s1) / arc * Math.PI, a, yt - ys, n); return [zc + z, ys + y]; } return [zc - a, ys - (k - s1 - arc)];
}
/* one bolt-on round fender per side. top, width, base: curves along x; z: center line */
function fender(M, add, { xa, xb, top, a, zc, base, inner, cx, WR, R, drop = .12, n = 2.4, mat }) {
  for (const s of [1, -1]) {
    add(mesh(surface((u, v) => { const x = lerp(xa, xb, v), yt = top(x), e = Math.min(1, Math.min(x - xb, xa - x) / .22), ys = yt - drop * Math.max(.15, e), dx = Math.abs(x - cx) / R; let yo = base(x); if (dx < 1) yo = Math.max(yo, WR + R * .96 * Math.sqrt(1 - dx * dx)); const [z, y] = archPt(s > 0 ? u : 1 - u, zc(x), a(x), ys, yt, Math.min(yo, ys - .004), Math.min(ys, inner), n); return V(x, y, s * z); }, 60, 110), mat || M.paint));
    const lip = []; for (let i = 0; i <= 30; i++) { const x = cx + R * Math.cos(Math.PI * i / 30) * .998, dx = Math.abs(x - cx) / R; if (x < xa - .02 && x > xb + .02) lip.push(V(x, Math.max(base(x), WR + R * .96 * Math.sqrt(Math.max(0, 1 - dx * dx))), s * (zc(x) + a(x) - .002))); } add(tubeMesh(lip, .008, M.paint, 8, 0));
  }
}
/* bolt-on fender with a full, rounded nose and tail. z0..z1: inner and outer edge; nose, tail: [plan length, top length, squareness, height the top rounds down to] */
function roundFender(M, add, { xa, xb, z0, z1, top, base, inner, nose, tail, cx, WR, R, drop = .16, n = 2.3 }) {
  const cl = (s, p) => s >= 1 ? 1 : (1 - (1 - Math.max(0, s)) ** p) ** (1 / p), zc = (z0 + z1) / 2, h = (z1 - z0) / 2;
  const width = x => h * Math.min(cl((xa - x) / nose[0], nose[2]), cl((x - xb) / tail[0], tail[2]));
  const crown = x => { const y = top(x), f = cl((xa - x) / nose[1], nose[2]), r = cl((x - xb) / tail[1], tail[2]); return Math.min(nose[3] + (y - nose[3]) * f, tail[3] + (y - tail[3]) * r); };
  const lipY = x => { const d = Math.abs(x - cx) / R; return d < 1 ? Math.max(base(x), WR + R * Math.sqrt(1 - d * d)) : base(x); };
  const arch = Array.from({ length: 41 }, (_, i) => cx + R * Math.cos(Math.PI * i / 40)).concat(cx + R + .0008, cx - R - .0008);
  const xs = Array.from({ length: 121 }, (_, i) => lerp(xa, xb, (1 - Math.cos(Math.PI * i / 120)) / 2)).filter((x, i) => i % 120 === 0 || arch.every(q => Math.abs(q - x) > .006)).concat(arch).sort((a, b) => b - a); // finer steps toward both ends, exact at the wheel opening
  for (const s of [1, -1]) {
    add(mesh(surface((u, v) => { const x = xs[Math.round(v * (xs.length - 1))], a = Math.max(.001, width(x)), yt = crown(x), ys = yt - drop * Math.max(.2, a / h); const k = s > 0 ? u : 1 - u; let z, y; // fixed share of the mesh for the outer side, crown and inner side
      if (k < .25) { z = zc + a; y = lerp(Math.min(lipY(x), ys - .004), ys, k * 4); } else if (k > .85) { z = zc - a; y = lerp(ys, Math.min(ys, inner), (k - .85) / .15); } else { const q = se((k - .25) / .6 * Math.PI, a, yt - ys, n); z = zc + q[0]; y = ys + q[1]; } return V(x, y, s * z); }, 80, xs.length - 1), M.paint));
    const lip = []; for (let i = 0; i <= 36; i++) { const x = cx + R * Math.cos(Math.PI * i / 36) * .999; if (x < xa - .02 && x > xb + .02) lip.push(V(x, lipY(x), s * (zc + width(x) - .003))); } add(tubeMesh(lip, .008, M.paint, 8, 0));
  }
}
/* narrow box with separate rear fenders and steps */
function stepBox(d, { bx0, x1, RX, WR, W, rail, fl, yr }, M, add) {
  const bw = d.boxW ?? .635, L = bx0 - x1, cx = (bx0 + x1) / 2, h = rail - fl, plank = d.woodBed ?? true, F = d.fend || {}, R = F.R || .43;
  add(mesh(new THREE.BoxGeometry(L, .022, bw * 2), plank ? M.wood : M.bedFloor, cx, fl, 0)); for (let i = -3; i <= 3; i++) add(mesh(new THREE.BoxGeometry(L, .008, .018), M.satinChrome, cx, fl + .013, i * bw / 4));
  for (const s of [1, -1]) {
    add(mesh(box3(L, h + .1, .03, .01), M.paint, cx, fl + h / 2 - .05, s * bw)); if (d.railTop) { const r = mesh(box3(L, .022, .075, .008), M.paint, cx, rail + .008, s * (bw + .028)); r.rotation.x = d.railTop === 'angled' ? s * .6 : 0; add(r); }
    else { const r = mesh(new THREE.CapsuleGeometry(.026, L - .03, 6, 16), M.paint, cx, rail + .006, s * (bw + .012)); r.rotation.z = Math.PI / 2; add(r); }
    for (const k of [.05, .5, .95]) add(mesh(new THREE.BoxGeometry(.06, h - .02, .035), M.paint, lerp(bx0, x1, k), fl + h / 2, s * (bw + .02)));
    const xs = RX + R + .13; if (d.pontoon?.round) { add(mesh(new THREE.BoxGeometry(L, fl - .48, .014), M.paint, cx, (fl + .48) / 2, s * bw)); if (s > 0) add(mesh(new THREE.BoxGeometry(.014, fl - .56, bw * 2), M.paint, x1 + .005, (fl + .56) / 2, 0)); add(mesh(box3(bx0 - xs + .12, .09, F.round.z1 - bw - .06, .02), M.paint, (bx0 + xs) / 2 - .04, yr + .02, s * (bw + F.round.z1 - .08) / 2)); add(mesh(new THREE.BoxGeometry(bx0 - xs + .12, .12, .012), M.paint, (bx0 + xs) / 2 - .04, yr + .08, s * bw)); } else if (bx0 - xs > .04) { add(mesh(box3(bx0 - xs + .05, .035, W - bw - .03, .012), M.paint, (bx0 + xs) / 2, yr + .02, s * (bw + W) / 2)); add(mesh(new THREE.BoxGeometry(bx0 - xs + .05, fl - yr, .012), M.paint, (bx0 + xs) / 2, (fl + yr) / 2, s * (bw + .02))); }
  }
  for (const x of [bx0, x1]) add(mesh(box3(.03, h + (x === bx0 ? .06 : 0), bw * 2 + .02, .01), M.paint, x, fl + h / 2 + (x === bx0 ? .02 : 0), 0));
  loop(roundPoly([[-bw * .8, fl + h * .25], [bw * .8, fl + h * .25], [bw * .8, fl + h * .78], [-bw * .8, fl + h * .78]], .03).map(([z, y]) => V(x1 - .016, y, z)), .005, M.paint, add);
  const yt = F.top ?? 1.0, xa = RX + R + .12, xb = RX - R - .15, a = F.a ?? (W - bw) / 2;
  if (F.round) roundFender(M, add, { ...F.round, top: kf(F.round.top), base: kf(F.round.base), cx: RX, WR, R });
  else fender(M, add, { xa, xb, top: kf([[xa, yr + .04], [RX + R * .72, yt - .16], [RX + .1, yt], [RX - .18, yt - .02], [RX - R * .8, yt - .20], [xb, yr + .08]]), a: () => a, zc: () => bw + a - .005, base: () => yr + .02, inner: fl, cx: RX, WR, R });
  if (F.lamp !== 0) for (const s of [1, -1]) { const z = F.lampZ ?? bw + .10, y = F.lampY ?? .80; line([V(x1 + .02, y - .02, s * (bw - .02)), V(x1 - .01, y, s * z)], .009, M.blackPaint, add); const k = mesh(new THREE.CylinderGeometry(.052, .045, .05, 32), M.blackPaint, x1 - .03, y, s * z); k.rotation.z = Math.PI / 2; add(k); const e = mesh(new THREE.CylinderGeometry(.043, .043, .012, 32), M.redLens, x1 - .058, y, s * z); e.rotation.z = Math.PI / 2; add(e); }
  if (d.rearBump !== 0) blade([[x1 - .07, 0], [x1 - .07, .4], [x1 - .06, .74], [x1 - .035, .88]], yr + .08, .11, .03, M, add, d.bumpMat && M[d.bumpMat]);
}
/* early trucks: separate front fenders carrying the headlamps, running boards */
function pontoon(p, c, d) {
  const { M, add, FX, x0 } = c, yr = d.rocker ?? .50, xa = p.xa ?? x0 + .02, xb = p.xb ?? d.roof.A - .02, top = kf(p.top), a = p.a && kf(p.a), z = p.z && kf(p.z), WR = d.WR || .365, R = p.R || .43;
  if (p.round) roundFender(M, add, { ...p.round, top, base: kf(p.base), inner: p.inner ?? .62, cx: FX, WR, R });
  else fender(M, add, { xa, xb, top, a, zc: z, base: kf(p.base || [[xa, .56], [FX, .52], [xb, yr]]), inner: p.inner ?? .62, cx: FX, WR, R, drop: p.drop ?? .12, n: p.n || 2.4 });
  if (p.apron) { const [ax, y0, y1, z0, z1] = p.apron; for (const s of [1, -1]) add(mesh(box3(.03, y1 - y0, z1 - z0, .012), M.paint, ax, (y0 + y1) / 2, s * (z0 + z1) / 2)); }
  for (const s of [1, -1]) {
    const [lx, ly, lz, r] = p.lamp; if (p.round) { if (s > 0) headlamp({ front: () => lx }, lz, ly, r, .004, M, add); }
    const b = mesh(new THREE.CylinderGeometry(r + .018, r * .55, .15, 44, 1, !!p.round), M.paint); b.rotation.z = -Math.PI / 2; b.position.set(lx - .075, ly, s * lz); add(b); if (!p.round) {
    const rg = mesh(new THREE.TorusGeometry(r + .006, .011, 12, 48), M.chrome); rg.rotation.y = Math.PI / 2; rg.position.set(lx + .002, ly, s * lz); add(rg); const l = mesh(new THREE.SphereGeometry(r, 36, 12, 0, Math.PI * 2, 0, .7), M.lens); l.rotation.z = -Math.PI / 2; l.scale.set(1.5, .5, 1.5); l.position.set(lx - r * .36, ly, s * lz); add(l); const k = mesh(new THREE.CylinderGeometry(r, r, .01, 36), M.satinChrome); k.rotation.z = Math.PI / 2; k.position.set(lx - .012, ly, s * lz); add(k); }
    if (p.boards !== 0) { const xe = d.roof.D - .02; if (p.board) { const [a0, a1, y, w0, w1] = p.board; add(mesh(box3(a0 - a1, .05, w1 - w0, .014), M.blackPaint, (a0 + a1) / 2, y, s * (w0 + w1) / 2)); for (let i = 0; i < 6; i++) add(mesh(new THREE.BoxGeometry(a0 - a1 - .06, .006, .010), M.rubber, (a0 + a1) / 2, y + .027, s * lerp(w0 + .06, w1 - .03, i / 5))); } // ribbed step, below the door
      else add(mesh(box3(xb - xe + .1, .032, .25, .012), M.blackPaint, (xb + xe) / 2 + .04, yr + .005, s * (p.boardZ ?? .84))); }
  }
}
