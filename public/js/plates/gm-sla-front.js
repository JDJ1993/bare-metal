/* GM coil-spring short/long-arm (A-arm) front suspension, driver side: 1963-72 Chevrolet C10 2WD. Exploded shop-manual plate.
   Geometry in inches. +y up, +z outboard, +x toward the rear of the truck (the front is -x).
   Every dimension is proportional, not measured. Arm angles, spring length and the shock position are drawn to read clearly. */
import * as THREE from 'three';
import { V, lathe, coil, tubeMesh, hexGeo, mesh } from '../core.js';

const SOURCES = [
  { id: 'g1', t: 'CJ Pony Parts: control arm cross shaft kit, upper and lower, Chevrolet C10 1963-1972', u: 'https://www.cjponyparts.com/control-arm-cross-shaft-kit-upper-and-lower-chevrolet-c10-1963-1972/p/CACSK1/', what: 'Fitment 1963-72 C10. One upper and one lower cross shaft per side; the bushings live in the shafts and wear causes wandering; align after install' },
  { id: 'g2', t: 'CJ Pony Parts: how to replace the front coil springs on a 1963-1987 Chevy or GMC truck', u: 'https://www.cjponyparts.com/resources/1963-1987-chevy-gmc-truck-front-coil-spring-install', what: 'Procedure and tools: support the lower arm, remove shock and sway bar link, split the tie rod end and upper ball joint, lower the arm to unload the spring. Spring end indexes in a slot in the lower arm. Safety warnings on stored spring energy' },
  { id: 'g3', t: 'In The Garage Media: how to rebuild control arms on a 1967-72 Chevy truck or Suburban', u: 'https://inthegaragemedia.com/how-to-rebuild-control-arms-on-a-67-72-chevy-truck-or-suburban/', what: 'No rubber bushings: cross shafts thread into the arms through end caps. Lower ball joint presses in; upper ball joint is riveted from the factory and bolts in when replaced. Lower arm held by two U-bolts, upper arm by two nuts with alignment shims. Upper arm bumper' },
  { id: 'g4', t: 'Switch Suspension: 1960-1962 C-10 front torsion bar delete kit', u: 'https://switchsuspension.com/gmc-c-10-1960-1962-velaworks-front-torsion-bar-delete-diy-slam-kit', what: '1960-62 C10s used front torsion bars, so this coil-spring plate starts at 1963' },
];

const PLATE = {
  title: 'Coil-spring A-arm front suspension, driver side',
  vehicle: '1963-72 Chevrolet C10 pickup (2WD)',
  sub: '1963-72 Chevrolet C10 2WD · short/long control arms · coil spring on the lower arm · ball joints',
  plate: 'Plate 3-2', section: 'Front suspension', drawnTo: 'Proportions only',
  status: 'draft',
  drawingNote: 'Drawing: part names and layout follow the sourced rebuild articles and kits. Every dimension is in proportion, not measured. The shock is drawn on the lower arm behind the spring; its exact mount was not confirmed from a source.',
  partNote: 'Names follow the parts sold for 1963-72 C10s. Part numbers are not listed until sourced from a factory parts catalog.',
  facts: [
    ['Front suspension', 'Independent, upper and lower control arms with a coil spring between the lower arm and the frame', 'sourced', ['g2', 'g3']],
    ['Years', 'Coil springs from 1963. 1960-62 C10s used front torsion bars (not this plate)', 'sourced', ['g4', 'g1']],
    ['Arm pivots', 'Threaded cross shafts with end caps, no rubber bushings', 'sourced', ['g1', 'g3']],
    ['Ball joints', 'Lower presses into the arm. Upper is riveted from the factory, bolted when replaced', 'sourced', ['g3']],
    ['Mounting', 'Lower arm held by two U-bolts; upper arm by two nuts with alignment shims (1967-72)', 'sourced', ['g3']],
    ['Spring seat', 'Spring end indexes in a slot in the lower arm', 'sourced', ['g2']],
    ['Torques, alignment specs', 'Not transcribed yet. Need the factory C10 shop manual table', 'missing', []],
  ],
  job: { where: 'Driveway job with a spring compressor; press for the lower ball joint', level: 'Advanced',
    time: '2-3 hours per side for a spring swap (CJ Pony); longer for arms',
    tools: ['Floor jack and jack stands, wheel chocks', 'Coil spring compressor approved for this truck', 'Tie rod end puller or pickle fork', 'Ball joint separator', 'Socket set and wrenches, torque wrench', 'Large sockets for the cross shaft end caps', 'Drill and grinder for the upper ball joint rivets', 'Press for the lower ball joint', 'New cotter pins'],
    safety: ['The coil spring stores a lot of energy. Keep the lower arm on a jack and the spring restrained before splitting any ball joint (CJ Pony).', 'Never rely on a floor jack alone to hold a compressed spring.', 'Hang the brake caliper or backing plate by wire, not by its hose.', 'Note shim positions before removing the upper arm, and have the front end aligned afterward.'] },
};

