/* Ford 9-inch rear axle: drop-out third member that bolts to the front of the housing, press-on axle bearings (no C-clips).
   Geometry in inches, +x passenger side, +y up, +z forward. Passenger-side axle shown. Everything except the ring gear diameter is proportional. */
import * as THREE from 'three';
import { mesh, hexGeo } from '../core.js';
import { LX, LZ, ring, taper, ringGear, ringBolts, pinion, yoke, pinionNut, sealZ, sealX, diffCase, axleShaft, bearingCap, washerX, axleTubes, boltsZ } from './_axle.js';

const SOURCES = [
  { id: 'f1', t: 'Wikipedia: Ford 9-inch axle', u: 'https://en.wikipedia.org/wiki/Ford_9_inch', what: '1957-1986; semi-floating drop-out axle, gears come out as a unit for bench work; axle bearings held by a press-on collar, not C-clips; factory 28 and 31 spline; pinion pilot support prone to cracking; application list' },
  { id: 'f2', t: 'JEGS: Ford 9-inch rear end and axle information', u: 'https://www.jegs.com/tech-articles/ford-9-inch-rear-end-axle-information/', what: 'Third member bolts to the front of the housing, no rear cover; bottom two case nuts need a wrench (8-inch nuts all take a socket); nodular case marked "N"; housing widths by vehicle and year' },
  { id: 'f3', t: 'Ford-Trucks.com: Ford 9-inch rebuild and gear setup (James Oxley)', u: 'https://www.ford-trucks.com/articles/ford-9-inch-rebuild-gear-setup/', what: 'Teardown: 4 axle retaining bolts, 10 third member nuts with brass washers, 4 cap bolts, threaded side adjusters, 5 pinion retainer bolts with shims, pilot bearing and its retaining ring, crush collar. Torques and settings from the article (enthusiast source, not factory).' },
  { id: 'f5', t: '1966 Ford Falcon, Fairlane, Mustang Shop Manual, p. 4-32 (removable carrier adjustments)', u: 'https://archive.org/details/1966-falcon-shop-manual/page/n134', what: 'Removable carrier type: backlash .008-.012 in, max variation .003, ring gear backface runout max .003, thrust washers .030-.032, nominal pinion shim .015 in for 8-3/4 and 9 in gears, shims .010-.029' },
  { id: 'f6', t: '1966 Ford Falcon, Fairlane, Mustang Shop Manual, p. 4-33 (removable carrier torque limits)', u: 'https://archive.org/details/1966-falcon-shop-manual/page/n135', what: 'Torque limits for 8-3/4 and 9 in ring gear carriers, pinion and differential bearing preload, locking differential torque checks' },
  { id: 'f4', t: 'Hagerty: In praise of the Ford nine-inch', u: 'https://www.hagerty.com/media/?p=345834', what: 'Gearset removes after the driveshaft and 10 bolts; gear work done on a bench' },
];

