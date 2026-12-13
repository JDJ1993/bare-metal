/* Chrysler 8-3/4 in rear axle: removable carrier pulled out the front of the housing, threaded side bearing adjusters,
   flanged axle shafts (1965 on) with a threaded end-play adjuster on the passenger side.
   Geometry in inches, +x passenger side, +y up, +z forward. Passenger-side axle shown. Everything except the ring gear diameter is proportional. */
import * as THREE from 'three';
import { mesh, hexGeo } from '../core.js';
import { LX, LZ, ring, taper, ringGear, ringBolts, pinion, yoke, pinionNut, sealZ, sealX, diffCase, axleShaft, bearingCap, axleTubes } from './_axle.js';

const SOURCES = [
  { id: 'c1', t: 'For A-Bodies Only forum: "8 3/4 information" (adapted from the Mopar Mailing List)', u: 'https://www.forabodiesonly.com/mopar/threads/8-3-4-information.180336/', what: 'Removable carrier pulled toward the front, 10 nuts; threaded side bearing adjusters on all carriers; 1957-64 tapered axles with keyway, nut and end-play shims; 1965 on flanged axles with a threaded end-play adjuster on the passenger side; outer axle bearings packed with grease; preload method per case; application list' },
  { id: 'c2', t: 'For A-Bodies Only forum: 489, 741 or 742, the difference?', u: 'https://forabodiesonly.com/mopar/posts/1970635499/printfriendly', what: 'Pinion stems: 741 1-3/8 in, 742 1-3/4 in, 489 1-7/8 in tapered. Casting numbers and years. 741 has an "X" cast on the left side, 742 a "2", 489 a "9". 489 needs a crush sleeve.' },
  { id: 'c3', t: '1964 Plymouth and Valiant Service Manual, Group 3 Rear Axle, pp. 3-1, 3-2, 3-4', u: 'https://archive.org/details/1964-plymouth-valiant-service-manual/page/n67/mode/1up', what: 'Factory: Plymouth VP-1/VP-2 specifications (8-cyl. 8.75 in ring gear) and Plymouth torque reference. 1964 cars have the earlier tapered axle shafts; the carrier figures are the part that carries over.' },
];

const PLATE = {
  title: 'Rear axle, Chrysler 8-3/4',
  vehicle: 'Chrysler, Dodge and Plymouth cars and light trucks with the 8-3/4 rear',
  sub: 'Chrysler 8-3/4 in rear axle · removable carrier · threaded side adjusters · 1965-on flanged axles with an end-play adjuster',
  plate: 'Plate 4-3', section: 'Rear axle', drawnTo: 'Ring gear 8.75 in, rest proportional',
  status: 'draft',
  drawingNote: 'Drawing: a generic 8-3/4 carrier with an open differential and the 1965-on flanged axle. Only the ring gear diameter is to scale. The 741, 742 and 489 carriers differ mainly in the pinion stem and how preload is set; the drawing does not show those differences.',
  partNote: 'Part names follow enthusiast references. Part numbers are not listed until sourced from a Mopar parts catalog.',
  facts: [
    ['Design', 'Removable carrier that comes out the front of the housing, held by 10 nuts.', 'sourced', ['c1']],
    ['Carrier versions', '741: 1-3/8 in pinion stem, "X" cast on the left side. 742: 1-3/4 in stem, "2". 489: 1-7/8 in tapered stem, "9", phased in from 1969.', 'sourced', ['c2']],
    ['Side bearing adjustment', 'Threaded adjusters on all carriers set backlash and side bearing preload.', 'sourced', ['c1']],
    ['Pinion depth and preload', 'Depth set with shims on all three. Preload set with shims on the 741 and 742, with a crush sleeve on the 489.', 'sourced', ['c1', 'c2']],
    ['Pinion splines', '741 and 742: coarse 10-spline. 489: fine 29-spline (some 1969-70 489s had 10-spline).', 'sourced', ['c1']],
    ['Axles, 1965 on', 'Flanged shafts; end play set by a threaded adjuster on the passenger side.', 'sourced', ['c1']],
    ['Axles, 1957-64', 'Tapered shafts with a keyway and nut holding the hub; end play set with shims. Not drawn here.', 'sourced', ['c1']],
    ['Axle bearing lube', 'Outer axle bearings are packed with wheel bearing grease; gear oil does not reach them.', 'sourced', ['c1']],
    ['Torques, 1964 Plymouth (ft-lb)', 'Carrier to housing nuts 45. Ring gear to case bolts 60. Side bearing cap bolts 90. Pinion flange nut 240 minimum. Backing plate nuts 30-35. (Axle shaft nuts 145 minimum apply to the 1957-64 tapered axles only.)', 'sourced', ['c3']],
    ['Settings, 1964 Plymouth', 'Pinion preload 20-30 in-lb with the seal out, set with shims. Backlash .006-.008 in. Ring gear runout .005 in max. Side gear clearance .001-.012 in. Side bearings set with the adjusting nuts. Axle bearings tapered roller, end play .013-.023 in by shims (1964 tapered-axle design). 4 pints.', 'sourced', ['c3']],
    ['Later years', 'Settings for 1965-74 (flanged axles, threaded end-play adjuster, 489 crush sleeve) are not transcribed yet. Use the factory manual for your year or the gear set maker\'s sheet.', 'missing', []],
  ],
  job: { where: 'Driveway job to pull axles and the carrier; bench and press for gears', level: 'Advanced (gear setup is expert)',
    time: 'Not estimated yet',
    tools: ['Floor jack and two jack stands', 'Drain pan', 'Socket set, wrenches and breaker bar', 'Torque wrench (ft-lb) and inch-pound torque wrench for pinion preload', 'Axle puller or slide hammer', 'Hydraulic press and bearing splitter', 'Dial indicator with magnetic base (backlash and axle end play)', 'Gear marking compound', 'Spanner for the side adjusters'],
    safety: ['Support the carrier before the last nuts come off; it carries all the gears.', 'Keep the bearing caps on their own side.', 'Set axle end play after any axle work, or the bearings and brakes suffer.', 'If you have not set up gears before, have a shop do the pinion and backlash.'] },
};

