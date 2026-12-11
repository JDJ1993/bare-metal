/* Turbo Hydra-Matic 350 (TH350) three-speed automatic. Exploded shop-manual plate, unit out of the vehicle on the bench.
   Geometry in inches along +x (converter end toward -x, tailshaft toward +x), +y up, +z toward the viewer (driver side drawn generic).
   Component names and their order in the gear train follow the 1971 Chevrolet transmission overhaul manual description;
   every dimension is proportional, not measured. The case is drawn see-through so the internals show. */
import * as THREE from 'three';
import { V, mesh } from '../core.js';
import { revX, ringX, cylX, at, gear, ringGear, carrier, clutchPack, drum, springRing, band, converter, pan, valveBody, strainer, boltCircle } from './_trans.js';

const SOURCES = [
  { id: 's1', t: 'Wikipedia: Turbo-Hydramatic (THM350 section)', u: 'https://en.wikipedia.org/wiki/Turbo-Hydramatic', what: 'First used in 1969 model cars; built by Buick and Chevrolet; ratios 2.52, 1.52, 1.00, reverse 2.07; no fixed center support' },
  { id: 's2', t: '1971 Chevrolet Transmission Overhaul Manual, automatic section (pp. 26-28)', u: 'https://www.oldcarmanualproject.com/manuals/trans/TTransChev1971/TTransChev197128.html', what: 'Two planetary sets with a common sun gear; forward, direct, intermediate and low & reverse clutches; intermediate and low roller clutches; single-wrap intermediate overrun band over the direct clutch drum, applied by the intermediate servo' },
  { id: 's3', t: 'Transtar/Transend 44008A THM350 deluxe kit', u: 'https://transend.us/products/transmission/master-rebuild-kits/deluxe-kits/44008a', what: 'Frictions: 3 intermediate, 9 forward and direct, 5 low-reverse; intermediate single-wrap band; vehicle application list 1969-79' },
  { id: 's4', t: 'Camaro Research Group: transmissions', u: 'https://camaros.org/trans.shtml', what: 'TH350 officially offered as an option (RPO) on the 1969 Camaro' },
  { id: 's5', t: 'Chevellestuff: Turbo Hydra-Matic 350', u: 'https://www.chevellestuff.net/qd/th350.htm', what: 'Introduced to Chevelles for 1969 behind any small-block V8' },
];

const PLATE = {
  title: 'Turbo Hydra-Matic 350 automatic transmission',
  vehicle: '1969-75 GM cars and light trucks (see fitment)',
  sub: 'GM TH350 · 3-speed automatic · two planetary sets on a common sun gear · bench teardown',
  plate: 'Plate 7-2', section: 'Transmission', drawnTo: 'Proportions only',
  status: 'draft',
  drawingNote: 'Drawing: the case is shown see-through and every dimension is in proportion, not measured. Gear train order and part names follow the 1971 Chevrolet overhaul manual; tooth and plate counts drawn are illustrative. Teardown order follows the usual bench sequence for this layout (draft) until checked against the factory overhaul steps.',
  partNote: 'Part names follow the GM overhaul manual. Part numbers not listed until sourced from a factory parts catalog.',
  facts: [
    ['Type', '3-speed automatic, two planetary gear sets sharing one sun gear', 'sourced', ['s2']],
    ['Ratios', '1st 2.52, 2nd 1.52, 3rd 1.00, reverse 2.07', 'sourced', ['s1']],
    ['Introduced', '1969 model year (Camaro, Chevelle and others)', 'sourced', ['s1', 's4', 's5']],
    ['Clutches', 'Forward, direct, intermediate, low & reverse (multiple disc)', 'sourced', ['s2', 's3']],
    ['One-way clutches', 'Intermediate roller clutch and low roller clutch', 'sourced', ['s2']],
    ['Band', 'Intermediate overrun band, single wrap, around the direct clutch drum', 'sourced', ['s2', 's3']],
    ['Friction count (rebuild kit)', '3 intermediate, 9 forward and direct together, 5 low & reverse. Counts vary by application.', 'sourced', ['s3']],
    ['Torques, clearances, end play, fluid capacity', 'Not transcribed yet. Use the GM overhaul manual for your year.', 'missing', ['s2']],
  ],
  job: { where: 'Shop job: transmission out and on a bench', level: 'Expert', time: 'Not estimated yet',
    tools: ['Transmission jack (removal)', 'Bench or holding fixture', 'Snap ring pliers, internal and external', 'Clutch spring compressor', 'Dial indicator (end play)', 'Inch-pound torque wrench', 'Seal and bushing drivers', 'Clean ATF and assembly lube', 'Lint-free rags, parts trays in order'],
    safety: ['Use a transmission jack and a helper to remove and fit the unit.', 'Clutch return springs are under load: compress them with the proper tool before removing a snap ring.', 'Keep parts in teardown order and keep everything spotless; dirt kills valve bodies.', 'Hot ATF burns: let the vehicle cool before draining.'] },
};