const PLATE = {
  title: 'Rear axle, Ford 9-inch',
  vehicle: 'Ford cars and trucks with the 9-inch rear',
  sub: 'Ford 9-inch rear axle · drop-out third member · pinion pilot bearing · press-on axle bearings',
  plate: 'Plate 4-2', section: 'Rear axle', drawnTo: 'Ring gear 9 in, rest proportional',
  status: 'draft',
  drawingNote: 'Drawing: a generic 9-inch with an open differential. Only the ring gear diameter is to scale. The differential case is drawn closed; its spider gears and any limited-slip parts are not shown.',
  partNote: 'Part names follow the rebuild article and parts catalogs. Part numbers are not listed until sourced from a Ford parts catalog.',
  facts: [
    ['Design', 'Drop-out third member bolted to the front of the housing. No rear cover; the back of the housing is welded shut.', 'sourced', ['f1', 'f2']],
    ['Years', '1957 to 1986 in Ford cars and light trucks.', 'sourced', ['f1']],
    ['Identifying it', 'No rear cover. The bottom two third-member nuts need a wrench; on the smaller Ford 8-inch every nut takes a socket.', 'sourced', ['f2']],
    ['Axle retention', 'Press-on bearing and retaining collar on each axle, held by a retainer plate and 4 bolts at the housing end. No C-clips.', 'sourced', ['f1', 'f3']],
    ['Axle splines', 'Factory 28 or 31 spline.', 'sourced', ['f1']],
    ['Third member fasteners', '10 nuts with brass washers on housing studs.', 'sourced', ['f3', 'f4']],
    ['Side bearing adjustment', 'Threaded adjusters at each side bearing set backlash and preload, locked by tabs.', 'sourced', ['f3']],
    ['Pinion', 'Pinion runs in a bolt-in retainer (5 bolts) with shims for depth, plus a pilot bearing behind the pinion head held by a retaining ring. Preload from a crush collar.', 'sourced', ['f3']],
    ['Case strength', 'Strongest factory case is nodular iron, marked "N". The pilot support area can crack; check it.', 'sourced', ['f2', 'f1']],
    ['Torques (enthusiast source)', 'Axle retainer nuts 50-75 ft-lb. Third member nuts 30-40. Ring gear bolts 65-85. Cap bolts 75-85. Pinion nut 175. Not from a Ford manual; use the 1966 factory values below where they differ.', 'draft', ['f3']],
    ['Settings (enthusiast source)', 'Pinion turning torque 5-8 in-lb new bearings, about 8 used. Backlash .008-.012 in. Not from a Ford manual; the 1966 factory preload is higher (below).', 'draft', ['f3']],
    ['Factory torques (1966 manual, 8-3/4 and 9 in)', 'Differential bearing cap screws 70-85 ft-lb. Adjusting nut lock bolts 12-25. Carrier to housing nuts 30-40. Pinion retainer screws 30-45. Ring gear bolts 65-80. Axle shaft bearing retainer bolts 30-40. Pinion flange U-bolt nuts 15-20. Spring clip nuts 30-45. Pinion nut needs at least 175 ft-lb to reach preload; if a used spacer will not take that, fit a new spacer.', 'sourced', ['f6']],
    ['Factory settings (1966 manual)', 'Pinion bearing preload 22-32 in-lb with new bearings and seal, 8-14 in-lb used bearings with a new seal. Differential bearing preload by case spread: .012 in new bearings, .005-.008 original. Backlash .008-.012 in, no more than .003 variation between teeth. Ring gear backface runout .003 max. Nominal pinion shim .015 in.', 'sourced', ['f5', 'f6']],
    ['Locking differential check (1966 manual)', 'Removable carrier: at least 75 ft-lb to turn one axle with the other wheel on the ground. Bench check 155-195 ft-lb with new clutch plates, 75 minimum with original plates.', 'sourced', ['f6']],
    ['Other years', 'The values above are printed for 1966 cars. Later Ford manuals may differ; check the manual for your year.', 'draft', ['f6']],
  ],
  job: { where: 'Driveway job to pull axles and the third member; bench and press for gears', level: 'Advanced (gear setup is expert)',
    time: 'Not estimated yet',
    tools: ['Floor jack and two jack stands', 'Drain pan (oil drains when the third member breaks loose)', 'Socket set, wrenches (bottom two nuts) and breaker bar', 'Torque wrench (ft-lb) and inch-pound torque wrench for pinion preload', 'Axle puller or slide hammer', 'Hydraulic press and bearing splitter (axle bearings and pinion)', 'Chisel or grinder to split the old axle bearing retaining ring', 'Dial indicator with magnetic base', 'Gear marking compound', 'Bench vise or third member stand'],
    safety: ['The third member is heavy (it carries all the gears). Support it before the last nuts come off.', 'Pressing axle bearings takes tons of force. Use a press with a guard; never heat the axle.', 'Keep the bearing caps on their own side. They are machined with the case.', 'If you have not set up gears before, have a shop do the pinion and backlash.'] },
};

const R = 4.5, XB = -2.4, YP = -1.4, ZH0 = 2.8, ZH1 = 4.1, XJ = 3.5, ZF = 5.2;
const D = [0, 0, 7];
const add3 = (a, b) => a.map((v, i) => v + b[i]);
const T = o => add3(D, o);
const ZR = [0, 0, 7]; // pinion retainer offset once out of the case (relative to the third member)

