/* Chrysler longitudinal torsion-bar front suspension, driver side: 1962-74 A, B and E-body Mopars. Exploded shop-manual plate.
   Geometry in inches. +y up, +z outboard, +x toward the rear of the car (the front is -x).
   The torsion bar runs rearward from the lower arm pivot to an anchor in a crossmember. Every dimension is proportional, not measured. */
import * as THREE from 'three';
import { V, lathe, tubeMesh, hexGeo, mesh } from '../core.js';

const SOURCES = [
  { id: 'p1', t: 'QA1: Mopar torsion bar adjuster kit (block and bolt), 1962-74 A/B/E-body', u: 'https://qa1.net/products/mopar-torsion-bar-adjuster-kit', what: 'Stock-replacement torsion bar adjusters for 1962-74 Mopar A, B and E-bodies; used with factory lower control arms' },
  { id: 'p2', t: 'For A-Bodies Only: torsion bar adjuster bolts and blocks', u: 'https://www.forabodiesonly.com/mopar/posts/1971226497/printfriendly', what: 'Adjuster bolts and blocks used in the lower control arms. Lists 1970-74 Barracuda and Challenger; 1962-72 B-body Charger, Super Bee, Coronet and others; 1962-76 A-body Dart and others' },
  { id: 'p3', t: 'For A-Bodies Only: correct way to remove and install torsion bars (service manual text quoted)', u: 'https://www.forabodiesonly.com/mopar/goto/post?id=1301255', what: 'Unload the bar by turning the anchor adjusting bolt counterclockwise; remove the lock ring at the rear anchor; slide the bar out the rear; balloon seal; bars stamped R or L; reload by turning the bolt clockwise' },
  { id: 'p4', t: 'Street Muscle: QA1 suspension install on a 1965 Belvedere', u: 'https://www.streetmusclemag.com/?p=10545', what: 'Factory parts: torsion bars, rubber-bushed strut rods, stamped upper and lower arms, camber bolts, ball joints, shocks, tie rod ends. Strut rod comes off by sliding the lower arm back; knuckle and lower ball joint come off the lower arm' },
  { id: 'v64a', t: '1964 Plymouth-Valiant Service Manual, p. 2-1 (front suspension specifications)', u: 'https://archive.org/details/1964-plymouth-valiant-service-manual/page/n49', what: 'Valiant VV-1 and Plymouth camber, caster, suspension height, toe-in, toe-out on turns' },
  { id: 'v64b', t: '1964 Plymouth-Valiant Service Manual, p. 2-2 (front suspension torque reference)', u: 'https://archive.org/details/1964-plymouth-valiant-service-manual/page/n50', what: 'Ball joint, knuckle, strut, tie rod, shock, sway bar and K-member torques' },
  { id: 'v64c', t: '1964 Plymouth-Valiant Service Manual, p. 2-4 (height adjustment)', u: 'https://archive.org/details/1964-plymouth-valiant-service-manual/page/n52', what: 'Height is the difference between the lowest point of the adjusting blade (A) and the lowest point of the steering knuckle arm (B), measured to the floor one side at a time after jouncing' },
];