/* ex offsets: front-half parts lift out the front along the main axis; the gear train is laid out on a second row above */
const UP = 12;
const PARTS = [
  { id: 'conv', name: 'Torque converter', qty: 1, cls: 'steel', step: 1, ex: [-30, 0, 0], what: 'Fluid coupling with a stator that multiplies torque at low speed. Bolts to the flexplate and drives the pump.', check: 'Slides off the stator shaft; it is full of fluid and heavy. Shake test for loose stator, check the hub for scoring.' },
  { id: 'mod', name: 'Vacuum modulator and valve', qty: 1, cls: 'steel', step: 2, ex: [0, 0, -5], what: 'Reads engine vacuum and sets shift feel and line pressure.', check: 'ATF in the vacuum line or a torn diaphragm means replace it.' },
  { id: 'ext', name: 'Extension housing', qty: 1, cls: 'iron', step: 3, ex: [9, 0, 0], what: 'Supports the output shaft and carries the rear seal and bushing.', check: 'Replace the rear seal and check the bushing whenever it is off.' },
  { id: 'govc', name: 'Governor cover', qty: 1, cls: 'steel', step: 4, ex: [0, 0, 4], what: 'Cap over the governor bore in the case.', check: 'Pry out evenly; a leaking cover is common.' },
  { id: 'gov', name: 'Governor', qty: 1, cls: 'steel', step: 4, ex: [0, 0, 7.5], what: 'Driven off the output shaft; turns road speed into the pressure that times the shifts.', check: 'Weights must swing freely and the driven gear must not be chewed.' },
  { id: 'pan', name: 'Oil pan', qty: 1, cls: 'steel', step: 5, ex: [0, -12, 0], what: 'Holds the fluid under the valve body.', check: 'Look at the debris: clutch material or metal flakes tell you what failed.' },
  { id: 'filt', name: 'Oil strainer (filter)', qty: 1, cls: 'dark', step: 5, ex: [0, -9, 0], what: 'Screens the fluid going to the pump.', check: 'Always replace.' },
  { id: 'vb', name: 'Valve body', qty: 1, cls: 'iron', step: 6, ex: [0, -6.5, 0], what: 'Hydraulic brain: spool valves route pressure to each clutch and the band.', check: 'Note where every check ball and bolt goes. Valves must slide freely when clean and dry.' },
  { id: 'spacer', name: 'Spacer plate and gaskets', qty: 1, cls: 'steel', step: 6, ex: [0, -4, 0], what: 'Plate with metered holes between the valve body and the case passages.', check: 'New gaskets every time; match them hole for hole to the plate.' },
  { id: 'balls', name: 'Check balls', qty: 'set', cls: 'chrome', step: 6, ex: [0, -2.6, 0], what: 'Steel balls in the case passages that direct fluid one way.', check: 'Map their positions before lifting the plate. Count shown is illustrative.' },
  { id: 'iservo', name: 'Intermediate servo piston', qty: 1, cls: 'steel', step: 7, ex: [0, -3.4, 0], what: 'Hydraulic piston that applies the intermediate overrun band through its apply pin.', check: 'Replace the seal rings; check the apply pin length when fitting a new band.' },
  { id: 'pump', name: 'Oil pump and stator shaft', qty: 1, cls: 'iron', step: 8, ex: [-28, 0, 0], what: 'Driven by the converter hub; makes all the fluid pressure. The stator shaft holds the converter stator.', check: 'Check gear clearances and the bushing; fit a new front seal and O-ring.' },
  { id: 'iclu', name: 'Intermediate clutch plates', qty: 'set', cls: 'lining', step: 9, ex: [-24, 0, 0], what: 'Clutch plates that hold the sun gear (through the intermediate roller clutch) for 2nd gear.', check: 'Kit count is 3 frictions. Burnt or flaking linings mean replace the set.' },
  { id: 'band', name: 'Intermediate overrun band', qty: 1, cls: 'lining', step: 9, ex: [-21, 0, 0], what: 'Single-wrap band around the direct clutch drum; gives engine braking in manual 2nd (L2).', check: 'Cracked, glazed or worn-through lining means replace.' },
  { id: 'dir', name: 'Direct clutch drum', qty: 1, cls: 'steel', step: 10, ex: [-17, 0, 0], what: 'Drives the sun gear through the sun gear drive shell in 3rd and reverse.', check: 'Check the band surface for scoring and the piston seals for hardening.' },
  { id: 'dclu', name: 'Direct clutch plates', qty: 'set', cls: 'lining', step: 10, ex: [-13.5, 0, 0], what: 'Friction and steel plates applied in 3rd and reverse.', check: 'Measure the pack and replace burnt plates.' },
  { id: 'fwd', name: 'Forward clutch drum and input shaft', qty: 1, cls: 'steel', step: 10, ex: [-22, UP, 0], what: 'Splined to the converter turbine through the input shaft; locks the input ring gear in every forward gear.', check: 'Check the shaft splines and sealing ring lands.' },
  { id: 'fclu', name: 'Forward clutch plates', qty: 'set', cls: 'lining', step: 10, ex: [-19, UP, 0], what: 'Applied in all forward gears.', check: 'Kit lists 9 frictions for forward and direct together.' },
  { id: 'ocar', name: 'Output carrier and input ring gear', qty: 1, cls: 'steel', step: 11, ex: [-18, UP, 0], what: 'Front planetary set. The carrier is splined to the output shaft.', check: 'Pinions must spin smoothly with no rock; check the thrust washers.' },
  { id: 'sun', name: 'Sun gear', qty: 1, cls: 'steel', step: 11, ex: [-17, UP, 0], what: 'One long sun gear shared by both planetary sets.', check: 'Chipped teeth or worn bushings mean replace.' },
  { id: 'shell', name: 'Sun gear drive shell', qty: 1, cls: 'steel', step: 11, ex: [-8, UP, 0], what: 'Connects the sun gear to the direct clutch drum.', check: 'Check its tangs and the snap ring grooves.' },
  { id: 'rcar', name: 'Reaction carrier and output ring gear', qty: 1, cls: 'steel', step: 12, ex: [-6, UP, 0], what: 'Rear planetary set. The low & reverse clutch holds this carrier.', check: 'Same pinion checks as the front carrier.' },
  { id: 'lclu', name: 'Low & reverse clutch plates', qty: 'set', cls: 'lining', step: 12, ex: [-4, UP, 0], what: 'Hold the reaction carrier for manual low and reverse.', check: 'Kit count is 5 frictions.' },
  { id: 'lroll', name: 'Low roller clutch', qty: 1, cls: 'chrome', step: 12, ex: [-2, UP, 0], what: 'One-way clutch that keeps the reaction carrier from turning backward in Drive 1st.', check: 'Must lock one way and freewheel the other. Check rollers and springs.' },
  { id: 'oshaft', name: 'Output shaft', qty: 1, cls: 'steel', step: 12, ex: [3, UP, 0], what: 'Carries the output carrier and ring gear to the driveshaft yoke.', check: 'Check splines, bushing journals and the governor drive gear.' },
  { id: 'case', name: 'Transmission case', qty: 1, cls: 'ghost', step: 0, ex: [0, 0, 0], what: 'One-piece case with the bellhousing cast in. Stays on the bench.', check: 'Look for cracks, stripped bolt holes and a worn governor bore.' },
];

