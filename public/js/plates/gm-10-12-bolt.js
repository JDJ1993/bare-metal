/* GM 10-bolt / 12-bolt passenger-car rear axle: C-clip axles, carrier serviced in the housing through a bolted rear cover.
   Drawn as the car 12-bolt (8.875 in ring gear). The 10-bolt (8.2 / 8.5 in) has the same layout and teardown order.
   Geometry in inches, +x passenger side, +y up, +z forward. Passenger-side axle shown. Everything except the ring gear diameter is proportional. */
import * as THREE from 'three';
import { V, mesh, hexGeo } from '../core.js';
import { LX, LZ, ring, taper, ringGear, ringBolts, pinion, yoke, pinionNut, sealZ, sealX, diffCase, axleShaft, bearingCap, bevel, washerX, washerZ, axleTubes } from './_axle.js';

const SOURCES = [
  { id: 'g1', t: 'Chevy Hardcore: GM 12-bolt rearend guide', u: 'https://www.chevyhardcore.com/?p=7267', what: '12 cover bolts as the quick identifier, C-clip axles, 30-spline Positraction axles, carrier types, car vs truck 12-bolt (parts not interchangeable), 1.675 in car inner pinion bearing, used in cars through 1972' },
  { id: 'g2', t: 'Chevy Hardcore: 10-bolt identification guide', u: 'https://www.chevyhardcore.com/?p=7299', what: '8.2 and 8.5 in 10-bolts: C-clip axles, ring gear bolts left-hand thread (3/8-24 on 8.2, ten 7/16-20 on 8.5), pinion sizes, cross-pin bolt wrench sizes, 8.5 introduced in 1970, ring gear on the driver side' },
  { id: 'g3', t: 'Differentials.com: GM 12-bolt passenger 8.875 in parts catalog', u: 'https://differentials.com/gm-8-875-12-bolt-passenger-parts', what: 'Common applications: 1964-72 Bel Air, Impala, Nova; 1965-72 El Camino; 1967-72 Camaro; 1970-72 Monte Carlo' },
  { id: 'g4', t: 'JEGS: Yukon 1541H axle, GM 12-bolt, 1967-69 Camaro and 1964-67 Chevelle', u: 'https://www.jegs.com/i/Yukon-Gear/807/YAG12398538/10002/-1', what: 'Replacement 12-bolt axle shaft listed for 1964-67 Chevelle and 1967-69 Camaro' },
  { id: 'g5', t: 'AutoMetalDirect: 12-bolt rear cover, 67-70 Camaro, 68-71 Nova, 65-71 Chevelle', u: 'https://www.autometaldirect.com/rear-end-cover---12-bolt---67-70-camaro-68-71-chevy-ii-nova-65-71-chevelle', what: 'Reproduction 12-bolt cover fitment' },
  { id: 'g6', t: 'LS1Tech forum: 12-bolt setup, part 2', u: 'https://ls1tech.com/forums/gears-axles/128217-12-bolt-setup-part-2-a.html', what: 'Builders: pinion depth shims go between the inner (large) pinion bearing and the pinion head; the crush sleeve sits between the two pinion bearings (forum, not factory)' },
  { id: 'g7', t: 'JEGS: GM 12-bolt car ring and pinion, 8.875 in ring gear', u: 'https://www.jegs.com/i/jegs-555-60080k-gm-12-bolt-car-ring-pinion-with-install-kit-8-875-diameter-ring-gear', what: '12-bolt car ring gear diameter 8.875 in' },
];