const PLATE = {
  title: 'Torsion-bar front suspension, driver side',
  vehicle: '1962-74 Mopar A, B and E-body',
  sub: 'Dodge Dart, Coronet, Charger, Super Bee, Challenger · longitudinal torsion bar · strut rod · ball joints',
  plate: 'Plate 3-5', section: 'Front suspension', drawnTo: 'Proportions only',
  status: 'draft',
  drawingNote: 'Drawing: layout follows the sourced service-manual text and install articles. Every dimension is in proportion, not measured. Shock and strut rod mount points are drawn to read clearly, not measured.',
  partNote: 'Names follow the service-manual text quoted on the forum and the parts sold for these cars. Part numbers are not listed until sourced from a factory parts catalog.',
  facts: [
    ['Front suspension', 'Upper and lower control arms; a torsion bar in the lower arm pivot is the spring', 'sourced', ['p1', 'p3', 'p4']],
    ['Ride height', 'Set with the adjusting bolt in the lower arm: clockwise loads the bar, counterclockwise unloads it', 'sourced', ['p2', 'p3']],
    ['Torsion bars', 'Stamped R or L; hex ends; held at the rear anchor by a lock ring and covered by a seal', 'sourced', ['p3']],
    ['Strut rods', 'Rubber-bushed from the factory; locate the lower arm', 'sourced', ['p4']],
    ['Upper arm', 'Stamped steel on camber (cam) bolts', 'sourced', ['p4']],
    ['Alignment (1964 Valiant manual)', 'Camber: left +1/4 to +3/4 deg (+1/2 preferred), right 0 to +1/2 deg (+1/4 preferred). Caster: manual steering 0 to -1 deg, power steering +1/4 to +1-1/4 deg; driver side should be less positive. Toe-in 1/8 in plus or minus 1/32. Toe-out on turns: inner wheel 20 deg when the outer is 17-1/2 (plus or minus 1).', 'sourced', ['v64a']],
    ['Height (1964 Valiant manual)', 'Measured A (adjusting blade to floor) minus B (knuckle arm to floor), one side at a time after jouncing. Valiant standard 2 in plus or minus 1/8, heavy duty 2-3/8. Full-size Plymouth 1-3/4 standard, 2-1/8 heavy duty. No more than 1/8 in side to side.', 'sourced', ['v64a', 'v64c']],
    ['Torques, ft-lb (1964 Valiant manual)', 'Upper ball joint into arm 125 minimum. Lower ball joint stud nut 100. Upper ball joint stud nut 55 (Valiant). Knuckle to bracket bolts: upper 55, lower 100 (Valiant). Strut front bushing nut 40; strut to control arm 110. K-member bolts 150. Tie rod stud nuts 40; clamp bolts 15. Idler arm 45 at bracket, 40 at center link. Shocks: upper 25, lower 55. Wheel nuts 55 (Valiant). Sway bar cushion nuts 35, link nuts 100 in-lb.', 'sourced', ['v64b']],
    ['Other years and bodies', 'Values above are printed for the 1964 Valiant, the A-body that the 1963-66 Dart shares. B and E-bodies and later years have their own tables; the lower arm shaft nut is listed twice on this page (180 and 130), so check your own manual for it.', 'draft', ['v64b']],
  ],
  job: { where: 'Driveway job', level: 'Advanced',
    time: 'Not estimated yet',
    tools: ['Floor jack and jack stands', 'Socket for the adjusting bolt', 'Snap ring pliers for the rear anchor lock ring', 'Tie rod end puller or pickle fork', 'Ball joint separator', 'Socket set, wrenches, torque wrench', 'Pry bar', 'New cotter pins'],
    safety: ['Unload the torsion bar with its adjusting bolt before touching ball joints or the lower arm.', 'Bars are side-specific (R and L). Do not swap them.', 'Support the car on stands, not the jack.', 'Reset ride height with the adjusting bolt, then align the front end.'] },
};

