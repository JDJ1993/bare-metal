/* Rear wheel brake and axle shaft end, driver side: 1951 Chevrolet 3100 (1/2-ton). Exploded shop-manual plate.
   Geometry is built in inches (group scaled by IN by the plate viewer). The axle axis is +z (outboard), +y up, -x toward the front of the truck.
   Sourced: Bendix duo-servo brakes from 1951 on 1/2-tons; factory rear shoes 1-3/4 in wide (11 in drum, 6 on 5.5 in, front or rear);
   parking brake cable works the rear shoes (attaches at the secondary shoe); axle shafts held by C-clips at the differential;
   backing plate riveted to the housing. Everything else is drawn in proportion and marked draft. */
import * as THREE from 'three';
import { V, lathe, coil, tubeMesh, hexGeo, mesh, grp, rrect } from '../core.js';

export const SOURCES = [
  { id: 's1', t: 'Old Chevy Trucks: brake system changes', u: 'https://oldchevytrucks.com/blog/2010/02/brake-system-changes', what: 'Huck brakes on 1/2-tons through 1950; Bendix system from 1951, single adjuster per backing plate' },
  { id: 's2', t: 'Performance Online: brake drum, rear, 1951-70 Chevy/GMC truck', u: 'https://performanceonline.com/brake-drum-rear-1951-70-chevy-gmc-truck', what: 'Rear drum for 1951-70 1/2-ton trucks, made for a 2.00 in wide shoe' },
  { id: 's3', t: 'Classic Truck: brake drum, front or rear, 6 lug, 1951-1970', u: 'https://www.classictruck.ca/brakes/drum-brakes/brake-drum/chevy-gmc-truck-brake-drum-front-rear-6-lug-1951', what: 'Same drum front or rear; 6 on 5.5 in bolt circle; fits 11 x 2 in and 11 x 1-3/4 in shoes' },
  { id: 's4', t: 'Stovebolt forum: 1951 Chevy truck rear axle', u: 'https://www.stovebolt.com/ubbthreads/ubbthreads.php/topics/1169451/Re:_1951_Chevy_Truck_rear_axle.html', what: 'Owners of 1951 3100s: C-clip axles, drums off first, backing plate is riveted and comes off after the axle' },
  { id: 's5', t: 'Stovebolt forum: parking brake diagram (early Bendix trucks)', u: 'https://www.stovebolt.com/ubbthreads/ubbthreads.php/topics/1165918/parking-brake-diagram', what: 'Quotes the GM manual: the parking brake cable "attaches to secondary shoe"; cable bracket bolts to the backing plate' },
  { id: 's6', t: 'Stovebolt forum: 1951 3100 brake drum hardware', u: 'https://www.stovebolt.com/ubbthreads/ubbthreads.php/topics/1513081/1951-3100-brake-drum-hardware', what: '11 x 2 Bendix hardware is basically the same on 1/2-ton trucks from 1951 through 1970 (self-adjusters came later)' },
  { id: 's7', t: '1948-51 Chevrolet Truck Shop Manual, Section 5 Brakes, p. 5-2 (1951 1/2-ton description)', u: 'https://chevy.oldcarmanualproject.com/1948_51truckshop/51ctsm0502.htm', what: 'Factory: Duo-Servo single-anchor brakes on all 1951 1/2-tons; 11 in drums; front shoes 2 in wide, rear 1-3/4 in; bonded linings' },
  { id: 's8', t: '1948-51 Chevrolet Truck Shop Manual, Section 4 Rear Axle, pp. 4-2 to 4-5 and 4-10', u: 'https://chevy.oldcarmanualproject.com/1948_51truckshop/51ctsm0402.htm', what: 'Factory: semi-floating 1/2-ton axle; sealed Hyatt roller wheel bearings at the outer ends of the tubes; leather oil seals; C washers; axle shaft spacer clearance; lubricant capacity' },
  { id: 's9', t: '1948-51 Chevrolet Truck Shop Manual, Section 5 Brakes, pp. 5-11 to 5-13 (1951 1/2-ton adjustment)', u: 'https://chevy.oldcarmanualproject.com/1948_51truckshop/51ctsm0511.htm', what: 'Factory: major adjustment, anchor nut torque, shoe clearance, notches to back off, parking brake settings' },
  { id: 's10', t: '1948-51 Chevrolet Truck Shop Manual, Section 5 Brakes, p. 5-28 (drums)', u: 'https://chevy.oldcarmanualproject.com/1948_51truckshop/51ctsm0528.htm', what: 'Factory: drum reboring limits and runout' },
  { id: 's11', t: '1929-54 Chevrolet Master Parts & Accessories Catalog, p. 296 (Group 4.665 wheel cylinders)', u: 'https://chevy.oldcarmanualproject.com/parts/1929_54/296.htm', what: 'GM part numbers for 1951-54 1/2-ton wheel cylinders' },
  { id: 's12', t: '1929-54 Chevrolet Master Parts & Accessories Catalog, p. 321 (Group 5.017 brake shoes)', u: 'https://chevy.oldcarmanualproject.com/parts/1929_54/321.htm', what: 'GM part numbers for 1951-54 1/2-ton brake shoe units' },
];

