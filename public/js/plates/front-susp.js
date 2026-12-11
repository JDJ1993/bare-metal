/* Front suspension and steering knuckle, driver side: 1951 Chevrolet 3100 (1/2-ton). Exploded shop-manual plate.
   Geometry in inches. +y up, +z outboard, +x toward the rear of the truck (the front is -x).
   The kingpin axis is drawn vertical: kingpin inclination, caster and all dimensions are proportional, not measured. */
import * as THREE from 'three';
import { V, lathe, sweep, rrect, coil, tubeMesh, hexGeo, mesh, grp } from '../core.js';

const SOURCES = [
  { id: 's1', t: 'CJ Pony Parts: Brothers Trucks king pin set, 1947-54 Chevy/GMC 1/2-ton 2WD', u: 'https://www.cjponyparts.com/brothers-trucks-king-pin-set-chevy-gmc-truck/p/KPRS100/', what: 'Kit for 1947-54 3100: machined king pins, bushings and shims, end caps, lock pins' },
  { id: 's2', t: 'CJ Pony Parts: CPP king pin rebuild set, 1947-59 Chevy/GMC 1/2-ton', u: 'https://www.cjponyparts.com/cpp-king-pin-rebuild-set-chevy-gmc-truck/p/KPK484/', what: 'Fits stock or drop I-beam axles' },
  { id: 's3', t: 'VXB: front end king pin kit, 1949-1954 Chevy spindle', u: 'https://vxb.com/products/front-end-king-pin-kit-for-1949-1954-chevy-spindle', what: 'Kit includes thrust bearings; new bushings must be reamed or honed after installing' },
  { id: 's4', t: 'Performance Online: 1947-55 3100 front leaf spring pin and shackle kit', u: 'https://www.performanceonline.com/1947-55-Chevy-3100-Truck-Leaf-Spring-Pin-and-Shackle-Kit-Front/', what: 'Spring pins, spring bushings, shackle bushings and shackles' },
  { id: 's5', t: 'Stovebolt forum: 1949 lever-action front shocks', u: 'https://www.stovebolt.com/ubbthreads/ubbthreads.php/topics/922204/re-how-do-1949-lever-action-shocks-mount-to-front-axle', what: 'Owners note a 1951 uses tube shocks on a different bracket than the 1949 lever shocks (forum, not factory)' },
  { id: 's6', t: '1948-51 Chevrolet Truck Shop Manual, Section 3 Front Suspension, p. 3-16 (specifications)', u: 'https://chevy.oldcarmanualproject.com/1948_51truckshop/51ctsm0316.htm', what: 'Factory front axle, front spring and torque specifications' },
  { id: 's7', t: '1948-51 Chevrolet Truck Shop Manual, Section 3, pp. 3-8 to 3-10 (axle overhaul)', u: 'https://chevy.oldcarmanualproject.com/1948_51truckshop/51ctsm0308.htm', what: 'Factory kingpin removal, 1/2-ton floating bushings, oversize kingpins, thrust bearing and shim fit, axle installation' },
  { id: 's8', t: '1929-54 Chevrolet Master Parts & Accessories Catalog, pp. 385-386 (Group 6.203 king pins)', u: 'https://chevy.oldcarmanualproject.com/parts/1929_54/385.htm', what: '1946-54 1/2-ton: king pin 599207; king pin replacement unit 605121 (.010 in oversize 609882)' },
];

