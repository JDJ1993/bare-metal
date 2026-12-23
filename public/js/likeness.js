/* Bare Metal Manual: bodies that follow a specific vehicle's proportions and features, built on sheetmetal.js.
   Wheelbase, overall length, height and tread are published figures (docs/specs/body-dimensions.md); everything in between is
   shaped by eye. Never add manufacturer logos, badges, script or plate text here. */
/* muscle cars: likeness-muscle.js, Ford and Dodge trucks: likeness-trucks.js, shared parts: likeness-parts.js */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { V, IN, kf, mesh } from './core.js';
import { grid, both, tub, rearSeat, handle, mirror, pickupBox } from './likeness-parts.js';
import { MUSCLE } from './likeness-muscle.js';
import { TRUCKS } from './likeness-trucks.js';
import { CHEVY } from './likeness-chevy.js';
import { FORD } from './likeness-ford.js';
import { DODGE } from './likeness-dodge.js';
import { makeShell, shellGeometry, endFace, wheelwells, greenhouse, roundPoly, ring, bars, seam, topSeam, headlamp, blade, loop, line } from './sheetmetal.js';

const L = { ...MUSCLE, ...TRUCKS, ...CHEVY, ...FORD, ...DODGE };

/* ===== 1965-66 Mustang: wb 108, 181.6 long, 68.2 wide, 51.1 high ===== */
L.mustang65 = o => {
  const FX = 54 * IN, RX = -FX, WR = .318, x0 = 2.115, x1 = -2.375;
  const rec = x => x > 1.0 || x < -.80 ? 0 : x > -.70 ? .046 * Math.min(1, (1.0 - x) / 1.4) : .046 * (x + .80) / .10; // side cove, deepest at the scoop
  const S = {
    x0, x1, side: 5, blend: .3,
    bot: kf([[x0, .305], [FX + .5, .285], [FX + .36, .27], [FX - .45, .235], [RX + .45, .235], [RX - .4, .29], [x1, .335]]),
    lines: [
      { y: kf([[x0, .27], [FX, .23], [RX, .23], [x1, .30]]), z: kf([[x0, .72], [FX, .79], [RX, .79], [x1, .73]]) },
      { y: x => .43 - rec(x) * .4, z: kf([[x0, .775], [FX, .848], [0, .846], [RX, .85], [x1, .79]]), r: .05 },
      { y: x => .585 - (x < -.4 ? 0 : .0), z: x => kf([[x0, .795], [FX, .858], [0, .858], [RX, .86], [x1, .805]])(x) - rec(x), r: .02 },
      { y: x => .622, z: kf([[x0, .80], [FX, .866], [0, .866], [RX, .866], [x1, .81]]), r: .012 },
      { y: kf([[x0, .745], [FX, .78], [0, .80], [RX, .81], [x1, .77]]), z: kf([[x0, .785], [FX, .842], [0, .838], [RX, .842], [x1, .79]]), r: .05 },
      { y: kf([[x0, .792], [x0 - .07, .824], [FX, .862], [.3, .893], [-.7, .893], [-1.05, .915], [RX - .3, .915], [x1, .885]]), z: kf([[x0, .745], [FX, .795], [0, .795], [RX, .80], [x1, .745]]), r: .035 },
      { y: kf([[x0, .800], [x0 - .07, .826], [FX, .862], [.3, .905], [-1.2, .912], [x1, .882]]), z: kf([[x0, .62], [FX, .65], [.4, .69], [-1.2, .67], [x1, .64]]), r: .05 },
      { y: kf([[x0, .812], [x0 - .07, .842], [FX, .892], [.6, .934], [-1.2, .925], [x1, .892]]), z: kf([[x0, .22], [FX, .24], [.6, .27], [x1, .25]]), r: .06 },
      { y: kf([[x0, .818], [x0 - .07, .850], [FX, .902], [.6, .942], [-1.2, .928], [x1, .895]]), z: 0 },
    ],
    arches: [{ x: FX, y: WR - .02, rx: .355, ry: .365, p: 2.15 }, { x: RX, y: WR - .02, rx: .35, ry: .345, p: 2.15 }],
    nose: (y, z) => .045 - .085 * (z / .8) ** 2.2 - (y < .5 ? (.5 - y) * .7 : 0) + (y > .72 ? (y - .72) * .28 : 0),
    tail: (y, z) => .02 * (z / .8) ** 2 - (y > .6 ? (y - .6) * .12 : 0) + (y < .5 ? (.5 - y) * .5 : 0),
    open: [.50, -1.12, 6],
  };
  const side = (x, y) => .775 - Math.max(0, y - .88) * .40 - Math.max(0, y - 1.12) * .28 - Math.max(0, -x - .7) * .06;
  const GH = {
    rail: [[.44, .905], [.20, 1.085], [-.06, 1.236], [-.34, 1.258], [-.68, 1.252], [-.92, 1.222], [-1.08, 1.09], [-1.27, .905]],
    ctr: [[.62, .940], [.33, 1.115], [.02, 1.265], [-.32, 1.298], [-.68, 1.292], [-.95, 1.246], [-1.18, 1.10], [-1.42, .925]],
    seg: [2, 5], side, belt: () => .885, bl: { t: .80, a: .08, b: .93, t2: .84 },
    dlo: [roundPoly([[.31, .925], [-.02, 1.205], [-.50, 1.222], [-.74, 1.198], [-.80, 1.12, .05], [-.80, .925]], .03)], posts: [[.10, .925, .055, 1.14, .008], [-.555, .925, -.555, 1.215, .007]],
  };
  return {
    S, GH, FX, RX, WR,
    detail(sh, M, add) {
      const grl = roundPoly([[-.415, .575], [.415, .575], [.475, .745], [-.475, .745]], .022);
      const cutLamp = ring(.63, .655, .098);
      endFace(sh, 'front', [{ pts: grl, both: false, depth: .085, back: M.dark, wall: M.paint, trim: .007 }, { pts: cutLamp, depth: .05, back: M.dark }], M, add);
      // honeycomb-style mesh, one bright bar, no emblem
      bars(sh, 'front', grid(-.405, .405, .585, .737, 46, 9), .07, .0025, .004, M.satinChrome, add);
      bars(sh, 'front', [[-.435, .662, .435, .662]], .045, .016, .014, M.chrome, add);
      headlamp(sh, .63, .655, .088, .03, M, add);
      for (const s of [1, -1]) for (const y of [.60, .645, .69]) { const p = []; for (let i = 0; i <= 5; i++) { const z = .478 + .042 * i / 5; p.push(V(sh.front(y, z) + .001, y, s * z)); } line(p, .007, M.dark, add); }
      for (const s of [1, -1]) { const y = .395, z = .55, l = mesh(new THREE.CylinderGeometry(.04, .04, .02, 32), M.amber, sh.front(y, z) + .003, y, s * z); l.rotation.z = Math.PI / 2; l.scale.z = 1.35; add(l); }
      const f = z => sh.front(.5, z) + .075;
      blade([[f(0), 0], [f(.3), .3], [f(.6), .6], [f(.74) - .012, .75], [x0 - .06, .835], [x0 - .26, .868]], .50, .075, .04, M, add);
      for (const s of [1, -1]) { const g = mesh(new RoundedBoxGeometry(.04, .15, .035, 3, .015), M.chrome, f(.36) - .02, .43, s * .36); g.rotation.z = .35; add(g); }
      // tail: three upright lenses a side, plain fuel cap
      endFace(sh, 'rear', [0, 1, 2].map(i => ({ pts: roundPoly([[.53 + i * .064, .60], [.586 + i * .064, .60], [.586 + i * .064, .765], [.53 + i * .064, .765]], .012), depth: .012, back: M.redLens, trim: .005 })), M, add);
      const cap = mesh(new THREE.CylinderGeometry(.062, .066, .03, 40), M.chrome, sh.rear(.68, 0) - .012, .68, 0); cap.rotation.z = Math.PI / 2; add(cap);
      const r = z => sh.rear(.5, z) - .06;
      blade([[r(0), 0], [r(.4), .4], [r(.7), .7], [x1 + .02, .83], [x1 + .24, .868]], .50, .085, .035, M, add);
      for (const s of [1, -1]) { // gill at the end of the cove
        const p = [[-.60, .425], [-.735, .43], [-.752, .45], [-.752, .52], [-.752, .585], [-.735, .605], [-.56, .608]].map(([x, y]) => V(x, y, s * (sh.sideZ(x, y) + .004))); line(p, .006, M.chrome, add);
        seam(sh, [[.38, .27], [.40, .5], [.40, .7], [.37, .87]], s, M, add); seam(sh, [[-.60, .27], [-.60, .5], [-.60, .87]], s, M, add);
      }
      handle(sh, -.47, .80, M, add); mirror(sh, .27, .90, M, add);
      topSeam(sh, [[x0 - .02, .60], [FX, .655], [.62, .70]], M, add); topSeam(sh, [[x0 - .02, -.60], [FX, -.655], [.62, -.70]], M, add);
      for (const s of [1, -1]) topSeam(sh, [[-1.45, s * .62], [x1 + .02, s * .61]], M, add);
      tub(M, add, .52, -1.2, .70, .30, .86); rearSeat(M, add, -.78, .48, .5);
    },
    inter: { dashX: .36, dashY: .90, seatX: -.12, seatY: .45, w: .36, bench: false, wheelY: .93 },
    P: { FX, RX, TF: 28 * IN, TR: 28 * IN, WR, FY: .28, FW: .38, EX: FX - .22, frame: 'unibody', tireW: .092, rimR: .185, wheel: o.wheel || 'cap', whitewall: true, radX: FX + .42, tank: { x: RX - .5, y: .42, w: .8, l: .42, h: .16 } },
  };
};

