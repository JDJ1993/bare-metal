/* Bare Metal Manual: parametric running gear for the era-archetype bodies (every vehicle in the Vehicle view).
   Layouts are generic for the type (ladder or unit-body rails, inline-6 or V8, beam / A-arm / torsion-bar / twin
   I-beam / solid 4x4 front, leaf / coil / independent rear, drum or disc brakes), not a factory print of one vehicle.
   Axes: +x forward, +y up, -z driver (left) side. Units: meters. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { V, sweep, rrect, lathe, coil, tubeMesh, hexGeo, mesh } from './core.js';

/* P: { FX, RX, TF, TR, WR, FY (frame rail height), FW (rail half-spacing), EY (crank height), EX (engine center x),
        engine: 'i6'|'v8', fs: 'beam'|'sla'|'torsion'|'twinbeam'|'solid4', rs: 'leaf'|'coil'|'irs',
        fb: 'drum'|'disc', rb: 'drum'|'disc', exh: 'single'|'dual', frame: 'ladder'|'unibody', tank: {x,y,z?,w,l,h},
        lugs, wheel: 'steel'|'rally'|'spoke', tireW, x0, x1 (body ends), bat: V } */
export function buildChassis(M, P, G) {
  const { FX, RX, TF, TR, WR, FY, FW, EY, EX } = P;
  const { gFrame, gEngine, gDrive, gSusp, gBrakes, gExhaust, gCool, gFuel, gElec, gWheels, root } = G;
  const v8 = P.engine === 'v8';

  /* ================= FRAME ================= */
  {
    const prof = [[-.075, 0], [.075, 0], [.075, -.06], [.068, -.06], [.068, -.006], [-.068, -.006], [-.068, -.06], [-.075, -.06]];
    const kick = P.rs === 'irs' ? .12 : .16;
    const yk = x => {
      const dR = Math.abs(x - RX); let y = FY;
      if (dR < .55) y += kick * (dR < .3 ? 1 : 1 - (dR - .3) / .25);
      return y;
    };
    const xa = P.x1 + .25, xb = P.x0 - .2;
    const rail = (x0, x1, z) => {
      const path = []; for (let x = x0; x <= x1 + 1e-6; x += .04) path.push(V(x, yk(x) + .035, 0));
      const g = sweep(z > 0 ? prof : prof.map(([a, b]) => [a, -b]), path, V(0, 0, 1)); const m = mesh(g, M.chassis); m.position.z = z; gFrame.add(m);
    };
    if (P.frame === 'unibody') {
      // welded-in front and rear rails, rockers and floor pan
      const rz = P.rockZ ?? TF + .05;
      for (const sd of [1, -1]) { rail(EX - .5, xb, sd * FW); rail(xa, RX + .7, sd * FW); }
      for (const sd of [1, -1]) gFrame.add(mesh(new THREE.BoxGeometry(FX - RX - .9, .1, .08), M.chassis, (FX + RX) / 2 - .1, FY + .02, sd * rz));
      gFrame.add(mesh(new THREE.BoxGeometry(FX - RX - .8, .012, rz * 2), M.chassis, (FX + RX) / 2 - .1, FY + .03, 0));
      gFrame.add(mesh(new THREE.BoxGeometry(.5, .07, .2), M.chassis, (FX + RX) / 2, FY + .07, 0)); // tunnel
    } else {
      for (const sd of [1, -1]) rail(xa, xb, sd * FW);
      for (const x of [xb - .05, FX - .05, EX - .55, (FX + RX) / 2 - .2, RX + .65, RX - .1, xa + .05]) gFrame.add(mesh(new THREE.BoxGeometry(.07, .08, FW * 2), M.chassis, x, yk(x), 0));
    }
    // radiator support
    gFrame.add(mesh(new THREE.BoxGeometry(.05, .05, FW * 2 + .2), M.chassis, P.radX - .06, Math.max(EY - .12, FY), 0));
  }

  /* ================= ENGINE ================= */
  const ex = EX, ey = EY;
  let len, fx, airTop;
  if (!v8) {
    len = .78; fx = ex + len / 2;
    gEngine.add(mesh(new RoundedBoxGeometry(len, .36, .27, 4, .03), M.engine, ex, ey + .12, 0));
    gEngine.add(mesh(new RoundedBoxGeometry(len - .02, .1, .24, 4, .02), M.engine, ex, ey + .35, 0));
    gEngine.add(mesh(new RoundedBoxGeometry(len - .1, .08, .17, 4, .035), M.engine, ex, ey + .435, -.01));
    gEngine.add(mesh(new RoundedBoxGeometry(len - .06, .15, .25, 4, .04), M.engine, ex - .02, ey - .1, 0));
    gEngine.add(tubeMesh([V(ex - .36, ey + .3, .165), V(ex + .36, ey + .3, .165)], .03, M.exhaust, 14));
    for (let i = 0; i < 6; i++) gEngine.add(tubeMesh([V(ex - .33 + i * .132, ey + .32, .13), V(ex - .33 + i * .132, ey + .3, .16)], .02, M.exhaust, 10));
    gEngine.add(mesh(new RoundedBoxGeometry(.42, .05, .06, 3, .02), M.engine, ex, ey + .38, .17));
    gEngine.add(mesh(new THREE.CylinderGeometry(.04, .045, .1, 24), M.alu, ex, ey + .46, .2));
    gEngine.add(mesh(lathe([[0, 0], [.1, 0], [.105, .03], [.1, .08], [.12, .1], [.03, .11], [0, .11]], 48), M.blackPaint, ex, ey + .51, .2));
    airTop = ey + .62;
    for (let i = 0; i < 6; i++) {
      const x = ex - .33 + i * .132; gEngine.add(mesh(new THREE.CylinderGeometry(.008, .008, .04, 10), M.gauge, x, ey + .34, -.13));
      gEngine.add(tubeMesh([V(x, ey + .34, -.15), V(x, ey + .41, -.17), V(ex + .05, ey + .47, -.15), V(ex + .1, ey + .43, -.12)], .0045, M.wire, 6));
    }
    gElec.add(mesh(new THREE.CylinderGeometry(.03, .03, .1, 20), M.blackPaint, ex + .1, ey + .38, -.12));
    // exhaust leaves the right-side manifold
    P._exh = [[V(ex - .1, ey + .28, .2), V(ex - .2, ey + .1, .25), V(ex - .35, FY - .12, .28)]];
  } else {
    len = .66; fx = ex + len / 2;
    const bank = .62; // 45 degrees each side of vertical
    // block: crankcase + two angled banks
    gEngine.add(mesh(new RoundedBoxGeometry(len, .26, .44, 4, .04), M.engine, ex, ey + .06, 0));
    gEngine.add(mesh(new RoundedBoxGeometry(len - .06, .13, .34, 4, .04), M.engine, ex, ey - .13, 0)); // pan
    for (const sd of [1, -1]) {
      const b = new THREE.Group(); b.position.set(ex, ey + .12, 0); b.rotation.x = sd * bank; gEngine.add(b);
      b.add(mesh(new RoundedBoxGeometry(len - .04, .24, .17, 4, .03), M.engine, 0, .14, 0));
      b.add(mesh(new RoundedBoxGeometry(len - .02, .09, .2, 4, .025), M.engine, 0, .3, 0)); // head
      b.add(mesh(new RoundedBoxGeometry(len - .1, .07, .15, 4, .03), M.alu, 0, .375, .0)); // valve cover
      for (const dx of [-.2, 0, .2]) b.add(mesh(new THREE.CylinderGeometry(.007, .007, .02, 10), M.chrome, dx, .415, 0));
      // exhaust manifold on the outer face of the head
      const mz = sd * .19;
      gEngine.add(tubeMesh([V(ex + .25, ey + .2, mz), V(ex - .25, ey + .2, mz * 1.05)], .028, M.exhaust, 12));
      for (let i = 0; i < 4; i++) gEngine.add(tubeMesh([V(ex - .22 + i * .145, ey + .26, sd * .15), V(ex - .22 + i * .145, ey + .21, mz)], .02, M.exhaust, 8));
      // plugs and wires
      for (let i = 0; i < 4; i++) {
        const x = ex - .22 + i * .145; gEngine.add(mesh(new THREE.CylinderGeometry(.007, .007, .035, 8), M.gauge, x, ey + .3, sd * .205));
        gEngine.add(tubeMesh([V(x, ey + .3, sd * .22), V(x, ey + .43, sd * .24), V(ex - .3, ey + .5, sd * .1), V(ex - .36, ey + .47, sd * .03)], .0045, M.wire, 6));
      }
    }
    // intake manifold, 4-bbl carb and round air cleaner (no logos)
    gEngine.add(mesh(new RoundedBoxGeometry(len - .1, .1, .2, 3, .03), M.engine, ex, ey + .36, 0));
    gEngine.add(mesh(new RoundedBoxGeometry(.13, .09, .13, 3, .02), M.alu, ex + .02, ey + .45, 0));
    gEngine.add(mesh(lathe([[0, 0], [.17, 0], [.18, .015], [.18, .06], [.17, .075], [.04, .085], [0, .085]], 64), M.chrome, ex + .02, ey + .495, 0));
    gEngine.add(mesh(new THREE.CylinderGeometry(.168, .168, .05, 64, 1, true), M.blackPaint, ex + .02, ey + .52, 0));
    airTop = ey + .59;
    gElec.add(mesh(new THREE.CylinderGeometry(.035, .03, .12, 20), M.blackPaint, ex - .36, ey + .44, 0)); // distributor at the back
    gElec.add(mesh(lathe([[0, 0], [.05, 0], [.055, .03], [.04, .05], [0, .055]], 24), M.blackPaint, ex - .36, ey + .5, 0));
    P._exh = [1, -1].map(sd => [V(ex - .25, ey + .2, sd * .2), V(ex - .32, ey + .05, sd * .24), V(ex - .45, FY - .12, sd * .28)]);
  }
  P.airTop = airTop;
  // front of engine: timing cover, crank pulley, water pump, fan, alternator/generator, belt
  gEngine.add(mesh(new RoundedBoxGeometry(.04, .26, .2, 3, .03), M.engine, fx + .02, ey + .07, 0));
  const pul = mesh(new THREE.CylinderGeometry(.075, .075, .025, 32), M.iron, fx + .06, ey - .02, 0); pul.rotation.z = Math.PI / 2; gEngine.add(pul);
  const wpY = ey + .22;
  const wp = mesh(new THREE.CylinderGeometry(.04, .05, .08, 24), M.engine, fx + .06, wpY, 0); wp.rotation.z = Math.PI / 2; gCool.add(wp);
  const fp = mesh(new THREE.CylinderGeometry(.06, .06, .02, 32), M.iron, fx + .11, wpY, 0); fp.rotation.z = Math.PI / 2; gCool.add(fp);
  const fan = new THREE.Group(); fan.position.set(fx + .15, wpY, 0);
  for (let i = 0; i < (v8 ? 5 : 4); i++) { const b = mesh(new RoundedBoxGeometry(.008, .19, .07, 2, .003), M.blackPaint, 0, .1, 0); const h = new THREE.Group(); h.rotation.x = i * Math.PI * 2 / (v8 ? 5 : 4); b.rotation.y = .35; h.add(b); fan.add(h); }
  gCool.add(fan); root.userData.fan = fan;
  const altZ = v8 ? .2 : -.2, altY = ey + (v8 ? .2 : .18);
  const alt = mesh(new THREE.CylinderGeometry(.06, .06, v8 ? .13 : .24, 28), M.alu, fx - (v8 ? .03 : .08), altY, altZ); alt.rotation.z = Math.PI / 2; gElec.add(alt);
  const ap = mesh(new THREE.CylinderGeometry(.04, .04, .02, 24), M.iron, fx + .07, altY, altZ); ap.rotation.z = Math.PI / 2; gElec.add(ap);
  {
    const bp = [[ey - .02, 0, .075], [wpY, 0, .06], [altY, altZ, .04]], cy = (ey - .02 + wpY + altY) / 3, cz = altZ / 3, belt = [];
    for (let i = 0; i <= 64; i++) { const a = i / 64 * Math.PI * 2; let best = null, bd = -1e9; for (const [y, z, r] of bp) { const d = Math.cos(a) * (y - cy) + Math.sin(a) * (z - cz) + r; if (d > bd) { bd = d; best = [y + Math.cos(a) * r, z + Math.sin(a) * r]; } } belt.push(V(fx + .065, best[0], best[1])); }
    gEngine.add(tubeMesh(belt, .006, M.rubber, 6, .2));
  }
  // transmission
  const bx = ex - len / 2;
  const bell = mesh(lathe([[.13, 0], [.2, .05], [.21, .18], [.0, .18]], 40), M.alu); bell.rotation.z = Math.PI / 2; bell.position.set(bx, ey, 0); gDrive.add(bell);
  const tl = P.trans === 'auto' ? .62 : .5;
  const tc = mesh(lathe([[.0, 0], [.16, 0], [.15, .25], [.11, tl - .1], [.07, tl], [0, tl]], 36), P.trans === 'auto' ? M.alu : M.iron); tc.rotation.z = Math.PI / 2; tc.position.set(bx - .18, ey - .01, 0); gDrive.add(tc);
  if (P.trans === 'auto') gDrive.add(mesh(new RoundedBoxGeometry(.4, .04, .26, 2, .01), M.steel, bx - .4, ey - .17, 0)); // pan
  const tailX = bx - .18 - tl;
  // starter
  const st = mesh(new THREE.CylinderGeometry(.045, .045, .2, 20), M.blackPaint, bx + .05, ey - .05, v8 ? .2 : -.17); st.rotation.z = Math.PI / 2; gElec.add(st);
  // battery
  { const b = P.bat || V(fx + .05, ey + .25, -.58); gElec.add(mesh(new RoundedBoxGeometry(.26, .2, .17, 2, .01), M.blackPaint, b.x, b.y, b.z)); for (const dz of [-.05, .05]) gElec.add(mesh(new THREE.CylinderGeometry(.012, .012, .03, 12), M.brass, b.x - .05, b.y + .115, b.z + dz)); }

  /* ================= COOLING ================= */
  {
    const rx = P.radX, rh = P.radH || .42, ry = P.radY ?? EY + .16, rw = P.radW ?? FW;
    gCool.add(mesh(new THREE.BoxGeometry(.06, rh, rw * 2 + .06), M.radiator, rx, ry, 0)); M.radiator.map.repeat.set(4, 4);
    for (const sd of [1, -1]) gCool.add(mesh(new RoundedBoxGeometry(.08, rh + .04, .07, 3, .02), M.blackPaint, rx, ry, sd * (rw + .06)));
    gCool.add(mesh(new THREE.CylinderGeometry(.028, .028, .03, 20), M.brass, rx, ry + rh / 2 + .02, .2));
    gCool.add(tubeMesh([V(rx - .02, ry + rh / 2 - .05, .1), V((rx + fx) / 2, wpY + .1, .05), V(fx + .02, wpY + .12, 0)], .022, M.rubber));
    gCool.add(tubeMesh([V(rx - .02, ry - rh / 2 + .06, -.15), V((rx + fx) / 2, ey, -.1), V(fx + .05, wpY - .05, -.03)], .022, M.rubber));
    // fan shroud
    const sh = mesh(new THREE.CylinderGeometry(.24, .26, .1, 40, 1, true), M.blackPaint, rx - .07, wpY, 0); sh.rotation.z = Math.PI / 2; gCool.add(sh);
  }

  /* ================= DRIVESHAFT + REAR AXLE ================= */
  const axY = WR;
  if (P.rs === 'irs') {
    gDrive.add(tubeMesh([V(tailX, ey - .01, 0), V(RX + .2, axY + .02, 0)], .035, M.steel, 16));
    const pump = mesh(lathe([[0, -.1], [.08, -.095], [.13, -.05], [.14, 0], [.13, .06], [.08, .1], [0, .105]], 40), M.iron); pump.rotation.z = Math.PI / 2; pump.position.set(RX + .05, axY + .04, 0); gDrive.add(pump);
    for (const sd of [1, -1]) {
      gDrive.add(tubeMesh([V(RX, axY + .04, sd * .12), V(RX, axY, sd * (TR - .12))], .022, M.steel, 12));
      gSusp.add(tubeMesh([V(RX + .45, axY - .02, sd * (FW - .05)), V(RX + .05, axY - .06, sd * (TR - .12))], .02, M.chassis));
      gSusp.add(tubeMesh([V(RX - .05, axY - .08, sd * .1), V(RX - .05, axY - .1, sd * (TR - .12))], .015, M.chassis)); // strut rod
    }
    const lf = []; for (let i = 0; i <= 20; i++) { const z = -(TR - .15) + 2 * (TR - .15) * i / 20; lf.push(V(RX - .14, axY - .1 + .05 * (z / TR) ** 2, z)); }
    for (let k = 0; k < 4; k++) gSusp.add(mesh(sweep(rrect(.008, .05, .002, 1), lf.map(p => p.clone().add(V(0, -k * .009, 0))), V(1, 0, 0)), M.chassis)); // transverse leaf
  } else {
    if (P.torqueTube) { gDrive.add(tubeMesh([V(tailX, ey - .01, 0), V(RX + .1, axY, 0)], .042, M.chassis, 20)); gDrive.add(mesh(new THREE.SphereGeometry(.07, 24, 16), M.chassis, tailX, ey - .01, 0)); } // driveshaft runs inside a tube bolted to the axle, one ball joint at the front
    else gDrive.add(tubeMesh([V(tailX, ey - .01, 0), V(RX + .2, axY + .03, 0)], .038, M.steel, 16));
    if (!P.torqueTube) for (const p of [V(tailX - .02, ey - .01, 0), V(RX + .19, axY + .03, 0)]) gDrive.add(mesh(new THREE.SphereGeometry(.03, 16, 10), M.iron, p.x, p.y, p.z));
    const pump = mesh(lathe([[0, -.1], [.08, -.095], [.13, -.05], [.145, 0], [.13, .06], [.08, .1], [0, .105]], 48), M.iron); pump.rotation.x = Math.PI / 2; pump.position.set(RX, axY, 0); gDrive.add(pump);
    const cover = mesh(new THREE.SphereGeometry(.12, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), M.iron); cover.rotation.z = Math.PI / 2; cover.position.set(RX - .07, axY, 0); cover.scale.set(.5, 1, 1); gDrive.add(cover);
    for (const sd of [1, -1]) { const t = mesh(new THREE.CylinderGeometry(.036, .045, TR - .2, 24), M.chassis, RX, axY, sd * (TR / 2 + .03)); t.rotation.x = Math.PI / 2; gDrive.add(t); }
    for (const sd of [1, -1]) {
      if (P.rs === 'coil') {
        gSusp.add(coil(V(RX, axY + .06, sd * (FW - .02)), V(RX, FY + .16, sd * (FW - .02)), .055, 6, .008, M.spring || M.steel));
        gSusp.add(tubeMesh([V(RX + .05, axY - .07, sd * (FW + .03)), V(RX + .7, FY - .04, sd * (FW + .03))], .02, M.chassis)); // lower trailing arm
        gSusp.add(tubeMesh([V(RX + .05, axY + .12, sd * .2), V(RX + .5, FY + .02, sd * (FW - .1))], .017, M.chassis)); // upper arm
        gSusp.add(tubeMesh([V(RX - .1, axY - .04, sd * (FW + .08)), V(RX - .16, FY + .18, sd * (FW + .05))], .019, M.blackPaint, 12, 0));
      } else {
        const L = 1.3, arch = .09, ly = axY - .055;
        for (let k = 0; k < 5; k++) {
          const ll = L * (1 - k * .14), pts = []; for (let i = 0; i <= 28; i++) { const x = RX - ll / 2 + ll * i / 28, u = (x - RX) / (L / 2); pts.push(V(x, ly + arch * u * u - k * .009, 0)); }
          const leaf = mesh(sweep(rrect(.008, .055, .002, 1), pts, V(0, 0, 1)), M.chassis); leaf.position.z = sd * FW; gSusp.add(leaf);
        }
        for (const dx of [-.045, .045]) gSusp.add(tubeMesh([V(RX + dx, axY + .02, sd * (FW + .028)), V(RX + dx, ly - .06, sd * (FW + .028)), V(RX + dx, ly - .08, sd * FW), V(RX + dx, ly - .06, sd * (FW - .028)), V(RX + dx, axY + .02, sd * (FW - .028))], .007, M.steel, 6, .3));
        gSusp.add(tubeMesh([V(RX + .12 * sd, axY - .05, sd * (FW + .06)), V(RX + .22 * sd, FY + .14, sd * (FW + .06))], .019, M.blackPaint, 12, 0));
      }
    }
  }

  /* ================= FRONT SUSPENSION + STEERING ================= */
  const kz = TF - .1; // knuckle z
  if (P.fs === 'beam' || P.fs === 'solid4') {
    const yA = P.fs === 'solid4' ? (() => () => WR)() : (() => { const k0 = WR + .015; return z => k0 - .05 * Math.cos(z / kz * Math.PI / 2) ** 2; })();
    if (P.fs === 'solid4') {
      const pump = mesh(lathe([[0, -.09], [.07, -.085], [.11, -.04], [.12, 0], [.11, .05], [.07, .09], [0, .095]], 40), M.iron); pump.rotation.x = Math.PI / 2; pump.position.set(FX, WR, .15); gDrive.add(pump);
      for (const sd of [1, -1]) { const t = mesh(new THREE.CylinderGeometry(.04, .045, kz - (sd > 0 ? .25 : .05), 20), M.chassis, FX, WR, sd > 0 ? (kz + .25) / 2 : -(kz + .05) / 2); t.rotation.x = Math.PI / 2; gSusp.add(t); }
      gDrive.add(tubeMesh([V(tailX - .1, ey - .08, .12), V(FX - .12, WR + .02, .15)], .03, M.steel, 12)); // front driveshaft
      gDrive.add(mesh(new RoundedBoxGeometry(.25, .22, .22, 3, .03), M.alu, tailX - .1, ey - .06, .05)); // transfer case
    } else {
      const I = [[-.045, -.022], [-.045, .022], [-.037, .022], [-.037, .006], [.037, .006], [.037, .022], [.045, .022], [.045, -.022], [.037, -.022], [.037, -.006], [-.037, -.006], [-.037, -.022]];
      const path = []; for (let z = -kz; z <= kz + 1e-6; z += .03) path.push(V(FX, yA(z), z));
      gSusp.add(mesh(sweep(I, path, V(1, 0, 0)), M.chassis));
    }
    for (const sd of [1, -1]) {
      if (P.fsSpring === 'coil') {
        gSusp.add(coil(V(FX - .02, WR + .05, sd * (FW - .02)), V(FX - .02, FY + .18, sd * (FW - .02)), .065, 5, .01, M.steel));
        gSusp.add(tubeMesh([V(FX, WR - .03, sd * (FW + .04)), V(FX - .7, FY - .02, sd * (FW + .04))], .022, M.chassis)); // radius arm
      } else {
        const L = .95, x0 = FX - L / 2, arch = .07, ly = (P.fs === 'solid4' ? WR + .05 : WR + .045);
        for (let k = 0; k < 6; k++) {
          const ll = L * (1 - k * .12), pts = []; for (let i = 0; i <= 24; i++) { const x = FX - ll / 2 + ll * i / 24, u = (x - FX) / (L / 2); pts.push(V(x, ly + arch * u * u - k * .0085, 0)); }
          const leaf = mesh(sweep(rrect(.0075, .05, .002, 1), pts, V(0, 0, 1)), M.chassis); leaf.position.z = sd * FW; gSusp.add(leaf);
        }
        for (const ex2 of [x0, x0 + L]) gSusp.add(mesh(new THREE.TorusGeometry(.018, .006, 8, 20), M.chassis, ex2, ly + arch + .012, sd * FW));
      }
      gSusp.add(tubeMesh([V(FX - .09, WR - .01, sd * (FW + .05)), V(FX - .15, FY + .16, sd * (FW + .05))], .02, M.blackPaint, 12, 0));
      gSusp.add(tubeMesh([V(FX, WR - .02, sd * kz), V(FX - .14, WR - .05, sd * (kz - .03))], .012, M.chassis)); // steering arm
    }
    gSusp.add(tubeMesh([V(FX - .14, WR - .05, -kz + .03), V(FX - .14, WR - .055, 0), V(FX - .14, WR - .05, kz - .03)], .011, M.chassis));
  } else if (P.fs === 'twinbeam') {
    for (const sd of [1, -1]) {
      // each beam runs from its wheel to a pivot on the far frame rail
      const I = rrect(.07, .045, .01, 2);
      const path = [V(FX, WR - .02, sd * kz), V(FX + .02, WR - .06, 0), V(FX + .03, WR - .02, -sd * (FW - .02))];
      gSusp.add(mesh(sweep(I, path, V(1, 0, 0), { caps: true }), M.chassis));
      gSusp.add(coil(V(FX + .02, WR + .02, sd * (kz - .12)), V(FX + .02, FY + .2, sd * (kz - .12)), .07, 5, .011, M.steel));
      gSusp.add(tubeMesh([V(FX, WR - .03, sd * (kz - .05)), V(FX - .75, FY - .03, sd * (FW - .02))], .02, M.chassis)); // radius arm
      gSusp.add(tubeMesh([V(FX - .1, WR - .02, sd * (kz - .04)), V(FX - .14, FY + .16, sd * (kz - .08))], .02, M.blackPaint, 12, 0));
    }
    gSusp.add(tubeMesh([V(FX - .14, WR - .06, -kz + .03), V(FX - .14, WR - .06, kz - .03)], .011, M.chassis));
  } else {
    // A-arm (SLA) independent front: coil spring (GM/Ford style) or longitudinal torsion bar (Mopar style)
    const lowY = WR - .09, upY = WR + .13, inZ = FW - .02;
    for (const sd of [1, -1]) {
      const kn = V(FX, WR, sd * kz);
      gSusp.add(mesh(new RoundedBoxGeometry(.05, .26, .05, 2, .015), M.iron, FX, WR + .02, sd * (kz - .02)));
      gSusp.add(tubeMesh([V(FX + .14, lowY + .02, sd * inZ), V(FX, lowY, sd * (kz - .04)), V(FX - .16, lowY + .02, sd * inZ)], .016, M.chassis, 10, 0));
      gSusp.add(tubeMesh([V(FX + .1, upY + .05, sd * (inZ + .03)), V(FX, upY, sd * (kz - .06)), V(FX - .12, upY + .05, sd * (inZ + .03))], .013, M.chassis, 10, 0));
      if (P.fs === 'torsion') {
        gSusp.add(tubeMesh([V(FX - .1, lowY + .02, sd * inZ), V(FX - 1.35, FY - .02, sd * (inZ - .05))], .014, M.steel));
        gSusp.add(tubeMesh([V(FX + .02, lowY + .02, sd * (kz - .12)), V(FX + .03, upY + .14, sd * (kz - .14))], .019, M.blackPaint, 12, 0));
      } else {
        gSusp.add(coil(V(FX, lowY + .03, sd * (kz - .16)), V(FX, FY + .17, sd * (kz - .2)), .06, 5, .01, M.steel));
        gSusp.add(tubeMesh([V(FX, lowY + .04, sd * (kz - .16)), V(FX, FY + .19, sd * (kz - .2))], .016, M.blackPaint, 12, 0));
      }
      gSusp.add(tubeMesh([V(FX - .12, WR - .03, sd * (kz - .02)), V(FX - .14, WR - .04, sd * .35)], .011, M.chassis)); // tie rod
    }
    gSusp.add(tubeMesh([V(FX - .14, WR - .04, -.35), V(FX - .14, WR - .04, .35)], .012, M.chassis)); // center link
    // sway bar
    gSusp.add(tubeMesh([V(FX - .02, lowY + .02, kz - .2), V(FX + .25, lowY + .06, FW - .05), V(FX + .3, lowY + .08, 0), V(FX + .25, lowY + .06, -FW + .05), V(FX - .02, lowY + .02, -kz + .2)], .012, M.chassis));
  }
  // steering box on the driver rail and column
  gSusp.add(mesh(new RoundedBoxGeometry(.12, .1, .09, 3, .02), M.iron, ex + len / 2 - .05, FY + .05, -(FW + .08)));
  gSusp.add(tubeMesh([V(ex + len / 2 - .05, FY + .1, -(FW + .06)), V(P.colX || ex - .8, P.colY || ey + .45, -.38)], .021, M.blackPaint));

  /* ================= EXHAUST ================= */
  {
    const tailZ = P.exh === 'dual' ? [1, -1] : [1];
    const ends = P.exh === 'dual' ? P._exh.length === 2 ? P._exh : [P._exh[0], P._exh[0].map(p => p.clone().setZ(-p.z))] : [P._exh[0]];
    if (P.exh === 'dual' && !v8) ends.length = 1;
    ends.forEach((s, i) => {
      const sd = Math.sign(s[2].z) || 1, z = sd * .3, y = FY - .12;
      const pts = [...s, V(FX - 1.5, y, z), V((FX + RX) / 2 - .2, y, z)];
      if (ends.length === 1 && P.exh === 'dual') pts.splice(3, 0); // y-pipe not drawn
      gExhaust.add(tubeMesh(pts, .024, M.exhaust, 12));
      const mx = (FX + RX) / 2 - .5;
      gExhaust.add(mesh(new RoundedBoxGeometry(.55, .12, .2, 4, .055), M.exhaust, mx, y, z));
      const sideOut = P.exhSide;
      const tail = sideOut ? [V(mx - .28, y, z), V(RX + .5, y, z), V(RX + .3, y + .05, sd * (TR - .15))]
        : [V(mx - .28, y, z), V(RX + .3, y, z), V(RX + .05, axY + .2, z * .9), V(RX - .25, y + .05, z), V(P.x1 + .05, y + .02, z)];
      gExhaust.add(tubeMesh(tail, .022, M.exhaust, 12));
    });
    void tailZ;
  }

  /* ================= FUEL ================= */
  {
    const t = P.tank; gFuel.add(mesh(new RoundedBoxGeometry(t.l, t.h, t.w, 4, .04), M.blackPaint, t.x, t.y, t.z || 0));
    gFuel.add(tubeMesh([V(t.x + t.l / 2, t.y - t.h / 2 + .02, (t.z || 0) - .1), V(t.x + .5, FY - .03, -FW + .08), V(ex - .2, FY, -FW + .08), V(ex + .1, ey + .4, -.05)], .005, M.steel, 6));
  }

  /* ================= WHEELS, TIRES, BRAKES ================= */
  const wheels = [];
  const tw = P.tireW || .1, R = WR;
  const tireProfile = (() => {
    const W = tw, rr = P.rimR || .19, side = [[rr + .015, -W * .8], [rr + .04, -W * .95], [R - .06, -W], [R - .025, -W * .93], [R - .006, -W * .8]];
    const grooves = [-.5, -.17, .17, .5].map(f => f * W); const tread = [[R, -W * .72]];
    for (const gy of grooves) tread.push([R, gy - .005], [R - .009, gy - .003], [R - .009, gy + .003], [R, gy + .005]);
    tread.push([R, W * .72]);
    return [...side, ...tread, ...side.slice().reverse().map(([r, y]) => [r, -y])];
  })();
  const lugs = P.lugs || 5;
  const wheelAt = (x, z, front) => {
    const sd = Math.sign(z), wg = new THREE.Group(); wg.position.set(x, WR, z);
    const spin = new THREE.Group(); wg.add(spin);
    const tire = mesh(lathe(tireProfile, 120), M.tire); tire.rotation.x = Math.PI / 2; spin.add(tire);
    if (P.whitewall) { M.whitewall ??= new THREE.MeshStandardMaterial({ color: '#e6e3da', roughness: .8, side: THREE.DoubleSide }); spin.add(mesh(new THREE.RingGeometry(R * .80, R * .835, 72), M.whitewall, 0, 0, sd * (tw + .0012))); }
    const rr = P.rimR || .19, W = tw * .82;
    const rimProf = [[rr, -W], [rr + .006, -W + .004], [rr - .004, -W + .012], [rr - .015, -W * .6], [rr - .02, 0], [rr - .015, W * .6], [rr - .004, W - .012], [rr + .006, W - .004], [rr, W], [rr - .01, W - .01], [rr - .03, W * .55], [rr - .05, W * .5], [rr * .55, W * .35], [rr * .4, W * .5], [rr * .25, W * .55]];
    const wm = P.wheel === 'rally' ? M.steel : P.wheel === 'chrome' ? M.chrome : M.paintWheel || M.paint;
    const rim = mesh(lathe(rimProf.map(([r, y]) => [r, y * sd]), 96), wm); rim.rotation.x = Math.PI / 2; spin.add(rim);
    if (P.wheel === 'rally') {
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, s = mesh(new RoundedBoxGeometry(.05, .03, .02, 2, .009), M.dark, Math.cos(a) * rr * .72, Math.sin(a) * rr * .72, sd * W * .42); s.rotation.z = a; spin.add(s); }
      const c = mesh(lathe([[0, 0], [.06, 0], [.065, .01], [.05, .025], [0, .03]], 32), M.chrome); c.rotation.x = sd * Math.PI / 2; c.position.z = sd * W * .52; spin.add(c);
      const ring = mesh(new THREE.TorusGeometry(rr - .012, .006, 8, 64), M.chrome, 0, 0, sd * (W - .006)); spin.add(ring);
    } else if (P.wheel === 'cap') {
      const c = mesh(lathe([[0, 0], [rr - .02, 0], [rr - .025, .012], [rr * .6, .035], [rr * .2, .045], [0, .046]], 64), M.chrome); c.rotation.x = sd * Math.PI / 2; c.position.z = sd * W * .45; spin.add(c);
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, f = mesh(new THREE.BoxGeometry(.004, rr * .35, .006), M.satinChrome, Math.cos(a) * rr * .55, Math.sin(a) * rr * .55, sd * (W * .45 + .03)); f.rotation.z = a + Math.PI / 2; spin.add(f); }
    } else if (P.wheel === 'dome') { // painted steel wheel with a small domed hubcap
      const c = mesh(lathe([[0, 0], [.122, 0], [.124, .008], [.112, .026], [.085, .044], [.045, .054], [0, .057]], 56), M[P.capMat] || M.chrome); c.rotation.x = sd * Math.PI / 2; c.position.z = sd * W * .42; spin.add(c);
    } else {
      for (let i = 0; i < lugs; i++) { const a = i / lugs * Math.PI * 2, n = mesh(hexGeo(.02, .016), M.steel, Math.cos(a) * .065, Math.sin(a) * .065, sd * W * .4); n.rotation.x = Math.PI / 2; spin.add(n); }
      const cap = mesh(new THREE.SphereGeometry(.05, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.chrome, 0, 0, sd * W * .38); cap.rotation.x = sd * Math.PI / 2; spin.add(cap);
      const ring = mesh(new THREE.TorusGeometry(rr - .012, .005, 8, 64), M.chrome, 0, 0, sd * (W - .006)); spin.add(ring);
    }
    const disc = (front ? P.fb : P.rb) === 'disc';
    if (disc) {
      const rot = mesh(lathe([[.06, -.012], [rr - .03, -.012], [rr - .03, .012], [.06, .012]], 48), M.iron); rot.rotation.x = Math.PI / 2; rot.position.z = -sd * .045; spin.add(rot); rot.userData.sys = 'brakes';
      const cal = mesh(new RoundedBoxGeometry(.09, .12, .06, 3, .015), M.iron, -.1, .1, -sd * .045); cal.rotation.z = .5; cal.userData.sys = 'brakes'; wg.add(cal);
      const sh = mesh(new THREE.CylinderGeometry(rr - .03, rr - .03, .004, 40), M.chassis, 0, 0, -sd * .075); sh.rotation.x = Math.PI / 2; sh.userData.sys = 'brakes'; wg.add(sh);
    } else {
      const dr = rr - .035;
      const drum = mesh(lathe([[.05, 0], [dr, 0], [dr + .007, .01], [dr + .007, .07], [dr, .075], [dr - .01, .075]], 64), M.iron); drum.rotation.x = -sd * Math.PI / 2; drum.position.z = -sd * .01; spin.add(drum);
      const bp = mesh(lathe([[.05, 0], [dr - .01, .005], [dr, .02], [dr + .003, .03]], 64), M.chassis); bp.rotation.x = sd * Math.PI / 2; bp.position.z = -sd * .09;
      drum.userData.sys = 'brakes'; bp.userData.sys = 'brakes'; wg.add(bp);
      const wc = mesh(new THREE.CylinderGeometry(.015, .015, .06, 12), M.iron, 0, .1, -sd * .095); wc.rotation.z = Math.PI / 2; wc.userData.sys = 'brakes'; wg.add(wc);
    }
    wg.userData.spin = spin; wheels.push(wg); gWheels.add(wg);
    return wg;
  };
  for (const [x, z, f] of [[FX, TF, 1], [FX, -TF, 1], [RX, TR, 0], [RX, -TR, 0]]) wheelAt(x, z, f);
  // brake lines from the master cylinder on the driver-side firewall
  const mc = P.mc || V(ex - .62, ey + .42, -.45);
  gBrakes.add(mesh(new RoundedBoxGeometry(.14, .07, .08, 3, .015), M.iron, mc.x, mc.y, mc.z));
  if (P.booster) { const bo = mesh(new THREE.CylinderGeometry(.11, .11, .1, 32), M.blackPaint, mc.x - .12, mc.y, mc.z); bo.rotation.z = Math.PI / 2; gBrakes.add(bo); }
  for (const [x, z] of [[FX, TF], [FX, -TF], [RX, TR], [RX, -TR]]) {
    const s = Math.sign(z);
    const pts = x > 0 ? [mc, V(mc.x + .1, FY + .1, -FW + .05), V(FX - .2, FY + .04, s * FW), V(FX - .05, WR + .12, s * (kz - .05))]
      : [mc, V(mc.x, FY + .02, -FW + .12), V(RX + .3, FY + .02, -FW + .12), V(RX + .05, WR + .08, 0), V(RX, WR + .08, s * .5), V(RX, WR + .1, s * (TR - .12))];
    gBrakes.add(tubeMesh(pts, .0035, M.copper, 5));
  }
  return wheels;
}
