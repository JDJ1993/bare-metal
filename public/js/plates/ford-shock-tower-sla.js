/* Ford shock-tower front suspension, driver side: 1965-73 Mustang and the Falcon-based cars. Exploded shop-manual plate.
   Geometry in inches. +y up, +z outboard, +x toward the rear of the car (the front is -x).
   Coil spring and shock sit on top of the upper arm, inside the shock tower. Every dimension is proportional, not measured. */
import * as THREE from 'three';
import { V, lathe, coil, tubeMesh, hexGeo, mesh } from '../core.js';

const SOURCES = [
  { id: 'm1', t: 'CJ Pony Parts: classic Mustang restoration guide, chapter 6 (suspension)', u: 'https://www.cjponyparts.com/resources/classic-mustang-restoration-guide-chapter-6', what: 'Spring and shock attach to the upper arm; shock top in the shock tower under the hood. Upper arm held by two bolts in the engine bay; lower arm by one bolt and tied to the strut rod and sway bar. Removal order, tools, spring compressor. Original ball joints riveted; upper is 3- or 4-bolt by engine' },
  { id: 'm2', t: 'Virginia Classic Mustang: 65-73 spring seat and bushing assembly', u: 'https://virginiaclassicmustang.com/65-73-SPRING-SEAT-AND-BUSHING-ASSEMBLY-P5143.aspx', what: 'Spring seat bolts to the upper control arm and the front coil spring rests on it. Listed for 1964-73 Mustang, 1960-70 Falcon, 1966-71 Fairlane, 1968-71 Torino and others' },
  { id: 'm3', t: 'AutoKrafters: upper arm spring seat, C4DZ-3388', u: 'https://autokrafters.com/high-perf-upper-arm-spring-seat-1960-70-ford-falcon-1970-77-maverick-1966-70-fairlane-1968-71-torino-elastomer-bushing-c4dz-3388hp', what: 'Spring seat that bolts to the upper control arm. Description lists 1966-70 Fairlane, 1960-70 Falcon, 1965-73 Mustang, 1960-71 Ranchero, 1968-71 Torino and others' },
  { id: 'f66a', t: '1966 Ford Falcon, Fairlane and Mustang Shop Manual, Part 3-6, p. 3-49 (front wheel alignment)', u: 'https://archive.org/details/1966-falcon-shop-manual/page/n97', what: 'Factory 1966 alignment checking and re-setting specs, kingpin angle, turning angles, ball joint play (PDF page 98)' },
  { id: 'f66b', t: '1966 Ford Falcon, Fairlane and Mustang Shop Manual, p. 3-50 (front suspension torque limits)', u: 'https://archive.org/details/1966-falcon-shop-manual/page/n98', what: 'Factory 1966 front suspension torques, Mustang and Comet/Falcon/Fairlane columns (PDF page 99)' },
];