const PARTS = [
  { id: 'trecot', name: 'Cotter pin, tie rod end', qty: 1, cls: 'steel', step: 1, ex: [3, 7, 0], what: 'Locks the castle nut on the tie rod ball stud.', check: 'Always fit a new one.' },
  { id: 'trenut', name: 'Castle nut, tie rod end', qty: 1, cls: 'steel', step: 1, ex: [3, 4, 0], what: 'Holds the tie rod ball stud in the steering arm.', check: 'Leave it on a few turns while you pop the taper loose.' },
  { id: 'tre', name: 'Tie rod end and tie rod', qty: 1, cls: 'steel', step: 1, ex: [8, -3, 0], what: 'Links this knuckle to the steering linkage.', check: 'Any play in the ball means replace. Count threads showing so toe stays close.' },
  { id: 'shock', name: 'Shock absorber', qty: 1, cls: 'dark', step: 2, ex: [11, 0, 0], what: 'Damps spring bounce.', check: 'Oily body or no resistance by hand means replace. Mount position drawn proportional.' },
  { id: 'ubjcot', name: 'Cotter pin, upper ball joint', qty: 1, cls: 'steel', step: 3, ex: [0, 9, 0], what: 'Locks the upper ball joint nut.', check: 'Fit a new one.' },
  { id: 'ubjnut', name: 'Castle nut, upper ball joint', qty: 1, cls: 'steel', step: 3, ex: [0, 6, 0], what: 'Clamps the upper ball stud into the knuckle.', check: 'Back it off a few turns and leave it on until the stud is split loose.' },
  { id: 'spring', name: 'Front coil spring', qty: 1, cls: 'spring', step: 4, ex: [-16, -3, 0], what: 'Carries the front of the truck. Sits in a seat on the lower arm and a pocket in the frame.', check: 'Compare free height side to side; sagged springs change alignment. Index the end in the lower arm slot when refitting.' },
  { id: 'lbjcot', name: 'Cotter pin, lower ball joint', qty: 1, cls: 'steel', step: 5, ex: [0, -9, 0], what: 'Locks the lower ball joint nut.', check: 'Fit a new one.' },
  { id: 'lbjnut', name: 'Castle nut, lower ball joint', qty: 1, cls: 'steel', step: 5, ex: [0, -6, 0], what: 'Clamps the lower ball stud into the knuckle.', check: 'Torque from the factory table, then align the next slot for the cotter pin.' },
  { id: 'knuckle', name: 'Steering knuckle and spindle', qty: 1, cls: 'iron', step: 5, ex: [0, 0, 12], what: 'Carries the hub and brake and pivots on the two ball joints.', check: 'Check the bearing seats, threads and ball stud tapers.' },
  { id: 'uanut', name: 'Upper arm nuts', qty: 2, cls: 'steel', step: 6, ex: [0, 3.5, -6], what: 'Hold the upper cross shaft to the frame studs.', check: 'Soak with penetrant.' },
  { id: 'shims', name: 'Alignment shims', qty: 'as req.', cls: 'steel', step: 6, ex: [0, 6, -8], what: 'Packs between the cross shaft and the frame that set caster and camber.', check: 'Note which pack came off which stud and put them back the same way.' },
  { id: 'uarm', name: 'Upper control arm', qty: 1, cls: 'iron', step: 6, ex: [0, 8, -2], what: 'Short upper arm that holds the top of the knuckle.', check: 'Check for bends and worn cross shaft ends.' },
  { id: 'bumper', name: 'Upper arm bumper', qty: 1, cls: 'rubber', step: 6, path: [[6, [0, 8, -2]]], ex: [0, 8, -2], rideStep: 6, what: 'Rubber stop that limits travel.', check: 'Replace if cracked or missing.' },
  { id: 'ubj', name: 'Upper ball joint', qty: 1, cls: 'steel', step: 7, path: [[6, [0, 8, -2]]], ex: [0, 12, 3], what: 'Pivot at the top of the knuckle.', check: 'Factory joint is riveted: drill the rivets and bolt the new joint in.' },
  { id: 'ushaft', name: 'Upper cross shaft and end caps', qty: 1, cls: 'steel', step: 7, path: [[6, [0, 8, -2]]], ex: [0, 11, -8], what: 'Shaft the upper arm pivots on. Bushings thread into the arm.', check: 'Play or squeaks mean replace as a kit.' },
  { id: 'ubolt', name: 'Lower arm U-bolts and nuts', qty: 2, cls: 'steel', step: 8, ex: [0, -6, -4], what: 'Clamp the lower cross shaft to the crossmember.', check: 'Support the arm before loosening.' },
  { id: 'larm', name: 'Lower control arm', qty: 1, cls: 'iron', step: 8, ex: [0, -9, 4], what: 'Long lower arm that carries the spring and the bottom of the knuckle.', check: 'Check the spring seat and the ball joint bore.' },
  { id: 'lbj', name: 'Lower ball joint', qty: 1, cls: 'steel', step: 9, path: [[8, [0, -9, 4]]], ex: [0, -12, 9], what: 'Load-carrying pivot at the bottom of the knuckle.', check: 'Pressed in: press out and press the new one in.' },
  { id: 'lshaft', name: 'Lower cross shaft and end caps', qty: 1, cls: 'steel', step: 9, path: [[8, [0, -9, 4]]], ex: [0, -14, -4], what: 'Shaft the lower arm pivots on.', check: 'Replace with the upper shaft as a kit.' },
];

