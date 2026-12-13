/* Saginaw manual recirculating-ball steering gear, bench teardown. Exploded shop-manual plate.
   Geometry in inches. Worm shaft along x (input end at -x), pitman (sector) shaft along y (pitman end down), side cover on top.
   Part names and teardown order follow the GM (Buick) 1963 chassis service manual's Saginaw gear section. Every dimension is proportional, not measured. */
import * as THREE from 'three';
import { V, lathe, hexGeo, mesh, tubeMesh } from '../core.js';

const SOURCES = [
  { id: 'b1', t: '1963 Buick chassis service manual, section 8-A manual steering gear (Team Buick library)', u: 'https://www.teambuick.com/reference/library/63_chassis_l/files/8-a.pdf', what: 'Saginaw recirculating ball worm and nut gear. Part names, disassembly order, 50 balls of 9/32 in (2 circuits of 25), worm bearing preload 2-7 in-lb, over-center 4-8 in-lb higher, 13 in-lb max total; lash adjuster shims .063-.069 in' },
  { id: 'b2', t: 'Chevy Hardcore: Tri-Five manual steering box rebuild with Borgeson', u: 'https://www.chevyhardcore.com/?p=6286', what: 'Rebuild with a Borgeson kit: worm bearing preload 5-8 in-lb, over-center 4-10 in-lb above that, lash adjuster lock nut 25 ft-lb, 11 oz lithium complex EP-2 grease; tools' },
  { id: 'b3', t: 'Borgeson: Saginaw 525 16:1 worm assembly rebuild kit', u: 'https://www.borgeson.com/525-Series-16-1-Worm-Assembly-Rebuild-Kit.html', what: '4 ball guides, 1 ball guide clamp with 2 screws, 54 balls for the 16:1 worm; 24:1 kit also sold' },
  { id: 'b4', t: 'OPGI: Saginaw 525 manual steering gearbox, 1965-88', u: 'https://www.opgi.com/chassis-suspension/steering-components/steering-gearbox-525-manual-1965-88-PP04905.html', what: 'Saginaw-style 525 manual gearbox; fitment includes 1965-77 Chevelle and 1965-87 El Camino' },
  { id: 'b5', t: 'Classic Nova: OER 1964-79 GM manual steering gear box, 16:1', u: 'https://www.classicnova.ca/oer-1964-79-gm-steering-gear-box-manual-16-1-ratio-4', what: 'Saginaw 525-style manual box, 16:1, 4 turns lock to lock. Fitment includes 1970-79 Camaro, Nova, Impala; 1970-74 Bel Air; 1970-73 Chevelle. 1970-up input shaft differs from 1964-69: earlier cars need coupler 7818568' },
];

