/* Bare Metal Manual: buildVehicle() puts the truck together: body (likeness.js), interior and running gear (chassis.js),
   grouped by system with an anchor point for each callout. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { V, mesh } from './core.js';
import { buildChassis } from './chassis.js';
import { buildLikeness } from './likeness.js';

const TAU = Math.PI * 2;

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

/* full vehicle: body + chassis + system groups. */
export function buildVehicle(M, spec) {
  const root = new THREE.Group(), body = [], sys = {};
  const S = (k) => { const g = new THREE.Group(); g.name = k; root.add(g); sys[k] = { group: g, anchor: V() }; return g; };
  const B = o => { o.traverse(c => c.isMesh && body.push(c)); return o; };
  const G = { root };
  for (const k of ['body', 'frame', 'engine', 'drivetrain', 'suspension', 'brakes', 'exhaust', 'cooling', 'fuel', 'electrical', 'wheels']) G['g' + { body: 'Body', frame: 'Frame', engine: 'Engine', drivetrain: 'Drive', suspension: 'Susp', brakes: 'Brakes', exhaust: 'Exhaust', cooling: 'Cool', fuel: 'Fuel', electrical: 'Elec', wheels: 'Wheels' }[k]] = S(k);
  const { A } = buildLikeness(M, spec, o => B(G.gBody.add(o)), { interior });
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