const PLATE = {
  title: 'Rear axle, GM 10-bolt and 12-bolt (car)',
  vehicle: 'GM passenger cars with the 10-bolt or 12-bolt rear',
  sub: 'Chevrolet 10-bolt and 12-bolt car rear axle · C-clip axles · carrier serviced through the rear cover · drawn as the 12-bolt',
  plate: 'Plate 4-1', section: 'Rear axle', drawnTo: 'Ring gear 8.875 in, rest proportional',
  status: 'draft',
  drawingNote: 'Drawing: a generic 12-bolt car unit. The 8.2 and 8.5 in 10-bolts share the layout and the teardown order; their ring gears, pinions and bolts are smaller. Only the ring gear diameter is to scale. Positraction internals (clutches, springs) are not shown; the open differential is drawn.',
  partNote: 'Part names follow builder guides and parts catalogs. Part numbers are not listed until sourced from a GM parts catalog.',
  facts: [
    ['Identifying it', '12-bolt: 12 cover bolts. 10-bolt: 10 cover bolts. Ratio and build codes are stamped on the passenger-side axle tube.', 'sourced', ['g1', 'g2']],
    ['Ring gear', '12-bolt car: 8.875 in. 10-bolt: 8.2 in, or 8.5 in from 1970.', 'sourced', ['g7', 'g2']],
    ['Ring gear side', 'Driver side of the carrier (the 8.5 cover bulges on the driver side for it).', 'sourced', ['g2']],
    ['Axle retention', 'C-clips at the inner ends of the axle shafts, inside the differential. A broken clip can let the axle and wheel slide out.', 'sourced', ['g1', 'g2']],
    ['Axle splines', 'All factory 12-bolt Positraction units: 30-spline axles.', 'sourced', ['g1']],
    ['Ring gear bolts (10-bolt)', '8.2: 3/8-24, left-hand thread, 9/16 in heads. 8.5: ten 7/16-20, left-hand thread, 3/4 in heads.', 'sourced', ['g2']],
    ['Ring gear bolts (12-bolt)', 'Thread and count not confirmed yet. Check before putting a breaker bar on them.', 'missing', []],
    ['Pinion', '8.2: 1.438 in, 25 splines. 8.5: 1.625 in, 28 or 30 splines. 12-bolt car inner pinion bearing 1.675 in.', 'sourced', ['g2', 'g1']],
    ['Cross-pin (pinion shaft) bolt', '1/2 in wrench on an 8.2, 5/16 in on an 8.5.', 'sourced', ['g2']],
    ['Pinion depth and preload', 'Depth shim between the inner pinion bearing and the pinion head. Preload from a crush sleeve between the bearings.', 'draft', ['g6']],
    ['Car vs truck 12-bolt', 'Not interchangeable: truck carriers are narrower, ring gear offset, axles and bearings differ.', 'sourced', ['g1']],
    ['Bolt-in axle exceptions', 'Some 1970-72 Monte Carlo and some Buick, Olds and Pontiac units use bolt-in axles, not C-clips. This plate does not cover them.', 'sourced', ['g2']],
    ['Torques, preload, backlash', 'Not sourced yet. Use the factory shop manual or the gear set maker\'s sheet.', 'missing', []],
  ],
  job: { where: 'Driveway job for axles and seals; bench and press for gears', level: 'Advanced (gear setup is expert)',
    time: 'Not estimated yet',
    tools: ['Floor jack and two jack stands under the axle or frame', 'Drain pan (cover off drains it)', 'Socket set, wrenches and breaker bar', 'Torque wrench (ft-lb) and inch-pound torque wrench or beam for pinion preload', 'Slide hammer with axle bearing puller', 'Seal driver', 'Pry bar for the carrier', 'Side bearing puller and pinion bearing press', 'Dial indicator with magnetic base (backlash)', 'Gear marking compound'],
    safety: ['Car on stands with wheels chocked; the car can roll once the axles are out.', 'Keep the bearing caps and shims in left and right order. Caps are matched to their side.', 'Pinion bearing preload and gear setup decide whether the axle whines or fails. If you have not set up gears before, have a shop do that part.'] },
};

/* geometry constants */
const R = 8.875 / 2, XB = -2.4, YP = -1.4, ZH0 = 2.8, ZH1 = 4.1, XJ = 3.5, ZC = -5.2;