const R = 8.75 / 2, XB = -2.4, YP = -1.4, ZH0 = 2.8, ZH1 = 4.1, XJ = 3.5, ZF = 5.2;
const D = [0, 0, 7];
const T = o => D.map((v, i) => v + o[i]);
const PIN = T([0, -8, 0]);

const PARTS = [
  { id: 'eplock', name: 'End-play adjuster lock (passenger side)', qty: 1, cls: 'steel', step: 1, ex: [9, 4, 0], what: 'Small lock that keeps the axle end-play adjuster from turning.', check: 'Remove before the retainer nuts.' },
  { id: 'axnuts', name: 'Axle retainer nuts', qty: 4, cls: 'steel', step: 1, ex: [9, 3.5, 2.5], what: 'Hold the axle retainer and brake backing plate to the housing end.', check: 'Reached through the hole in the axle flange.' },
  { id: 'axle', name: 'Axle shaft (passenger side shown)', qty: 2, cls: 'steel', step: 1, ex: [14, 0, 0], what: 'Flanged axle shaft (1965 on) with its bearing near the outer end.', check: 'Pull with a puller. Check the splines and seal surface.' },
  { id: 'abrg', name: 'Axle bearing', qty: 2, cls: 'steel', step: 2, path: [[1, [14, 0, 0]]], ex: [14.5, -5, 0], what: 'Outer axle bearing, packed with wheel bearing grease.', check: 'Pressing it off is a press job. Pack the new one with grease.' },
  { id: 'eadj', name: 'End-play adjuster (passenger side)', qty: 1, cls: 'steel', step: 2, path: [[1, [14, 0, 0]]], ex: [17, -5, 0], what: 'Threaded ring in the passenger-side retainer that sets axle shaft end play for both axles.', check: 'Set end play with a dial indicator after reassembly.' },
  { id: 'aplate', name: 'Axle bearing retainer', qty: 2, cls: 'steel', step: 2, path: [[1, [14, 0, 0]]], ex: [19.5, -5, 0], what: 'Retainer plate that bolts to the housing end.', check: 'Comes off once the bearing is off.' },
  { id: 'aseal', name: 'Axle seal (housing end)', qty: 2, cls: 'rubber', step: 2, ex: [6, -5, 0], what: 'Keeps gear oil in the tube.', check: 'Replace whenever the axle is out.' },
  { id: 'thnuts', name: 'Carrier nuts and washers', qty: 10, cls: 'steel', step: 3, ex: [0, 0, 12], what: 'Hold the carrier to the housing studs.', check: 'Loosen and let the oil drain first.' },
  { id: 'thgask', name: 'Carrier gasket', qty: 1, cls: 'rubber', step: 3, ex: [0, 0, 3.5], what: 'Seals the carrier flange to the housing.', check: 'Replace every time.' },
  { id: 'thm', name: 'Carrier (removable)', qty: 1, cls: 'iron', step: 3, ex: D, what: 'Iron casting that holds the pinion, the differential and all the bearings. Comes out the front of the housing.', check: 'Read the cast mark: "X" 741, "2" 742, "9" 489.' },
  { id: 'adjlock', name: 'Side adjuster locks', qty: 2, cls: 'steel', step: 4, path: [[3, D]], ex: T([0, 4, -1]), what: 'Keep the side adjusters from turning.', check: 'Remove before backing the adjusters out.' },
  { id: 'caps', name: 'Side bearing caps', qty: 2, cls: 'iron', step: 4, path: [[3, D]], ex: T([0, 0, -6]), what: 'Clamp the side bearings into the carrier.', check: 'Mark left and right. Not interchangeable.' },
  { id: 'adj', name: 'Side bearing adjusters', qty: 2, cls: 'steel', step: 4, path: [[3, D]], ex: T([0, 0, 0]), what: 'Threaded rings that set backlash and side bearing preload.', check: 'Count turns if you will reuse the setup.' },
  { id: 'case', name: 'Differential case', qty: 1, cls: 'iron', step: 5, path: [[3, D]], ex: T([0, 10, -3]), what: 'Carries the ring gear and the differential gears.', check: 'Lift out with the bearings and ring gear.' },
  { id: 'sbrg', name: 'Side bearings (cone and cup)', qty: 2, cls: 'steel', step: 6, path: [[3, D], [5, T([0, 10, -3])]], ex: T([0, 10, -3]), what: 'Tapered roller bearings that carry the differential case.', check: 'Pull with a puller. Replace as sets.' },
  { id: 'rgbolts', name: 'Ring gear bolts', qty: 10, cls: 'steel', step: 6, path: [[3, D], [5, T([0, 10, -3])]], ex: T([-7, 10, -3]), what: 'Hold the ring gear to the case.', check: 'Fit new bolts with new gears.' },
  { id: 'rgear', name: 'Ring gear', qty: 1, cls: 'steel', step: 6, path: [[3, D], [5, T([0, 10, -3])]], ex: T([-4.5, 10, -3]), what: 'Hypoid ring gear, 8-3/4 in diameter.', check: 'Matched to the pinion. Replace as a set.' },
  { id: 'pnut', name: 'Pinion nut and washer', qty: 1, cls: 'steel', step: 7, path: [[3, D]], ex: T([0, 0, 14]), what: 'Clamps the yoke and loads the pinion bearings.', check: 'Use a new nut.' },
  { id: 'yoke', name: 'Pinion yoke', qty: 1, cls: 'steel', step: 7, path: [[3, D]], ex: T([0, 0, 10.5]), what: 'Driveshaft U-joint bolts to it.', check: 'Check the seal surface for a groove.' },
  { id: 'pseal', name: 'Pinion seal', qty: 1, cls: 'rubber', step: 7, path: [[3, D]], ex: T([0, 0, 7.5]), what: 'Seals the carrier nose around the yoke.', check: 'Pry out. Always replace.' },
  { id: 'pinion', name: 'Drive pinion', qty: 1, cls: 'steel', step: 8, path: [[3, D]], ex: PIN, what: 'Pinion gear. Stem size depends on the carrier (741, 742 or 489).', check: 'Drive out toward the rear. Matched to the ring gear.' },
  { id: 'spacer', name: 'Preload spacer and shims (741, 742) or crush sleeve (489)', qty: 1, cls: 'steel', step: 8, path: [[3, D]], ex: T([0, -4, 5]), what: 'Sits between the pinion bearings and sets bearing preload.', check: 'Shims: keep and measure. Crush sleeve: single use, fit a new one.' },
  { id: 'obrg', name: 'Outer pinion bearing (cone)', qty: 1, cls: 'steel', step: 8, path: [[3, D]], ex: T([0, -4, 7.5]), what: 'Front pinion bearing.', check: 'Replace with its cup.' },
  { id: 'ibrg', name: 'Inner pinion bearing (cone)', qty: 1, cls: 'steel', step: 9, path: [[3, D], [8, PIN]], ex: T([0, -8, 4]), what: 'Large bearing pressed on behind the pinion head.', check: 'Press off with a bearing splitter.' },
  { id: 'dshim', name: 'Pinion depth shim', qty: 'as req.', cls: 'steel', step: 9, path: [[3, D], [8, PIN]], ex: T([0, -8, 2.2]), what: 'Sets how deep the pinion sits in the ring gear.', check: 'Measure and keep. Exact location in each carrier version not transcribed yet (draft).' },
  { id: 'cups', name: 'Pinion bearing cups', qty: 2, cls: 'steel', step: 9, path: [[3, D]], ex: T([0, 4.5, 0]), what: 'Outer races pressed into the carrier nose.', check: 'Drive out. Replace with the cones.' },
];