const STEPS = [
  { t: 'Assembled', d: 'Driver-side front corner with the wheel, drum or rotor and brake already off. Frame on jack stands, lower arm held by a floor jack.' },
  { t: 'Disconnect the tie rod end', d: 'Pull the cotter pin, back the nut off a few turns and pop the stud loose with a puller or pickle fork.' },
  { t: 'Remove the shock absorber', d: 'With the arm supported, unbolt the shock at both ends. Disconnect the sway bar link here if the truck has one.' },
  { t: 'Split the upper ball joint', d: 'Pull the cotter pin, loosen the castle nut and break the taper with a separator. Keep the spring restrained.' },
  { t: 'Remove the coil spring', d: 'Slowly lower the jack under the lower arm (with a spring compressor fitted) until the spring is unloaded, then lift it out.' },
  { t: 'Remove the knuckle', d: 'Remove the lower ball joint nut, break the taper and lift the knuckle off.' },
  { t: 'Remove the upper arm', d: 'Remove the two nuts and note the shim packs, then lift the arm off the frame studs.' },
  { t: 'Rebuild the upper arm', d: 'Drill out the upper ball joint rivets and bolt in the new joint. Unthread the end caps and fit a new cross shaft.' },
  { t: 'Remove the lower arm', d: 'Remove the two U-bolts and lower the arm out of the crossmember.' },
  { t: 'Rebuild the lower arm', d: 'Press out the lower ball joint and press in the new one. Fit a new cross shaft. Reassemble in reverse and align.' },
];

/* ---------- geometry (inches) ---------- */
const cyl = (r, a, b, m, seg = 24) => { const d = b.clone().sub(a), o = mesh(new THREE.CylinderGeometry(r, r, d.length(), seg), m); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); o.position.copy(a).addScaledVector(d, .5); return o; };
const bar = (a, b, w, h, m) => { const d = b.clone().sub(a), o = mesh(new THREE.BoxGeometry(w, d.length(), h), m); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); o.position.copy(a).addScaledVector(d, .5); return o; };
const ringY = (ri, ro, y0, y1, m, seg = 40) => mesh(lathe([[ri, y0], [ro, y0], [ro, y1], [ri, y1], [ri, y0]], seg), m);
const castle = (m, x, y, z, flip = 1) => { const g = new THREE.Group(); g.add(mesh(hexGeo(.85, .45), m, 0, 0, 0)); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; g.add(mesh(new THREE.BoxGeometry(.22, .24, .22), m, Math.cos(a) * .36, .32 * flip, Math.sin(a) * .36)); } g.position.set(x, y, z); return g; };
const cotter = (m, x, y, z) => tubeMesh([V(x - .8, y, z), V(x + .7, y, z), V(x + .9, y - .2, z + .2), V(x + .7, y - .35, z + .4)], .06, m, 6, .2);

const UBJ = V(0, 6.2, -1.0), LBJ = V(0, -5.2, -.8);
const UP = { y: 9.5, z: -8 }, LP = { y: -4.2, z: -17 }, SPR = { z: -11.5, y0: -4.4, y1: 8.6 };