export const PLATE = {
  title: 'Rear wheel brake and axle end, driver side',
  vehicle: '1951 Chevrolet 3100 pickup (1/2-ton)',
  sub: '1951 Chevrolet 3100 ½-ton · Bendix duo-servo drum · 11 in drum, 1-3/4 in shoes · C-washer axle',
  plate: 'Plate 5-2', section: 'Brakes', drawnTo: '11 in drum, 1-3/4 in shoe',
  status: 'draft',
  facts: [
    ['Brake type', 'Bendix duo-servo, self-energizing drum (same family as the front)', 'sourced', ['s1', 's6']],
    ['Drum / shoe size', '11 in drum. Factory rear shoes are 1-3/4 in wide (fronts are 2 in). Replacement drums for 1951-70 take either width.', 'sourced', ['s7', 's3']],
    ['Wheel bolt pattern', '6 on 5.5 in', 'sourced', ['s3']],
    ['Parking brake', 'Cable to the rear shoes, attached at the secondary shoe; cable bracket on the backing plate', 'sourced', ['s5']],
    ['Axle shaft retention', 'C washer at the differential end. Pull the pinion shaft and spacer, push the axle in, lift out the C washer, then slide the axle out.', 'sourced', ['s8', 's4']],
    ['Axle shaft spacer fit', 'Free fit to .014 in max between the axle ends and the spacer. Spacers come in three widths: 1.147-1.150, 1.156-1.159, 1.166-1.169 in.', 'sourced', ['s8']],
    ['Backing plate', 'Riveted to the axle housing flange at the factory', 'sourced', ['s4']],
    ['Axle bearing type', 'Sealed, permanently lubricated Hyatt roller bearing pressed into the outer end of the axle tube, with a leather oil seal outboard. Pull with a bearing puller (GM J-1436).', 'sourced', ['s8']],
    ['Brake anchor nut', '60-80 ft-lb, after centering the shoes', 'sourced', ['s9']],
    ['Shoe clearance', 'Major adjustment: back the star off 10 notches, check .010 in at toe and heel of the secondary shoe. Minor adjustment: light drag, then back off 14 notches.', 'sourced', ['s9']],
    ['Parking brake adjustment', 'Pedal pull rod clevis: 1/8 in clearance between cross shaft and frame cross member. Release rod handle: at least 1/2 in from its bracket.', 'sourced', ['s9']],
    ['Drum limits', 'Rebore past .010 in over standard to .060 in over and fit .030 in oversize facings. Never more than .060 in over. Runout .005 in max.', 'sourced', ['s10']],
    ['Rear axle oil', '4-1/2 pints SAE 90 multi-purpose gear lubricant', 'sourced', ['s8']],
    ['GM part numbers', 'Rear wheel cylinder 5453819 (1 in bore, cast 5453820), two per truck. Rear shoe set 3698709 (.030 in oversize facing: 3697783).', 'sourced', ['s11', 's12']],
  ],
  job: { where: 'Driveway job', level: 'Moderate (brakes) · Involved (axle shaft)', time: 'Not estimated yet',
    tools: ['Floor jack and two jack stands', 'Wheel chocks', 'Lug wrench', 'Brake spring tool', 'Hold-down spring tool or pliers', 'Flare-nut (line) wrench', 'Drain pan and new gear oil', 'Gasket scraper', 'Slide-hammer axle bearing puller', 'Seal and bearing drivers', 'Brake cleaner, rags'],
    safety: ['Chock the front wheels and support the axle on jack stands. The parking brake will not hold once the rear brakes are apart.', 'Brake dust: wet-clean it, never blow it out with compressed air or dry-brush it.', 'Keep gear oil and grease off the linings. A leaking axle seal ruins rear shoes.', 'Work one side at a time so the other side shows how the springs and parking strut go back.', 'With the pinion shaft out, do not turn the axle or the differential gears can fall out of mesh.'] },
  drawingNote: 'Drawing: drum and shoe sizes follow the factory 11 in drum and 1-3/4 in rear shoe width; every other dimension is in proportion, not measured. The axle shaft is drawn shortened (break at the inner end). Specs are from the factory shop manual and parts catalog; the drawing is still draft until checked against a real \'51 axle.',
  partNote: 'Name and position follow the Bendix duo-servo layout with a cable-operated parking lever. GM part numbers for the wheel cylinder and shoes are in the specs, from the 1929-54 Master Parts Catalog. Old GM numbers are for identification; buy by year and size today.',
};