const PARTS = [
  { id: 'axnuts', name: 'Axle retainer nuts and bolts', qty: 4, cls: 'steel', step: 1, ex: [9, 3.5, 0], what: 'Hold the axle retainer plate to the housing end. Reached through the hole in the axle flange.', check: 'Turn the axle so the flange hole lines up with each nut.' },
  { id: 'axle', name: 'Axle shaft (passenger side shown)', qty: 2, cls: 'steel', step: 1, ex: [14, 0, 0], what: 'Semi-floating axle with the bearing pressed on near the flange.', check: 'Pull it out with the bearing and plate on it. Check the splines and the seal surface.' },
  { id: 'aring', name: 'Axle bearing retaining ring', qty: 2, cls: 'steel', step: 2, path: [[1, [14, 0, 0]]], ex: [12, -5, 0], what: 'Pressed-on collar that locks the bearing on the axle.', check: 'Notch it with a chisel or grinder to split it off. Never reuse; never use heat.' },
  { id: 'abrg', name: 'Axle bearing', qty: 2, cls: 'steel', step: 2, path: [[1, [14, 0, 0]]], ex: [14.5, -5, 0], what: 'Pressed onto the axle; carries the vehicle weight at the wheel.', check: 'Press off and on with a press. Replace with a new retaining ring.' },
  { id: 'aplate', name: 'Axle retainer plate', qty: 2, cls: 'steel', step: 2, path: [[1, [14, 0, 0]]], ex: [17, -5, 0], what: 'Plate behind the bearing that bolts to the housing end.', check: 'Comes off once the bearing is pressed off.' },
  { id: 'aseal', name: 'Axle seal (housing end)', qty: 2, cls: 'rubber', step: 2, ex: [6, -5, 0], what: 'Keeps gear oil in the tube.', check: 'Replace whenever the axle is out.' },
  { id: 'thnuts', name: 'Third member nuts and brass washers', qty: 10, cls: 'steel', step: 3, ex: [0, 0, 12], what: 'Hold the third member to the housing studs.', check: 'The bottom two need a wrench, not a socket.' },
  { id: 'thgask', name: 'Third member gasket', qty: 1, cls: 'rubber', step: 3, ex: [0, 0, 3.5], what: 'Seals the third member flange to the housing.', check: 'Replace every time.' },
  { id: 'thm', name: 'Third member (carrier housing)', qty: 1, cls: 'iron', step: 3, ex: D, what: 'Iron case that holds the pinion, the differential and all the bearings. Comes out of the housing as one unit.', check: 'Look for an "N" (nodular iron). Check the pilot bearing boss for cracks.' },
  { id: 'adjlock', name: 'Adjuster locks', qty: 2, cls: 'steel', step: 4, path: [[3, D]], ex: T([0, 4, -1]), what: 'Tabs that stop the side adjusters turning.', check: 'Remove before backing the adjusters out.' },
  { id: 'caps', name: 'Side bearing caps', qty: 2, cls: 'iron', step: 4, path: [[3, D]], ex: T([0, 0, -6]), what: 'Clamp the side bearings into the third member. Four bolts.', check: 'Mark left and right. Not interchangeable.' },
  { id: 'adj', name: 'Side bearing adjusters', qty: 2, cls: 'steel', step: 4, path: [[3, D]], ex: T([0, 0, 0]), what: 'Threaded rings that push the side bearings in or out to set backlash and preload.', check: 'Count turns as you back them out if you will reuse the setup.' },
  { id: 'case', name: 'Differential case', qty: 1, cls: 'iron', step: 5, path: [[3, D]], ex: T([0, 10, -3]), what: 'Carries the ring gear and the differential gears.', check: 'Lift out with the bearings and ring gear.' },
  { id: 'sbrg', name: 'Side bearings (cone and cup)', qty: 2, cls: 'steel', step: 6, path: [[3, D], [5, T([0, 10, -3])]], ex: T([0, 10, -3]), what: 'Tapered roller bearings that carry the differential case.', check: 'Pull with a puller. Replace as sets.' },
  { id: 'rgbolts', name: 'Ring gear bolts', qty: 10, cls: 'steel', step: 6, path: [[3, D], [5, T([0, 10, -3])]], ex: T([-7, 10, -3]), what: 'Hold the ring gear to the case.', check: 'Fit new bolts with new gears.' },
  { id: 'rgear', name: 'Ring gear', qty: 1, cls: 'steel', step: 6, path: [[3, D], [5, T([0, 10, -3])]], ex: T([-4.5, 10, -3]), what: 'Hypoid ring gear, 9 in diameter.', check: 'Matched to the pinion. Replace as a set.' },
  { id: 'pnut', name: 'Pinion nut and washer', qty: 1, cls: 'steel', step: 7, path: [[3, D]], ex: T([0, 0, 17]), what: 'Clamps the yoke and crushes the collar for preload.', check: 'Use a new nut.' },
  { id: 'yoke', name: 'Pinion yoke', qty: 1, cls: 'steel', step: 7, path: [[3, D]], ex: T([0, 0, 13]), what: 'Driveshaft U-joint bolts to it.', check: 'Check the seal surface for a groove.' },
  { id: 'pretb', name: 'Pinion retainer bolts', qty: 5, cls: 'steel', step: 8, path: [[3, D]], ex: T([0, 3.5, 9]), what: 'Hold the pinion retainer to the third member.', check: 'Five bolts.' },
  { id: 'pret', name: 'Pinion retainer (support)', qty: 1, cls: 'iron', step: 8, path: [[3, D]], ex: T(ZR), what: 'Bolt-in housing that holds both pinion bearing cups and the pinion seal.', check: 'Comes out with the pinion in it. Replace the cups if the cones are replaced.' },
  { id: 'pshim', name: 'Pinion depth shims', qty: 'as req.', cls: 'steel', step: 8, path: [[3, D]], ex: T([0, 0, 3]), what: 'Between the retainer and the case; set how deep the pinion sits in the ring gear.', check: 'Measure with a caliper and keep them.' },
  { id: 'pinion', name: 'Drive pinion', qty: 1, cls: 'steel', step: 9, path: [[3, D], [8, T(ZR)]], ex: T([0, -8, 1]), what: 'Pinion gear with a pilot stub behind the head.', check: 'Press it out of the retainer. Matched to the ring gear.' },
  { id: 'ibrg', name: 'Inner pinion bearing (cone)', qty: 1, cls: 'steel', step: 9, path: [[3, D], [8, T(ZR)]], ex: T([0, -8, 4]), what: 'Large bearing pressed on behind the pinion head.', check: 'Press off with a bearing splitter.' },
  { id: 'crush', name: 'Crush collar', qty: 1, cls: 'steel', step: 9, path: [[3, D], [8, T(ZR)]], ex: T([0, -8, 6.5]), what: 'Collapsible spacer between the pinion bearings.', check: 'Single use. Fit a new one.' },
  { id: 'obrg', name: 'Outer pinion bearing (cone)', qty: 1, cls: 'steel', step: 9, path: [[3, D], [8, T(ZR)]], ex: T([0, -8, 9]), what: 'Front pinion bearing.', check: 'Replace with its cup.' },
  { id: 'pseal', name: 'Pinion seal', qty: 1, cls: 'rubber', step: 9, path: [[3, D], [8, T(ZR)]], ex: T([0, -8, 11.5]), what: 'Pressed into the front of the retainer.', check: 'Pry out. Always replace.' },
  { id: 'pring', name: 'Pilot bearing retaining ring', qty: 1, cls: 'steel', step: 10, path: [[3, D]], ex: T([0, -9.5, -4]), what: 'Snap ring that holds the pilot bearing in its boss.', check: 'Pry out. Usually reusable.' },
  { id: 'pilot', name: 'Pinion pilot bearing', qty: 1, cls: 'steel', step: 10, path: [[3, D]], ex: T([0, -9.5, -2]), what: 'Small roller bearing that supports the tail of the pinion, a 9-inch feature.', check: 'Replace with the gear set. Check the boss around it for cracks.' },
];

