/* Bare Metal Manual: likeness bodies for muscle cars and compacts. Sources: docs/specs/body-dimensions.md.
   Never add manufacturer logos, badges, script or plate text here. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { V, IN, kf, mesh } from './core.js';
import { grid, tub, rearSeat, handle, mirror } from './likeness-parts.js';
import { endFace, roundPoly, ring, bars, seam, topSeam, headlamp, blade, loop, patch, mirrorPts } from './sheetmetal.js';

export const MUSCLE = {};
/* flat trim or lens that follows the tail face, set in by `depth`; side -1 mirrors it */
function panel(sh, side, pts, depth, mat, add, trim, trimMat) {
  const at = d => (z, y) => V(sh.rear(y, z) + d, y, z), p = side < 0 ? mirrorPts(pts) : pts;
  add(mesh(patch(p, [], at(depth)), mat)); if (trim) loop(p.map(([z, y]) => at(depth - .002)(z, y)), trim, trimMat, add);
}

/* ===== 1968-72 Chevelle sport coupe: wb 112, about 197 long, 75.4 wide, 52.7 high ===== */
MUSCLE.chevelle68 = o => {
  const yr = o.year, late = yr >= 1970, one = yr >= 1971, FX = 56 * IN, RX = -FX, WR = .335, x0 = 2.32, x1 = -2.565, W = .957;
  const S = {
    x0, x1, side: 5, blend: .34,
    bot: kf([[x0, .33], [FX + .5, .30], [FX + .39, .27], [FX - .45, .235], [RX + .45, .235], [RX - .42, .30], [x1, .37]]),
    lines: [
      { y: kf([[x0, .30], [FX, .23], [RX, .23], [x1, .34]]), z: kf([[x0, W - .17], [FX, W - .08], [RX, W - .08], [x1, W - .16]]) },
      { y: .42, z: kf([[x0, W - .09], [FX, W - .025], [0, W - .03], [RX, W - .02], [x1, W - .10]]), r: .09 },
      { y: kf([[x0, .56], [FX, .60], [0, .60], [RX, .62], [x1, .60]]), z: kf([[x0, W - .055], [FX, W - .004], [0, W - .012], [RX, W - .002], [x1, W - .06]]), r: .08 },
      { y: kf([[x0, .66], [FX, .71], [0, .72], [RX, .76], [x1, .70]]), z: kf([[x0, W - .05], [FX, W], [0, W - .012], [RX, W], [x1, W - .06]]), r: .05 },
      { y: kf([[x0, .772], [FX, .825], [0, .83], [-.6, .85], [RX, .885], [x1, .80]]), z: kf([[x0, W - .056], [FX, W - .024], [0, W - .042], [-.5, W - .042], [RX, W - .024], [x1, W - .075]]), r: .04 },
      { y: kf([[x0, .812], [x0 - .09, .836], [FX, .882], [.35, .905], [-.4, .905], [-.95, .955], [RX, .965], [-2.0, .94], [x1, .895]]), z: kf([[x0, W - .09], [FX, W - .075], [0, W - .10], [RX, W - .09], [x1, W - .12]]), r: .028 },
      { y: kf([[x0, .816], [x0 - .09, .842], [FX, .890], [.35, .922], [-1.4, .945], [-2.0, .935], [x1, .898]]), z: kf([[x0, .68], [FX, .70], [.4, .73], [-1.4, .69], [x1, .66]]), r: .06 },
      { y: kf([[x0, .822], [x0 - .09, .852], [FX, .925], [.6, .965], [-1.4, .955], [x1, .905]]), z: kf([[x0, .26], [FX, .30], [.6, .34], [x1, .28]]), r: .1 },
      { y: kf([[x0, .826], [x0 - .09, .858], [FX, .935], [.6, .973], [-1.4, .958], [x1, .907]]), z: 0 },
    ],
    arches: [{ x: FX, y: WR - .02, rx: .385, ry: .375, p: 2.2 }, { x: RX, y: WR - .02, rx: .375, ry: .345, p: 2.3 }],
    // '68-69 fenders lean forward over the lamps; '70-72 are blunter
    nose: (y, z) => .05 - (late ? .09 : .13) * (z / .9) ** 2.6 - (y < .54 ? (.54 - y) * .8 : 0) + (y > .56 ? (y - .56) * (late ? -.06 : .22) : 0),
    tail: (y, z) => .05 * (z / .9) ** 2.6 + (y < .55 ? (.55 - y) * .5 : 0) - (y > .62 ? (y - .62) * (yr === 1968 ? .28 : .10) : 0),
    open: [.50, -1.30, 6],
  };
  const side = (x, y) => .835 - Math.max(0, y - .91) * .42 - Math.max(0, y - 1.14) * .30 - Math.max(0, -x - .8) * .055;
  const GH = {
    rail: [[.42, .92], [.15, 1.115], [-.12, 1.268], [-.40, 1.293], [-.76, 1.283], [-1.02, 1.245], [-1.28, 1.13], [-1.72, .945]],
    ctr: [[.62, .965], [.30, 1.145], [-.04, 1.298], [-.40, 1.338], [-.76, 1.328], [-1.05, 1.274], [-1.40, 1.12], [-1.80, .958]],
    seg: [2, 5], side, belt: x => x < -.6 ? .925 : .905, bl: { t: .82, a: .08, b: .92, t2: .84 },
    dlo: [roundPoly([[.30, .94], [-.08, 1.238], [-.56, 1.255], [-.86, 1.235], [-1.09, 1.13, .08], [-1.20, 1.03, .05], [-.98, .952, .06]], .03)],
    posts: [[-.62, .945, -.62, 1.25, .006]],
  };
  return {
    S, GH, FX, RX, WR,
    detail(sh, M, add) {
      const fz = (y, z) => sh.front(y, z), low = .565, top = late ? .782 : .765;
      if (!late) { // one full-width opening holding the grille and both pairs of lamps
        endFace(sh, 'front', [{ pts: roundPoly([[-.80, low], [.80, low], [.845, top], [-.845, top]], .03), both: false, depth: .09, back: M.dark, wall: M.blackPaint, trim: .009 }], M, add);
        if (yr === 1968) bars(sh, 'front', grid(-.43, .43, .58, .75, 34, 7), .06, .004, .008, M.blackPaint, add);
        else { bars(sh, 'front', [.60, .632, .70, .732].map(y => [-.43, y, .43, y]), .06, .006, .012, M.satinChrome, add); bars(sh, 'front', [[-.45, .666, .45, .666]], .03, .024, .018, M.chrome, add); }
        for (const z of [.535, .712]) headlamp(sh, z, .664, .073, .035, M, add);
      } else if (!one) { // 1970: body-color lamp pods either side of a split grille
        endFace(sh, 'front', [
          { pts: roundPoly([[-.475, low], [.475, low], [.475, top], [-.475, top]], .02), both: false, depth: .08, back: M.dark, wall: M.blackPaint, trim: .008 },
          { pts: ring(.582, .674, .084), depth: .04, back: M.dark, trim: .007 }, { pts: ring(.768, .674, .084), depth: .04, back: M.dark, trim: .007 }], M, add);
        bars(sh, 'front', grid(-.46, .46, .575, .755, 30, 8), .06, .004, .008, M.blackPaint, add); bars(sh, 'front', [[-.47, .665, .47, .665]], .02, .030, .02, M.blackPaint, add); bars(sh, 'front', [[-.47, .682, .47, .682], [-.47, .648, .47, .648]], .012, .005, .008, M.chrome, add);
        for (const z of [.582, .768]) headlamp(sh, z, .674, .076, .02, M, add);
      } else { // 1971-72: single lamps, amber lamps on the fender corners
        endFace(sh, 'front', [
          { pts: roundPoly([[-.52, low], [.52, low], [.52, top], [-.52, top]], .02), both: false, depth: .08, back: M.dark, wall: M.blackPaint, trim: .009 },
          { pts: roundPoly([[.555, .565], [.755, .565], [.755, .765], [.555, .765]], .035), depth: .045, back: M.satinChrome, trim: .009 }], M, add);
        const n = yr === 1971 ? 3 : 5; bars(sh, 'front', Array.from({ length: n }, (_, i) => { const y = low + (top - low) * (i + 1) / (n + 1); return [-.51, y, .51, y]; }), .03, yr === 1971 ? .012 : .007, .014, M.satinChrome, add);
        headlamp(sh, .655, .665, .086, .02, M, add);
        for (const s of [1, -1]) { // lamp wraps the corner
          const at = (u, y) => { if (u <= .5) { const z = .80 + u * .17; return V(fz(y, z) + .004, y, s * z); } const x = x0 - (u - .5) * .26; return V(sh.wx(x, y, W - .05) + .001, y, s * (sh.sideZ(x, y) + .004)); };
          const pos = [], idx = [], n = 16; for (let i = 0; i <= n; i++) for (const y of [.585, .67, .755]) { const p = at(i / n, y); pos.push(p.x, p.y, p.z); }
          for (let i = 0; i < n; i++) for (let k = 0; k < 2; k++) { const a = i * 3 + k; idx.push(a, a + 3, a + 1, a + 1, a + 3, a + 4); }
          const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(s > 0 ? idx.flatMap((v, i) => i % 3 === 0 ? [idx[i], idx[i + 2], idx[i + 1]] : []) : idx); geo.computeVertexNormals(); add(mesh(geo, M.amber));
        }
      }
      const f = z => fz(.52, z) + .07, wrap = [[x0 - .10, W - .045], [x0 - .32, W + .004]];
      blade([[f(0), 0], [f(.35), .35], [f(.65), .65], [f(.80) - .008, .81], ...wrap], .475, .125, .035, M, add);
      for (const s of [1, -1]) if (!one) add(mesh(new RoundedBoxGeometry(.014, .042, .15, 3, .006), yr === 1968 ? M.amber : M.lens, f(.60) + .015, .468, s * .60));
      // rear
      const r = z => sh.rear(.55, z) - .055, rw = [[r(.86) + .012, .87], [x1 + .08, W - .018], [x1 + .32, W + .006]];
      if (!late) {
        const a = yr === 1968 ? [.56, .80, .655, .775] : [.60, .80, .625, .800];
        endFace(sh, 'rear', [{ pts: roundPoly([[a[0], a[2]], [a[1], a[2]], [a[1], a[3]], [a[0], a[3]]], .015), depth: .015, back: M.redLens, trim: .008 }], M, add);
        if (yr === 1969) for (const s of [1, -1]) bars(sh, 'rear', [1, 2, 3].map(i => [s * .605, .625 + .175 * i / 4, s * .795, .625 + .175 * i / 4]), .004, .005, .008, M.satinChrome, add);
        panel(sh, 1, roundPoly(yr === 1968 ? [[-.54, .665], [.54, .665], [.54, .765], [-.54, .765]] : [[-.58, .645], [.58, .645], [.58, .78], [-.58, .78]], .015), -.002, M.blackPaint, add);
        blade([[r(0), 0], [r(.4), .4], [r(.75), .74], ...rw], .535, .115, .035, M, add);
      } else {
        endFace(sh, 'rear', [], M, add);
        blade([[r(0), 0], [r(.4), .4], [r(.75), .74], ...rw], .585, .205, .045, M, add);
        for (const s of [1, -1]) {
          if (!one) for (const [h, w, k, m] of [[.122, .268, .012, M.dark], [.105, .25, .018, M.redLens]]) { const c = mesh(new RoundedBoxGeometry(.02, h, w, 4, .009), m, r(.62) - k, .595, s * .62); c.rotation.y = s * Math.atan2(r(.74) - r(.50), .24); add(c); }
          else for (const z of [.545, .735]) { const g = (R, x, m) => { const c = mesh(new THREE.CylinderGeometry(R, R, .02, 40), m, r(z) - .014 - x, .595, s * z); c.rotation.z = Math.PI / 2; add(c); }; g(.072, 0, M.dark); g(.062, .006, M.redLens); g(.024, .009, M.lens); }
        }
        if (!one) add(mesh(new RoundedBoxGeometry(.012, .085, .82, 3, .008), M.blackPaint, r(.2) - .02, .595, 0));
      }
      for (const s of [1, -1]) {
        for (const [x, y, m] of [[FX + .60, .60, M.amber], [RX - .72, late ? .60 : .66, M.redLens]]) if (!(one && m === M.amber)) add(mesh(new RoundedBoxGeometry(.13, .036, .014, 3, .006), m, x, y, s * (sh.sideZ(x, y) + .002)));
        seam(sh, [[.40, .27], [.42, .5], [.42, .72], [.37, .89]], s, M, add); seam(sh, [[-.76, .27], [-.78, .5], [-.78, .72], [-.74, .91]], s, M, add);
        topSeam(sh, [[x0 - .03, s * .675], [FX, s * .705], [.62, s * .745]], M, add); topSeam(sh, [[-1.83, s * .65], [x1 + .02, s * .64]], M, add);
      }
      topSeam(sh, Array.from({ length: 11 }, (_, i) => { const z = -.65 + 1.3 * i / 10; return [-1.84, z]; }), M, add);
      handle(sh, -.64, .835, M, add); mirror(sh, .24, .915, M, add); tub(M, add, .50, -1.38, .76, .32, .89); rearSeat(M, add, -.95, .50, .53);
    },
    inter: { dashX: .34, dashY: .925, seatX: -.18, seatY: .46, w: .39, bench: false, wheelY: .96 },
    P: { FX, RX, TF: 30 * IN, TR: 59.9 * IN / 2, WR, FY: .30, FW: .42, EX: FX - .28, frame: 'ladder', tireW: .105, rimR: .185, wheel: o.wheel || 'rally', radX: FX + .52, tank: { x: RX - .62, y: .42, w: .9, l: .5, h: .17 } },
  };
};