/* ===== 1967-69 Camaro: wb 108, 184.6 (1969: 186) long, 72.3 (74) wide, about 51 high ===== */
L.camaro67 = o => {
  const n = o.year === 1969, FX = 54 * IN, RX = -FX, WR = .325, x0 = n ? 2.235 : 2.225, x1 = n ? -2.375 : -2.335, W = n ? .938 : .916;
  // 1969: creases that trail back from the top of both wheel openings
  const sw = x => { if (!n) return 0; const g = (a, b) => x < a && x > b ? Math.sin(Math.PI * Math.min(1, (a - x) / .25) / 2) * Math.max(0, 1 - Math.max(0, a - x - .25) / (a - b - .25)) : 0; return 0.036 * Math.max(g(FX + .1, -.5), g(RX + .1, x1)); };
  const S = {
    x0, x1, side: 5, blend: .34,
    bot: kf([[x0, .30], [FX + .5, .28], [FX + .37, .26], [FX - .45, .225], [RX + .45, .225], [RX - .4, .29], [x1, .34]]),
    lines: [
      { y: kf([[x0, .27], [FX, .22], [RX, .22], [x1, .31]]), z: kf([[x0, W - .19], [FX, W - .09], [RX, W - .09], [x1, W - .15]]) },
      { y: .40, z: kf([[x0, W - .11], [FX, W - .03], [0, W - .035], [RX, W - .025], [x1, W - .09]]), r: .09 },
      { y: kf([[x0, .56], [FX, .59], [0, .595], [RX, .60], [x1, .58]]), z: x => kf([[x0, W - .075], [FX, W - .006], [0, W - .014], [RX, W - .004], [x1, W - .06]])(x), r: .06 },
      { y: kf([[x0, .63], [FX, .675], [0, .655], [RX, .69], [x1, .65]]), z: x => kf([[x0, W - .07], [FX, W], [0, W - .012], [RX, W], [x1, W - .055]])(x) + sw(x) * .6, r: n ? .014 : .03 },
      { y: kf([[x0, .72], [FX, .79], [0, .80], [-.6, .81], [RX, .84], [x1, .77]]), z: kf([[x0, W - .085], [FX, W - .035], [0, W - .05], [-.5, W - .05], [RX, W - .035], [x1, W - .075]]), r: .07 },
      { y: kf([[x0, .752], [x0 - .08, .786], [FX + .1, .848], [.3, .868], [-.42, .866], [-.88, .916], [RX - .1, .915], [x1 + .2, .885], [x1, .865]]), z: kf([[x0, W - .15], [FX, W - .10], [0, W - .11], [RX, W - .10], [x1, W - .13]]), r: .045 },
      { y: kf([[x0, .758], [x0 - .08, .792], [FX, .855], [.3, .885], [-1.2, .905], [x1, .868]]), z: kf([[x0, .64], [FX, .67], [.4, .70], [-1.2, .67], [x1, .64]]), r: .06 },
      { y: kf([[x0, .775], [x0 - .08, .812], [FX, .885], [.55, .922], [-1.2, .915], [x1, .876]]), z: kf([[x0, .20], [FX, .25], [.6, .30], [x1, .25]]), r: .1 },
      { y: kf([[x0, .782], [x0 - .08, .820], [FX, .895], [.55, .93], [-1.2, .918], [x1, .878]]), z: 0 },
    ],
    arches: [{ x: FX, y: WR - .02, rx: .365, ry: n ? .35 : .365, p: n ? 2.5 : 2.05 }, { x: RX, y: WR - .02, rx: .365, ry: n ? .345 : .355, p: n ? 2.5 : 2.05 }],
    nose: (y, z) => .06 - .15 * (z / .85) ** 2.4 - (y < .5 ? (.5 - y) * .8 : 0) - (y > .70 ? (y - .70) * .2 : 0),
    tail: (y, z) => .045 * (z / .85) ** 2.4 + (y < .52 ? (.52 - y) * .5 : 0) - (y > .6 ? (y - .6) * .10 : 0),
    open: [.42, -1.12, 6],
  };
  const side = (x, y) => .80 - Math.max(0, y - .87) * .44 - Math.max(0, y - 1.10) * .30 - Math.max(0, -x - .7) * .07;
  const GH = {
    rail: [[.36, .88], [.10, 1.075], [-.16, 1.226], [-.42, 1.250], [-.72, 1.240], [-.94, 1.205], [-1.13, 1.08], [-1.40, .905]],
    ctr: [[.56, .925], [.25, 1.105], [-.08, 1.256], [-.40, 1.293], [-.72, 1.284], [-.97, 1.232], [-1.24, 1.09], [-1.55, .915]],
    seg: [2, 5], side, belt: () => .865, bl: { t: .80, a: .08, b: .93, t2: .86 },
    dlo: [roundPoly([[.24, .90], [-.12, 1.195], [-.56, 1.212], [-.80, 1.185], [-.93, 1.06, .06], [-.80, .905, .06]], .03)],
    posts: (o.year === 1967 ? [[.02, .90, -.02, 1.11, .008]] : []).concat([[-.60, .90, -.615, 1.205, .006]]),
  };
  return {
    S, GH, FX, RX, WR,
    detail(sh, M, add) {
      const top = n ? .715 : .712, bt = n ? .535 : .548;
      const g = roundPoly([[-.765, bt], [.765, bt], [n ? .80 : .785, top], [n ? -.80 : -.785, top]], n ? .03 : .075);
      endFace(sh, 'front', [{ pts: g, both: false, depth: .09, back: M.dark, wall: M.blackPaint, trim: .007 }], M, add);
      if (n) { bars(sh, 'front', grid(-.50, .50, .548, .704, 22, 6), .06, .006, .012, M.blackPaint, add); bars(sh, 'front', [[-.52, .628, 0, .628], [0, .628, .52, .628]], .045, .010, .012, M.satinChrome, add); }
      else bars(sh, 'front', grid(-.52, .52, .56, .70, 26, 6), .06, .005, .01, M.satinChrome, add);
      headlamp(sh, .635, .632, .083, .045, M, add);
      for (const s of [1, -1]) {
        if (n) { const y = .395, z = .50, l = mesh(new THREE.CylinderGeometry(.05, .05, .02, 32), M.lens, sh.front(y, z) + .003, y, s * z); l.rotation.z = Math.PI / 2; add(l);
          for (let i = 0; i < 3; i++) { const x = -.80 - i * .045; line([.60, .47].map((q, k) => V(x + k * .045, q, s * (sh.sideZ(x + k * .045, q) + .002))), .008, M.dark, add); } }
        else { const z = .475, y = .632, l = mesh(new RoundedBoxGeometry(.03, .062, .105, 4, .014), M.lens, sh.front(y, z) - .045, y, s * z); add(l); add(mesh(new RoundedBoxGeometry(.026, .074, .118, 4, .014), M.chrome, sh.front(y, z) - .05, y, s * z)); }
        if (o.year >= 1968) for (const [x, y, m] of [[FX + .56, .55, M.amber], [RX - .62, .56, M.redLens]]) add(mesh(new RoundedBoxGeometry(.11, .04, .014, 3, .006), m, x, y, s * (sh.sideZ(x, y) + .002)));
        seam(sh, [[.33, .26], [.34, .5], [.34, .7], [.30, .85]], s, M, add); seam(sh, [[-.70, .26], [-.72, .5], [-.72, .7], [-.70, .86]], s, M, add);
        for (const h of [s * .64]) topSeam(sh, [[x0 - .03, h * .97], [FX, h * 1.05], [.55, h * 1.09]], M, add);
        topSeam(sh, [[-1.58, s * .63], [x1 + .02, s * .62]], M, add);
      }
      const f = z => sh.front(.5, z) + .07;
      blade([[f(0), 0], [f(.3), .3], [f(.6), .6], [f(.75), .75], [x0 - .13, .865], [x0 - .32, W - .012]], .485, .085, .035, M, add);
      const tl = n ? [[.36, .74, M.redLens]] : [[.42, .565, M.lens], [.59, .735, M.redLens]];
      endFace(sh, 'rear', tl.map(([a, b, m]) => ({ pts: roundPoly([[a, .615], [b, .615], [b, .735], [a, .735]], .015), depth: .015, back: m, trim: n ? .004 : .009 })), M, add);
      for (const [a, b] of tl) bars(sh, 'rear', both(n ? [1, 2].map(i => { const z = a + (b - a) * i / 3; return [z, .617, z, .733]; }) : []), .008, .014, .012, M.paint, add);
      const r = z => sh.rear(.52, z) - .055; blade([[r(0), 0], [r(.4), .4], [r(.72), .72], [x1 + .07, .86], [x1 + .28, W - .012]], .515, .085, .035, M, add);
      handle(sh, -.59, .79, M, add); mirror(sh, .18, .875, M, add); tub(M, add, .44, -1.2, .73, .30, .85); rearSeat(M, add, -.85, .48, .5);
    },
    inter: { dashX: .28, dashY: .89, seatX: -.2, seatY: .44, w: .37, bench: false, wheelY: .92 },
    P: { FX, RX, TF: 59 * IN / 2, TR: 58.9 * IN / 2, WR, FY: .28, FW: .4, EX: FX - .28, frame: 'unibody', tireW: .105, rimR: .185, wheel: o.wheel || 'rally', radX: FX + .48, tank: { x: RX - .5, y: .42, w: .8, l: .42, h: .16 } },
  };
};