const STEPS = [
  { t: 'Assembled', d: 'Vehicle on stands, wheels and brake drums off, driveshaft removed.' },
  { t: 'Pull the axles', d: 'Through the hole in each axle flange, remove the 4 retainer nuts. Pull each axle out with its bearing and retainer plate.' },
  { t: 'Press off axle bearings', d: 'Split the retaining ring with a chisel, press the bearing off and slide the retainer plate off. Replace the housing-end seal.' },
  { t: 'Remove the third member', d: 'Loosen the 10 nuts and let the oil drain, then remove the nuts and washers and pull the third member forward out of the housing.' },
  { t: 'Remove caps and adjusters', d: 'On the bench: remove the adjuster locks, mark and remove the two bearing caps, and back out the side adjusters.' },
  { t: 'Lift out the differential', d: 'Lift the differential case out with its bearings and ring gear.' },
  { t: 'Remove the ring gear and side bearings', d: 'Remove the ring gear bolts, tap the ring gear off and pull the side bearings.' },
  { t: 'Remove the yoke', d: 'Hold the yoke and remove the pinion nut and washer, then pull the yoke.' },
  { t: 'Remove the pinion retainer', d: 'Remove the 5 retainer bolts and pull the retainer and pinion out. Keep and measure the shims.' },
  { t: 'Strip the pinion', d: 'Press the pinion out of the retainer. Remove the seal, outer bearing and crush collar, and press the inner bearing off the pinion.' },
  { t: 'Remove the pilot bearing', d: 'Pry out the retaining ring and remove the pilot bearing from its boss in the case.' },
];