const PLATE = {
  title: 'Manual steering gear (Saginaw recirculating ball)',
  vehicle: 'GM cars with Saginaw manual steering',
  sub: 'Saginaw manual recirculating-ball gear · worm and ball nut · bench teardown',
  plate: 'Plate 3-6', section: 'Steering', drawnTo: 'Proportions only',
  status: 'draft',
  drawingNote: 'Drawing: part names and order follow the 1963 GM (Buick) service manual for the Saginaw gear. Every dimension is in proportion, not measured. Ball count is drawn from that manual; other Saginaw gears differ.',
  partNote: 'Names follow the 1963 GM service manual. The adjustment figures below come from a 1963 Buick manual and a Borgeson rebuild article, not a Chevrolet manual for these years.',
  facts: [
    ['Gear type', 'Saginaw recirculating ball, worm and nut', 'sourced', ['b1', 'b4']],
    ['Balls (1963 GM manual)', '50 balls of 9/32 in, two circuits of 25: 19 in each circuit plus 6 in each return guide', 'sourced', ['b1']],
    ['Balls (Borgeson 525, 16:1 kit)', '54 balls, 4 ball guides, 1 clamp with 2 screws', 'sourced', ['b3']],
    ['Worm bearing preload', '2-7 in-lb (1963 GM manual); 5-8 in-lb with a Borgeson kit', 'draft', ['b1', 'b2']],
    ['Over-center preload', '4-8 in-lb above worm bearing preload, 13 in-lb max total (1963 GM manual); 4-10 in-lb above (Borgeson)', 'draft', ['b1', 'b2']],
    ['Lash adjuster lock nut', '25 ft-lb (Borgeson rebuild article)', 'draft', ['b2']],
    ['Lubricant', '11 oz lithium complex EP-2 grease; do not overfill (Borgeson rebuild article)', 'draft', ['b2']],
    ['Ratio (525 replacement)', '16:1, 4 turns lock to lock; 24:1 worm kits also sold', 'sourced', ['b5', 'b3']],
    ['1964-69 vs 1970-up', 'Input shaft and spline differ; earlier cars need a different coupler', 'sourced', ['b5']],
    ['Chevrolet factory specs', 'Not transcribed yet. Need the factory Chevrolet shop manual table', 'missing', []],
  ],
  job: { where: 'Bench job after the box is off the car', level: 'Advanced',
    time: 'Not estimated yet',
    tools: ['Bench vise', 'Inch-pound torque wrench (for preload)', 'Punch and hammer for the adjuster lock nut', 'Screwdriver', 'Seal sockets or drivers', 'Bearing puller and slide hammer', 'Press for the pitman shaft bushings', 'Brass drift', 'Clean tray for the balls'],
    safety: ['Center the gear before removing the side cover so the pitman shaft slides out.', 'Keep both ball circuits apart and count the balls.', 'Do not turn the worm to either end hard with the ball nut on: the guides can be damaged.', 'Set worm bearing preload first, then over-center preload.'] },
};

