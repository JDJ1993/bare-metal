/* Bare Metal Manual: likeness bodies for Ford and Dodge trucks. Sources: docs/specs/body-dimensions.md.
   Never add manufacturer logos, badges, script or plate text here (tailgates and hoods stay blank). */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { V, IN, kf, mesh } from './core.js';
import { grid, tub, rearSeat, handle, mirror, pickupBox } from './likeness-parts.js';
import { endFace, roundPoly, bars, seam, topSeam, headlamp, blade, loop, line } from './sheetmetal.js';

export const TRUCKS = {};

/* ===== 1967-72 F-100 Styleside, 115 in wheelbase: 191.3 long, 70.9 high ===== */
TRUCKS.f100_67 = o => {
  const yr = o.year, late = yr >= 1970, FX = 57.5 * IN, RX = -FX, WR = .365, x0 = 2.245, cr = -.435, bx0 = -.46, x1 = -2.495, W = 1.0;
  const lo = [ // flat side with a shallow full-length channel just under the shoulder
    { y: .50, z: W - .06 }, { y: .62, z: W - .02, r: .06 }, { y: .90, z: W, r: .03 }, { y: .915, z: W - .016, r: .008 }, { y: .985, z: W - .018, r: .008 }, { y: 1.002, z: W - .004, r: .01 },
  ];
  const S = {
    x0, x1: cr, side: 6, blend: .22,
    bot: kf([[x0, .60], [FX + .5, .58], [FX + .42, .50], [FX - .45, .50], [cr, .50]]),
    lines: [...lo.map(l => ({ ...l, z: kf([[x0, l.z - .02], [FX, l.z], [cr, l.z]]) })),
      { y: kf([[x0, 1.075], [FX, 1.10], [.5, 1.125], [cr, 1.125]]), z: kf([[x0, .925], [FX, .945], [cr, .925]]), r: .022 },
      { y: kf([[x0, 1.08], [FX, 1.108], [.5, 1.137], [cr, 1.137]]), z: kf([[x0, .80], [FX, .81], [cr, .84]]), r: .03 },
      { y: kf([[x0, 1.115], [FX, 1.165], [.6, 1.20], [cr, 1.17]]), z: kf([[x0, .74], [FX, .755], [.6, .77], [cr, .70]]), r: .025 },
      { y: kf([[x0, 1.12], [FX, 1.175], [.6, 1.21], [cr, 1.17]]), z: 0 }],
    arches: [{ x: FX, y: WR + .01, rx: .435, ry: .42, p: 2.3, lip: .008 }],
    nose: (y, z) => .015 - .03 * (z / .95) ** 4 - (y > 1.06 ? (y - 1.06) * .5 : 0) - (y < .72 ? (.72 - y) * .3 : 0),
    open: [.60, cr + .02, 7],
  };
  const B = {
    x0: bx0, x1, side: 6, blend: .1, hollow: 8, bot: kf([[bx0, .50], [RX, .52], [x1, .56]]),
    lines: [...lo.map(l => ({ ...l })), { y: 1.115, z: .94, r: .02 }, { y: 1.122, z: .905, r: .008 }, { y: 1.10, z: .893 }, { y: 1.10, z: 0 }],
    arches: [{ x: RX, y: WR + .01, rx: .435, ry: .40, p: 2.3, lip: .008 }],
  };
  const side = (x, y) => .900 - Math.max(0, y - 1.12) * .17 - Math.max(0, y - 1.58) * .25;
  const GH = {
    rail: [[.56, 1.13], [.42, 1.38], [.27, 1.665], [.13, 1.725], [-.14, 1.742], [-.355, 1.715], [-.40, 1.45], [-.42, 1.13]],
    ctr: [[.72, 1.20], [.52, 1.44], [.315, 1.71], [.13, 1.78], [-.14, 1.80], [-.385, 1.755], [-.432, 1.45], [-.44, 1.13]],
    seg: [2, 5], pow: 5, side, belt: () => 1.115, bl: { t: .80, a: .18, b: .72, t2: .82 },
    dlo: [roundPoly([[.445, 1.165], [.22, 1.62], [.15, 1.672], [-.22, 1.686], [-.285, 1.65], [-.295, 1.165]], .03)], posts: [[.21, 1.165, .185, 1.655, .009]],
  };
  return {
    S, B, GH, FX, RX, WR, truck: true,
    detail(sh, M, add, bed) {
      const lz = .795, ly = .925, open = roundPoly([[-.925, .745], [.925, .745], [.925, 1.02], [-.925, 1.02]], .02);
      endFace(sh, 'front', [{ pts: open, both: false, depth: .05, back: late ? M.blackPaint : M.dark, wall: M.satinChrome, trim: .008 }], M, add);
      for (const s of [1, -1]) {
        add(mesh(new RoundedBoxGeometry(.045, .19, .225, 4, .02), M.satinChrome, sh.front(ly, lz) - .026, ly, s * lz)); // lamp housing
        // turn signal under the lamp; from 1970 it wraps around the fender corner
        if (late) { add(mesh(new RoundedBoxGeometry(.05, .062, .235, 4, .014), M.amber, sh.front(.785, .81) - .018, .785, s * .812)); add(mesh(new RoundedBoxGeometry(.15, .062, .016, 3, .006), M.amber, x0 - .075, .785, s * (sh.sideZ(x0 - .075, .785) + .002))); }
        else add(mesh(new RoundedBoxGeometry(.04, .056, .15, 4, .012), M.amber, sh.front(.785, lz) - .012, .785, s * lz));
      }
      headlamp(sh, lz, ly, .086, -.002, M, add);
      if (late) { // two dark mesh halves with a bright center divider and frame
        bars(sh, 'front', grid(-.655, .655, .765, 1.0, 34, 7), .03, .004, .01, M.satinChrome, add);
        for (const s of [1, -1]) loop(roundPoly([[.045, .765], [.665, .765], [.665, 1.0], [.045, 1.0]], .02).map(([z, y]) => V(sh.front(y, z) - .012, y, s * z)), .010, M.chrome, add);
      } else { // horizontal bars in a light panel, one heavier bar through the middle
        bars(sh, 'front', Array.from({ length: yr === 1969 ? 5 : 7 }, (_, i, n = yr === 1969 ? 5 : 7) => { const y = .775 + .215 * i / (n - 1); return [-.665, y, .665, y]; }), .02, yr === 1969 ? .020 : .012, .02, M.satinChrome, add);
        bars(sh, 'front', [-.44, -.22, 0, .22, .44].map(z => [z, .765, z, 1.0]), .032, .010, .014, M.satinChrome, add);
      }
      if (yr >= 1968) for (const s of [1, -1]) { const x = x0 - .34, y = 1.045; add(mesh(new RoundedBoxGeometry(.20, .045, .016, 3, .007), M.satinChrome, x, y, s * (sh.sideZ(x, y) + .001))); add(mesh(new RoundedBoxGeometry(.11, .032, .02, 3, .007), M.amber, x + .035, y, s * (sh.sideZ(x, y) + .003))); add(mesh(new RoundedBoxGeometry(.09, .045, .016, 3, .007), M.redLens, x1 + .16, .80, s * (bed.sideZ(x1 + .16, .80) + .002))); }
      for (const s of [1, -1]) {
        seam(sh, [[.48, .53], [.48, .8], [.48, .97], [.47, 1.10]], s, M, add); seam(sh, [[-.34, .53], [-.34, .8], [-.34, 1.10]], s, M, add);
        topSeam(sh, [[x0 - .02, s * .775], [FX, s * .79], [.62, s * .81]], M, add);
      }
      topSeam(sh, Array.from({ length: 13 }, (_, i) => { const z = -.81 + 1.62 * i / 12; return [.66 + .09 * (1 - (z / .81) ** 2), z]; }), M, add);
      const f = z => sh.front(.69, z) + .055; blade([[f(0), 0], [f(.4), .4], [f(.78), .78], [f(.92) - .015, .94], [x0 - .11, 1.005]], .655, .15, .04, M, add);
      // box: upright lamps in the rear corners, blank tailgate
      endFace({ ...bed, trimmed: x => bed.trimmed(x).slice(0, bed.lineRow(8)).concat([[1.10, .893], [1.10, 0]]) }, 'rear', [{ pts: roundPoly([[.905, .74], [.968, .74], [.968, .985], [.905, .985]], .012), depth: .012, back: M.redLens, trim: .007 }], M, add);
      for (const s of [1, -1]) line([V(x1 - .002, .60, s * .875), V(x1 - .002, 1.095, s * .875)], .003, M.dark, add);
      line([V(x1 - .002, .605, -.875), V(x1 - .002, .605, .875)], .003, M.dark, add);
      loop(roundPoly([[-.82, .80], [.82, .80], [.82, .99], [-.82, .99]], .02).map(([z, y]) => V(x1 - .001, y, z)), .005, M.paint, add);
      pickupBox(M, add, { bx0, x1, cr, RX });
      blade([[x1 - .06, 0], [x1 - .06, .5], [x1 - .055, .86], [x1 - .02, .975]], .60, .13, .035, M, add);
      handle(sh, -.225, 1.05, M, add); mirror(sh, .38, 1.16, M, add); tub(M, add, .56, -.41, .87, .52, 1.12);
    },
    inter: { dashX: .40, dashY: 1.17, seatX: -.12, seatY: .84, w: .42, bench: true, wheelY: 1.24, wheelR: .21 },
    P: { FX, RX, TF: 60.4 * IN / 2, TR: 60.4 * IN / 2, WR, FY: .53, FW: .43, EX: FX - .28, frame: 'ladder', tireW: .1, rimR: .19, wheel: o.wheel || 'cap', lugs: 5, radX: FX + .46, radH: .5, tank: { x: -.35, y: 1.0, w: 1.1, l: .12, h: .34 } },
  };
};