/* ---------- part data. key: callout number in disassembly order ---------- */
export const PARTS = [
  { id: 'drum', name: 'Brake drum, 11 in', qty: 1, cls: 'iron', step: 1, ex: [0, 0, 34], what: 'Slides over the axle flange studs and turns with the wheel. The shoes press outward on its inside face.', check: 'Held on by two stamped (zipon) nuts on the hub bolts. Rebore limit is .060 in over standard; runout .005 in max. Look for scoring, hard spots, cracks and gear-oil glaze.' },
  { id: 'rsprS', name: 'Shoe return spring, secondary (rear) shoe', qty: 1, cls: 'spring', step: 2, ex: [2.6, 3.6, 16], what: 'Pulls the rear shoe back onto the anchor pin when you let off the pedal.', check: 'Replace springs that are stretched, heat-discolored or have open coils.' },
  { id: 'rsprP', name: 'Shoe return spring, primary (front) shoe', qty: 1, cls: 'spring', step: 2, ex: [-2.6, 3.6, 16], what: 'Pulls the front shoe back onto the anchor pin.', check: 'Note which hole each spring hooks into before removing.' },
  { id: 'guide', name: 'Shoe guide plate', qty: 1, cls: 'steel', step: 2, ex: [0, 2.4, 14.5], what: 'Keeps the upper shoe ends square to the anchor pin.', check: 'Must sit flat; a bent plate lets shoes cock.' },
  { id: 'hdcup', name: 'Hold-down cup', qty: 2, cls: 'steel', step: 3, ex: [0, 0, 19], what: 'Retainer that locks onto the hold-down pin.', check: 'Press and turn a quarter turn to release.' },
  { id: 'hdspr', name: 'Hold-down spring', qty: 2, cls: 'spring', step: 3, ex: [0, 0, 17], what: 'Holds each shoe flat against the backing plate.', check: 'Replace with the shoes.' },
  { id: 'hdpin', name: 'Hold-down pin', qty: 2, cls: 'steel', step: 3, ex: [0, 0, -4.5], what: 'Passes through the backing plate and the shoe web.', check: 'Comes out the back once the cup is off.' },
  { id: 'shoeP', name: 'Primary (front) shoe, shorter lining', qty: 1, cls: 'shoe', step: 4, ex: [-3.6, 0, 12], what: 'Faces the front of the truck. It drags the rear shoe into the drum (the "servo" action).', check: 'Shorter lining goes to the front. Swapping primary and secondary is the classic reassembly mistake.' },
  { id: 'shoeS', name: 'Secondary (rear) shoe, longer lining', qty: 1, cls: 'shoe', step: 4, ex: [3.6, 0, 12], what: 'Does most of the stopping work and carries the parking brake lever.', check: 'Replace shoes in axle sets. Oil-soaked linings mean the axle seal is leaking: fix that first.' },
  { id: 'plever', name: 'Parking brake lever', qty: 1, cls: 'steel', step: 4, ex: [7.2, -.6, 9], what: 'Pivots on the secondary shoe. The cable pulls its lower end, which pushes the strut and spreads both shoes.', check: 'Pivot should move freely without slop. Moves to the new shoe if it isn\'t riveted on.' },
  { id: 'strut', name: 'Parking brake strut and spring', qty: 1, cls: 'steel', step: 4, ex: [0, -1.4, 10.5], what: 'Flat bar between the lever and the primary shoe that carries the lever\'s push across.', check: 'The anti-rattle spring goes toward the primary shoe. Check for bends.' },
  { id: 'adjspr', name: 'Adjusting screw spring', qty: 1, cls: 'spring', step: 4, ex: [0, -2, 15.5], what: 'Holds the lower shoe ends against the adjuster.', check: 'Hook it before fitting the shoes.' },
  { id: 'adj', name: 'Star adjuster (screw, pivot nut, socket)', qty: 1, cls: 'steel', step: 4, ex: [0, -3.6, 14], what: 'Turning the star wheel spreads the lower shoe ends to take up lining wear. Also sets the parking brake.', check: 'Clean the threads and grease lightly so it turns freely. Don\'t mix left and right sides.' },
  { id: 'links', name: 'Wheel cylinder links', qty: 2, cls: 'steel', step: 4, ex: [0, 3.2, 10], what: 'Short pushrods from the cylinder pistons to the shoe webs.', check: 'Make sure each seats in its boot and shoe notch.' },
  { id: 'cable', name: 'Parking brake cable end', qty: 1, cls: 'steel', step: 4, ex: [3.4, -3.6, -5.5], what: 'Runs through the bracket on the backing plate and hooks the bottom of the lever.', check: 'Unhook it from the lever as the shoes come off. A frayed or seized cable should be replaced.' },
  { id: 'wcyl', name: 'Wheel cylinder', qty: 1, cls: 'iron', step: 5, ex: [0, 5.6, 5], what: 'Fluid pressure pushes its two pistons out, which push the shoes into the drum.', check: 'Peel back a boot: any fluid behind it means rebuild or replace.' },
  { id: 'wcbolt', name: 'Wheel cylinder bolts', qty: 2, cls: 'steel', step: 5, ex: [0, 0, -4.5], what: 'Hold the cylinder to the backing plate from behind.', check: 'Use a flare-nut wrench on the brake line first and cap it.' },
  { id: 'wcboot', name: 'Wheel cylinder boot', qty: 2, cls: 'rubber', step: 6, rideStep: 5, ex: [0, 5.6, 5], what: 'Dust boot over each end of the cylinder.', check: 'Part of a rebuild kit.' },
  { id: 'wcpist', name: 'Wheel cylinder piston', qty: 2, cls: 'steel', step: 6, rideStep: 5, ex: [0, 5.6, 5], what: 'Pushed outward by fluid pressure.', check: 'Pitting or corrosion means replace.' },
  { id: 'wccup', name: 'Wheel cylinder cup', qty: 2, cls: 'rubber', step: 6, rideStep: 5, ex: [0, 5.6, 5], what: 'Rubber seal that holds pressure behind each piston.', check: 'Always replace when rebuilding. Hone or replace a pitted bore.' },
  { id: 'wcspr', name: 'Wheel cylinder spring', qty: 1, cls: 'spring', step: 6, rideStep: 5, ex: [0, 5.6, 5], what: 'Keeps the cups seated against the pistons.', check: 'Comes in most rebuild kits.' },
  { id: 'bleed', name: 'Bleeder screw', qty: 1, cls: 'steel', step: 6, rideStep: 5, ex: [0, 5.6, 5], what: 'Opened to bleed air from the system after any repair.', check: 'Soak with penetrant first; they snap easily.' },
  { id: 'cclip', name: 'Axle shaft C washer', qty: 1, cls: 'steel', step: 7, ex: [0, -14, 12.5], what: 'Sits in a groove on the inner end of the axle inside the differential and keeps the shaft from sliding out.', check: 'Reachable only with the differential cover, pinion shaft and axle spacer out. Spacer fit is free to .014 in. Replace if bent or worn.' },
  { id: 'axle', name: 'Axle shaft with flange and wheel studs', qty: 1, cls: 'steel', step: 7, ex: [0, -14, 16], what: 'Drives the wheel. The flange carries the six studs (6 on 5.5 in) and the drum.', check: 'Check the bearing and seal surface for pitting or a groove; check studs and splines.' },
  { id: 'seal', name: 'Axle shaft oil seal', qty: 1, cls: 'rubber', step: 8, ex: [0, 0, 22], what: 'Leather seal that keeps gear oil in the housing and off the brake linings.', check: 'Always replace once removed. Dress out the old stake marks, coat the seal OD lightly with sealer (none on the leather lip), then stake it in place.' },
  { id: 'abrg', name: 'Axle shaft bearing', qty: 1, cls: 'steel', step: 8, ex: [0, 0, 25.5], what: 'Sealed Hyatt roller bearing pressed into the outer end of the axle tube. Permanently lubricated at the factory.', check: 'Pull with a slide-hammer bearing puller. Replace with the seal if rough or if the shaft surface is worn.' },
  { id: 'anchor', name: 'Anchor pin', qty: 1, cls: 'steel', step: 9, ex: [0, 0, 3.2], what: 'Fixed post the shoes bear against when braking.', check: 'Check it is not grooved. Loosen the nut only enough to let it shift when centering the shoes, then torque to 60-80 ft-lb.' },
  { id: 'bplate', name: 'Backing plate', qty: 1, cls: 'iron', step: 9, ex: [0, 0, 3.2], what: 'Mounts the brake to the axle housing flange. Riveted at the factory.', check: 'Only remove to replace it: grind the rivet heads from behind and punch them out. Builders refit with grade 8 bolts.' },
];
PARTS.forEach((p, i) => p.no = i + 1);

