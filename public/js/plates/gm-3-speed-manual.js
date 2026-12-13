/* GM (Chevrolet) 3-speed synchromesh manual, 1948-54 type: column shift, side cover, torque-tube universal joint.
   Exploded shop-manual plate, unit out of the truck on the bench.
   Geometry in inches along +x (clutch end toward -x, torque tube toward +x), +y up, +z toward the viewer (side cover side).
   Part names follow the 1948-51 Chevrolet truck shop manual, Section 7 index; gear sizes, tooth counts and every dimension
   are proportional, not measured. The case is drawn see-through so the gear train shows. */
import * as THREE from 'three';
import { V, mesh, hexGeo, coil } from '../core.js';
import { revX, ringX, cylX, at, gear, boltCircle } from './_trans.js';

const SOURCES = [
  { id: 's1', t: 'Wikipedia: Chevrolet Advance Design', u: 'https://en.wikipedia.org/wiki/Chevrolet_Advance_Design', what: '3- and 4-speed manuals; for 1948 the manual shifter moved from the floor to the steering column' },
  { id: 's2', t: 'Greg Wapling: Advance Design spotter\'s guide', u: 'https://hotrod.gregwapling.com/chev-trucks-47-55/advance-design-spotters-guide.html', what: 'Late 1947 three-speed used a floor shift; 1948 redesigned synchromesh three-speed uses column shift with linkage on the case side' },
  { id: 's3', t: 'Stovebolt forum: 1951 3100 three-speed identification', u: 'https://www.stovebolt.com/ubbthreads/ubbthreads.php/topics/1158386/kades51', what: '1951 3100 owner: 4-bolt side cover with side shifter, torque tube; shifter cover casting 591615 used 1948-54; 2-lug synchronizer 1948-52, 4-lug 1953-54 (forum, not factory)' },
  { id: 's4', t: 'Curbside Classic: the last three-speeds without a synchronized first gear', u: 'https://curbsideclassic.com/automotive-histories/transmission-history-the-last-three-speed-manuals-with-non-synchronized-first-gear-grinding-gears-until-1976', what: 'Chevrolet "Synchro-Mesh" three-speeds had no first-gear synchronizer; GM light trucks got a synchronized first around 1968' },
  { id: 's5', t: '1948-51 Chevrolet Truck Shop Manual, Section 7 index', u: 'https://chevy.oldcarmanualproject.com/1948_51truckshop/51ctsm0701.htm', what: 'Steering column gearshift, side cover, rear bearing support and speedometer drive gear, clutch gear bearing, clutch sleeve, synchronizer rings and energizing springs, reverse idler bushings, countergear needle bearings, universal joint ball adjustment (pp. 7-1 to 7-13). Text not transcribed yet.' },
  { id: 's6', t: 'Stovebolt forum: 1950 3100 three-speed rebuild kit', u: 'https://www.stovebolt.com/ubbthreads/ubbthreads.php/topics/1581863/1950-chevy-3100-3-speed-rebuild-kit', what: 'Original synchronizer long out of production; 1949-54 synchro rings still sold; rebuilders may need a core' },
  { id: 's7', t: '1948-51 Chevrolet Truck Shop Manual, p. 7-13 (transmission specifications and torques)', u: 'https://chevy.oldcarmanualproject.com/1948_51truckshop/51ctsm0713.htm', what: 'Factory 3-speed ratios, bearings, lubricant, mainshaft runout and torques' },
];

