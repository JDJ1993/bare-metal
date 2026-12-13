/* Ford C4 three-speed automatic. Exploded shop-manual plate, unit out of the vehicle on the bench.
   Geometry in inches along +x (converter end toward -x, tailshaft toward +x), +y up, +z toward the viewer.
   Sourced: three-piece aluminum case (converter housing, main case, extension), Simpson gear set, ratios, band names and
   adjustment, rebuild-kit clutch counts. Element layout follows the usual C4 arrangement and the teardown order is the
   common bench sequence; both are marked draft. Every dimension is proportional, not measured. */
import * as THREE from 'three';
import { V, mesh, coil } from '../core.js';
import { revX, ringX, cylX, at, gear, ringGear, carrier, clutchPack, drum, springRing, band, converter, pan, valveBody, strainer, boltCircle } from './_trans.js';

const SOURCES = [
  { id: 's1', t: 'Wikipedia: Ford C4 transmission', u: 'https://en.wikipedia.org/wiki/Ford_C4_transmission', what: 'Introduced on 1964 models; Simpson planetary gear set; aluminum three-piece case (bell housing, main case, tailhousing); ratios 2.46, 1.46, 1.00; vehicle list' },
  { id: 's2', t: 'Transtar/Transend 26006 C4 master kit, 1964-69', u: 'https://transend.us/products/transmission/rebuilding-kits/master-kits/26006', what: '4 direct frictions (.078 in) and 5 forward frictions (.061 in); 1964-69 Ford and Mercury application list' },
  { id: 's3', t: 'MustangForums: adjusting bands on a C4', u: 'https://mustangforums.com/forum/classic-mustangs-tech/109036-adjusting-bands-on-c4-print.html', what: 'Intermediate band adjuster on the driver side, low-reverse on the passenger side; 10 ft-lb then back off 1-3/4 turns (1965-81) or 1-1/2 (1964) intermediate, 3 turns low-reverse (forum, not factory)' },
  { id: 's4', t: 'StangNet: 1966 C4 not moving, reverse OK', u: 'https://stangnet.com/mustang-forums/threads/1966-c4-tranny-not-moving-reverse-ok.695613/?amp=1', what: 'Owner teardown: forward clutch pack burnt; intermediate band, low/reverse band, intermediate servo cover, vacuum modulator' },
  { id: 's5', t: '1973 Ford Truck Shop Manual, Part 50-17 Automatic Transmissions, pp. 50-17-04 and 50-17-06', u: 'https://archive.org/details/1973-ford-truck-shop-manual-ford-motor-company/page/n1933/mode/1up', what: 'Factory: C-4 band adjustment (Figs. 5 and 6, intermediate and low-reverse) and the C4 torque limits table. Values are for 1973 trucks.' },
  { id: 'f66a', t: '1966 Ford Falcon, Fairlane, Mustang Shop Manual, p. 7-82 (C4 specifications)', u: 'https://archive.org/details/1966-falcon-shop-manual/page/n290', what: 'C4 checks and adjustments: turbine and stator end play, band adjustment, clutch pressure plate to snap ring clearances and snap ring sizes, refill capacity by model, control pressures, selective thrust washers' },
  { id: 'f66b', t: '1966 Ford Falcon, Fairlane, Mustang Shop Manual, p. 7-84 (C4 torque limits, clutch plates, stall speeds)', u: 'https://archive.org/details/1966-falcon-shop-manual/page/n292', what: 'C4 torque limits (ft-lb and in-lb), clutch plate counts by model, stall speed limits by engine' },
];

