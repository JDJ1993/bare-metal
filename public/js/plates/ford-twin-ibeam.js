/* Ford Twin I-Beam front suspension, driver side: 1965-79 Ford F-100 2WD. Exploded shop-manual plate.
   Geometry in inches. +y up, +z outboard, +x toward the rear of the truck (the front is -x).
   The driver-side beam runs from the driver knuckle to a pivot near the passenger frame rail. Every dimension is proportional, not measured. */
import * as THREE from 'three';
import { V, lathe, sweep, coil, tubeMesh, hexGeo, mesh } from '../core.js';

const SOURCES = [
  { id: 'f1', t: 'Blue Oval Trucks: Ford Twin I-Beam suspension', u: 'https://www.blueovaltrucks.com/tech-articles/ford-twin-i-beam-suspension/', what: 'Two independent front axle beams, radius arms and coil springs. Used on 1965-84 F-100 2WD and 1975-96 F-150 2WD, among others' },
  { id: 'f2', t: "Mac's Motor City Garage: how it works, Ford Twin I-Beam", u: 'https://macsmotorcitygarage.com/how-it-works-ford-twin-i-beam-suspension/', what: 'Introduced 1965 on F-100 to F-350. Offset, overlapping forged beams; radius arms take steering and braking loads; kingpin knuckles on early units' },
  { id: 'f3', t: 'Elgin Industries catalog: Ford truck king pin sets, 1965-83', u: 'https://catalog.elginind.com/chassis/ford-truck/king-pin-sets/263f7a06-4ead-4c08-bdc8-17e81ae1f02f/', what: 'F-100 2WD kingpin sets for 1966-74 and 1975-79 (and later); each includes a thrust washer bearing, bi-metal or nylon bushings' },
  { id: 'f4', t: 'CG Ford Parts: king pin bushing kit, 1965 F-100/F-250 2WD (C5TZ-3111-C)', u: 'https://cgfordparts.com/products/king-pin-bushing-kit-65-f-100-c5tz-3111-c', what: '1965 F-100 and F-250 2WD kingpin kit, one kit per truck' },
  { id: 'f5', t: 'Ford-Trucks.com forum: kingpin removal (1978 F-150)', u: 'https://www.ford-trucks.com/forums/968687-kingpin-removal.html', what: 'Lock pin nut and lock pin, top and bottom caps, drive out the pin (heat if seized). Metal bushings must be honed; nylon need no honing. Forum, not factory' },
  { id: 'f6', t: 'Ford-Trucks.com forum: radius arm and I-beam bushing replacement (1974 F-100)', u: 'https://www.ford-trucks.com/forums/567334-radius-arm-and-i-beam-bushing-replacement.html', what: 'Support the beam, remove shock, spring bottom bolt and pivot bolt; radius arm rear end has a large nut, washer and outer bushing at the frame bracket. Align afterward. Forum, not factory' },
  { id: 'f7', t: 'Ford-Trucks.com forum: front coil spring replacement (1966 F-100)', u: 'https://www.ford-trucks.com/forums/1075589-front-coil-spring-replacement.html', what: 'Spring held at the top by a retainer with two bolts and at the bottom by a cup with one bolt. Forum, not factory' },
];