const PLATE = {
  title: 'Front axle end and steering knuckle, driver side',
  vehicle: '1951 Chevrolet 3100 pickup (1/2-ton)',
  sub: '1951 Chevrolet 3100 ½-ton · I-beam axle on leaf springs · kingpin knuckle',
  plate: 'Plate 3-1', section: 'Front suspension', drawnTo: 'Proportions only',
  status: 'draft',
  drawingNote: 'Drawing: layout follows the parts in the factory procedure and the sourced kits; every dimension is in proportion, not measured. The kingpin is drawn vertical for clarity; the real kingpin inclination is 7°10\' and caster 1-3/4° (factory p. 3-16).',
  partNote: 'Name and position follow the factory procedure (pp. 3-8 to 3-10) and the kingpin and leaf-spring parts sold for 1947-54 half-tons. GM kingpin numbers are in the specs, from the 1929-54 Master Parts Catalog.',
  facts: [
    ['Front suspension', 'Solid I-beam front axle on leaf springs', 'sourced', ['s2', 's4']],
    ['Kingpin set', 'King pins, bushings, shims, end caps (expansion plugs), lock pins', 'sourced', ['s1']],
    ['Thrust bearing', 'Included in aftermarket kingpin kits', 'sourced', ['s3']],
    ['Bushing fit (1/2-ton)', 'Factory 1/2-ton bushings are the floating type, sold standard or .010 in oversize and machined to size: no reaming. Line up the oil groove with the grease fitting. Free on the pin, may be snug in the knuckle. (Many aftermarket kits use pressed bushings that must be reamed: follow the kit.)', 'sourced', ['s7', 's3']],
    ['Kingpin and bushing size (1/2-ton)', 'Kingpin diameter .866 in; knuckle bushing diameter .868 in', 'sourced', ['s6']],
    ['Oversize kingpins', 'If a new kingpin is loose in the I-beam, ream the axle ends for an oversize pin (.010 or .020 in)', 'sourced', ['s7']],
    ['Knuckle vertical play', '.005 in max between the upper face of the axle end and the knuckle upper yoke, with the knuckle jacked up. Shim if more. Thrust bearing goes at the bottom, closed side up.', 'sourced', ['s7']],
    ['Alignment (1/2-ton)', 'Caster 1-3/4° ± 1/2°; camber 1° ± 1/2°; kingpin inclination 7°10\' ± 1°; toe-in 1/16 to 3/16 in; turning angles 20° outside wheel, 23° ± 2° inside', 'sourced', ['s6']],
    ['Front spring (1/2 and 3/4-ton)', '38 in long, 1-3/4 in wide leaves, 8 leaves, 3 clinch-type clips', 'sourced', ['s6']],
    ['Spring U-bolt nuts (1/2-ton)', '75-90 ft-lb. Retighten after the truck is back on its wheels.', 'sourced', ['s6', 's7']],
    ['GM part numbers', 'King pin 599207 (two per truck). King pin replacement unit 605121, .010 in oversize 609882: 2 pins, 2 lock pins, 4 bushings, 4 plugs, 2 thrust bearings, 4 shims.', 'sourced', ['s8']],
    ['Spring hardware', 'Spring pins, spring bushings, shackle bushings, shackles', 'sourced', ['s4']],
    ['Shock absorbers (1951)', 'Tube (direct-acting) shocks, per owners; earlier trucks used lever shocks. The factory manual confirms 1951 mounts differ: the lower stud goes to a bracket fitted over the front U-bolt.', 'draft', ['s5', 's7']],
    ['Tie rod end nut', 'No torque in the factory table. Tighten securely and advance to the next slot for the cotter pin.', 'sourced', ['s6']],
  ],
  job: { where: 'Driveway job, shop press for bushings', level: 'Advanced',
    time: 'Not estimated yet',
    tools: ['Floor jack and two jack stands under the frame', 'Jack under the axle', 'Tie rod end puller or pickle fork', 'Brass drift and hammer', 'Punch for the lock pin', 'Press or bushing driver', 'Adjustable reamer or hone (new bushings)', 'Socket set and wrenches', 'Grease gun'],
    safety: ['Take the wheel, hub and brake off first (Plate 5-1).', 'Support the frame on stands and hold the axle with a jack before touching U-bolts.', 'A seized kingpin can let go suddenly: keep hands off the strike line.', 'After any kingpin or tie rod work, have the front end aligned.'] },
};

