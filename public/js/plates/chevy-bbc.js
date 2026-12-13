/* Chevrolet big-block V8 (Mark IV, mid-1965 on), full engine exploded. Shop-manual Plate 1-5.
   Drawn as a 454: 4.25 in bore, 4.00 in stroke, 4.84 in bore spacing (sourced). Deck height, rod length and every
   other size are in proportion, not measured. Geometry comes from the shared engine generator (engine-common.js). */
import { engineDef } from './engine-common.js';
import { ENGINE_JOB, mainsBetweenPins } from './engine-job.js';

const SOURCES = [
  { id: 's1', t: 'Wikipedia: Chevrolet big-block engine', u: 'https://en.wikipedia.org/wiki/Chevrolet_big-block_engine', what: 'Mark IV from mid-1965 (396 first in the 1965 Corvette); 4.84 in bore spacing; bore and stroke for 396 (4.094 × 3.760), 402 (396 bored .030), 427 (4.25 bore), 454 (4.25 × 4.00); stud-mounted rockers, inclined ("porcupine") valves; cast-iron block; two- and four-bolt mains by engine; vehicle applications' },
  { id: 's2', t: 'JEGS: engine firing order explained', u: 'https://www.jegs.com/tech-articles/engine-firing-order-explained/', what: 'Chevy small- and big-block V8 firing order 1-8-4-3-6-5-7-2, clockwise distributor rotation' },
];

const PLATE = {
  title: 'Chevrolet big-block V8 (Mark IV), full engine',
  vehicle: 'Chevrolet Mark IV big-block, 1965 on (drawn as a 454)',
  sub: 'Chevrolet Mark IV big-block · 396, 402, 427, 454 · drawn as a 454 (4.25 × 4.00 in)',
  plate: 'Plate 1-5', section: 'Engine', drawnTo: '4.25 in bore, 4.00 in stroke, 4.84 in bore spacing',
  status: 'draft',
  drawingNote: 'Drawing: bore, stroke and bore spacing are drawn to the sourced 454 figures; deck height, rod length, head, manifold, pan and pump shapes are in proportion, not measured. The canted (porcupine) valve layout is not drawn: the heads are simplified. Distributor and oil pump positions are drawn as on the small-block, not sourced for the big-block yet.',
  partNote: 'Names and teardown order follow a standard V8 rebuild. Part numbers are not listed until sourced from a factory parts catalog.',
  facts: [
    ['Introduced', 'Mid-1965; the 396 first appeared in the 1965 Corvette, replacing the 409', 'sourced', ['s1']],
    ['Bore spacing', '4.84 in', 'sourced', ['s1']],
    ['Bore × stroke', '396: 4.094 × 3.760 in · 402: the 396 bored .030 in · 427: 4.25 in bore · 454: 4.25 × 4.00 in', 'sourced', ['s1']],
    ['Valvetrain', 'Pushrod, stud-mounted rocker arms; valves inclined away from the chamber and bore wall ("porcupine" heads). Hydraulic or solid lifters depending on the cam.', 'sourced', ['s1']],
    ['Block and heads', 'Cast-iron block; cast-iron heads, aluminum on the 427 L89 and ZL1 (ZL1 also has an aluminum block)', 'sourced', ['s1']],
    ['Main caps', 'Four-bolt on the 396 L78; two-bolt on the L34, L35, L37, L66 and the 402 LS3. Five main bearings drawn.', 'sourced', ['s1']],
    ['Deck', 'Short-deck 396, 402 and 454; the truck 366 is a tall-deck engine, .4 in taller', 'sourced', ['s1']],
    ['Firing order', '1-8-4-3-6-5-7-2', 'sourced', ['s2']],
    ['Cam drive, oil pump', 'Not sourced yet. Drawn with a timing chain and a pump on the rear main cap, like the small-block.', 'missing', []],
    ['Torques and clearances', 'Not transcribed yet. Use the factory specifications for the year and engine.', 'missing', []],
  ],
  job: ENGINE_JOB,
};

const C = {
  layout: 'V8', bore: 4.25, stroke: 4.0, bs: 4.84, rod: 6.135, ch: 1.645, stagger: 1.0, leftForward: true,
  rockers: 'stud', camDrive: 'chain', dist: 'rear', pump: 'rear', mains: 5, camY: 4.5, headH: 4.0,
  mainsAt: L => mainsBetweenPins(L, 4.84),
  text: {
    rkL: { check: 'Keep every rocker and ball with its own valve. Look for grooved balls and worn rocker tips.' },
    rkR: { check: 'Keep every rocker and ball with its own valve. Check the studs for pulling out of the head.' },
    hdL: { what: 'Big-block head with the valves inclined away from the chamber ("porcupine" layout). Drawn simplified.' },
    hdR: { what: 'Big-block head with the valves inclined away from the chamber ("porcupine" layout). Drawn simplified.' },
    caps: { check: 'Some engines (396 L78) have four-bolt caps. They are numbered and face one way; keep them in order and never swap them.' },
  },
};

export default { PLATE, SOURCES, ...engineDef(C) };