const PLATE = {
  title: 'Ford C4 automatic transmission',
  vehicle: '1964-75 Ford cars and light trucks (see fitment)',
  sub: 'Ford C4 · 3-speed automatic · Simpson gear set · removable converter housing · bench teardown',
  plate: 'Plate 7-3', section: 'Transmission', drawnTo: 'Proportions only',
  status: 'draft',
  drawingNote: 'Drawing: the case is shown see-through and every dimension is in proportion, not measured. The three-piece case is sourced; the element layout follows the usual C4 arrangement and the teardown order is the common bench sequence (draft) until checked against the Ford shop manual.',
  partNote: 'Part names follow common C4 usage. Part numbers not listed until sourced from a Ford parts catalog.',
  facts: [
    ['Type', '3-speed automatic with a Simpson planetary gear set', 'sourced', ['s1']],
    ['Ratios', '1st 2.46, 2nd 1.46, 3rd 1.00', 'sourced', ['s1']],
    ['Case', 'Aluminum, three pieces: converter housing (bellhousing), main case, extension housing', 'sourced', ['s1']],
    ['Introduced', '1964 model year', 'sourced', ['s1']],
    ['Holding elements', 'Forward clutch, reverse-high clutch, intermediate band, low-reverse band, one-way clutch', 'draft', ['s3', 's4']],
    ['Friction count (1964-69 kit)', '4 direct and 5 forward frictions', 'sourced', ['s2']],
    ['Band adjustment (forum)', 'Intermediate: 10 ft-lb, back off 1-3/4 turns (1-1/2 on 1964). Low-reverse: 10 ft-lb, back off 3 turns. Always use a new locknut.', 'draft', ['s3']],
    ['Band adjustment (1966 manual)', 'Intermediate: screw to 10 ft-lb, back off 1-3/4 turns. Low-reverse: 10 ft-lb, back off 3 turns. Matches the forum note above.', 'sourced', ['f66a']],
    ['Clutch plates (1966 manual)', 'Six-cylinder units (PCS): reverse-high 3 steel, 3 composition; forward 3 steel, 4 composition. 289 V8 units (PCW): reverse-high 4 steel, 4 composition; forward 4 steel, 5 composition.', 'sourced', ['f66b']],
    ['Clearances (1966 manual)', 'Turbine and stator end play .060 in max. Forward clutch pressure plate to snap ring .022-.042 in. Reverse-high pressure plate to snap ring .060-.080 in. Selective snap rings .060-.064, .074-.078, .088-.092 (plus .102-.106 for reverse-high on PCW and PCS). Transmission end play is set with selective thrust washers No. 1 and 2; the end play figure is illegible on this scan.', 'sourced', ['f66a']],
    ['Fluid capacity (1966 manual)', 'Refill: PCS-V, Y, W and AA 7 qt 25 oz. PCW-AN, AR, AS, AY and AZ 8 qt 27 oz.', 'sourced', ['f66a']],
    ['Torques, ft-lb (1966 manual)', 'Transmission to engine: six 23-33, V8 40-50. Converter housing to case 28-40. Front pump to case 28-40. Extension housing to case 28-40. Flywheel to converter 20-30. Converter drain plug 20-30. Oil pan to case 12-16. Intermediate and reverse servo covers 12-20. Band adjusting screw locknuts 35-45. Outer race to case 13-20. Manual lever to shaft 30-40. Vacuum diaphragm to case 15-23.', 'sourced', ['f66b']],
    ['Torques, in-lb (1966 manual)', 'Control assembly to case 80-120. Screen and lower to upper valve body 40-55. End plate to control assembly 20-35. Neutral switch to case 55-75. Cooler line fittings 80-120.', 'sourced', ['f66b']],
    ['Stall speed (1966 manual)', '170 six 1450-1650 rpm. 200 six 1600-1800. 289-2V 1750-1950. 289-4V 1800-2000.', 'sourced', ['f66b']],
    ['Other years', 'The values above are printed for 1966 cars. Capacities, plate counts and torques changed over the C4\'s life; check the manual for your year.', 'draft', ['f66b']],
    ['Band adjustment (1973 factory)', 'New locknut each time. Intermediate: tighten the screw to 10 ft-lb, back off exactly 1-3/4 turns. Low-reverse: 10 ft-lb, back off exactly 3 full turns. Hold the screw and torque the locknut to 35-45 ft-lb. (A forum source gives 1-1/2 turns for the intermediate band on 1964 units.)', 'sourced', ['s5', 's3']],
    ['Torques, 1973 (ft-lb)', 'Converter to flywheel 23-28. Converter housing to case 28-40. Front pump to case 28-40. Overrunning clutch race to case 13-20. Oil pan 12-16. Rear servo cover 12-20. Stator support to pump 12-20. Intermediate servo cover 16-22. Extension to case 28-40. Engine to transmission 23-33 (the table also lists 40-50 for transmission to engine). Output shaft yoke 60-120. Converter drain plug 20-30. Modulator (diaphragm) to case 15-23.', 'sourced', ['s5']],
  ],
  job: { where: 'Shop job: transmission out and on a bench', level: 'Expert', time: 'Not estimated yet',
    tools: ['Transmission jack (removal)', 'Bench or holding fixture', 'Snap ring pliers', 'Clutch spring compressor', 'Dial indicator (end play)', 'Inch-pound torque wrench', 'Seal drivers', 'Clean ATF (the type your year calls for) and assembly lube'],
    safety: ['Use a transmission jack and a helper to remove and fit the unit.', 'Clutch springs are under load: compress them before removing a snap ring.', 'Keep parts in teardown order and everything spotless.', 'Hot ATF burns: let the vehicle cool before draining.'] },
};