const PARTS = [
  { id: 'trecot', name: 'Cotter pin, tie rod end', qty: 1, cls: 'steel', step: 1, ex: [0, 7.5, 0], what: 'Locks the castle nut on the tie rod ball stud.', check: 'Always fit a new one.' },
  { id: 'trenut', name: 'Castle nut, tie rod end', qty: 1, cls: 'steel', step: 1, ex: [0, 4.5, 0], what: 'Holds the tie rod ball stud in the steering arm.', check: 'The factory table gives no torque for it: tighten securely, then advance to the next slot for the cotter pin.' },
  { id: 'tre', name: 'Tie rod end and tie rod (to the other side)', qty: 1, cls: 'steel', step: 1, ex: [0, -6, 0], what: 'Links this knuckle to the other one so both wheels steer together.', check: 'Any play in the ball joint means replace the end. Count threads showing so toe stays close on reassembly.' },
  { id: 'plugU', name: 'Kingpin expansion plug, upper', qty: 1, cls: 'steel', step: 2, ex: [0, 9, 0], what: 'Cap that seals the top of the kingpin bore.', check: 'Pierce and pry out. Fit new plugs.' },
  { id: 'plugL', name: 'Kingpin expansion plug, lower', qty: 1, cls: 'steel', step: 2, ex: [0, -9, 0], what: 'Cap that seals the bottom of the kingpin bore.', check: 'Fit new plugs.' },
  { id: 'lpnut', name: 'Lock pin nut and washer', qty: 1, cls: 'steel', step: 3, ex: [6, 0, 0], what: 'Holds the lock pin in the axle eye.', check: 'Soak with penetrant. Rusted lock pins are the usual fight on this job.' },
  { id: 'lockpin', name: 'Kingpin lock pin', qty: 1, cls: 'steel', step: 3, ex: [-7, 0, 0], what: 'Tapered pin through the axle eye that locks the kingpin so it cannot turn in the axle.', check: 'Drive it out toward the small end. Replace with the kingpin set.' },
  { id: 'kingpin', name: 'Kingpin', qty: 1, cls: 'steel', step: 4, ex: [0, 13, 0], what: 'Hardened pin the knuckle pivots on when you steer.', check: 'Worn kingpins show as wheel shake and wandering. Oversize pins exist for worn axle bores.' },
  { id: 'shims', name: 'Kingpin shims', qty: 'as req.', cls: 'steel', step: 4, ex: [0, 5, 2.5], what: 'Take up vertical play between the knuckle and the axle eye.', check: 'Factory: no more than .005 in between the axle end and the knuckle upper yoke. Add a steel shim there if more.' },
  { id: 'thrust', name: 'Kingpin thrust bearing', qty: 1, cls: 'steel', step: 4, ex: [0, -5.5, 2.5], what: 'Carries the truck\'s weight between the axle eye and the lower knuckle yoke so steering stays light.', check: 'Rough or notchy feel means replace. It goes in with its seal side down.' },
  { id: 'knuckle', name: 'Steering knuckle, spindle and steering arm', qty: 1, cls: 'iron', step: 4, ex: [0, 0, 10], what: 'Forged knuckle with the wheel spindle and the arm the tie rod pulls on.', check: 'Check the spindle bearing seats and threads, and the arm for bends.' },
  { id: 'bushU', name: 'Kingpin bushing, upper', qty: 1, cls: 'bronze', step: 5, path: [[4, [0, 0, 10]], [5, [0, 6.5, 10]]], ex: [0, 6.5, 10], what: 'Bronze sleeve the kingpin turns in.', check: 'Factory 1/2-ton bushings float and come pre-sized (standard or .010 in over): no reaming. Line up the oil groove with the grease fitting. Pressed-in aftermarket bushings must be reamed.' },
  { id: 'bushL', name: 'Kingpin bushing, lower', qty: 1, cls: 'bronze', step: 5, path: [[4, [0, 0, 10]], [5, [0, -6.5, 10]]], ex: [0, -6.5, 10], what: 'Bronze sleeve the kingpin turns in.', check: 'Should be free on the kingpin, may be snug in the knuckle. If a new kingpin is loose in the bushings, replace them.' },
  { id: 'shock', name: 'Shock absorber (tube type)', qty: 1, cls: 'dark', step: 6, ex: [-10, -2, 4], what: 'Damps spring bounce.', check: 'Oil on the body or no resistance when stroked by hand means replace. Shock type for 1951 is from owners, not the factory (draft).' },
  { id: 'ubnut', name: 'U-bolt nuts', qty: 4, cls: 'steel', step: 7, ex: [0, -6, 0], what: 'Clamp the spring to the axle pad.', check: 'Support the axle with a jack before loosening. Factory torque on reassembly: 75-90 ft-lb (1/2-ton).' },
  { id: 'uplate', name: 'U-bolt plate', qty: 1, cls: 'steel', step: 7, ex: [0, -3.5, 0], what: 'Plate under the axle that the U-bolts pass through.', check: 'Check for cracks around the holes.' },
  { id: 'ubolt', name: 'Spring U-bolts', qty: 2, cls: 'steel', step: 7, ex: [0, 16, 0], what: 'Wrap over the spring and clamp it to the axle.', check: 'Fit new U-bolts. They stretch when torqued.' },
  { id: 'spin', name: 'Spring pin, front eye', qty: 1, cls: 'steel', step: 8, ex: [-6, 0, 0], what: 'Pins the front spring eye to the frame hanger.', check: 'Replace with new bushings from a spring pin and shackle kit.' },
  { id: 'shackle', name: 'Spring shackle, rear eye', qty: 1, cls: 'steel', step: 8, ex: [6, 4, 0], what: 'Swinging link that lets the spring lengthen as it flexes.', check: 'Worn shackle bushings let the axle shift. Replace as a set.' },
  { id: 'spring', name: 'Front leaf spring', qty: 1, cls: 'spring', step: 8, ex: [0, 8, 0], what: 'Carries the front of the truck and locates the axle.', check: 'Look for cracked or shifted leaves and a broken center bolt. Leaf count shown is illustrative.' },
  { id: 'axle', name: 'Front axle (I-beam)', qty: 1, cls: 'iron', step: 0, ex: [0, 0, 0], what: 'Forged I-beam that carries both knuckles. Stays on the truck for this job; it comes out only to replace it or fit a dropped axle.', check: 'Check the kingpin bores in the axle eyes for wear; oversize kingpins exist for worn bores.' },
];

