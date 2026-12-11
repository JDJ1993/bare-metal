/* Front wheel brake, driver side: 1951 Chevrolet 3100 (1/2-ton). Exploded shop-manual plate.
   Geometry is built in inches (group scaled by IN). The spindle axis is +z (outboard), +y up, -x toward the front of the truck.
   Sourced: Bendix duo-servo (self-energizing) drums from 1951 on 1/2-tons; 11 x 2 in front shoes; 6 on 5.5 in bolt circle;
   factory ball-type front wheel bearings. Everything else is drawn in proportion to those sizes and is marked draft. */
import * as THREE from 'three';
import { V, lathe, coil, tubeMesh, hexGeo, mesh, grp, rrect } from '../core.js';

export const SOURCES = [
  { id: 's1', t: 'Old Chevy Trucks: brake system changes', u: 'https://oldchevytrucks.com/blog/2010/02/brake-system-changes', what: 'Huck brakes on 1/2-tons through 1950; Bendix system from 1951, single adjuster per backing plate' },
  { id: 's2', t: 'Classic Parts: (1951-63) Brake Shoes, Front', u: 'https://classicparts.com/1951-63-brake-shoes-front', what: '11 x 2 in front shoes, 1951-63 Chevrolet and GMC 1/2-ton trucks' },
  { id: 's3', t: 'Classic Truck: brake drum, front or rear, 6 lug, 1951-1970', u: 'https://www.classictruck.ca/brakes/drum-brakes/brake-drum/chevy-gmc-truck-brake-drum-front-rear-6-lug-1951', what: '6 on 5.5 in bolt circle; fits 11 x 2 in and 11 x 1-3/4 in shoes' },
  { id: 's4', t: 'Classic Parts: (1941-57) Roller Bearing Upgrade Kit, 1/2 Ton', u: 'https://classicparts.com/1941-57-roller-bearing-upgrade-kit-1-2-ton', what: 'Factory front wheel bearings were ball bearings (inner and outer) with grease seals' },
  { id: 's5', t: 'Greg Wapling: 1951 Chevrolet truck', u: 'https://hotrod.gregwapling.com/chev-trucks-47-55/1951chevrolet-truck.html', what: '1951 added self-energizing Bendix brakes' },
  { id: 's6', t: '1948-51 Chevrolet Truck Shop Manual, Section 5 Brakes, p. 5-2 (1951 1/2-ton description)', u: 'https://chevy.oldcarmanualproject.com/1948_51truckshop/51ctsm0502.htm', what: 'Factory: Duo-Servo single-anchor brakes on all 1951 1/2-tons; 11 in drums; front shoes 2 in wide, rear 1-3/4 in; bonded linings' },
  { id: 's7', t: '1948-51 Chevrolet Truck Shop Manual, Section 3, pp. 3-7, 3-8 and 3-16 (front wheel bearings)', u: 'https://chevy.oldcarmanualproject.com/1948_51truckshop/51ctsm0308.htm', what: 'Factory: front wheel bearing adjustment and torque; ball bearings packed with short-fibre high melting point lubricant' },
  { id: 's8', t: '1948-51 Chevrolet Truck Shop Manual, Section 5 Brakes, pp. 5-11 to 5-13 (1951 1/2-ton adjustment)', u: 'https://chevy.oldcarmanualproject.com/1948_51truckshop/51ctsm0511.htm', what: 'Factory: major adjustment, anchor nut torque, shoe clearance, notches to back off' },
  { id: 's9', t: '1948-51 Chevrolet Truck Shop Manual, Section 5 Brakes, p. 5-28 (drums)', u: 'https://chevy.oldcarmanualproject.com/1948_51truckshop/51ctsm0528.htm', what: 'Factory: drum reboring limits and runout' },
  { id: 's10', t: '1929-54 Chevrolet Master Parts & Accessories Catalog, p. 296 (Group 4.665 wheel cylinders)', u: 'https://chevy.oldcarmanualproject.com/parts/1929_54/296.htm', what: 'GM part numbers for 1951-54 1/2-ton front wheel cylinders, 1-1/8 in bore' },
  { id: 's11', t: '1929-54 Chevrolet Master Parts & Accessories Catalog, p. 321 (Group 5.017 brake shoes)', u: 'https://chevy.oldcarmanualproject.com/parts/1929_54/321.htm', what: 'GM part numbers for 1951-54 1/2-ton brake shoe units' },
];