const STEPS = [
  { t: 'Assembled', d: 'Transmission out of the vehicle, drained, on a bench or holding fixture. The case is drawn see-through.' },
  { t: 'Remove the torque converter', d: 'Slide the converter straight off the stator shaft. It is heavy and full of fluid: keep it level.' },
  { t: 'Remove the vacuum modulator', d: 'Remove the retainer, pull the modulator, then the modulator valve from the case.' },
  { t: 'Remove the extension housing', d: 'Unbolt the extension housing and slide it off the output shaft.' },
  { t: 'Remove the governor', d: 'Pry off the governor cover and pull the governor out of its bore.' },
  { t: 'Remove the pan and strainer', d: 'Turn the unit pan-up if on a fixture. Remove the pan, gasket and strainer; inspect the debris.' },
  { t: 'Remove the valve body', d: 'Unbolt the valve body, lift it with the spacer plate and gaskets. Note the check ball positions before removing them.' },
  { t: 'Remove the intermediate servo', d: 'Remove the servo piston and its apply pin from the case bore.' },
  { t: 'Remove the oil pump', d: 'Remove the pump bolts and pull the pump and stator shaft out of the front of the case.' },
  { t: 'Remove the intermediate clutch and band', d: 'Lift out the intermediate clutch plates, then the intermediate overrun band.' },
  { t: 'Remove the direct and forward clutches', d: 'Lift the direct and forward clutch assemblies out together by the input shaft, then separate them.' },
  { t: 'Remove the front gear set', d: 'Remove the output carrier with the input ring gear, the sun gear and the sun gear drive shell.' },
  { t: 'Remove the rear gear set', d: 'Remove the reaction carrier, the low & reverse clutch plates, the low roller clutch and the output shaft with its ring gear.' },
];