const PLATE = {
  title: 'Three-speed synchromesh transmission (column shift)',
  vehicle: '1950-54 Chevrolet 3100 pickup',
  sub: 'Chevrolet 3-speed synchromesh · 1948-54 type · side cover, column shift · torque-tube universal joint',
  plate: 'Plate 7-1', section: 'Transmission', drawnTo: 'Proportions only',
  status: 'draft',
  drawingNote: 'Drawing: the case is shown see-through; gear sizes, tooth counts and every dimension are in proportion, not measured. Part names follow the factory manual index. The teardown order follows that index and the usual bench sequence (draft) until the factory text is transcribed.',
  partNote: 'Part names follow the 1948-51 truck shop manual. Part numbers not listed until sourced from a factory parts catalog.',
  facts: [
    ['Type', '3 forward speeds and reverse; synchromesh on 2nd and 3rd, first gear not synchronized', 'sourced', ['s4', 's2']],
    ['Shift', 'Steering column shift with the linkage on the side cover (1948 on; the late-1947 trucks used a floor shift)', 'sourced', ['s1', 's2']],
    ['Side cover', '4-bolt side cover; casting 591615 used 1948-54 per owners', 'draft', ['s3']],
    ['Synchronizer', '2-lug type 1948-52, 4-lug 1953-54 with matching clutch and 2nd gears (per owners)', 'draft', ['s3']],
    ['Rear of the case', 'Universal joint inside the torque tube ball; the factory manual covers ball adjustment', 'sourced', ['s3', 's5']],
    ['Bearings', 'Ball bearing on the clutch gear and at the rear; needle bearings in the countergear; bushings in the reverse idler', 'sourced', ['s5']],
    ['Parts today', 'Original synchronizer no longer made; 1949-54 synchro rings are available', 'draft', ['s6']],
    ['Gear ratios (1948-51)', 'First 2.94:1, second 1.68:1, third 1:1, reverse 2.94:1', 'sourced', ['s7']],
    ['Lubricant (1948-51)', '1-1/2 pints SAE 90. Universal joint bearings are lubricated through the square-head plug in the rear of the case.', 'sourced', ['s7']],
    ['Torques (1948-51)', 'Clutch gear bearing retainer bolts 10-12 ft-lb; transmission cover bolts 10-12 ft-lb; universal joint retainer bolt 15-20 ft-lb; torque tube ball collar capscrews 8-12 ft-lb', 'sourced', ['s7']],
    ['Bearings (factory numbers)', 'Clutch gear ND 954388; mainshaft rear ND 954168; mainshaft pilot 14 rollers; countershaft rollers Chevrolet 591211 (1/8 × 3/4 in); reverse idler and transmission rear bushings bronze', 'sourced', ['s7']],
    ['Mainshaft runout', 'Not over .004 in', 'sourced', ['s7']],
  ],
  job: { where: 'Under the truck to remove (transmission jack helps); bench to overhaul', level: 'Advanced', time: 'Not estimated yet',
    tools: ['Floor jack and four jack stands', 'Transmission jack or jack cradle', 'Socket set and wrenches', 'Brass drift and hammer', 'Snap ring pliers', 'Dummy countershaft (arbor) to keep the needle bearings in place', 'Gear lubricant for refill', 'Gasket scraper'],
    safety: ['Support the truck on jack stands, never on the jack alone.', 'Read the factory removal steps (Section 7, p. 7-4) first: the transmission bolts to the torque tube at the back.', 'The transmission is heavy and awkward: use a transmission jack or a helper.', 'Needle bearings are loose: work over a tray and count them.'] },
};