const PLATE = {
  title: 'Shock-tower front suspension, driver side',
  vehicle: '1965-73 Ford Mustang',
  sub: '1965-73 Mustang and Falcon-based Fords · coil spring on the upper arm · strut rod · ball joints',
  plate: 'Plate 3-4', section: 'Front suspension', drawnTo: 'Proportions only',
  status: 'draft',
  drawingNote: 'Drawing: layout follows the sourced restoration guide and parts listings. Every dimension is in proportion, not measured. The strut rod is drawn running forward to a frame bracket and the steering arm forward of the spindle; neither detail was confirmed from a source.',
  partNote: 'Names follow the parts sold for 1965-73 Mustangs. Part numbers are not listed until sourced from a factory parts catalog.',
  facts: [
    ['Front suspension', 'Upper and lower control arms; coil spring and shock sit on the upper arm, inside the shock tower', 'sourced', ['m1', 'm2']],
    ['Spring seat', 'Bolts to the upper arm; the spring rests on it', 'sourced', ['m2', 'm3']],
    ['Upper arm mounting', 'Two bolts, reached from the engine bay', 'sourced', ['m1']],
    ['Lower arm', 'One pivot bolt; also tied to the strut rod and sway bar', 'sourced', ['m1']],
    ['Ball joints', 'Riveted from the factory; upper is 3- or 4-bolt depending on engine', 'sourced', ['m1']],
    ['Spring rates', 'Vary by engine', 'sourced', ['m1']],
    ['Alignment, 1966 Mustang', 'Caster: 6-cyl 0° to +2° (set +1°), 8-cyl -1° to +1° (set 0°). Camber -1/4° to +1-1/4° (set +1/2°). Toe-in 1/8 to 3/8 in (set 1/4 in). Max side-to-side difference 1/2°. Kingpin angle 7° (6-cyl), 6-7/8° (8-cyl).', 'sourced', ['f66a']],
    ['Alignment, 1966 Falcon and Fairlane', 'Caster -1° to +1° (set 0°). Camber -1/2° to +1° (set +1/4°). Toe-in 1/8 to 3/8 in (set 1/4 in). Kingpin angle 7-1/2°.', 'sourced', ['f66a']],
    ['Ball joint play (1966)', 'Upper: .250 in radial max. Lower: replace if perceptibly loose.', 'sourced', ['f66a']],
    ['Torques, 1966 Mustang (ft-lb)', 'Upper arm inner shaft to body 55-75. Lower arm to underbody 35-50. Strut to lower arm 55-70; strut to underbody 40-55. Ball joint to spindle 60-90, then to the next cotter slot. Spring seat to upper arm 17-25. Shock upper 10-15; shock to spring seat 12-17. Sway bar bracket 17-25, bar to lower arm 5-11. Backing plate 25-35. Lug nuts 70-115.', 'sourced', ['f66b']],
    ['Torques, 1966 Falcon and Fairlane (ft-lb)', 'Upper arm shaft to body 75-100. Lower arm to underbody 75-100. Strut to lower arm 55-70; strut to underbody 40-60. Ball joints 60-90. Shock upper 20-28. Sway bar bracket 11-16, bar to lower arm 5-10. Backing plate 30-40.', 'sourced', ['f66b']],
    ['Wheel bearing adjustment (1966)', 'Torque the adjusting nut to 17-25 ft-lb, fit the nut lock, then back off to the next castellation and fit the cotter pin', 'sourced', ['f66b']],
    ['Other years', 'Values are from the 1966 manual. Check your year\'s manual for 1965 and 1967-73 cars.', 'sourced', ['f66a']],
  ],
  job: { where: 'Driveway job with a spring compressor', level: 'Advanced',
    time: 'Not estimated yet',
    tools: ['Floor jack and jack stands', 'Coil spring compressor (often a rental)', 'Pickle fork, pry bar and hammer', 'Impact wrench, socket set and wrenches', 'Torque wrench', 'Drill for ball joint rivets', 'New cotter pins'],
    safety: ['Take the car\'s weight off the suspension on stands before you start (CJ Pony).', 'Compress the spring before removing it, and keep the compressor hooks off the coils you plan to reuse.', 'Shock tower cracks need a professional welder.', 'Have the front end aligned after arm or ball joint work.'] },
};

