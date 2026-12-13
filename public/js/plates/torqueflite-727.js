/* Chrysler TorqueFlite A-727 three-speed automatic. Exploded shop-manual plate, unit out of the vehicle on the bench.
   Geometry in inches along +x (converter end toward -x, tailshaft toward +x), +y up, +z toward the viewer.
   Teardown order follows the factory sub-assembly removal sequence (TorqueFlite service manual, pp. 21-67 to 21-69).
   Every dimension is proportional, not measured. The case is drawn see-through so the internals show. */
import * as THREE from 'three';
import { V, mesh, coil } from '../core.js';
import { revX, ringX, cylX, at, gear, ringGear, carrier, clutchPack, drum, springRing, band, converter, pan, valveBody, strainer, boltCircle } from './_trans.js';

const SOURCES = [
  { id: 's1', t: 'Chrysler TorqueFlite A-904 / A-727 service manual (1966-77 reprint, poly318.com)', u: 'https://poly318.com/wp-content/uploads/2023/07/1966_1977_TorqueFlite_727_904_Service_Manual.pdf', what: 'Description (two multiple-disc clutches, overrunning clutch, two servos and bands, two planetary sets), elements-in-use chart, band adjustment, torques, end play, and the sub-assembly removal order' },
  { id: 's2', t: 'Wikipedia: TorqueFlite', u: 'https://en.wikipedia.org/wiki/TorqueFlite', what: 'A-727 introduced 1962 with a one-piece aluminum case; ratios 2.45, 1.45, 1.00, reverse 2.20; parking pawl on aluminum-case units' },
  { id: 's3', t: 'Hiltop Auto Parts: NOS rear clutch disc 2466033, 1962-71 A-727', u: 'https://hiltopautoparts.com/product/nos-mopar-auto-transmission-rear-clutch-disc-1962-71-a727-torqueflite/', what: 'Part 2466033 (supersedes 2124838, 2801992); fits 8-cylinder cars with the A-727, application list by model and year' },
  { id: 's4', t: 'Hiltop Auto Parts: NOS front planetary pinion carrier 2466537, 1965-68 A-727', u: 'https://hiltopautoparts.com/product/nos-mopar-transmission-front-planetary-pinion-carrier-1965-8-a727-torqueflite/', what: 'Part 2466537; 1965-68 A-727 cars and Dodge A, D and W trucks with the A-727' },
  { id: 's5', t: 'Poly318: TorqueFlite and PowerFlite identification guide', u: 'https://poly318.com/identify-torqueflite-powerflite-transmission-id/', what: 'A-727 behind V8s from 1962; smooth slope from bellhousing to case; pan with a distinct pop-out' },
  { id: 'v64t', t: '1964 Plymouth-Valiant Service Manual, p. 21-25 (TorqueFlite specifications)', u: 'https://archive.org/details/1964-plymouth-valiant-service-manual/page/n505', what: 'Eight-cylinder (A-727) column: 11-3/4 in converter, 20 pints dry fill, clutch plate and disc counts by engine, clutch clearances, drive train end play, selective snap rings' },
  { id: 'v64u', t: '1964 Plymouth-Valiant Service Manual, p. 21-27 (TorqueFlite torque reference)', u: 'https://archive.org/details/1964-plymouth-valiant-service-manual/page/n507', what: 'TorqueFlite torques, eight and six cylinder band locknuts' },
  { id: 'v64v', t: '1964 Plymouth-Valiant Service Manual, p. 21-30 (TorqueFlite general information)', u: 'https://archive.org/details/1964-plymouth-valiant-service-manual/page/n510', what: 'A-904 in six-cylinder cars; A-727 in all eight-cylinder cars and six-cylinder police and taxi' },
];