/* ===== shared 1967-72 Chevrolet truck front clip: grille by year, lamps, bumper ===== */
function chevyTruckFront(sh, M, add, y) {
  const x0 = sh.S.x0;
  const lampZ = .775, ly = .885;
  const open = roundPoly([[-.885, .755], [.885, .755], [.885, 1.015], [-.885, 1.015]], .03);
  endFace(sh, 'front', [{ pts: open, both: false, depth: y < 1969 ? .03 : .06, back: y < 1969 ? M.whiteTop : M.dark, wall: M.satinChrome, trim: y < 1969 ? .005 : .012 }], M, add);
  for (const s of [1, -1]) { // square lamp housings at both ends of the grille
    const h = mesh(new RoundedBoxGeometry(.05, .245, .205, 4, y >= 1971 ? .012 : .045), y >= 1971 ? M.blackPaint : M.satinChrome, sh.front(ly, lampZ) - .042, ly, s * lampZ); add(h);
  }
  headlamp(sh, lampZ, ly, .086, .008, M, add);
  if (y >= 1971) bars(sh, 'front', grid(-.655, .655, .768, 1.002, 26, 7), .03, .006, .014, M.satinChrome, add);
  else if (y >= 1969) {
    bars(sh, 'front', grid(-.655, .655, .77, 1.0, 40, 10), .045, .004, .01, M.blackPaint, add); bars(sh, 'front', [[-.665, .885, .665, .885]], .006, .068, .022, M.satinChrome, add);
    for (const s of [1, -1]) add(mesh(new RoundedBoxGeometry(.014, .05, .14, 3, .006), M.lens, sh.front(.885, .57) + .008, .885, s * .57));
  } else for (const [a, b] of [[.795, .868], [.910, .980]]) { // white panel with two trimmed slots, amber lamps at the ends of the lower one
    bars(sh, 'front', [[-.62, (a + b) / 2, .62, (a + b) / 2]], .022, b - a, .01, M.dark, add);
    loop(roundPoly([[-.62, a], [.62, a], [.62, b], [-.62, b]], .015).map(([z, q]) => V(sh.front(q, z) - .014, q, z)), .007, M.chrome, add);
    if (a < .85) for (const s of [1, -1]) add(mesh(new RoundedBoxGeometry(.014, .05, .15, 3, .006), M.amber, sh.front(.832, .52) - .012, .832, s * .52));
  }
  const f = z => sh.front(.70, z) + .055; blade([[f(0), 0], [f(.4), .4], [f(.75), .75], [f(.9) - .02, .93], [x0 - .12, 1.0]], .665, .155, .04, M, add);
  if (y >= 1971) for (const s of [1, -1]) add(mesh(new RoundedBoxGeometry(.02, .055, .17, 3, .01), M.amber, f(.55) + .018, .67, s * .55));
}

