/* Chevrolet small-block V8 (first generation, 1955 on), full engine exploded. Shop-manual Plate 1-2.
   Drawn as a 350: 4.00 in bore, 3.48 in stroke, 4.40 in bore spacing (sourced). Deck height, rod length and every other
   size are in proportion, not measured. Geometry comes from the shared engine generator (engine-common.js). */
import { engineDef } from './engine-common.js';
import { ENGINE_JOB, mainsBetweenPins } from './engine-job.js';

const SOURCES = [
  { id: 's1', t: 'Wikipedia: Chevrolet small-block engine (first and second generation)', u: 'https://www.wikiwand.com/en/GM_small-block_engine', what: 'Introduced for 1955; 4.4 in bore spacing; bore and stroke for 265, 283, 302, 307, 327, 350, 400; hydraulic lifters, stud-mounted ball rockers, chain cam drive; firing order 1-8-4-3-6-5-7-2; vehicle applications' },
  { id: 's2', t: "Rick's Camaros: oil pump and pan installation", u: 'https://www.rickscamaros.com/pit-stop-blog/oil-pump-pan-installation/', what: 'Oil pump mounts to the rear main bearing cap and is driven by an extension shaft from the distributor driveshaft' },
  { id: 's3', t: 'JEGS: rear main seal adapter, 1955-1985 crank in a 1986-2002 block', u: 'https://www.jegs.com/i/jegs-555-502501-rear-main-seal-adapter-fits-1986-2002-small-block-chevy-engine-when-using-a-1955-1985-early-style-crankshaft-1986-2002-oil-pan', what: '1955-1985 small-blocks use a two-piece rear main seal' },
];

const PLATE = {
  title: 'Chevrolet small-block V8, full engine',
  vehicle: 'Chevrolet small-block V8, 1955 on (drawn as a 350)',
  sub: 'Chevrolet small-block V8 · 265 to 400 cu in · drawn as a 350 (4.00 × 3.48 in)',
  plate: 'Plate 1-2', section: 'Engine', drawnTo: '4.00 in bore, 3.48 in stroke, 4.40 in bore spacing',
  status: 'draft',
  drawingNote: 'Drawing: bore, stroke and bore spacing are drawn to the sourced figures for a 350; deck height, rod length, head, manifold, pan and pump shapes are in proportion, not measured. Pan sump position varies by car and truck; it is drawn at the rear.',
  partNote: 'Names and teardown order follow a standard small-block rebuild. Part numbers are not listed until sourced from a factory parts catalog.',
  facts: [
    ['Introduced', 'Late 1954 production for the 1955 model year (265 cu in)', 'sourced', ['s1']],
    ['Bore spacing', '4.40 in, shared by every first-generation small-block', 'sourced', ['s1']],
    ['Bore × stroke', '265: 3.750 × 3.00 · 283: 3.875 × 3.00 · 302: 4.00 × 3.00 · 307: 3.875 × 3.25 · 327: 4.00 × 3.25 · 350: 4.00 × 3.48 · 400: 4.125 × 3.75 in', 'sourced', ['s1']],
    ['Valvetrain', 'Pushrod, hydraulic lifters, stud-mounted ball-pivot rocker arms', 'sourced', ['s1']],
    ['Cam drive', 'Timing chain', 'sourced', ['s1']],
    ['Firing order', '1-8-4-3-6-5-7-2', 'sourced', ['s1']],
    ['Oil pump', 'Bolted to the rear main cap, driven from the distributor through an extension shaft', 'sourced', ['s2']],
    ['Rear main seal', 'Two-piece on 1955-1985 engines', 'sourced', ['s3']],
    ['Main caps', 'Two-bolt; four-bolt caps on some blocks. Five main bearings drawn.', 'draft', ['s1']],
    ['Torques and clearances', 'Not transcribed yet. Use the factory specifications for the year and engine.', 'missing', []],
  ],
  job: ENGINE_JOB,
};

const C = {
  layout: 'V8', bore: 4.0, stroke: 3.48, bs: 4.4, rod: 5.7, ch: 1.56, stagger: .94, leftForward: true,
  rockers: 'stud', camDrive: 'chain', dist: 'rear', pump: 'rear', mains: 5, camY: 4.1,
  mainsAt: L => mainsBetweenPins(L, 4.4),
  text: {
    rkL: { check: 'Keep every rocker and ball with its own valve. Look for grooved balls and worn rocker tips.' },
    rkR: { check: 'Keep every rocker and ball with its own valve. Check the studs for pulling out of the head.' },
    lfL: { name: 'Hydraulic lifters, left (driver) bank' }, lfR: { name: 'Hydraulic lifters, right (passenger) bank' },
    crank: { check: 'Measure every journal for size, taper and out-of-round. The rear main seal is two-piece on 1955-85 engines: replace both halves.' },
  },
};

export default { PLATE, SOURCES, ...engineDef(C) };