const PARTS = [
  { id: 'cbolts', name: 'Cover bolts', qty: 12, cls: 'steel', step: 1, ex: [0, 0, -20], what: 'Hold the rear cover on. Twelve on a 12-bolt, ten on a 10-bolt.', check: 'Clean the threads; some pass into the gear oil.' },
  { id: 'cover', name: 'Rear cover', qty: 1, cls: 'steel', step: 1, ex: [0, 0, -17], what: 'Stamped cover that closes the back of the differential and holds the gear oil.', check: 'Flat flange, no dents touching the ring gear.' },
  { id: 'gasket', name: 'Cover gasket', qty: 1, cls: 'rubber', step: 1, ex: [0, 0, -14], what: 'Seals the cover to the housing.', check: 'Always replace (or use the sealant the gear oil maker specifies).' },
  { id: 'lockbolt', name: 'Pinion shaft lock bolt', qty: 1, cls: 'steel', step: 2, ex: [6, 0, -2], what: 'Small bolt through the differential case that keeps the pinion (cross) shaft from sliding out.', check: 'Turn the carrier so you can reach it. Replace if the threads are damaged.' },
  { id: 'xshaft', name: 'Pinion (cross) shaft', qty: 1, cls: 'steel', step: 2, ex: [0, 0, -7], what: 'Hardened shaft the spider gears turn on. The axle C-clips are trapped behind it.', check: 'Look for a worn step where the spider gears ride.' },
  { id: 'cclip', name: 'Axle C-clip (passenger side shown)', qty: 2, cls: 'steel', step: 3, ex: [-1, 0, -5], what: 'Horseshoe clip in a groove on the axle end. It is the only thing holding the axle in.', check: 'Push the axle in toward the center, then fish the clip out. Replace if bent or worn.' },
  { id: 'axle', name: 'Axle shaft (passenger side shown)', qty: 2, cls: 'steel', step: 4, ex: [14, 0, 0], what: 'Splined into the side gear at the inner end; wheel studs on the flange.', check: 'Check the bearing journal for a groove; a worn journal means a new shaft or an oversize-OD bearing.' },
  { id: 'axseal', name: 'Axle seal', qty: 2, cls: 'rubber', step: 5, ex: [6, -4.5, 0], what: 'Lip seal in the end of the housing tube; keeps gear oil off the brakes.', check: 'Replace whenever the axle is out.' },
  { id: 'axbrg', name: 'Axle bearing (in the tube)', qty: 2, cls: 'steel', step: 5, ex: [3, -4.5, 0], what: 'Roller bearing pressed into the tube end. The rollers run directly on the axle shaft.', check: 'Pull with a slide hammer puller. Replace with the seal.' },
  { id: 'spider', name: 'Spider gears (differential pinions)', qty: 2, cls: 'steel', step: 6, ex: [0, -5, -8], what: 'Two small bevel gears on the cross shaft that let the wheels turn at different speeds.', check: 'Roll them around and out through the case window. Chipped teeth or a pitted bore: replace as a set.' },
  { id: 'spwash', name: 'Spider gear thrust washers', qty: 2, cls: 'bronze', step: 6, ex: [0, -5, -10], what: 'Domed washers behind the spider gears.', check: 'Replace; worn washers cause clunk.' },
  { id: 'sgear', name: 'Side gears', qty: 2, cls: 'steel', step: 6, ex: [0, -8.5, -8], what: 'Splined to the axle shafts and driven by the spider gears.', check: 'Check splines and teeth.' },
  { id: 'sgwash', name: 'Side gear thrust washers', qty: 2, cls: 'bronze', step: 6, ex: [0, -8.5, -10], what: 'Flat washers between the side gears and the case.', check: 'Replace with the gears.' },
  { id: 'caps', name: 'Side bearing caps', qty: 2, cls: 'iron', step: 7, ex: [0, 0, -5], what: 'Clamp the differential side bearings into the housing.', check: 'Punch-mark left and right before removing. Caps are machined with the housing and must go back on their own side.' },
  { id: 'shims', name: 'Side bearing shims', qty: 2, cls: 'steel', step: 7, ex: [0, 9, -3], what: 'Shim packs at each side bearing that set carrier preload and backlash.', check: 'Keep each pack with its side. Exact stack location for each unit: not transcribed yet (draft).' },
  { id: 'case', name: 'Differential case (carrier)', qty: 1, cls: 'iron', step: 7, ex: [0, 11, -3], what: 'Iron case that carries the ring gear and holds the spider gears.', check: 'Pry it out of the housing; it can drop, so support it. Check the bearing journals and ring gear flange.' },
  { id: 'sbrg', name: 'Side bearings (cone and cup)', qty: 2, cls: 'steel', step: 8, path: [[7, [0, 11, -3]]], ex: [0, 11, -3], what: 'Tapered roller bearings that carry the differential case.', check: 'Pull with a side bearing puller. Replace as cone and cup sets.' },
  { id: 'rgbolts', name: 'Ring gear bolts', qty: 10, cls: 'steel', step: 8, path: [[7, [0, 11, -3]]], ex: [-7, 11, -3], what: 'Hold the ring gear to the case flange.', check: '10-bolts use left-hand threads. Fit new bolts with new gears.' },
  { id: 'rgear', name: 'Ring gear', qty: 1, cls: 'steel', step: 8, path: [[7, [0, 11, -3]]], ex: [-4.5, 11, -3], what: 'Large hypoid gear driven by the pinion.', check: 'Tap it off evenly. Ring and pinion are a matched set: never replace just one.' },
  { id: 'pnut', name: 'Pinion nut and washer', qty: 1, cls: 'steel', step: 9, ex: [0, 0, 10.5], what: 'Clamps the yoke and crushes the sleeve to set bearing preload.', check: 'Measure turning torque before removing if you plan to reuse the bearings. Use a new nut.' },
  { id: 'yoke', name: 'Pinion yoke', qty: 1, cls: 'steel', step: 9, ex: [0, 0, 7.5], what: 'Splined to the pinion; the driveshaft U-joint bolts to it.', check: 'A groove where the seal rides means replace the yoke or use a repair sleeve.' },
  { id: 'pseal', name: 'Pinion seal', qty: 1, cls: 'rubber', step: 9, ex: [0, 0, 5], what: 'Seals the pinion snout around the yoke.', check: 'Replace whenever the yoke is off.' },
  { id: 'pinion', name: 'Drive pinion', qty: 1, cls: 'steel', step: 10, ex: [0, -9, 3], what: 'Gear on the end of the input shaft that drives the ring gear.', check: 'Drive it out toward the rear with a soft hammer. Matched to the ring gear.' },
  { id: 'crush', name: 'Crush sleeve', qty: 1, cls: 'steel', step: 10, ex: [0, 0, 1.6], what: 'Collapsible spacer between the pinion bearings. Tightening the nut crushes it to set preload.', check: 'Single use. Always fit a new one.' },
  { id: 'obrg', name: 'Outer pinion bearing (cone)', qty: 1, cls: 'steel', step: 10, ex: [0, 0, 3.2], what: 'Front tapered bearing on the pinion stem.', check: 'Slides out when the pinion is driven back. Replace with its cup.' },
  { id: 'ibrg', name: 'Inner pinion bearing (cone)', qty: 1, cls: 'steel', step: 11, path: [[10, [0, -9, 3]]], ex: [0, -9, 7.5], what: 'Large tapered bearing pressed on behind the pinion head.', check: 'Press off with a bearing splitter.' },
  { id: 'dshim', name: 'Pinion depth shim', qty: 1, cls: 'steel', step: 11, path: [[10, [0, -9, 3]]], ex: [0, -9, 5.7], what: 'Sets how deep the pinion sits in the ring gear.', check: 'Measure and keep it. A new gear set may need a different shim.' },
  { id: 'cups', name: 'Pinion bearing cups', qty: 2, cls: 'steel', step: 11, ex: [0, -3.2, 0], what: 'Outer races pressed into the housing snout.', check: 'Drive out with a punch. Replace with the cones.' },
];

