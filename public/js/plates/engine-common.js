/* Shared generator for full-engine exploded plates (Plates 1-x): pushrod V8s and inline sixes.
   One config per engine family gives the sourced sizes (bore, stroke, bore spacing, deck where known) and the layout
   (bank count, rocker style, cam drive, oil pump and distributor position). Everything else is drawn in proportion.
   Frame (inches): crank centerline on +x, the FRONT of the engine is -x, +y up. Driver (left) side is +z.
   Each bank has its own frame: s runs up the cylinder axis from the crank centerline, t runs across the bank. */
import * as THREE from 'three';
import { V, lathe, coil, tubeMesh, hexGeo, mesh, grp } from '../core.js';

const D2R = Math.PI / 180;

/* ---------- small geometry helpers ---------- */
const cylX = (r, x0, x1, m, seg = 28) => { const o = mesh(new THREE.CylinderGeometry(r, r, x1 - x0, seg), m); o.rotation.z = Math.PI / 2; o.position.x = (x0 + x1) / 2; return o; };
const between = (p1, p2, r, m, seg = 14) => { // round bar from p1 to p2
  const d = p2.clone().sub(p1), o = mesh(new THREE.CylinderGeometry(r, r, d.length(), seg), m);
  o.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); o.position.copy(p1).addScaledVector(d, .5); return o;
};
const barBox = (p1, p2, w, t, m) => { // flat bar (width w across x, thickness t) from p1 to p2
  const d = p2.clone().sub(p1), o = mesh(new THREE.BoxGeometry(t, d.length(), w), m);
  o.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); o.position.copy(p1).addScaledVector(d, .5); return o;
};
/* a closed (z, y) outline extruded along x from x0 to x1 */
function extrudeX(pts, x0, x1, m, curve = 12) {
  const s = new THREE.Shape(); pts.forEach(([z, y], i) => i ? s.lineTo(z, y) : s.moveTo(z, y)); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: x1 - x0, bevelEnabled: false, curveSegments: curve });
  g.rotateY(-Math.PI / 2); g.translate(x1, 0, 0); // shape (u, v, depth) -> (x1 - depth, v, u)
  return mesh(g, m);
}
function gearGeo(r, n, w) { // spur gear / sprocket, axis z, centered
  const s = new THREE.Shape(), td = Math.min(.18, r * .08), P = (a, rr) => [Math.cos(a) * rr, Math.sin(a) * rr];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, da = Math.PI * 2 / n; [P(a, r - td), P(a + da * .25, r + td), P(a + da * .45, r + td), P(a + da * .7, r - td)].forEach(([x, y], j) => i === 0 && j === 0 ? s.moveTo(x, y) : s.lineTo(x, y)); }
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false, curveSegments: 6 }); g.translate(0, 0, -w / 2); return g;
}
const gearX = (r, n, w, m, x, y, z) => { const g = gearGeo(r, n, w); g.rotateY(Math.PI / 2); return mesh(g, m, x, y, z); };
/* belt/chain/cover outline around two circles on the same vertical line (crank below, cam above), as (z, y) points */
function hull2(yc, r1, r2, n = 20) {
  const out = [];
  for (let i = 0; i <= n; i++) { const a = Math.PI / 2 - Math.PI * i / n; out.push([Math.sin(a) * r2, yc + Math.cos(a) * r2]); } // upper circle: +z over the top to -z
  for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 - Math.PI * i / n; out.push([Math.sin(a) * r1, Math.cos(a) * r1]); } // lower circle: -z under the bottom to +z
  return out;
}

/* bank frame: a = cylinder axis, nz = x cross a, o = +1 when nz points outboard */
function bank(angDeg, o) {
  const an = angDeg * D2R, a = V(0, Math.cos(an), Math.sin(an)), nz = V(1, 0, 0).cross(a);
  const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(1, 0, 0), a, nz));
  return { a, nz, q, o, P: (s, t, x = 0) => V(x, 0, 0).addScaledVector(a, s).addScaledVector(nz, t) };
}
const place = (obj, F, s, t, x) => { obj.quaternion.copy(F.q); obj.position.copy(F.P(s, t, x)); return obj; };
const zy = p => [p.z, p.y];

/* ---------- layout from config ---------- */
export function layout(c) {
  const V8 = c.layout === 'V8';
  const r = c.stroke / 2, D = r + c.rod + c.ch; // deck height = crank throw + rod + piston compression height
  const w = c.bore / 2 + .8; // half width of a bank
  const banks = V8 ? { L: bank(45, 1), R: bank(-45, -1) } : { C: bank(0, 1) };
  const nPer = V8 ? 4 : 6;
  // cylinders: V8 pairs share a crankpin and are staggered along x; the bank that leads carries cylinder 1
  const cyl = [];
  const pinAng = V8 ? [0, 90, 270, 180] : [0, 120, 240, 240, 120, 0];
  for (let k = 0; k < nPer; k++) {
    const px = (k - (nPer - 1) / 2) * c.bs;
    if (V8) { const lead = c.leftForward ? 'L' : 'R', trail = lead === 'L' ? 'R' : 'L';
      cyl.push({ b: lead, x: px - c.stagger / 2, pin: k, px }, { b: trail, x: px + c.stagger / 2, pin: k, px }); }
    else cyl.push({ b: 'C', x: px, pin: k, px });
  }
  const xs = cyl.map(q => q.x), xF = Math.min(...xs) - c.bs / 2 - .7, xR = Math.max(...xs) + c.bs / 2 + .7;
  const H = c.headH || 3.6; // head thickness along the bore axis (proportional)
  const sT = D + .06 + H; // head top
  const cam = V8 ? V(0, c.camY || 4.1, 0) : V(0, 2.1, 2.8); // cam centerline (z, y) position
  const pr = V8 ? (F => -F.o) : (() => 1); // which side of the bank the pushrods sit on (V8: valley side)
  return { V8, r, D, w, banks, nPer, cyl, pinAng, xF, xR, H, sT, cam, pr, rail: V8 ? -1.0 : -3.0 };
}