const UP = 6.5, CY = -3.3; // raised row for the mainshaft parts; countergear centerline
const MS = [6, UP, 0];      // where the mainshaft assembly goes in step 5
const PARTS = [
  { id: 'ujoint', name: 'Universal joint (in the torque tube ball)', qty: 1, cls: 'steel', step: 1, ex: [14, 0, 0], what: 'Joint between the mainshaft and the driveshaft inside the torque tube.', check: 'Worn needle caps or play in the cross means rebuild or replace.' },
  { id: 'cover', name: 'Side cover with shifter shafts and forks', qty: 1, cls: 'iron', step: 2, ex: [0, 0, 8], what: 'Carries the two shift forks and the outside levers the column linkage connects to.', check: 'Forks worn thin at the pads or loose shafts cause jumping out of gear.' },
  { id: 'rbs', name: 'Rear bearing support', qty: 1, cls: 'iron', step: 3, ex: [10, 0, 0], what: 'Rear housing that holds the mainshaft rear bearing.', check: 'Check the bearing bore and the gasket face.' },
  { id: 'speedo', name: 'Speedometer drive gear', qty: 1, cls: 'dark', step: 3, ex: [7.5, 0, 0], what: 'On the mainshaft; drives the speedometer cable gear.', check: 'Chipped teeth make the speedometer jumpy.' },
  { id: 'ret', name: 'Clutch gear bearing retainer', qty: 1, cls: 'iron', step: 4, ex: [-20, 0, 0], what: 'Front cover over the clutch gear bearing; the throwout bearing slides on its sleeve.', check: 'Check the sleeve for wear and fit a new gasket.' },
  { id: 'cgear', name: 'Clutch gear (main drive gear) and bearing', qty: 1, cls: 'steel', step: 4, ex: [-14, 0, 0], what: 'Input shaft from the clutch disc. In 3rd it locks straight to the mainshaft.', check: 'Rough bearing, chipped teeth or worn clutch teeth (where the synchronizer engages) mean replace.' },
  { id: 'mshaft', name: 'Mainshaft', qty: 1, cls: 'steel', step: 5, ex: MS, what: 'Output shaft that carries 2nd gear, the synchronizer and the 1st & reverse sliding gear.', check: 'Check the splines and the pilot end that runs in the clutch gear.' },
  { id: 'ringF', name: 'Synchronizer ring, front', qty: 1, cls: 'bronze', step: 6, path: [[5, MS]], ex: [-9, UP, 0], what: 'Bronze cone that matches mainshaft speed to the clutch gear before 3rd engages.', check: 'Worn rings let 3rd grind. 1949-54 rings are still sold.' },
  { id: 'sleeve', name: 'Synchronizer clutch sleeve and energizing springs', qty: 1, cls: 'steel', step: 6, path: [[5, MS]], ex: [-7, UP, 0], what: 'The 2nd-3rd shifter: the fork slides it forward for 3rd, back for 2nd.', check: 'Check the teeth ends and the energizing springs.' },
  { id: 'ringR', name: 'Synchronizer ring, rear', qty: 1, cls: 'bronze', step: 6, path: [[5, MS]], ex: [-5.5, UP, 0], what: 'Bronze cone for 2nd gear.', check: 'Replace with the front ring.' },
  { id: 'g2', name: 'Second speed gear', qty: 1, cls: 'steel', step: 6, path: [[5, MS]], ex: [-3.5, UP, 0], what: 'Turns free on the mainshaft until the sleeve locks it for 2nd.', check: 'Check the teeth, the cone and the bore.' },
  { id: 'slide', name: '1st and reverse sliding gear', qty: 1, cls: 'steel', step: 6, path: [[5, MS]], ex: [14, UP, 0], what: 'Straight-cut gear the fork slides forward for reverse or back for 1st. Not synchronized.', check: 'Rounded tooth ends come from shifting into 1st or reverse while moving.' },
  { id: 'rbrg', name: 'Rear bearing', qty: 1, cls: 'steel', step: 6, path: [[3, [0, 0, 0]], [5, MS]], ex: [12, UP, 0], what: 'Ball bearing that carries the rear of the mainshaft.', check: 'Spin it clean and dry: roughness means replace.' },
  { id: 'cshaft', name: 'Countershaft', qty: 1, cls: 'steel', step: 7, ex: [-13, -7, 0], what: 'Fixed shaft the countergear turns on.', check: 'Drive it out with a dummy shaft following so the needle bearings stay put.' },
  { id: 'cgr', name: 'Countergear with needle bearings and thrust washers', qty: 1, cls: 'steel', step: 7, ex: [0, -7, 0], what: 'Cluster gear driven by the clutch gear; drives 2nd, 1st and reverse.', check: 'Count the needle bearings. Check the teeth and the thrust washers.' },
  { id: 'idler', name: 'Reverse idler gear with bushings', qty: 1, cls: 'steel', step: 8, ex: [6, -6, 2.4], what: 'Reverses rotation between the countergear and the sliding gear.', check: 'Worn bushings let it whine in reverse; bushings can be replaced.' },
  { id: 'ishaft', name: 'Reverse idler shaft', qty: 1, cls: 'steel', step: 8, ex: [12, -6, 2.4], what: 'Short fixed shaft for the idler gear.', check: 'Check for wear where the bushings run.' },
  { id: 'case', name: 'Transmission case', qty: 1, cls: 'ghost', step: 0, ex: [0, 0, 0], what: 'Cast-iron case. Stays on the bench.', check: 'Look for cracks at the mounting ears and worn bores.' },
];