const STEPS = [
  { t: 'Assembled', d: 'Car on stands, wheels and brake drums off. Ratio code read from the passenger-side tube before you start.' },
  { t: 'Drain and remove the cover', d: 'Loosen the cover bolts and let the oil drain, then remove the bolts, cover and gasket.' },
  { t: 'Remove the pinion shaft', d: 'Turn the carrier to reach the lock bolt, remove it, and slide the pinion (cross) shaft out.' },
  { t: 'Remove the C-clips', d: 'Push each axle in toward the center and pull its C-clip out of the groove.' },
  { t: 'Pull the axles', d: 'Slide each axle shaft out of the housing tube.' },
  { t: 'Replace axle seals and bearings', d: 'Pull the seal and the bearing out of each tube end with a slide hammer puller. Drive new ones in.' },
  { t: 'Remove the spider and side gears', d: 'Roll the spider gears around and out with their thrust washers, then lift out the side gears and washers.' },
  { t: 'Remove the carrier', d: 'Mark the bearing caps left and right, remove them, and pry the differential case out. Keep each shim pack with its side.' },
  { t: 'Remove the ring gear and side bearings', d: 'Remove the ring gear bolts (left-hand thread on 10-bolts), tap the ring gear off, and pull the side bearings.' },
  { t: 'Remove the yoke and pinion seal', d: 'Hold the yoke, remove the pinion nut and washer, pull the yoke and pry out the seal.' },
  { t: 'Drive out the pinion', d: 'Tap the pinion out toward the rear. The crush sleeve and outer bearing come free.' },
  { t: 'Strip the pinion and cups', d: 'Press the inner bearing off the pinion and keep the depth shim. Drive both bearing cups out of the housing.' },
];