export const PLATE = {
  title: 'Front wheel brake, driver side',
  vehicle: '1951 Chevrolet 3100 pickup (1/2-ton)',
  sub: '1951 Chevrolet 3100 ½-ton · Bendix duo-servo drum · 11 × 2 in shoes',
  plate: 'Plate 5-1', section: 'Brakes', drawnTo: '11 × 2 in drum/shoe',
  status: 'draft',
  drawingNote: "Drawing: drum and shoe sizes are drawn to the factory 11 × 2 in figures; every other dimension is in proportion, not measured. Specs are from the factory shop manual and parts catalog; the drawing is still draft until checked against a real '51 hub.",
  partNote: 'Name and position follow the Bendix duo-servo layout (factory Fig. 1, p. 5-2). GM part numbers for the wheel cylinder and shoes are in the specs, from the 1929-54 Master Parts Catalog. Old GM numbers are for identification; buy by year and size today.',
  facts: [
    ['Brake type', 'Bendix duo-servo, self-energizing drum', 'sourced', ['s1', 's5']],
    ['Drum / shoe size', '11 in drum, 11 × 2 in shoes', 'sourced', ['s6', 's2', 's3']],
    ['Wheel bolt pattern', '6 on 5.5 in', 'sourced', ['s3']],
    ['Front wheel bearings', 'Ball type, inner and outer, with grease seal. Pack with short-fibre high melting point wheel bearing grease.', 'sourced', ['s4', 's7']],
    ['Adjustment', 'Single star adjuster per backing plate (manual, not self-adjusting)', 'sourced', ['s1']],
    ['Wheel bearing adjustment', 'Wheel off, tighten the spindle nut to 33 ft-lb, then back off 1/12 to 1/6 turn (no more) to the next cotter pin hole', 'sourced', ['s7']],
    ['Brake anchor nut', '60-80 ft-lb, after centering the shoes', 'sourced', ['s8']],
    ['Shoe clearance', 'Major adjustment: back the star off 10 notches, check .010 in at toe and heel of the secondary shoe. Minor adjustment: light drag, then back off 14 notches.', 'sourced', ['s8']],
    ['Drum limits', 'Rebore past .010 in over standard to .060 in over and fit .030 in oversize facings. Never more than .060 in over. Runout .005 in max.', 'sourced', ['s9']],
    ['Wheel cylinder', '1-1/8 in bore. GM 5453817 and 5453818 (one per side; cast 5450821 and 5450822)', 'sourced', ['s10']],
    ['Brake shoe set', 'GM 3696177 per front wheel (.030 in oversize facing: 3697770)', 'sourced', ['s11']],
  ],
  job: { where: 'Driveway job', level: 'Moderate', time: 'Not estimated yet',
    tools: ['Floor jack and two jack stands', 'Lug wrench', 'Pliers (cotter pin)', 'Brake spring tool', 'Hold-down spring tool or pliers', 'Flare-nut (line) wrench', 'Seal driver or wood block', 'Wheel bearing grease', 'Brake cleaner, rags'],
    safety: ['Support the truck on jack stands, never on the jack alone.', 'Brake dust: wet-clean it, never blow it out with compressed air or dry-brush it.', 'Keep grease and fluid off the linings.', 'Work one side at a time so the other side shows how the springs go back.'] },
};

