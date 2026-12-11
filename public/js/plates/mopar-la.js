/* Chrysler LA small-block V8 (273, 318, 340, 360), full engine exploded. Shop-manual Plate 1-4.
   Drawn as a 318: 3.91 in bore, 3.31 in stroke, 4.46 in bore spacing (sourced). Deck height, rod length and every other
   size are in proportion. Geometry comes from the shared engine generator (engine-common.js). */
import { engineDef } from './engine-common.js';
import { ENGINE_JOB, mainsBetweenPins } from './engine-job.js';

const SOURCES = [
  { id: 's1', t: 'Wikipedia: Chrysler LA engine', u: 'https://en.wikipedia.org/wiki/Chrysler_LA_engine', what: '1964-2003; 4.46 in bore spacing; wedge chambers; cast-iron block and heads; bore and stroke and years per engine; shaft-mounted rockers; vehicle applications' },
  { id: 's2', t: 'Valiant.org: LA V8 engines, 273, 318, 340 and 360', u: 'https://valiant.org/valiant/V8.html', what: 'Years and bore/stroke; mechanical lifters on 1964-67 273s, hydraulic on every LA from 1968; distributor at the rear; valve covers held by five screws' },
  { id: 's3', t: 'For A-Bodies Only: rebuilding a small block, part 16 (distributor gear, oil pump, windage tray)', u: 'https://www.forabodiesonly.com/mopar/ams/how-to-rebuild-a-small-block-part-16-installing-the-distributor-gear-oil-pump-and-windage-tray.445', what: 'LA oil pump bolts to the rear main cap with a gasket; the distributor drive gear, driven off the cam, spins the pump and distributor; builder torque for the pump bolts' },
  { id: 's4', t: 'For A-Bodies Only: rebuilding a small block, part 13 (valvetrain)', u: 'https://forabodiesonly.com/mopar/ams/how-to-rebuild-a-small-block-part-13-installing-the-valvetrain.442', what: 'Five bolts per rocker shaft with narrow and wide spacers; shaft oil holes face down; stamped hydraulic rockers are offset left and right; builder torque for shaft bolts' },
];

const PLATE = {
  title: 'Chrysler LA small-block V8, full engine',
  vehicle: 'Chrysler LA small-block V8, 1964 on (drawn as a 318)',
  sub: 'Chrysler LA small-block · 273, 318, 340, 360 · drawn as a 318 (3.91 × 3.31 in)',
  plate: 'Plate 1-4', section: 'Engine', drawnTo: '3.91 in bore, 3.31 in stroke, 4.46 in bore spacing',
  status: 'draft',
  drawingNote: 'Drawing: bore, stroke and bore spacing are drawn to the sourced 318 figures; deck height, rod length, head, manifold, pan and pump shapes are in proportion, not measured. Pan sump position varies by vehicle; it is drawn at the rear.',
  partNote: 'Names and teardown order follow a builder\'s LA rebuild series. Part numbers are not listed until sourced from a factory parts catalog.',
  facts: [
    ['Production', '1964 to 2003 (273 1964-69, 318 from 1967, 340 1968-73, 360 from 1971)', 'sourced', ['s1', 's2']],
    ['Bore spacing', '4.46 in, same as the earlier A engine', 'sourced', ['s1']],
    ['Bore × stroke', '273: 3.63 × 3.31 · 318: 3.91 × 3.31 · 340: 4.04 × 3.31 · 360: 4.00 × 3.58 in', 'sourced', ['s1', 's2']],
    ['Combustion chamber', 'Wedge', 'sourced', ['s1']],
    ['Lifters', 'Mechanical on 1964-67 273s; hydraulic on the 318 from the start and on every LA from 1968', 'sourced', ['s2']],
    ['Rocker arms', 'On a shaft, five bolts per shaft. Stamped steel offset rockers on hydraulic engines; they are handed left and right.', 'sourced', ['s1', 's4']],
    ['Distributor', 'At the rear of the engine, driven off the cam', 'sourced', ['s2', 's3']],
    ['Oil pump', 'Bolted to the rear main cap, spun by the distributor drive gear', 'sourced', ['s3']],
    ['Crankshaft', '273 forged through 1967, cast from 1968; 318 forged at launch, then cast; 340 forged through 1973; 360 cast and externally balanced (weights on the damper and flywheel end)', 'sourced', ['s2']],
    ['Rocker shaft bolts', '180-200 in-lb (builder\'s figure, not the factory table)', 'draft', ['s4']],
    ['Oil pump bolts', '30 ft-lb (builder\'s figure, not the factory table)', 'draft', ['s3']],
    ['Main bearings', 'Five drawn. Two-bolt main caps on the 340.', 'draft', ['s1']],
    ['Other torques and clearances', 'Not transcribed yet. Use the factory specifications for the year and engine.', 'missing', []],
  ],
  job: ENGINE_JOB,
};

const C = {
  layout: 'V8', bore: 3.91, stroke: 3.31, bs: 4.46, rod: 6.12, ch: 1.75, stagger: .94, leftForward: true,
  rockers: 'shaft', camDrive: 'chain', dist: 'rear', pump: 'rear', mains: 5, camY: 4.3,
  mainsAt: L => mainsBetweenPins(L, 4.46),
  text: {
    rkL: { check: 'Loosen the five shaft bolts a little at a time. On reassembly the shaft oil holes face down, and the offset stamped rockers go on their own side.' },
    rkR: { check: 'Loosen the five shaft bolts a little at a time. On reassembly the shaft oil holes face down, and the offset stamped rockers go on their own side.' },
    vcL: { what: 'Stamped cover held on by five screws around the outside.' }, vcR: { what: 'Stamped cover held on by five screws around the outside.' },
    pump: { what: 'Pump bolted to the rear main cap with a gasket. The distributor drive gear, turned by the cam, spins it.' },
    crank: { check: 'Measure every journal for size, taper and out-of-round. A 360 crank is externally balanced: its damper and flywheel or flexplate carry offset weights and must stay with it.' },
    dist: { what: 'Sits at the rear of the engine. Its drive gear, turned by the cam, also spins the oil pump.' },
  },
};

export default { PLATE, SOURCES, ...engineDef(C) };