const PARTS = [
  { id: 'snutU', name: 'Upper shock nut, washers and insulators', qty: 1, cls: 'rubber', step: 1, ex: [0, 7, 0], what: 'Hold the top of the shock in the tower, reached under the hood.', check: 'Fit new insulators with a new shock.' },
  { id: 'shock', name: 'Shock absorber', qty: 1, cls: 'dark', step: 2, ex: [0, 15, 0], what: 'Damps spring bounce. Runs up through the spring and out the top of the tower.', check: 'Remove the lower nuts at the spring seat and lift it out through the tower.' },
  { id: 'spring', name: 'Front coil spring', qty: 1, cls: 'spring', step: 3, ex: [-14, 2, 0], what: 'Sits on the spring seat on the upper arm and pushes up into the shock tower.', check: 'Compress it before removal. Rates vary by engine: match the replacement to the engine.' },
  { id: 'trecot', name: 'Cotter pin, tie rod end', qty: 1, cls: 'steel', step: 4, ex: [3, 7, 0], what: 'Locks the tie rod end nut.', check: 'Fit a new one.' },
  { id: 'trenut', name: 'Castle nut, tie rod end', qty: 1, cls: 'steel', step: 4, ex: [3, 4, 0], what: 'Holds the tie rod stud in the steering arm.', check: 'Leave it on a few turns while breaking the taper.' },
  { id: 'tre', name: 'Tie rod end and tie rod', qty: 1, cls: 'steel', step: 4, ex: [8, -3, 0], what: 'Links this spindle to the steering linkage.', check: 'Any play means replace. Count threads to keep toe close.' },
  { id: 'ubjnut', name: 'Upper ball joint nut and cotter', qty: 1, cls: 'steel', step: 5, ex: [0, -5, 0], what: 'Clamps the upper ball stud into the spindle.', check: 'Fit a new cotter pin.' },
  { id: 'lbjnut', name: 'Lower ball joint nut and cotter', qty: 1, cls: 'steel', step: 5, ex: [0, -6, 0], what: 'Clamps the lower ball stud into the spindle.', check: 'Fit a new cotter pin.' },
  { id: 'spindle', name: 'Spindle', qty: 1, cls: 'iron', step: 5, ex: [0, 0, 12], what: 'Carries the hub and brake; pivots on the two ball joints.', check: 'Disconnect the brake line before lifting it away.' },
  { id: 'strutnut', name: 'Strut rod nut, washers and bushings', qty: 1, cls: 'rubber', step: 6, ex: [-7, 0, 0], what: 'Cushion the front end of the strut rod in its frame bracket.', check: 'Cracked or squashed bushings let the arm shift under braking.' },
  { id: 'strut', name: 'Strut rod', qty: 1, cls: 'steel', step: 6, ex: [-5, -6, 0], what: 'Holds the lower arm fore and aft.', check: 'Check for bends.' },
  { id: 'larm', name: 'Lower control arm and ball joint', qty: 1, cls: 'iron', step: 7, ex: [0, -6, 5], what: 'Lower arm on one pivot bolt; carries the lower ball joint.', check: 'Original ball joint is riveted.' },
  { id: 'larmbolt', name: 'Lower arm pivot bolt and nut', qty: 1, cls: 'steel', step: 7, ex: [-8, -4, 0], what: 'Pins the lower arm to the crossmember.', check: 'Replace the arm bushing if worn.' },
  { id: 'uarmbolt', name: 'Upper arm bolts and nuts', qty: 2, cls: 'steel', step: 8, ex: [0, 4, -8], what: 'Hold the upper arm shaft to the shock tower, reached from the engine bay.', check: 'Note any alignment shims.' },
  { id: 'uarm', name: 'Upper control arm', qty: 1, cls: 'iron', step: 8, ex: [0, 4, -3], what: 'Short upper arm that carries the spring seat and the upper ball joint.', check: 'Check the shaft bushings.' },
  { id: 'seat', name: 'Spring seat', qty: 1, cls: 'steel', step: 9, path: [[8, [0, 4, -3]]], ex: [0, 9, -3], what: 'Bolts to the upper arm; the spring rests on it and the shock bolts to it.', check: 'Rebuilt seats with new bushings are sold for these years.' },
  { id: 'ubj', name: 'Upper ball joint', qty: 1, cls: 'steel', step: 9, path: [[8, [0, 4, -3]]], ex: [0, 4, 4], what: 'Pivot at the top of the spindle.', check: 'Factory joint is riveted. Replacements bolt in, 3- or 4-bolt by engine.' },
];

const STEPS = [
  { t: 'Assembled', d: 'Driver-side front corner with the wheel off. Car on jack stands so the suspension hangs.' },
  { t: 'Remove the upper shock nut', d: 'Under the hood, remove the nut, washers and insulators at the top of the shock tower.' },
  { t: 'Remove the shock', d: 'Jack the lower arm up, remove the lower shock nuts and lift the shock out through the tower.' },
  { t: 'Remove the coil spring', d: 'Fit a spring compressor, compress the spring and remove it from underneath.' },
  { t: 'Disconnect the tie rod end', d: 'Pull the cotter pin and separate the tie rod end from the steering arm.' },
  { t: 'Remove the spindle', d: 'Disconnect the brake line. Remove both ball joint nuts and separate the spindle from the arms with a pickle fork or pry bar.' },
  { t: 'Remove the strut rod', d: 'Remove the strut rod nut and bushings at the frame bracket and unbolt the rod from the lower arm. Disconnect the sway bar link.' },
  { t: 'Remove the lower arm', d: 'Remove the pivot bolt and take the lower arm out.' },
  { t: 'Remove the upper arm', d: 'From the engine bay, remove the two upper arm bolts and lift the arm out.' },
  { t: 'Rebuild the upper arm', d: 'Unbolt the spring seat. Drill the upper ball joint rivets and bolt in the new joint. Reassemble in reverse and align.' },
];

