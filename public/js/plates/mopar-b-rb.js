/* Chrysler B and RB big-block V8 (350 to 440), full engine exploded. Shop-manual Plate 1-7.
   Drawn as a 440 RB: 4.32 in bore, 3.75 in stroke, 4.80 in bore spacing, 10.725 in deck (sourced). Rod length and
   every other size are in proportion. Geometry comes from the shared engine generator (engine-common.js). */
import { engineDef } from './engine-common.js';
import { ENGINE_JOB, mainsBetweenPins } from './engine-job.js';

const SOURCES = [
  { id: 's1', t: 'Wikipedia: Chrysler B engine', u: 'https://en.wikipedia.org/wiki/Chrysler_B_engine', what: 'B from 1958, RB from 1959, to 1978; RB bore center distance 4.8 in; deck 9.98 in (B) and 10.725 in (RB); bore and stroke per engine; stamped-steel shaft-mounted rockers; distributor at the front at 45 degrees; external oil pump at the front driven by the camshaft; vehicle applications' },
  { id: 's2', t: 'JEGS: engine firing order explained', u: 'https://www.jegs.com/tech-articles/engine-firing-order-explained/', what: 'Chrysler big-block B/RB/Hemi (361/383/400/413/426/440) firing order 1-8-4-3-6-5-7-2, counter-clockwise rotation' },
];

const PLATE = {
  title: 'Chrysler B and RB big-block V8, full engine',
  vehicle: 'Chrysler B/RB V8, 1958-78 (drawn as a 440 RB)',
  sub: 'Chrysler big-block · 361, 383, 400 (B) · 413, 426 wedge, 440 (RB) · drawn as a 440 (4.32 × 3.75 in)',
  plate: 'Plate 1-7', section: 'Engine', drawnTo: '4.32 in bore, 3.75 in stroke, 4.80 in bore spacing, 10.725 in deck',
  status: 'draft',
  drawingNote: 'Drawing: bore, stroke, bore spacing and deck height are drawn to the sourced 440 RB figures; rod length, head, manifold, pan and pump shapes are in proportion, not measured. The B (low block) has a 9.98 in deck. The external oil pump is drawn low at the front of the block with its filter; which side is not sourced yet.',
  partNote: 'Names and teardown order follow a standard V8 rebuild. Part numbers are not listed until sourced from a factory parts catalog.',
  facts: [
    ['Years', 'B from 1958, RB from 1959; built to 1978', 'sourced', ['s1']],
    ['Deck', 'B (low block) 9.98 in; RB (raised block) 10.725 in', 'sourced', ['s1']],
    ['Bore spacing', '4.8 in (given for the RB)', 'sourced', ['s1']],
    ['Bore × stroke', 'B: 350 4.06 × 3.375 · 361 4.125 × 3.375 · 383 4.25 × 3.375 · 400 4.342 × 3.375 in. RB: 383 4.031 × 3.75 · 413 4.1875 × 3.75 · 426 wedge 4.25 × 3.75 · 440 4.32 × 3.75 in', 'sourced', ['s1']],
    ['Valvetrain', 'Pushrod; stamped-steel rocker arms on shafts (forged on race versions)', 'sourced', ['s1']],
    ['Distributor', 'At the front of the engine at 45 degrees', 'sourced', ['s1']],
    ['Oil pump', 'External, on the front of the block, driven by the camshaft', 'sourced', ['s1']],
    ['Firing order', '1-8-4-3-6-5-7-2', 'sourced', ['s2']],
    ['Main bearings', 'Five drawn', 'draft', []],
    ['Torques and clearances', 'Not transcribed yet. Use the factory specifications for the year and engine.', 'missing', []],
  ],
  job: ENGINE_JOB,
};

const C = {
  layout: 'V8', bore: 4.32, stroke: 3.75, bs: 4.8, rod: 6.768, ch: 2.08, stagger: 1.0, leftForward: true,
  rockers: 'shaft', camDrive: 'chain', dist: 'front', pump: 'ext', mains: 5, camY: 4.6, headH: 3.9,
  mainsAt: L => mainsBetweenPins(L, 4.8),
  text: {
    dist: { what: 'Fires the plugs in order. It sits at the front of the engine at 45 degrees.' },
    rkL: { what: 'Stamped-steel rocker arms on a shaft bolted to the head.', check: 'Keep the shaft assembly together and note which way the oil holes face before removal.' },
    rkR: { what: 'Stamped-steel rocker arms on a shaft bolted to the head.', check: 'Keep the shaft assembly together and note which way the oil holes face before removal.' },
    pump: { name: 'Oil pump, filter and pickup', step: 7, ex: [-6, -6, -8], what: 'External pump on the front of the block, driven by the camshaft, with the oil filter on it. The pickup in the pan feeds it.', check: 'Check the rotors and cover for scoring. Fit a new filter and gasket.' },
    tcov: { name: 'Timing chain cover', what: 'Cover over the timing chain. It holds the front crank seal.' },
  },
};

export default { PLATE, SOURCES, ...engineDef(C) };