const PLATE = {
  title: 'TorqueFlite A-727 automatic transmission',
  vehicle: '1962-71 Chrysler-built V8 cars and trucks (see fitment)',
  sub: 'Chrysler A-727 · 3-speed automatic · two clutches, two bands, overrunning clutch · bench teardown',
  plate: 'Plate 7-4', section: 'Transmission', drawnTo: 'Proportions only',
  status: 'draft',
  drawingNote: 'Drawing: the case is shown see-through and every dimension is in proportion, not measured. Teardown order and part names follow the factory sub-assembly removal sequence; tooth and plate counts drawn are illustrative.',
  partNote: 'Part names follow the factory service manual. Part numbers shown only where a parts listing gives them.',
  facts: [
    ['Type', '3-speed automatic: two multiple-disc clutches, an overrunning clutch, two servos and bands, two planetary gear sets', 'sourced', ['s1']],
    ['Ratios', '1st 2.45, 2nd 1.45, 3rd 1.00, reverse 2.20', 'sourced', ['s1', 's2']],
    ['Introduced', '1962, one-piece aluminum case', 'sourced', ['s2', 's5']],
    ['Elements in use', 'Drive 1st: rear clutch + overrunning clutch. 2nd: rear clutch + kickdown band. 3rd: front + rear clutches. Reverse: front clutch + low-reverse band. Manual 1: rear clutch + low-reverse band.', 'sourced', ['s1']],
    ['Identify it', 'Smooth slope from bellhousing to case; oil pan with a pop-out', 'sourced', ['s5']],
    ['Band adjustment', 'Both bands: adjusting screw to 47-50 in-lb, back off 2 turns (kickdown 1-1/2 turns with the 426). Locknuts: kickdown 29 ft-lb, low-reverse 35 ft-lb. Check the manual for your year.', 'draft', ['s1']],
    ['Torques', 'Oil pan bolts 150 in-lb; extension housing bolts 24 ft-lb; valve body to case 100 in-lb; pump housing bolts 175 in-lb. From the factory manual; confirm for your year.', 'draft', ['s1']],
    ['End play (A-727)', '.037-.084 in input shaft end play', 'draft', ['s1']],
    ['Part numbers', 'Rear clutch disc 2466033 (1962-71, V8); front planetary pinion carrier 2466537 (1965-68)', 'sourced', ['s3', 's4']],
    ['Clutch plates (1964 manual)', 'Front clutch 4 plates, 4 discs. Rear clutch: 318 V8 2 plates, 3 discs; 361, 383 and 426 V8 3 plates, 4 discs.', 'sourced', ['v64t', 'v64v']],
    ['Clearances (1964 manual)', 'Front clutch .024-.123 in. Rear clutch .022-.042 (3-disc) or .026-.054 (4-disc). Drive train end play .030-.069 in. Selective rear snap rings .060-.062, .074-.076, .088-.090.', 'sourced', ['v64t']],
    ['Capacity and converter (1964 manual)', '20 pints dry fill, Type A Suffix A fluid. Converter 11-3/4 in.', 'sourced', ['v64t']],
    ['Torques (1964 manual)', 'Kickdown band locknut 29 ft-lb; low-reverse band locknut 35. Extension housing to case 24 ft-lb. Output shaft flange nut 175 ft-lb. Drive plate to crank 55 ft-lb; drive plate to converter 270 in-lb. Converter drain plug 14 ft-lb. Transmission to engine 25-30 ft-lb. Oil pan 150 in-lb. Valve body to case 100 in-lb. Front pump housing to case 150 in-lb. Rear pump cover 140 in-lb.', 'sourced', ['v64u']],
    ['1964 vs later', 'The 1964 unit has a rear oil pump and an output shaft flange; the end play and pump torques above differ from the 1966-77 manual. Use the manual for your year.', 'draft', ['v64t', 's1']],
  ],
  job: { where: 'Shop job: transmission out and on a bench', level: 'Expert', time: 'Not estimated yet',
    tools: ['Transmission jack (removal)', 'Bench or holding fixture', 'Snap ring pliers', 'Clutch spring compressor', 'Servo spring compressor', 'Dial indicator (end play)', 'Inch-pound and foot-pound torque wrenches', 'Seal drivers', 'Clean ATF and assembly lube'],
    safety: ['Use a transmission jack and a helper; the A-727 is a heavy unit.', 'Clutch and servo springs are under load: compress them before removing snap rings.', 'Keep parts in teardown order and everything spotless.', 'Hot ATF burns: let the vehicle cool before draining.'] },
};