function build(m) {
  const G = {}; const add = (id, ...o) => { const g = G[id] || (G[id] = new THREE.Group()); o.forEach(x => g.add(x)); return g; };
  /* case: bellhousing cast in, main case, rear wall; flat rail for the pan */
  add('case', revX([[7.6, -10.5], [7.6, -10.2], [5.1, -5.4], [5.1, 9.0], [2.7, 9.3], [2.7, 9.5], [2.2, 9.5]], m.ghost, 64),
    mesh(new THREE.BoxGeometry(12.6, .5, 9.2), m.ghost, 2.5, -4.85, 0));
  add('conv', converter(-13, 6, m));
  add('pump', ringX(1.0, 5.0, -5.3, -3.7, m.iron), ringX(.55, .85, -9.7, -5.3, m.steel, 32), boltCircle(-5.45, 4.2, 6, m.steel), ringX(.95, 2.4, -3.7, -3.2, m.iron));
  { const p = clutchPack(-3.1, 3, 3.1, 4.4, m); add('iclu', p.fr, p.st); }
  add('band', band(-1.0, 1.8, 3.95, m));
  add('dir', drum(-2.5, 3.0, 3.6, 3.85, 1.0, m.steel, 1), springRing(-2.0, 1.6, 8, m.spring));
  { const p = clutchPack(-0.8, 4, 1.8, 3.5, m); add('dclu', p.fr, p.st); }
  add('fwd', drum(0.8, 2.6, 3.45, 3.7, .8, m.steel, 1), cylX(.42, -9.9, .2, m.steel, 24), springRing(1.2, 1.4, 6, m.spring));
  { const p = clutchPack(1.7, 5, 1.5, 3.3, m, { t: .08, gap: .02 }); add('fclu', p.fr, p.st); }
  add('ocar', ringGear(3.0, 2.55, 60, 4.0, .9, m.steel), carrier(4.0, .9, 1.65, .55, 4, m.iron, m.steel));
  add('sun', gear(1.05, 24, 5.3, 2.6, m.steel, { bore: .62 }));
  add('shell', revX([[1.1, 5.8], [4.15, 5.8], [4.15, .45], [4.0, .45], [4.0, 5.6], [1.1, 5.6]], m.steel, 56));
  add('rcar', ringGear(2.95, 2.55, 60, 6.9, .9, m.steel), carrier(6.9, .9, 1.65, .55, 4, m.iron, m.steel, { hub: .7 }));
  { const p = clutchPack(7.75, 5, 3.3, 4.4, m, { t: .08, gap: .02 }); add('lclu', p.fr, p.st); }
  { const g = new THREE.Group(); g.add(ringX(2.2, 2.35, 7.9, 8.5, m.chrome), ringX(2.75, 2.9, 7.9, 8.5, m.chrome));
    for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; g.add(at(cylX(.17, 7.95, 8.45, m.chrome, 10), 0, Math.cos(a) * 2.55, Math.sin(a) * 2.55)); }
    add('lroll', g); }
  add('oshaft', revX([[0, 3.5], [.62, 3.5], [.62, 8.2], [.75, 8.2], [.75, 9.0], [.62, 9.0], [.62, 16.6], [0, 16.6]], m.steel, 32), gear(.95, 14, 8.7, .45, m.steel));
  add('ext', revX([[2.25, 9.5], [3.1, 9.5], [3.1, 9.9], [2.4, 10.4], [1.7, 15.2], [1.7, 16.2], [1.1, 16.2], [1.1, 15.2], [1.9, 10.4], [2.25, 9.9]], m.iron, 48));
  /* governor: in a bore on the viewer side of the case near the rear, axis along z */
  { const g = mesh(new THREE.CylinderGeometry(.75, .75, 2.2, 24), m.steel, 8.2, -1.8, 3.9); g.rotation.x = Math.PI / 2; const w = mesh(new THREE.BoxGeometry(.5, 1.0, .35), m.steel, 8.2, -1.8, 4.4);
    add('gov', g, w); const c = mesh(new THREE.CylinderGeometry(1.0, 1.0, .35, 28), m.steel, 8.2, -1.8, 5.25); c.rotation.x = Math.PI / 2; add('govc', c); }
  /* vacuum modulator: far side, rear of case */
  { const can = mesh(new THREE.CylinderGeometry(1.1, 1.1, 1.6, 28), m.steel, 7.0, -3.0, -6.0); can.rotation.x = Math.PI / 2;
    const st = mesh(new THREE.CylinderGeometry(.35, .35, 1.4, 16), m.steel, 7.0, -3.0, -4.6); st.rotation.x = Math.PI / 2;
    const nip = mesh(new THREE.CylinderGeometry(.12, .12, .8, 10), m.steel, 7.0, -3.0, -7.1); nip.rotation.x = Math.PI / 2; add('mod', can, st, nip); }
  add('pan', pan(-3.6, 8.6, -4.2, 4.2, -5.1, 2.4, m.steel));
  add('filt', strainer(-2.0, 6.0, -3.0, 3.0, -7.0, m.dark));
  add('vb', valveBody(-2.6, 6.6, -3.2, 3.2, -5.15, m));
  add('spacer', mesh(new THREE.BoxGeometry(9.4, .06, 6.6), m.steel, 2.0, -5.12, 0));
  for (const [x, z] of [[-1.5, -1.8], [0.6, 1.2], [2.4, -.6], [4.0, 2.1], [5.6, -2.2]]) add('balls', mesh(new THREE.SphereGeometry(.16, 12, 10), m.chrome, x, -5.0, z));
  { const p = mesh(new THREE.CylinderGeometry(.75, .75, .5, 24), m.steel, -1.0, -4.75, 0), pin = mesh(new THREE.CylinderGeometry(.13, .13, .6, 10), m.steel, -1.0, -4.2, 0); add('iservo', p, pin); }
  return { G, ctx: new THREE.Group() };
}

export default {
  PLATE, PARTS, STEPS, SOURCES, build,
  view: { center: [-8, 3, 0], dir: [.3, .45, 1] },
  mainAxis: [[-46, 0, 0], [20, 0, 0]],
  showAt0: ['case', 'conv', 'ext', 'pan', 'mod', 'govc'],
  axes: [{ a: [-48, 0, 0], b: [27, 0, 0] }, { a: [-34, UP, 0], b: [22, UP, 0], from: 10 }],
};
