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
  { id: 's5', t: '1973 Ford Truck Shop Manual, Part 21-21 (302 CID V-8), pp. 21-21-23, 21-21-32, 21-21-33', u: 'https://archive.org/details/1973-ford-truck-shop-manual-ford-motor-company/page/n1061/mode/1up', what: 'Factory: Fig. 40 crankshaft and five main bearing caps, thrust bearing is No. 3, split lip-type rear seal; crankshaft, bearing, piston and ring specifications; 302 torque limits table. Values are for the 1973 302 truck engine.' },
  { id: 'f66a', t: '1966 Ford Falcon, Fairlane, Mustang Shop Manual, p. 8-109 (general engine specs)', u: 'https://archive.org/details/1966-falcon-shop-manual/page/n403', what: '289: bore and stroke 4.00 x 2.870, compression pressure 130-170 psi, oil capacity 5 qt with filter, oil pressure 35-55 psi hot at 2000 rpm, firing order' },
  { id: 'f66b', t: '1966 Ford Falcon, Fairlane, Mustang Shop Manual, p. 8-111 (crankshaft, cam, bearings)', u: 'https://archive.org/details/1966-falcon-shop-manual/page/n405', what: '289 main and rod bearing clearances, crank end play, cam end play, rod side clearance, rod length' },
  { id: 'f66c', t: '1966 Ford Falcon, Fairlane, Mustang Shop Manual, p. 8-112 (piston, rings, torque limits)', u: 'https://archive.org/details/1966-falcon-shop-manual/page/n406', what: '289 piston clearance, ring gaps, main cap and head bolt torques' },
  { id: 'f66d', t: '1966 Ford Falcon, Fairlane, Mustang Shop Manual, p. 8-113 (torque limits continued)', u: 'https://archive.org/details/1966-falcon-shop-manual/page/n407', what: '289 manifold, flywheel, oil pump, cam sprocket, damper, rod nut torques' },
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
    ['Main bearings', 'Five main bearings; No. 3 is the thrust bearing. Rear seal is a split lip-type seal, undercut side toward the front (1973 302)', 'sourced', ['s5']],
    ['Torques, 1973 302 (ft-lb)', 'Head bolts in 3 steps: 50, 60, then 65-72. Main caps 60-70. Rod nuts 19-24. Intake manifold 23-25. Exhaust manifold 12-16. Oil pump to block 22-32. Pickup tube to pump 10-15. Oil pan 1/4-20: 7-9, 5/16-18: 9-11. Drain plug 15-20. Damper to crank 70-90. Flywheel 75-85. Cam sprocket 40-45. Front cover 12-15. Rocker stud nut 17-23. Valve cover 3-5', 'sourced', ['s5']],
    ['Clearances, 1973 302 (in)', 'Main journal 2.2482-2.2490. Rod journal 2.1228-2.1236. Crank end play .004-.008. Main bearing clearance No. 1 .0001-.0015, others .0005-.0015. Rod bearing clearance allowable .0008-.0026. Piston to bore .0018-.0026. Ring gap: compression .010-.020, oil .015-.055', 'sourced', ['s5']],
    ['289 torques, ft-lb (1966 manual)', 'Oil threads with engine oil. Main caps 60-70. Head bolts in three steps: 50, 60, then 65-70. Rod nuts 19-24 (40-45 on the 289 High Performance). Intake manifold 15-17 then 20-22. Exhaust manifold 13-18. Flywheel 75-85. Damper 70-90. Cam sprocket 40-45. Cam thrust plate 6-9. Oil pump to block 23-28. Front cover 12-15. Water pump 12-15. Rocker cover 3-5. Oil pan 1/4-20 bolts 7-9, 5/16-18 bolts 9-11. Drain plug 15-20.', 'sourced', ['f66c', 'f66d']],
    ['289 clearances (1966 manual)', 'Main bearings .0005-.0015 in desired, .0025 allowable. Rod bearings .0008-.0015 desired, .0026 allowable. Crank end play .004-.008 (wear limit .012). Rod side clearance .010-.020 (wear limit .023). Cam end play .001-.007. Piston to bore .0014-.0022 (289 HP .0030-.0038). Ring gap: top compression .010-.020, oil rail .015-.069.', 'sourced', ['f66b', 'f66c']],
    ['289 checks (1966 manual)', 'Compression 130-170 psi, no more than 20 psi between cylinders. Oil pressure 35-55 psi hot at 2000 rpm. Oil capacity 5.0 qt including the filter.', 'sourced', ['f66a']],
    ['Other years and engines', 'The tables above are printed for the 1966 289 and the 1973 302 truck engine. The 221, 260, 351W and other years have their own tables; check the manual for your engine and year.', 'draft', ['f66c', 's5']],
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