const PLATE = {
  title: 'Twin I-Beam front suspension, driver side',
  vehicle: '1965-79 Ford F-100 pickup (2WD)',
  sub: '1965-79 Ford F-100 2WD · Twin I-Beam · radius arm · coil spring · kingpin knuckle',
  plate: 'Plate 3-3', section: 'Front suspension', drawnTo: 'Proportions only',
  status: 'draft',
  drawingNote: 'Drawing: layout follows the sourced articles and kits; every dimension is in proportion, not measured. How the radius arm joins the beam is drawn as a bolted joint; that detail was not confirmed from a source.',
  partNote: 'Names follow kingpin kits and owner write-ups for 1965-79 F-100 2WD. Part numbers are not listed until sourced from a factory parts catalog.',
  facts: [
    ['Front suspension', 'Two forged I-beams, each pivoting near the opposite frame rail, located by radius arms, on coil springs', 'sourced', ['f1', 'f2']],
    ['Introduced', '1965 on F-100 through F-350 2WD', 'sourced', ['f2']],
    ['Steering knuckle', 'Kingpin spindles on these years; ball joints came later', 'sourced', ['f2', 'f3']],
    ['Kingpin set', 'Kingpins, bushings (bi-metal or nylon), thrust washer bearing', 'sourced', ['f3']],
    ['Bushing fit', 'Metal bushings are honed to fit; nylon need no honing', 'draft', ['f5']],
    ['Spring retention', 'Top retainer with two bolts, bottom cup with one bolt', 'draft', ['f7']],
    ['Alignment', 'Toe is adjustable; camber is set by bending the beam at a shop', 'draft', ['f5']],
    ['Torques, alignment specs', 'Not transcribed yet. Need the factory F-100 shop manual table', 'missing', []],
  ],
  job: { where: 'Driveway job; machine shop to hone metal bushings', level: 'Advanced',
    time: 'Not estimated yet',
    tools: ['Floor jack and jack stands under the frame', 'Tie rod end puller or pickle fork', 'Punch and hammer for the lock pin', 'Brass drift, torch for a seized kingpin', 'Long sockets and a box wrench for the spring bolts', 'Drift to hold the pivot while swapping bolts', 'Socket set, wrenches, torque wrench', 'Grease gun'],
    safety: ['Take the wheel, hub and brake off first.', 'Support the frame on stands so the beams hang, and hold each beam with a jack before removing the spring or pivot bolt.', 'Heat near brake lines and rubber is a fire risk: pull them clear first.', 'Have the front end aligned after any kingpin, bushing or beam work.'] },
};