const STEPS = [
  { t: 'Assembled', d: 'Transmission out of the truck, drained, on a bench. The case is drawn see-through. Column shift linkage disconnected at the side cover.' },
  { t: 'Remove the universal joint', d: 'Take the universal joint off the rear of the mainshaft.' },
  { t: 'Remove the side cover', d: 'Shift into neutral, remove the side cover bolts and lift the cover off with the forks.' },
  { t: 'Remove the rear bearing support', d: 'Unbolt the rear bearing support; slide the speedometer drive gear off the mainshaft.' },
  { t: 'Remove the clutch gear', d: 'Remove the bearing retainer, then pull the clutch gear and its bearing out of the front of the case.' },
  { t: 'Remove the mainshaft', d: 'Lift the mainshaft assembly out of the case.' },
  { t: 'Strip the mainshaft', d: 'Slide off the synchronizer rings and clutch sleeve, 2nd speed gear, the 1st & reverse sliding gear and the rear bearing.' },
  { t: 'Remove the countergear', d: 'Drive the countershaft out the front with a dummy shaft following, then lower the countergear with its needle bearings and thrust washers.' },
  { t: 'Remove the reverse idler', d: 'Drive out the idler shaft and lift out the reverse idler gear.' },
];

function build(m) {
  const G = {}; const add = (id, ...o) => { const g = G[id] || (G[id] = new THREE.Group()); o.forEach(x => g.add(x)); return g; };
  /* case: boxy casting with a front flange and a cover opening on the viewer side (ghost) */
  { const box = mesh(new THREE.BoxGeometry(10.4, 7.2, 6.4), m.ghost, 0, -.9, 0), fl = mesh(new THREE.BoxGeometry(.5, 8.4, 8.0), m.ghost, -5.45, -.9, 0);
    const ears = [-1, 1].map(s => mesh(new THREE.BoxGeometry(.5, 1.4, 1.4), m.ghost, -5.45, 3.0 * s - .9, 4.2 * s));
    add('case', box, fl, ...ears); }
  add('ret', ringX(1.05, 3.0, -6.2, -5.7, m.iron), ringX(1.05, 1.35, -9.0, -6.2, m.iron), boltCircle(-6.25, 2.4, 4, m.steel, .45));
  /* clutch gear: splined input shaft, bearing, helical drive gear, clutch teeth facing the synchronizer */
  add('cgear', revX([[0, -10.5], [.45, -10.5], [.45, -9.6], [.62, -9.6], [.62, -6.0], [.75, -6.0], [.75, -4.6], [0, -4.6]], m.steel, 32),
    ringX(.75, 1.9, -6.0, -5.3, m.steel), gear(1.7, 22, -4.2, .9, m.steel, { helix: .35 }), gear(1.35, 30, -3.6, .3, m.steel, { depth: .06 }));
  add('mshaft', revX([[0, -3.6], [.4, -3.6], [.4, -3.2], [.68, -3.2], [.68, 7.6], [.5, 7.6], [.5, 9.0], [0, 9.0]], m.steel, 32));
  add('ringF', ringX(1.0, 1.4, -3.35, -3.05, m.bronze, 40));
  add('sleeve', ringX(.7, 1.3, -2.95, -2.25, m.steel, 40), ringX(1.35, 1.85, -3.05, -2.15, m.steel, 48), ringX(1.85, 1.95, -2.75, -2.45, m.steel, 48));
  add('ringR', ringX(1.0, 1.4, -2.15, -1.85, m.bronze, 40));
  add('g2', gear(1.9, 26, -1.05, 1.0, m.steel, { helix: -.35, bore: .7 }), gear(1.3, 30, -1.7, .3, m.steel, { depth: .06, bore: .7 }));
  add('slide', gear(2.1, 28, 1.8, 1.0, m.steel, { bore: .7 }), ringX(1.2, 1.6, 2.35, 2.75, m.steel));
  add('rbrg', ringX(.68, 1.7, 5.1, 5.8, m.steel, 40));
  add('rbs', revX([[1.75, 5.0], [2.7, 5.0], [2.7, 5.3], [1.95, 5.5], [1.6, 7.4], [1.0, 7.4], [1.0, 7.1], [1.75, 6.9]], m.iron, 48));
  add('speedo', gear(1.0, 18, 6.4, .45, m.dark, { bore: .68 }));
  /* universal joint: yoke on the shaft end plus a cross with four caps */
  { const g = new THREE.Group(); g.add(ringX(.5, 1.0, 7.8, 8.4, m.steel));
    for (const s of [-1, 1]) g.add(mesh(new THREE.BoxGeometry(1.0, .5, .5), m.steel, 8.8, 1.0 * s, 0));
    const cr = mesh(new THREE.CylinderGeometry(.22, .22, 2.6, 12), m.steel, 9.3, 0, 0), cz = mesh(new THREE.CylinderGeometry(.22, .22, 2.6, 12), m.steel, 9.3, 0, 0); cz.rotation.x = Math.PI / 2; g.add(cr, cz);
    for (const [y, z] of [[1.3, 0], [-1.3, 0], [0, 1.3], [0, -1.3]]) { const c = mesh(new THREE.CylinderGeometry(.35, .35, .4, 16), m.steel, 9.3, y, z); if (z) c.rotation.x = Math.PI / 2; g.add(c); }
    add('ujoint', g); }
  /* countergear: four gears on one cluster, needle bearings in each end, on the countershaft */
  add('cgr', at(ringX(.5, 1.0, -4.9, 4.4, m.steel), 0, CY), at(gear(1.6, 26, -4.2, .9, m.steel, { helix: -.35, bore: .5 }), 0, CY), at(gear(1.4, 22, -1.05, 1.0, m.steel, { helix: .35, bore: .5 }), 0, CY),
    at(gear(1.2, 18, 1.8, 1.0, m.steel, { bore: .5 }), 0, CY), at(gear(1.0, 15, 3.7, .8, m.steel, { bore: .5 }), 0, CY),
    at(ringX(.43, .5, -4.8, -4.0, m.chrome, 24), 0, CY), at(ringX(.43, .5, 3.5, 4.3, m.chrome, 24), 0, CY), at(ringX(.43, 1.0, -5.05, -4.95, m.steel, 32), 0, CY), at(ringX(.43, 1.0, 4.45, 4.55, m.steel, 32), 0, CY));
  add('cshaft', at(cylX(.42, -5.3, 5.2, m.steel, 20), 0, CY));
  /* reverse idler: between the countergear reverse gear and the sliding gear, off to the far side */
  { const iy = -1.9, iz = -2.4; add('idler', at(gear(.95, 14, 3.0, .9, m.steel, { bore: .38 }), 0, iy, iz), at(ringX(.3, .38, 2.6, 3.4, m.bronze, 20), 0, iy, iz)); add('ishaft', at(cylX(.3, 1.9, 5.2, m.steel, 16), 0, iy, iz)); }
  /* side cover on the viewer side: plate, two shaft bosses and outside levers, forks reaching in to the sleeve and the sliding gear */
  { const z = 3.2, g = [];
    g.push(mesh(new THREE.BoxGeometry(7.2, 5.0, .35), m.iron, -.4, -.6, z + .18));
    for (const [x, len] of [[-2.6, 1.6], [1.8, 1.6]]) { const b = mesh(new THREE.CylinderGeometry(.45, .45, .7, 20), m.iron, x, -.3, z + .7); b.rotation.x = Math.PI / 2; g.push(b);
      g.push(mesh(new THREE.BoxGeometry(.35, len + 1.4, .2), m.steel, x, -.3 - len / 2, z + 1.15)); }
    for (const [x, r] of [[-2.6, 2.0], [1.8, 1.65]]) { const t = new THREE.TorusGeometry(r, .14, 8, 28, Math.PI); t.rotateZ(-Math.PI / 2); t.rotateY(-Math.PI / 2); g.push(mesh(t, m.steel, x, 0, 0)); g.push(mesh(new THREE.BoxGeometry(.3, .6, z - r + .1), m.steel, x, -.3, r + (z - r) / 2)); }
    for (let i = 0; i < 4; i++) { const h = mesh(hexGeo(.45, .25), m.steel, -.4 + (i % 2 ? 3.2 : -3.2), -.6 + (i < 2 ? 2.1 : -2.1), z + .45); h.rotation.x = Math.PI / 2; g.push(h); }
    add('cover', ...g); }
  return { G, ctx: new THREE.Group() };
}

export default {
  PLATE, PARTS, STEPS, SOURCES, build,
  view: { center: [-2, 0, 0], dir: [.3, .45, 1] },
  mainAxis: [[-30, 0, 0], [24, 0, 0]],
  showAt0: ['case', 'cover', 'ret', 'cgear', 'rbs', 'ujoint'],
  axes: [{ a: [-31, 0, 0], b: [25, 0, 0] }, { a: [-14, UP, 0], b: [22, UP, 0], from: 5 }, { a: [-20, CY - 7, 0], b: [8, CY - 7, 0], from: 7 }],
};