function build(m) {
  const G = {}; const add = (id, ...o) => { const g = G[id] || (G[id] = new THREE.Group()); o.forEach(x => g.add(x)); return g; };

  /* knuckle: upright with ball stud bosses, spindle outboard, steering arm to the rear */
  { const up = bar(V(0, -4.6, .2), V(0, 5.6, -.2), 2.4, 1.6, m.iron);
    const bU = ringY(0, 1.0, 5.2, 5.9, m.iron, 28); bU.position.z = -1.0;
    const bL = ringY(0, 1.1, -5.0, -4.2, m.iron, 28); bL.position.z = -.8;
    const spindle = mesh(lathe([[0, .8], [1.5, .8], [1.5, 1.6], [1.15, 1.9], [.9, 2.8], [.9, 5.6], [.68, 6.0], [.66, 8.0], [.52, 8.2], [.52, 9.2], [0, 9.2]], 40), m.steel); spindle.rotation.x = Math.PI / 2;
    const arm = tubeMesh([V(.6, -3.6, 0), V(3.5, -3.9, -.4), V(6.4, -4.1, -1.8)], .45, m.iron, 14);
    const eye = ringY(0, .75, -4.6, -3.7, m.iron, 24); eye.position.set(6.6, 0, -2.0);
    add('knuckle', up, bU, bL, spindle, arm, eye); }

  /* upper arm: two forged legs from the ball joint to the cross shaft, with the bumper */
  { const f = V(-3.6, UP.y, UP.z), r = V(3.6, UP.y, UP.z), j = V(0, UBJ.y + .3, UBJ.z - .3);
    add('uarm', bar(j, f, 1.1, .7, m.iron), bar(j, r, 1.1, .7, m.iron), bar(V(-2.6, UP.y - .1, UP.z + 1), V(2.6, UP.y - .1, UP.z + 1), .8, .6, m.iron),
      mesh(new THREE.BoxGeometry(2.4, .4, 2.2), m.iron, 0, UBJ.y + .45, UBJ.z - .4));
    add('bumper', mesh(lathe([[0, 0], [.7, 0], [.6, .7], [.3, 1.1], [0, 1.15]], 20), m.rubber, 0, UP.y - 1.9, UP.z + 2.2).rotateX(Math.PI)); }
  add('ubj', mesh(lathe([[0, -.6], [.5, -.6], [.5, -.1], [.95, -.1], [.95, .55], [1.3, .55], [1.3, .75], [0, .8]], 28), m.steel, UBJ.x, UBJ.y, UBJ.z),
    ...[[-.9, -.9], [.9, -.9], [-.9, .9], [.9, .9]].map(([dx, dz]) => mesh(new THREE.CylinderGeometry(.16, .16, .6, 10), m.steel, dx, UBJ.y + .85, UBJ.z - .4 + dz)));
  add('ushaft', cyl(.38, V(-5.2, UP.y, UP.z), V(5.2, UP.y, UP.z), m.steel, 20),
    ...[-3.6, 3.6].map(x => cyl(.75, V(x - .45, UP.y, UP.z), V(x + .45, UP.y, UP.z), m.steel, 6)));
  add('uanut', ...[-1.6, 1.6].map(x => { const n = mesh(hexGeo(.75, .5), m.steel, x, UP.y + .55, UP.z - 1.2); return n; }));
  add('shims', ...[-1.6, 1.6].flatMap(x => [0, 1, 2].map(k => mesh(new THREE.BoxGeometry(1.6, .06, 1.2), m.steel, x, UP.y + 1.0 + k * .1, UP.z - 1.2))));
  add('ubjnut', castle(m.steel, UBJ.x, UBJ.y - 1.15, UBJ.z, -1));
  add('ubjcot', cotter(m.steel, UBJ.x, UBJ.y - 1.55, UBJ.z));

  /* lower arm: wide stamped arm with the spring seat, legs to the cross shaft */
  { const j = V(0, LBJ.y - .2, LBJ.z), f = V(-5.5, LP.y, LP.z), r = V(5.5, LP.y, LP.z), s = V(0, SPR.y0 - .3, SPR.z);
    add('larm', bar(j, f, 1.6, .9, m.iron), bar(j, r, 1.6, .9, m.iron), bar(V(-4.5, LP.y, LP.z + 1.2), V(4.5, LP.y, LP.z + 1.2), 1.2, .8, m.iron),
      mesh(lathe([[0, -.35], [3.0, -.35], [3.1, .3], [2.7, .3], [2.6, -.1], [0, -.1]], 40), m.iron, s.x, s.y, s.z),
      bar(s, f, 1.0, .6, m.iron), bar(s, r, 1.0, .6, m.iron),
      mesh(new THREE.BoxGeometry(1.6, .6, 1.6), m.iron, 3.2, LBJ.y + .2, SPR.z + 4.2)); }
  add('lbj', mesh(lathe([[0, -.9], [1.2, -.9], [1.2, -.6], [1.0, -.6], [1.0, .2], [.5, .5], [.42, 1.0], [0, 1.05]], 28), m.steel, LBJ.x, LBJ.y - .4, LBJ.z));
  add('lshaft', cyl(.42, V(-7, LP.y, LP.z), V(7, LP.y, LP.z), m.steel, 20),
    ...[-5.5, 5.5].map(x => cyl(.85, V(x - .5, LP.y, LP.z), V(x + .5, LP.y, LP.z), m.steel, 6)));
  add('ubolt', ...[-3, 3].map(x => tubeMesh([V(x, LP.y + 1.6, LP.z - .9), V(x, LP.y - .2, LP.z - .9), V(x, LP.y - .7, LP.z), V(x, LP.y - .2, LP.z + .9), V(x, LP.y + 1.6, LP.z + .9)], .2, m.steel, 10, .2)),
    ...[-3, 3].flatMap(x => [-.9, .9].map(dz => mesh(hexGeo(.6, .4), m.steel, x, LP.y + 1.9, LP.z + dz))));
  add('lbjnut', castle(m.steel, LBJ.x, LBJ.y + 1.0, LBJ.z, 1));
  add('lbjcot', cotter(m.steel, LBJ.x, LBJ.y + 1.45, LBJ.z));

  /* coil spring between the lower arm seat and the frame pocket */
  { const c = coil(V(0, SPR.y0, SPR.z), V(0, SPR.y1, SPR.z), 2.55, 6.5, .34, m.spring); add('spring', c); }
  /* shock: lower arm bracket to frame, drawn behind the spring */
  { const a = V(3.2, LBJ.y + .6, SPR.z + 4.2), b = V(4.2, 11, SPR.z + 1.2);
    const d = b.clone().sub(a);
    add('shock', cyl(.85, a.clone().addScaledVector(d, .08), a.clone().addScaledVector(d, .6), m.dark), cyl(.28, a.clone().addScaledVector(d, .55), b, m.steel, 12),
      mesh(new THREE.TorusGeometry(.45, .16, 8, 18), m.dark, a.x, a.y, a.z), mesh(new THREE.TorusGeometry(.45, .16, 8, 18), m.dark, b.x, b.y, b.z)); }

  /* tie rod end under the steering arm */
  { const P = V(6.6, 0, -2.0);
    const body = mesh(lathe([[0, -6.6], [.95, -6.5], [1.05, -5.9], [.8, -5.4], [0, -5.4]], 32), m.steel, P.x, 0, P.z);
    const stud = mesh(lathe([[0, -5.4], [.45, -5.4], [.32, -3.8], [.25, -3.3], [.25, -2.9], [0, -2.9]], 24), m.steel, P.x, 0, P.z);
    add('tre', body, stud, tubeMesh([V(P.x, -5.95, P.z - .8), V(P.x, -5.95, P.z - 5), V(P.x, -5.95, -28)], .45, m.steel, 14));
    add('trenut', castle(m.steel, P.x, -3.3, P.z, 1));
    add('trecot', cotter(m.steel, P.x, -2.85, P.z)); }

  /* context: frame rail, spring pocket, crossmember (ghosted) */
  const ctx = new THREE.Group();
  ctx.add(mesh(new THREE.BoxGeometry(30, 5, 2.4), m.ghost, 0, 11.5, -21));
  ctx.add(mesh(new THREE.CylinderGeometry(3.2, 3.2, 2.0, 32, 1, true), m.ghost, 0, SPR.y1 + 1, SPR.z));
  ctx.add(mesh(new THREE.BoxGeometry(12, 3, 4), m.ghost, 0, LP.y + 2.4, -20));
  return { G, ctx };
}

export default {
  PLATE, PARTS, STEPS, SOURCES, build,
  view: { center: [0, 1, -8], dir: [.85, .45, 1] },
  mainAxis: [[0, -10, 0], [0, 10, 0]],
  showAt0: ['knuckle', 'uarm', 'larm', 'spring', 'shock', 'tre'],
  axes: [{ a: [0, -22, 0], b: [0, 24, 0] }, { a: [0, UBJ.y, UBJ.z], b: [0, LBJ.y, LBJ.z] }],
};