/* ---------- part data. key: callout number in disassembly order ---------- */
export const PARTS = [
  { id: 'cap', name: 'Hub grease cap', qty: 1, cls: 'steel', step: 1, ex: [0, 0, 41], what: 'Pressed into the hub to keep grease in and dirt out.', check: 'Dented caps leak dirt into the bearing. Pry evenly around the lip.' },
  { id: 'cotter', name: 'Cotter pin', qty: 1, cls: 'steel', step: 2, ex: [0, 1.6, 38.5], what: 'Locks the spindle nut so it cannot back off.', check: 'Always fit a new one.' },
  { id: 'nut', name: 'Spindle nut (slotted)', qty: 1, cls: 'steel', step: 2, ex: [0, 0, 36.6], what: 'Sets wheel bearing preload. The slots line up with the cotter pin hole.', check: 'Factory setting: 33 ft-lb with the wheel off, then back off 1/12 to 1/6 turn to the next cotter pin hole.' },
  { id: 'washer', name: 'Spindle washer', qty: 1, cls: 'steel', step: 2, ex: [0, 0, 35], what: 'Keyed washer between the nut and the outer bearing.', check: 'Replace if the tang is worn or the face is scored.' },
  { id: 'obrg', name: 'Outer wheel bearing (ball)', qty: 1, cls: 'steel', step: 3, ex: [0, 0, 33], what: 'Factory ball bearing carrying the outer end of the hub.', check: 'Clean and spin by hand: roughness, pitting or play means replace it and its race.' },
  { id: 'drum', name: 'Brake drum, 11 in', qty: 1, cls: 'iron', step: 4, ex: [0, 0, 28.5], what: 'Turns with the wheel. The shoes press outward against its inside face.', check: 'Rebore limit is .060 in over standard; runout .005 in max. Look for scoring, hard spots and cracks.' },
  { id: 'hub', name: 'Front hub with wheel studs', qty: 1, cls: 'iron', step: 4, ex: [0, 0, 21.5], what: 'Carries both bearings and the six wheel studs (6 on 5.5 in).', check: 'Check studs for stretched or damaged threads.' },
  { id: 'ibrg', name: 'Inner wheel bearing (ball)', qty: 1, cls: 'steel', step: 5, path: [[4, [0, 0, 21.5]], [5, [0, 0, 16.2]]], ex: [0, 0, 16.2], what: 'Larger ball bearing at the inboard end of the hub.', check: 'Same checks as the outer bearing.' },
  { id: 'seal', name: 'Grease seal', qty: 1, cls: 'rubber', step: 5, path: [[4, [0, 0, 21.5]], [5, [0, 0, 13.4]]], ex: [0, 0, 13.4], what: 'Keeps bearing grease from reaching the brake linings.', check: 'Always replace once removed. A leaking seal ruins linings.' },
  { id: 'rsprS', name: 'Shoe return spring, secondary (rear) shoe', qty: 1, cls: 'spring', step: 6, ex: [2.6, 3.4, 11.5], what: 'Pulls the rear shoe back onto the anchor pin when you let off the pedal.', check: 'Replace springs that are stretched, discolored from heat or have open coils.' },
  { id: 'rsprP', name: 'Shoe return spring, primary (front) shoe', qty: 1, cls: 'spring', step: 6, ex: [-2.6, 3.4, 11.5], what: 'Pulls the front shoe back onto the anchor pin.', check: 'Note which hole each spring hooks into before removing.' },
  { id: 'guide', name: 'Shoe guide plate', qty: 1, cls: 'steel', step: 6, ex: [0, 2.2, 10], what: 'Keeps the upper shoe ends square to the anchor pin.', check: 'Must sit flat; a bent plate lets shoes cock.' },
  { id: 'hdcup', name: 'Hold-down cup', qty: 2, cls: 'steel', step: 7, ex: [0, 0, 13.2], what: 'Retainer that locks onto the hold-down pin.', check: 'Press and turn a quarter turn to release.' },
  { id: 'hdspr', name: 'Hold-down spring', qty: 2, cls: 'spring', step: 7, ex: [0, 0, 11.6], what: 'Holds each shoe flat against the backing plate.', check: 'Replace with the shoes.' },
  { id: 'hdpin', name: 'Hold-down pin', qty: 2, cls: 'steel', step: 7, ex: [0, 0, -4.5], what: 'Passes through the backing plate and the shoe web.', check: 'Comes out the back once the cup is off.' },
  { id: 'shoeP', name: 'Primary (front) shoe, shorter lining', qty: 1, cls: 'shoe', step: 8, ex: [-3.2, 0, 8], what: 'Faces the front of the truck. It drags the rear shoe into the drum (the "servo" action).', check: 'Shorter lining goes to the front. Swapping primary and secondary is the classic reassembly mistake.' },
  { id: 'shoeS', name: 'Secondary (rear) shoe, longer lining', qty: 1, cls: 'shoe', step: 8, ex: [3.2, 0, 8], what: 'Does most of the stopping work, which is why its lining is longer.', check: 'Replace shoes in axle sets, both sides together.' },
  { id: 'adjspr', name: 'Adjusting screw spring', qty: 1, cls: 'spring', step: 8, ex: [0, -1.8, 11], what: 'Holds the lower shoe ends against the adjuster.', check: 'Hook it before fitting the shoes.' },
  { id: 'adj', name: 'Star adjuster (screw, pivot nut, socket)', qty: 1, cls: 'steel', step: 8, ex: [0, -3.4, 9.5], what: 'Turning the star wheel spreads the lower shoe ends to take up lining wear.', check: 'Clean the threads and grease lightly so it turns freely. Don\'t mix left and right sides.' },
  { id: 'links', name: 'Wheel cylinder links', qty: 2, cls: 'steel', step: 8, ex: [0, 3.2, 6.5], what: 'Short pushrods from the cylinder pistons to the shoe webs.', check: 'Make sure each seats in its boot and shoe notch.' },
  { id: 'wcyl', name: 'Wheel cylinder', qty: 1, cls: 'iron', step: 9, ex: [0, 3.4, 4.2], what: 'Fluid pressure pushes its two pistons out, which push the shoes into the drum.', check: 'Peel back a boot: any fluid behind it means rebuild or replace.' },
  { id: 'wcbolt', name: 'Wheel cylinder bolts', qty: 2, cls: 'steel', step: 9, ex: [0, 0, -4.5], what: 'Hold the cylinder to the backing plate from behind.', check: 'Use a flare-nut wrench on the brake line first and cap it.' },
  { id: 'wcboot', name: 'Wheel cylinder boot', qty: 2, cls: 'rubber', step: 10, rideStep: 9, ex: [0, 3.4, 4.2], what: 'Dust boot over each end of the cylinder.', check: 'Part of a rebuild kit.' },
  { id: 'wcpist', name: 'Wheel cylinder piston', qty: 2, cls: 'steel', step: 10, rideStep: 9, ex: [0, 3.4, 4.2], what: 'Pushed outward by fluid pressure.', check: 'Pitting or corrosion means replace.' },
  { id: 'wccup', name: 'Wheel cylinder cup', qty: 2, cls: 'rubber', step: 10, rideStep: 9, ex: [0, 3.4, 4.2], what: 'Rubber seal that holds pressure behind each piston.', check: 'Always replace when rebuilding. Hone or replace a pitted bore.' },
  { id: 'wcspr', name: 'Wheel cylinder spring', qty: 1, cls: 'spring', step: 10, rideStep: 9, ex: [0, 3.4, 4.2], what: 'Keeps the cups seated against the pistons.', check: 'Comes in most rebuild kits.' },
  { id: 'bleed', name: 'Bleeder screw', qty: 1, cls: 'steel', step: 10, rideStep: 9, ex: [0, 3.4, 4.2], what: 'Opened to bleed air from the system after any repair.', check: 'Soak with penetrant first; they snap easily.' },
  { id: 'anchor', name: 'Anchor pin', qty: 1, cls: 'steel', step: 11, ex: [0, 0, -7], what: 'Fixed post the shoes bear against when braking.', check: 'Check it is tight and not grooved.' },
  { id: 'bplate', name: 'Backing plate', qty: 1, cls: 'iron', step: 11, ex: [0, 0, -7], what: 'Mounts the whole brake to the steering knuckle.', check: 'Only remove to replace it. Check the shoe ledges for grooves and file them smooth.' },
];