const PARTS = [
  { id: 'trecot', name: 'Cotter pin, tie rod end', qty: 1, cls: 'steel', step: 1, ex: [3, 7, 0], what: 'Locks the tie rod end nut.', check: 'Fit a new one.' },
  { id: 'trenut', name: 'Castle nut, tie rod end', qty: 1, cls: 'steel', step: 1, ex: [3, 4, 0], what: 'Holds the tie rod stud in the steering arm.', check: 'Leave it on a few turns while breaking the taper.' },
  { id: 'tre', name: 'Tie rod end and tie rod', qty: 1, cls: 'steel', step: 1, ex: [8, -3, 0], what: 'Links this knuckle to the steering linkage.', check: 'Any play means replace.' },
  { id: 'shock', name: 'Shock absorber', qty: 1, cls: 'dark', step: 2, ex: [-9, 3, 0], what: 'Damps the lower arm\'s movement.', check: 'Oily body or no resistance by hand means replace.' },
  { id: 'adjbolt', name: 'Torsion bar adjusting bolt and swivel', qty: 1, cls: 'steel', step: 3, ex: [0, -7, 0], what: 'Bears on the crossmember and sets how much the bar is twisted, which sets ride height.', check: 'Turn counterclockwise to unload the bar before any other work.' },
  { id: 'lockring', name: 'Rear anchor lock ring', qty: 1, cls: 'steel', step: 4, ex: [5, 0, 0], what: 'Holds the torsion bar in its rear anchor.', check: 'Snap ring pliers.' },
  { id: 'seal', name: 'Rear anchor seal', qty: 1, cls: 'rubber', step: 4, ex: [3, 0, 0], what: 'Keeps dirt out of the rear anchor.', check: 'Cupped end faces the rear of the bar.' },
  { id: 'tbar', name: 'Torsion bar', qty: 1, cls: 'spring', step: 4, ex: [12, 0, 0], what: 'Steel bar that twists as the wheel rises. This is the front spring.', check: 'Stamped R or L. Clean the hex ends and the anchor sockets.' },
  { id: 'ubjnut', name: 'Upper ball joint nut and cotter', qty: 1, cls: 'steel', step: 5, ex: [0, -5, 0], what: 'Clamps the upper ball stud into the knuckle.', check: 'Fit a new cotter pin.' },
  { id: 'lbjnut', name: 'Lower ball joint nut and cotter', qty: 1, cls: 'steel', step: 5, ex: [0, -6, 0], what: 'Clamps the lower ball stud into the knuckle.', check: 'Fit a new cotter pin.' },
  { id: 'knuckle', name: 'Steering knuckle and spindle', qty: 1, cls: 'iron', step: 5, ex: [0, 0, 12], what: 'Carries the hub and brake; pivots on the two ball joints.', check: 'Hang the brake caliper or backing plate by wire.' },
  { id: 'strutnut', name: 'Strut rod nut, retainers and bushings', qty: 1, cls: 'rubber', step: 6, ex: [-7, 0, 0], what: 'Cushion the front end of the strut rod in its bracket.', check: 'Factory bushings are rubber. Replace if cracked.' },
  { id: 'strut', name: 'Strut rod', qty: 1, cls: 'steel', step: 6, ex: [-6, -6, 0], what: 'Holds the lower arm fore and aft.', check: 'The lower arm must slide back to free it.' },
  { id: 'larm', name: 'Lower control arm', qty: 1, cls: 'iron', step: 7, ex: [6, -9, 3], what: 'Lower arm with the torsion bar socket in its pivot and the lower ball joint at its outer end.', check: 'Check the hex socket and pivot bushing.' },
  { id: 'lbj', name: 'Lower ball joint', qty: 1, cls: 'steel', step: 7, ex: [6, -9, 7], what: 'Pivot at the bottom of the knuckle.', check: 'Check for play before refitting.' },
  { id: 'cams', name: 'Upper arm cam bolts and nuts', qty: 2, cls: 'steel', step: 8, ex: [0, 5, -8], what: 'Eccentric bolts the upper arm pivots on. Turning them sets camber and caster.', check: 'Mark their position to keep the alignment close.' },
  { id: 'uarm', name: 'Upper control arm', qty: 1, cls: 'iron', step: 8, ex: [0, 8, -3], what: 'Stamped upper arm that holds the top of the knuckle.', check: 'Check bushings and bumper.' },
  { id: 'ubj', name: 'Upper ball joint', qty: 1, cls: 'steel', step: 8, ex: [0, 8, 3], what: 'Pivot at the top of the knuckle.', check: 'Check for play.' },
];

const STEPS = [
  { t: 'Assembled', d: 'Driver-side front corner with the wheel and brake off. Car on jack stands under the frame.' },
  { t: 'Disconnect the tie rod end', d: 'Pull the cotter pin and separate the tie rod end from the steering arm.' },
  { t: 'Remove the shock absorber', d: 'Unbolt the shock at both ends.' },
  { t: 'Unload the torsion bar', d: 'Turn the adjusting bolt counterclockwise until the bar carries no load.' },
  { t: 'Remove the torsion bar', d: 'Remove the lock ring at the rear anchor, slide the seal off and slide the bar out the rear of the anchor.' },
  { t: 'Remove the knuckle', d: 'Remove both ball joint nuts, break the tapers and lift the knuckle off.' },
  { t: 'Remove the strut rod', d: 'Remove the strut rod nut and bushings at the front bracket, then unbolt the rod from the lower arm.' },
  { t: 'Remove the lower arm', d: 'Slide the lower arm back off its pivot and take it out with the lower ball joint.' },
  { t: 'Remove the upper arm', d: 'Mark and remove the cam bolts and lift the upper arm out. Reassemble in reverse, reload the bar, set ride height and align.' },
];

/* ---------- geometry (inches) ---------- */
const cyl = (r, a, b, m, seg = 24) => { const d = b.clone().sub(a), o = mesh(new THREE.CylinderGeometry(r, r, d.length(), seg), m); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); o.position.copy(a).addScaledVector(d, .5); return o; };
const bar = (a, b, w, h, m) => { const d = b.clone().sub(a), o = mesh(new THREE.BoxGeometry(w, d.length(), h), m); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); o.position.copy(a).addScaledVector(d, .5); return o; };
const ringY = (ri, ro, y0, y1, m, seg = 40) => mesh(lathe([[ri, y0], [ro, y0], [ro, y1], [ri, y1], [ri, y0]], seg), m);
const hexX = (r, x0, x1, m, y = 0, z = 0) => { const o = mesh(new THREE.CylinderGeometry(r, r, x1 - x0, 6), m); o.rotation.z = Math.PI / 2; o.position.set((x0 + x1) / 2, y, z); return o; };
const UBJ = V(0, 6.4, -1.3), LBJ = V(0, -4.8, -.6), UP = { y: 9.2, z: -9 }, LP = { y: -4.2, z: -15 }, ANC = 34;