const NUT = { l: 3.4, w: 2.6 }, SEC = { z: -2.7 };
const PARTS = [
  { id: 'lanut', name: 'Lash adjuster lock nut', qty: 1, cls: 'steel', step: 1, ex: [0, 9, 0], what: 'Locks the lash adjuster screw in the side cover.', check: 'Torque on reassembly from the source table.' },
  { id: 'scbolts', name: 'Side cover bolts', qty: 3, cls: 'steel', step: 1, ex: [0, 6, 0], what: 'Hold the side cover to the housing.', check: 'Center the gear first.' },
  { id: 'cover', name: 'Side cover', qty: 1, cls: 'iron', step: 2, ex: [0, 12, 0], what: 'Closes the sector shaft bore and carries the lash adjuster.', check: 'Unscrew it off the adjuster by turning the adjuster clockwise.' },
  { id: 'lash', name: 'Lash adjuster and shim', qty: 1, cls: 'steel', step: 2, ex: [0, 8, -2], what: 'Screw in the end of the pitman shaft that sets over-center preload.', check: 'Shims come in .063-.069 in steps for end play in the shaft slot.' },
  { id: 'gasket', name: 'Side cover gasket', qty: 1, cls: 'rubber', step: 2, ex: [0, 5, 0], what: 'Seals the side cover.', check: 'Discard. Fit a new one.' },
  { id: 'sector', name: 'Pitman shaft (sector shaft)', qty: 1, cls: 'steel', step: 3, ex: [0, 4, -8], what: 'Output shaft. Its gear sector meshes with the teeth on the ball nut; the pitman arm splines to its lower end.', check: 'Check the sector teeth and the bushing journals.' },
  { id: 'pseal', name: 'Pitman shaft seal', qty: 1, cls: 'rubber', step: 3, ex: [0, -6, 0], what: 'Seals the pitman shaft where it leaves the housing.', check: 'Pry out; fit a new one.' },
  { id: 'adjnut', name: 'Worm bearing adjuster lock nut', qty: 1, cls: 'steel', step: 4, ex: [5, 0, 0], what: 'Locks the worm bearing adjuster.', check: 'Loosen with a punch.' },
  { id: 'adj', name: 'Worm bearing adjuster', qty: 1, cls: 'iron', step: 4, ex: [8, 0, 0], what: 'Threaded plug that sets worm bearing preload. Holds the lower worm bearing.', check: 'Set preload before the over-center adjustment.' },
  { id: 'lbrg', name: 'Lower worm bearing and retainer', qty: 1, cls: 'steel', step: 4, ex: [6.5, -3, 0], what: 'Bearing at the adjuster end of the worm.', check: 'Pry the retainer out of the adjuster to free it.' },
  { id: 'worm', name: 'Worm shaft', qty: 1, cls: 'steel', step: 5, ex: [6, 0, 10], what: 'Input shaft with the worm groove the balls ride in.', check: 'Check the groove and bearing races for pitting.' },
  { id: 'ubrg', name: 'Upper worm bearing', qty: 1, cls: 'steel', step: 5, ex: [-6, 0, 4], what: 'Bearing at the input end of the worm.', check: 'Replace with its cup.' },
  { id: 'clamp', name: 'Ball return guide clamp and screws', qty: 1, cls: 'steel', step: 6, path: [[5, [6, 0, 10]]], ex: [6, 6, 17], what: 'Holds the return guides on the ball nut.', check: 'New clamp and screws come in rebuild kits.' },
  { id: 'guides', name: 'Ball return guides', qty: '2 pairs', cls: 'steel', step: 6, path: [[5, [6, 0, 10]]], ex: [6, 4, 17], what: 'Tubes that return each circuit of balls from one end of the nut to the other.', check: 'Fill each with its balls on reassembly.' },
  { id: 'balls', name: 'Balls', qty: 50, cls: 'chrome', step: 6, path: [[5, [6, 0, 10]]], ex: [6, -4.5, 15.5], what: 'Steel balls rolling between the worm and the nut in two circuits.', check: 'Count them. 50 in two circuits of 25 per the 1963 GM manual; other gears differ.' },
  { id: 'nut', name: 'Ball nut', qty: 1, cls: 'iron', step: 6, path: [[5, [6, 0, 10]]], ex: [6, 0, 15.5], what: 'Nut that rides the worm on the balls. Its teeth drive the sector.', check: 'Turn the worm until all balls drop out, then slide the nut off.' },
  { id: 'wseal', name: 'Worm shaft seal', qty: 1, cls: 'rubber', step: 7, ex: [-8, 0, 0], what: 'Seals the input end of the worm shaft.', check: 'Pry out; fit a new one.' },
  { id: 'housing', name: 'Gear housing', qty: 1, cls: 'iron', step: 0, ex: [0, 0, 0], what: 'Cast housing that bolts to the frame.', check: 'Check the pitman shaft bushings; press in new ones if worn.' },
];

const STEPS = [
  { t: 'Assembled', d: 'Gear off the car, pitman arm removed, clamped in a bench vise. Turn the worm to the center of travel.' },
  { t: 'Remove lock nut and cover bolts', d: 'Remove the lash adjuster lock nut and the three side cover bolts.' },
  { t: 'Remove the side cover', d: 'Turn the lash adjuster clockwise to back the cover off it. Slide the adjuster and shim out of the pitman shaft slot. Discard the gasket.' },
  { t: 'Remove the pitman shaft', d: 'Pull the pitman shaft out of the housing and pry out its seal.' },
  { t: 'Remove the worm bearing adjuster', d: 'Loosen the lock nut and unscrew the adjuster. Pry the retainer out to free the lower bearing.' },
  { t: 'Remove the worm and ball nut', d: 'Slide the worm shaft and ball nut assembly out with the upper worm bearing.' },
  { t: 'Strip the ball nut', d: 'Remove the clamp and return guides, turn the worm until all the balls drop out, then slide off the nut.' },
  { t: 'Remove the worm shaft seal', d: 'Pry out the seal. Reassemble in reverse, then set worm bearing preload and over-center preload.' },
];