const STEPS = [
  { t: 'Assembled', d: 'Driver-side front axle end with the wheel, hub and brake already removed (Plate 5-1). Frame on jack stands, axle held by a jack.' },
  { t: 'Disconnect the tie rod end', d: 'Pull the cotter pin, remove the castle nut and pop the ball stud out of the steering arm with a puller or pickle fork.' },
  { t: 'Remove the expansion plugs', d: 'Pierce each plug with a punch and pry it out of the top and bottom of the knuckle.' },
  { t: 'Remove the lock pin', d: 'Take off the nut and washer, then drive the lock pin out of the axle eye toward its small end.' },
  { t: 'Drive out the kingpin', d: 'Drive the kingpin up and out with a brass drift. Lift the knuckle off and catch the thrust bearing and shims.' },
  { t: 'Replace the bushings', d: 'Press both bushings out of the knuckle. Fit new ones with the oil groove lined up with the grease fitting. Factory floating bushings need no reaming; pressed aftermarket bushings must be reamed in line.' },
  { t: 'Remove the shock absorber', d: 'Unbolt the shock from the axle bracket and the frame.' },
  { t: 'Remove the U-bolts', d: 'With the axle supported, remove the four nuts, the U-bolt plate and both U-bolts.' },
  { t: 'Remove the spring', d: 'Drive out the front spring pin, unbolt the rear shackle, and lower the spring off the axle pad.' },
];