/* ===== 1966-77 Bronco wagon: wb 92, 152.1 long, 68.5 wide, 71.6 high ===== */
TRUCKS.bronco66 = o => {
  const yr = o.year, FX = 46 * IN, RX = -FX, WR = .37, x0 = 1.765, x1 = -1.965, W = .868;
  const S = {
    x0, x1, side: 5, blend: .14,
    bot: kf([[x0, .66], [FX + .47, .64], [FX + .43, .56], [FX - .46, .56], [RX + .45, .56], [RX - .43, .60], [x1, .62]]),
    lines: [
      { y: .56, z: W - .03 }, { y: .64, z: W - .006, r: .04 }, { y: .90, z: W, r: .1 }, { y: 1.015, z: W - .002, r: .02 }, { y: 1.035, z: W - .022, r: .012 },
      { y: kf([[x0, 1.115], [FX, 1.135], [.5, 1.15], [x1, 1.15]]), z: kf([[x0, .815], [FX, .825], [.4, .83], [x1, .83]]), r: .022 },
      { y: kf([[x0, 1.12], [FX, 1.145], [.5, 1.162], [x1, 1.16]]), z: kf([[x0, .72], [FX, .725], [.4, .74], [x1, .74]]), r: .02 },
      { y: kf([[x0, 1.135], [FX, 1.17], [.6, 1.185], [x1, 1.16]]), z: kf([[x0, .67], [FX, .675], [.5, .69], [x1, .60]]), r: .03 },
      { y: kf([[x0, 1.142], [FX, 1.182], [.6, 1.197], [x1, 1.16]]), z: 0 },
    ],
    arches: [{ x: FX, y: WR + .02, rx: .455, ry: .43, p: 2.5, lip: .012 }, { x: RX, y: WR + .02, rx: .43, ry: .36, p: 2.4, lip: .012 }],
    nose: (y, z) => -.02 * (z / .85) ** 4 - (y > 1.10 ? (y - 1.10) * .5 : 0),
    tail: () => 0, open: [.38, x1 + .03, 6],
  };
  const side = (x, y) => .822 - Math.max(0, y - 1.15) * .10 - Math.max(0, y - 1.62) * .22;
  const GH = {
    rail: [[.395, 1.15], [.315, 1.38], [.215, 1.652], [.10, 1.735], [-.70, 1.752], [-1.80, 1.735], [-1.875, 1.62], [-1.945, 1.15]],
    ctr: [[.445, 1.185], [.36, 1.40], [.255, 1.672], [.10, 1.785], [-.70, 1.818], [-1.82, 1.79], [-1.895, 1.62], [-1.958, 1.155]],
    seg: [2, 5], pow: 6, side, belt: () => 1.145, roofMat: 'white', sideMat: 'white', ws: { t: .93, a: .10, b: .93 }, bl: { t: .80, a: .20, b: .86, t2: .80 },
    dlo: [roundPoly([[.285, 1.185], [.135, 1.625], [.08, 1.662], [-.44, 1.668], [-.46, 1.185]], .03), roundPoly([[-.645, 1.225], [-.645, 1.635], [-1.64, 1.635], [-1.735, 1.225]], .05)], posts: [[.06, 1.185, .045, 1.655, .008]],
  };
  return {
    S, GH, FX, RX, WR,
    prep(M) { GH.roofMat = GH.sideMat = M.whiteTop; },
    detail(sh, M, add) {
      const lz = .665, ly = .925;
      endFace(sh, 'front', [{ pts: roundPoly([[-.795, .785], [.795, .785], [.795, 1.06], [-.795, 1.06]], .035), both: false, depth: .035, back: M.dark, wall: M.whiteTop, trim: .008 }], M, add);
      for (const s of [1, -1]) {
        add(mesh(new RoundedBoxGeometry(.02, .25, .25, 4, .009), M.whiteTop, sh.front(ly, lz) - .022, ly, s * lz));
        add(mesh(new RoundedBoxGeometry(.03, .062, .125, 4, .01), M.amber, sh.front(.925, .46) - .004, .925, s * .46)); // signals sit inside the grille
      }
      headlamp(sh, lz, ly, .088, .002, M, add);
      bars(sh, 'front', Array.from({ length: 7 }, (_, i) => { const y = .81 + .23 * i / 6; return [-.535, y, .535, y]; }), .012, .012, .014, M.satinChrome, add);
      bars(sh, 'front', [-.38, -.19, 0, .19, .38].map(z => [z, .80, z, 1.05]), .02, .010, .012, M.satinChrome, add);
      const f = sh.front(.7, 0) + .055; blade([[f, 0], [f, .4], [f - .004, .72], [f - .03, .84]], .665, .115, .035, M, add);
      // rear: small upright lamps outside a plain tailgate
      endFace(sh, 'rear', [{ pts: roundPoly([[.745, .80], [.80, .80], [.80, .985], [.745, .985]], .01), depth: .01, back: M.redLens, trim: .006 }], M, add);
      for (const s of [1, -1]) line([V(x1 - .002, .68, s * .70), V(x1 - .002, 1.145, s * .70)], .003, M.dark, add);
      line([V(x1 - .002, .69, -.70), V(x1 - .002, .69, .70)], .003, M.dark, add);
      add(mesh(new RoundedBoxGeometry(.03, .022, .16, 3, .008), M.chrome, x1 - .014, 1.06, 0));
      blade([[x1 - .055, 0], [x1 - .055, .5], [x1 - .045, .80], [x1 - .02, .85]], .635, .105, .035, M, add);
      for (const s of [1, -1]) {
        if (yr >= 1968) for (const [x, y, m] of [[x0 - .14, .84, M.amber], [x1 + .13, .84, M.redLens]]) add(mesh(new RoundedBoxGeometry(.095, .042, .014, 3, .006), m, x, y, s * (sh.sideZ(x, y) + .002)));
        seam(sh, [[.36, .59], [.36, .85], [.36, 1.00], [.35, 1.13]], s, M, add); seam(sh, [[-.54, .59], [-.54, .85], [-.54, 1.13]], s, M, add);
        topSeam(sh, [[x0 - .02, s * .705], [FX, s * .71], [.48, s * .72]], M, add);
      }
      topSeam(sh, Array.from({ length: 9 }, (_, i) => [.49, -.72 + 1.44 * i / 8]), M, add);
      handle(sh, -.42, 1.075, M, add); mirror(sh, .27, 1.17, M, add); tub(M, add, .37, x1 + .04, .80, .60, 1.13); rearSeat(M, add, -1.02, .86, .42);
    },
    inter: { dashX: .24, dashY: 1.16, seatX: -.26, seatY: .86, w: .37, bench: false, wheelY: 1.23, wheelR: .2 },
    P: { FX, RX, TF: 57.4 * IN / 2, TR: 57.4 * IN / 2, WR, FY: .55, FW: .40, EX: FX - .24, frame: 'ladder', tireW: .1, rimR: .19, wheel: o.wheel || 'cap', lugs: 5, radX: FX + .36, radH: .46, tank: { x: RX - .45, y: .60, w: .7, l: .4, h: .2 } },
  };
};