/* ---------- geometry ---------- */
export function buildEngine(c, m) {
  const Lr = layout(c), { V8, r, D, w, banks, cyl, pinAng, xF, xR, H, sT, cam, rail } = Lr;
  const G = {}; const add = (id, ...o) => { const g = G[id] || (G[id] = new THREE.Group()); o.forEach(x => x && g.add(x)); return g; };
  const len = xR - xF, xm = (xF + xR) / 2;
  const bk = id => V8 ? id : id.replace(/[LR]$/, '');

  /* block */
  if (V8) {
    const L = banks.L, R = banks.R;
    const half = F => [F.P(3.0, w * F.o), F.P(D, w * F.o), F.P(D, -w * F.o), F.P(D - 4.2, -w * F.o)];
    const hl = half(L), hr = half(R);
    const pts = [[hl[0].z, rail], ...hl.map(zy), ...[...hr].reverse().map(zy), [hr[0].z, rail]];
    add('block', extrudeX(pts, xF, xR, m.iron));
    Lr.valleyY = hl[3].y; Lr.railZ = hl[0].z;
  } else {
    const pts = [[-w - .7, rail], [w + 1.7, rail], [w + 1.7, D - 1.3], [w, D], [-w, D], [-w - .7, D - 1.3]];
    add('block', extrudeX(pts, xF, xR, m.iron));
    Lr.railZ = w + 1.2;
  }
  // bellhousing flange at the rear, bore openings on each deck
  add('block', mesh(new THREE.BoxGeometry(.6, V8 ? 12 : 11, V8 ? 2 * Lr.railZ + 3 : 2 * w + 6), m.iron, xR - .3, V8 ? 3.5 : 2.5, V8 ? 0 : .5));
  for (const q of cyl) { const F = banks[q.b];
    add('block', place(mesh(new THREE.CylinderGeometry(c.bore / 2, c.bore / 2, .06, 40), m.dark), F, D + .01, 0, q.x));
    add('block', place(mesh(lathe([[c.bore / 2, -.03], [c.bore / 2 + .12, -.03], [c.bore / 2 + .12, .03], [c.bore / 2, .03]], 40), m.steel), F, D + .02, 0, q.x)); }

  /* per bank: head gasket, head, valve springs, rockers, pushrods, lifters, valve cover */
  for (const [bkey, F] of Object.entries(banks)) {
    const sfx = V8 ? bkey : '', o = F.o, prs = Lr.pr(F);
    const mine = cyl.filter(q => q.b === bkey);
    const hx0 = Math.min(...mine.map(q => q.x)) - c.bs / 2 - .2, hx1 = Math.max(...mine.map(q => q.x)) + c.bs / 2 + .2, hl = hx1 - hx0, hc = (hx0 + hx1) / 2;
    add('hg' + sfx, place(mesh(new THREE.BoxGeometry(hl, .06, 2 * w), m.dark), F, D + .03, 0, hc));
    const head = add('hd' + sfx, place(mesh(new THREE.BoxGeometry(hl, H, 2 * w + .4), m.iron), F, D + .06 + H / 2, 0, hc));
    // port faces: exhaust outboard (V8) / manifold side (six); a raised rail for the valve cover
    for (const q of mine) {
      head.add(place(mesh(new THREE.BoxGeometry(1.5, 1.1, .5), m.iron), F, D + .06 + H * .45, (V8 ? o : 1) * (w + .4), q.x));
      if (V8) head.add(place(mesh(new THREE.BoxGeometry(1.2, 1.3, .4), m.iron), F, D + .06 + H * .6, -o * (w + .35), q.x));
    }
    head.add(place(mesh(new THREE.BoxGeometry(hl - .2, .35, 2 * w + .2), m.iron), F, sT + .17, 0, hc));
    const tv = -prs * .45, tp = prs * 1.35, tm = (tv + tp) / 2; // valve tip, pushrod seat, rocker pivot (across the bank)
    const top = sT + .35;
    const camF = c.camLobeR || 1.05;
    for (const q of mine) for (const dx of [-.85, .85]) {
      const xv = q.x + dx;
      head.add(coil(F.P(top, tv, xv), F.P(top + 1.6, tv, xv), .55, 6, .07, m.spring));
      head.add(between(F.P(top - .2, tv, xv), F.P(top + 1.85, tv, xv), .17, m.steel, 10));
      // rocker arm
      const rk = 'rk' + sfx;
      if (c.rockers === 'stud') {
        add(rk, between(F.P(top - .3, tm, xv), F.P(top + 2.9, tm, xv), .17, m.steel, 10));
        add(rk, place(mesh(new THREE.BoxGeometry(.55, .45, Math.abs(tp - tv) + .7), m.steel), F, top + 2.05, tm, xv));
        add(rk, place(mesh(new THREE.SphereGeometry(.33, 14, 10), m.steel), F, top + 2.4, tm, xv));
        add(rk, place(mesh(hexGeo(.62, .4), m.steel), F, top + 2.75, tm, xv));
      } else add(rk, place(mesh(new THREE.BoxGeometry(.55, .5, Math.abs(tp - tv) + .7), m.steel), F, top + 2.05, tm, xv));
      // pushrod from the rocker seat to the lifter, lifter riding on the cam
      const T = F.P(top + 1.85, tp, xv), C = V(xv, cam.y, cam.z), u = T.clone().sub(C); u.x = 0; u.normalize();
      const l0 = C.clone().addScaledVector(u, camF), l1 = C.clone().addScaledVector(u, camF + 2.3);
      add('lf' + sfx, between(l0, l1, .42, m.steel, 20), between(l1.clone().addScaledVector(u, -.05), l1.clone().addScaledVector(u, .08), .3, m.dark, 16));
      add('pr' + sfx, between(l1.clone().addScaledVector(u, -.15), T, .16, m.steel, 8));
    }
    if (c.rockers === 'shaft') { // one shaft per head on stands
      const sh = place(mesh(new THREE.CylinderGeometry(.42, .42, hl - .6, 18), m.steel), F, top + 2.05, tm, hc); sh.rotateZ(Math.PI / 2); add('rk' + sfx, sh); // shaft runs along x
      for (let i = 0; i < mine.length + 1; i += V8 ? 1 : 2) {
        const x = hx0 + .5 + i * (hl - 1) / mine.length;
        add('rk' + sfx, place(mesh(new THREE.BoxGeometry(.8, 1.9, 1.1), m.iron), F, top + 1.05, tm, x));
      }
    }
    // valve cover (stamped)
    const vc = add('vc' + sfx, place(mesh(new THREE.BoxGeometry(hl - .3, 3.0, 2 * w + .3), m.steel), F, sT + .35 + 1.5, 0, hc));
    vc.add(place(mesh(new THREE.BoxGeometry(hl + .1, .22, 2 * w + .7), m.steel), F, sT + .46, 0, hc));
    vc.add(place(mesh(new THREE.CylinderGeometry(.55, .55, .6, 18), m.steel), F, sT + 3.9, o * .8 * (V8 ? 1 : 0), hc + hl * .3));
    Lr['hd' + sfx] = { hx0, hx1, hc, hl };
  }

  /* manifolds */
  if (V8) {
    const L = banks.L, R = banks.R;
    const face = F => [F.P(D - .3, -F.o * (w + .25)), F.P(sT - .2, -F.o * (w + .25))];
    const [l1, l2] = face(L), [r1, r2] = face(R), topY = l2.y + 1.0;
    const pts = [zy(l1), zy(l2), [l2.z * .5, topY], [r2.z * .5, topY], zy(r2), zy(r1), [r1.z * .35, Lr.valleyY + .3], [l1.z * .35, Lr.valleyY + .3]];
    const ix0 = xF + 1.0, ix1 = xR - 1.4;
    add('intake', extrudeX(pts, ix0, ix1, m.iron), mesh(new THREE.BoxGeometry(5.4, .7, 5.4), m.iron, xm, topY + .35, 0),
      mesh(new THREE.BoxGeometry(1.8, 1.2, 2.2), m.iron, ix0 + .6, topY - .2, 0)); // carb pad, water outlet
    Lr.intakeTop = topY + .7;
    for (const [k, F] of Object.entries(banks)) {
      const hd = Lr['hd' + k], g = [];
      g.push(place(mesh(new THREE.BoxGeometry(hd.hl - 1.2, 1.5, 1.4), m.iron), F, D + .06 + H * .45, F.o * (w + 1.35), hd.hc));
      const out = F.P(D + .06 + H * .45, F.o * (w + 1.35), hd.hc + (c.exOut || 0));
      g.push(between(out, out.clone().add(V(0, -3.2, F.o > 0 ? .8 : -.8)), .9, m.iron, 18));
      add('ex' + k, ...g);
    }
  } else {
    const F = banks.C, hd = Lr.hd;
    const mz = w + 1.25;
    add('mani', mesh(new THREE.BoxGeometry(hd.hl - 1.5, 1.7, 1.6), m.iron, hd.hc, D + H * .4, mz), // exhaust log
      mesh(new THREE.BoxGeometry(hd.hl - 3.5, 1.2, 1.3), m.iron, hd.hc, D + H * .4 + 1.5, mz + .4), // intake log above it
      mesh(new THREE.BoxGeometry(3.2, .5, 3.2), m.iron, hd.hc, D + H * .4 + 2.4, mz + .4), // carb flange
      between(V(hd.hc + 1.5, D + H * .4 - .8, mz), V(hd.hc + 2.5, D + H * .4 - 4.5, mz + .4), .95, m.iron, 18));
    add('side', mesh(new THREE.BoxGeometry(len - 6, D - 3.5, .12), m.steel, xm, (D - 3.5) / 2 + 1.0, w + 1.76));
  }

  /* distributor (drives the oil pump) */
  const dz = V8 ? 0 : w + 3.0, dx = c.dist === 'front' ? xF + 1.6 : c.dist === 'side' ? xm + .5 : xR - 1.0;
  const dy0 = V8 ? Lr.valleyY - 1.0 : 1.0, dy1 = V8 ? Lr.intakeTop + 1.2 : D - 3.0;
  add('dist', between(V(dx, dy0, dz), V(dx, dy1, dz), .55, m.steel, 18), mesh(lathe([[0, dy1], [2.2, dy1], [2.4, dy1 + .9], [2.0, dy1 + 2.0], [0, dy1 + 2.3]], 32), m.dark, dx, 0, dz));

  /* timing: chain and sprockets (V8) or gears (six); cover; balancer */
  const xT = xF - .7, rC = 1.2, rK = V8 ? 2.4 : 2.3;
  const camAxisY = cam.y, camAxisZ = cam.z;
  if (c.camDrive === 'chain') {
    add('tset', gearX(rC, 20, .7, m.steel, xT, 0, 0), gearX(rK, 40, .6, m.steel, xT, camAxisY, 0));
    const loop = hull2(camAxisY, rC + .22, rK + .22, 16).map(([z, y]) => V(xT, y, z));
    add('tset', new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(loop, true), 160, .14, 6, true), m.dark));
  } else {
    add('tset', gearX(rC, 23, .9, m.steel, xT, 0, 0), gearX(rK, 46, .9, m.lining, xT, camAxisY, camAxisZ));
  }
  { let pts;
    if (V8) pts = hull2(camAxisY, rC + 1.5, rK + 1.1, 16);
    else { const d = V(0, camAxisY, camAxisZ), n = d.clone().normalize(); pts = [];
      for (let i = 0; i <= 16; i++) { const a = Math.atan2(n.z, n.y) - Math.PI / 2 - Math.PI * i / 16; pts.push([Math.sin(a) * (rC + 1.4), Math.cos(a) * (rC + 1.4)]); }
      for (let i = 0; i <= 16; i++) { const a = Math.atan2(n.z, n.y) + Math.PI / 2 - Math.PI * i / 16; pts.push([camAxisZ + Math.sin(a) * (rK + 1.0), camAxisY + Math.cos(a) * (rK + 1.0)]); } }
    add('tcov', extrudeX(pts, xF - 1.7, xF - .05, m.steel));
    add('tcov', cylX(1.1, xF - 2.1, xF - 1.7, m.steel, 24)); // seal boss
  }
  add('bal', cylX(V8 ? 3.4 : 3.1, xF - 4.0, xF - 2.5, m.iron, 48), cylX(1.0, xF - 4.6, xF - 2.2, m.steel, 24), cylX(V8 ? 3.45 : 3.15, xF - 3.35, xF - 3.15, m.dark, 48));

  /* camshaft */
  { const cg = [cylX(.45, xF - .3, xR - .9, m.steel, 18)];
    const jn = V8 ? 5 : 4; for (let i = 0; i < jn; i++) { const x = xF + .6 + i * (len - 2.2) / (jn - 1); cg.push(cylX(1.0, x - .5, x + .5, m.steel, 28)); }
    cyl.forEach((q, i) => { for (const dx of [-.85, .85]) { const lb = mesh(new THREE.CylinderGeometry(.75, .75, .55, 20), m.steel); lb.rotation.z = Math.PI / 2; lb.position.set(q.x + dx, 0, 0);
      lb.scale.set(1, 1, 1.35); lb.rotation.x = (i * 47 + dx * 30) * D2R; cg.push(lb); } });
    if (c.dist !== 'side') cg.push(gearX(.75, 14, .7, m.steel, c.dist === 'front' ? xF + 1.6 : xR - 1.0, 0, 0));
    cg.forEach(o => { o.position.y += camAxisY; o.position.z += camAxisZ; });
    add('cam', ...cg); }

  /* crankshaft: mains, pins, webs with counterweights, snout, rear flange */
  { const g = [], pinHalf = V8 ? (c.stagger + .9) / 2 : .6, wt = .62, rcw = r + 1.6;
    const pins = [...new Set(cyl.map(q => q.pin))].map(k => ({ k, x: cyl.find(q => q.pin === k).px, th: pinAng[k] * D2R }));
    const web = (th, x0) => { const pc = [Math.sin(th) * r, Math.cos(th) * r], pts = [];
      for (let i = 0; i <= 10; i++) { const a = th + Math.PI / 2 - Math.PI * i / 10; pts.push([pc[0] + Math.sin(a) * 1.35, pc[1] + Math.cos(a) * 1.35]); }
      for (let i = 0; i <= 14; i++) { const a = th - 105 * D2R - 150 * D2R * i / 14; pts.push([Math.sin(a) * rcw, Math.cos(a) * rcw]); }
      return extrudeX(pts, x0, x0 + wt, m.steel); };
    let prevEnd = xF + .1;
    pins.forEach((p, i) => {
      const a0 = p.x - pinHalf - wt, a1 = p.x + pinHalf;
      g.push(cylX(1.2, prevEnd, a0, m.steel), web(p.th, a0), web(p.th, a1));
      const pc = cylX(1.05, p.x - pinHalf, p.x + pinHalf, m.steel); pc.position.y = Math.cos(p.th) * r; pc.position.z = Math.sin(p.th) * r; g.push(pc);
      prevEnd = a1 + wt;
    });
    g.push(cylX(1.2, prevEnd, xR - .1, m.steel), cylX(2.3, xR - .1, xR + .5, m.steel, 40), cylX(.75, xF - 4.4, xF + .1, m.steel, 20));
    add('crank', ...g);
    Lr.pins = pins; }

  /* pistons and rods, per bank */
  for (const q of cyl) {
    const F = banks[q.b], th = pinAng[q.pin] * D2R, pin = V(q.x, Math.cos(th) * r, Math.sin(th) * r), pd = V(0, pin.y, pin.z);
    const along = pd.dot(F.a), perp2 = pd.lengthSq() - along * along, s = along + Math.sqrt(c.rod * c.rod - perp2);
    const pp = F.P(s, 0, q.x), id = 'pis' + (V8 ? q.b : '');
    const pist = place(mesh(lathe([[0, c.ch], [c.bore / 2 - .03, c.ch], [c.bore / 2 - .02, c.ch - .05], [c.bore / 2 - .02, -1.3], [c.bore / 2 - .2, -1.45], [0, -1.45]], 40), m.chrome), F, s, 0, q.x);
    for (const k of [.25, .5, .75]) pist.add(mesh(lathe([[c.bore / 2 - .01, c.ch - k - .05], [c.bore / 2 + .005, c.ch - k - .05], [c.bore / 2 + .005, c.ch - k], [c.bore / 2 - .01, c.ch - k]], 40), m.dark));
    const big = cylX(1.45, q.x - .45, q.x + .45, m.steel, 24); big.position.y = pin.y; big.position.z = pin.z;
    const dip = c.dippers ? mesh(new THREE.BoxGeometry(.35, 1.1, .5), m.steel, q.x, pin.y - 1.9, pin.z) : null; // oil dipper on the rod cap (splash-fed rods)
    add(id, pist, barBox(pin, pp, .75, .55, m.steel), big, dip, between(pp.clone().add(V(-.95, 0, 0)), pp.clone().add(V(.95, 0, 0)), .42, m.steel, 14));
  }

  /* main bearing caps (with bolts) */
  { const mainsX = c.mainsAt(Lr); for (const x of mainsX) add('caps', mesh(new THREE.BoxGeometry(.95, 1.5, 5.0), m.iron, x, -1.7, 0), mesh(hexGeo(.6, .4), m.steel, x, -2.65, 1.7), mesh(hexGeo(.6, .4), m.steel, x, -2.65, -1.7));
    Lr.mainsX = mainsX; }

  /* oil pan and oil pump with pickup */
  { const pz = Lr.railZ + .4, sump = c.sumpFront ? [xF + .6, xF + len * .42] : [xF + len * .52, xR - .6];
    add('pan', extrudeX([[-pz, rail], [pz, rail], [pz, rail - 3.4], [-pz, rail - 3.4]], xF + .3, xR - .3, m.steel),
      extrudeX([[-pz + .6, rail - 3.3], [pz - .6, rail - 3.3], [pz - .9, rail - (V8 ? 7.2 : 6.4)], [-pz + .9, rail - (V8 ? 7.2 : 6.4)]], sump[0], sump[1], m.steel),
      extrudeX([[-pz - .5, rail + .1], [pz + .5, rail + .1], [pz + .5, rail - .12], [-pz - .5, rail - .12]], xF + .1, xR - .1, m.steel));
    const sy = rail - (V8 ? 6.6 : 5.8), sx = (sump[0] + sump[1]) / 2;
    if (c.pump === 'ext') { // external pump on the outside of the block, low at the front (e.g. Chrysler B/RB), with a spin-on filter
      const ex = xF + 2.6, ey = rail + 1.4, ez = -(Lr.railZ + 1.3);
      add('pump', mesh(new THREE.BoxGeometry(2.6, 2.4, 1.6), m.iron, ex, ey, ez), cylX(.5, ex - .2, ex + .2, m.steel, 12),
        mesh(new THREE.CylinderGeometry(1.6, 1.6, 4.2, 28), m.dark, ex, ey - 3.0, ez - .4),
        tubeMesh([V(ex + .6, ey - .8, ez + .9), V(sx, rail - 2, -Lr.railZ * .4), V(sx, sy + .5, 0)], .3, m.steel, 10),
        mesh(new THREE.CylinderGeometry(1.5, 1.5, .5, 28), m.steel, sx, sy, 0));
    } else {
      const px = c.pump === 'front' ? Lr.mainsX[0] + 1.6 : c.pump === 'dist' ? dx : Lr.mainsX.at(-1), pzz = V8 ? 0 : 1.8, py = V8 ? -3.4 : -3.3;
      add('pump', mesh(new THREE.BoxGeometry(2.4, 2.0, 2.6), m.iron, px, py, pzz), tubeMesh([V(px, py - 1, pzz + .6), V(px + (sx - px) * .5, sy + 1.2, pzz * .5 + .4), V(sx, sy + .5, 0)], .3, m.steel, 10),
        mesh(new THREE.CylinderGeometry(1.5, 1.5, .5, 28), m.steel, sx, sy, 0));
    }
    Lr.sumpX = sx; }

  /* context: engine stand mounting plate at the rear (ghosted) */
  const ctx = new THREE.Group();
  ctx.add(mesh(new THREE.BoxGeometry(.5, 6, 6), m.ghost, xR + 3.0, 2.5, 0), cylX(1.2, xR + 3.25, xR + 9, m.ghost, 20));
  return { G, ctx, L: Lr };
}