const UP = 12;
const PARTS = [
  { id: 'conv', name: 'Torque converter', qty: 1, cls: 'steel', step: 1, ex: [-30, 0, 0], what: 'Attached to the crankshaft through a flexible drive plate; drives the oil pump.', check: 'Slide it straight off; it is heavy and full of fluid. Check the hub for scoring.' },
  { id: 'pan', name: 'Oil pan', qty: 1, cls: 'steel', step: 2, ex: [0, -10, 0], what: 'Stamped pan with the A-727\'s pop-out.', check: 'Read the debris: clutch material or metal tells you what failed.' },
  { id: 'vb', name: 'Valve body assembly and oil filter', qty: 1, cls: 'iron', step: 3, ex: [0, -6, 0], what: 'The single valve body that routes line pressure to the clutches and servos. The filter screws to its underside.', check: 'Disconnect the parking and throttle linkage first. Keep the valves in order.' },
  { id: 'accum', name: 'Accumulator piston and spring', qty: 1, cls: 'steel', step: 4, ex: [0, -4, 0], what: 'Cushions the 1-2 shift.', check: 'Replace the seal rings; check the bore for scoring.' },
  { id: 'ext', name: 'Extension housing', qty: 1, cls: 'iron', step: 5, ex: [9, 0, 0], what: 'Supports the output shaft and carries the rear seal and bushing.', check: 'Fit a new rear seal and check the bushing.' },
  { id: 'gov', name: 'Governor and support', qty: 1, cls: 'steel', step: 6, ex: [4, 6, 0], what: 'Rides on the output shaft; sends road-speed pressure to time the shifts.', check: 'Valve and weights must move freely when clean.' },
  { id: 'pump', name: 'Oil pump and reaction shaft support', qty: 1, cls: 'iron', step: 7, ex: [-28, 0, 0], what: 'Makes line pressure. The reaction shaft support holds the converter stator.', check: 'Check gear clearances and the bushing; fit a new front seal.' },
  { id: 'kband', name: 'Front (kickdown) band', qty: 1, cls: 'lining', step: 8, ex: [-21, 0, 0], what: 'Wraps the front clutch drum; applied for 2nd gear and kickdown.', check: 'Cracked, glazed or worn-through lining means replace.' },
  { id: 'fdrum', name: 'Front clutch', qty: 1, cls: 'steel', step: 8, ex: [-17, 0, 0], what: 'Drives the sun gear through the driving shell in 3rd and reverse.', check: 'Check the band surface and the piston seals.' },
  { id: 'fplates', name: 'Front clutch plates', qty: 'set', cls: 'lining', step: 8, ex: [-13.5, 0, 0], what: 'Friction and steel plates of the front clutch.', check: 'Replace burnt or flaking plates and measure the pack clearance.' },
  { id: 'rclu', name: 'Input shaft and rear clutch', qty: 1, cls: 'steel', step: 9, ex: [-22, UP, 0], what: 'The input shaft drives the rear clutch, which is applied in every forward gear.', check: 'Check the shaft splines, sealing rings and thrust washer.' },
  { id: 'rplates', name: 'Rear clutch plates', qty: 'set', cls: 'lining', step: 9, ex: [-19, UP, 0], what: 'Friction and steel plates of the rear clutch. NOS disc 2466033 fits 1962-71 V8 units.', check: 'Replace burnt or flaking plates.' },
  { id: 'fplan', name: 'Front planetary gear assembly', qty: 1, cls: 'steel', step: 10, ex: [-18, UP, 0], what: 'Front pinion carrier and annulus gear. NOS carrier 2466537 fits 1965-68.', check: 'Pinions must spin smoothly with no rock; check the thrust washers.' },
  { id: 'sun', name: 'Sun gear', qty: 1, cls: 'steel', step: 10, ex: [-17, UP, 0], what: 'One sun gear shared by both planetary sets.', check: 'Chipped teeth or worn bushings mean replace.' },
  { id: 'shell', name: 'Sun gear driving shell', qty: 1, cls: 'steel', step: 10, ex: [-10, UP, 0], what: 'Connects the sun gear to the front clutch.', check: 'Check the tangs and snap rings.' },
  { id: 'rplan', name: 'Rear planetary gear assembly', qty: 1, cls: 'steel', step: 10, ex: [-10, UP, 0], what: 'Rear pinion carrier and annulus gear.', check: 'Same pinion checks as the front set.' },
  { id: 'oshaft', name: 'Output shaft', qty: 1, cls: 'steel', step: 10, ex: [6, UP, 0], what: 'Comes out the front with the planetary assemblies.', check: 'Check splines and bushing journals.' },
  { id: 'lrband', name: 'Rear (low-reverse) band', qty: 1, cls: 'lining', step: 11, ex: [-3, UP, 0], what: 'Wraps the low-reverse drum; applied in manual 1 and reverse.', check: 'Replace if the lining is glazed or worn.' },
  { id: 'lrdrum', name: 'Low-reverse drum', qty: 1, cls: 'steel', step: 11, ex: [-6, UP, 0], what: 'Held by the rear band; its hub is the inner race for the overrunning clutch.', check: 'Check the band surface and the hub race for pitting.' },
  { id: 'ovr', name: 'Overrunning clutch (cam, rollers, springs)', qty: 1, cls: 'chrome', step: 12, ex: [-1.5, UP, 0], what: 'One-way roller clutch that holds in Drive 1st (breakaway) and freewheels in 2nd and 3rd.', check: 'Rollers and springs must be whole; the cam must not be cracked.' },
  { id: 'kservo', name: 'Kickdown servo', qty: 1, cls: 'steel', step: 13, ex: [0, -3.5, 0], what: 'Piston and rod that apply the front band.', check: 'Compress the spring to remove the snap ring. New seal rings.' },
  { id: 'lrservo', name: 'Low and reverse servo', qty: 1, cls: 'steel', step: 14, ex: [0, -3.5, 0], what: 'Piston that applies the rear band.', check: 'Compress the spring to remove the snap ring. New seal.' },
  { id: 'case', name: 'Transmission case', qty: 1, cls: 'ghost', step: 0, ex: [0, 0, 0], what: 'One-piece aluminum case with the bellhousing cast in. Stays on the bench.', check: 'Look for cracks and stripped threads; check the overrunning clutch cam area.' },
];

