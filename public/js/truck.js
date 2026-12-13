/* Bare Metal Manual: early-'50s step-side pickup, original "era archetype" body.
   Not a replica of any real make or model (see the IP guardrails in the project brief): proportions are generic for a
   ~116 in wheelbase half-ton of the period. Mechanical layout (ladder frame, I-beam front axle on leaf springs,
   inline-6, enclosed driveshaft, banjo rear axle, 4-wheel drums) is generic for the era, not a factory print.
   Axes: +x forward, +y up, -z driver (left) side. Units: meters. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { V, kf, se, surface, sweep, circle, rrect, lathe, coil, tubeMesh, hexGeo, mesh, grp, TEX, ctex, rnd } from './core.js';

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

  /* ================= CAB (vertical loft with real window openings) =================
     Tall, round-roofed cab: plan sections soften toward the roof, sides lean in above the beltline (tumblehome),
     one-piece windshield and round-cornered glass. */
  const YB = .53, YR = 1.84, ROOF = .17, VB = .83;
  const cabF = kf([[YB, .56], [1.1, .585], [1.38, .58], [YR, .29]]);
  const cabR = kf([[YB, -.62], [1.3, -.635], [YR, -.55]]);
  const cabW = kf([[YB, .775], [.95, .805], [1.38, .795], [1.6, .755], [YR, .685]]);
  const cabN = kf([[YB, 7], [1.3, 6.5], [1.5, 4.8], [YR, 4.2]]);
  const vY = v => v < VB ? YB + (YR - YB) * v / VB : YR + ROOF * Math.sin((v - VB) / (1 - VB) * Math.PI / 2);
  const vS = v => v < VB ? 1 : Math.cos((v - VB) / (1 - VB) * Math.PI / 2) ** .5;
  const yV = y => (y - YB) / (YR - YB) * VB;
  const cabPt = (th, v, k = 1) => {
    const y = vY(v), s = vS(v) * k, f = cabF(Math.min(y, YR)), r = cabR(Math.min(y, YR)), cx = (f + r) / 2, L = (f - r) / 2;
    const [a, b] = se(th, L * s, cabW(Math.min(y, YR)) * s, cabN(Math.min(y, YR)));
    return V(cx + a, y, b);
  };
  const TAU = Math.PI * 2;
  const thX = (xw, y, side) => { // angle on the ring whose x matches xw
    const f = cabF(y), r = cabR(y), cx = (f + r) / 2, L = (f - r) / 2, n = cabN(y), xn = Math.max(-1, Math.min(1, (xw - cx) / L));
    const c = Math.sign(xn) * Math.abs(xn) ** (n / 2), th = Math.acos(c); return side > 0 ? th : TAU - th;
  };
  // windows: rectangles in (angle, height) with corner radius r in meters
  const WIN = {
    ws: { t0: -.66, t1: .66, y0: 1.39, y1: 1.8, r: .1 },
    sl: { x0: .38, x1: -.42, y0: 1.4, y1: 1.8, r: .085, sd: 1 },
    sr: { x0: .38, x1: -.42, y0: 1.4, y1: 1.8, r: .085, sd: -1 },
    rw: { t0: Math.PI - .42, t1: Math.PI + .42, y0: 1.47, y1: 1.74, r: .09 },
  };
  for (const k in WIN) {
    const w = WIN[k], ym = (w.y0 + w.y1) / 2;
    if (w.x0 != null) { const a = thX(w.x0, ym, w.sd), b = thX(w.x1, ym, w.sd); w.t0 = Math.min(a, b); w.t1 = Math.max(a, b); }
    w.tc = (w.t0 + w.t1) / 2; w.ht = (w.t1 - w.t0) / 2; w.yc = ym; w.hh = (w.y1 - w.y0) / 2;
    const hw = cabPt(w.t0, yV(ym)).distanceTo(cabPt(w.t1, yV(ym))) / 2; w.ru = Math.min(.9, w.r / hw); w.rv = Math.min(.9, w.r / w.hh);
  }
  const inRR = (u, v, ru, rv) => {
    if (Math.abs(u) >= 1 || Math.abs(v) >= 1) return false;
    const du = Math.max(0, Math.abs(u) - (1 - ru)) / ru, dv = Math.max(0, Math.abs(v) - (1 - rv)) / rv; return du * du + dv * dv < 1;
  };
  const inWin = (th, y) => {
    for (const k in WIN) { const w = WIN[k]; let t = th; if (k === 'ws' && t > Math.PI) t -= TAU; if (inRR((t - w.tc) / w.ht, (y - w.yc) / w.hh, w.ru, w.rv)) return k; }
    return false;
  };
  const winRing = (w, k) => { // rounded-rect outline, densified so it hugs the curved cab
    const cs = [[1 - w.ru, 1 - w.rv, 0], [-(1 - w.ru), 1 - w.rv, 1], [-(1 - w.ru), -(1 - w.rv), 2], [1 - w.ru, -(1 - w.rv), 3]], uv = [];
    for (const [cu, cv, q] of cs) for (let i = 0; i <= 6; i++) { const a = (q + i / 6) * Math.PI / 2; uv.push([cu + Math.cos(a) * w.ru, cv + Math.sin(a) * w.rv]); }
    uv.push(uv[0]); const out = [];
    for (let i = 0; i < uv.length - 1; i++) {
      const [u0, v0] = uv[i], [u1, v1] = uv[i + 1], n = Math.max(1, Math.ceil(Math.hypot(u1 - u0, v1 - v0) / .08));
      for (let j = 0; j < n; j++) { const u = u0 + (u1 - u0) * j / n, v = v0 + (v1 - v0) * j / n; out.push(cabPt(w.tc + u * w.ht, yV(w.yc + v * w.hh), k)); }
    }
    out.push(out[0].clone()); return out;
  };
  const cabGeo = surface((u, v) => cabPt(u * TAU, v), 300, 160, { wrapU: true, mask: (u, v) => !!inWin(u * TAU, vY(v)) });
  B(gBody.add(mesh(cabGeo, M.paint)));
  for (const k in WIN) {
    const w = WIN[k];
    const g = surface((s, t) => cabPt(w.t0 + (w.t1 - w.t0) * s, yV(w.y0 + (w.y1 - w.y0) * t), .992), 40, 20, { mask: (s, t) => !inRR(2 * s - 1, 2 * t - 1, w.ru * 1.02, w.rv * 1.02) });
    B(gBody.add(mesh(g, M.glass)));
    B(gBody.add(tubeMesh(winRing(w, 1.0), .009, M.rubber, 6, 0)));       // rubber gasket
  }
  // door seams, drip rail, beltline
  for (const sd of [1, -1]) {
    const seam = (pts) => B(gBody.add(tubeMesh(pts, .0028, M.dark, 5, 0)));
    const fr = [], rr = [], bt = [];
    for (let y = .56; y <= 1.37; y += .04) { fr.push(cabPt(thX(.47, y, sd), yV(y), 1.002)); rr.push(cabPt(thX(-.5, y, sd), yV(y), 1.002)); }
    for (let x = .47; x >= -.5; x -= .05) bt.push(cabPt(thX(x, .56, sd), yV(.56), 1.002));
    seam(fr); seam(rr); seam(bt);
    const drip = []; for (let t = .5; t <= 2.05; t += .04) drip.push(cabPt(sd > 0 ? t : TAU - t, yV(1.825), 1.01));
    B(gBody.add(tubeMesh(drip, .0065, M.paint, 6)));
    // door handle and hinges
    const hp = cabPt(thX(-.38, 1.32, sd), yV(1.32), 1.0);
    const h = mesh(new RoundedBoxGeometry(.12, .018, .022, 2, .008), M.chrome, hp.x, hp.y, hp.z + sd * .014); B(gBody.add(h));
    for (const y of [.86, 1.22]) { const p = cabPt(thX(.46, y, sd), yV(y), 1.0); B(gBody.add(mesh(new THREE.CylinderGeometry(.011, .011, .07, 12), M.paint, p.x + .006, p.y, p.z + sd * .008))); }
    // cowl vent: tall slot just ahead of the door
    { const p = cabPt(thX(.53, 1.17, sd), yV(1.17), 1.0); const v = mesh(new RoundedBoxGeometry(.04, .16, .014, 3, .018), M.paint, p.x, p.y, p.z); B(gBody.add(v));
      B(gBody.add(mesh(new RoundedBoxGeometry(.016, .13, .01, 2, .006), M.dark, p.x, p.y, p.z + sd * .0035))); }
    // round side mirror on a stalk from the cowl, driver side
    if (sd < 0) {
      const p = cabPt(thX(.5, 1.36, sd), yV(1.36), 1.0);
      const arm = tubeMesh([p, p.clone().add(V(.02, .08, -.08)), p.clone().add(V(.03, .17, -.2))], .006, M.chrome, 6);
      const head = mesh(new THREE.CylinderGeometry(.06, .06, .018, 32), M.chrome, p.x + .03, p.y + .19, p.z - .23); head.rotation.z = Math.PI / 2;
      B(gBody.add(arm)); B(gBody.add(head));
    }
  }
  // fuel filler on the right rear cab corner (filler for the behind-seat tank)
  { const p = cabPt(thX(-.57, 1.12, 1), yV(1.12), 1.0); const cap = mesh(new THREE.CylinderGeometry(.04, .04, .02, 24), M.chrome, p.x - .01, p.y, p.z + .01); cap.rotation.x = Math.PI / 2; B(gFuel.add(cap)); }

  /* ================= HOOD, FRONT FENDERS, GRILLE =================
     Broad rounded hood that rolls down to a wide grille; fat fenders carry the headlamps high on their noses. */
  const aH = kf([[.56, .47], [1.3, .465], [2.03, .46]]);
  const ytH = kf([[.56, 1.335], [1.15, 1.29], [1.65, 1.205], [1.9, 1.13], [2.03, 1.05]]);
  const aF = kf([[.55, .2], [.9, .23], [1.5, .235], [1.95, .215], [2.08, .15], [2.13, .08]]);
  const ytF = kf([[2.13, .74], [2.1, .93], [2.03, 1.02], [1.85, 1.055], [1.5, 1.06], [1.2, 1.045], [.95, 1.0], [.78, .95], [.66, .84], [.56, .58]]);
  const hF = kf([[2.13, .05], [2.0, .12], [1.0, .12], [.75, .1], [.57, .03]]);
  const ysF = x => ytF(x) - hF(x);
  const baseF = kf([[2.13, .55], [2.04, .54], [1.92, .535], [1.0, .52], [.55, .5]]);
  const AW = .425;
  const ybOutF = x => { const dx = x - FX; let y = baseF(x); if (Math.abs(dx) < AW) y = Math.max(y, WR + Math.sqrt(AW * AW - dx * dx) * .96); return Math.min(y, ysF(x) - .004); };
  const hoodYb = x => Math.min(ysF(x), ytH(x) - .17);
  const CROWN = .3, HX = 2.03;

  // generic "arch" section: outer side, crown arc, inner side
  function archPt(t, zc, a, ys, yt, ybO, ybI, n, side) {
    const s1 = Math.max(0, ys - ybO), s3 = Math.max(0, ys - ybI), arc = Math.PI / 2 * (a + (yt - ys)) * .9, tot = s1 + arc + s3 || 1;
    const d = t * tot; let z, y;
    if (d < s1) { z = a; y = ybO + d; }
    else if (d < s1 + arc) { const th = (d - s1) / arc * Math.PI; const [cz, cy] = se(th, a, yt - ys, n); z = cz; y = ys + cy; }
    else { z = -a; y = ys - (d - s1 - arc); }
    return [zc + side * z, y];
  }
  // hood: sides meet the fender crowns, nose rounds back in plan
  const hood = surface((u, v) => { const x = .56 + (HX - .56) * v, a = aH(x), yt = ytH(x), ys = yt - .12, yb = hoodYb(x); const [z, y] = archPt(u, 0, a, ys, yt, yb, yb, 2.2, 1); return V(x - CROWN * z * z * v ** 10, y, z); }, 90, 80);
  B(gBody.add(mesh(hood, M.paint)));
  for (const sd of [1, -1]) {
    const pl = []; for (let x = .6; x <= HX - .02; x += .05) pl.push(V(x, Math.max(hoodYb(x), .93) + .004, sd * (aH(x) + .002)));
    B(gBody.add(tubeMesh(pl, .0025, M.dark, 5)));
  }
  { const rear = []; for (let i = 0; i <= 30; i++) { const [z, y] = archPt(i / 30, 0, aH(.58), ytH(.58) - .12, ytH(.58), hoodYb(.58), hoodYb(.58), 2.2, 1); rear.push(V(.585, y + .003, z * 1.004)); } B(gBody.add(tubeMesh(rear, .0028, M.dark, 5))); }
  // front fenders
  const fzc = x => aH(Math.min(x, HX)) + aF(x) - .004;
  for (const sd of [1, -1]) {
    const g = surface((u, v) => {
      const x = .55 + (2.13 - .55) * v, a = aF(x), yt = ytF(x), ys = ysF(x);
      const [z, y] = archPt(sd > 0 ? u : 1 - u, fzc(x), a, ys, yt, ybOutF(x), Math.min(ys, .6), 2.4, 1);
      return V(x, y, sd * z);
    }, 80, 130);
    B(gBody.add(mesh(g, M.paint)));
    // round sealed-beam headlamp, proud of the fender nose, with a chrome ring
    const hx = 2.085, hy = .9, hz = sd * fzc(2.06);
    const bucket = mesh(lathe([[.0, -.05], [.08, -.05], [.106, -.01], [.112, .03], [.108, .045], [.0, .046]], 48), M.paint); bucket.rotation.z = -Math.PI / 2; bucket.position.set(hx - .01, hy, hz);
    const bezel = mesh(new THREE.TorusGeometry(.1, .012, 14, 56), M.chrome); bezel.rotation.y = Math.PI / 2; bezel.position.set(hx + .038, hy, hz);
    const lensM = mesh(new THREE.SphereGeometry(.096, 40, 16, 0, Math.PI * 2, 0, .55), M.lens); lensM.rotation.z = -Math.PI / 2; lensM.position.set(hx - .005, hy, hz); lensM.scale.set(1, .5, 1);
    B(gBody.add(bucket)); B(gBody.add(bezel)); B(gBody.add(lensM));
    // small amber parking lamp below the headlamp
    const px = 2.11, py = .705, pz = sd * (fzc(2.06) - .02);
    const pk = mesh(new THREE.SphereGeometry(.032, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.amber, px, py, pz); pk.rotation.z = -Math.PI / 2; pk.scale.set(1, .6, 1); B(gBody.add(pk));
    const pkr = mesh(new THREE.TorusGeometry(.033, .005, 8, 24), M.chrome, px, py, pz); pkr.rotation.y = Math.PI / 2; B(gBody.add(pkr));
  }
  // front panel: grille surround and apron between the fenders
  {
    const a = aH(HX), yt = ytH(HX), ys = yt - .12, yb = hoodYb(HX), gw = .39, g0 = .61, g1 = .955, gr = .085, gc = (g0 + g1) / 2;
    const sec = []; for (let i = 0; i <= 240; i++) sec.push(archPt(i / 240, 0, a, ys, yt, yb, yb, 2.2, 1));
    const top = z => { let best = .5; for (const [sz, sy] of sec) if (Math.abs(sz - z) < .006) best = Math.max(best, sy); return best; };
    const inHole = (z, y) => inRR(z / gw, (y - gc) / ((g1 - g0) / 2), gr / gw, gr / ((g1 - g0) / 2));
    const tops = []; for (let i = 0; i <= 140; i++) tops.push(top(-a + 2 * a * i / 140));
    const PX = z => HX - .045 - CROWN * z * z;
    const fp = (u, v) => { const z = -a + 2 * a * u, y = .5 + (tops[Math.round(u * 140)] - .5) * v; return V(PX(z) + .03 * Math.min(1, v * 2.5) - .03, y, z); };
    const pnl = mesh(surface(fp, 140, 120, { mask: (u, v) => { const p = fp(u, v); return inHole(p.z, p.y); } }), M.paint); B(gBody.add(pnl));
    const edge = []; for (let i = 0; i <= 60; i++) { const z = -a + 2 * a * i / 60; edge.push(V(PX(z) + .004, tops[Math.round(i / 60 * 140)] - .004, z)); }
    B(gBody.add(tubeMesh(edge, .003, M.dark, 5)));
    // rolled body-color lip around the grille opening
    const lip = rrect(gw * 2, g1 - g0, gr, 8).map(([z, y]) => V(PX(z) + .004, y + gc, z)); lip.push(lip[0].clone());
    B(gBody.add(tubeMesh(lip, .02, M.paint, 12, 0)));
    // dark recess behind the bars
    B(gBody.add(mesh(new THREE.BoxGeometry(.01, g1 - g0, gw * 2), M.dark, PX(0) - .07, gc, 0)));
    // five heavy horizontal chrome bars, each with a shallow center peak
    for (let i = 0; i < 5; i++) {
      const y = g0 + .05 + i * (g1 - g0 - .1) / 4, hw = gw - .015, path = [];
      for (let j = 0; j <= 24; j++) { const z = -hw + 2 * hw * j / 24; path.push(V(PX(z) - .012 + .022 * (1 - Math.abs(z) / hw), y, z)); }
      B(gBody.add(mesh(sweep(rrect(.022, .034, .01, 4), path, V(0, 1, 0)), M.chrome)));
    }
  }

  /* ================= RUNNING BOARDS ================= */
  for (const sd of [1, -1]) {
    const rb = mesh(new RoundedBoxGeometry(1.66, .03, .26, 3, .012), M.blackPaint, -.2, .495, sd * .82); B(gBody.add(rb));
    const mat = mesh(new THREE.BoxGeometry(1.56, .006, .21), M.ribMat, -.2, .512, sd * .82); M.ribMat.bumpMap.repeat.set(1, 30); B(gBody.add(mat));
    for (const x of [-.7, .35]) gFrame.add(mesh(new THREE.BoxGeometry(.05, .03, .38), M.chassis, x, .47, sd * .62));
  }

  /* ================= BED (step-side) ================= */
  const BX0 = -.665, BX1 = -2.42, BW = .62, BF = .76, BT = 1.2;
  {
    const floor = mesh(new THREE.BoxGeometry(BX0 - BX1, .022, BW * 2), M.wood, (BX0 + BX1) / 2, BF, 0);
    M.wood.map.repeat.set(1, 1); B(gBody.add(floor));
    for (let i = -3; i <= 3; i++) B(gBody.add(mesh(new THREE.BoxGeometry(BX0 - BX1, .008, .018), M.satinChrome, (BX0 + BX1) / 2, BF + .013, i * BW * 2 / 8)));
    for (const x of [-.9, -1.4, -1.95, -2.35]) gFrame.add(mesh(new THREE.BoxGeometry(.05, .06, BW * 2), M.chassis, x, BF - .045, 0));
    const side = (len, h, x, z, ry) => { const p = mesh(new RoundedBoxGeometry(len, h, .028, 2, .01), M.paint, x, BF + h / 2, z); p.rotation.y = ry; return p; };
    for (const sd of [1, -1]) {
      B(gBody.add(side(BX0 - BX1, BT - BF, (BX0 + BX1) / 2, sd * BW, 0)));
      const rail = mesh(new THREE.CapsuleGeometry(.024, BX0 - BX1 - .02, 6, 16), M.paint, (BX0 + BX1) / 2, BT + .01, sd * (BW + .01)); rail.rotation.z = Math.PI / 2; B(gBody.add(rail));
      for (const x of [-.75, -1.55, -2.33]) B(gBody.add(mesh(new THREE.BoxGeometry(.06, .09, .05), M.paint, x, BT - .045, sd * (BW + .03))));
      // tailgate chain
      const ch = []; for (let i = 0; i <= 10; i++) { const t = i / 10; ch.push(V(BX1 + .02 + .02 * t, BT - .02 - .18 * Math.sin(t * Math.PI) * .6 - .17 * t, sd * (BW - .03))); }
      B(gBody.add(tubeMesh(ch, .004, M.chrome, 5)));
    }
    B(gBody.add(side(BW * 2 + .03, BT - BF + .04, BX0, 0, Math.PI / 2)));
    const frail = mesh(new THREE.CapsuleGeometry(.024, BW * 2, 6, 16), M.paint, BX0, BT + .05, 0); frail.rotation.x = Math.PI / 2; B(gBody.add(frail));
    B(gBody.add(side(BW * 2 + .03, BT - BF, BX1, 0, Math.PI / 2)));
    B(gBody.add(mesh(new THREE.BoxGeometry(.015, .05, BW * 1.2), M.satinChrome, BX1 - .016, BF + .26, 0)));
  }
  // rear fenders: tall, round, bolted to the bed sides
  const ytR = kf([[-.95, .5], [-1.08, .78], [-1.28, .95], [-1.48, 1.0], [-1.7, .965], [-1.92, .84], [-2.08, .58]]);
  const hR = kf([[-.95, .02], [-1.15, .12], [-1.8, .12], [-2.08, .03]]);
  for (const sd of [1, -1]) {
    const g = surface((u, v) => {
      const x = -.95 - (2.08 - .95) * v, a = .215, zc = BW + .205, yt = ytR(x), ys = yt - hR(x), dx = x - RX;
      let yo = .52; if (Math.abs(dx) < AW) yo = Math.max(yo, WR + Math.sqrt(AW * AW - dx * dx) * .96); yo = Math.min(yo, ys - .004);
      const [z, y] = archPt(sd > 0 ? u : 1 - u, zc, a, ys, yt, yo, Math.min(ys, BF + .02), 2.4, 1);
      return V(x, y, sd * z);
    }, 60, 90);
    B(gBody.add(mesh(g, M.paint)));
  }
  // taillamp on the left rear fender, plate bracket
  { const tl = mesh(new THREE.CylinderGeometry(.045, .045, .04, 32), M.redLens, -2.0, .74, -(BW + .2)); tl.rotation.z = Math.PI / 2; B(gBody.add(tl)); const tb = mesh(new THREE.TorusGeometry(.046, .006, 8, 32), M.chrome, -2.02, .74, -(BW + .2)); tb.rotation.y = Math.PI / 2; B(gBody.add(tb)); }

  /* ================= BUMPERS ================= */
  const bumper = (x, w, dir, h) => {
    const prof = rrect(.07, h, .033, 5), path = [];
    for (let i = 0; i <= 30; i++) { const z = -w + 2 * w * i / 30, e = Math.max(0, Math.abs(z) - (w - .14)) / .14; path.push(V(x - dir * .09 * e * e, .545, z)); }
    const g = mesh(sweep(prof, path, V(0, 1, 0)), M.chrome);
    // carriage-bolt heads across the face
    for (const z of [-.62, -.3, 0, .3, .62]) { const b = mesh(new THREE.SphereGeometry(.011, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), M.chrome, x + dir * .036, .545, z); b.rotation.z = -dir * Math.PI / 2; g.add(b); }
    return g;
  };
  B(gBody.add(bumper(2.25, .95, 1, .15)));
  B(gBody.add(bumper(-2.56, .84, -1, .12)));
  for (const sd of [1, -1]) { gFrame.add(mesh(new THREE.BoxGeometry(.16, .05, .04), M.chassis, 2.15, .52, sd * .45)); gFrame.add(mesh(new THREE.BoxGeometry(.14, .05, .04), M.chassis, -2.5, .5, sd * .43)); }

  /* ================= INTERIOR ================= */
  {
    const cush = mesh(new RoundedBoxGeometry(.44, .14, 1.44, 4, .05), M.seat, -.27, .82, 0); B(gBody.add(cush));
    const back = mesh(new RoundedBoxGeometry(.12, .5, 1.44, 4, .05), M.seat, -.51, 1.14, 0); back.rotation.z = -.2; B(gBody.add(back));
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
    B(gBody.add(mesh(new THREE.BoxGeometry(1.2, .01, 1.5), M.rubber, -.05, .625, 0)));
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
    const cap = mesh(new THREE.SphereGeometry(.098, 40, 14, 0, Math.PI * 2, 0, Math.PI / 2), M.chrome, 0, 0, sd * .036); cap.scale.set(1, .42, 1); cap.rotation.x = sd * Math.PI / 2; spin.add(cap); // small dome hubcap
    const capRim = mesh(new THREE.TorusGeometry(.097, .005, 8, 48), M.chrome, 0, 0, sd * .037); spin.add(capRim);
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

/* Satin, lightly sun-faded paint for the '50s step-side (the other bodies keep the glossy finish).
   Soft blotches in the color and roughness maps read as decades-old single-stage enamel. */
const GLOSS = { roughness: .38, metalness: .2, clearcoat: 1, clearcoatRoughness: .04 };
export function truckFinish(M, on) {
  const p = M.paint;
  if (!on) { Object.assign(p, GLOSS); p.map = p.roughnessMap = null; p.needsUpdate = true; return; }
  const blot = (g, w, h, lo, hi, n, smin, smax) => {
    for (let i = 0; i < n; i++) {
      const x = rnd() * w, y = rnd() * h, r = smin + rnd() * (smax - smin), v = (lo + rnd() * (hi - lo)) | 0, gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, `rgba(${v},${v},${v},.35)`); gr.addColorStop(1, `rgba(${v},${v},${v},0)`); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
  };
  p.map = ctex('patinaC', 512, 512, (g, w, h) => { g.fillStyle = '#eeeeee'; g.fillRect(0, 0, w, h); blot(g, w, h, 205, 255, 260, 20, 90); blot(g, w, h, 225, 255, 900, 2, 7); }, true);
  p.roughnessMap = ctex('patinaR', 512, 512, (g, w, h) => { g.fillStyle = '#b4b4b4'; g.fillRect(0, 0, w, h); blot(g, w, h, 120, 230, 260, 20, 90); blot(g, w, h, 90, 255, 900, 2, 6); });
  Object.assign(p, { roughness: 1, metalness: .08, clearcoat: .22, clearcoatRoughness: .45 });
  p.needsUpdate = true;
}