export const STEPS = [
  { t: 'Assembled', d: 'Front wheel brake as it sits on the spindle with the wheel removed. Raise the truck, set it on jack stands, and pull the wheel first.' },
  { t: 'Remove the grease cap', d: 'Pry the cap off evenly around its lip with a flat tool.' },
  { t: 'Remove cotter pin, nut and washer', d: 'Straighten and pull the cotter pin, then unscrew the slotted spindle nut and slide off the washer.' },
  { t: 'Remove the outer bearing', d: 'Rock the drum slightly and catch the outer bearing as it slides forward.' },
  { t: 'Pull the hub and drum', d: 'Slide the hub and drum off together. If the shoes drag on a worn drum, back off the star adjuster through the backing plate slot first.' },
  { t: 'Remove the seal and inner bearing', d: 'Drive the grease seal out of the hub from the outboard side and lift out the inner bearing. Separate drum and hub only if one is being replaced.' },
  { t: 'Unhook the return springs', d: 'Photograph the brake first. Use a brake spring tool to unhook both return springs from the anchor pin, then lift off the guide plate.' },
  { t: 'Remove the hold-downs', d: 'Hold the pin from behind, press the cup and turn it a quarter turn. Remove cups, springs and pins.' },
  { t: 'Remove the shoes and adjuster', d: 'Spread the shoe tops off the anchor and lift both shoes away with the adjuster and its spring still attached. Collect the two links.' },
  { t: 'Remove the wheel cylinder', d: 'Loosen the brake line with a flare-nut wrench and cap it. Remove the two bolts from behind the backing plate.' },
  { t: 'Rebuild the wheel cylinder', d: 'Pull the boots, pistons, cups and spring. Inspect the bore. Fit a rebuild kit or replace the cylinder.' },
  { t: 'Backing plate (only if replacing)', d: 'Leave the backing plate and anchor pin on the knuckle unless they are damaged.' },
];