const STEPS = [
  { t: 'Assembled', d: 'Vehicle on stands, wheels and brake drums off, driveshaft removed.' },
  { t: 'Pull the axles', d: 'Remove the end-play adjuster lock on the passenger side, then the 4 retainer nuts on each side. Pull each axle out with a puller.' },
  { t: 'Replace axle bearings and seals', d: 'Press the bearing off the axle (press job) and replace the housing-end seal. The passenger side carries the end-play adjuster.' },
  { t: 'Remove the carrier', d: 'Loosen the 10 nuts and let the oil drain, then remove the nuts and pull the carrier forward out of the housing.' },
  { t: 'Remove caps and adjusters', d: 'On the bench: remove the adjuster locks, mark and remove the bearing caps, and back out the threaded side adjusters.' },
  { t: 'Lift out the differential', d: 'Lift the differential case out with its bearings and ring gear.' },
  { t: 'Remove the ring gear and side bearings', d: 'Remove the ring gear bolts, tap the ring gear off and pull the side bearings.' },
  { t: 'Remove the yoke and seal', d: 'Hold the yoke, remove the pinion nut and washer, pull the yoke and pry out the seal.' },
  { t: 'Drive out the pinion', d: 'Tap the pinion out toward the rear. The preload spacer and shims (or crush sleeve) and the outer bearing come free.' },
  { t: 'Strip the pinion and cups', d: 'Press the inner bearing off the pinion and keep the depth shim. Drive the bearing cups out of the carrier nose.' },
];