export const STEPS = [
  { t: 'Assembled', d: 'Rear wheel brake on the axle housing with the wheel removed. Chock the front wheels, release the parking brake, raise the axle and set it on jack stands, then pull the wheel.' },
  { t: 'Pull the drum', d: 'The drum slides off the axle flange studs. If the shoes drag on a worn drum, back off the star adjuster through the backing plate slot first.' },
  { t: 'Unhook the return springs', d: 'Photograph the brake first. Use a brake spring tool to unhook both return springs from the anchor pin, then lift off the guide plate.' },
  { t: 'Remove the hold-downs', d: 'Hold the pin from behind, press the cup and turn it a quarter turn. Remove cups, springs and pins.' },
  { t: 'Remove shoes, strut and adjuster', d: 'Spread the shoe tops off the anchor. Lift the shoes away with the adjuster, its spring and the parking strut. Unhook the cable from the lever. Collect the two links.' },
  { t: 'Remove the wheel cylinder', d: 'Loosen the brake line with a flare-nut wrench and cap it. Remove the two bolts from behind the backing plate.' },
  { t: 'Rebuild the wheel cylinder', d: 'Pull the boots, pistons, cups and spring. Inspect the bore. Fit a rebuild kit or replace the cylinder.' },
  { t: 'Pull the axle shaft', d: 'Drain the gear oil and take off the differential cover. Remove the pinion shaft lock bolt and pinion shaft, push the axle in, lift out the C-clip, then slide the axle out of the housing.' },
  { t: 'Remove the seal and bearing', d: 'Pull the seal and the bearing out of the housing end with a slide-hammer puller. Drive new ones in square.' },
  { t: 'Backing plate (only if replacing)', d: 'It is riveted on. Leave it, the anchor pin and the cable bracket on the housing unless they are damaged.' },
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
  const s = new THREE.Shape(); s.absarc(0, 0, r1, a0, a1, false); s.absarc(0, 0, r0, a1, a0, true); s.closePath();
  const e = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false, curveSegments: seg }); e.translate(0, 0, z0); return e;
};
const LZp = (pts, m, seg = 64) => { const o = mesh(lathe(pts, seg), m); o.rotation.x = Math.PI / 2; return o; }; // profile [r, z]
const cylZ = (r, z0, z1, m, seg = 32) => { const o = mesh(new THREE.CylinderGeometry(r, r, z1 - z0, seg), m); o.rotation.x = Math.PI / 2; o.position.z = (z0 + z1) / 2; return o; };
const cylX = (r, x0, x1, m, seg = 32) => { const o = mesh(new THREE.CylinderGeometry(r, r, x1 - x0, seg), m); o.rotation.z = Math.PI / 2; o.position.x = (x0 + x1) / 2; return o; };
const flat = (pts, d, m, z) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath();
  const o = mesh(new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: .02, bevelSize: .02, bevelSegments: 1 }), m); o.position.z = z - d / 2; return o; };