const PARTS = [
  { id: 'trecot', name: 'Cotter pin, tie rod end', qty: 1, cls: 'steel', step: 1, ex: [3, 7, 0], what: 'Locks the castle nut on the tie rod ball stud.', check: 'Always fit a new one.' },
  { id: 'trenut', name: 'Castle nut, tie rod end', qty: 1, cls: 'steel', step: 1, ex: [3, 4, 0], what: 'Holds the tie rod ball stud in the spindle arm.', check: 'Torque from the factory table, then advance to the next slot.' },
  { id: 'tre', name: 'Tie rod end and tie rod', qty: 1, cls: 'steel', step: 1, ex: [8, -3, 0], what: 'Links this spindle to the other one.', check: 'Any play means replace. Toe is the only easy alignment setting on these trucks.' },
  { id: 'shock', name: 'Shock absorber', qty: 1, cls: 'dark', step: 2, ex: [10, 5, 0], what: 'Damps spring bounce between the beam and the frame.', check: 'Oily body or no resistance by hand means replace.' },
  { id: 'capU', name: 'Kingpin cap, upper', qty: 1, cls: 'steel', step: 3, ex: [0, 8, 0], what: 'Closes the top of the kingpin bore.', check: 'New caps come in the kit.' },
  { id: 'capL', name: 'Kingpin cap, lower', qty: 1, cls: 'steel', step: 3, ex: [0, -8, 0], what: 'Closes the bottom of the kingpin bore.', check: 'New caps come in the kit.' },
  { id: 'lpnut', name: 'Lock pin nut', qty: 1, cls: 'steel', step: 3, ex: [-6, 0, 0], what: 'Holds the lock pin in the beam eye.', check: 'Soak with penetrant first.' },
  { id: 'lockpin', name: 'Kingpin lock pin', qty: 1, cls: 'steel', step: 3, ex: [6, 0, 0], what: 'Locks the kingpin in the beam eye.', check: 'Drive it out with a punch. A new one comes in the kit.' },
  { id: 'kingpin', name: 'Kingpin', qty: 1, cls: 'steel', step: 4, ex: [0, 13, 0], what: 'Hardened pin the spindle pivots on.', check: 'Drive it out; heat the beam eye if it will not move.' },
  { id: 'thrust', name: 'Thrust bearing', qty: 1, cls: 'steel', step: 4, ex: [0, -5.5, 2.5], what: 'Carries the weight between the beam eye and the lower spindle yoke.', check: 'Comes in the kingpin set. Replace with the pins.' },
  { id: 'spindle', name: 'Spindle and steering arm', qty: 1, cls: 'iron', step: 4, ex: [0, 0, 10], what: 'Forged spindle with the yokes that wrap the beam eye.', check: 'Check the bearing seats, threads and arm.' },
  { id: 'bushU', name: 'Kingpin bushing, upper', qty: 1, cls: 'bronze', step: 5, path: [[4, [0, 0, 10]]], ex: [0, 6.5, 10], what: 'Bushing the kingpin turns in.', check: 'Metal bushings are honed to fit after pressing in; nylon need no honing but wear faster.' },
  { id: 'bushL', name: 'Kingpin bushing, lower', qty: 1, cls: 'bronze', step: 5, path: [[4, [0, 0, 10]]], ex: [0, -6.5, 10], what: 'Bushing the kingpin turns in.', check: 'Line up the grease holes.' },
  { id: 'sprbolt', name: 'Spring lower retainer bolt and cup', qty: 1, cls: 'steel', step: 6, ex: [0, -9, 0], what: 'Holds the bottom of the spring to the beam.', check: 'Reach it with a long socket or a box wrench between the coils.' },
  { id: 'sprret', name: 'Spring upper retainer and bolts', qty: 1, cls: 'steel', step: 6, ex: [0, 9, 0], what: 'Holds the top of the spring in the frame seat.', check: 'Lubricate the bolts well before loosening.' },
  { id: 'spring', name: 'Front coil spring', qty: 1, cls: 'spring', step: 6, ex: [0, 3, -12], what: 'Carries the front of the truck on this beam.', check: 'Lower the beam on the jack to unload it. Compare heights side to side.' },
  { id: 'ranut', name: 'Radius arm rear nut, washer and outer bushing', qty: 1, cls: 'rubber', step: 7, ex: [8, 0, 0], what: 'Clamp the rear end of the radius arm in the frame bracket.', check: 'Replace the bushings as a set.' },
  { id: 'pivot', name: 'Beam pivot bolt and nut', qty: 1, cls: 'steel', step: 8, ex: [-8, 0, 0], what: 'Pins the inner eye of the beam to the frame bracket on the far side.', check: 'Drive it out with a drift; check the eye bushing.' },
  { id: 'rarm', name: 'Radius arm', qty: 1, cls: 'iron', step: 8, ex: [0, -6, 4], what: 'Forged arm that holds the beam fore and aft and takes braking loads.', check: 'Check for bends. Bracket rivets can loosen.' },
  { id: 'beam', name: 'I-beam, driver side', qty: 1, cls: 'iron', step: 8, ex: [0, -10, 0], what: 'Forged beam carrying the driver spindle. It pivots near the passenger frame rail, overlapping the other beam.', check: 'Check the kingpin bore and pivot eye. Camber is corrected by bending, a shop job.' },
];

const STEPS = [
  { t: 'Assembled', d: 'Driver-side Twin I-Beam with the wheel, hub and brake off. Frame on jack stands, beam held by a jack.' },
  { t: 'Disconnect the tie rod end', d: 'Pull the cotter pin, remove the castle nut and pop the stud out of the spindle arm.' },
  { t: 'Remove the shock absorber', d: 'Unbolt the shock from the beam and the frame.' },
  { t: 'Remove the caps and lock pin', d: 'Unscrew the top and bottom kingpin caps. Remove the lock pin nut and drive the lock pin out.' },
  { t: 'Drive out the kingpin', d: 'Drive the kingpin out (heat the beam eye if it is seized) and lift the spindle off, catching the thrust bearing.' },
  { t: 'Replace the bushings', d: 'Press out the old bushings and press in new ones. Hone metal bushings to fit the new pin.' },
  { t: 'Remove the coil spring', d: 'With the beam on a jack, remove the bottom retainer bolt and the top retainer, then lower the beam and lift the spring out.' },
  { t: 'Free the radius arm', d: 'Remove the large nut, washer and outer bushing at the frame bracket.' },
  { t: 'Remove the beam', d: 'Remove the pivot bolt, then lower the beam and work the radius arm out of its bracket. Reassemble in reverse and align.' },
];