function build(m) {
  const G = {}; const add = (id, ...o) => { const g = G[id] || (G[id] = new THREE.Group()); o.forEach(x => g.add(x)); return g; };
  const at = (o, x, y = 0, z = 0) => { const g = new THREE.Group(); g.add(o); g.position.set(x, y, z); return g; };
  const flip = o => { const g = new THREE.Group(); g.add(o); g.rotation.y = Math.PI; return g; };
  const onP = o => { o.position.y = YP; return o; };

  /* differential */
  add('case', diffCase(XB, XJ, 2.95, m, { body: 1.95 }));
  add('rgear', ringGear(R, XB, m, { teeth: 39 }));
  add('rgbolts', ringBolts(R * .62, XB - .45, 10, m));
  for (const s of [-1, 1]) { const b = taper('x', .82, 1.6, 1.0, 0, m, s); const g = at(b.cone, s * XJ); g.add(b.cup); add('sbrg', g); }
  for (const s of [-1, 1]) add('caps', bearingCap(s * XJ, 1.62, m));
  for (const s of [-1, 1]) { const g = new THREE.Group(); g.add(LX(ring(1.0, 1.62, -.25, .25), m.steel, 40)); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; g.add(mesh(new THREE.BoxGeometry(.5, .22, .22), m.steel, 0, Math.cos(a) * 1.5, Math.sin(a) * 1.5)); } add('adj', at(g, s * (XJ + .8))); }
  for (const s of [-1, 1]) { const g = new THREE.Group(); g.add(mesh(new THREE.BoxGeometry(.5, .15, 1.1), m.steel, 0, 2.35, -.4)); g.add(mesh(hexGeo(.4, .3), m.steel, 0, 2.55, -.7)); add('adjlock', at(g, s * (XJ + .8))); }

  /* carrier casting: flange, side bearing pedestals, long pinion nose holding both bearing cups */
  { const g = new THREE.Group();
    g.add(LZ(ring(3.4, 6.3, ZF, ZF + .5), m.iron, 64));
    for (const s of [-1, 1]) { g.add(mesh(new THREE.BoxGeometry(1.3, 3.0, ZF), m.iron, s * (XJ + .2), 0, ZF / 2 + .15)); g.add(mesh(new THREE.BoxGeometry(1.0, 1.2, 3.4), m.iron, s * 3.6, 2.2, 3.4)); }
    g.add(onP(LZ([[1.6, ZF - .6], [2.6, ZF - .6], [2.6, ZF + .5], [1.95, ZF + 1.2], [1.75, ZF + 4.0], [1.55, ZF + 4.3], [1.0, ZF + 4.3], [1.0, ZF + 3.9], [1.5, ZF + 3.7], [1.5, ZF - .2], [1.6, ZF - .6]], m.iron, 48)));
    add('thm', g); }
  add('thgask', LZ(ring(3.4, 6.3, ZF - .08, ZF - .02), m.rubber, 64));
  { const g = new THREE.Group(); for (let i = 0; i < 10; i++) { const a = (i + .5) / 10 * Math.PI * 2; const n = mesh(hexGeo(.6, .35), m.steel); n.rotation.x = Math.PI / 2; n.position.set(Math.cos(a) * 5.8, Math.sin(a) * 5.8, ZF + .75); g.add(n); } add('thnuts', g); }

  /* pinion stack in the nose */
  add('pinion', pinion(YP, ZH0, ZH1, 13.2, m, { rh: 1.3, rs: .62 }));
  add('dshim', onP(LZ(ring(.8, 1.25, ZH1 + .1, ZH1 + .22), m.steel, 32)));
  { const ib = taper('z', .78, 1.5, 1.0, ZF - .1, m, 1), ob = taper('z', .64, 1.25, .8, ZF + 3.3, m, -1);
    add('ibrg', onP(ib.cone)); add('obrg', onP(ob.cone)); add('cups', onP(ib.cup), onP(ob.cup)); }
  add('spacer', onP(LZ(ring(.66, .86, ZF + .45, ZF + 2.85), m.steel, 32)), onP(LZ(ring(.66, 1.0, ZF + 2.85, ZF + 2.9), m.steel, 32)));
  add('pseal', sealZ(YP, ZF + 4.0, .95, 1.45, m));
  add('yoke', yoke(YP, ZF + 4.3, m));
  add('pnut', pinionNut(YP, ZF + 8.8, m));

  /* passenger-side axle (modelled on -x, turned): bearing, retainer, end-play adjuster and lock */
  add('axle', flip(axleShaft(-1.2, -26.2, m)));
  add('abrg', flip(taper('x', .85, 1.5, .9, -24.1, m, -1).cone), flip(taper('x', .85, 1.5, .9, -24.1, m, -1).cup));
  { const g = new THREE.Group(); g.add(LX(ring(.9, 2.3, -24.9, -24.7), m.steel, 40)); add('aplate', flip(g)); }
  { const g = new THREE.Group(); g.add(LX(ring(1.5, 1.9, -24.75, -24.35), m.steel, 40)); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; g.add(mesh(new THREE.BoxGeometry(.3, .2, .2), m.steel, -24.55, Math.cos(a) * 1.95, Math.sin(a) * 1.95)); } add('eadj', flip(g)); }
  add('eplock', flip(mesh(new THREE.BoxGeometry(.2, .9, .5), m.steel, -24.9, 2.5, 0)));
  { const g = new THREE.Group(); for (let i = 0; i < 4; i++) { const a = (i + .5) / 4 * Math.PI * 2; const n = mesh(hexGeo(.55, .35), m.steel); n.rotation.z = Math.PI / 2; n.position.set(-25.05, Math.cos(a) * 2.05, Math.sin(a) * 2.05); g.add(n); } add('axnuts', flip(g)); }
  add('aseal', flip(sealX(-23.6, .95, 1.4, m)));

  /* context: housing with welded rear, tubes, end flanges */
  const ctx = new THREE.Group();
  ctx.add(LZ([[0, -4.2], [3.2, -4.0], [5.5, -3.3], [6.4, -2.3], [6.4, ZF - .1], [3.4, ZF - .1]], m.ghost, 64));
  ctx.add(axleTubes(-9, 24.4, 1.6, m.ghost, 6.3));
  ctx.add(LX(ring(1.3, 2.6, 24.0, 24.4), m.ghost, 32));
  return { G, ctx };
}

export default {
  PLATE, PARTS, STEPS, SOURCES, build,
  view: { center: [2, 1, 2], dir: [-.85, .6, -.8] },
  mainAxis: [[-10, 0, 0], [20, 0, 0]],
  showAt0: ['thm', 'axle', 'yoke', 'thnuts'],
  axes: [{ a: [-10, 0, 0], b: [42, 0, 0] }, { a: [0, YP, -4], b: [0, YP, 34] }],
  kid: (id, home, s) => {
    const k = { sbrg: [6, 2.6], adj: [4, 2.2], adjlock: [4, 2.2] }[id];
    return k && s >= k[0] ? [k[1] * Math.sign(home.x), 0, 0] : null;
  },
};