const UP = 12;
const PARTS = [
  { id: 'conv', name: 'Torque converter', qty: 1, cls: 'steel', step: 1, ex: [-31, 0, 0], what: 'Fluid coupling with a stator for torque multiplication; drives the front pump.', check: 'Slide it straight off; it is heavy and full of fluid. Check the hub.' },
  { id: 'pan', name: 'Oil pan', qty: 1, cls: 'steel', step: 2, ex: [0, -10, 0], what: 'Holds the fluid under the valve body.', check: 'Look at the debris before cleaning.' },
  { id: 'vb', name: 'Valve body and screen', qty: 1, cls: 'iron', step: 3, ex: [0, -6, 0], what: 'Routes line pressure to the clutches and servos. The screen filters fluid to the pump.', check: 'Keep valves in order. They must slide freely when clean and dry.' },
  { id: 'mod', name: 'Vacuum modulator', qty: 1, cls: 'steel', step: 4, ex: [0, 0, -5], what: 'Reads engine vacuum to set shift points and feel.', check: 'Fluid in the vacuum line means a leaking diaphragm: replace it.' },
  { id: 'ext', name: 'Extension housing', qty: 1, cls: 'iron', step: 5, ex: [9, 0, 0], what: 'Rear piece of the three-piece case; supports the output shaft.', check: 'Fit a new rear seal and check the bushing.' },
  { id: 'gov', name: 'Governor', qty: 1, cls: 'steel', step: 6, ex: [4, 6, 0], what: 'On the output shaft; turns road speed into the pressure that times the shifts.', check: 'Valve and weights must move freely.' },
  { id: 'iservo', name: 'Intermediate servo', qty: 1, cls: 'steel', step: 7, ex: [0, 0, 4.5], what: 'Piston under the side cover that applies the intermediate band.', check: 'New cover gasket and piston seals.' },
  { id: 'lrservo', name: 'Low-reverse servo', qty: 1, cls: 'steel', step: 7, ex: [0, 0, -4.5], what: 'Piston that applies the low-reverse band.', check: 'New seals.' },
  { id: 'bell', name: 'Converter housing (bellhousing)', qty: 1, cls: 'ghost', step: 8, ex: [-26, 0, 0], what: 'On the C4 the bellhousing is its own casting, bolted to the main case.', check: 'Check the bolt holes and the dowels.' },
  { id: 'pump', name: 'Front pump', qty: 1, cls: 'iron', step: 8, ex: [-26, 0, 0], what: 'Driven by the converter hub; makes line pressure. Comes off with the converter housing.', check: 'Check gear clearances and the bushing; new front seal.' },
  { id: 'iband', name: 'Intermediate band', qty: 1, cls: 'lining', step: 9, ex: [-21, 0, 0], what: 'Wraps the reverse-high clutch drum; applied for 2nd gear.', check: 'Cracked, glazed or worn-through lining means replace.' },
  { id: 'rh', name: 'Reverse-high clutch', qty: 1, cls: 'steel', step: 9, ex: [-17, 0, 0], what: 'Drives the sun gear through the input shell in 3rd and reverse.', check: 'Check the band surface and the piston seals.' },
  { id: 'rhplates', name: 'Reverse-high clutch plates', qty: 'set', cls: 'lining', step: 9, ex: [-13.5, 0, 0], what: 'Friction and steel plates of the reverse-high clutch.', check: 'Replace burnt plates and set the pack clearance.' },
  { id: 'fwd', name: 'Forward clutch and input shaft', qty: 1, cls: 'steel', step: 9, ex: [-22, UP, 0], what: 'Splined to the turbine through the input shaft; applied in every forward gear.', check: 'A burnt forward pack is a common no-drive cause.' },
  { id: 'fplates', name: 'Forward clutch plates', qty: 'set', cls: 'lining', step: 9, ex: [-19, UP, 0], what: 'Friction and steel plates of the forward clutch.', check: 'Replace the set if any lining is burnt or flaking.' },
  { id: 'fplan', name: 'Forward planet and ring gear', qty: 1, cls: 'steel', step: 10, ex: [-18, UP, 0], what: 'Front planetary set of the Simpson gear train.', check: 'Pinions must spin smoothly with no rock.' },
  { id: 'sun', name: 'Sun gear', qty: 1, cls: 'steel', step: 10, ex: [-17, UP, 0], what: 'Shared by both planetary sets.', check: 'Chipped teeth or worn bushings mean replace.' },
  { id: 'shell', name: 'Input shell', qty: 1, cls: 'steel', step: 10, ex: [-10, UP, 0], what: 'Connects the reverse-high clutch to the sun gear.', check: 'Check the tangs and snap ring.' },
  { id: 'rplan', name: 'Reverse planet', qty: 1, cls: 'steel', step: 11, ex: [-10, UP, 0], what: 'Rear planetary set.', check: 'Same pinion checks as the forward planet.' },
  { id: 'lrdrum', name: 'Low-reverse drum', qty: 1, cls: 'steel', step: 11, ex: [-6, UP, 0], what: 'Held by the low-reverse band.', check: 'Check the band surface and the one-way clutch race.' },
  { id: 'lrband', name: 'Low-reverse band', qty: 1, cls: 'lining', step: 11, ex: [-3, UP, 0], what: 'Wraps the low-reverse drum; applied in manual low and reverse.', check: 'Replace if glazed or worn.' },
  { id: 'owc', name: 'One-way clutch', qty: 1, cls: 'chrome', step: 11, ex: [-1.5, UP, 0], what: 'Holds the low-reverse drum in Drive 1st and freewheels in 2nd and 3rd.', check: 'Rollers and springs must be whole; it must lock one way only.' },
  { id: 'oshaft', name: 'Output shaft', qty: 1, cls: 'steel', step: 12, ex: [6, UP, 0], what: 'Carries the drive to the driveshaft yoke.', check: 'Check splines and bushing journals.' },
  { id: 'case', name: 'Transmission case', qty: 1, cls: 'ghost', step: 0, ex: [0, 0, 0], what: 'Main case, the middle of the three pieces. Stays on the bench.', check: 'Look for cracks and stripped threads.' },
];

