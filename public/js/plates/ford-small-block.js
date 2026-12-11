/* Ford small-block V8 (Windsor: 221, 260, 289, 302, 351W), full engine exploded. Shop-manual Plate 1-3.
   Drawn as a 302: 4.00 in bore, 3.00 in stroke, 4.38 in bore spacing, 8.206 in deck (sourced). Rod length and every
   other size are in proportion. Geometry comes from the shared engine generator (engine-common.js). */
import { engineDef } from './engine-common.js';
import { ENGINE_JOB, mainsBetweenPins } from './engine-job.js';

const SOURCES = [
  { id: 's1', t: 'Wikipedia: Ford Windsor engine', u: 'https://wikimili.com/en/Ford_Windsor_engine', what: '4.380 in bore spacing; bore, stroke and deck height for 221, 260, 289, 302, 351W; cast-iron block and heads; flat-tappet cam to 1984; firing orders; vehicle applications' },
  { id: 's2', t: 'CarTech: Ford small-block general data and specifications', u: 'https://www.cartechbooks.com/techtips/ford-small-block-general-data-and-specifications', what: 'Rail-style rocker arms on 289-2V/4V from May 2, 1966; screw-in rocker studs on the 289 High Performance; the 351W firing order differs from the 221/260/289/302' },
  { id: 's3', t: 'Ford-Trucks forum: 302 oil pump drive shaft and distributor', u: 'https://www.ford-trucks.com/forums/1237105-302-oil-pump-drive-shaft-aligned-with-distributor.html', what: 'The distributor drives the oil pump through a drive shaft that seats in both (owners, not factory)' },
  { id: 's4', t: 'Ford Performance: 289/302 oil pump drive shaft M-6605-B302', u: 'https://performanceparts.ford.com/part/M-6605-B302', what: 'Separate oil pump shaft listed for 289-302 blocks' },
];

const PLATE = {
  title: 'Ford small-block V8 (Windsor), full engine',
  vehicle: 'Ford small-block V8, 1962 on (drawn as a 302)',
  sub: 'Ford Windsor small-block · 221 to 351W · drawn as a 302 (4.00 × 3.00 in)',
  plate: 'Plate 1-3', section: 'Engine', drawnTo: '4.00 in bore, 3.00 in stroke, 4.38 in bore spacing, 8.206 in deck',
  status: 'draft',
  drawingNote: 'Drawing: bore, stroke, bore spacing and deck height are drawn to the sourced 302 figures; rod length, head, manifold, pan and pump shapes are in proportion, not measured. The distributor is drawn at the front, driving the pump through a shaft; the pump position is drawn, not sourced. Pan sump position varies by vehicle.',
  partNote: 'Names and teardown order follow a standard small-block rebuild. Part numbers are not listed until sourced from a factory parts catalog.',
  facts: [
    ['Bore spacing', '4.380 in', 'sourced', ['s1']],
    ['Bore × stroke', '221: 3.50 × 2.87 · 260: 3.80 × 2.87 · 289: 4.00 × 2.87 · 302: 4.00 × 3.00 · 351W: 4.00 × 3.50 in', 'sourced', ['s1']],
    ['Deck height', '8.206 in for 221 to 302; 9.480 in (1969-70) and 9.503 in (1971 on) for the 351W', 'sourced', ['s1']],
    ['Block and heads', 'Cast iron', 'sourced', ['s1']],
    ['351W differences', 'Deck raised 1.28 in over the 302 for the 3.50 in stroke; 1/2 in head bolts vs 7/16 in on the 289/302', 'sourced', ['s2']],
    ['Cam and lifters', 'Flat-tappet cam on 1962-84 302s; hydraulic lifters on the 1968 302; solid lifters on the 289 High Performance', 'sourced', ['s1']],
    ['Rocker arms', 'Stud-mounted; rail-style rockers on 289-2V/4V from May 2, 1966; screw-in studs on the 289 High Performance', 'sourced', ['s2']],
    ['Firing order', '1-5-4-2-6-3-7-8 (221 to 302); 1-3-7-2-6-5-4-8 on the 351W', 'sourced', ['s1', 's2']],
    ['Oil pump drive', 'Driven by the distributor through a separate drive shaft', 'sourced', ['s3', 's4']],
    ['Main bearings', 'Five drawn', 'draft', []],
    ['Torques and clearances', 'Not transcribed yet. Use the factory specifications for the year and engine.', 'missing', []],
  ],
  job: ENGINE_JOB,
};

const C = {
  layout: 'V8', bore: 4.0, stroke: 3.0, bs: 4.38, rod: 5.09, ch: 1.6, stagger: .94, leftForward: false,
  rockers: 'stud', camDrive: 'chain', dist: 'front', pump: 'front', mains: 5, camY: 4.0, sumpFront: true,
  mainsAt: L => mainsBetweenPins(L, 4.38),
  text: {
    rkL: { name: 'Rocker arms, fulcrums and nuts, left (driver) bank', what: 'Stud-mounted rocker arms. From May 1966 the 289-2V/4V used rail-style rockers.' },
    rkR: { name: 'Rocker arms, fulcrums and nuts, right (passenger) bank', what: 'Stud-mounted rocker arms. From May 1966 the 289-2V/4V used rail-style rockers.' },
    tcov: { name: 'Timing chain cover', what: 'Separate cover over the timing chain. It holds the front crank seal.' },
    pump: { what: 'Gear pump driven by the distributor through its own drive shaft. The pickup draws oil from the sump through a screen.', check: 'Fit a new drive shaft with a new pump. Make sure it seats in the pump before the distributor goes in.' },
  },
};

export default { PLATE, SOURCES, ...engineDef(C) };