/* ===== 1972-75 D100, 115 in wheelbase, 6.5 ft Sweptline box. Only the wheelbase is a published figure ===== */
TRUCKS.d100_72 = o => {
  const yr = o.year, late = yr >= 1974, FX = 57.5 * IN, RX = -FX, WR = .365, x0 = 2.245, cr = -.43, bx0 = -.455, x1 = -2.47, W = 1.0;
  const lo = [ // rounded lower side, soft crease at mid height, tucked shoulder
    { y: .50, z: W - .085 }, { y: .64, z: W - .03, r: .09 }, { y: .84, z: W, r: .08 }, { y: .955, z: W - .012, r: .02 }, { y: .985, z: W - .045, r: .02 },
  ];
  const S = {
    x0, x1: cr, side: 5, blend: .26,
    bot: kf([[x0, .61], [FX + .5, .59], [FX + .43, .51], [FX - .46, .51], [cr, .51]]),
    lines: [...lo.map(l => ({ ...l, z: kf([[x0, l.z - .045], [FX, l.z], [cr, l.z]]) })),
      { y: kf([[x0, 1.055], [FX, 1.095], [.5, 1.12], [cr, 1.12]]), z: kf([[x0, .855], [FX, .890], [cr, .895]]), r: .05 },
      { y: kf([[x0, 1.062], [FX, 1.106], [.5, 1.135], [cr, 1.135]]), z: kf([[x0, .74], [FX, .77], [cr, .83]]), r: .04 },
      { y: kf([[x0, 1.095], [FX, 1.165], [.6, 1.20], [cr, 1.17]]), z: kf([[x0, .60], [FX, .62], [.6, .66], [cr, .68]]), r: .06 }, // scalloped hood
      { y: kf([[x0, 1.092], [FX, 1.160], [.6, 1.20], [cr, 1.17]]), z: 0 }],
    arches: [{ x: FX, y: WR + .01, rx: .445, ry: .425, p: 2.1, lip: .011 }],
    nose: (y, z) => .02 - .07 * (z / .95) ** 3 - (y > 1.02 ? (y - 1.02) * .55 : 0) - (y < .72 ? (.72 - y) * .35 : 0),
    open: [.60, cr + .02, 6],
  };
  const B = {
    x0: bx0, x1, side: 5, blend: .1, hollow: 7, bot: kf([[bx0, .51], [RX, .53], [x1, .57]]),
    lines: [...lo.map(l => ({ ...l })), { y: 1.108, z: .925, r: .03 }, { y: 1.120, z: .90, r: .01 }, { y: 1.10, z: .893 }, { y: 1.10, z: 0 }],
    arches: [{ x: RX, y: WR + .01, rx: .445, ry: .405, p: 2.1, lip: .011 }],
  };
  const side = (x, y) => .885 - Math.max(0, y - 1.12) * .20 - Math.max(0, y - 1.55) * .25;
  const GH = {
    rail: [[.58, 1.13], [.42, 1.38], [.25, 1.655], [.10, 1.712], [-.14, 1.730], [-.345, 1.698], [-.395, 1.45], [-.415, 1.13]],
    ctr: [[.76, 1.195], [.54, 1.44], [.305, 1.70], [.11, 1.768], [-.14, 1.788], [-.375, 1.738], [-.427, 1.45], [-.435, 1.13]],
    seg: [2, 5], pow: 3.6, side, belt: () => 1.11, bl: { t: .84, a: .16, b: .74, t2: .86 },
    dlo: [roundPoly([[.455, 1.165], [.20, 1.605], [.13, 1.655], [-.20, 1.668], [-.265, 1.62, .05], [-.29, 1.165]], .035)], posts: [[.20, 1.165, .165, 1.635, .009]],
  };
  return {
    S, B, GH, FX, RX, WR, truck: true,
    detail(sh, M, add, bed) {
      const lz = .725, ly = .895;
      endFace(sh, 'front', [{ pts: roundPoly([[-.845, .765], [.845, .765], [.845, 1.015], [-.845, 1.015]], .045), both: false, depth: .06, back: M.dark, wall: late ? M.satinChrome : M.blackPaint, trim: .010 }], M, add);
      for (const s of [1, -1]) add(mesh(new RoundedBoxGeometry(.04, .215, .215, 4, .018), late ? M.satinChrome : M.blackPaint, sh.front(ly, lz) - .040, ly, s * lz));
      headlamp(sh, lz, ly, .088, .010, M, add);
      if (late) { bars(sh, 'front', [.785, .84, .89, .94, .995].map(y => [-.605, y, .605, y]), .02, .016, .022, M.satinChrome, add); bars(sh, 'front', Array.from({ length: 11 }, (_, i) => { const z = -.60 + .12 * i; return [z, .785, z, .995]; }), .024, .010, .018, M.satinChrome, add); }
      else { // two stacked rows split at the center
        bars(sh, 'front', grid(-.60, .60, .785, .995, 30, 6), .045, .004, .010, M.blackPaint, add);
        for (const s of [1, -1]) for (const [a, b] of [[.785, .880], [.900, .995]]) loop(roundPoly([[.025, a], [.600, a], [.600, b], [.025, b]], .015).map(([z, y]) => V(sh.front(y, z) - .025, y, s * z)), .006, M.satinChrome, add);
      }
      for (const s of [1, -1]) {
        add(mesh(new RoundedBoxGeometry(.02, .05, .17, 3, .008), M.amber, sh.front(.725, .70) + .004, .725, s * .70));
        const x = x0 - .27, y = .90; add(mesh(new RoundedBoxGeometry(.10, .042, .014, 3, .006), M.amber, x, y, s * (sh.sideZ(x, y) + .002))); add(mesh(new RoundedBoxGeometry(.10, .042, .014, 3, .006), M.redLens, x1 + .20, y, s * (bed.sideZ(x1 + .20, y) + .002)));
        seam(sh, [[.50, .54], [.50, .8], [.50, .96], [.49, 1.10]], s, M, add); seam(sh, [[-.33, .54], [-.33, .8], [-.33, 1.10]], s, M, add);
        topSeam(sh, [[x0 - .02, s * .765], [FX, s * .79], [.66, s * .82]], M, add);
      }
      topSeam(sh, Array.from({ length: 13 }, (_, i) => { const z = -.82 + 1.64 * i / 12; return [.70 + .09 * (1 - (z / .82) ** 2), z]; }), M, add);
      const f = z => sh.front(.68, z) + .055; blade([[f(0), 0], [f(.4), .4], [f(.72), .72], [f(.88) - .015, .90], [x0 - .12, .995]], .635, .145, .04, M, add);
      endFace({ ...bed, trimmed: x => bed.trimmed(x).slice(0, bed.lineRow(7)).concat([[1.10, .893], [1.10, 0]]) }, 'rear', [{ pts: roundPoly([[.895, .76], [.950, .76], [.945, .955], [.895, .955]], .014), depth: .022, back: M.redLens, trim: .006 }], M, add);
      for (const s of [1, -1]) line([V(x1 - .002, .61, s * .868), V(x1 - .002, 1.095, s * .868)], .003, M.dark, add);
      line([V(x1 - .002, .615, -.868), V(x1 - .002, .615, .868)], .003, M.dark, add);
      loop(roundPoly([[-.80, .74], [.80, .74], [.80, 1.00], [-.80, 1.00]], .05).map(([z, y]) => V(x1 - .001, y, z)), .005, M.paint, add);
      pickupBox(M, add, { bx0, x1, cr, RX });
      blade([[x1 - .06, 0], [x1 - .06, .5], [x1 - .055, .85], [x1 - .02, .97]], .605, .13, .035, M, add);
      handle(sh, -.22, 1.03, M, add); mirror(sh, .40, 1.155, M, add); tub(M, add, .58, -.405, .855, .53, 1.115);
    },
    inter: { dashX: .42, dashY: 1.165, seatX: -.10, seatY: .84, w: .42, bench: true, wheelY: 1.235, wheelR: .21 },
    P: { FX, RX, TF: .80, TR: .79, WR, FY: .53, FW: .43, EX: FX - .28, frame: 'ladder', tireW: .1, rimR: .19, wheel: o.wheel || 'cap', lugs: 5, radX: FX + .44, radH: .5, tank: { x: -.345, y: 1.0, w: 1.1, l: .12, h: .34 } },
  };
};