/* ===== 1968-70 Charger: wb 117, 208 long, 76.7 wide, 53 high ===== */
MUSCLE.charger68 = o => {
  const yr = o.year, loopFront = yr === 1970, FX = 58.5 * IN, RX = -FX, WR = .335, x0 = 2.45, x1 = -2.71, W = .973;
  // two scallops pressed into the front of the door and trailing edge of the fender
  const dip = (x, a, b, d) => x < a && x > b ? d * Math.sin(Math.PI * ((a - x) / (a - b)) ** .6) : 0;
  const S = {
    x0, x1, side: 6, blend: .36,
    bot: kf([[x0, .35], [FX + .5, .31], [FX + .39, .27], [FX - .45, .235], [RX + .45, .235], [RX - .42, .30], [x1, .38]]),
    lines: [
      { y: kf([[x0, .32], [FX, .23], [RX, .23], [x1, .35]]), z: kf([[x0, W - .16], [FX, W - .09], [RX, W - .09], [x1, W - .18]]) },
      { y: .43, z: kf([[x0, W - .09], [FX, W - .02], [0, W - .055], [RX, W - .015], [x1, W - .11]]), r: .08 },
      { y: kf([[x0, .57], [FX, .62], [0, .57], [RX, .64], [x1, .60]]), z: x => kf([[x0, W - .055], [FX, W], [0, W - .045], [RX, W], [x1, W - .07]])(x) - dip(x, .55, -.55, .022), r: .04 },
      { y: kf([[x0, .66], [FX, .72], [0, .66], [RX, .76], [x1, .69]]), z: kf([[x0, W - .05], [FX, W - .003], [0, W - .028], [RX, W], [x1, W - .06]]), r: .035 },
      { y: kf([[x0, .74], [FX, .80], [0, .755], [RX, .85], [x1, .77]]), z: x => kf([[x0, W - .055], [FX, W - .02], [0, W - .045], [RX, W - .015], [x1, W - .07]])(x) - dip(x, .55, -.55, .018), r: .05 },
      { y: kf([[x0, .785], [FX, .855], [0, .845], [-.6, .87], [RX, .915], [x1, .83]]), z: kf([[x0, W - .075], [FX, W - .045], [0, W - .065], [-.5, W - .065], [RX, W - .04], [x1, W - .095]]), r: .05 },
      { y: kf([[x0, .81], [x0 - .1, .838], [FX, .893], [.35, .905], [-.4, .905], [-.95, .95], [RX, .975], [-2.1, .955], [x1, .905]]), z: kf([[x0, W - .12], [FX, W - .10], [0, W - .12], [RX, W - .11], [x1, W - .15]]), r: .05 },
      { y: kf([[x0, .826], [x0 - .1, .856], [FX, .925], [.6, .957], [-1.5, .955], [-2.1, .945], [x1, .910]]), z: kf([[x0, .30], [FX, .34], [.6, .38], [x1, .30]]), r: .1 },
      { y: kf([[x0, .830], [x0 - .1, .862], [FX, .935], [.6, .965], [-1.5, .957], [-2.1, .947], [x1, .912]]), z: 0 },
    ],
    arches: [{ x: FX, y: WR - .02, rx: .385, ry: .385, p: 2.15 }, { x: RX, y: WR - .02, rx: .375, ry: .345, p: 2.25 }],
    nose: (y, z) => .03 - .05 * (z / .9) ** 3 - (y < .53 ? (.53 - y) * .9 : 0) + (y > .53 ? (y - .53) * .30 : 0),
    tail: (y, z) => .05 * (z / .9) ** 2.6 + (y < .55 ? (.55 - y) * .5 : 0) - (y > .60 ? (y - .60) * .22 : 0),
    open: [.45, -1.42, 7],
  };
  const side = (x, y) => .835 - Math.max(0, y - .91) * .44 - Math.max(0, y - 1.14) * .30 - Math.max(0, -x - .8) * .075;
  const GH = { // the sail panels run far past a nearly flat backlight
    rail: [[.36, .92], [.09, 1.115], [-.18, 1.274], [-.46, 1.300], [-.82, 1.290], [-1.08, 1.252], [-1.42, 1.13], [-2.02, .958]],
    ctr: [[.56, .955], [.24, 1.145], [-.10, 1.304], [-.46, 1.346], [-.82, 1.334], [-1.10, 1.278], [-1.33, 1.11], [-1.56, .957]],
    seg: [2, 5], side, belt: x => x < -.6 ? .93 : .895, backPow: 7, bl: { t: .74, a: .06, b: .92, t2: .78 },
    dlo: [roundPoly([[.24, .935], [-.14, 1.245], [-.60, 1.262], [-.84, 1.248], [-1.02, 1.17, .06], [-1.20, .965, .05]], .03)],
    posts: [[-.02, .935, -.05, 1.15, .007], [-.68, .94, -.68, 1.255, .007]],
  };
  return {
    S, GH, FX, RX, WR,
    detail(sh, M, add) {
      const g = roundPoly([[-.83, .555], [.83, .555], [.865, .775], [-.865, .775]], .035);
      endFace(sh, 'front', [{ pts: g, both: false, depth: .13, back: M.dark, wall: M.blackPaint, trim: loopFront ? .004 : .010 }], M, add);
      bars(sh, 'front', grid(-.82, .82, .565, .765, 48, 6), .10, .004, .008, M.blackPaint, add); // hidden lamps: covers carry the grille pattern
      for (const s of [1, -1]) for (const z of [.48, .82]) bars(sh, 'front', [[s * z, .565, s * z, .768]], .092, .006, .008, M.dark, add);
      if (yr === 1969) { add(mesh(new RoundedBoxGeometry(.06, .205, .085, 3, .02), M.blackPaint, sh.front(.665, 0) - .055, .665, 0)); for (const s of [1, -1]) loop(roundPoly([[.06, .572], [.80, .572], [.83, .758], [.06, .758]], .03).map(([z, y]) => V(sh.front(y, z) - .07, y, s * z)), .006, M.satinChrome, add); }
      if (loopFront) { // chrome loop around the whole opening
        const L = roundPoly([[-.875, .515], [.875, .515], [.905, .80], [-.905, .80]], .06).map(([z, y]) => V(sh.front(y, z) + .012, y, z)); loop(L, .030, M.chrome, add); bars(sh, 'front', [[-.80, .665, .80, .665]], .07, .014, .014, M.satinChrome, add);
        for (const s of [1, -1]) add(mesh(new RoundedBoxGeometry(.02, .045, .16, 3, .008), M.lens, sh.front(.44, .5) + .006, .44, s * .5));
      } else {
        const f = z => sh.front(.50, z) + .065; blade([[f(0), 0], [f(.35), .35], [f(.7), .7], [f(.84) - .01, .84], [x0 - .10, W - .03], [x0 - .30, W + .006]], .485, .090, .035, M, add);
        for (const s of [1, -1]) { const y = .40, l = mesh(new THREE.CylinderGeometry(.045, .045, .02, 32), M.amber, sh.front(y, .52) + .004, y, s * .52); l.rotation.z = Math.PI / 2; add(l); }
      }
      // rear: a recessed dark panel with four round lamps (1968) or two long ones (1969-70)
      endFace(sh, 'rear', [{ pts: roundPoly([[-.80, .625], [.80, .625], [.825, .81], [-.825, .81]], .03), both: false, depth: .045, back: M.dark, wall: M.blackPaint, trim: .007 }], M, add);
      for (const s of [1, -1]) {
        if (yr === 1968) for (const z of [.52, .695]) { const x = sh.rear(.717, z) + .04; for (const [R, k, m] of [[.072, 0, M.satinChrome], [.062, .008, M.redLens], [.026, .014, M.dark]]) { const c = mesh(new THREE.CylinderGeometry(R, R, .02, 40), m, x - k, .717, s * z); c.rotation.z = Math.PI / 2; add(c); } }
        else panel(sh, s, roundPoly([[.13, .672], [.765, .672], [.78, .765], [.13, .765]], .02), .022, M.redLens, add, .007, M.satinChrome);
      }
      const r = z => sh.rear(.54, z) - .055; blade([[r(0), 0], [r(.4), .4], [r(.76), .76], [r(.87) + .012, .88], [x1 + .08, W - .018], [x1 + .32, W + .006]], .535, .115, .035, M, add);
      for (const s of [1, -1]) {
        for (const [x, y, m] of [[FX + .66, .60, M.amber], [RX - .74, .62, M.redLens]]) { // round markers in 1968, rectangles after
          if (yr === 1968) { const c = mesh(new THREE.CylinderGeometry(.022, .022, .012, 28), m, x, y, s * (sh.sideZ(x, y) + .003)); c.rotation.x = Math.PI / 2; add(c); }
          else add(mesh(new RoundedBoxGeometry(.13, .042, .014, 3, .006), m, x, y, s * (sh.sideZ(x, y) + .002)));
        }
        seam(sh, [[.34, .27], [.36, .5], [.36, .72], [.31, .89]], s, M, add); seam(sh, [[-.84, .27], [-.86, .5], [-.86, .72], [-.82, .91]], s, M, add);
        topSeam(sh, [[x0 - .03, s * .80], [FX, s * .815], [.56, s * .80]], M, add); topSeam(sh, [[-2.04, s * .70], [x1 + .02, s * .68]], M, add);
      }
      const cap = mesh(new THREE.CylinderGeometry(.075, .075, .012, 40), M.satinChrome, -1.74, 0, -.775); cap.position.y = sh.topY(-1.74, .775) + .004; add(cap); // quick-fill cap on the left quarter
      handle(sh, -.72, .845, M, add); mirror(sh, .18, .91, M, add); tub(M, add, .44, -1.44, .76, .32, .885); rearSeat(M, add, -1.0, .50, .53);
    },
    inter: { dashX: .28, dashY: .92, seatX: -.24, seatY: .46, w: .39, bench: false, wheelY: .955 },
    P: { FX, RX, TF: 59.5 * IN / 2, TR: 59.2 * IN / 2, WR, FY: .30, FW: .42, EX: FX - .28, frame: 'unibody', tireW: .105, rimR: .185, wheel: o.wheel || 'rally', radX: FX + .54, tank: { x: RX - .66, y: .42, w: .9, l: .5, h: .17 } },
  };
};