function build(m) {
  const G = {}; const add = (id, ...o) => { const g = G[id] || (G[id] = new THREE.Group()); o.forEach(x => g.add(x)); return g; };
  const at = (o, x, y = 0, z = 0) => { const g = new THREE.Group(); g.add(o); g.position.set(x, y, z); return g; };
  const flip = o => { const g = new THREE.Group(); g.add(o); g.rotation.y = Math.PI; return g; };
  const onP = o => { o.position.y = YP; return o; };

  /* differential */
  add('case', diffCase(XB, XJ, 2.95, m, { body: 1.9, two: true }));
  add('rgear', ringGear(R, XB, m, { teeth: 37 }));
  add('rgbolts', ringBolts(R * .62, XB - .45, 10, m));
  for (const s of [-1, 1]) { const b = taper('x', .82, 1.6, 1.0, 0, m, s); const g = at(b.cone, s * XJ); g.add(b.cup); add('sbrg', g); }
  for (const s of [-1, 1]) add('caps', bearingCap(s * XJ, 1.62, m));
  for (const s of [-1, 1]) { const g = new THREE.Group(); g.add(LX(ring(1.0, 1.62, -.25, .25), m.steel, 40)); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; g.add(mesh(new THREE.BoxGeometry(.5, .22, .22), m.steel, 0, Math.cos(a) * 1.5, Math.sin(a) * 1.5)); } add('adj', at(g, s * (XJ + .8))); }
  for (const s of [-1, 1]) { const g = new THREE.Group(); g.add(mesh(new THREE.BoxGeometry(.5, .15, 1.1), m.steel, 0, 2.35, -.4)); const b = mesh(hexGeo(.4, .3), m.steel, 0, 2.55, -.7); g.add(b); add('adjlock', at(g, s * (XJ + .8))); }

  /* third member casting: flange, side bearing pedestals, pinion nose, pilot boss */
  { const g = new THREE.Group();
    g.add(LZ(ring(3.4, 6.4, ZF, ZF + .5), m.iron, 64));
    for (const s of [-1, 1]) { g.add(mesh(new THREE.BoxGeometry(1.3, 3.0, ZF), m.iron, s * (XJ + .2), 0, ZF / 2 + .15)); g.add(mesh(new THREE.BoxGeometry(1.0, 1.2, 3.4), m.iron, s * 3.6, 2.2, 3.4)); }
    g.add(onP(LZ([[1.85, ZF - .3], [3.1, ZF - .3], [3.1, ZF + .5], [2.6, ZF + .7], [1.85, ZF + .7], [1.85, ZF - .3]], m.iron, 48)));
    g.add(mesh(new THREE.BoxGeometry(1.6, 1.2, 3.6), m.iron, 0, YP - 1.4, 3.5));
    g.add(onP(LZ(ring(.9, 1.3, 1.5, 2.7), m.iron, 32)));
    add('thm', g); }
  add('thgask', LZ(ring(3.4, 6.4, ZF - .08, ZF - .02), m.rubber, 64));
  { const g = new THREE.Group(); for (let i = 0; i < 10; i++) { const a = (i + .5) / 10 * Math.PI * 2; const n = mesh(hexGeo(.6, .35), m.steel); n.rotation.x = Math.PI / 2; n.position.set(Math.cos(a) * 5.9, Math.sin(a) * 5.9, ZF + .75); g.add(n); g.add(mesh(new THREE.CylinderGeometry(.42, .42, .08, 20), m.bronze, Math.cos(a) * 5.9, Math.sin(a) * 5.9, ZF + .54).rotateX(Math.PI / 2)); } add('thnuts', g); }

  /* pinion, pilot bearing, retainer */
  add('pinion', pinion(YP, ZH0, ZH1, 13.2, m, { rh: 1.3, rs: .62, tail: 1.2 }));
  add('pilot', onP(LZ(ring(.5, .88, 1.65, 2.45), m.steel, 32)));
  add('pring', onP(LZ(ring(.78, .95, 1.5, 1.58), m.steel, 32)));
  add('pret', onP(LZ([[1.6, ZF + .7], [2.95, ZF + .7], [2.95, ZF + 1.15], [1.85, ZF + 1.35], [1.7, ZF + 3.9], [1.5, ZF + 4.2], [1.0, ZF + 4.2], [1.0, ZF + 3.8], [1.5, ZF + 3.6], [1.5, ZF + 1.1], [1.6, ZF + .7]], m.iron, 48)));
  add('pretb', boltsZ(5, 2.5, ZF + 1.3, YP, m, .55, .3));
  add('pshim', onP(LZ(ring(1.9, 2.95, ZF + .55, ZF + .68), m.steel, 48)));
  { const ib = taper('z', .78, 1.5, 1.0, ZF + 1.7, m, 1), ob = taper('z', .64, 1.25, .8, ZF + 3.4, m, -1);
    add('ibrg', onP(ib.cone)); add('obrg', onP(ob.cone)); add('pret', onP(ib.cup), onP(ob.cup)); }
  add('crush', onP(LZ([[.66, ZF + 2.2], [.86, ZF + 2.2], [.86, ZF + 2.6], [.98, ZF + 2.75], [.86, ZF + 2.9], [.86, ZF + 3.0], [.66, ZF + 3.0], [.66, ZF + 2.2]], m.steel, 32)));
  add('pseal', sealZ(YP, ZF + 4.0, .95, 1.45, m));
  add('yoke', yoke(YP, ZF + 4.3, m));
  add('pnut', pinionNut(YP, ZF + 8.8, m));

  /* axle (modelled on -x, turned to the passenger side) with press-on bearing, ring and retainer plate */
  add('axle', flip(axleShaft(-1.2, -26.2, m)));
  add('abrg', flip(taper('x', .85, 1.5, .9, -24.1, m, -1).cone), flip(taper('x', .85, 1.5, .9, -24.1, m, -1).cup));
  add('aring', flip(LX(ring(.85, 1.15, -23.3, -22.75), m.steel, 32)));
  { const g = new THREE.Group(); g.add(LX(ring(.9, 2.3, -24.9, -24.7), m.steel, 40)); for (let i = 0; i < 4; i++) { const a = (i + .5) / 4 * Math.PI * 2; g.add(mesh(new THREE.CylinderGeometry(.2, .2, .1, 10), m.steel, -24.8, Math.cos(a) * 1.95, Math.sin(a) * 1.95).rotateZ(Math.PI / 2)); } add('aplate', flip(g)); }
  { const g = new THREE.Group(); for (let i = 0; i < 4; i++) { const a = (i + .5) / 4 * Math.PI * 2; const n = mesh(hexGeo(.55, .35), m.steel); n.rotation.z = Math.PI / 2; n.position.set(-24.35, Math.cos(a) * 1.95, Math.sin(a) * 1.95); g.add(n); } add('axnuts', flip(g)); }
  add('aseal', flip(sealX(-23.6, .95, 1.4, m)));

  /* context: housing banjo with welded rear, tubes, end flanges */
  const ctx = new THREE.Group();
  ctx.add(LZ([[0, -4.3], [3.2, -4.1], [5.6, -3.4], [6.5, -2.4], [6.5, ZF - .1], [3.4, ZF - .1]], m.ghost, 64));
  ctx.add(axleTubes(-9, 24.4, 1.6, m.ghost, 6.4));
  ctx.add(LX(ring(1.3, 2.6, 24.0, 24.4), m.ghost, 32));
  return { G, ctx };
}

export default {
  PLATE, PARTS, STEPS, SOURCES, build,
  view: { center: [2, 1, 2], dir: [-.85, .6, -.8] },
  mainAxis: [[-10, 0, 0], [20, 0, 0]],
  showAt0: ['thm', 'axle', 'yoke', 'pret', 'thnuts'],
  axes: [{ a: [-10, 0, 0], b: [42, 0, 0] }, { a: [0, YP, -4], b: [0, YP, 34] }],
  kid: (id, home, s) => {
    const k = { sbrg: [6, 2.6], adj: [4, 2.2], adjlock: [4, 2.2] }[id];
    return k && s >= k[0] ? [k[1] * Math.sign(home.x), 0, 0] : null;
  },
};