/* ---------- geometry (inches) ---------- */
const cylY = (r, y0, y1, m, seg = 32) => mesh(new THREE.CylinderGeometry(r, r, y1 - y0, seg), m, 0, (y0 + y1) / 2, 0);
const cylX = (r, x0, x1, m, seg = 24) => { const o = mesh(new THREE.CylinderGeometry(r, r, x1 - x0, seg), m); o.rotation.z = Math.PI / 2; o.position.x = (x0 + x1) / 2; return o; };
const cylZ = (r, z0, z1, m, seg = 24) => { const o = mesh(new THREE.CylinderGeometry(r, r, z1 - z0, seg), m); o.rotation.x = Math.PI / 2; o.position.z = (z0 + z1) / 2; return o; };
const ringY = (ri, ro, y0, y1, m, seg = 40) => mesh(lathe([[ri, y0], [ro, y0], [ro, y1], [ri, y1], [ri, y0]], seg), m);
const SZ = -12.5; // spring centerline (z)

function build(m) {
  const G = {}; const add = (id, ...o) => { const g = G[id] || (G[id] = new THREE.Group()); o.forEach(x => g.add(x)); return g; };

  /* axle: eye boss around the kingpin, I-beam running inboard with a spring pad */
  { const eye = ringY(.48, 1.35, -1.9, 1.9, m.iron, 48);
    const I = [[-1.6, -1.1], [-1.6, 1.1], [-1.25, 1.1], [-1.25, .25], [1.25, .25], [1.25, 1.1], [1.6, 1.1], [1.6, -1.1], [1.25, -1.1], [1.25, -.25], [-1.25, -.25], [-1.25, -1.1]];
    const yA = z => z > -2 ? 0 : z > -9 ? (-(z + 2) / 7) * 1.2 : z > -16 ? 1.2 : 1.2 - (-(z + 16) / 10) * 2.6;
    const path = []; for (let z = -1.0; z >= -32; z -= .5) path.push(V(0, yA(z), z));
    const beam = mesh(sweep(I, path, V(1, 0, 0)), m.iron);
    const pad = mesh(new THREE.BoxGeometry(3.2, .5, 2.8), m.iron, 0, 3.05, SZ);
    const lpBoss = cylX(.5, -1.6, 1.6, m.iron, 20); lpBoss.position.set(0, .3, -.75);
    add('axle', eye, beam, pad, lpBoss); }

  /* kingpin with the lock-pin notch suggested by a ring */
  add('kingpin', cylY(.43, -3.9, 3.9, m.steel, 28), ringY(.38, .44, .1, .5, m.dark, 28));
  /* knuckle: upper and lower yokes, upright, tapered spindle, steering arm */
  { const yU = ringY(.56, 1.25, 2.1, 3.6, m.iron, 40), yL = ringY(.56, 1.25, -3.6, -2.1, m.iron, 40);
    const up = mesh(new THREE.BoxGeometry(2.0, 7.2, 1.3), m.iron, 0, 0, 1.55);
    const brU = mesh(new THREE.BoxGeometry(1.8, 1.5, 1.4), m.iron, 0, 2.85, .9), brL = mesh(new THREE.BoxGeometry(1.8, 1.5, 1.4), m.iron, 0, -2.85, .9);
    const spindle = mesh(lathe([[0, 2.2], [1.35, 2.2], [1.35, 2.9], [1.0, 3.2], [.82, 4.0], [.82, 6.4], [.62, 6.8], [.6, 8.6], [.5, 8.8], [.5, 9.6], [0, 9.6]], 40), m.steel); spindle.rotation.x = Math.PI / 2;
    const arm = tubeMesh([V(.6, -2.9, .2), V(3.0, -3.1, -.4), V(6.0, -3.3, -2.4)], .42, m.iron, 14);
    const armEye = cylY(.7, -3.75, -2.85, m.iron, 24); armEye.position.set(6.2, -3.3, -2.6);
    add('knuckle', yU, yL, up, brU, brL, spindle, arm, armEye); }
  add('bushU', ringY(.44, .56, 2.15, 3.55, m.bronze, 32));
  add('bushL', ringY(.44, .56, -3.55, -2.15, m.bronze, 32));
  add('thrust', ringY(.45, 1.2, -2.1, -1.92, m.steel, 40), ringY(.6, 1.05, -2.02, -1.98, m.dark, 40));
  add('shims', ringY(.45, 1.1, 1.92, 1.97, m.steel, 40), ringY(.45, 1.1, 2.0, 2.05, m.steel, 40));
  add('plugU', mesh(lathe([[0, 3.62], [.62, 3.62], [.6, 3.72], [0, 3.76]], 32), m.steel));
  add('plugL', mesh(lathe([[0, -3.62], [.62, -3.62], [.6, -3.72], [0, -3.76]], 32), m.steel));
  { const lp = cylX(.24, -1.9, 1.7, m.steel, 16); lp.position.set(0, .3, -.75); add('lockpin', lp, (() => { const h = cylX(.32, -2.1, -1.9, m.steel, 16); h.position.set(0, .3, -.75); return h; })()); }
  { const n = mesh(hexGeo(.75, .35), m.steel); n.rotation.z = Math.PI / 2; n.position.set(2.05, .3, -.75); const w = cylX(.45, 1.75, 1.85, m.steel, 24); w.position.set(0, .3, -.75); add('lpnut', n, w); }

  /* tie rod end under the steering arm, tube running inboard */
  { const P = V(6.2, -3.3, -2.6);
    const body = mesh(lathe([[0, -5.6], [.95, -5.5], [1.05, -4.9], [.8, -4.4], [0, -4.4]], 32), m.steel); body.position.set(P.x, 0, P.z);
    const stud = mesh(lathe([[0, -4.4], [.45, -4.4], [.32, -2.8], [.25, -2.4], [.25, -2.0], [0, -2.0]], 24), m.steel); stud.position.set(P.x, 0, P.z);
    const tube = tubeMesh([V(P.x, -4.95, P.z - .8), V(P.x, -4.95, P.z - 4), V(P.x, -4.95, -30)], .45, m.steel, 14);
    const clamp = mesh(new THREE.BoxGeometry(1.2, 1.2, 1.4), m.steel, P.x, -4.95, P.z - 2.2);
    add('tre', body, stud, tube, clamp);
    const n = mesh(hexGeo(.75, .4), m.steel, P.x, -2.6, P.z); add('trenut', n);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; const c = mesh(new THREE.BoxGeometry(.2, .22, .2), m.steel, P.x + Math.cos(a) * .32, -2.3, P.z + Math.sin(a) * .32); add('trenut', c); }
    add('trecot', tubeMesh([V(P.x - .8, -2.25, P.z), V(P.x + .7, -2.25, P.z), V(P.x + .9, -2.45, P.z + .2), V(P.x + .7, -2.6, P.z + .4)], .06, m.steel, 6, .2)); }

  /* leaf spring over the axle pad: main leaf on top with eyes, shorter leaves below */
  const NL = 7, T = .27, L = 38, top = 3.3 + NL * T;
  { const g = new THREE.Group();
    for (let k = 0; k < NL; k++) {
      const ll = L * (1 - k * .12), y0 = top - k * T, pts = [];
      for (let i = 0; i <= 30; i++) { const x = -ll / 2 + ll * i / 30, u = x / (L / 2); pts.push(V(x, y0 + 1.6 * u * u, 0)); }
      g.add(mesh(sweep(rrect(T * .9, 2.0, .05, 1), pts, V(0, 0, 1)), m.spring));
    }
    for (const sx of [-1, 1]) g.add(mesh(new THREE.TorusGeometry(.75, .22, 10, 24), m.spring, sx * L / 2, top + 1.6 + .75, 0));
    g.add(cylY(.2, 3.1, top + .4, m.steel, 12));
    g.position.z = SZ; add('spring', g); }
  // U-bolts over the spring, plate and nuts under the axle
  { const g = new THREE.Group();
    for (const dx of [-1.6, 1.6]) g.add(tubeMesh([V(dx, -1.4, -1.15), V(dx, top + .3, -1.15), V(dx, top + .55, -.6), V(dx, top + .6, 0), V(dx, top + .55, .6), V(dx, top + .3, 1.15), V(dx, -1.4, 1.15)], .22, m.steel, 10, .2));
    g.position.z = SZ; add('ubolt', g); }
  add('uplate', mesh(new THREE.BoxGeometry(4.2, .4, 3.4), m.steel, 0, -.8, SZ));
  for (const dx of [-1.6, 1.6]) for (const dz of [-1.15, 1.15]) add('ubnut', mesh(hexGeo(.7, .5), m.steel, dx, -1.25, SZ + dz));
  // spring pin (front eye) and shackle (rear eye)
  { const ey = top + 1.6 + .75; add('spin', (() => { const p = cylZ(.32, -1.6, 1.6, m.steel, 16); p.position.set(-L / 2, ey, SZ); return p; })(), mesh(hexGeo(.7, .4), m.steel, -L / 2, ey, SZ + 1.7)).children.at(-1).rotation.x = Math.PI / 2;
    const sh = new THREE.Group(); for (const dz of [-1.3, 1.3]) sh.add(mesh(new THREE.BoxGeometry(1.0, 4.2, .25), m.steel, L / 2 + .3, ey + 1.6, SZ + dz));
    for (const yy of [ey, ey + 3.2]) { const p = cylZ(.3, -1.6, 1.6, m.steel, 16); p.position.set(L / 2 + (yy > ey ? .6 : 0), yy, SZ); sh.add(p); }
    add('shackle', sh); }
  // tube shock between an axle bracket and the frame
  { const a = V(-3.2, .6, SZ + 2.4), b = V(-5.5, 10.5, SZ + 2.4), d = b.clone().sub(a), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize());
    const body = mesh(new THREE.CylinderGeometry(.85, .85, d.length() * .55, 24), m.dark); body.quaternion.copy(q); body.position.copy(a).addScaledVector(d, .3);
    const rod = mesh(new THREE.CylinderGeometry(.25, .25, d.length() * .5, 12), m.steel); rod.quaternion.copy(q); rod.position.copy(a).addScaledVector(d, .72);
    const e1 = mesh(new THREE.TorusGeometry(.45, .16, 8, 20), m.dark, a.x, a.y, a.z), e2 = mesh(new THREE.TorusGeometry(.45, .16, 8, 20), m.dark, b.x, b.y, b.z);
    add('shock', body, rod, e1, e2); }

  /* context: frame rail and spring hangers (ghosted) */
  const ctx = new THREE.Group(); const fy = top + 1.6 + 5;
  ctx.add(mesh(new THREE.BoxGeometry(52, 5.5, 2.4), m.ghost, 0, fy + 1.5, SZ));
  ctx.add(mesh(new THREE.BoxGeometry(2.2, 4, 2.6), m.ghost, -L / 2, fy - 2.2, SZ));
  ctx.add(mesh(new THREE.BoxGeometry(2.2, 2, 2.6), m.ghost, L / 2 + .6, fy - 1, SZ));
  return { G, ctx };
}

export default {
  PLATE, PARTS, STEPS, SOURCES, build,
  view: { center: [0, 3, -6], dir: [.9, .5, 1] },
  mainAxis: [[0, -10, 0], [0, 10, 0]],
  showAt0: ['knuckle', 'tre', 'spring', 'axle', 'shock'],
  axes: [{ a: [0, -14, 0], b: [0, 22, 0] }, { a: [-27, 7.54, SZ], b: [27, 7.54, SZ] }],
};