function build(m) {
  const G = {}; const add = (id, ...o) => { const g = G[id] || (G[id] = new THREE.Group()); o.forEach(x => g.add(x)); return g; };

  /* knuckle and spindle, steering arm to the rear */
  { const up = bar(V(0, -4.3, .2), V(0, 6.0, -.4), 2.3, 1.5, m.iron);
    const sp = mesh(lathe([[0, .8], [1.4, .8], [1.4, 1.5], [1.05, 1.8], [.85, 2.6], [.85, 5.2], [.62, 5.6], [.6, 7.4], [.48, 7.6], [.48, 8.6], [0, 8.6]], 40), m.steel); sp.rotation.x = Math.PI / 2;
    const arm = tubeMesh([V(.6, -3.4, 0), V(3.4, -3.7, -.4), V(6.2, -3.9, -1.8)], .42, m.iron, 14);
    const eye = ringY(0, .72, -4.4, -3.5, m.iron, 24); eye.position.set(6.4, 0, -2.0);
    add('knuckle', up, sp, arm, eye); }
  { const P = V(6.4, 0, -2.0);
    add('tre', mesh(lathe([[0, -6.4], [.9, -6.3], [1.0, -5.7], [.78, -5.2], [0, -5.2]], 32), m.steel, P.x, 0, P.z),
      mesh(lathe([[0, -5.2], [.42, -5.2], [.3, -3.7], [.24, -3.2], [.24, -2.8], [0, -2.8]], 24), m.steel, P.x, 0, P.z),
      tubeMesh([V(P.x, -5.75, P.z - .8), V(P.x, -5.75, P.z - 4), V(P.x, -5.75, -26)], .42, m.steel, 14));
    add('trenut', mesh(hexGeo(.75, .4), m.steel, P.x, -3.2, P.z));
    add('trecot', tubeMesh([V(P.x - .8, -2.75, P.z), V(P.x + .7, -2.75, P.z), V(P.x + .9, -2.95, P.z + .2)], .06, m.steel, 6, .2)); }

  /* upper arm on two cam bolts, with the ball joint */
  { const j = V(0, UBJ.y + .3, UBJ.z - .4);
    add('uarm', bar(j, V(-3.4, UP.y, UP.z), 1.3, .5, m.iron), bar(j, V(3.4, UP.y, UP.z), 1.3, .5, m.iron), mesh(new THREE.BoxGeometry(2.6, .4, 2.4), m.iron, 0, UBJ.y + .5, UBJ.z - .5),
      ...[-3.4, 3.4].map(x => cyl(.8, V(x - .6, UP.y, UP.z), V(x + .6, UP.y, UP.z), m.iron, 20))); }
  add('ubj', mesh(lathe([[0, -.7], [.48, -.7], [.48, -.1], [.9, -.1], [.9, .5], [1.2, .5], [1.2, .7], [0, .75]], 28), m.steel, UBJ.x, UBJ.y, UBJ.z));
  add('ubjnut', mesh(hexGeo(.8, .45), m.steel, UBJ.x, UBJ.y - 1.2, UBJ.z));
  add('cams', ...[-3.4, 3.4].flatMap(x => [cyl(.3, V(x - 1.4, UP.y, UP.z), V(x + 1.4, UP.y, UP.z), m.steel, 12), cyl(.9, V(x - 1.6, UP.y + .25, UP.z), V(x - 1.4, UP.y + .25, UP.z), m.steel, 24)]));

  /* lower arm: pivot along x with the torsion bar socket, adjuster lever inboard, ball joint outboard */
  { const p0 = V(-3, LP.y, LP.z), p1 = V(3, LP.y, LP.z);
    add('larm', cyl(1.1, p0, p1, m.iron, 24), bar(V(0, LBJ.y - .2, LBJ.z - .8), V(-1.5, LP.y, LP.z + 1), 2.6, .9, m.iron), bar(V(0, LBJ.y - .2, LBJ.z - .8), V(2.4, LP.y, LP.z + 1), 1.4, .8, m.iron),
      mesh(new THREE.BoxGeometry(3, .9, 2.4), m.iron, 0, LBJ.y - .25, LBJ.z - .9),
      hexX(1.3, p1.x, p1.x + 1.4, m.iron, LP.y, LP.z),
      bar(V(p1.x + .7, LP.y, LP.z), V(p1.x + .7, LP.y - .6, LP.z - 5), 1.2, .8, m.iron)); }
  add('lbj', mesh(lathe([[0, -.8], [1.1, -.8], [1.1, -.5], [.95, -.5], [.95, .2], [.48, .5], [.4, 1.0], [0, 1.05]], 28), m.steel, LBJ.x, LBJ.y - .3, LBJ.z));
  add('lbjnut', mesh(hexGeo(.85, .45), m.steel, LBJ.x, LBJ.y + 1.05, LBJ.z));
  { const x = 3.7, z = LP.z - 5;
    add('adjbolt', cyl(.32, V(x, LP.y - 2.4, z), V(x, LP.y + 1.6, z), m.steel, 14), mesh(hexGeo(.75, .5), m.steel, x, LP.y - 2.6, z), mesh(new THREE.BoxGeometry(1.4, .6, 1.4), m.steel, x, LP.y + 1.9, z)); }

  /* torsion bar from the lower arm socket back to the rear anchor */
  add('tbar', hexX(.62, 3.2, 4.6, m.spring, LP.y, LP.z), cyl(.46, V(4.6, LP.y, LP.z), V(ANC - .8, LP.y, LP.z), m.spring, 24), hexX(.62, ANC - .8, ANC + .6, m.spring, LP.y, LP.z));
  add('seal', mesh(lathe([[.5, 0], [1.6, .6], [1.6, 2.2], [.5, 2.6]], 24), m.rubber, ANC - 3.4, LP.y, LP.z).rotateZ(-Math.PI / 2));
  add('lockring', cyl(.85, V(ANC + .7, LP.y, LP.z), V(ANC + .85, LP.y, LP.z), m.steel, 24));

  /* shock: lower arm to a frame bracket above */
  { const a = V(-2.4, LP.y + .8, -6), b = V(-2.8, 12, -8), d = b.clone().sub(a);
    add('shock', cyl(.8, a.clone().addScaledVector(d, .06), a.clone().addScaledVector(d, .58), m.dark), cyl(.26, a.clone().addScaledVector(d, .55), b, m.steel, 12),
      mesh(new THREE.TorusGeometry(.42, .15, 8, 18), m.dark, a.x, a.y, a.z), mesh(new THREE.TorusGeometry(.42, .15, 8, 18), m.dark, b.x, b.y, b.z)); }

  /* strut rod: lower arm forward to its bracket, bushings and nut */
  { const a = V(-1.2, LP.y - .3, -5.6), b = V(-22, LP.y + .3, -11);
    add('strut', cyl(.42, a, b.clone().add(V(-2.6, 0, -.6)), m.steel, 14), mesh(new THREE.BoxGeometry(2.4, .4, 1.8), m.steel, a.x, a.y + .3, a.z));
    add('strutnut', ...[-1.2, 1.2].map(dx => cyl(1.05, V(b.x + dx - .4, b.y, b.z - .1 * dx), V(b.x + dx + .4, b.y, b.z - .1 * dx), m.rubber, 20)),
      (() => { const n = mesh(hexGeo(.75, .45), m.steel); n.rotation.z = Math.PI / 2; n.position.set(b.x - 2.2, b.y, b.z + .2); return n; })()); }

  /* context: K-member, frame rail, rear anchor crossmember, strut bracket (ghosted) */
  const ctx = new THREE.Group();
  ctx.add(mesh(new THREE.BoxGeometry(9, 5, 7), m.ghost, 0, LP.y + 1, LP.z - 6));
  ctx.add(mesh(new THREE.BoxGeometry(50, 4, 2.4), m.ghost, 8, 9, -13));
  ctx.add(mesh(new THREE.BoxGeometry(4, 4, 12), m.ghost, ANC, LP.y, LP.z - 3));
  ctx.add(mesh(new THREE.BoxGeometry(1.2, 5, 3), m.ghost, -22, LP.y + 2, -11));
  return { G, ctx };
}

export default {
  PLATE, PARTS, STEPS, SOURCES, build,
  view: { center: [6, 1, -8], dir: [.75, .55, 1] },
  mainAxis: [[0, -10, 0], [0, 10, 0]],
  showAt0: ['knuckle', 'uarm', 'larm', 'tbar', 'strut', 'shock', 'tre'],
  axes: [{ a: [-8, LP.y, LP.z], b: [ANC + 16, LP.y, LP.z], from: 3 }],
};