const D = Math.PI / 180;

export function build(mats) {
  const m = mats; // {iron, steel, rubber, lining, spring, shoe, ghost, chrome, dark}
  const G = {};
  const add = (id, ...objs) => { const g = G[id] || (G[id] = new THREE.Group()); objs.forEach(o => g.add(o)); return g; };

  /* backing plate: dished stamping, curled lip, embossed ring, shoe ledges, larger center hole for the housing end, cable bracket */
  add('bplate', LZp([[1.7, -.06], [3.0, -.06], [3.2, .12], [3.7, .12], [3.9, -.06], [5.35, -.06], [5.62, .1], [5.78, .5], [5.78, .62], [5.68, .62], [5.68, .52], [5.54, .18], [5.3, .06], [3.86, .06], [3.66, .24], [3.24, .24], [3.04, .06], [1.7, .06], [1.7, -.06]], m.iron, 96));
  for (const a of [35, -35, 145, 215, 180, 0]) { const r = 4.85; const b = mesh(new THREE.BoxGeometry(.5, .5, .22), m.iron); b.position.set(Math.cos(a * D) * r, Math.sin(a * D) * r, .14); b.rotation.z = a * D; add('bplate', b); }
  { const slot = mesh(new THREE.BoxGeometry(.9, .32, .03), m.dark || m.rubber); slot.position.set(0, -4.65, -.05); add('bplate', slot); }
  { const br = grp(mesh(new THREE.BoxGeometry(.9, .7, .12), m.iron), (() => { const t = cylZ(.22, -1.1, 0, m.iron, 16); return t; })()); br.position.set(3.0, -3.6, -.12); add('bplate', br); }
  add('anchor', grp(cylZ(.38, -.55, 1.75, m.steel), cylZ(.5, 1.55, 1.75, m.steel), (() => { const n = mesh(hexGeo(1.0, .4), m.steel); n.rotation.x = Math.PI / 2; n.position.z = -.5; return n; })()));
  G.anchor.position.set(0, 4.65, 0);

  /* wheel cylinder (body + internals), axis x */
  const WC = V(0, 3.45, .95);
  { const body = grp(cylX(.5, -1.3, 1.3, m.iron, 32), (() => { const b = mesh(new THREE.BoxGeometry(1.4, .85, .5), m.iron); b.position.set(0, 0, -.6); return b; })(),
      (() => { const b = cylZ(.2, -1.0, -.6, m.iron); b.position.y = -.1; return b; })());
    for (const sx of [-1, 1]) body.add(cylX(.56, sx * 1.3 - .08, sx * 1.3 + .08, m.iron));
    add('wcyl', body); }
  add('bleed', (() => { const g = grp(); const s = mesh(new THREE.CylinderGeometry(.13, .13, .75, 16), m.steel); s.position.y = .35; const h = mesh(hexGeo(.3, .2), m.steel); h.position.y = .55; g.add(s, h); g.position.set(.45, .42, 0); g.rotation.z = -.35; return g; })());
  { const prof = [[0, 0], [.44, 0], [.44, .08], [.52, .14], [.38, .26], [.5, .36], [.34, .48], [.44, .58], [.24, .7], [.24, .78], [0, .78]];
    for (const sx of [-1, 1]) { const b = mesh(lathe(prof, 40), m.rubber); b.rotation.z = -sx * Math.PI / 2; b.position.x = sx * 1.27; add('wcboot', b); } }
  for (const sx of [-1, 1]) { const p = grp(cylX(.45, -.3, .3, m.steel), cylX(.18, sx > 0 ? .3 : -.4, sx > 0 ? .4 : -.3, m.steel)); p.position.x = sx * .96; add('wcpist', p);
    const c = mesh(lathe([[0, 0], [.43, 0], [.45, .2], [.37, .2], [.35, .06], [0, .06]], 40), m.rubber); c.rotation.z = sx * Math.PI / 2; c.position.x = sx * .6; add('wccup', c); }
  add('wcspr', coil(V(-.56, 0, 0), V(.56, 0, 0), .24, 6, .033, m.spring));
  for (const id of ['wcyl', 'bleed', 'wcboot', 'wcpist', 'wccup', 'wcspr']) G[id].position.copy(WC);
  for (const sx of [-1, 1]) { const l = cylX(.12, 0, 1.0, m.steel, 12); l.position.set(sx * 1.9, 3.55, .95); l.rotation.z = Math.PI / 2 + sx * .18; add('links', l); }
  for (const sx of [-1, 1]) { const b = grp(cylZ(.18, -.5, .25, m.steel, 16), (() => { const h = mesh(hexGeo(.5, .3), m.steel); h.rotation.x = Math.PI / 2; h.position.z = -.6; return h; })()); b.position.set(sx * .55, 3.35, 0); add('wcbolt', b); }

  /* shoes: web + table + bonded lining (1-3/4 in wide, factory). secondary on +x (rear), primary on -x (front) */
  const shoe = (id, a0, a1, l0, l1) => {
    const g = new THREE.Group();
    const web = mesh(sector(4.2, 5.24, a0 * D, a1 * D, .2), m.steel); web.position.z = .93; g.add(web);
    g.add(mesh(shell(5.24, 5.33, a0 * D, a1 * D, .05, 1.80), m.steel));
    g.add(mesh(shell(5.33, 5.49, l0 * D, l1 * D, .08, 1.77), m.lining));
    add(id, g);
  };
  shoe('shoeS', -72, 84, -66, 74);
  shoe('shoeP', 96, 252, 130, 230);

  /* parking lever: flat bar on the inboard face of the secondary shoe web, pivot near the top, cable hook at the bottom */
  { const pts = [[3.05, 3.15], [3.5, 3.0], [3.75, 1.2], [3.85, -1.5], [3.7, -3.0], [3.25, -3.1], [3.3, -1.5], [3.25, 1.2], [3.0, 2.7]];
    const lev = flat(pts, .14, m.steel, .78); add('plever', lev);
    const piv = cylZ(.13, .6, 1.25, m.steel, 12); piv.position.set(3.25, 2.85, 0); piv.position.z = .92; add('plever', piv);
    const hook = mesh(new THREE.TorusGeometry(.2, .06, 8, 20, Math.PI * 1.3), m.steel); hook.position.set(3.5, -3.15, .78); hook.rotation.z = Math.PI * .9; add('plever', hook); }
  /* strut: flat bar from the lever across to the primary shoe web, with anti-rattle spring at the primary end */
  { const s = flat([[-3.85, 2.2], [3.15, 2.2], [3.3, 2.35], [3.15, 2.62], [-3.85, 2.62], [-4.0, 2.41]], .12, m.steel, 1.05); add('strut', s);
    add('strut', coil(V(-3.7, 2.15, 1.05), V(-2.7, 2.15, 1.05), .14, 6, .035, m.spring)); }
  /* cable end: ball fitting at the lever, cable through the bracket and away behind the plate */
  { const g = new THREE.Group();
    g.add(tubeMesh([V(3.5, -3.3, .78), V(3.3, -3.6, .3), V(3.0, -3.6, -.3), V(3.0, -3.7, -1.4), V(2.6, -4.4, -3.2), V(1.6, -5.2, -5.0)], .07, m.steel, 6, .3));
    const end = mesh(new THREE.CylinderGeometry(.13, .13, .35, 12), m.steel); end.position.set(3.5, -3.3, .78); end.rotation.z = .6; g.add(end);
    const hous = tubeMesh([V(3.0, -3.65, -1.1), V(2.6, -4.4, -3.2), V(1.6, -5.2, -5.0)], .16, m.dark || m.rubber, 10, .3); g.add(hous);
    add('cable', g); }

  /* return springs, guide, hold-downs, adjuster */
  const AP = V(0, 4.65, 1.55);
  add('rsprS', coil(V(2.3, 4.15, 1.55), AP, .2, 11, .055, m.spring, .25));
  add('rsprP', coil(V(-2.3, 4.15, 1.55), AP, .2, 11, .055, m.spring, .25));
  { const s = new THREE.Shape(); rrect(2.2, 1.1, .5, 6).forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); const h = new THREE.Path(); h.absarc(0, 0, .4, 0, Math.PI * 2, true); s.holes.push(h);
    const gp = mesh(new THREE.ExtrudeGeometry(s, { depth: .07, bevelEnabled: false }), m.steel); gp.position.set(0, 4.65, 1.3); add('guide', gp); }
  for (const sx of [-1, 1]) {
    const p = V(sx * 4.72, 0, 0);
    const pin = grp(cylZ(.07, -.2, 1.85, m.steel, 10), cylZ(.25, -.28, -.2, m.steel, 20)); pin.position.copy(p); add('hdpin', pin);
    const spr = coil(V(0, 0, 1.18), V(0, 0, 1.68), .26, 4, .05, m.spring); spr.position.copy(p); add('hdspr', spr);
    const cup = mesh(lathe([[.1, 0], [.34, 0], [.38, .08], [.38, .14], [.3, .14], [.3, .06], [.1, .06]], 32), m.steel); cup.rotation.x = -Math.PI / 2; cup.position.set(p.x, p.y, 1.7); add('hdcup', cup);
  }
  { const g = new THREE.Group(); g.position.set(0, -4.7, 1.05);
    g.add(cylX(.3, -1.45, -.55, m.steel, 20));
    const slotL = mesh(new THREE.BoxGeometry(.25, .7, .12), m.steel); slotL.position.x = -1.5; g.add(slotL);
    const star = mesh(gearGeo(.6, 18, .28, .2), m.steel); star.rotation.y = Math.PI / 2; star.position.x = -.42; g.add(star);
    g.add(cylX(.18, -.3, .95, m.steel, 16)); g.add(cylX(.3, .7, 1.45, m.steel, 6));
    const slotR = mesh(new THREE.BoxGeometry(.25, .7, .12), m.steel); slotR.position.x = 1.5; g.add(slotR);
    add('adj', g); }
  add('adjspr', coil(V(-1.95, -4.05, 1.5), V(1.95, -4.05, 1.5), .17, 14, .05, m.spring, .25));

  /* drum: 11 in braking surface, ribbed outside, hat with a pilot hole and six stud holes (studs belong to the axle flange) */
  add('drum', LZp([[5.5, -.05], [6.25, -.05], [6.3, .2], [6.1, .45], [6.05, .9], [6.15, 1.05], [6.05, 1.2], [6.05, 1.6], [6.15, 1.75], [6.05, 1.9], [6.0, 2.35], [5.8, 2.6], [3.7, 2.6], [1.45, 2.6], [1.45, 2.35], [5.3, 2.35], [5.5, 2.2], [5.5, -.05]], m.iron, 128));

  /* axle shaft: flange inside the drum hat, pilot boss, six studs, shaft running inboard (drawn shortened), C-clip groove at the inner end */
  { const a = add('axle', LZp([[0, 2.75], [1.3, 2.75], [1.38, 2.32], [3.3, 2.32], [3.35, 1.95], [1.6, 1.85], [1.0, 1.4], [.72, .9], [.72, -12.0], [.6, -12.15], [.6, -12.35], [.72, -12.5], [.72, -13.1], [.6, -13.25], [0, -13.25]], m.steel, 64));
    for (let i = 0; i < 6; i++) { const ang = i / 6 * Math.PI * 2 + Math.PI / 6; const s = grp(cylZ(.26, 1.9, 3.6, m.steel, 16), cylZ(.33, 1.9, 2.05, m.steel, 16)); s.position.set(Math.cos(ang) * 2.75, Math.sin(ang) * 2.75, 0); a.add(s); }
    // spline hint at the inner end
    for (let i = 0; i < 16; i++) { const ang = i / 16 * Math.PI * 2; const sp = mesh(new THREE.BoxGeometry(.06, .06, 1.6), m.steel); sp.position.set(Math.cos(ang) * .72, Math.sin(ang) * .72, -11.0); sp.rotation.z = ang; a.add(sp); } }
  { const s = new THREE.Shape(); s.absarc(0, 0, .95, -.95, Math.PI + .95, false); s.absarc(0, 0, .6, Math.PI + .95, -.95, true); s.closePath();
    const c = mesh(new THREE.ExtrudeGeometry(s, { depth: .18, bevelEnabled: false, curveSegments: 32 }), m.steel); c.position.z = -12.34; add('cclip', c); }

  /* bearing (roller, drawn) and seal in the housing end */
  { const g = new THREE.Group(), ri = .74, ro = 1.38, w = 1.0, z = -1.35;
    g.add(LZp([[1.12, z - w / 2], [ro, z - w / 2], [ro, z + w / 2], [1.12, z + w / 2], [1.12, z - w / 2]], m.steel, 48));
    const rg = new THREE.CylinderGeometry(.15, .15, w * .8, 12);
    for (let i = 0; i < 14; i++) { const ang = i / 14 * Math.PI * 2; const r = mesh(rg, m.chrome || m.steel); r.rotation.x = Math.PI / 2; r.position.set(Math.cos(ang) * .94, Math.sin(ang) * .94, z); g.add(r); }
    g.add(LZp([[ri + .02, z - w / 2], [.8, z - w / 2], [.8, z + w / 2], [ri + .02, z + w / 2]], m.steel, 32)); // cage lip
    add('abrg', g); }
  add('seal', LZp([[.74, -.75], [1.55, -.75], [1.55, -.4], [1.4, -.4], [1.4, -.62], [.95, -.62], [.78, -.48], [.74, -.52], [.74, -.75]], m.rubber, 48));

  /* context: axle housing end (not removed, drawn ghosted). Tube with the flange the backing plate rivets to. */
  const ctx = new THREE.Group();
  ctx.add(LZp([[1.38, -.35], [2.4, -.35], [2.4, -.12], [1.9, -.12], [1.9, -2.2], [1.6, -3.0], [1.6, -13.6], [1.38, -13.6]], m.ghost, 48));

  return { G, ctx };
}

const SUBX = { wcboot: 2.6, wcpist: 1.6, wccup: .9 };
export default {
  PLATE, PARTS, STEPS, SOURCES, build,
  view: { center: [0, -2.5, 14], dir: [1, .5, .5] },
  mainAxis: [[0, 0, 0], [0, 0, 40]],
  showAt0: ['drum', 'bplate', 'cable'],
  axes: [{ a: [0, 0, -14], b: [0, 0, 46] }, { a: [-5, 3.45, .95], b: [5, 3.45, .95], from: 6, follow: 'wcyl' }, { a: [0, 0, -14.5], b: [0, 0, 5], from: 7, follow: 'axle' }],
  // wheel cylinder rebuild: boots, pistons and cups slide out both ends, spring drops, bleeder lifts
  kid: (id, home, s) => s >= 6 && SUBX[id] ? [Math.sign(home.x) * SUBX[id], 0, 0] : null,
  extra: (id, s) => s >= 6 ? (id === 'wcspr' ? [0, -2.2, 0] : id === 'bleed' ? [0, 2, 0] : null) : null,
};