/* ===== 1968-72 Nova coupe: wb 111, 189.5 long, 72.5 wide, 52.5 high ===== */
MUSCLE.nova68 = o => {
  const yr = o.year, FX = 55.5 * IN, RX = -FX, WR = .325, x0 = 2.265, x1 = -2.425, W = .921;
  const S = {
    x0, x1, side: 5, blend: .32,
    bot: kf([[x0, .33], [FX + .5, .30], [FX + .38, .27], [FX - .45, .235], [RX + .45, .235], [RX - .42, .30], [x1, .37]]),
    lines: [
      { y: kf([[x0, .30], [FX, .23], [RX, .23], [x1, .34]]), z: kf([[x0, W - .15], [FX, W - .08], [RX, W - .08], [x1, W - .15]]) },
      { y: .42, z: kf([[x0, W - .08], [FX, W - .022], [0, W - .026], [RX, W - .018], [x1, W - .09]]), r: .09 },
      { y: kf([[x0, .56], [FX, .60], [0, .60], [RX, .62], [x1, .59]]), z: kf([[x0, W - .045], [FX, W - .003], [0, W - .010], [RX, W - .002], [x1, W - .055]]), r: .07 },
      { y: kf([[x0, .67], [FX, .72], [0, .73], [RX, .755], [x1, .69]]), z: kf([[x0, W - .04], [FX, W], [0, W - .008], [RX, W], [x1, W - .055]]), r: .03 },
      { y: kf([[x0, .775], [FX, .83], [0, .85], [-.6, .865], [RX, .885], [x1, .80]]), z: kf([[x0, W - .05], [FX, W - .026], [0, W - .038], [-.5, W - .038], [RX, W - .028], [x1, W - .075]]), r: .05 },
      { y: kf([[x0, .812], [x0 - .09, .836], [FX, .884], [.35, .912], [-.4, .918], [-.95, .945], [RX, .950], [-1.95, .925], [x1, .885]]), z: kf([[x0, W - .085], [FX, W - .075], [0, W - .09], [RX, W - .095], [x1, W - .125]]), r: .032 },
      { y: kf([[x0, .816], [x0 - .09, .842], [FX, .892], [.35, .925], [-1.4, .932], [-1.95, .918], [x1, .888]]), z: kf([[x0, .64], [FX, .67], [.4, .70], [-1.4, .66], [x1, .63]]), r: .05 },
      { y: kf([[x0, .830], [x0 - .09, .858], [FX, .922], [.6, .960], [-1.4, .942], [x1, .893]]), z: kf([[x0, .24], [FX, .28], [.6, .32], [x1, .27]]), r: .09 },
      { y: kf([[x0, .834], [x0 - .09, .864], [FX, .932], [.6, .968], [-1.4, .945], [x1, .895]]), z: 0 },
    ],
    arches: [{ x: FX, y: WR - .02, rx: .375, ry: .365, p: 2.2 }, { x: RX, y: WR - .02, rx: .37, ry: .335, p: 2.3 }],
    nose: (y, z) => .04 - .075 * (z / .87) ** 2.6 - (y < .54 ? (.54 - y) * .8 : 0) + (y > .56 ? (y - .56) * .16 : 0),
    tail: (y, z) => .045 * (z / .87) ** 2.6 + (y < .55 ? (.55 - y) * .5 : 0) - (y > .60 ? (y - .60) * .26 : 0),
    open: [.50, -1.26, 6],
  };
  const side = (x, y) => .805 - Math.max(0, y - .92) * .40 - Math.max(0, y - 1.14) * .30 - Math.max(0, -x - .8) * .06;
  const GH = { // pillared coupe: slimmer quarter glass and a long sloping sail panel
    rail: [[.42, .925], [.16, 1.12], [-.10, 1.265], [-.38, 1.288], [-.76, 1.278], [-1.02, 1.240], [-1.28, 1.125], [-1.74, .935]],
    ctr: [[.61, .960], [.30, 1.150], [-.03, 1.296], [-.38, 1.334], [-.76, 1.323], [-1.05, 1.268], [-1.38, 1.12], [-1.79, .943]],
    seg: [2, 5], side, belt: x => x < -.6 ? .92 : .912, bl: { t: .80, a: .08, b: .92, t2: .82 },
    dlo: [roundPoly([[.31, .948], [-.06, 1.235], [-.585, 1.250], [-.585, .948]], .025), roundPoly([[-.665, .955], [-.665, 1.248], [-.86, 1.232], [-1.10, 1.115, .05], [-1.02, .955, .03]], .025)],
    posts: yr === 1968 ? [[.10, .948, .06, 1.135, .008]] : [],
  };
  return {
    S, GH, FX, RX, WR,
    detail(sh, M, add) {
      endFace(sh, 'front', [{ pts: roundPoly([[-.80, .575], [.80, .575], [.825, .755], [-.825, .755]], .03), both: false, depth: .07, back: M.dark, wall: M.blackPaint, trim: .009 }], M, add);
      bars(sh, 'front', yr >= 1970 ? grid(-.57, .57, .585, .745, 44, 7) : Array.from({ length: 8 }, (_, i) => [-.57, .59 + i * .0215, .57, .59 + i * .0215]), .045, .004, .010, M.satinChrome, add);
      headlamp(sh, .695, .665, .084, .02, M, add);
      const f = z => sh.front(.52, z) + .07; blade([[f(0), 0], [f(.35), .35], [f(.65), .65], [f(.78) - .008, .79], [x0 - .09, W - .035], [x0 - .30, W + .006]], .485, .115, .035, M, add);
      for (const s of [1, -1]) add(mesh(new RoundedBoxGeometry(.014, .045, .14, 3, .006), yr === 1968 ? M.lens : M.amber, f(.56) + .014, .478, s * .56));
      // tail lamps: one upright lens per side, from 1970 a wider pair split by a bright rib
      const wide = yr >= 1970, a = wide ? .575 : .66;
      endFace(sh, 'rear', [{ pts: roundPoly([[a, .635], [.775, .635], [.765, .795], [a, .795]], .012), depth: .014, back: M.redLens, trim: .008 }], M, add);
      if (wide) for (const s of [1, -1]) { bars(sh, 'rear', [[s * .67, .638, s * .67, .792]], .004, .012, .008, M.satinChrome, add); panel(sh, s, roundPoly([[.60, .69], [.645, .69], [.645, .74], [.60, .74]], .006), .008, M.lens, add); }
      const r = z => sh.rear(.55, z) - .055; blade([[r(0), 0], [r(.4), .4], [r(.72), .72], [r(.84) + .012, .845], [x1 + .08, W - .014], [x1 + .30, W + .006]], .535, .115, .035, M, add);
      for (const s of [1, -1]) {
        for (const [x, y, m] of [[FX + .56, .70, M.amber], [RX - .66, .66, M.redLens]]) { add(mesh(new RoundedBoxGeometry(.145, .052, .012, 3, .005), M.satinChrome, x, y, s * (sh.sideZ(x, y) + .001))); add(mesh(new RoundedBoxGeometry(.125, .034, .016, 3, .005), m, x, y, s * (sh.sideZ(x, y) + .003))); }
        seam(sh, [[.40, .27], [.42, .5], [.42, .72], [.37, .90]], s, M, add); seam(sh, [[-.62, .27], [-.63, .5], [-.63, .72], [-.62, .91]], s, M, add);
        topSeam(sh, [[x0 - .03, s * .635], [FX, s * .675], [.62, s * .715]], M, add); topSeam(sh, [[-1.82, s * .62], [x1 + .02, s * .61]], M, add);
      }
      handle(sh, -.50, .855, M, add); mirror(sh, .25, .92, M, add); tub(M, add, .50, -1.34, .73, .32, .90); rearSeat(M, add, -.93, .50, .5);
    },
    inter: { dashX: .34, dashY: .93, seatX: -.16, seatY: .46, w: .38, bench: true, wheelY: .965 },
    P: { FX, RX, TF: 59 * IN / 2, TR: 59 * IN / 2, WR, FY: .30, FW: .41, EX: FX - .28, frame: 'unibody', tireW: .10, rimR: .180, wheel: o.wheel || 'rally', radX: FX + .50, tank: { x: RX - .56, y: .42, w: .85, l: .46, h: .17 } },
  };
};