/* ---------- geometry (inches) ---------- */
const cyl = (r, a, b, m, seg = 24) => { const d = b.clone().sub(a), o = mesh(new THREE.CylinderGeometry(r, r, d.length(), seg), m); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); o.position.copy(a).addScaledVector(d, .5); return o; };
const ringX = (ri, ro, x0, x1, m, seg = 40) => { const o = mesh(lathe([[ri, x0], [ro, x0], [ro, x1], [ri, x1], [ri, x0]], seg), m); o.rotation.z = -Math.PI / 2; return o; };
const ringY = (ri, ro, y0, y1, m, seg = 40) => mesh(lathe([[ri, y0], [ro, y0], [ro, y1], [ri, y1], [ri, y0]], seg), m);

function build(m) {
  const G = {}; const add = (id, ...o) => { const g = G[id] || (G[id] = new THREE.Group()); o.forEach(x => g.add(x)); return g; };

  /* housing: worm bore along x, sector bore along y, mounting bosses */
  { const wb = ringX(2.45, 2.85, -4.2, 4.2, m.iron, 48);
    const sb = ringY(1.75, 2.15, -2.6, 1.6, m.iron, 48); sb.position.z = SEC.z;
    const neck = ringY(.72, 1.15, -4.6, -2.6, m.iron, 32); neck.position.z = SEC.z;
    const web = mesh(new THREE.BoxGeometry(5.6, 3.2, 2.0), m.iron, 0, -.6, -2.2);
    const bosses = [[-3.4, -2.6], [3.4, -2.6], [0, -5.2]].map(([x, z]) => cyl(.65, V(x, -2.8, z), V(x, 1.0, z), m.iron, 16));
    const inEnd = ringX(.55, 2.85, -4.5, -4.2, m.iron, 48), inNeck = ringX(.55, 1.2, -5.0, -4.5, m.iron, 32), adjEnd = ringX(1.65, 2.85, 4.2, 4.5, m.iron, 48);
    add('housing', wb, sb, neck, web, inEnd, inNeck, adjEnd, ...bosses); }

  /* worm shaft: input spline end at -x, worm groove section */
  { const sh = cyl(.42, V(-9, 0, 0), V(4.4, 0, 0), m.steel, 24);
    const worm = []; for (let i = 0; i <= 120; i++) { const t = i / 120, a = t * Math.PI * 2 * 5; worm.push(V(-2.6 + t * 5.2, Math.cos(a) * .82, Math.sin(a) * .82)); }
    const groove = tubeMesh(worm, .16, m.dark, 240, .5);
    const core = cyl(.85, V(-2.7, 0, 0), V(2.7, 0, 0), m.steel, 32);
    const spl = cyl(.46, V(-9.6, 0, 0), V(-7.6, 0, 0), m.steel, 12);
    add('worm', sh, core, groove, spl); }
  add('ubrg', ringX(.42, 1.35, -3.9, -3.1, m.steel, 32), ringX(.9, 1.2, -3.95, -3.05, m.dark, 32));
  add('lbrg', ringX(.42, 1.35, 3.1, 3.9, m.steel, 32), ringX(.9, 1.2, 3.05, 3.95, m.dark, 32));
  add('adj', ringX(.5, 1.72, 4.1, 5.6, m.iron, 48), (() => { const h = mesh(hexGeo(1.0, .5), m.iron); h.rotation.z = Math.PI / 2; h.position.x = 5.85; return h; })());
  add('adjnut', ringX(1.75, 2.35, 4.6, 5.1, m.steel, 8));
  add('wseal', ringX(.42, 1.0, -5.0, -4.6, m.rubber, 32));

  /* ball nut with rack teeth facing the sector (-z), return guides on top, clamp */
  { const body = mesh(new THREE.BoxGeometry(NUT.l, NUT.w, NUT.w), m.iron);
    const bore = ringX(.86, 1.1, -NUT.l / 2 - .01, NUT.l / 2 + .01, m.dark, 32);
    const teeth = [-.9, 0, .9].map(x => mesh(new THREE.BoxGeometry(.55, 1.4, .6), m.iron, x, 0, -NUT.w / 2 - .25));
    add('nut', body, bore, ...teeth); }
  add('guides', ...[-.75, .75].map(x => tubeMesh([V(x - .55, NUT.w / 2 - .1, -.5), V(x - .55, NUT.w / 2 + .5, -.2), V(x, NUT.w / 2 + .75, 0), V(x + .55, NUT.w / 2 + .5, .2), V(x + .55, NUT.w / 2 - .1, .5)], .2, m.steel, 16, .4)));
  add('clamp', mesh(new THREE.BoxGeometry(2.8, .12, 1.4), m.steel, 0, NUT.w / 2 + 1.0, 0), ...[-1.1, 1.1].map(x => mesh(hexGeo(.35, .25), m.steel, x, NUT.w / 2 + 1.15, 0)));
  { const s = new THREE.SphereGeometry(.14, 8, 6), arr = [];
    for (let c = 0; c < 2; c++) for (let i = 0; i < 25; i++) { const t = i / 24, a = t * Math.PI * 2 * 1.7 + c * Math.PI; arr.push(mesh(s, m.chrome, -1.5 + c * 1.6 + t * 1.3, Math.cos(a) * .85, Math.sin(a) * .85)); }
    add('balls', ...arr); }

  /* pitman (sector) shaft along y: sector gear meeting the nut teeth, spline end down; lash adjuster in the top */
  { const sh = cyl(.72, V(0, -6.2, SEC.z), V(0, 1.3, SEC.z), m.steel, 28);
    const spl = cyl(.66, V(0, -7.4, SEC.z), V(0, -6.2, SEC.z), m.steel, 16);
    const sector = [-.6, 0, .6].map(dx => mesh(new THREE.BoxGeometry(.5, 1.4, 1.6), m.steel, dx, 0, SEC.z + 1.3));
    const hub = cyl(1.35, V(0, -.8, SEC.z), V(0, .8, SEC.z), m.steel, 32);
    add('sector', sh, spl, hub, ...sector); }
  add('pseal', ringY(.72, 1.15, -5.0, -4.6, m.rubber, 32).translateZ(SEC.z));
  add('lash', cyl(.32, V(0, 1.2, SEC.z), V(0, 3.6, SEC.z), m.steel, 14), cyl(.55, V(0, 1.2, SEC.z), V(0, 1.55, SEC.z), m.steel, 20), ringY(.33, .6, 1.6, 1.68, m.steel, 20).translateZ(SEC.z));
  add('gasket', ringY(1.6, 2.4, 1.62, 1.7, m.rubber, 40).translateZ(SEC.z));
  add('cover', ringY(.35, 2.4, 1.7, 2.3, m.iron, 40).translateZ(SEC.z), ringY(.35, .9, 2.3, 2.9, m.iron, 24).translateZ(SEC.z));
  add('scbolts', ...[0, 1, 2].map(i => { const a = i / 3 * Math.PI * 2 + .5; return mesh(hexGeo(.55, .35), m.steel, Math.cos(a) * 2.0, 2.5, SEC.z + Math.sin(a) * 2.0); }));
  add('lanut', mesh(hexGeo(.7, .4), m.steel, 0, 3.1, SEC.z));

  /* no context drawn: bench job */
  const ctx = new THREE.Group();
  return { G, ctx };
}

export default {
  PLATE, PARTS, STEPS, SOURCES, build,
  view: { center: [3, 1, 0], dir: [.55, .6, 1] },
  mainAxis: [[-10, 0, 0], [10, 0, 0]],
  showAt0: ['housing', 'worm', 'sector', 'cover', 'adj'],
  axes: [{ a: [-14, 0, 0], b: [24, 0, 0] }, { a: [0, -10, SEC.z], b: [0, 16, SEC.z] }],
};
