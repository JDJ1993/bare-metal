/* Bare Metal Manual: early-'50s step-side pickup, original "era archetype" body.
   Not a replica of any real make or model (see the IP guardrails in the project brief): proportions are generic for a
   ~116 in wheelbase half-ton of the period. Mechanical layout (ladder frame, I-beam front axle on leaf springs,
   inline-6, enclosed driveshaft, banjo rear axle, 4-wheel drums) is generic for the era, not a factory print.
   Axes: +x forward, +y up, -z driver (left) side. Units: meters. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { V, kf, se, surface, sweep, circle, rrect, lathe, coil, tubeMesh, hexGeo, mesh, grp, TEX } from './core.js';

export const DIM = { FX: 1.47, RX: -1.48, TF: .78, TRR: .79, WR: .36 };

export function buildTruck(M) {
  const { FX, RX, TF, TRR, WR } = DIM;
  const root = new THREE.Group();
  const body = [];               // meshes that X-ray ghosts
  const sys = {};                // system -> {group, anchor}
  const S = (k, anchor) => { const g = new THREE.Group(); g.name = k; root.add(g); sys[k] = { group: g, anchor }; return g; };
  const B = o => { o.traverse(c => c.isMesh && body.push(c)); return o; };

  const gBody = S('body', V(.1, 1.9, -.5));
  const gFrame = S('frame', V(-2.1, .58, -.44));
  const gEngine = S('engine', V(1.25, 1.0, -.2));
  const gDrive = S('drivetrain', V(-.4, .42, 0));
  const gSusp = S('suspension', V(1.62, .48, -.43));
  const gBrakes = S('brakes', V(FX, WR + .17, -TF + .12));
  const gExhaust = S('exhaust', V(-.6, .3, .32));
  const gCool = S('cooling', V(1.9, 1.0, .25));
  const gFuel = S('fuel', V(-.5, 1.15, .78));
  const gElec = S('electrical', V(1.1, .8, -.42));
  const gWheels = S('wheels', V(RX, WR + .36, -TRR - .05));

  /* ================= CAB (vertical loft with real window openings) ================= */
  const YB = .66, YR = 1.86, ROOF = .115, VB = .84;
  const cabF = kf([[YB, .565], [1.1, .585], [1.36, .575], [YR, .3]]);
  const cabR = kf([[YB, -.62], [1.3, -.635], [YR, -.56]]);
  const cabW = kf([[YB, .775], [.95, .81], [1.36, .8], [YR, .69]]);
  const cabN = kf([[YB, 7], [1.36, 7], [1.5, 6], [YR, 6]]);
  const vY = v => v < VB ? YB + (YR - YB) * v / VB : YR + ROOF * Math.sin((v - VB) / (1 - VB) * Math.PI / 2);
  const vS = v => v < VB ? 1 : Math.cos((v - VB) / (1 - VB) * Math.PI / 2) ** .38;
  const yV = y => (y - YB) / (YR - YB) * VB;
  const cabPt = (th, v, k = 1) => {
    const y = vY(v), s = vS(v) * k, f = cabF(Math.min(y, YR)), r = cabR(Math.min(y, YR)), cx = (f + r) / 2, L = (f - r) / 2;
    const [a, b] = se(th, L * s, cabW(Math.min(y, YR)) * s, cabN(Math.min(y, YR)));
    return V(cx + a, y, b);
  };
  const TAU = Math.PI * 2;
  const WIN = {
    ws: { t0: -.56, t1: .56, y0: 1.425, y1: 1.815, bar: .014 },
    sl: { t0: 1.05, t1: 1.64, y0: 1.43, y1: 1.80 },
    sr: { t0: TAU - 1.64, t1: TAU - 1.05, y0: 1.43, y1: 1.80 },
    rw: { t0: Math.PI - .17, t1: Math.PI + .17, y0: 1.47, y1: 1.74 },
  };
  const inWin = (th, y) => {
    for (const k in WIN) {
      const w = WIN[k]; let t = th; if (k === 'ws' && t > Math.PI) t -= TAU;
      if (t > w.t0 && t < w.t1 && y > w.y0 && y < w.y1) { if (w.bar && Math.abs(t) < w.bar) return false; return k; }
    }
    return false;
  };
  const cabGeo = surface((u, v) => cabPt(u * TAU, v), 280, 150, { wrapU: true, mask: (u, v) => !!inWin(u * TAU, vY(v)) });
  B(gBody.add(mesh(cabGeo, M.paint)));
  // glass: same surface, slightly inboard
  for (const k in WIN) {
    const w = WIN[k], halves = w.bar ? [[w.t0, -w.bar], [w.bar, w.t1]] : [[w.t0, w.t1]];
    for (const [t0, t1] of halves) {
      const g = surface((s, t) => cabPt(t0 + (t1 - t0) * s, yV(w.y0 + (w.y1 - w.y0) * t), .993), 24, 12);
      B(gBody.add(mesh(g, M.glass)));
      // rubber gasket around each opening
      const ring = [];
      for (let i = 0; i <= 12; i++) ring.push(cabPt(t0 + (t1 - t0) * i / 12, yV(w.y0), 1.001));
      for (let i = 1; i <= 8; i++) ring.push(cabPt(t1, yV(w.y0 + (w.y1 - w.y0) * i / 8), 1.001));
      for (let i = 1; i <= 12; i++) ring.push(cabPt(t1 - (t1 - t0) * i / 12, yV(w.y1), 1.001));
      for (let i = 1; i <= 8; i++) ring.push(cabPt(t0, yV(w.y1 - (w.y1 - w.y0) * i / 8), 1.001));
      B(gBody.add(tubeMesh(ring, .006, M.rubber, 6, 0)));
    }
  }
  // door seams, drip rail, beltline
  const thX = (xw, y, side) => { // angle on the ring whose x matches xw
    const f = cabF(y), r = cabR(y), cx = (f + r) / 2, L = (f - r) / 2, n = cabN(y), xn = Math.max(-1, Math.min(1, (xw - cx) / L));
    const c = Math.sign(xn) * Math.abs(xn) ** (n / 2), th = Math.acos(c); return side > 0 ? th : TAU - th;
  };
  for (const sd of [1, -1]) {
    const seam = (pts) => B(gBody.add(tubeMesh(pts, .0028, M.dark, 5, 0)));
    const fr = [], rr = [], bt = [];
    for (let y = .69; y <= 1.43; y += .04) { fr.push(cabPt(thX(.47, y, sd), yV(y), 1.002)); rr.push(cabPt(thX(-.47, y, sd), yV(y), 1.002)); }
    for (let x = .47; x >= -.47; x -= .05) bt.push(cabPt(thX(x, .69, sd), yV(.69), 1.002));
    seam(fr); seam(rr); seam(bt);
    const drip = []; for (let t = .62; t <= 1.95; t += .04) drip.push(cabPt(sd > 0 ? t : TAU - t, yV(1.835), 1.012));
    B(gBody.add(tubeMesh(drip, .006, M.paint, 6)));
    // door handle and hinges
    const hp = cabPt(thX(-.36, 1.3, sd), yV(1.3), 1.0);
    const h = mesh(new RoundedBoxGeometry(.11, .018, .02, 2, .008), M.chrome, hp.x, hp.y, hp.z + sd * .012); B(gBody.add(h));
    for (const y of [.86, 1.22]) { const p = cabPt(thX(.46, y, sd), yV(y), 1.0); B(gBody.add(mesh(new THREE.CylinderGeometry(.011, .011, .07, 12), M.paint, p.x + .006, p.y, p.z + sd * .008))); }
    // side mirror on the driver side
    if (sd < 0) {
      const p = cabPt(thX(.42, 1.36, sd), yV(1.36), 1.0);
      const arm = tubeMesh([p, p.clone().add(V(.02, .1, -.08)), p.clone().add(V(.03, .2, -.2))], .006, M.chrome, 6);
      const head = mesh(new THREE.CylinderGeometry(.065, .065, .016, 32), M.chrome, p.x + .03, p.y + .22, p.z - .23); head.rotation.z = Math.PI / 2;
      B(gBody.add(arm)); B(gBody.add(head));
    }
  }
  // fuel filler on the right rear cab corner (filler for the behind-seat tank)
  { const p = cabPt(thX(-.56, 1.12, 1), yV(1.12), 1.0); const cap = mesh(new THREE.CylinderGeometry(.04, .04, .02, 24), M.chrome, p.x - .01, p.y, p.z + .01); cap.rotation.x = Math.PI / 2; B(gFuel.add(cap)); }

  /* ================= HOOD, FRONT FENDERS, GRILLE ================= */
  const aH = kf([[.56, .47], [1.3, .44], [2.0, .37]]);
  const ytH = kf([[.56, 1.335], [1.3, 1.275], [2.0, 1.155]]);
  const aF = kf([[.6, .23], [1.0, .25], [1.5, .255], [1.95, .21], [2.085, .1]]);
  const ytF = kf([[2.09, .74], [2.03, .86], [1.92, .955], [1.7, 1.0], [1.47, 1.005], [1.2, .955], [.95, .8], [.75, .62], [.6, .53]]);
  const hF = kf([[2.09, .05], [1.95, .11], [1.0, .11], [.62, .03]]);
  const ysF = x => ytF(x) - hF(x);
  const baseF = kf([[2.09, .7], [2.0, .6], [1.92, .57], [1.0, .53], [.6, .5]]);
  const AW = .445;
  const ybOutF = x => { const dx = x - FX; let y = baseF(x); if (Math.abs(dx) < AW) y = Math.max(y, WR + Math.sqrt(AW * AW - dx * dx) * .96); return Math.min(y, ysF(x) - .004); };
  const hoodYb = x => Math.min(ysF(x), ytH(x) - .17);
  const CROWN = .32;

  // generic "arch" section: outer side, crown arc, inner side
  function archPt(t, zc, a, ys, yt, ybO, ybI, n, side) {
    const s1 = Math.max(0, ys - ybO), s3 = Math.max(0, ys - ybI), arc = Math.PI / 2 * (a + (yt - ys)) * .9, tot = s1 + arc + s3 || 1;
    const d = t * tot; let z, y;
    if (d < s1) { z = a; y = ybO + d; }
    else if (d < s1 + arc) { const th = (d - s1) / arc * Math.PI; const [cz, cy] = se(th, a, yt - ys, n); z = cz; y = ys + cy; }
    else { z = -a; y = ys - (d - s1 - arc); }
    return [zc + side * z, y];
  }
  // hood: sides meet the fender crowns
  const hood = surface((u, v) => { const x = .56 + (2.0 - .56) * v, a = aH(x), yt = ytH(x), ys = yt - .115, yb = hoodYb(x); const [z, y] = archPt(u, 0, a, ys, yt, yb, yb, 2.3, 1); return V(x - CROWN * z * z * v ** 10, y, z); }, 90, 70);
  B(gBody.add(mesh(hood, M.paint)));
  // hood seams (rear edge and side parting line), side vents
  for (const sd of [1, -1]) {
    const pl = []; for (let x = .6; x <= 1.99; x += .05) pl.push(V(x, Math.max(hoodYb(x), .93) + .004, sd * (aH(x) + .002)));
    B(gBody.add(tubeMesh(pl, .0025, M.dark, 5)));
  }
  { const rear = []; for (let i = 0; i <= 30; i++) { const [z, y] = archPt(i / 30, 0, aH(.58), ytH(.58) - .115, ytH(.58), hoodYb(.58), hoodYb(.58), 2.3, 1); rear.push(V(.585, y + .003, z * 1.004)); } B(gBody.add(tubeMesh(rear, .0028, M.dark, 5))); }
  // front fenders
  for (const sd of [1, -1]) {
    const g = surface((u, v) => {
      const x = .6 + (2.09 - .6) * v, a = aF(x), zc = aH(Math.min(x, 2.0)) + a - .004, yt = ytF(x), ys = ysF(x);
      const [z, y] = archPt(sd > 0 ? u : 1 - u, zc, a, ys, yt, ybOutF(x), Math.min(ys, .6), 2.6, 1);
      return V(x, y, sd * z);
    }, 80, 120);
    B(gBody.add(mesh(g, M.paint)));
    // headlamp in the fender nose
    const hx = 2.045, hy = .855, hz = sd * (aH(2.0) + aF(2.0) - .004);
    const bucket = mesh(lathe([[.0, -.02], [.07, -.03], [.092, .0], [.098, .03], [.094, .045], [.0, .046]], 48), M.paint); bucket.rotation.z = -Math.PI / 2; bucket.position.set(hx - .01, hy, hz);
    const bezel = mesh(new THREE.TorusGeometry(.091, .009, 12, 48), M.chrome); bezel.rotation.y = Math.PI / 2; bezel.position.set(hx + .038, hy, hz);
    const lensM = mesh(new THREE.SphereGeometry(.088, 40, 16, 0, Math.PI * 2, 0, .55), M.lens); lensM.rotation.z = -Math.PI / 2; lensM.position.set(hx - .005, hy, hz); lensM.scale.set(1, .5, 1);
    B(gBody.add(bucket)); B(gBody.add(bezel)); B(gBody.add(lensM));
    // parking lamp on the front panel
    const pk = mesh(new THREE.CylinderGeometry(.03, .03, .02, 24), M.lens, 1.962, .535, sd * .3); pk.rotation.z = Math.PI / 2; B(gBody.add(pk));
    const pkr = mesh(new THREE.TorusGeometry(.031, .005, 8, 24), M.chrome, 1.97, .535, sd * .3); pkr.rotation.y = Math.PI / 2; B(gBody.add(pkr));
  }
  // front panel with grille opening
  {
    const a = aH(2.0), yt = ytH(2.0), ys = yt - .115, yb = hoodYb(2.0), gw = .31, g0 = .57, g1 = .9, gr = .12, gc = (g0 + g1) / 2;
    const sec = []; for (let i = 0; i <= 200; i++) sec.push(archPt(i / 200, 0, a, ys, yt, yb, yb, 2.3, 1));
    const top = z => { let best = .5; for (const [sz, sy] of sec) if (Math.abs(sz - z) < .006) best = Math.max(best, sy); return best; };
    const inHole = (z, y) => { const dz = Math.max(0, Math.abs(z) - (gw - gr)), dy = Math.max(0, Math.abs(y - gc) - ((g1 - g0) / 2 - gr)); return dz * dz + dy * dy < gr * gr && Math.abs(z) < gw && Math.abs(y - gc) < (g1 - g0) / 2; };
    const tops = []; for (let i = 0; i <= 140; i++) tops.push(top(-a + 2 * a * i / 140));
    const fp = (u, v) => { const z = -a + 2 * a * u, y = .5 + (tops[Math.round(u * 140)] - .5) * v; return V(1.985 - CROWN * z * z, y, z); };
    const pnl = mesh(surface(fp, 140, 120, { mask: (u, v) => { const p = fp(u, v); return inHole(p.z, p.y); } }), M.paint); B(gBody.add(pnl));
    const edge = []; for (let i = 0; i <= 60; i++) { const z = -a + 2 * a * i / 60; edge.push(V(1.99 - CROWN * z * z, tops[Math.round(i / 60 * 140)] - .004, z)); }
    B(gBody.add(tubeMesh(edge, .003, M.dark, 5)));
    // recessed grille backing
    B(gBody.add(mesh(new THREE.BoxGeometry(.01, g1 - g0, gw * 2), M.dark, 1.955, gc, 0)));
    // grille: chrome surround, three heavy horizontal bars, fine vertical bars, core behind
    const sur = rrect(gw * 2 + .01, g1 - g0 + .01, .125, 8).map(([z, y]) => V(2.008 - CROWN * z * z, y + (g0 + g1) / 2, z)); sur.push(sur[0].clone());
    B(gBody.add(tubeMesh(sur, .013, M.chrome, 10, 0)));
    for (const y of [.64, .71, .78, .85]) { const bar = mesh(new THREE.CapsuleGeometry(.011, gw * 2 - .12, 6, 12), M.chrome, 1.995, y, 0); bar.rotation.x = Math.PI / 2; B(gBody.add(bar)); }
    for (let i = -12; i <= 12; i++) { const z = i * .024, r = .12, dz = Math.max(0, Math.abs(z) - (gw - r)), hh = (g1 - g0) - 2 * (r - Math.sqrt(Math.max(0, r * r - dz * dz))) - .02; if (hh > .02) B(gBody.add(mesh(new THREE.BoxGeometry(.012, hh, .005), M.satinChrome, 1.975, (g0 + g1) / 2, z))); }
  }

  /* ================= RUNNING BOARDS ================= */
  for (const sd of [1, -1]) {
    const rb = mesh(new RoundedBoxGeometry(1.7, .03, .25, 3, .012), M.blackPaint, -.17, .495, sd * .82); B(gBody.add(rb));
    const mat = mesh(new THREE.BoxGeometry(1.6, .006, .2), M.ribMat, -.17, .512, sd * .82); M.ribMat.bumpMap.repeat.set(1, 30); B(gBody.add(mat));
    for (const x of [-.7, .35]) gFrame.add(mesh(new THREE.BoxGeometry(.05, .03, .38), M.chassis, x, .47, sd * .62));
  }

  /* ================= BED (step-side) ================= */
  const BX0 = -.665, BX1 = -2.42, BW = .62, BF = .8, BT = 1.21;
  {
    const floor = mesh(new THREE.BoxGeometry(BX0 - BX1, .022, BW * 2), M.wood, (BX0 + BX1) / 2, BF, 0);
    M.wood.map.repeat.set(1, 1); B(gBody.add(floor));
    for (let i = -3; i <= 3; i++) B(gBody.add(mesh(new THREE.BoxGeometry(BX0 - BX1, .008, .018), M.satinChrome, (BX0 + BX1) / 2, BF + .013, i * BW * 2 / 8)));
    for (const x of [-.9, -1.4, -1.95, -2.35]) gFrame.add(mesh(new THREE.BoxGeometry(.05, .06, BW * 2), M.chassis, x, BF - .045, 0));
    const side = (len, h, x, z, ry) => { const p = mesh(new RoundedBoxGeometry(len, h, .028, 2, .01), M.paint, x, BF + h / 2, z); p.rotation.y = ry; return p; };
    for (const sd of [1, -1]) {
      B(gBody.add(side(BX0 - BX1, BT - BF, (BX0 + BX1) / 2, sd * BW, 0)));
      const rail = mesh(new THREE.CapsuleGeometry(.022, BX0 - BX1 - .02, 6, 16), M.paint, (BX0 + BX1) / 2, BT + .01, sd * (BW + .008)); rail.rotation.z = Math.PI / 2; B(gBody.add(rail));
      for (const x of [-.75, -1.55, -2.33]) B(gBody.add(mesh(new THREE.BoxGeometry(.06, .09, .05), M.paint, x, BT - .045, sd * (BW + .03))));
      // tailgate chain
      const ch = []; for (let i = 0; i <= 10; i++) { const t = i / 10; ch.push(V(BX1 + .02 + .02 * t, BT - .02 - .18 * Math.sin(t * Math.PI) * .6 - .17 * t, sd * (BW - .03))); }
      B(gBody.add(tubeMesh(ch, .004, M.chrome, 5)));
    }
    B(gBody.add(side(BW * 2 + .03, BT - BF + .04, BX0, 0, Math.PI / 2)));
    const frail = mesh(new THREE.CapsuleGeometry(.022, BW * 2, 6, 16), M.paint, BX0, BT + .05, 0); frail.rotation.x = Math.PI / 2; B(gBody.add(frail));
    B(gBody.add(side(BW * 2 + .03, BT - BF, BX1, 0, Math.PI / 2)));
    B(gBody.add(mesh(new THREE.BoxGeometry(.015, .05, BW * 1.2), M.satinChrome, BX1 - .016, BF + .26, 0)));
  }
  // rear fenders
  const ytR = kf([[-.97, .5], [-1.1, .76], [-1.3, .92], [-1.48, .965], [-1.7, .93], [-1.9, .82], [-2.04, .56]]);
  const hR = kf([[-.97, .02], [-1.15, .1], [-1.8, .1], [-2.04, .03]]);
  for (const sd of [1, -1]) {
    const g = surface((u, v) => {
      const x = -.97 - (2.04 - .97) * v, a = .2, zc = BW + .19, yt = ytR(x), ys = yt - hR(x), dx = x - RX;
      let yo = .52; if (Math.abs(dx) < AW) yo = Math.max(yo, WR + Math.sqrt(AW * AW - dx * dx) * .96); yo = Math.min(yo, ys - .004);
      const [z, y] = archPt(sd > 0 ? u : 1 - u, zc, a, ys, yt, yo, Math.min(ys, BF + .02), 2.6, 1);
      return V(x, y, sd * z);
    }, 60, 90);
    B(gBody.add(mesh(g, M.paint)));
  }
  // taillamp on the left rear fender, plate bracket
  { const tl = mesh(new THREE.CylinderGeometry(.045, .045, .04, 32), M.redLens, -1.98, .72, -(BW + .2)); tl.rotation.z = Math.PI / 2; B(gBody.add(tl)); const tb = mesh(new THREE.TorusGeometry(.046, .006, 8, 32), M.chrome, -2.0, .72, -(BW + .2)); tb.rotation.y = Math.PI / 2; B(gBody.add(tb)); }

  /* ================= BUMPERS ================= */
  const bumper = (x, w, dir) => {
    const prof = rrect(.05, .15, .022, 4), path = [];
    for (let i = 0; i <= 24; i++) { const z = -w + 2 * w * i / 24, e = Math.max(0, Math.abs(z) - (w - .12)) / .12; path.push(V(x - dir * .07 * e * e, .48, z)); }
    const g = sweep(prof, path, V(0, 1, 0)); return mesh(g, M.chrome);
  };
  B(gBody.add(bumper(2.24, .93, 1)));
  B(gBody.add(bumper(-2.56, .84, -1)));
  for (const sd of [1, -1]) { gFrame.add(mesh(new THREE.BoxGeometry(.12, .05, .04), M.chassis, 2.17, .49, sd * .45)); gFrame.add(mesh(new THREE.BoxGeometry(.14, .05, .04), M.chassis, -2.5, .5, sd * .43)); }

  /* ================= INTERIOR ================= */
  {
    const cush = mesh(new RoundedBoxGeometry(.44, .14, 1.44, 4, .05), M.vinyl, -.27, .82, 0); B(gBody.add(cush));
    const back = mesh(new RoundedBoxGeometry(.12, .5, 1.44, 4, .05), M.vinyl, -.51, 1.14, 0); back.rotation.z = -.2; B(gBody.add(back));
    for (let i = -5; i <= 5; i++) B(gBody.add(mesh(new THREE.BoxGeometry(.4, .004, .006), M.dark, -.27, .892, i * .12)));
    const dash = mesh(new RoundedBoxGeometry(.14, .2, 1.48, 3, .04), M.dash, .47, 1.28, 0); B(gBody.add(dash));
    for (const z of [-.42, -.3]) { const gg = mesh(new THREE.CylinderGeometry(.045, .045, .012, 32), M.gauge, .395, 1.3, z); gg.rotation.z = Math.PI / 2; B(gBody.add(gg)); const r = mesh(new THREE.TorusGeometry(.046, .005, 8, 32), M.chrome, .39, 1.3, z); r.rotation.y = Math.PI / 2; B(gBody.add(r)); }
    // steering wheel (large, thin rim) and column
    const sw = new THREE.Group(); sw.position.set(.15, 1.3, -.38); sw.rotation.z = -.55;
    const rim = mesh(new THREE.TorusGeometry(.21, .011, 12, 64), M.blackPaint); rim.rotation.y = Math.PI / 2; sw.add(rim);
    for (const a of [Math.PI / 2, Math.PI * 7 / 6, -Math.PI / 6]) { const sp = mesh(new THREE.CylinderGeometry(.006, .006, .21, 8), M.chrome); sp.position.set(0, Math.sin(a) * .105, Math.cos(a) * .105); sp.rotation.x = -a + Math.PI / 2; sw.add(sp); }
    const hub = mesh(new THREE.CylinderGeometry(.035, .035, .03, 24), M.chrome); hub.rotation.z = Math.PI / 2; sw.add(hub);
    B(gBody.add(sw));
    B(gBody.add(tubeMesh([V(.16, 1.29, -.38), V(.62, 1.0, -.36)], .022, M.blackPaint)));
    const shift = tubeMesh([V(.25, .68, -.05), V(.18, .9, -.1), V(.08, 1.08, -.14)], .008, M.chrome); B(gDrive.add(shift));
    B(gDrive.add(mesh(new THREE.SphereGeometry(.025, 16, 12), M.blackPaint, .08, 1.09, -.14)));
    B(gBody.add(mesh(new THREE.BoxGeometry(1.2, .01, 1.5), M.rubber, -.05, YB + .005, 0)));
  }
  // fuel tank behind the seat (era-typical location for this archetype)
  { const t = mesh(new RoundedBoxGeometry(.16, .36, 1.2, 4, .05), M.blackPaint, -.585, 1.02, 0); gFuel.add(t); gFuel.add(tubeMesh([V(-.585, 1.12, .55), V(-.57, 1.12, .76)], .02, M.blackPaint)); }

  /* ================= FRAME ================= */
  {
    const prof = [[-.08, 0], [.08, 0], [.08, -.065], [.073, -.065], [.073, -.006], [-.073, -.006], [-.073, -.065], [-.08, -.065]];
    const yk = kf([[-2.6, .55], [-2.0, .56], [-1.75, .64], [-1.2, .64], [-1.0, .52], [2.25, .52]]);
    const path = []; for (let x = -2.6; x <= 2.25; x += .05) path.push(V(x, yk(x), 0));
    for (const sd of [1, -1]) {
      const g = sweep(sd > 0 ? prof : prof.map(([a, b]) => [a, -b]), path, V(0, 0, 1)); const m = mesh(g, M.chassis); m.position.z = sd * .44; gFrame.add(m);
    }
    const xm = (x, y, w = .88, h = .12) => gFrame.add(mesh(new THREE.BoxGeometry(.08, h, w), M.chassis, x, y, 0));
    xm(2.12, .5); xm(1.0, .48, .88, .07); xm(-.95, .5); xm(-2.0, .55); xm(-2.56, .55);
    // K-member style center brace
    for (const sd of [1, -1]) gFrame.add(tubeMesh([V(.9, .47, sd * .42), V(.15, .44, sd * .1)], .022, M.chassis));
  }

  /* ================= FRONT SUSPENSION + STEERING ================= */
  {
    // dropped I-beam axle
    const I = [[-.045, -.022], [-.045, .022], [-.037, .022], [-.037, .006], [.037, .006], [.037, .022], [.045, .022], [.045, -.022], [.037, -.022], [.037, -.006], [-.037, -.006], [-.037, -.022]];
    const yA = kf([[-.69, .375], [-.5, .4], [-.33, .34], [0, .315], [.33, .34], [.5, .4], [.69, .375]]);
    const path = []; for (let z = -.69; z <= .691; z += .03) path.push(V(FX, yA(z), z));
    gSusp.add(mesh(sweep(I, path, V(1, 0, 0)), M.chassis));
    for (const sd of [1, -1]) {
      const kp = mesh(new THREE.CylinderGeometry(.033, .033, .15, 20), M.chassis, FX, WR + .015, sd * .7); kp.rotation.x = sd * -.12; gSusp.add(kp);
      const sp = mesh(new THREE.CylinderGeometry(.024, .03, .12, 20), M.steel, FX, WR, sd * .76); sp.rotation.x = Math.PI / 2; gSusp.add(sp);
      gSusp.add(tubeMesh([V(FX, WR - .02, sd * .7), V(FX - .1, WR - .045, sd * .68), V(FX - .17, WR - .05, sd * .64)], .012, M.chassis)); // steering arm
      // front leaf spring pack
      const L = .92, x0 = FX - L / 2, arch = .075;
      for (let k = 0; k < 7; k++) {
        const ll = L * (1 - k * .11), pts = []; for (let i = 0; i <= 24; i++) { const t = i / 24, x = FX - ll / 2 + ll * t, u = (x - FX) / (L / 2); pts.push(V(x, .418 + arch * u * u - k * .0085, 0)); }
        const leaf = mesh(sweep(rrect(.0075, .05, .002, 1).map(([a, b]) => [a, b]), pts, V(0, 0, 1)), M.chassis); leaf.position.z = sd * .44; gSusp.add(leaf);
      }
      for (const ex of [x0, x0 + L]) { const eye = mesh(new THREE.TorusGeometry(.018, .006, 8, 20), M.chassis, ex, .418 + arch + .012, sd * .44); gSusp.add(eye); }
      const shk = mesh(new THREE.BoxGeometry(.016, .07, .012), M.chassis, x0 + L + .01, .47, sd * .44); gSusp.add(shk);
      for (const dx of [-.04, .04]) gSusp.add(tubeMesh([V(FX + dx, .45, sd * .465), V(FX + dx, .38, sd * .465), V(FX + dx, .34, sd * .44), V(FX + dx, .38, sd * .415), V(FX + dx, .45, sd * .415)], .006, M.steel, 6, .3));
      // shock absorber
      gSusp.add(tubeMesh([V(FX - .09, .36, sd * .5), V(FX - .17, .56, sd * .5)], .02, M.blackPaint, 12, 0));
    }
    gSusp.add(tubeMesh([V(FX - .17, WR - .05, -.64), V(FX - .17, WR - .055, 0), V(FX - .17, WR - .05, .64)], .011, M.chassis)); // tie rod
    // steering box on the left rail, pitman arm and drag link
    gSusp.add(mesh(new RoundedBoxGeometry(.12, .1, .09, 3, .02), M.iron, 1.95, .52, -.52));
    gSusp.add(tubeMesh([V(1.94, .48, -.55), V(1.75, .4, -.57), V(FX - .05, WR - .03, -.66)], .011, M.chassis));
    gSusp.add(tubeMesh([V(1.95, .56, -.5), V(1.3, .8, -.43), V(.62, 1.0, -.36)], .021, M.blackPaint));
  }

  /* ================= REAR AXLE ================= */
  {
    const pump = mesh(lathe([[0, -.1], [.08, -.095], [.13, -.05], [.145, 0], [.13, .06], [.08, .1], [.0, .105]], 48), M.iron); pump.rotation.x = Math.PI / 2; pump.position.set(RX, WR, 0); gDrive.add(pump);
    const cover = mesh(new THREE.SphereGeometry(.12, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), M.iron); cover.rotation.z = Math.PI / 2; cover.position.set(RX - .07, WR, 0); cover.scale.set(.5, 1, 1); gDrive.add(cover);
    for (const sd of [1, -1]) {
      const t = mesh(new THREE.CylinderGeometry(.036, .045, .54, 24), M.chassis, RX, WR, sd * .37); t.rotation.x = Math.PI / 2; gDrive.add(t);
      const L = 1.3, arch = .1;
      for (let k = 0; k < 8; k++) {
        const ll = L * (1 - k * .1), pts = []; for (let i = 0; i <= 28; i++) { const t2 = i / 28, x = RX - ll / 2 + ll * t2, u = (x - RX) / (L / 2); pts.push(V(x, .308 + arch * u * u - k * .009, 0)); }
        const leaf = mesh(sweep(rrect(.008, .055, .002, 1), pts, V(0, 0, 1)), M.chassis); leaf.position.z = sd * .45; gSusp.add(leaf);
      }
      for (const dx of [-.045, .045]) gSusp.add(tubeMesh([V(RX + dx, WR + .02, sd * .478), V(RX + dx, .25, sd * .478), V(RX + dx, .22, sd * .45), V(RX + dx, .25, sd * .422), V(RX + dx, WR + .02, sd * .422)], .007, M.steel, 6, .3));
      gSusp.add(tubeMesh([V(RX + .12, WR - .03, sd * .5), V(RX + .3, .62, sd * .5)], .02, M.blackPaint, 12, 0));
    }
    // enclosed driveshaft (torque tube) from the transmission to the axle
    const tt = mesh(new THREE.CylinderGeometry(.04, .07, 1.36, 24), M.chassis); tt.rotation.z = Math.PI / 2; tt.position.set(-.79, .4, 0); tt.lookAt(V(RX + .2, WR, 0)); tt.rotateX(Math.PI / 2);
    const tp = [V(-.12, .44, 0), V(RX + .12, WR, 0)]; gDrive.add(tubeMesh(tp, .042, M.chassis, 20));
    gDrive.add(mesh(new THREE.SphereGeometry(.07, 24, 16), M.chassis, -.12, .44, 0));
  }

  /* ================= ENGINE (generic inline-6 layout) ================= */
  {
    const ex = 1.22, len = .78;
    const blk = mesh(new RoundedBoxGeometry(len, .36, .27, 4, .03), M.engine, ex, .64, 0); gEngine.add(blk);
    const head = mesh(new RoundedBoxGeometry(len - .02, .1, .24, 4, .02), M.engine, ex, .87, 0); gEngine.add(head);
    const vc = mesh(new RoundedBoxGeometry(len - .1, .08, .17, 4, .035), M.engine, ex, .955, -.01); gEngine.add(vc);
    for (const x of [-.25, 0, .25]) gEngine.add(mesh(new THREE.CylinderGeometry(.008, .008, .02, 12), M.chrome, ex + x, .998, -.01));
    const pan = mesh(new RoundedBoxGeometry(len - .06, .15, .25, 4, .04), M.engine, ex - .02, .42, 0); gEngine.add(pan);
    for (let i = 0; i < 3; i++) { const fp = mesh(new THREE.CylinderGeometry(.022, .022, .006, 20), M.steel, ex - .24 + i * .24, .62, -.137); fp.rotation.x = Math.PI / 2; gEngine.add(fp); }
    // manifolds, carburetor and oil-bath air cleaner on the right side
    const man = []; for (let i = 0; i < 6; i++) man.push(V(ex - .33 + i * .132, .82, .16));
    gEngine.add(tubeMesh([V(ex - .36, .82, .165), V(ex + .36, .82, .165)], .03, M.exhaust, 14));
    for (const p of man) gEngine.add(tubeMesh([p.clone().add(V(0, .02, -.03)), p.clone().add(V(0, 0, .0))], .02, M.exhaust, 10));
    gEngine.add(mesh(new RoundedBoxGeometry(.42, .05, .06, 3, .02), M.engine, ex, .9, .17));
    gEngine.add(mesh(new THREE.CylinderGeometry(.04, .045, .1, 24), M.alu, ex, .98, .2));
    const ac = mesh(lathe([[0, 0], [.1, 0], [.105, .03], [.1, .1], [.115, .12], [.12, .16], [.03, .175], [0, .175]], 48), M.blackPaint, ex, 1.03, .2); gEngine.add(ac);
    gEngine.add(tubeMesh([V(ex + .09, 1.06, .2), V(ex + .1, 1.08, .1), V(ex + .1, 1.08, 0)], .006, M.steel, 6));
    // plugs and wires on the left side
    for (let i = 0; i < 6; i++) {
      const x = ex - .33 + i * .132; gEngine.add(mesh(new THREE.CylinderGeometry(.008, .008, .04, 10), M.gauge, x, .86, -.13));
      gEngine.add(tubeMesh([V(x, .86, -.15), V(x, .93, -.17), V(ex + .05, .99, -.15), V(ex + .1, .95, -.12)], .0045, M.wire, 6));
    }
    const dist = mesh(new THREE.CylinderGeometry(.03, .03, .1, 20), M.blackPaint, ex + .1, .9, -.12); gEngine.add(dist);
    // timing cover, crank pulley, water pump, fan, generator and belt
    const fx = ex + len / 2;
    gEngine.add(mesh(new RoundedBoxGeometry(.04, .3, .2, 3, .03), M.engine, fx + .02, .6, 0));
    const pul = mesh(new THREE.CylinderGeometry(.075, .075, .025, 32), M.iron, fx + .06, .5, 0); pul.rotation.z = Math.PI / 2; gEngine.add(pul);
    const wp = mesh(new THREE.CylinderGeometry(.04, .05, .08, 24), M.engine, fx + .06, .78, 0); wp.rotation.z = Math.PI / 2; gCool.add(wp);
    const fanPul = mesh(new THREE.CylinderGeometry(.06, .06, .02, 32), M.iron, fx + .11, .78, 0); fanPul.rotation.z = Math.PI / 2; gCool.add(fanPul);
    const fan = new THREE.Group(); fan.position.set(fx + .14, .78, 0);
    for (let i = 0; i < 4; i++) { const b = mesh(new RoundedBoxGeometry(.008, .2, .07, 2, .003), M.blackPaint, 0, .1, 0); const h = new THREE.Group(); h.rotation.x = i * Math.PI / 2; b.rotation.y = .35; h.add(b); fan.add(h); }
    gCool.add(fan); root.userData.fan = fan;
    const gen = mesh(new THREE.CylinderGeometry(.055, .055, .24, 28), M.blackPaint, fx - .06, .7, -.2); gen.rotation.z = Math.PI / 2; gElec.add(gen);
    const gp = mesh(new THREE.CylinderGeometry(.045, .045, .02, 24), M.iron, fx + .07, .7, -.2); gp.rotation.z = Math.PI / 2; gElec.add(gp);
    const belt = []; const bp = [[.5, 0, .075], [.78, 0, .06], [.7, -.2, .045]];
    for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI * 2; let best = null, bd = -1; for (const [y, z, r] of bp) { const d = Math.cos(a) * (y - .66) + Math.sin(a) * (z + .07) + r; if (d > bd) { bd = d; best = [y + Math.cos(a) * r, z + Math.sin(a) * r]; } } belt.push(V(fx + .065, best[0], best[1])); }
    gEngine.add(tubeMesh(belt, .006, M.rubber, 6, .2));
    // bell housing, 3-speed transmission
    const bell = mesh(lathe([[.12, 0], [.2, .06], [.21, .2], [.0, .2]], 40), M.engine); bell.rotation.z = Math.PI / 2; bell.position.set(ex - len / 2 - .2, .56, 0); gDrive.add(bell);
    gDrive.add(mesh(new RoundedBoxGeometry(.34, .2, .2, 3, .04), M.iron, .2, .5, 0));
    // starter
    const st = mesh(new THREE.CylinderGeometry(.045, .045, .2, 20), M.blackPaint, ex - .4, .5, -.17); st.rotation.z = Math.PI / 2; gElec.add(st);
    // battery under the hood, left side
    gElec.add(mesh(new RoundedBoxGeometry(.26, .2, .17, 2, .01), M.blackPaint, .75, .84, -.3));
    for (const dz of [-.05, .05]) gElec.add(mesh(new THREE.CylinderGeometry(.012, .012, .03, 12), M.brass, .7, .955, -.3 + dz));
  }

  /* ================= COOLING ================= */
  {
    const core = mesh(new THREE.BoxGeometry(.07, .4, .58), M.radiator, 1.9, .76, 0); M.radiator.map.repeat.set(4, 4); gCool.add(core);
    gCool.add(mesh(new RoundedBoxGeometry(.09, .07, .6, 3, .02), M.brass, 1.9, .99, 0));
    gCool.add(mesh(new RoundedBoxGeometry(.09, .06, .6, 3, .02), M.brass, 1.9, .54, 0));
    gCool.add(mesh(new THREE.CylinderGeometry(.03, .03, .03, 20), M.brass, 1.9, 1.04, .15));
    gCool.add(tubeMesh([V(1.88, .96, .15), V(1.75, .9, .05), V(1.66, .86, 0)], .022, M.rubber));
    gCool.add(tubeMesh([V(1.88, .58, -.15), V(1.75, .62, -.08), V(1.66, .74, -.02)], .022, M.rubber));
  }

  /* ================= EXHAUST ================= */
  {
    const p = [V(1.22, .8, .2), V(1.05, .7, .24), V(.95, .38, .26), V(.6, .3, .28), V(-.1, .3, .3), V(-.35, .3, .3)];
    gExhaust.add(tubeMesh(p, .022, M.exhaust, 12));
    const muf = mesh(new RoundedBoxGeometry(.55, .13, .2, 4, .06), M.exhaust, -.62, .3, .3); gExhaust.add(muf);
    gExhaust.add(tubeMesh([V(-.9, .3, .3), V(-1.0, .3, .42), V(-1.02, .32, .58), V(-1.0, .33, .66)], .02, M.exhaust, 12));
  }

  /* ================= WHEELS, TIRES, BRAKES ================= */
  const wheels = [];
  const tireProfile = (() => {
    const R = WR, W = .085, pts = [[.205, -.068], [.235, -.083], [.29, -.088], [.33, -.08], [.35, -.07], [R - .002, -.062]];
    const grooves = [-.042, -.014, .014, .042]; let y = -.06;
    const tread = [[R, -.06]];
    for (const gy of grooves) { tread.push([R, gy - .005], [R - .009, gy - .003], [R - .009, gy + .003], [R, gy + .005]); }
    tread.push([R, .06]);
    const mirror = pts.slice().reverse().map(([r, y]) => [r, -y]);
    return [...pts, ...tread, ...mirror];
  })();
  const wheelAt = (x, z, front) => {
    const sd = Math.sign(z), wg = new THREE.Group(); wg.position.set(x, WR, z);
    const spin = new THREE.Group(); wg.add(spin);
    const tire = mesh(lathe(tireProfile, 120), M.tire); tire.rotation.x = Math.PI / 2; spin.add(tire);
    M.tire.bumpMap.repeat.set(1, 1);
    const rimProf = [[.21, -.068], [.214, -.064], [.205, -.058], [.19, -.045], [.18, -.02], [.18, .02], [.19, .045], [.205, .058], [.214, .064], [.21, .068], [.2, .06], [.17, .03], [.16, .03], [.155, .02], [.11, .012], [.085, .03], [.06, .035], [.04, .03]];
    const rim = mesh(lathe(rimProf.map(([r, y]) => [r, y * sd]), 96), M.paint); rim.rotation.x = Math.PI / 2; spin.add(rim);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, n = mesh(hexGeo(.022, .018), M.steel, Math.cos(a) * .07, Math.sin(a) * .07, sd * .04); n.rotation.x = Math.PI / 2; spin.add(n); }
    const cap = mesh(new THREE.SphereGeometry(.045, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.chrome, 0, 0, sd * .038); cap.rotation.x = sd * Math.PI / 2; spin.add(cap);
    // drum and backing plate inboard of the wheel
    const drum = mesh(lathe([[.05, 0], [.15, 0], [.158, .01], [.158, .07], [.15, .075], [.14, .075]], 64), M.iron); drum.rotation.x = -sd * Math.PI / 2; drum.position.z = sd * -.005; spin.add(drum);
    const bp = mesh(lathe([[.05, 0], [.14, .005], [.152, .02], [.155, .03]], 64), M.chassis); bp.rotation.x = sd * Math.PI / 2; bp.position.z = sd * -.085;
    drum.userData.sys = 'brakes'; bp.userData.sys = 'brakes';
    wg.add(bp); wg.userData.spin = spin; wheels.push(wg);
    gWheels.add(tire.parent === spin ? wg : wg);
    const wc = mesh(new THREE.CylinderGeometry(.015, .015, .06, 12), M.iron, 0, .1, -sd * .09); wc.rotation.z = Math.PI / 2; wc.userData.sys = 'brakes'; wg.add(wc);
    return wg;
  };
  for (const [x, z, f] of [[FX, TF, 1], [FX, -TF, 1], [RX, TRR, 0], [RX, -TRR, 0]]) wheelAt(x, z, f);
  // brake lines: master cylinder under the floor to each wheel
  const mc = V(.4, .5, -.36);
  gBrakes.add(mesh(new RoundedBoxGeometry(.14, .07, .07, 3, .015), M.iron, mc.x, mc.y, mc.z));
  for (const [x, z] of [[FX, TF], [FX, -TF], [RX, TRR], [RX, -TRR]]) {
    const pts = x > 0 ? [mc, V(1.0, .5, Math.sign(z) * .4), V(x - .05, WR + .1, Math.sign(z) * .62), V(x, WR + .1, Math.sign(z) * (TF - .09))]
      : [mc, V(-.3, .43, -.05), V(RX + .1, WR + .06, 0), V(RX, WR + .06, Math.sign(z) * .5), V(RX, WR + .1, Math.sign(z) * (TRR - .09))];
    gBrakes.add(tubeMesh(pts, .0035, M.copper, 5));
  }

  for (const k in sys) sys[k].group.traverse(o => { if (o.isMesh && !o.userData.sys) o.userData.sys = k; });
  root.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return { root, body, sys, wheels };
}