/* ---------- geometry (inches) ---------- */
function gearGeo(r, n, w, hole = 0) {
  const s = new THREE.Shape(), td = r * .12, P = (a, rr) => [Math.cos(a) * rr, Math.sin(a) * rr];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, da = Math.PI * 2 / n; [P(a, r - td), P(a + da * .25, r + td), P(a + da * .45, r + td), P(a + da * .7, r - td)].forEach(([x, y], j) => i === 0 && j === 0 ? s.moveTo(x, y) : s.lineTo(x, y)); }
  s.closePath(); if (hole) { const h = new THREE.Path(); h.absarc(0, 0, hole, 0, Math.PI * 2, true); s.holes.push(h); }
  const g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false, curveSegments: 8 }); g.translate(0, 0, -w / 2); return g;
}
function sector(r0, r1, a0, a1, d) {
  const s = new THREE.Shape(); s.absarc(0, 0, r1, a0, a1, false); s.absarc(0, 0, r0, a1, a0, true); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 2, curveSegments: 48 }); g.translate(0, 0, -d / 2); return g;
}
const shell = (r0, r1, a0, a1, z0, z1, seg = 48) => { // cylindrical band sector, axis z
  const g = new THREE.CylinderGeometry(1, 1, 1, seg, 1, true, 0, 1); // placeholder
  const pts = []; const s = new THREE.Shape(); s.absarc(0, 0, r1, a0, a1, false); s.absarc(0, 0, r0, a1, a0, true); s.closePath();
  const e = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false, curveSegments: seg }); e.translate(0, 0, z0); return e;
};
const LZ = (pts, m, seg = 64) => { const o = mesh(lathe(pts, seg), m); o.rotation.x = Math.PI / 2; return o; };
const LZp = (pts, m, seg = 64) => LZ(pts, m, seg); // profile [r, z]: rotation.x = +90deg maps lathe +y to +z
const cylZ = (r, z0, z1, m, seg = 32) => { const o = mesh(new THREE.CylinderGeometry(r, r, z1 - z0, seg), m); o.rotation.x = Math.PI / 2; o.position.z = (z0 + z1) / 2; return o; };
const cylX = (r, x0, x1, m, seg = 32) => { const o = mesh(new THREE.CylinderGeometry(r, r, x1 - x0, seg), m); o.rotation.z = Math.PI / 2; o.position.x = (x0 + x1) / 2; return o; };
const D = Math.PI / 180;

