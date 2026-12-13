/* Chevrolet 216 / 235 overhead-valve inline six ("Stovebolt"), full engine exploded. Shop-manual Plate 1-1.
   Drawn as a 216: 3-1/2 in bore, 3-3/4 in stroke (sourced), four main bearings, babbitt rods with oil dippers.
   Bore spacing, deck height, rod length and every other size are in proportion, not measured.
   Geometry comes from the shared engine generator (engine-common.js). */
import { engineDef } from './engine-common.js';
import { ENGINE_JOB } from './engine-job.js';

const SOURCES = [
  { id: 's1', t: 'Wikipedia: Chevrolet Stovebolt engine (Blue Flame)', u: 'https://www.wikiwand.com/en/articles/Blue_Flame_(engine)', what: '216: 3-1/2 × 3-3/4 in, four-bearing crank, babbitt rods adjusted with shims, dipper (splash) oiling. 235: 3-9/16 × 3-15/16 in, trucks from 1941, Powerglide cars from 1950, full-pressure oiling with shell mains from 1953 (Powerglide), lifter types by year, replaced by the 230 in 1962' },
  { id: 's2', t: 'Curbside Classic: 1951 Chevrolet pickup', u: 'https://curbsideclassic.com/curbside-classics-american/curbside-classic-1951-chevrolet-pickup-americas-and-my-favorite-truck', what: 'The 1951 pickup used the 92 hp 216 cu in OHV six' },
  { id: 's3', t: 'Hagerty: 1954 Chevrolet Series 3100 ½-ton', u: 'https://www.hagerty.com/apps/ValuationTools/1954-Chevrolet-Series_3100-1!2_Ton', what: '1954 3100 engine: 235.5 cu in, 112 hp, one-barrel' },
  { id: 's4', t: 'VCCA forum: what year was the 235 introduced?', u: 'https://vccachat.org/ubbthreads.php/ubb/printthread/Board/5/main/5272/type/thread.html', what: '235 in larger trucks from 1941, Powerglide cars from 1950; standard-shift cars kept the 216 through 1952 (club members)' },
  { id: 's5', t: 'Filling Station: 1937-1962 fiber camshaft timing gear (RW-594)', u: 'https://store.fillingstation.com/detail/RW-594/Chevrolet_19371962_FIBER_CAMSHAFT_TIMING_GEAR.html', what: 'Gear cam drive with a fiber cam gear; fits 1937-62 Chevrolet sixes, 216, 235 and 261' },
  { id: 's6', t: 'Classic Industries: 1947-62 timing gear cover, 6-cylinder (T70803)', u: 'https://www.classicindustries.com/product/T70803.html', what: 'Stamped-steel timing gear cover for 216, 235 and 261 engines' },
  { id: 's7', t: 'Stovebolt forum: 216 oil pump removal', u: 'https://www.stovebolt.com/ubbthreads/ubbthreads.php/topics/1419777/216-oil-pump-removal', what: 'The 216 oil pump sits in a bracket inside the crankcase, held by a tapered setscrew and lock nut, and is driven by the distributor shaft (owners)' },
  { id: 's8', t: 'Stovebolt forum: outside differences of the 216 vs the 235', u: 'https://www.stovebolt.com/ubbthreads/ubbthreads.php/topics/79046/outside-difference-of-216-vs-235', what: 'Tall side cover on early 216/235s, short on later 235s; valve cover on two acorn nuts (early) vs four bolts (later); 216 balancer has crank-handle teeth (owners)' },
  { id: 's9', t: 'Chevs of the 40s: rocker assembly, 216', u: 'https://www.chevsofthe40s.com/detail/11512/Chevrolet_Chevrolet_Rocker_Assembly_216ci.html', what: 'Rocker arms sold as a shaft assembly for the 216' },
  { id: 's10', t: '1942-47 Chevrolet Shop Manual, Section 6 Engine, p. 6-24 (valve train)', u: 'https://chevy.oldcarmanualproject.com/1942_47shop/4247csm624.htm', what: 'Hollow rocker shafts drilled for oil; rockers, springs and shaft supports held by hairpin springs; solid steel pushrods with forged ends; two-piece valve lifters' },
  { id: 's11', t: '1948-51 Chevrolet Truck Shop Manual, pp. 6-47 and 6-48 (engine specifications and torques)', u: 'https://chevy.oldcarmanualproject.com/1948_51truckshop/51ctsm0647.htm', what: 'Factory 1948-51 truck 216 and 235 specifications, clearances and torque wrench table' },
];