const STEPS = [
  { t: 'Assembled', d: 'Transmission out of the vehicle, drained, on a bench or holding fixture. The case is drawn see-through.' },
  { t: 'Remove the torque converter', d: 'Slide the converter straight off the reaction shaft. Keep it level; it is full of fluid.' },
  { t: 'Remove the oil pan', d: 'Remove the pan bolts and pan. Check the debris before cleaning.' },
  { t: 'Remove the valve body assembly', d: 'Disconnect the linkage, remove the valve body bolts and lift the valve body with its filter.' },
  { t: 'Remove the accumulator piston and spring', d: 'Lift the accumulator spring and piston out of the case.' },
  { t: 'Remove the extension housing', d: 'Unbolt the extension housing and slide it off the output shaft.' },
  { t: 'Remove the governor and support', d: 'Remove the governor from the output shaft, then the support.' },
  { t: 'Remove the oil pump and reaction shaft support', d: 'Measure input shaft end play first (.037-.084 in for the A-727 per the manual). Then pull the pump out of the front of the case.' },
  { t: 'Remove the front band and front clutch', d: 'Loosen the kickdown band adjuster, remove the band strut, then lift out the front band and front clutch.' },
  { t: 'Remove the input shaft and rear clutch', d: 'Pull the input shaft and rear clutch assembly out of the case.' },
  { t: 'Remove the planetary gear assemblies', d: 'Remove the planetary gear assemblies, sun gear and driving shell with the output shaft.' },
  { t: 'Remove the rear band and low-reverse drum', d: 'Remove the low-reverse drum, then the rear band.' },
  { t: 'Remove the overrunning clutch', d: 'Note the direction of the rollers and springs, then remove them and the cam if it is to be replaced.' },
  { t: 'Remove the kickdown servo', d: 'Compress the servo spring, remove the snap ring, then the rod guide, spring and piston.' },
  { t: 'Remove the low and reverse servo', d: 'Compress the spring, remove the snap ring, then the spring retainer, spring and piston.' },
];