export function buildBrake(mats) {
  const m = mats; // {iron, steel, rubber, lining, spring, shoe, ghost}
  const G = {}; // id -> Group (in inches)
  const add = (id, ...objs) => { const g = G[id] || (G[id] = new THREE.Group()); objs.forEach(o => g.add(o)); return g; };

  /* backing plate: dished steel stamping with a curled lip and an embossed ring, plus shoe ledges */
  add('bplate', LZp([[1.35, -.06], [3.0, -.06], [3.2, .12], [3.7, .12], [3.9, -.06], [5.35, -.06], [5.62, .1], [5.78, .5], [5.78, .62], [5.68, .62], [5.68, .52], [5.54, .18], [5.3, .06], [3.86, .06], [3.66, .24], [3.24, .24], [3.04, .06], [1.35, .06], [1.35, -.06]], m.iron, 96));
  for (const a of [35, -35, 145, 215, 180 + 0, 0]) { const r = 4.85; const b = mesh(new THREE.BoxGeometry(.5, .5, .22), m.iron); b.position.set(Math.cos(a * D) * r, Math.sin(a * D) * r, .14); b.rotation.z = a * D; add('bplate', b); }
  { const slot = mesh(new THREE.BoxGeometry(.9, .32, .03), m.dark || m.rubber); slot.position.set(0, -4.65, -.05); add('bplate', slot); }
  add('anchor', grp(cylZ(.38, -.55, 1.75, m.steel), cylZ(.5, 1.55, 1.75, m.steel), (() => { const n = mesh(hexGeo(1.0, .4), m.steel); n.rotation.x = Math.PI / 2; n.position.z = -.5; return n; })()));
  G.anchor.position.set(0, 4.65, 0);

  /* wheel cylinder (body + internals), axis x, centered at (0, 3.5, .9) */
  const WC = V(0, 3.45, .95);
  { const body = grp(cylX(.56, -1.35, 1.35, m.iron, 32), (() => { const b = mesh(new THREE.BoxGeometry(1.5, .9, .5), m.iron); b.position.set(0, 0, -.6); return b; })(),
      (() => { const b = cylZ(.22, -1.0, -.6, m.iron); b.position.y = -.1; return b; })());
    for (const sx of [-1, 1]) { const lip = cylX(.62, sx * 1.35 - .08, sx * 1.35 + .08, m.iron); body.add(lip); }
    add('wcyl', body); }
  add('bleed', (() => { const g = grp(); const s = mesh(new THREE.CylinderGeometry(.13, .13, .75, 16), m.steel); s.position.y = .35; const h = mesh(hexGeo(.3, .2), m.steel); h.position.y = .55; g.add(s, h); g.position.set(.45, .45, .0); g.rotation.z = -.35; return g; })());
  { const prof = [[.0, 0], [.48, 0], [.48, .08], [.56, .14], [.42, .26], [.54, .36], [.38, .48], [.48, .58], [.26, .7], [.26, .78], [.0, .78]];
    for (const sx of [-1, 1]) { const b = mesh(lathe(prof, 40), m.rubber); b.rotation.z = -sx * Math.PI / 2; b.position.x = sx * 1.32; add('wcboot', b); } }
  for (const sx of [-1, 1]) { const p = grp(cylX(.5, -.32, .32, m.steel), cylX(.2, .32 * sx > 0 ? .32 : -.42, .32 * sx > 0 ? .42 : -.32, m.steel)); p.position.x = sx * 1.0; add('wcpist', p);
    const c = mesh(lathe([[0, 0], [.48, 0], [.5, .22], [.42, .22], [.4, .06], [0, .06]], 40), m.rubber); c.rotation.z = sx * Math.PI / 2; c.position.x = sx * .62; add('wccup', c); }
  { const sp = coil(V(-.6, 0, 0), V(.6, 0, 0), .26, 6, .035, m.spring); add('wcspr', sp); }
  for (const id of ['wcyl', 'bleed', 'wcboot', 'wcpist', 'wccup', 'wcspr']) G[id].position.copy(WC);
  for (const sx of [-1, 1]) { const l = cylX(.12, 0, 1.0, m.steel, 12); l.position.set(sx * 1.95, 3.55, .95); l.rotation.z = Math.PI / 2 + sx * .18; add('links', l); }
  for (const sx of [-1, 1]) { const b = grp(cylZ(.18, -.5, .25, m.steel, 16), (() => { const h = mesh(hexGeo(.5, .3), m.steel); h.rotation.x = Math.PI / 2; h.position.z = -.6; return h; })()); b.position.set(sx * .55, 3.35, 0); add('wcbolt', b); }

  /* shoes: web + table + bonded lining. secondary on +x (rear), primary on -x (front) */
  const shoe = (id, a0, a1, l0, l1) => {
    const g = new THREE.Group();
    g.add(mesh(sector(4.2, 5.24, a0 * D, a1 * D, .2), m.steel)).position.set(0, 0, 1.05);
    const web = g.children[0]; web.position.set(0, 0, 1.05); g.position.set(0, 0, 0);
    g.add(mesh(shell(5.24, 5.33, a0 * D, a1 * D, .05, 2.05), m.steel));
    g.add(mesh(shell(5.33, 5.49, l0 * D, l1 * D, .08, 2.02), m.lining));
    add(id, g);
  };
  shoe('shoeS', -72, 84, -66, 74);
  shoe('shoeP', 96, 252, 130, 230);

  /* return springs: anchor pin to a hole near each shoe top */
  const AP = V(0, 4.65, 1.55);
  add('rsprS', coil(V(2.3, 4.15, 1.55), AP, .2, 11, .055, m.spring, .25));
  add('rsprP', coil(V(-2.3, 4.15, 1.55), AP, .2, 11, .055, m.spring, .25));
  { const s = new THREE.Shape(); rrect(2.2, 1.1, .5, 6).forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); const h = new THREE.Path(); h.absarc(0, 0, .4, 0, Math.PI * 2, true); s.holes.push(h);
    const gp = mesh(new THREE.ExtrudeGeometry(s, { depth: .07, bevelEnabled: false }), m.steel); gp.position.set(0, 4.65, 1.3); add('guide', gp); }

  /* hold-downs at the middle of each shoe */
  for (const sx of [-1, 1]) {
    const p = V(sx * 4.72, 0, 0);
    const pin = grp(cylZ(.07, -.2, 1.85, m.steel, 10), cylZ(.25, -.28, -.2, m.steel, 20)); pin.position.copy(p); add('hdpin', pin);
    const spr = coil(V(0, 0, 1.18), V(0, 0, 1.68), .26, 4, .05, m.spring); spr.position.copy(p); add('hdspr', spr);
    const cup = mesh(lathe([[.1, 0], [.34, 0], [.38, .08], [.38, .14], [.3, .14], [.3, .06], [.1, .06]], 32), m.steel); cup.rotation.x = -Math.PI / 2; cup.position.set(p.x, p.y, 1.7); add('hdcup', cup);
  }

  /* star adjuster at the bottom between the shoe ends */
  { const g = new THREE.Group(); g.position.set(0, -4.7, 1.05);
    g.add(cylX(.3, -1.45, -.55, m.steel, 20)); // socket
    const slotL = mesh(new THREE.BoxGeometry(.25, .7, .12), m.steel); slotL.position.x = -1.5; g.add(slotL);
    const star = mesh(gearGeo(.6, 18, .28, .2), m.steel); star.rotation.y = Math.PI / 2; star.position.x = -.42; g.add(star);
    g.add(cylX(.18, -.3, .95, m.steel, 16)); g.add(cylX(.3, .7, 1.45, m.steel, 6));
    const slotR = mesh(new THREE.BoxGeometry(.25, .7, .12), m.steel); slotR.position.x = 1.5; g.add(slotR);
    add('adj', g); }
  add('adjspr', coil(V(-1.95, -4.05, 1.5), V(1.95, -4.05, 1.5), .17, 14, .05, m.spring, .25));

  /* hub: bearing barrel, flange, six studs on a 5.5 in circle */
  add('hub', LZp([[1.25, -1.5], [1.62, -1.5], [1.7, -.3], [1.75, 1.85], [3.6, 1.95], [3.65, 2.25], [1.6, 2.35], [1.35, 3.1], [1.3, 3.35], [1.08, 3.35], [1.08, 2.6], [.9, 2.5], [.9, -.6], [1.25, -.7], [1.25, -1.5]], m.iron, 72));
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + Math.PI / 6; const s = grp(cylZ(.26, 1.9, 3.55, m.steel, 16), cylZ(.33, 1.9, 2.05, m.steel, 16)); s.position.set(Math.cos(a) * 2.75, Math.sin(a) * 2.75, 0); add('hub', s); }

  /* drum: 11 in braking surface, ribbed outside, open toward the backing plate */
  add('drum', LZp([[5.5, -.05], [6.25, -.05], [6.3, .2], [6.1, .45], [6.05, .9], [6.15, 1.05], [6.05, 1.2], [6.05, 1.6], [6.15, 1.75], [6.05, 1.9], [6.0, 2.35], [5.8, 2.55], [3.7, 2.55], [2.05, 2.55], [2.05, 2.3], [5.3, 2.3], [5.5, 2.15], [5.5, -.05]], m.iron, 128));

  /* bearings (ball): rings plus balls */
  const ballBearing = (id, ri, ro, w, z, nb) => {
    const g = new THREE.Group(); const rb = (ro - ri) * .28, rm = (ri + ro) / 2;
    g.add(LZp([[ri, -w / 2], [rm - rb * .7, -w / 2], [rm - rb * .7, w / 2], [ri, w / 2], [ri, -w / 2]], m.steel, 48));
    g.add(LZp([[rm + rb * .7, -w / 2], [ro, -w / 2], [ro, w / 2], [rm + rb * .7, w / 2], [rm + rb * .7, -w / 2]], m.steel, 48));
    const bg = new THREE.SphereGeometry(rb, 16, 10);
    for (let i = 0; i < nb; i++) { const a = i / nb * Math.PI * 2; const b = mesh(bg, m.chrome || m.steel); b.position.set(Math.cos(a) * rm, Math.sin(a) * rm, 0); g.add(b); }
    g.position.z = z; add(id, g);
  };
  ballBearing('ibrg', .62, 1.6, .65, -.95, 11);
  ballBearing('obrg', .45, 1.08, .5, 2.95, 9);
  add('seal', LZp([[.66, -1.85], [1.6, -1.85], [1.6, -1.5], [1.45, -1.5], [1.45, -1.72], [.95, -1.72], [.72, -1.55], [.66, -1.6], [.66, -1.85]], m.rubber, 48));
  add('washer', LZp([[.46, 3.42], [1.1, 3.42], [1.1, 3.54], [.46, 3.54], [.46, 3.42]], m.steel, 40));
  { const g = new THREE.Group(); const h = mesh(hexGeo(1.12, .36), m.steel); h.rotation.x = Math.PI / 2; h.position.z = 3.75; g.add(h);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; const c = mesh(sector(.46, .62, a + .2, a + Math.PI / 3 - .2, .2), m.steel); c.position.z = 4.03; g.add(c); }
    add('nut', g); }
  { const pts = []; for (let i = 0; i <= 10; i++) pts.push(V(0, .45, 4.05).add(V(0, 0, 0)).add(V(-.0, 0, 0)));
    const g = new THREE.Group();
    g.add(tubeMesh([V(0, -.75, 4.06), V(0, .75, 4.06), V(.15, .95, 4.06), V(.3, .75, 4.06), V(.3, .4, 4.06)], .055, m.steel, 6, .2));
    g.add(tubeMesh([V(0, .75, 4.12), V(.05, -.75, 4.12)], .055, m.steel, 6));
    add('cotter', g); }
  add('cap', LZp([[1.08, 3.3], [1.24, 3.3], [1.28, 3.55], [1.15, 3.62], [1.15, 4.3], [1.0, 4.55], [.0, 4.6], [0, 4.5], [.95, 4.45], [1.05, 4.25], [1.05, 3.62], [1.08, 3.3]], m.steel, 48));

  /* context: spindle and the stub of the steering knuckle (not removed, drawn ghosted) */
  const ctx = new THREE.Group();
  ctx.add(LZp([[0, -3.2], [1.4, -3.2], [1.4, -2.2], [.95, -2.0], [.62, -1.0], [.62, .8], [.45, 2.6], [.42, 4.4], [.0, 4.4]], m.ghost, 48));
  const knuckle = mesh(new THREE.BoxGeometry(2.4, 5.5, 1.2), m.ghost); knuckle.position.set(0, 0, -3.8); ctx.add(knuckle);

  return { G, ctx };
}

const SUBX = { wcboot: 2.6, wcpist: 1.6, wccup: .9 };
export default {
  PLATE, PARTS, STEPS, SOURCES, build: buildBrake,
  view: { center: [0, 1.5, 15], dir: [1, .55, .72] },
  mainAxis: [[0, 0, 0], [0, 0, 40]],
  showAt0: ['drum', 'hub', 'cap', 'bplate'],
  axes: [{ a: [0, 0, -11], b: [0, 0, 46] }, { a: [-5, 3.45, .95], b: [5, 3.45, .95], from: 10, follow: 'wcyl' }],
  // wheel cylinder rebuild: boots, pistons and cups slide out both ends, spring drops, bleeder lifts
  kid: (id, home, s) => s >= 10 && SUBX[id] ? [Math.sign(home.x) * SUBX[id], 0, 0] : null,
  extra: (id, s) => s >= 10 ? (id === 'wcspr' ? [0, -2.2, 0] : id === 'bleed' ? [0, 2, 0] : null) : null,
};