/* ---------- parts, steps and view, generated from the layout. Plates override wording with c.text[id] ---------- */
export function engineDef(c) {
  const Lr = layout(c), { V8, banks } = Lr;
  const A = (F, d, extra = [0, 0, 0]) => [F.a.x * d + extra[0], F.a.y * d + extra[1], F.a.z * d + extra[2]];
  const N = (F, d, dy = 0) => { const n = F.nz.clone().multiplyScalar(F.o); return [0, n.y * d + dy, n.z * d]; };
  const side = k => k === 'L' ? 'left (driver) bank' : 'right (passenger) bank';
  const P = [];
  const T = (id, o) => ({ ...o, ...(c.text && c.text[id] || {}), id });
  const BK = V8 ? ['L', 'R'] : [''];
  const Fb = k => V8 ? banks[k] : banks.C;

  P.push(T('dist', { name: 'Distributor', qty: 1, cls: 'steel', step: 1, ex: V8 ? [c.dist === 'front' ? -7 : 7, 12, 0] : [0, -2, 8], what: 'Fires the plugs in order. Its shaft also drives the oil pump.', check: 'Mark the rotor position and the housing before pulling it so the timing goes back close.' }));
  if (V8) for (const k of BK) P.push(T('ex' + k, { name: `Exhaust manifold, ${side(k)}`, qty: 1, cls: 'iron', step: 1, ex: N(banks[k], 7, -2), what: 'Cast manifold that collects the exhaust from one bank.', check: 'Look for cracks between the ports. Studs and bolts here often break: soak them first.' }));
  else P.push(T('mani', { name: 'Intake and exhaust manifold', qty: 1, cls: 'iron', step: 1, ex: [0, 0, 9], what: 'Intake and exhaust manifolds bolted together on the side of the head.', check: 'Check the joint between the two and the head face for warp and cracks.' }));
  if (V8) P.push(T('intake', { name: 'Intake manifold', qty: 1, cls: 'iron', step: 2, ex: [0, 14, 0], what: 'Carries the fuel and air from the carburetor to the intake ports of both heads.', check: 'Clean the gasket faces flat. Check the water passages and the carb pad for cracks.' }));
  for (const k of BK) {
    const F = Fb(k), sd = V8 ? `, ${side(k)}` : '';
    P.push(T('vc' + k, { name: 'Valve cover' + sd, qty: 1, cls: 'steel', step: V8 ? 3 : 2, ex: A(F, V8 ? 21 : 17), what: 'Stamped cover that keeps oil in around the rocker arms.', check: 'Straighten bent flanges at the bolt holes so the new gasket seals.' }));
    if (!V8) P.push(T('side', { name: 'Pushrod side cover', qty: 1, cls: 'steel', step: 2, ex: [0, -1, 13], what: 'Cover over the pushrod and lifter area on the side of the block.', check: 'Fit a new gasket. Straighten the flange if it is bent.' }));
    P.push(T('rk' + k, { name: (c.rockers === 'shaft' ? 'Rocker shaft assembly' : 'Rocker arms, balls and nuts') + sd, qty: c.rockers === 'shaft' ? 1 : (V8 ? 8 : 12), cls: 'steel', step: V8 ? 4 : 3, ex: A(F, V8 ? 16.5 : 13), what: c.rockers === 'shaft' ? 'Rocker arms riding on a hollow shaft bolted to the head on stands.' : 'Each rocker pivots on a ball held by a nut on a stud pressed or screwed into the head.', check: c.rockers === 'shaft' ? 'Keep the assembly together and note which end faces front.' : 'Keep every rocker and ball with its own valve; they wear in as a pair.' }));
    P.push(T('pr' + k, { name: 'Pushrods' + sd, qty: V8 ? 8 : 12, cls: 'steel', step: V8 ? 4 : 3, ex: A(F, V8 ? 12 : 10, V8 ? [0, 0, 0] : [0, 0, 1.5]), what: 'Steel rods that carry the cam lift from each lifter up to its rocker.', check: 'Roll each on glass: a bent pushrod rocks. Keep them in order.' }));
    P.push(T('hd' + k, { name: 'Cylinder head' + sd, qty: 1, cls: 'iron', step: V8 ? 5 : 4, ex: A(F, V8 ? 9 : 7), what: 'Cast-iron head with the valves, springs and combustion chambers.', check: 'Check the deck face for warp with a straightedge and look for cracks between the valve seats.' }));
    P.push(T('hg' + k, { name: 'Head gasket' + sd, qty: 1, cls: 'dark', step: V8 ? 5 : 4, ex: A(F, V8 ? 4.5 : 3.6), what: 'Seals the head to the block around the bores, water and oil passages.', check: 'Always replace. Read the old one: a burned section between bores points to a warped head or block.' }));
    P.push(T('lf' + k, { name: 'Valve lifters' + sd, qty: V8 ? 8 : 12, cls: 'steel', step: V8 ? 6 : 5, ex: V8 ? A(F, 6) : [0, 1.5, 8], what: 'Followers riding on the cam lobes that push the pushrods up.', check: 'Keep them in order if the cam is staying. New cam means new lifters.' }));
  }
  P.push(T('bal', { name: c.balName || 'Harmonic balancer', qty: 1, cls: 'iron', step: V8 ? 7 : 6, ex: [-16, 0, 0], what: 'Weighted damper on the crank nose that soaks up crank twist. The timing marks are on its rim.', check: 'Use a puller that bolts to the hub, never jaws on the outer ring. A slipped outer ring puts the timing mark in the wrong place.' }));
  P.push(T('tcov', { name: c.camDrive === 'chain' ? 'Timing chain cover' : 'Timing gear cover', qty: 1, cls: 'steel', step: V8 ? 7 : 6, ex: [-11, 0, 0], what: 'Covers the cam drive and holds the front crank seal.', check: 'Replace the front seal and gasket.' }));
  P.push(T('tset', { name: c.camDrive === 'chain' ? 'Timing chain and sprockets' : 'Timing gears (crank and cam)', qty: 1, cls: 'steel', step: V8 ? 8 : 7, ex: [-6, 0, 0], what: c.camDrive === 'chain' ? 'Chain that turns the cam at half crank speed.' : 'Steel crank gear meshing with the cam gear, turning the cam at half crank speed.', check: c.camDrive === 'chain' ? 'Line up the dots before removal. A chain that is slack on the cam sprocket is stretched: replace the set.' : 'Line up the marks on both gears before removal. Check the cam gear teeth for chips.' }));
  P.push(T('cam', { name: 'Camshaft', qty: 1, cls: 'steel', step: V8 ? 9 : 8, ex: V8 ? [-13, 8, 0] : [-15, 5, 3], what: 'Opens each valve through its lifter, pushrod and rocker.', check: 'Slide it out the front slowly, turning as you go, so the lobes do not nick the cam bearings.' }));
  P.push(T('pan', { name: 'Oil pan', qty: 1, cls: 'steel', step: V8 ? 10 : 9, ex: [0, -18, 0], what: 'Holds the engine oil under the crank.', check: 'Clean out sludge and look at what is in it: bearing material or bronze glitter tells you what wore.' }));
  P.push(T('pump', { name: 'Oil pump and pickup', qty: 1, cls: 'iron', step: V8 ? 10 : 9, ex: [0, -13, 0], what: 'Gear pump driven from the distributor shaft. The pickup draws oil from the sump through a screen.', check: 'Replace the pump in a rebuild; it is cheap insurance. Clean or replace the screen.' }));
  for (const k of BK) {
    const F = Fb(k), sd = V8 ? `, ${side(k)}` : '';
    P.push(T('pis' + k, { name: 'Piston and rod assemblies' + sd, qty: V8 ? 4 : 6, cls: 'chrome', step: V8 ? 11 : 10, ex: A(F, V8 ? 5.5 : 5.5), what: 'Pistons with rings, pins and connecting rods. Each rod cap carries a bearing shell.', check: 'Ridge-ream the bore tops first. Number every rod and cap so each cap goes back on its own rod facing the same way.' }));
  }
  P.push(T('caps', { name: 'Main bearing caps', qty: c.mains, cls: 'iron', step: V8 ? 12 : 11, ex: [0, -9.5, 0], what: 'Caps that hold the crank in the block, each with a bearing shell.', check: 'They are numbered and face one way; keep them in order. They are machined with the block, so never swap them.' }));
  P.push(T('crank', { name: 'Crankshaft', qty: 1, cls: 'steel', step: V8 ? 12 : 11, ex: [0, -5, 0], what: 'Turns the pistons\' up-and-down motion into rotation.', check: 'Measure every journal with a micrometer for size, taper and out-of-round. Look for scoring and cracks at the fillets.' }));
  P.push(T('block', { name: 'Cylinder block', qty: 1, cls: 'iron', step: 0, ex: [0, 0, 0], what: 'Cast-iron block with the bores, the cam bore and the main bearing saddles.', check: 'Have a machine shop clean, check for cracks and measure bore wear and taper before buying parts.' }));

  const K = c.k || .7; // engines are big next to a brake: the whole plate is drawn at this reduction so the full blowout fits
  for (const p of P) p.ex = p.ex.map(v => v * K);
  const S = V8 ? [
    { t: 'Assembled', d: 'Long block on an engine stand. Carburetor, accessories, water pump and flywheel or flexplate are already off, and the oil and coolant are drained.' },
    { t: 'Distributor and exhaust manifolds', d: 'Mark the rotor and the housing, pull the hold-down and lift the distributor out. Unbolt both exhaust manifolds.' },
    { t: 'Intake manifold', d: 'Remove the intake bolts and pry the intake up at the corners, not between the gasket faces.' },
    { t: 'Valve covers', d: 'Unbolt both valve covers.' },
    { t: c.rockers === 'shaft' ? 'Rocker shafts and pushrods' : 'Rocker arms and pushrods', d: (c.rockers === 'shaft' ? 'Loosen the shaft bolts a little at a time and lift each shaft assembly off. ' : 'Remove each rocker nut, ball and rocker. ') + 'Pull the pushrods and keep everything in order.' },
    { t: 'Cylinder heads', d: 'Loosen the head bolts in the reverse of the factory tightening sequence and lift each head off. Peel off the head gaskets.' },
    { t: 'Lifters', d: 'Pull the lifters out of their bores and keep them in order.' },
    { t: 'Balancer and timing cover', d: 'Remove the balancer bolt and pull the balancer with a bolt-on puller. Unbolt the timing cover.' },
    { t: 'Timing chain and sprockets', d: 'Turn the crank to line up the timing marks, then remove the cam sprocket bolts and take the chain and both sprockets off together.' },
    { t: 'Camshaft', d: 'Slide the cam out the front while turning it so the lobes do not hit the cam bearings.' },
    { t: 'Oil pan and oil pump', d: 'Roll the engine over on the stand, unbolt the pan, then the oil pump and pickup.' },
    { t: 'Pistons and rods', d: 'Ridge-ream each bore if there is a ridge. Remove each rod cap, cover the rod bolts, and push the piston out the top.' },
    { t: 'Main caps and crankshaft', d: 'Unbolt the main caps, keep them in order, and lift the crank straight out.' },
  ] : [
    { t: 'Assembled', d: 'Engine on a stand. Carburetor, accessories, water pump and flywheel are already off, and the oil and coolant are drained.' },
    { t: 'Distributor and manifolds', d: 'Mark the rotor and the housing and lift the distributor out. Unbolt the intake and exhaust manifold as one piece.' },
    { t: 'Valve cover and side cover', d: 'Remove the valve cover and the pushrod side cover.' },
    { t: 'Rocker assembly and pushrods', d: 'Loosen the rocker stand nuts evenly, lift the rocker assembly off, then pull the pushrods in order.' },
    { t: 'Cylinder head', d: 'Loosen the head bolts in the reverse of the factory sequence and lift the head off. Peel off the head gasket.' },
    { t: 'Lifters', d: 'Lift the valve lifters out through the side cover opening and keep them in order.' },
    { t: 'Balancer and timing cover', d: 'Pull the balancer with a bolt-on puller and unbolt the timing gear cover.' },
    { t: 'Timing gears', d: 'Line up the timing marks on the crank and cam gears. The cam gear comes out with the cam; the crank gear is pulled off the crank.' },
    { t: 'Camshaft', d: 'Remove the cam thrust plate screws through the gear holes and slide the cam out the front.' },
    { t: 'Oil pan and oil pump', d: 'Roll the engine over, unbolt the pan, then free the oil pump from its mount.' },
    { t: 'Pistons and rods', d: 'Ridge-ream each bore if needed. Remove each rod cap, keep the shims with their rod, and push the piston out the top.' },
    { t: 'Main caps and crankshaft', d: 'Unbolt the main caps, keep them in order, and lift the crank out.' },
  ];
  if (c.steps) Object.assign(S, c.steps);

  const F1 = V8 ? banks[c.leftForward ? 'L' : 'R'] : banks.C, x1 = Lr.cyl[0].x;
  const axes = [{ a: [Lr.xF - 21, 0, 0], b: [Lr.xR + 3, 0, 0] }];
  for (const [k, F] of Object.entries(banks)) { const q = Lr.cyl.find(z => z.b === k); axes.push({ a: F.P(0, 0, q.x).toArray(), b: F.P(Lr.D + 26, 0, q.x).toArray(), from: V8 ? 5 : 4 }); }
  return {
    PARTS: P, STEPS: S,
    build: mats => { const { G, ctx } = buildEngine(c, mats); for (const g of [...Object.values(G), ctx]) g.scale.setScalar(K); return { G, ctx }; },
    view: { center: [0, 5 * K, 0], dir: V8 ? [-1, .62, .5] : [-1, .62, 1.1] },
    mainAxis: [[(Lr.xF - 20) * K, 0, 0], [Lr.xR * K, 0, 0]],
    showAt0: V8 ? ['block', 'hdL', 'hdR', 'intake', 'vcL', 'vcR', 'exL', 'exR', 'pan', 'tcov', 'bal', 'dist'] : ['block', 'hd', 'mani', 'vc', 'side', 'pan', 'tcov', 'bal', 'dist'],
    axes: axes.map(x => ({ ...x, a: x.a.map(v => v * K), b: x.b.map(v => v * K) })),
  };
}