function build(m) {
  const G = {}; const add = (id, ...o) => { const g = G[id] || (G[id] = new THREE.Group()); o.forEach(x => g.add(x)); return g; };
  add('case', revX([[7.6, -10.5], [7.6, -10.2], [6.2, -7.5], [5.2, -5.4], [5.2, 8.8], [2.8, 9.0], [2.8, 9.3], [2.3, 9.3]], m.ghost, 64),
    mesh(new THREE.BoxGeometry(12.8, .5, 9.4), m.ghost, 2.2, -4.95, 0));
  add('conv', converter(-13, 6, m));
  add('pump', ringX(1.0, 5.1, -5.4, -3.8, m.iron), ringX(.55, .85, -9.7, -5.4, m.steel, 32), boltCircle(-5.55, 4.3, 7, m.steel), ringX(.95, 2.3, -3.8, -3.4, m.iron));
  add('kband', band(-2.0, 1.6, 3.95, m));
  add('fdrum', drum(-3.3, 2.8, 3.6, 3.85, 1.0, m.steel, 1), springRing(-2.8, 1.6, 8, m.spring));
  { const p = clutchPack(-1.9, 4, 1.8, 3.5, m); add('fplates', p.fr, p.st); }
  add('rclu', drum(-0.3, 2.4, 3.4, 3.65, .8, m.steel, 1), cylX(.42, -9.9, -0.9, m.steel, 24), springRing(.1, 1.4, 6, m.spring));
  { const p = clutchPack(.6, 4, 1.5, 3.25, m, { t: .08, gap: .02 }); add('rplates', p.fr, p.st); }
  add('fplan', ringGear(3.0, 2.55, 60, 2.9, .9, m.steel), carrier(2.9, .9, 1.65, .55, 4, m.iron, m.steel));
  add('sun', gear(1.05, 24, 4.0, 2.4, m.steel, { bore: .62 }));
  add('shell', revX([[1.1, 4.75], [4.15, 4.75], [4.15, -0.5], [4.0, -0.5], [4.0, 4.55], [1.1, 4.55]], m.steel, 56));
  add('rplan', ringGear(2.95, 2.55, 60, 5.6, .9, m.steel), carrier(5.6, .9, 1.65, .55, 4, m.iron, m.steel, { hub: .7 }));
  add('oshaft', revX([[0, 3.3], [.62, 3.3], [.62, 16.6], [0, 16.6]], m.steel, 32), ringX(.62, 1.6, 6.15, 6.35, m.steel));
  add('lrdrum', drum(8.0, 1.5, 3.55, 3.8, 2.3, m.steel, -1));
  add('lrband', band(7.3, 1.3, 3.85, m));
  { const g = new THREE.Group(); g.add(ringX(2.85, 3.3, 8.1, 8.7, m.chrome));
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; g.add(at(cylX(.17, 8.15, 8.65, m.chrome, 10), 0, Math.cos(a) * 2.6, Math.sin(a) * 2.6)); }
    add('ovr', g); }
  add('ext', revX([[2.35, 9.3], [3.2, 9.3], [3.2, 9.7], [2.5, 10.2], [1.7, 15.2], [1.7, 16.2], [1.1, 16.2], [1.1, 15.2], [2.0, 10.2], [2.35, 9.7]], m.iron, 48));
  add('gov', ringX(.62, 1.9, 9.7, 10.3, m.steel), mesh(new THREE.BoxGeometry(.9, 1.3, 1.0), m.steel, 10.6, 1.45, 0), ringX(.62, 1.2, 10.3, 11.1, m.steel));
  add('pan', pan(-3.6, 8.2, -4.4, 4.4, -5.2, 2.0, m.steel, .7));
  add('vb', valveBody(-2.4, 6.2, -3.2, 3.2, -5.25, m), strainer(-1.6, 5.0, -2.8, 2.8, -6.85, m.dark));
  add('accum', mesh(new THREE.CylinderGeometry(.7, .7, .6, 24), m.steel, 6.9, -4.6, 2.6), coil(V(6.9, -4.3, 2.6), V(6.9, -3.5, 2.6), .45, 4, .05, m.spring));
  const sv = (x, id) => add(id, mesh(new THREE.CylinderGeometry(.85, .85, .55, 24), m.steel, x, -4.75, 0), mesh(new THREE.CylinderGeometry(.13, .13, .7, 10), m.steel, x, -4.15, 0), coil(V(x, -4.5, 0), V(x, -3.9, 0), .55, 4, .05, m.spring));
  sv(-2.0, 'kservo'); sv(7.3, 'lrservo');
  return { G, ctx: new THREE.Group() };
}

export default {
  PLATE, PARTS, STEPS, SOURCES, build,
  view: { center: [-10, 3, 0], dir: [.3, .45, 1] },
  mainAxis: [[-46, 0, 0], [20, 0, 0]],
  showAt0: ['case', 'conv', 'ext', 'pan'],
  axes: [{ a: [-48, 0, 0], b: [27, 0, 0] }, { a: [-34, UP, 0], b: [24, UP, 0], from: 9 }],
};