/* ===== 1967-72 C10 Fleetside, 115 in wheelbase: 188.5 long, about 71 high ===== */
L.c10_67 = o => {
  const y = o.year, FX = 57.5 * IN, RX = -FX, WR = .365, x0 = 2.225, cr = -.415, bx0 = -.44, x1 = -2.44, W = .995;
  const lo = [
    { y: .50, z: W - .075 }, { y: .64, z: W - .03, r: .06 }, { y: .845, z: W, r: .05 }, { y: .965, z: W - .004, r: .012 }, { y: .995, z: W - .032, r: .012 },
  ];
  const S = {
    x0, x1: cr, side: 5, blend: .25,
    bot: kf([[x0, .60], [FX + .5, .58], [FX + .42, .50], [FX - .45, .50], [cr, .50]]),
    lines: [...lo.map((l, i) => ({ ...l, z: kf([[x0, l.z - .03], [FX, l.z], [cr, l.z]]) })),
      { y: kf([[x0, 1.065], [FX, 1.105], [.5, 1.125], [cr, 1.125]]), z: kf([[x0, .885], [FX, .905], [cr, .905]]), r: .03 },
      { y: kf([[x0, 1.068], [FX, 1.112], [.5, 1.14], [cr, 1.14]]), z: kf([[x0, .79], [FX, .80], [cr, .84]]), r: .04 },
      { y: kf([[x0, y >= 1969 ? 1.105 : 1.085], [FX, 1.158], [.6, 1.19], [cr, 1.17]]), z: kf([[x0, .70], [FX, .72], [.6, .74], [cr, .70]]), r: .025 },
      { y: kf([[x0, y >= 1969 ? 1.108 : 1.09], [FX, 1.168], [.6, 1.20], [cr, 1.17]]), z: 0 }],
    arches: [{ x: FX, y: WR + .01, rx: .435, ry: .425, p: 2.5, lip: .007 }],
    nose: (yy, z) => .02 - .05 * (z / .95) ** 3 - (yy > 1.0 ? (yy - 1.0) * (y >= 1969 ? .15 : .45) : 0) - (yy < .72 ? (.72 - yy) * .35 : 0),
    open: [.60, cr + .02, 6],
  };
  const B = {
    x0: bx0, x1, side: 5, blend: .1, hollow: 7, bot: kf([[bx0, .50], [RX, .52], [x1, .56]]),
    lines: [...lo.map(l => ({ ...l })), { y: 1.115, z: .93, r: .02 }, { y: 1.122, z: .90, r: .008 }, { y: 1.10, z: .893 }, { y: 1.10, z: 0 }],
    arches: [{ x: RX, y: WR + .01, rx: .435, ry: .41, p: 2.5, lip: .007 }],
  };
  const side = (x, yy) => .892 - Math.max(0, yy - 1.12) * .20 - Math.max(0, yy - 1.55) * .25;
  const big = y >= 1968;
  const GH = {
    rail: [[.58, 1.13], [.43, 1.39], [.265, 1.662], [.12, 1.712], [-.14, 1.728], [-.335, 1.70], [-.38, 1.45], [-.40, 1.13]],
    ctr: [[.75, 1.195], [.54, 1.44], [.315, 1.70], [.13, 1.765], [-.14, 1.785], [-.365, 1.74], [-.412, 1.45], [-.42, 1.13]],
    seg: [2, 5], pow: 4, side, belt: () => 1.115, trimMat: M => M, bl: big ? { t: .88, a: .14, b: .74, t2: .90 } : { t: .52, a: .18, b: .72 },
    dlo: [roundPoly([[.465, 1.165], [.215, 1.62], [.15, 1.66], [-.20, 1.672], [-.255, 1.64], [-.275, 1.165]], .03)], posts: [[.225, 1.165, .19, 1.645, .009]],
  };
  delete GH.trimMat;
  return {
    S, B, GH, FX, RX, WR, truck: true,
    detail(sh, M, add, bed) {
      chevyTruckFront(sh, M, add, y);
      for (const s of [1, -1]) {
        if (y >= 1968) { add(mesh(new RoundedBoxGeometry(.105, .058, .016, 3, .007), M.amber, x0 - .24, .90, s * (sh.sideZ(x0 - .24, .90) + .003))); add(mesh(new RoundedBoxGeometry(.105, .058, .016, 3, .007), M.redLens, x1 + .22, .90, s * (bed.sideZ(x1 + .22, .90) + .003))); }
        seam(sh, [[.50, .53], [.50, .8], [.50, .96], [.49, 1.10]], s, M, add); seam(sh, [[-.32, .53], [-.32, .8], [-.32, 1.10]], s, M, add);
        topSeam(sh, [[x0 - .02, s * .80], [FX, s * .81], [.66, s * .83]], M, add);
      }
      topSeam(sh, Array.from({ length: 13 }, (_, i) => { const z = -.83 + 1.66 * i / 12; return [.70 + .09 * (1 - (z / .83) ** 2), z]; }), M, add);
      // bed: outer rear face with upright lamps, tailgate, wood-strip floor
      endFace({ ...bed, trimmed: x => bed.trimmed(x).slice(0, bed.lineRow(7)).concat([[1.10, .893], [1.10, 0]]) }, 'rear', [{ pts: roundPoly([[.915, .80], [.965, .80], [.965, 1.02], [.915, 1.02]], .012), depth: .012, back: M.redLens, trim: .006 }], M, add);
      for (const s of [1, -1]) line([V(x1 - .002, .60, s * .885), V(x1 - .002, 1.095, s * .885)], .003, M.dark, add);
      line([V(x1 - .002, .605, -.885), V(x1 - .002, .605, .885)], .003, M.dark, add);
      loop(roundPoly([[-.80, .72], [.80, .72], [.80, 1.01], [-.80, 1.01]], .04).map(([z, q]) => V(x1 - .001, q, z)), .005, M.paint, add);
      pickupBox(M, add, { bx0, x1, cr, RX });
      blade([[x1 - .06, 0], [x1 - .06, .5], [x1 - .055, .85], [x1 - .02, .97]], .60, .13, .035, M, add);
      handle(sh, -.21, 1.045, M, add); mirror(sh, .40, 1.16, M, add); tub(M, add, .58, -.39, .86, .52, 1.12);
    },
    inter: { dashX: .42, dashY: 1.17, seatX: -.10, seatY: .84, w: .42, bench: true, wheelY: 1.24, wheelR: .21 },
    P: { FX, RX, TF: 63.1 * IN / 2, TR: 61.1 * IN / 2, WR, FY: .53, FW: .43, EX: FX - .28, frame: 'ladder', tireW: .1, rimR: .19, wheel: o.wheel || 'steel', lugs: 5, radX: FX + .46, radH: .5, tank: { x: -.33, y: 1.0, w: 1.1, l: .12, h: .34 } },
  };
};