const STEPS = [
  { t: 'Assembled', d: 'Transmission out of the vehicle, drained, on a bench or holding fixture. The case is drawn see-through.' },
  { t: 'Remove the torque converter', d: 'Slide the converter straight off. Keep it level; it is full of fluid.' },
  { t: 'Remove the oil pan', d: 'Remove the pan and gasket; check the debris.' },
  { t: 'Remove the valve body', d: 'Remove the valve body bolts and lift off the valve body and screen.' },
  { t: 'Remove the vacuum modulator', d: 'Remove the retaining clip, the modulator and its actuating pin.' },
  { t: 'Remove the extension housing', d: 'Unbolt the extension housing and slide it off the output shaft.' },
  { t: 'Remove the governor', d: 'Remove the governor from the output shaft.' },
  { t: 'Remove the servos', d: 'Remove the intermediate servo cover and piston, then the low-reverse servo.' },
  { t: 'Remove the converter housing and pump', d: 'Unbolt the converter housing and pull it with the front pump off the front of the case.' },
  { t: 'Remove the clutches', d: 'Lift out the intermediate band, then the reverse-high and forward clutches with the input shaft.' },
  { t: 'Remove the forward gear set', d: 'Remove the forward planet and ring gear, the input shell and the sun gear.' },
  { t: 'Remove the reverse gear set and low-reverse drum', d: 'Remove the reverse planet, the low-reverse drum with the one-way clutch, and the low-reverse band.' },
  { t: 'Remove the output shaft', d: 'Pull the output shaft out of the case.' },
];