function build(m) {
  const G = {}; const add = (id, ...o) => { const g = G[id] || (G[id] = new THREE.Group()); o.forEach(x => g.add(x)); return g; };

  /* differential case, ring gear, side bearings */
  add('case', diffCase(XB, XJ, 2.95, m, { body: 2.05 }));
  add('rgear', ringGear(R, XB, m, { teeth: 41 }));
  add('rgbolts', ringBolts(R * .62, XB - .45, 10, m));
  const at = (o, x, y = 0, z = 0) => { const g = new THREE.Group(); g.add(o); g.position.set(x, y, z); return g; };
  for (const s of [-1, 1]) { const b = taper('x', .82, 1.6, 1.0, 0, m, s); const g = at(b.cone, s * XJ); g.add(b.cup); add('sbrg', g); }
  for (const s of [-1, 1]) add('shims', at(washerX(0, 1.15, 1.6, m), s * (XJ + .62)));
  for (const s of [-1, 1]) add('caps', bearingCap(s * XJ, 1.62, m));

  /* spider gears on the cross shaft (along z), side gears on the axle line */
  { const sh = mesh(new THREE.CylinderGeometry(.42, .42, 4.0, 20), m.steel); sh.rotation.x = Math.PI / 2; add('xshaft', sh); }
  { const b = mesh(new THREE.CylinderGeometry(.18, .18, 2.0, 12), m.steel); b.rotation.z = Math.PI / 2; b.position.set(1.15, 0, -1.75); const h = mesh(hexGeo(.5, .3), m.steel); h.rotation.z = Math.PI / 2; h.position.set(2.25, 0, -1.75); add('lockbolt', b, h); }
  for (const s of [-1, 1]) add('spider', at(bevel('z', 0, .55, .95, .75, m, -s, 10), 0, 0, s * 1.55));
  for (const s of [-1, 1]) add('spwash', at(washerZ(0, .45, 1.0, m), 0, 0, s * 1.68));
  for (const s of [-1, 1]) add('sgear', at(bevel('x', 0, .85, 1.25, .85, m, -s, 16), s * 1.6));
  for (const s of [-1, 1]) add('sgwash', at(washerX(0, .9, 1.35, m), s * 1.68));

  /* axle with C-clip at the inner end: modelled on the -x side, then turned to the passenger side for a clearer view */
  const flip = o => { const g = new THREE.Group(); g.add(o); g.rotation.y = Math.PI; return g; };
  add('axle', flip(axleShaft(-.55, -25.2, m, { button: true })));
  add('cclip', flip((() => { const t = mesh(new THREE.TorusGeometry(.42, .1, 8, 24, Math.PI * 1.3), m.steel); t.rotation.y = Math.PI / 2; t.position.x = -.25; return t; })()));
  add('axbrg', flip((() => { const g = new THREE.Group(); g.add(LX(ring(.74, 1.25, -23.9, -22.7), m.steel, 32)); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; const r = mesh(new THREE.CylinderGeometry(.13, .13, 1.0, 8), m.chrome); r.rotation.z = Math.PI / 2; r.position.set(-23.3, Math.cos(a) * .9, Math.sin(a) * .9); g.add(r); } return g; })()));
  add('axseal', flip(sealX(-24.25, .95, 1.4, m)));

  /* pinion stack */
  add('pinion', pinion(YP, ZH0, ZH1, 12.4, m, { rh: 1.3, rs: .62 }));
  add('dshim', (() => { const o = washerZ(ZH1 + .15, .8, 1.25, m); o.position.y = YP; return o; })());
  { const ib = taper('z', .78, 1.6, 1.0, ZH1 + .8, m, 1), ob = taper('z', .64, 1.25, .8, 7.8, m, -1);
    ib.cone.position.y = YP; ob.cone.position.y = YP; add('ibrg', ib.cone); add('obrg', ob.cone);
    ib.cup.position.y = YP; ob.cup.position.y = YP; add('cups', ib.cup, ob.cup); }
  add('crush', (() => { const o = LZ([[.66, 5.4], [.86, 5.4], [.86, 6.1], [.98, 6.4], [.86, 6.7], [.86, 7.35], [.66, 7.35], [.66, 5.4]], m.steel, 32); o.position.y = YP; return o; })());
  add('pseal', sealZ(YP, 8.65, .95, 1.6, m));
  add('yoke', yoke(YP, 8.55, m));
  add('pnut', pinionNut(YP, 13.1, m));

  /* rear cover, gasket, bolts */
  add('cover', LZ([[0, ZC - 1.6], [2.8, ZC - 1.5], [4.2, ZC - .9], [5.1, ZC - .25], [5.6, ZC - .1], [5.6, ZC], [0, ZC]], m.steel, 64));
  add('gasket', LZ(ring(4.6, 5.6, ZC + .02, ZC + .1), m.rubber, 64));
  { const g = new THREE.Group(); for (let i = 0; i < 12; i++) { const a = (i + .5) / 12 * Math.PI * 2; const b = mesh(hexGeo(.55, .3), m.steel); b.rotation.x = Math.PI / 2; b.position.set(Math.cos(a) * 5.15, Math.sin(a) * 5.15, ZC - .25); g.add(b); } add('cbolts', g); }

  /* context: center casting, pinion snout and tubes, ghosted */
  const ctx = new THREE.Group();
  ctx.add(LX([[1.7, -6.2], [2.4, -5.2], [5.0, -3.8], [5.5, -1.5], [5.5, 1.5], [5.0, 3.8], [2.4, 5.2], [1.7, 6.2]], m.ghost, 48));
  ctx.add(LZ([[5.6, ZC + .1], [5.6, ZC + .6], [5.2, ZC + 2.2], [3.2, ZC + 3.0]], m.ghost, 64)); // cover flange of the center casting
  { const s = LZ([[2.0, 3.6], [2.0, 8.4], [1.7, 8.4], [1.7, 3.6]], m.ghost, 32); s.position.y = YP; ctx.add(s); }
  ctx.add(axleTubes(-9, 24.4, 1.6, m.ghost, 6.2));
  ctx.add(LX(ring(1.3, 2.6, 24.3, 24.6), m.ghost, 32)); // brake flange
  return { G, ctx };
}

export default {
  PLATE, PARTS, STEPS, SOURCES, build,
  view: { center: [-6, 1, 0], dir: [-.85, .6, -.8] },
  mainAxis: [[-10, 0, 0], [20, 0, 0]],
  showAt0: ['case', 'rgear', 'axle', 'pinion', 'yoke', 'cover'],
  axes: [{ a: [-10, 0, 0], b: [42, 0, 0] }, { a: [0, YP, -12], b: [0, YP, 30] }],
  // pairs spread apart once they are out: side bearings and shims outboard, spider and side gears apart
  kid: (id, home, s) => {
    const k = { sbrg: [8, 2.6, 'x'], shims: [7, 1.6, 'x'], sgear: [6, 1.6, 'x'], sgwash: [6, 2.4, 'x'], spider: [6, 1.4, 'z'], spwash: [6, 1.9, 'z'] }[id];
    if (!k || s < k[0]) return null; const d = k[1] * Math.sign(k[2] === 'x' ? home.x : home.z);
    return k[2] === 'x' ? [d, 0, 0] : [0, 0, d];
  },
};