/* ---------- geometry (inches) ---------- */
const cyl = (r, a, b, m, seg = 24) => { const d = b.clone().sub(a), o = mesh(new THREE.CylinderGeometry(r, r, d.length(), seg), m); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); o.position.copy(a).addScaledVector(d, .5); return o; };
const bar = (a, b, w, h, m) => { const d = b.clone().sub(a), o = mesh(new THREE.BoxGeometry(w, d.length(), h), m); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); o.position.copy(a).addScaledVector(d, .5); return o; };
const ringY = (ri, ro, y0, y1, m, seg = 40) => mesh(lathe([[ri, y0], [ro, y0], [ro, y1], [ri, y1], [ri, y0]], seg), m);
const UBJ = V(0, 6.6, -1.4), LBJ = V(0, -5.0, -.8), UP = { y: 10.5, z: -10.5 }, LP = { y: -3.6, z: -15 }, SEAT = V(0, 9.2, -6.2), TOP = 23;

function build(m) {
  const G = {}; const add = (id, ...o) => { const g = G[id] || (G[id] = new THREE.Group()); o.forEach(x => g.add(x)); return g; };

  /* spindle */
  { const up = bar(V(0, -4.4, .2), V(0, 6.2, -.4), 2.2, 1.5, m.iron);
    const sp = mesh(lathe([[0, .8], [1.4, .8], [1.4, 1.5], [1.05, 1.8], [.85, 2.6], [.85, 5.2], [.62, 5.6], [.6, 7.4], [.48, 7.6], [.48, 8.6], [0, 8.6]], 40), m.steel); sp.rotation.x = Math.PI / 2;
    const arm = tubeMesh([V(-.6, -3.4, 0), V(-3.4, -3.7, -.4), V(-6.2, -3.9, -1.8)], .42, m.iron, 14);
    const eye = ringY(0, .72, -4.4, -3.5, m.iron, 24); eye.position.set(-6.4, 0, -2.0);
    add('spindle', up, sp, arm, eye); }
  /* tie rod end (arm direction drawn for clarity) */
  { const P = V(-6.4, 0, -2.0);
    add('tre', mesh(lathe([[0, -6.4], [.9, -6.3], [1.0, -5.7], [.78, -5.2], [0, -5.2]], 32), m.steel, P.x, 0, P.z),
      mesh(lathe([[0, -5.2], [.42, -5.2], [.3, -3.7], [.24, -3.2], [.24, -2.8], [0, -2.8]], 24), m.steel, P.x, 0, P.z),
      tubeMesh([V(P.x, -5.75, P.z - .8), V(P.x, -5.75, P.z - 4), V(P.x, -5.75, -26)], .42, m.steel, 14));
    add('trenut', mesh(hexGeo(.75, .4), m.steel, P.x, -3.2, P.z));
    add('trecot', tubeMesh([V(P.x - .8, -2.75, P.z), V(P.x + .7, -2.75, P.z), V(P.x + .9, -2.95, P.z + .2)], .06, m.steel, 6, .2)); }

  /* upper arm with the ball joint and spring seat */
  { const j = V(0, UBJ.y + .3, UBJ.z - .4), f = V(-3.2, UP.y, UP.z), r = V(3.2, UP.y, UP.z);
    add('uarm', bar(j, f, 1.2, .6, m.iron), bar(j, r, 1.2, .6, m.iron), cyl(.45, V(-4.4, UP.y, UP.z), V(4.4, UP.y, UP.z), m.steel, 18),
      mesh(new THREE.BoxGeometry(5.5, .4, 3.4), m.iron, 0, SEAT.y - .6, SEAT.z)); }
  add('seat', mesh(lathe([[1.0, 0], [3.0, 0], [3.0, .9], [2.7, .9], [2.7, .35], [1.0, .35]], 40), m.steel, SEAT.x, SEAT.y - .35, SEAT.z),
    ...[-1.9, 1.9].map(x => mesh(hexGeo(.6, .35), m.steel, x, SEAT.y - .95, SEAT.z)));
  add('ubj', mesh(lathe([[0, -.7], [.48, -.7], [.48, -.1], [.9, -.1], [.9, .5], [1.25, .5], [1.25, .7], [0, .75]], 28), m.steel, UBJ.x, UBJ.y, UBJ.z));
  add('ubjnut', mesh(hexGeo(.8, .45), m.steel, UBJ.x, UBJ.y - 1.2, UBJ.z));
  add('uarmbolt', ...[-3.2, 3.2].map(x => cyl(.3, V(x, UP.y, UP.z + .2), V(x, UP.y, UP.z - 3.6), m.steel, 12)), ...[-3.2, 3.2].map(x => { const n = mesh(hexGeo(.7, .4), m.steel); n.rotation.x = Math.PI / 2; n.position.set(x, UP.y, UP.z - 3.7); return n; }));

  /* spring and shock on the seat, up into the tower */
  add('spring', coil(V(0, SEAT.y + .1, SEAT.z), V(0, TOP - 1.2, SEAT.z), 2.4, 7, .32, m.spring));
  add('shock', cyl(.8, V(0, SEAT.y + .6, SEAT.z), V(0, SEAT.y + 8.5, SEAT.z), m.dark), cyl(.25, V(0, SEAT.y + 8.4, SEAT.z), V(0, TOP + 1.6, SEAT.z), m.steel, 12),
    mesh(new THREE.BoxGeometry(4.6, .25, 1.0), m.steel, 0, SEAT.y + .5, SEAT.z));
  add('snutU', ringY(.27, 1.0, TOP + .2, TOP + .7, m.rubber, 24).translateZ(SEAT.z), ringY(.27, 1.1, TOP + .7, TOP + .82, m.steel, 24).translateZ(SEAT.z), mesh(hexGeo(.6, .4), m.steel, 0, TOP + 1.05, SEAT.z));

  /* lower arm, single pivot, with the ball joint; strut rod forward */
  { const j = V(0, LBJ.y - .1, LBJ.z), p = V(0, LP.y, LP.z);
    add('larm', bar(j, p, 2.6, .8, m.iron), bar(V(0, LBJ.y, LBJ.z - 2), V(-3, LP.y - .2, -6), 1.4, .7, m.iron), cyl(.95, V(-1.5, LP.y, LP.z), V(1.5, LP.y, LP.z), m.iron, 24),
      mesh(lathe([[0, -.8], [1.1, -.8], [1.1, -.5], [.95, -.5], [.95, .2], [.48, .5], [.4, 1.0], [0, 1.05]], 28), m.steel, LBJ.x, LBJ.y - .3, LBJ.z)); }
  add('lbjnut', mesh(hexGeo(.85, .45), m.steel, LBJ.x, LBJ.y + 1.05, LBJ.z));
  add('larmbolt', cyl(.35, V(-2.6, LP.y, LP.z), V(2.6, LP.y, LP.z), m.steel, 14), (() => { const n = mesh(hexGeo(.75, .4), m.steel); n.rotation.z = Math.PI / 2; n.position.set(2.8, LP.y, LP.z); return n; })());
  { const a = V(-3, LP.y - .2, -6), b = V(-20, LP.y + .2, -10);
    add('strut', cyl(.42, a, b.clone().add(V(-2.5, 0, -.6)), m.steel, 14), mesh(new THREE.BoxGeometry(2.4, .4, 1.8), m.steel, a.x + .3, a.y + .2, a.z));
    add('strutnut', ...[-1.2, 1.2].map(dx => cyl(1.05, V(b.x + dx - .4, b.y, b.z - .1 * dx), V(b.x + dx + .4, b.y, b.z - .1 * dx), m.rubber, 20)),
      (() => { const n = mesh(hexGeo(.75, .45), m.steel); n.rotation.z = Math.PI / 2; n.position.set(b.x - 2.2, b.y, b.z + .2); return n; })()); }

  /* context: shock tower, inner fender apron, crossmember, strut bracket (ghosted) */
  const ctx = new THREE.Group();
  ctx.add(mesh(new THREE.CylinderGeometry(4.2, 5.2, TOP - SEAT.y - 1, 32, 1, true), m.ghost, 0, (TOP + SEAT.y + 1) / 2, SEAT.z - .5));
  ctx.add(mesh(new THREE.CylinderGeometry(4.2, 4.2, .3, 32), m.ghost, 0, TOP, SEAT.z - .5));
  ctx.add(mesh(new THREE.BoxGeometry(22, 12, .4), m.ghost, 0, 17, -12.5));
  ctx.add(mesh(new THREE.BoxGeometry(8, 3, 5), m.ghost, 0, LP.y + 1.8, LP.z - 1.5));
  ctx.add(mesh(new THREE.BoxGeometry(1.2, 5, 3), m.ghost, -20, LP.y + 2, -10));
  return { G, ctx };
}

export default {
  PLATE, PARTS, STEPS, SOURCES, build,
  view: { center: [-2, 3, -6], dir: [.9, .4, 1] },
  mainAxis: [[0, -10, 0], [0, 10, 0]],
  showAt0: ['spindle', 'uarm', 'larm', 'spring', 'strut', 'tre'],
  axes: [{ a: [0, SEAT.y - 4, SEAT.z], b: [0, TOP + 32, SEAT.z], from: 1 }],
};