function build(m) {
  const G = {}; const add = (id, ...o) => { const g = G[id] || (G[id] = new THREE.Group()); o.forEach(x => g.add(x)); return g; };
  add('case', revX([[5.6, -5.4], [5.6, -5.1], [5.2, -5.0], [5.2, 8.8], [2.8, 9.0], [2.8, 9.3], [2.3, 9.3]], m.ghost, 64),
    mesh(new THREE.BoxGeometry(12.6, .5, 9.4), m.ghost, 2.2, -4.95, 0));
  add('bell', revX([[7.4, -10.5], [7.4, -10.2], [6.2, -7.4], [5.6, -5.6], [5.6, -5.45]], m.ghost, 64), boltCircle(-5.6, 6.0, 6, m.ghost, .55));
  add('conv', converter(-13, 6, m));
  add('pump', ringX(1.0, 5.0, -5.35, -3.8, m.iron), ringX(.55, .85, -9.7, -5.35, m.steel, 32), ringX(.95, 2.3, -3.8, -3.4, m.iron), boltCircle(-5.45, 4.1, 5, m.steel, .4));
  add('iband', band(-2.0, 1.6, 3.95, m, { gapAt: Math.PI }));
  add('rh', drum(-3.3, 2.8, 3.6, 3.85, 1.0, m.steel, 1), springRing(-2.8, 1.6, 8, m.spring));
  { const p = clutchPack(-1.9, 4, 1.8, 3.5, m); add('rhplates', p.fr, p.st); }
  add('fwd', drum(-0.3, 2.4, 3.4, 3.65, .8, m.steel, 1), cylX(.42, -9.9, -0.9, m.steel, 24), springRing(.1, 1.4, 6, m.spring));
  { const p = clutchPack(.55, 5, 1.5, 3.25, m, { t: .07, gap: .02 }); add('fplates', p.fr, p.st); }
  add('fplan', ringGear(3.0, 2.55, 60, 2.9, .9, m.steel), carrier(2.9, .9, 1.65, .55, 4, m.iron, m.steel));
  add('sun', gear(1.05, 24, 4.0, 2.4, m.steel, { bore: .62 }));
  add('shell', revX([[1.1, 4.75], [4.15, 4.75], [4.15, -0.5], [4.0, -0.5], [4.0, 4.55], [1.1, 4.55]], m.steel, 56));
  add('rplan', ringGear(2.95, 2.55, 60, 5.6, .9, m.steel), carrier(5.6, .9, 1.65, .55, 4, m.iron, m.steel, { hub: .7 }));
  add('lrdrum', drum(8.0, 1.5, 3.55, 3.8, 2.3, m.steel, -1));
  add('lrband', band(7.3, 1.3, 3.85, m, { gapAt: 0 }));
  { const g = new THREE.Group(); g.add(ringX(2.85, 3.3, 8.1, 8.7, m.chrome));
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; g.add(at(cylX(.17, 8.15, 8.65, m.chrome, 10), 0, Math.cos(a) * 2.6, Math.sin(a) * 2.6)); }
    add('owc', g); }
  add('oshaft', revX([[0, 3.3], [.62, 3.3], [.62, 16.6], [0, 16.6]], m.steel, 32), ringX(.62, 1.6, 6.15, 6.35, m.steel));
  add('ext', revX([[2.35, 9.3], [3.2, 9.3], [3.2, 9.7], [2.5, 10.2], [1.7, 15.2], [1.7, 16.2], [1.1, 16.2], [1.1, 15.2], [2.0, 10.2], [2.35, 9.7]], m.iron, 48));
  add('gov', ringX(.62, 1.9, 9.7, 10.3, m.steel), mesh(new THREE.BoxGeometry(.9, 1.3, 1.0), m.steel, 10.0, 1.45, 0));
  add('pan', pan(-3.4, 8.0, -4.3, 4.3, -5.2, 1.9, m.steel));
  add('vb', valveBody(-2.4, 6.2, -3.2, 3.2, -5.25, m), strainer(-1.6, 5.0, -2.8, 2.8, -6.85, m.dark));
  /* side servos: intermediate on the viewer side by the front band, low-reverse on the far side by the rear band */
  const sv = (x, side, id) => { const z = side * 5.25, c = (r, z0, z1, mm) => { const o = mesh(new THREE.CylinderGeometry(r, r, Math.abs(z1 - z0), 28), mm, x, 0, (z0 + z1) / 2); o.rotation.x = Math.PI / 2; return o; };
    add(id, c(1.25, z, z + side * .35, m.iron), c(.9, z - side * .9, z, m.steel), c(.13, z - side * 1.4, z - side * .9, m.steel), coil(V(x, 0, z - side * .8), V(x, 0, z - side * .1), .55, 4, .05, m.spring)); };
  sv(-2.0, 1, 'iservo'); sv(7.3, -1, 'lrservo');
  { const can = mesh(new THREE.CylinderGeometry(1.1, 1.1, 1.6, 28), m.steel, 8.2, -3.0, -6.2); can.rotation.x = Math.PI / 2;
    const st = mesh(new THREE.CylinderGeometry(.35, .35, 1.4, 16), m.steel, 8.2, -3.0, -4.8); st.rotation.x = Math.PI / 2; add('mod', can, st); }
  return { G, ctx: new THREE.Group() };
}

export default {
  PLATE, PARTS, STEPS, SOURCES, build,
  view: { center: [-10, 3, 0], dir: [.3, .45, 1] },
  mainAxis: [[-46, 0, 0], [20, 0, 0]],
  showAt0: ['case', 'bell', 'conv', 'ext', 'pan', 'iservo'],
  axes: [{ a: [-48, 0, 0], b: [27, 0, 0] }, { a: [-34, UP, 0], b: [24, UP, 0], from: 9 }],
};