/* ===== 1969-72 K5 Blazer: wb 104, 177.5 long, 79 wide; C10 front clip with a one-piece body and lift-off top ===== */
L.blazer69 = o => {
  const y = o.year, FX = 52 * IN, RX = -FX, WR = .39, x0 = 2.085, x1 = -2.265, W = 1.0;
  const S = {
    x0, x1, side: 5, blend: .2,
    bot: kf([[x0, .62], [FX + .5, .60], [FX + .44, .53], [FX - .47, .53], [RX + .47, .53], [RX - .44, .58], [x1, .60]]),
    lines: [
      { y: .52, z: W - .075 }, { y: .65, z: W - .03, r: .06 }, { y: .845, z: kf([[x0, W - .03], [FX, W], [x1, W]]), r: .05 }, { y: .965, z: kf([[x0, W - .034], [FX, W - .004], [x1, W - .004]]), r: .012 }, { y: .995, z: kf([[x0, W - .062], [FX, W - .032], [x1, W - .032]]), r: .012 },
      { y: kf([[x0, 1.065], [FX, 1.105], [.4, 1.125], [x1, 1.125]]), z: kf([[x0, .885], [FX, .905], [x1, .905]]), r: .03 },
      { y: kf([[x0, 1.068], [FX, 1.112], [.4, 1.14], [x1, 1.14]]), z: kf([[x0, .79], [FX, .80], [x1, .84]]), r: .03 },
      { y: kf([[x0, 1.105], [FX, 1.158], [.5, 1.19], [x1, 1.15]]), z: kf([[x0, .70], [FX, .72], [.5, .74], [x1, .70]]), r: .025 },
      { y: kf([[x0, 1.108], [FX, 1.168], [.5, 1.20], [x1, 1.15]]), z: 0 }],
    arches: [{ x: FX, y: WR + .01, rx: .455, ry: .43, p: 2.5, lip: .008 }, { x: RX, y: WR + .01, rx: .455, ry: .43, p: 2.5, lip: .008 }],
    nose: (yy, z) => .02 - .05 * (z / .95) ** 3 - (yy > 1.0 ? (yy - 1.0) * .15 : 0) - (yy < .72 ? (.72 - yy) * .35 : 0),
    tail: () => 0, open: [.48, x1 + .03, 6],
  };
  const side = (x, yy) => .892 - Math.max(0, yy - 1.12) * .19 - Math.max(0, yy - 1.60) * .22;
  const GH = {
    rail: [[.46, 1.13], [.31, 1.39], [.145, 1.672], [0, 1.728], [-.80, 1.752], [-2.02, 1.735], [-2.12, 1.60], [-2.235, 1.13]],
    ctr: [[.63, 1.195], [.42, 1.45], [.195, 1.71], [0, 1.778], [-.80, 1.80], [-2.05, 1.775], [-2.14, 1.60], [-2.25, 1.135]],
    seg: [2, 5], pow: 5, side, belt: () => 1.115, bl: { t: .82, a: .20, b: .86, t2: .82 },
    dlo: [roundPoly([[.345, 1.165], [.095, 1.62], [.03, 1.66], [-.48, 1.675], [-.52, 1.63], [-.54, 1.165]], .03), roundPoly([[-.74, 1.205], [-.72, 1.655], [-1.82, 1.655], [-1.99, 1.205]], .05)], posts: [[.105, 1.165, .07, 1.645, .009]],
  };
  return {
    S, GH, FX, RX, WR,
    prep(M) { GH.roofMat = GH.sideMat = M.whiteTop; },
    detail(sh, M, add) {
      chevyTruckFront(sh, M, add, y);
      for (const s of [1, -1]) {
        add(mesh(new RoundedBoxGeometry(.105, .058, .016, 3, .007), M.amber, x0 - .24, .90, s * (sh.sideZ(x0 - .24, .90) + .003))); add(mesh(new RoundedBoxGeometry(.105, .058, .016, 3, .007), M.redLens, x1 + .18, .90, s * (sh.sideZ(x1 + .18, .90) + .003)));
        seam(sh, [[.38, .56], [.38, .8], [.38, .96], [.37, 1.10]], s, M, add); seam(sh, [[-.60, .56], [-.60, .8], [-.60, 1.10]], s, M, add);
        topSeam(sh, [[x0 - .02, s * .80], [FX, s * .81], [.54, s * .83]], M, add);
      }
      topSeam(sh, Array.from({ length: 13 }, (_, i) => { const z = -.83 + 1.66 * i / 12; return [.58 + .09 * (1 - (z / .83) ** 2), z]; }), M, add);
      endFace(sh, 'rear', [{ pts: roundPoly([[.885, .80], [.935, .80], [.935, 1.02], [.885, 1.02]], .012), depth: .012, back: M.redLens, trim: .006 }], M, add);
      for (const s of [1, -1]) line([V(x1 - .002, .66, s * .85), V(x1 - .002, 1.115, s * .85)], .003, M.dark, add);
      line([V(x1 - .002, .665, -.85), V(x1 - .002, .665, .85)], .003, M.dark, add);
      loop(roundPoly([[-.78, .75], [.78, .75], [.78, 1.02], [-.78, 1.02]], .04).map(([z, q]) => V(x1 - .001, q, z)), .005, M.paint, add);
      blade([[x1 - .06, 0], [x1 - .06, .5], [x1 - .055, .85], [x1 - .02, .97]], .63, .13, .035, M, add);
      handle(sh, -.47, 1.045, M, add); mirror(sh, .28, 1.16, M, add); tub(M, add, .46, x1 + .04, .86, .58, 1.12); rearSeat(M, add, -1.15, .84, .46);
    },
    inter: { dashX: .30, dashY: 1.17, seatX: -.24, seatY: .84, w: .42, bench: false, wheelY: 1.24, wheelR: .21 },
    P: { FX, RX, TF: 63.1 * IN / 2, TR: 61.1 * IN / 2, WR, FY: .56, FW: .43, EX: FX - .28, frame: 'ladder', tireW: .11, rimR: .19, wheel: o.wheel || 'cap', lugs: 6, radX: FX + .46, radH: .5, tank: { x: RX - .45, y: .60, w: .8, l: .5, h: .2 } },
  };
};

export const hasLikeness = k => !!L[k];
export function buildLikeness(M, spec, add, { interior }) {
  const A = L[spec.like](spec), sh = makeShell(A.S), bed = A.B ? makeShell(A.B) : null;
  A.prep?.(M);
  add(mesh(shellGeometry(sh), M.paint)); wheelwells(sh, M, add);
  if (bed) { add(mesh(shellGeometry(bed), M.paint)); wheelwells(bed, M, add, .2); }
  if (!A.GH.screen) greenhouse(A.GH, M, add);
  A.detail(sh, M, add, bed); interior(M, add, A.inter);
  // the shape buildVehicle() expects from an archetype
  const g = A.GH, yb = g.rail[0][1], yr = Math.max(...g.ctr.map(p => p[1]));
  return { A: { ...A, S: [{ ...A.S, top: x => sh.topY(x) }].concat(A.B ? [A.B] : []), GH: [{ yb, yr, F: y => y > (yb + yr) / 2 ? g.rail[g.seg[0]][0] : g.rail[0][0] }] } };
}