/* ===== 1970-74 Challenger hardtop: wb 110, 191.3 long, 76.1 wide, 50.9 high ===== */
MUSCLE.challenger70 = o => {
  const yr = o.year, late = yr >= 1972, FX = 55 * IN, RX = -FX, WR = .335, x0 = 2.33, x1 = -2.41, W = .966;
  const S = {
    x0, x1, side: 5, blend: .34,
    bot: kf([[x0, .34], [FX + .5, .29], [FX + .39, .26], [FX - .45, .225], [RX + .45, .225], [RX - .42, .30], [x1, .39]]),
    lines: [
      { y: kf([[x0, .31], [FX, .21], [RX, .21], [x1, .36]]), z: kf([[x0, W - .17], [FX, W - .09], [RX, W - .09], [x1, W - .18]]) },
      { y: .42, z: kf([[x0, W - .10], [FX, W - .03], [0, W - .045], [RX, W - .022], [x1, W - .11]]), r: .09 },
      { y: kf([[x0, .55], [FX, .59], [0, .57], [RX, .61], [x1, .60]]), z: kf([[x0, W - .065], [FX, W - .004], [0, W - .022], [RX, W - .002], [x1, W - .075]]), r: .07 },
      // crease that runs the length of the car and kicks up over the rear wheel
      { y: kf([[x0, .665], [FX, .705], [.2, .705], [-.75, .715], [-1.15, .775], [RX - .3, .79], [x1, .735]]), z: kf([[x0, W - .055], [FX, W], [0, W - .008], [-.8, W - .004], [RX, W], [x1, W - .065]]), r: .014 },
      { y: kf([[x0, .75], [FX, .80], [0, .805], [-.6, .825], [RX, .87], [x1, .80]]), z: kf([[x0, W - .075], [FX, W - .045], [0, W - .065], [-.5, W - .06], [RX, W - .045], [x1, W - .09]]), r: .06 },
      { y: kf([[x0, .782], [x0 - .09, .808], [FX, .862], [.35, .880], [-.4, .880], [-.92, .925], [RX, .940], [-1.95, .925], [x1, .870]]), z: kf([[x0, W - .12], [FX, W - .10], [0, W - .12], [RX, W - .11], [x1, W - .15]]), r: .04 },
      { y: kf([[x0, .788], [x0 - .09, .815], [FX, .872], [.35, .895], [-1.4, .920], [-1.95, .912], [x1, .873]]), z: kf([[x0, .64], [FX, .68], [.4, .71], [-1.4, .68], [x1, .65]]), r: .06 },
      { y: kf([[x0, .804], [x0 - .09, .834], [FX, .906], [.55, .942], [-1.4, .930], [x1, .878]]), z: kf([[x0, .26], [FX, .30], [.6, .34], [x1, .28]]), r: .1 },
      { y: kf([[x0, .808], [x0 - .09, .840], [FX, .914], [.55, .950], [-1.4, .933], [x1, .880]]), z: 0 },
    ],
    arches: [{ x: FX, y: WR - .02, rx: .39, ry: .375, p: 2.15 }, { x: RX, y: WR - .02, rx: .385, ry: .355, p: 2.2 }],
    nose: (y, z) => .06 - .11 * (z / .9) ** 2.4 - (y < .52 ? (.52 - y) * .8 : 0) + (y > .54 ? (y - .54) * .20 : 0),
    tail: (y, z) => .05 * (z / .9) ** 2.4 + (y < .56 ? (.56 - y) * .7 : 0) - (y > .62 ? (y - .62) * .16 : 0),
    open: [.42, -1.16, 6],
  };
  const side = (x, y) => .84 - Math.max(0, y - .88) * .46 - Math.max(0, y - 1.10) * .32 - Math.max(0, -x - .7) * .06;
  const GH = {
    rail: [[.34, .895], [.07, 1.085], [-.19, 1.228], [-.46, 1.250], [-.78, 1.240], [-1.00, 1.200], [-1.20, 1.08], [-1.52, .918]],
    ctr: [[.55, .935], [.22, 1.115], [-.11, 1.258], [-.46, 1.293], [-.78, 1.283], [-1.03, 1.230], [-1.28, 1.08], [-1.60, .932]],
    seg: [2, 5], side, belt: x => x < -.6 ? .905 : .88, bl: { t: .74, a: .12, b: .88, t2: .74 },
    dlo: [roundPoly([[.22, .915], [-.15, 1.198], [-.60, 1.213], [-.84, 1.190], [-1.00, 1.08, .06], [-1.07, .985, .05], [-.92, .925, .05]], .03)],
    posts: [[-.64, .92, -.655, 1.208, .006]],
  };
  return {
    S, GH, FX, RX, WR,
    detail(sh, M, add) {
      const y0 = .548, y1 = .735;
      if (!late) { // lamps and an inset grille share one full-width opening
        endFace(sh, 'front', [{ pts: roundPoly([[-.80, y0], [.80, y0], [.83, y1], [-.83, y1]], .04), both: false, depth: .08, back: M.dark, wall: M.blackPaint, trim: .008 }], M, add);
        const halves = yr === 1970 ? [[-.43, .43]] : [[-.43, -.03], [.03, .43]];
        for (const [a, b] of halves) { bars(sh, 'front', grid(a, b, y0 + .025, y1 - .025, yr === 1970 ? 22 : 10, 5), .075, .005, .012, M.satinChrome, add); loop(roundPoly([[a - .01, y0 + .018], [b + .01, y0 + .018], [b + .01, y1 - .018], [a - .01, y1 - .018]], .02).map(([z, y]) => V(sh.front(y, z) - .045, y, z)), .008, yr === 1970 ? M.chrome : M.satinChrome, add); }
        for (const z of [.535, .715]) headlamp(sh, z, .642, .074, .02, M, add);
      } else { // lamps sit in body-color panels beside a grille whose corners turn down
        endFace(sh, 'front', [
          { pts: roundPoly([[-.46, .515], [-.33, .575], [.33, .575], [.46, .515], [.415, .725], [-.415, .725]], .025), both: false, depth: .08, back: M.dark, wall: M.blackPaint, trim: .010 },
          { pts: ring(.545, .645, .080), depth: .035, back: M.dark, trim: .007 }, { pts: ring(.722, .645, .080), depth: .035, back: M.dark, trim: .007 }], M, add);
        bars(sh, 'front', grid(-.36, .36, .59, .712, 26, 5), .055, .004, .010, M.satinChrome, add);
        for (const z of [.545, .722]) headlamp(sh, z, .645, .072, .016, M, add);
      }
      const f = z => sh.front(.48, z) + .065; blade([[f(0), 0], [f(.35), .35], [f(.65), .65], [f(.80) - .008, .81], [x0 - .11, W - .05], [x0 - .32, W + .002]], .470, .088, .035, M, add);
      for (const s of [1, -1]) {
        const y = .385, z = .60, l = mesh(new THREE.CylinderGeometry(.042, .042, .02, 32), M.amber, sh.front(y, z) + .004, y, s * z); l.rotation.z = Math.PI / 2; add(l);
        if (yr >= 1973) { add(mesh(new RoundedBoxGeometry(.07, .15, .075, 3, .015), M.rubber, f(.34) + .02, .475, s * .34)); add(mesh(new RoundedBoxGeometry(.07, .15, .075, 3, .015), M.rubber, sh.rear(.52, .36) - .075, .535, s * .36)); }
      }
      endFace(sh, 'rear', [{ pts: roundPoly([[-.80, .625], [.80, .625], [.82, .785], [-.82, .785]], .03), both: false, depth: .035, back: late ? M.satinChrome : M.dark, wall: M.blackPaint, trim: .007 }], M, add);
      for (const s of [1, -1]) {
        if (late) for (const [a, b] of [[.42, .575], [.61, .765]]) panel(sh, s, roundPoly([[a, .655], [b, .655], [b, .755], [a, .755]], .025), .016, M.redLens, add, .010, M.blackPaint);
        else panel(sh, s, roundPoly([[yr === 1970 ? .19 : .26, .652], [.765, .652], [.78, .758], [yr === 1970 ? .19 : .26, .758]], .015), .016, M.redLens, add, .006, M.satinChrome);
      }
      if (yr === 1970) panel(sh, 1, roundPoly([[-.17, .652], [.17, .652], [.17, .758], [-.17, .758]], .015), .016, M.lens, add, .006, M.satinChrome); // center back-up lamp
      const r = z => sh.rear(.53, z) - .055; blade([[r(0), 0], [r(.4), .4], [r(.74), .74], [r(.85) + .012, .855], [x1 + .09, W - .045], [x1 + .32, W + .004]], .535, .095, .035, M, add);
      for (const s of [1, -1]) {
        for (const [x, y, m] of [[FX + .60, .59, M.amber], [RX - .66, .64, M.redLens]]) add(mesh(new RoundedBoxGeometry(.13, .042, .014, 3, .006), m, x, y, s * (sh.sideZ(x, y) + .002)));
        seam(sh, [[.31, .26], [.33, .5], [.33, .70], [.28, .86]], s, M, add); seam(sh, [[-.78, .26], [-.80, .5], [-.80, .70], [-.76, .89]], s, M, add);
        topSeam(sh, [[x0 - .03, s * .65], [FX, s * .69], [.54, s * .73]], M, add); topSeam(sh, [[-1.63, s * .64], [x1 + .02, s * .63]], M, add);
      }
      handle(sh, -.66, .80, M, add); mirror(sh, .16, .885, M, add); tub(M, add, .42, -1.24, .76, .30, .865); rearSeat(M, add, -.90, .48, .5);
    },
    inter: { dashX: .26, dashY: .90, seatX: -.24, seatY: .44, w: .39, bench: false, wheelY: .935 },
    P: { FX, RX, TF: 59.69 * IN / 2, TR: 61.61 * IN / 2, WR, FY: .28, FW: .42, EX: FX - .28, frame: 'unibody', tireW: .11, rimR: .185, wheel: o.wheel || 'rally', radX: FX + .50, tank: { x: RX - .55, y: .42, w: .85, l: .44, h: .16 } },
  };
};