/* ---------- geometry (inches) ---------- */
const cyl = (r, a, b, m, seg = 24) => { const d = b.clone().sub(a), o = mesh(new THREE.CylinderGeometry(r, r, d.length(), seg), m); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); o.position.copy(a).addScaledVector(d, .5); return o; };
const cylY = (r, y0, y1, m, seg = 32) => mesh(new THREE.CylinderGeometry(r, r, y1 - y0, seg), m, 0, (y0 + y1) / 2, 0);
const ringY = (ri, ro, y0, y1, m, seg = 40) => mesh(lathe([[ri, y0], [ro, y0], [ro, y1], [ri, y1], [ri, y0]], seg), m);
const PIV = V(0, -.6, -40), SPR = { z: -11, y0: 1.2, y1: 12.5 }, RA = V(30, .5, -13);

function build(m) {
  const G = {}; const add = (id, ...o) => { const g = G[id] || (G[id] = new THREE.Group()); o.forEach(x => g.add(x)); return g; };

  /* beam: kingpin eye, I-section dropping then running inboard to the pivot eye; spring pad on top */
  { const eye = ringY(.5, 1.4, -1.9, 1.9, m.iron, 48);
    const I = [[-1.5, -1.2], [-1.5, 1.2], [-1.15, 1.2], [-1.15, .25], [1.15, .25], [1.15, 1.2], [1.5, 1.2], [1.5, -1.2], [1.15, -1.2], [1.15, -.25], [-1.15, -.25], [-1.15, -1.2]];
    const yA = z => z > -2 ? 0 : z > -8 ? (-(z + 2) / 6) * 1.6 : z > -34 ? -1.6 - Math.sin((-z - 8) / 26 * Math.PI) * .9 : -1.6 + ((-z - 34) / 6) * 1.0;
    const path = []; for (let z = -1.1; z >= -38.6; z -= .5) path.push(V(0, yA(z), z));
    const beam = mesh(sweep(I, path, V(1, 0, 0)), m.iron);
    const pad = mesh(lathe([[0, 0], [2.8, 0], [2.8, .5], [0, .5]], 36), m.iron, 0, SPR.y0 - .7, SPR.z);
    const peye = cyl(1.3, V(-1.6, PIV.y, PIV.z), V(1.6, PIV.y, PIV.z), m.iron, 32);
    const lpBoss = cyl(.5, V(-1.6, .3, -.75), V(1.6, .3, -.75), m.iron, 20);
    const raPad = mesh(new THREE.BoxGeometry(3, 1, 2.6), m.iron, 1.5, -1.7, -6);
    add('beam', eye, beam, pad, peye, lpBoss, raPad); }
  add('pivot', cyl(.42, V(-2.6, PIV.y, PIV.z), V(2.6, PIV.y, PIV.z), m.steel, 18), (() => { const n = mesh(hexGeo(.9, .5), m.steel); n.rotation.z = Math.PI / 2; n.position.set(2.85, PIV.y, PIV.z); return n; })());

  /* radius arm: bolted under the beam, running back and inboard to the frame bracket */
  { const a = V(1.5, -2.6, -6), b = V(RA.x - 1, RA.y, RA.z);
    add('rarm', cyl(.9, a, b, m.iron, 16), mesh(new THREE.BoxGeometry(4, .8, 3), m.iron, 1.5, -2.6, -6),
      ...[[0, -6.9], [3, -5.1]].map(([x, z]) => cyl(.25, V(x, -3.2, z), V(x, -1.0, z), m.steel, 10)),
      cyl(.45, V(RA.x - 1, RA.y, RA.z), V(RA.x + 3.4, RA.y, RA.z), m.steel, 14)); }
  add('ranut', cyl(1.2, V(RA.x + 1.6, RA.y, RA.z), V(RA.x + 2.5, RA.y, RA.z), m.rubber, 24), cyl(1.15, V(RA.x + 2.55, RA.y, RA.z), V(RA.x + 2.7, RA.y, RA.z), m.steel, 24),
    (() => { const n = mesh(hexGeo(1.1, .6), m.steel); n.rotation.z = Math.PI / 2; n.position.set(RA.x + 3.0, RA.y, RA.z); return n; })());

  /* spring between the beam pad and the frame seat, retainers top and bottom */
  add('spring', coil(V(0, SPR.y0, SPR.z), V(0, SPR.y1, SPR.z), 2.6, 6, .38, m.spring));
  add('sprbolt', cylY(.3, SPR.y0 - .4, SPR.y0 + 1.6, m.steel, 14).translateZ(SPR.z), mesh(lathe([[0, 0], [1.2, 0], [1.3, .5], [0, .5]], 28), m.steel, 0, SPR.y0 + 1.1, SPR.z), mesh(hexGeo(.9, .45), m.steel, 0, SPR.y0 + 1.9, SPR.z));
  add('sprret', mesh(new THREE.BoxGeometry(4.6, .35, 1.4), m.steel, 0, SPR.y1 + .3, SPR.z), ...[-1.8, 1.8].map(x => mesh(hexGeo(.7, .4), m.steel, x, SPR.y1 + .7, SPR.z)));

  /* shock: beam to frame */
  { const a = V(-2.6, .6, -5), b = V(-3.2, 13, -13), d = b.clone().sub(a);
    add('shock', cyl(.85, a.clone().addScaledVector(d, .06), a.clone().addScaledVector(d, .58), m.dark), cyl(.27, a.clone().addScaledVector(d, .55), b, m.steel, 12),
      mesh(new THREE.TorusGeometry(.45, .16, 8, 18), m.dark, a.x, a.y, a.z), mesh(new THREE.TorusGeometry(.45, .16, 8, 18), m.dark, b.x, b.y, b.z)); }

  /* kingpin, spindle with yokes and arm, bushings, thrust bearing, caps, lock pin */
  add('kingpin', cylY(.45, -3.9, 3.9, m.steel, 28), ringY(.4, .46, .1, .5, m.dark, 28));
  { const yU = ringY(.58, 1.3, 2.1, 3.6, m.iron, 40), yL = ringY(.58, 1.3, -3.6, -2.1, m.iron, 40);
    const up = mesh(new THREE.BoxGeometry(2.0, 7.2, 1.3), m.iron, 0, 0, 1.6);
    const brU = mesh(new THREE.BoxGeometry(1.8, 1.5, 1.4), m.iron, 0, 2.85, .9), brL = mesh(new THREE.BoxGeometry(1.8, 1.5, 1.4), m.iron, 0, -2.85, .9);
    const sp = mesh(lathe([[0, 2.2], [1.4, 2.2], [1.4, 2.9], [1.05, 3.2], [.86, 4.0], [.86, 6.4], [.64, 6.8], [.62, 8.6], [.5, 8.8], [.5, 9.6], [0, 9.6]], 40), m.steel); sp.rotation.x = Math.PI / 2;
    const arm = tubeMesh([V(.6, -2.9, .2), V(3.0, -3.1, -.4), V(6.0, -3.3, -2.4)], .42, m.iron, 14);
    const armEye = cylY(.7, -3.75, -2.85, m.iron, 24); armEye.position.set(6.2, -3.3, -2.6);
    add('spindle', yU, yL, up, brU, brL, sp, arm, armEye); }
  add('bushU', ringY(.45, .58, 2.15, 3.55, m.bronze, 32));
  add('bushL', ringY(.45, .58, -3.55, -2.15, m.bronze, 32));
  add('thrust', ringY(.46, 1.25, -2.1, -1.92, m.steel, 40), ringY(.62, 1.1, -2.02, -1.98, m.dark, 40));
  add('capU', mesh(lathe([[0, 3.62], [.7, 3.62], [.7, 3.9], [.3, 4.0], [.3, 4.3], [0, 4.3]], 28), m.steel));
  add('capL', mesh(lathe([[0, -3.62], [.7, -3.62], [.7, -3.9], [.3, -4.0], [.3, -4.3], [0, -4.3]], 28), m.steel));
  add('lockpin', cyl(.24, V(-1.9, .3, -.75), V(1.7, .3, -.75), m.steel, 16));
  add('lpnut', (() => { const n = mesh(hexGeo(.75, .35), m.steel); n.rotation.z = Math.PI / 2; n.position.set(2.05, .3, -.75); return n; })());

  /* tie rod end under the spindle arm */
  { const P = V(6.2, -3.3, -2.6);
    add('tre', mesh(lathe([[0, -5.6], [.95, -5.5], [1.05, -4.9], [.8, -4.4], [0, -4.4]], 32), m.steel, P.x, 0, P.z),
      mesh(lathe([[0, -4.4], [.45, -4.4], [.32, -2.8], [.25, -2.4], [.25, -2.0], [0, -2.0]], 24), m.steel, P.x, 0, P.z),
      tubeMesh([V(P.x, -4.95, P.z - .8), V(P.x, -4.95, P.z - 4), V(P.x, -4.95, -30)], .45, m.steel, 14));
    add('trenut', mesh(hexGeo(.75, .4), m.steel, P.x, -2.6, P.z));
    add('trecot', tubeMesh([V(P.x - .8, -2.25, P.z), V(P.x + .7, -2.25, P.z), V(P.x + .9, -2.45, P.z + .2), V(P.x + .7, -2.6, P.z + .4)], .06, m.steel, 6, .2)); }

  /* context: both frame rails, the far pivot bracket, the radius arm bracket and the other beam (ghosted) */
  const ctx = new THREE.Group();
  for (const z of [-14, -46]) ctx.add(mesh(new THREE.BoxGeometry(38, 5, 2.4), m.ghost, 12, 15.5, z));
  ctx.add(mesh(new THREE.BoxGeometry(6, 9, 4), m.ghost, 0, 3.5, PIV.z - 3.5));
  ctx.add(mesh(new THREE.BoxGeometry(4, 9, 3), m.ghost, RA.x + 2, 6, RA.z));
  ctx.add(mesh(new THREE.CylinderGeometry(3.2, 3.2, 1.6, 32, 1, true), m.ghost, 0, SPR.y1 + 1.2, SPR.z));
  { const p = []; for (let z = -44; z <= -6; z += 1) p.push(V(-4, -1.6 - Math.sin((z + 44) / 38 * Math.PI) * .6, z)); ctx.add(mesh(sweep([[-1.4, -1.1], [1.4, -1.1], [1.4, 1.1], [-1.4, 1.1]], p, V(1, 0, 0)), m.ghost)); }
  return { G, ctx };
}

export default {
  PLATE, PARTS, STEPS, SOURCES, build,
  view: { center: [4, 1, -16], dir: [.8, .55, 1] },
  mainAxis: [[0, -10, 0], [0, 10, 0]],
  showAt0: ['spindle', 'beam', 'rarm', 'spring', 'shock', 'tre'],
  axes: [{ a: [0, -14, 0], b: [0, 20, 0] }, { a: [-12, PIV.y, PIV.z], b: [10, PIV.y, PIV.z] }],
};