const PLATE = {
  title: 'Chevrolet 216 / 235 inline six, full engine',
  vehicle: 'Chevrolet 216 and 235 OHV six, 1937-1962 (drawn as a 216)',
  sub: 'Chevrolet "Stovebolt" six · 216 and 235 cu in · drawn as a 216 (3-1/2 × 3-3/4 in)',
  plate: 'Plate 1-1', section: 'Engine', drawnTo: '3-1/2 in bore, 3-3/4 in stroke',
  status: 'draft',
  drawingNote: 'Drawing: bore and stroke are drawn to the sourced 216 figures; bore spacing, deck height, rod length and every shape are in proportion, not measured. The cam, pushrods, side cover, manifolds and distributor are drawn on one side together; which side each sits on is not checked against a factory print yet.',
  partNote: 'Names follow the 216 and 235 parts sold today (rocker assembly, side cover, timing gear cover, fiber cam gear). Part numbers are not listed until sourced from a factory parts catalog.',
  facts: [
    ['216 bore × stroke', '3-1/2 × 3-3/4 in (216.5 cu in)', 'sourced', ['s1']],
    ['235 bore × stroke', '3-9/16 × 3-15/16 in (235.5 cu in)', 'sourced', ['s1']],
    ['Main bearings', 'Four', 'sourced', ['s1']],
    ['216 rods', 'Babbitt poured into the rod, adjusted with shims between rod and cap', 'sourced', ['s1']],
    ['Oiling', '216: oil trough and rod dippers, not fully pressurized. 235: full pressure with shell mains from 1953 in the Powerglide Blue Flame', 'sourced', ['s1']],
    ['Cam drive', 'Gears, no chain: steel crank gear and a fiber cam gear', 'sourced', ['s5', 's6']],
    ['Rocker arms', 'On hollow shafts drilled for oil; rockers, springs and supports held in order by hairpin springs (1942-47 factory manual)', 'sourced', ['s9', 's10']],
    ['Pushrods and lifters', 'Solid steel pushrods with forged ends; two-piece lifters (1942-47 factory manual)', 'sourced', ['s10']],
    ['Lifters', 'Hydraulic with Powerglide from 1950; solid with the manual 3-speed in 1953; all car 235s hydraulic from 1956; some trucks kept solid lifters through 1962', 'sourced', ['s1']],
    ['Oil pump', 'Inside the crankcase on a bracket, held by a tapered setscrew, driven by the distributor shaft', 'sourced', ['s7']],
    ['1951 ½-ton', '216, 92 hp', 'sourced', ['s2']],
    ['Torques, 1948-51 trucks', 'Head bolts 70-80 ft-lb. Rocker shaft supports 25-30. Rod nuts 40-50 and main cap bolts 100-110 (oiled threads). Flywheel 50-65. Clutch housing 45-55. Manifold center clamps 15-20, end clamps 25-30. Oil pan flange 6-7.5, pan corner bolts 12.5-15. Timing cover, pushrod cover and oil distributor cover 6-7.5. Water pump 25-30. Fuel pump 15-20. Spark plugs 20-25 (1949-51).', 'sourced', ['s11']],
    ['Bearing clearances, 1948-51 trucks', 'Mains: selective fit, undersizes .002/.010/.020/.030. Crank end play .003-.009 in, thrust on rear intermediate. Rods: babbitt, selective fit; rod to crankpin clearance checked at the upper half of the bearing .004-.012 in; rod journal 2.311-2.312 in. Cam bearings .002-.004 in, cam end play .001-.005 in.', 'sourced', ['s11']],
    ['Pistons and rings, 1948-51 trucks', 'Skirt clearance: .0015 in feeler passes, .003 in holds. Ring gap .005-.015 in. Compression ring groove clearance .0015-.003 in, oil ring .002-.0035 in. Pin .8645-.8650 in, thumb push fit.', 'sourced', ['s11']],
    ['Valves, 1948-51 trucks', 'Lash (hot): intake .006-.008 in, exhaust .013-.015 in (heavy duty .010/.020). Intake seat 30°; exhaust seat 45° (1950-51). Stem to guide: intake .001-.003, exhaust .002-.004 in. Spring free length 2-1/8 in, 124-140 lb at 1-1/2 in.', 'sourced', ['s11']],
    ['Tune-up, 1948-51 trucks', 'Firing order 1-5-3-6-2-4. Points .018 in (new .022). Plugs AC 44-5 Com., gap .035 in (1949-51). Idle 450-500 rpm; vacuum 17-21 in. Oil pressure 14 lb at 2000 rpm. Compression 6.6:1 (216), 6.7:1 (235).', 'sourced', ['s11']],
    ['Timing gears', 'Backlash .003-.005 in with the 216 Bakelite-and-fabric cam gear (.004-.006 aluminum, 235). Crank gear 27 teeth, cam gear 54.', 'sourced', ['s11']],
    ['Other years', 'Values above are for 1948-51 trucks. Check the factory manual for your year before using them on a later 235.', 'sourced', ['s11']],
  ],
  job: ENGINE_JOB,
};

