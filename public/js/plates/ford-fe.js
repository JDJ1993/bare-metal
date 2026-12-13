/* Ford FE big-block V8 (332 to 428), full engine exploded. Shop-manual Plate 1-6.
   Drawn as a 390: 4.05 in bore, 3.785 in stroke, 4.63 in bore spacing, 10.17 in deck (sourced). Rod length and every
   other size are in proportion. Geometry comes from the shared engine generator (engine-common.js). */
import { engineDef } from './engine-common.js';
import { ENGINE_JOB, mainsBetweenPins } from './engine-job.js';

const MAN = 'https://archive.org/details/1973-ford-truck-shop-manual-ford-motor-company/page/n';
const SOURCES = [
  { id: 's1', t: 'Wikipedia: Ford FE engine', u: 'https://en.wikipedia.org/wiki/Ford_FE_engine', what: '1958-76 in cars and light trucks; 4.630 in bore spacing; 10.170 in deck; bore and stroke for 332 to 428; cast-iron block; firing order 1-5-4-2-6-3-7-8 with the right bank numbered 1-4; vehicle applications' },
  { id: 's2', t: '1973 Ford Truck Shop Manual, Part 21-23 (330, 360, 361, 390, 391 V-8), pp. 21-23-03 and 21-23-34', u: MAN + '1095/mode/1up', what: 'Factory: Fig. 2 typical 360/390 and Fig. 3 (distributor at the front of the intake manifold); oil pump specifications; torque limits table including the valve rocker shaft supports. Values are for the 1973 360 and 390 truck engines.' },
  { id: 's3', t: 'JEGS: engine firing order explained', u: 'https://www.jegs.com/tech-articles/engine-firing-order-explained/', what: 'Ford FE V8 (352/360/390/406/427/428) firing order 1-5-4-2-6-3-7-8' },
];

const PLATE = {
  title: 'Ford FE big-block V8, full engine',
  vehicle: 'Ford FE V8, 1958-76 (drawn as a 390)',
  sub: 'Ford FE big-block · 332 to 428 · drawn as a 390 (4.05 × 3.785 in)',
  plate: 'Plate 1-6', section: 'Engine', drawnTo: '4.05 in bore, 3.785 in stroke, 4.63 in bore spacing, 10.17 in deck',
  status: 'draft',
  drawingNote: 'Drawing: bore, stroke, bore spacing and deck height are drawn to the sourced 390 figures; rod length, head, manifold, pan and pump shapes are in proportion, not measured. The FE intake also covers the lifter valley; that is not drawn. The oil pump is drawn under the distributor; its exact position is not sourced.',
  partNote: 'Names and teardown order follow a standard V8 rebuild. Part numbers are not listed until sourced from a factory parts catalog.',
  facts: [
    ['Years', '1958-76 in cars and light trucks', 'sourced', ['s1']],
    ['Bore spacing, deck', '4.630 in bore spacing; 10.170 in deck (crank centerline to block top)', 'sourced', ['s1']],
    ['Bore × stroke', '332: 4.000 × 3.300 · 352: 4.000 × 3.500 · 360: 4.050 × 3.500 · 390: 4.050 × 3.785 · 406: 4.130 × 3.785 · 410: 4.050 × 3.980 · 427: 4.232 × 3.785 · 428: 4.130 × 3.980 in', 'sourced', ['s1']],
    ['Valvetrain', 'Pushrod; rocker arms on shafts bolted to the heads on supports. Most 427s used solid lifters.', 'sourced', ['s2', 's1']],
    ['Distributor', 'At the front of the intake manifold', 'sourced', ['s2']],
    ['Firing order', '1-5-4-2-6-3-7-8; right bank is 1-2-3-4 front to rear', 'sourced', ['s1', 's3']],
    ['Torques, 1973 360/390 (ft-lb)', 'Head bolts in 3 steps: 70, 80, then 80-90. Main caps 95-105. Rocker shaft supports 40-45. Intake manifold 40-45. Exhaust manifold 12-18. Oil pump to block 17-27. Oil pan 8-10. Drain plug 15-25. Damper to crank 70-90. Flywheel 75-85. Water pump 20-25. Cam thrust plate 12-15. Valve cover 4-7.', 'sourced', ['s2']],
    ['Oil pump, 1973 360/390', 'Relief spring 8.7-9.5 lb at 1.560 in. Rotor end clearance .001-.004 in. Outer race to housing .001-.013 in. Drive shaft to housing .0015-.0029 in.', 'sourced', ['s2']],
    ['Main bearings', 'Five drawn', 'draft', []],
    ['Rod nuts, cam sprocket, clearances', 'Not transcribed yet (faint in the scan). Use the factory table for your year.', 'missing', ['s2']],
  ],
  job: ENGINE_JOB,
};

const C = {
  layout: 'V8', bore: 4.05, stroke: 3.785, bs: 4.63, rod: 6.49, ch: 1.79, stagger: .98, leftForward: false,
  rockers: 'shaft', camDrive: 'chain', dist: 'front', pump: 'dist', mains: 5, camY: 4.4, headH: 3.9,
  mainsAt: L => mainsBetweenPins(L, 4.63),
  text: {
    rkL: { what: 'Rocker arms on a shaft, bolted to the head through its supports.', check: 'Keep the shaft assembly together. Check the rocker bores and shaft for wear on the pushrod side.' },
    rkR: { what: 'Rocker arms on a shaft, bolted to the head through its supports.', check: 'Keep the shaft assembly together. Check the rocker bores and shaft for wear on the pushrod side.' },
    tcov: { name: 'Timing chain cover', what: 'Cover over the timing chain. It holds the front crank seal.' },
    pump: { what: 'Gear pump in the pan with its own drive shaft, turned from the distributor. The pickup draws oil from the sump through a screen.', check: 'Clean the screen. Check the 1973 factory clearances: rotor end clearance .001-.004 in.' },
  },
};

export default { PLATE, SOURCES, ...engineDef(C) };