const BS = 4.1; // proportional, not sourced
const C = {
  layout: 'I6', bore: 3.5, stroke: 3.75, bs: BS, rod: 6.6, ch: 1.6, stagger: 0,
  rockers: 'shaft', camDrive: 'gear', dist: 'side', pump: 'dist', mains: 4, dippers: true, headH: 3.4,
  mainsAt: L => { const p = L.pins.map(q => q.x); return [p[0] - BS / 2, (p[1] + p[2]) / 2, (p[3] + p[4]) / 2, p[5] + BS / 2]; },
  text: {
    rk: { name: 'Rocker shaft assembly', what: 'Twelve rocker arms on one shaft, on stands bolted to the head.', check: 'Keep the assembly together. The rockers, springs and supports are held in order by hairpin springs; check the shaft for wear under each rocker and clear its oil holes.' },
    pr: { what: 'Solid steel rods with forged ends that carry the cam lift up to the rockers.' },
    vc: { check: 'Early engines hold it with two acorn nuts on top; later 235s use four bolts into the head. Fit a new gasket.' },
    side: { check: 'Early 216 and 235 covers are tall and wrap up around the spark plugs; later 235 covers are short. Fit a new gasket.' },
    lf: { name: 'Valve lifters', what: 'Followers riding on the cam lobes. Early lifters are two-piece; solid or hydraulic depends on year and transmission.' },
    tset: { name: 'Timing gears (steel crank gear, fiber cam gear)', what: 'The crank gear meshes directly with the larger fiber cam gear. There is no chain.', check: 'Line up the marks on both gears. A chipped or cracked fiber gear means replace it; the cam gear is pressed on the cam.' },
    tcov: { name: 'Timing gear cover', what: 'Stamped-steel cover over the timing gears. It holds the front crank seal.' },
    bal: { name: 'Harmonic balancer', check: 'The 216 balancer has teeth for the hand crank. Pull it with a bolt-on puller only.' },
    pump: { name: 'Oil pump', what: 'Sits in a bracket inside the crankcase and is driven by the distributor shaft.', check: 'Leave the bracket bolts alone: loosen the lock nut and back out the tapered setscrew, and the pump slips out. Line it up with the distributor shaft on reassembly.' },
    pis: { name: 'Piston and rod assemblies', what: 'Pistons, pins and rods. On the 216 the bearing is babbitt poured into the rod, and a dipper on each cap scoops oil from the trough.', check: 'Keep the shims with their own rod and cap. Babbitt rods are rebabbitted or swapped for insert rods by a machine shop.' },
    caps: { name: 'Main bearing caps (four)' },
    crank: { check: 'Measure every journal for size, taper and out-of-round. Four main journals on this engine.' },
  },
};

export default { PLATE, SOURCES, ...engineDef(C) };
