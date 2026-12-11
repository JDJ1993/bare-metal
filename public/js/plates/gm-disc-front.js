/* Front disc brake, driver side: GM single-piston floating caliper (Delco type, 1969 on). Exploded shop-manual plate.
   Geometry is built in inches (group scaled by IN). The spindle axis is +z (outboard), +y up, +x toward the rear of the car.
   Sourced: single-piston caliper from 1969 (1967-68 cars used a four-piston fixed caliper); 2.95 in piston; 11 in rotor on
   5 x 4.75 in studs for 1969-72 A-body, 1968-74 X-body and 1969 F-body; one-piece rotor and integral hub on the 1969 Camaro.
   Rotor thickness, caliper shape, bearing sizes and the spindle are drawn in proportion and marked draft. */
import * as THREE from 'three';
import { V, lathe, tubeMesh, hexGeo, mesh, grp } from '../core.js';

export const SOURCES = [
  { id: 's1', t: 'Camaro Research Group: suspension and brakes, 1967-69', u: 'https://camaros.org/suspen.shtml', what: 'J52 front disc option. Four-piston calipers only in 1967 and 1968; replaced by a single-piston caliper in 1969. J52 included on all 1969 SS and required on Z28. Production J52 rotor is 11 in.' },
  { id: 's2', t: 'ClassicOldsmobile.com forum: 67-68 4 piston fixed vs 69-on floating caliper', u: 'https://www.classicoldsmobile.com/forums/brakes-hydraulic-systems-9/67-68-4-piston-fixed-vs-69-floating-caliper-177741/', what: '1967-68 four-piston calipers used 2.058 in pistons; the 1969-on single piston is 2.953 in. On 69-on calipers the seal sits in a groove in the bore and the piston is plated. (Forum, not factory.)' },
  { id: 's3', t: 'OPGI: CPP caliper, disc brake, 1969-76 A-body (PB55007)', u: 'https://opgi.com/brake-systems/disc-brakes/brake-calipers-disc2/caliper-disc-brake-1969-76-a-body-PB55007.html', what: 'Cast-iron, single 2.95 in piston, D52 pads, 10 mm banjo hose connection. Fits 1969-76 Chevelle and El Camino, 1970-76 Monte Carlo.' },
  { id: 's4', t: 'Classic Industries: GM5514 front brake rotor, 11 in, 5 x 4.75 in', u: 'https://www.classicindustries.com/product/gm5514.html', what: 'Vented 11 in front rotor, 5 x 4.75 in lug pattern, 7/16-20 studs. Fits 1969-72 GM A-body, 1968-74 Nova X-body, 1969 Camaro/Firebird.' },
  { id: 's5', t: 'Muscle Cars & Classics: Camaro disc brake rotor for single piston caliper, 1969', u: 'https://www.musclecarsandclassics.ca/brakes/disc-brakes/brake-rotors/camaro-disc-brake-rotor-single-piston-caliper-front-1969', what: '"One piece rotor and integral hub for single piston 69 models as original." Not for 1967-68 four-piston calipers.' },
  { id: 's6', t: "Rick's Camaros: disc brake rotor, 2-piece, front, 1967-69", u: 'https://www.rickscamaros.com/camaro-disc-brake-rotor-front-2-piece-1967-1969-33-250981-1.html', what: 'Sold as "hub and rotor are two separate pieces as original" for 1967-69 Camaro; listed for 1969 single-piston cars too. Conflicts with s5 for 1969.' },
  { id: 's7', t: "John's Classic Cars: rotor, front, with single piston caliper", u: 'https://reach.dog/shop/johns-classic-cars-and-parts/products/11484-brakes-calipers-calipers-rotors-spindles-rotors-spindles-camaro-chevelle-el-camino-chevy-ii-nova', what: 'OE replacement rotor for single-piston calipers: Camaro 1969, Chevelle and El Camino 1969-72, Nova 1969-74. Advises new inner and outer bearings and grease seals with new rotors.' },
  { id: 's8', t: "Rick's Camaros: remanufactured brake caliper, left front, 1970-76", u: 'https://www.rickscamaros.com/camaro-remanufactured-brake-caliper-left-front-1970-1976-33-147334-1.html', what: 'Single-piston caliper for 1970-76 Camaro (all trims). Bore refinished, new seal.' },
  { id: 's9', t: 'Classic Chevy (Eckler\'s): full size Chevy loaded disc brake caliper, front, left, 1971-76', u: 'https://www.classicchevy.com/full-size-chevy-loaded-disc-brake-caliper-front-left-1971-1976-40-344658-1.html', what: 'Single-piston caliper for 1971-76 full-size Chevrolet: Impala, Caprice, Bel Air, Biscayne, Kingswood, Townsman.' },
  { id: 's10', t: '67-72chevytrucks.com forum: 1971 brochure quote', u: 'https://www.67-72chevytrucks.com/vboard/showthread.php?p=8587795', what: 'Quotes the 1971 truck brochure: "single piston floating caliper front disc brakes (power assist standard on 20 and 30 series)".' },
  { id: 's11', t: 'Conceptcarz: 1971 Chevrolet C10', u: 'https://www.conceptcarz.com/z21120/view/carType.aspx?catID=2', what: 'For 1971, front brakes on all light-duty trucks were switched from drums to discs.' },
  { id: 's12', t: 'CJ Pony Parts: disc brake rotor and hub assembly, front, C10 1971-87 (BR96)', u: 'https://www.cjponyparts.com/disc-brake-rotor-and-hub-assembly-front-chevrolet-c10/p/BR96/', what: 'One-piece rotor and hub with studs for 1971-87 C10. 11.86 in diameter, 1.285 in nominal and 1.215 in discard thickness, 5 on 5 in bolt circle.' },
  { id: 's13', t: 'OPGI: caliper bolt kit, 4 pcs (MP4202)', u: 'https://www.opgi.com/fasteners-hardware/bolts-studs/64-77-a-body-caliper-bolt-kit-4-pcs-MP4202.html', what: 'Four caliper bolts per car; the bolts are the sliding surfaces for the caliper. Chevelle and El Camino 1964-77.' },
  { id: 's14', t: 'CJ Pony Parts: CPP front disc brake calipers, C10 1971-87 (CP4C)', u: 'https://www.cjponyparts.com/classic-performance-products-front-disc-brake-caliper-natural-finish-pair-chevrolet-c10-1971-1987/p/CP4C/', what: 'Replacement calipers that fit stock 1971-87 C10 half-ton spindles. Caliper type not stated.' },
];

export const PLATE = {
  title: 'Front disc brake, driver side',
  vehicle: '1969-75 GM cars, 1971-up C10 trucks',
  sub: 'GM single-piston floating caliper (1969 on) · one-piece rotor and hub · drawn to the 11 in A/F/X-body rotor',
  plate: 'Plate 5-6', section: 'Brakes', drawnTo: '11 in rotor, 2.95 in piston',
  status: 'draft',
  drawingNote: 'Drawing: rotor diameter (11 in), 5 x 4.75 in stud circle and the 2.95 in piston are drawn to sourced figures for 1969-72 Chevelle, Camaro and Nova. Rotor thickness, caliper shape, bearing sizes, the knuckle and the splash shield are in proportion, not measured. Full-size cars and C10 trucks use the same layout with a larger rotor (C10: 11.86 in on 5 on 5 in). Status: draft until checked against a factory manual.',
  partNote: 'Names follow the parts sold for these brakes. Part numbers not listed until sourced from a factory parts catalog.',
  facts: [
    ['Caliper type', 'Single piston, floating: the caliper slides on its two mounting bolts so one piston clamps both pads', 'sourced', ['s1', 's2', 's10', 's13']],
    ['Piston', '2.95 in (2.953 in) diameter; seal sits in a groove in the bore', 'sourced', ['s2', 's3']],
    ['Rotor (A, F, X-body)', '11 in vented, 5 x 4.75 in studs (7/16-20)', 'sourced', ['s1', 's4']],
    ['Rotor and hub', 'One piece on the 1969 Camaro per one vendor; another vendor sells a two-piece 1967-69 rotor. 1971-up C10 is one piece.', 'draft', ['s5', 's6', 's12']],
    ['Rotor (C10, 1971-87)', '11.86 in, 1.285 in nominal, 1.215 in discard thickness, 5 on 5 in', 'sourced', ['s12']],
    ['Rotor thickness (cars)', 'Not sourced. Use the minimum cast into the rotor or the factory manual.', 'missing', []],
    ['Hose connection', '10 mm banjo bolt with copper washers (reproduction calipers)', 'sourced', ['s3']],
    ['Earlier design', '1967-68 GM cars used a four-piston fixed caliper (2.058 in pistons). Different rotor and caliper; not this plate.', 'sourced', ['s1', 's2']],
    ['Mounting bolt sleeves and bushings', 'Drawn as the common rebuild-kit layout; not confirmed from a factory source', 'draft', []],
    ['Splash shield', 'Drawn in proportion; shape not sourced', 'draft', []],
    ['Torques, bearing adjustment, runout', 'Not sourced yet. Use the factory chassis service manual.', 'missing', []],
  ],
  job: { where: 'Driveway job (caliper rebuild on the bench)', level: 'Moderate', time: 'Not estimated yet',
    tools: ['Floor jack and two jack stands', 'Lug wrench', 'Socket set (caliper bolts)', 'Flare-nut (line) wrench or wrench for the banjo bolt', 'C-clamp or caliper piston tool', 'Pliers (cotter pin)', 'Seal puller or pry bar, seal driver', 'Wheel bearing grease', 'Brake fluid (sealed bottle), bleeder hose and jar', 'Brake cleaner, rags, rubber gloves'],
    safety: ['Support the car on jack stands, never on the jack alone.', 'Brake dust: wet-clean it, never blow it out with compressed air.', 'Never use compressed air to pop a piston out with fingers in the way. Pad the caliper with a block of wood and use low pressure.', 'Brake fluid lifts paint. Rinse spills with water right away.', 'Keep grease and fluid off the pads and rotor faces.', 'Bleed the brakes and test the pedal before driving.'] },
};

/* caliper moves out toward the rear when lifted off; rebuild parts slide out of the bore toward +z */
const CAL = [8, 1.5, -5];
const add3 = (a, b) => a.map((v, i) => v + b[i]);

/* ---------- part data, in teardown order ---------- */
export const PARTS = [
  { id: 'banjo', name: 'Brake hose banjo bolt', qty: 1, cls: 'steel', step: 1, ex: [0, 4.2, 0], what: 'Hollow bolt that holds the brake hose fitting to the caliper and carries the fluid.', check: 'Cap the hose so fluid does not drain. Only needed if the caliper comes off for rebuild; for pads alone, leave the hose on and hang the caliper with wire.' },
  { id: 'cwash', name: 'Copper sealing washers', qty: 2, cls: 'chrome', step: 1, ex: [0, 3.0, 0], what: 'Crush washers on each side of the hose fitting.', check: 'Always fit new ones.' },
  { id: 'bolts', name: 'Caliper mounting bolts', qty: 2, cls: 'steel', step: 2, ex: [0, 0, -6], what: 'Hold the caliper to the steering knuckle. The caliper slides on them, which is what lets it float.', check: 'Clean and lightly lubricate the smooth part with brake grease. Replace if rusted or pitted.' },
  { id: 'caliper', name: 'Caliper housing', qty: 1, cls: 'iron', step: 3, ex: CAL, what: 'Cast-iron housing that straddles the rotor. The single piston pushes the inboard pad; the housing slides and pulls the outboard pad in.', check: 'Hang it from wire, never by the hose. Look for fluid at the boot: wet means rebuild.' },
  { id: 'opad', name: 'Outboard pad', qty: 1, cls: 'lining', step: 4, path: [[3, CAL]], ex: add3(CAL, [1.5, 6.4, 2.2]), what: 'Rides in the outboard leg of the caliper.', check: 'Replace pads in axle sets. Check lining thickness and that the lining is bonded or riveted tight.' },
  { id: 'ipad', name: 'Inboard pad', qty: 1, cls: 'lining', step: 4, path: [[3, CAL]], ex: add3(CAL, [1.5, 6.4, -.6]), what: 'Sits against the piston.', check: 'Push the piston back in slowly with a C-clamp before fitting new pads; watch the master cylinder so it does not overflow.' },
  { id: 'pspr', name: 'Inboard pad support spring', qty: 1, cls: 'spring', step: 4, path: [[3, CAL]], ex: add3(CAL, [1.5, 6.4, -1.8]), what: 'Wire spring that holds the inboard pad to the piston.', check: 'Comes with most pad sets. Replace if bent.' },
  { id: 'sleeve', name: 'Bolt sleeves', qty: 2, cls: 'steel', step: 5, path: [[3, CAL]], ex: add3(CAL, [0, 2, -3.5]), what: 'Steel tubes in the caliper ears that the mounting bolts pass through.', check: 'Replace with the hardware kit if corroded.' },
  { id: 'bush', name: 'Rubber bushings', qty: 4, cls: 'rubber', step: 5, path: [[3, CAL]], ex: add3(CAL, [0, 2, -4.6]), what: 'Insulators on each face of the caliper ears.', check: 'Replace when cracked or swollen; a seized caliper often starts here.' },
  { id: 'cap', name: 'Hub grease cap', qty: 1, cls: 'steel', step: 6, ex: [0, 0, 15], what: 'Pressed into the hub to keep grease in and dirt out.', check: 'Pry evenly around the lip so it does not dent.' },
  { id: 'cotter', name: 'Cotter pin', qty: 1, cls: 'steel', step: 7, ex: [0, 1.6, 13.4], what: 'Locks the spindle nut.', check: 'Always fit a new one.' },
  { id: 'nut', name: 'Spindle nut (slotted)', qty: 1, cls: 'steel', step: 7, ex: [0, 0, 12.2], what: 'Sets wheel bearing adjustment. A slot must line up with the cotter pin hole.', check: 'Set it to the factory bearing adjustment, not by feel alone.' },
  { id: 'washer', name: 'Spindle washer', qty: 1, cls: 'steel', step: 7, ex: [0, 0, 11.2], what: 'Tanged washer between the nut and the outer bearing.', check: 'Replace if the tang is worn or the face is scored.' },
  { id: 'obrg', name: 'Outer wheel bearing (tapered roller)', qty: 1, cls: 'steel', step: 8, ex: [0, 0, 10], what: 'Cone and rollers carrying the outer end of the hub.', check: 'Clean and inspect. Pitting, flaking or blue heat marks mean replace it and its race as a set.' },
  { id: 'rotor', name: 'Rotor and hub (one piece)', qty: 1, cls: 'iron', step: 9, ex: [0, 0, 6], what: 'Braking disc and wheel hub in one casting, with five wheel studs. Vented: cooling vanes between the two faces.', check: 'Measure thickness, runout and parallelism against the factory limits. Machine or replace if scored or warped.' },
  { id: 'iseal', name: 'Inner grease seal', qty: 1, cls: 'rubber', step: 10, path: [[9, [0, 0, 6]]], ex: [0, 0, 1.4], what: 'Keeps grease in the hub and off the rotor.', check: 'Always replace once removed.' },
  { id: 'ibrg', name: 'Inner wheel bearing (tapered roller)', qty: 1, cls: 'steel', step: 10, path: [[9, [0, 0, 6]]], ex: [0, 0, 2.7], what: 'Larger bearing at the inboard end of the hub.', check: 'Same checks as the outer bearing. Pack with fresh grease.' },
  { id: 'ocup', name: 'Outer bearing race (cup)', qty: 1, cls: 'steel', step: 11, path: [[9, [0, 0, 6]]], ex: [0, 0, 7.4], what: 'Pressed into the hub. The outer bearing runs on it.', check: 'Only drive out when replacing the bearing. Never mix an old race with a new bearing.' },
  { id: 'icup', name: 'Inner bearing race (cup)', qty: 1, cls: 'steel', step: 11, path: [[9, [0, 0, 6]]], ex: [0, 0, 4.1], what: 'Pressed into the inboard end of the hub.', check: 'Drive out from the other side with a brass drift, evenly around.' },
  { id: 'shield', name: 'Splash shield', qty: 1, cls: 'steel', step: 12, ex: [0, 0, -5.5], what: 'Sheet-steel shield behind the rotor. Keeps road water and dirt off the inner face.', check: 'Only remove to replace it or to get at the knuckle. Straighten so it cannot rub the rotor.' },
  { id: 'shbolt', name: 'Splash shield bolts', qty: 3, cls: 'steel', step: 12, ex: [0, 0, -7.2], what: 'Hold the shield to the knuckle.', check: 'Soak with penetrant; they rust in place.' },
  { id: 'boot', name: 'Piston boot', qty: 1, cls: 'rubber', step: 13, path: [[3, CAL]], ex: add3(CAL, [0, 0, 7.8]), what: 'Dust boot between the piston and the caliper bore.', check: 'Always replace. A torn boot lets water in and the piston rusts and sticks.' },
  { id: 'piston', name: 'Caliper piston', qty: 1, cls: 'chrome', step: 13, path: [[3, CAL]], ex: add3(CAL, [0, 0, 5.6]), what: 'Plated steel piston, 2.95 in. Fluid pressure pushes it out against the inboard pad.', check: 'Replace if pitted, scored or the plating is flaking. Do not try to polish out pits.' },
  { id: 'pseal', name: 'Piston seal (square-cut)', qty: 1, cls: 'rubber', step: 13, path: [[3, CAL]], ex: add3(CAL, [0, 0, 3.6]), what: 'Sits in a groove in the bore. It seals the piston and pulls it back slightly when you let off the pedal.', check: 'Always replace. Pick it out with a wood or plastic tool so the groove is not scratched.' },
  { id: 'bleed', name: 'Bleeder screw', qty: 1, cls: 'steel', step: 13, path: [[3, CAL]], ex: add3(CAL, [0, 2.2, 0]), what: 'Opened to bleed air out after any repair.', check: 'Soak with penetrant first; they snap easily.' },
];

export const STEPS = [
  { t: 'Assembled', d: 'Front disc brake as it sits on the spindle with the wheel removed. Raise the car, set it on jack stands, and pull the wheel first.' },
  { t: 'Disconnect the brake hose', d: 'Only if the caliper is coming off for rebuild. Remove the banjo bolt and its two copper washers and cap the hose.' },
  { t: 'Remove the mounting bolts', d: 'Remove the two caliper mounting bolts.' },
  { t: 'Lift off the caliper', d: 'Lift the caliper up and off the rotor. If the pads grip the rotor, push the piston back slightly first with a C-clamp.' },
  { t: 'Remove the pads', d: 'Slide out the outboard pad, then unclip the inboard pad and its support spring from the piston.' },
  { t: 'Remove sleeves and bushings', d: 'Push the sleeves out of the caliper ears and remove the four rubber bushings.' },
  { t: 'Remove the grease cap', d: 'Pry the cap off evenly around its lip.' },
  { t: 'Remove cotter pin, nut and washer', d: 'Straighten and pull the cotter pin, then remove the spindle nut and washer.' },
  { t: 'Remove the outer bearing', d: 'Rock the rotor slightly and catch the outer bearing as it slides out.' },
  { t: 'Pull the rotor and hub', d: 'Slide the rotor and hub off the spindle.' },
  { t: 'Remove the seal and inner bearing', d: 'Pry the grease seal out of the back of the hub and lift out the inner bearing.' },
  { t: 'Drive out the races (only if replacing)', d: 'Drive each race out from the opposite side with a brass drift. New bearings always get new races.' },
  { t: 'Splash shield (only if replacing)', d: 'Remove the three bolts and lift the shield off the knuckle.' },
  { t: 'Rebuild the caliper', d: 'On the bench: remove the bleeder, pull the boot, remove the piston (pad the caliper with wood and use low air pressure at the inlet), then pick out the seal. Inspect the bore. Fit a rebuild kit or replace the caliper.' },
];

/* ---------- geometry helpers (inches) ---------- */
const D = Math.PI / 180;
const LZ = (pts, m, seg = 64) => { const o = mesh(lathe(pts, seg), m); o.rotation.x = Math.PI / 2; return o; };
const LZarc = (pts, m, a0, a1, seg = 64) => { // partial lathe; a0..a1 are angles in the xy plane (0 = +x)
  const o = mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg, (a0 + 90) * D, (a1 - a0) * D), m); o.rotation.x = Math.PI / 2; return o; };
const cylZ = (r, z0, z1, m, seg = 32) => { const o = mesh(new THREE.CylinderGeometry(r, r, z1 - z0, seg), m); o.rotation.x = Math.PI / 2; o.position.z = (z0 + z1) / 2; return o; };
const cylY = (r, y0, y1, m, seg = 20) => { const o = mesh(new THREE.CylinderGeometry(r, r, y1 - y0, seg), m); o.position.y = (y0 + y1) / 2; return o; };
const ring = (ri, ro, z0, z1, m, seg = 48) => LZ([[ri, z0], [ro, z0], [ro, z1], [ri, z1], [ri, z0]], m, seg);
function sector(r0, r1, a0, a1, d, holes = []) {
  const s = new THREE.Shape(); s.absarc(0, 0, r1, a0 * D, a1 * D, false); s.absarc(0, 0, r0, a1 * D, a0 * D, true); s.closePath();
  for (const [x, y, r] of holes) { const h = new THREE.Path(); h.absarc(x, y, r, 0, Math.PI * 2, true); s.holes.push(h); }
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 2, curveSegments: 40 }); g.translate(0, 0, -d / 2); return g;
}
const hexZ = (af, h, m) => { const o = mesh(hexGeo(af, h), m); o.rotation.x = Math.PI / 2; return o; };
/* tapered roller bearing: cone + rollers (one group) and cup (race). dir = +1 puts the large end toward +z */
function taper(m, ri, ro, w, dir, n) {
  const h = w / 2, rm = (ri + ro) / 2, rl = (ro - ri) * .2, rs = rl * .78, len = w * .82, th = 10 * D, d = len / 2 * Math.sin(th);
  const cupL = rm + d + rl, cupS = rm - d + rs, coneL = rm + d - rl, coneS = rm - d - rs, rib = rm + d - rl * .25;
  const cin = z => (z * dir > 0 ? cupL : cupS);
  const cup = LZ([[cin(-h), -h], [ro, -h], [ro, h], [cin(h), h], [cin(-h), -h]], m.steel, 48);
  const cone = new THREE.Group();
  cone.add(LZ(dir > 0 ? [[ri, -h], [coneS, -h], [coneL, h - .07], [rib, h - .07], [rib, h], [ri, h], [ri, -h]]
    : [[ri, -h], [rib, -h], [rib, -h + .07], [coneL, -h + .07], [coneS, h], [ri, h], [ri, -h]], m.steel, 48));
  const rg = new THREE.CylinderGeometry(dir > 0 ? rl : rs, dir > 0 ? rs : rl, len, 14); rg.rotateX(Math.PI / 2);
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, r = mesh(rg, m.chrome); r.position.set(Math.cos(a) * rm, Math.sin(a) * rm, 0);
    r.quaternion.setFromAxisAngle(V(-Math.sin(a), Math.cos(a), 0), dir * th); cone.add(r); }
  cone.add(ring(rm - rl * .35, rm + rl * .35, -h * .7, -h * .55, m.dark || m.steel, 40)); // cage band
  return { cone, cup };
}

/* ---------- geometry ---------- */
const RO = 5.5, RI = 3.55, RT = 1.0;            // rotor outer radius (11 in, sourced), inner radius and thickness (proportional)
const PC = 4.6, PR = 1.4765;                     // pad/piston center radius (proportional), piston radius (2.953 in, sourced)
const EARS = [[4.15, 2.85], [4.15, -2.85]];      // caliper ear centers
const BC = 4.75 / 2;                             // stud circle radius (5 x 4.75 in, sourced)

export function buildDisc(mats) {
  const m = mats;
  const G = {};
  const add = (id, ...objs) => { const g = G[id] || (G[id] = new THREE.Group()); objs.forEach(o => g.add(o)); return g; };

  /* rotor and hub, one casting: bearing barrel, hat, flange with studs, two cheeks with radial vanes */
  add('rotor', LZ([[1.25, -1.3], [1.62, -1.3], [1.7, -1.0], [1.7, 1.95], [1.45, 2.4], [1.2, 2.9], [1.06, 3.05], [1.06, 3.45], [.92, 3.45], [.92, 2.5], [.78, 2.5], [.78, -.25], [1.1, -.25], [1.1, -1.0], [1.25, -1.0], [1.25, -1.3]], m.iron, 72));
  add('rotor', LZ([[1.6, 1.95], [RI, 1.95], [RI + .05, 2.3], [1.45, 2.3], [1.6, 1.95]], m.iron, 96));
  add('rotor', LZ([[RI - .25, 0], [RI, 0], [RI + .05, 2.0], [RI - .25, 2.0], [RI - .25, 0]], m.iron, 96));
  add('rotor', LZ([[RI, 0], [RO - .04, 0], [RO, .05], [RO, .3], [RI, .3], [RI, 0]], m.iron, 128));
  add('rotor', LZ([[RI, RT - .3], [RO, RT - .3], [RO, RT - .05], [RO - .04, RT], [RI, RT], [RI, RT - .3]], m.iron, 128));
  { const vg = new THREE.BoxGeometry(RO - RI - .1, .16, RT - .58); for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2, v = mesh(vg, m.iron); v.position.set(Math.cos(a) * (RO + RI) / 2, Math.sin(a) * (RO + RI) / 2, RT / 2); v.rotation.z = a; add('rotor', v); } }
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + Math.PI / 2; const s = grp(cylZ(.22, 1.7, 3.5, m.steel, 16), cylZ(.32, 1.75, 1.95, m.steel, 16)); s.position.set(Math.cos(a) * BC, Math.sin(a) * BC, 0); add('rotor', s); }

  /* bearings, races, seal */
  { const b = taper(m, .69, 1.1, .65, -1, 15); b.cone.position.z = -.6; b.cup.position.z = -.6; add('ibrg', b.cone); add('icup', b.cup); }
  { const b = taper(m, .42, .92, .55, 1, 13); b.cone.position.z = 2.775; b.cup.position.z = 2.775; add('obrg', b.cone); add('ocup', b.cup); }
  add('iseal', LZ([[.87, -1.3], [1.25, -1.3], [1.25, -1.02], [1.15, -1.02], [1.15, -1.2], [1.0, -1.2], [.9, -1.06], [.87, -1.1], [.87, -1.3]], m.rubber, 48));
  add('washer', ring(.37, .9, 3.08, 3.17, m.steel, 40));
  { const g = new THREE.Group(); const h = hexZ(1.0, .3, m.steel); h.position.z = 3.33; g.add(h);
    for (let i = 0; i < 6; i++) { const a = i / 6 * 360; const c = mesh(sector(.4, .55, a + 12, a + 48, .14), m.steel); c.position.z = 3.55; g.add(c); }
    add('nut', g); }
  add('cotter', grp(tubeMesh([V(0, -.75, 3.56), V(0, .62, 3.56), V(.12, .8, 3.56), V(.26, .62, 3.56), V(.26, .35, 3.56)], .05, m.steel, 6, .2),
    tubeMesh([V(.06, .62, 3.6), V(.06, -.62, 3.6), V(.06, -.85, 3.8)], .05, m.steel, 6)));
  add('cap', LZ([[1.07, 3.1], [1.17, 3.1], [1.17, 3.55], [1.08, 3.65], [1.08, 4.15], [.9, 4.45], [0, 4.5], [0, 4.42], [.86, 4.38], [1.0, 4.12], [1.0, 3.62], [1.07, 3.5], [1.07, 3.1]], m.steel, 48));

  /* caliper: inboard cylinder housing with bore, flange, bridge over the rotor rim, outboard leg, two ears */
  { const g = new THREE.Group();
    const hs = LZ([[0, -1.8], [1.85, -1.8], [1.95, -1.6], [1.95, -.55], [1.6, -.55], [PR, -.62], [PR, -1.62], [0, -1.62], [0, -1.8]], m.iron, 56); hs.position.set(PC, 0, 0); g.add(hs);
    const fl = mesh(sector(RI + .25, RO + .8, -27, 27, .45, [[PC, 0, PR]]), m.iron); fl.position.z = -.78; g.add(fl);
    const br = mesh(sector(RO + .18, RO + .8, -24, 24, 2.7), m.iron); br.position.z = .5; g.add(br);
    const ol = mesh(sector(RI + .2, RO + .8, -27, 27, .45), m.iron); ol.position.z = 1.78; g.add(ol);
    for (const [ex, ey] of EARS) { const e = cylZ(.5, -1.05, -.55, m.iron, 24); e.position.x = ex; e.position.y = ey; g.add(e);
      const lk = mesh(new THREE.BoxGeometry(.8, Math.abs(ey) - 1.2, .5), m.iron); lk.position.set(ex + .1, Math.sign(ey) * (Math.abs(ey) + 1.2) / 2, -.8); g.add(lk); }
    const boss = cylY(.3, 1.8, 2.15, m.iron); boss.position.set(PC - .75, 0, -1.2); g.add(boss);
    const boss2 = cylY(.22, 1.8, 2.1, m.iron); boss2.position.set(PC + .75, 0, -1.2); g.add(boss2);
    add('caliper', g); }
  add('piston', LZ([[0, -1.55], [PR - .02, -1.55], [PR - .02, -.58], [PR - .25, -.58], [PR - .25, -1.4], [0, -1.4], [0, -1.55]], m.chrome, 56));
  add('pseal', ring(PR - .06, PR + .14, -1.2, -1.02, m.rubber, 48));
  add('boot', LZ([[PR - .02, -.7], [PR + .3, -.7], [PR + .42, -.62], [PR + .3, -.56], [PR + .38, -.5], [PR + .15, -.46], [PR - .02, -.5], [PR - .02, -.7]], m.rubber, 48));
  for (const id of ['piston', 'pseal', 'boot']) G[id].position.set(PC, 0, 0);
  { const b = grp(cylY(.12, 0, .55, m.steel, 12), (() => { const h = mesh(hexGeo(.34, .2), m.steel); h.position.y = .5; return h; })(), (() => { const t = cylY(.07, .6, .78, m.steel, 10); return t; })()); b.position.set(PC + .75, 2.0, -1.2); add('bleed', b); }
  { const b = grp(cylY(.17, -.3, .55, m.steel, 14), (() => { const h = mesh(hexGeo(.55, .26), m.steel); h.position.y = .68; return h; })()); b.position.set(PC - .75, 2.1, -1.2); add('banjo', b); }
  for (const y of [2.18, 2.5]) { const w = mesh(lathe([[.18, -.035], [.32, -.035], [.32, .035], [.18, .035], [.18, -.035]], 24), m.chrome); w.position.set(PC - .75, y, -1.2); add('cwash', w); }

  /* pads: steel backing plate + lining. inboard against the piston, outboard in the leg */
  const pad = (id, zb, zl) => { const g = new THREE.Group(); const b = mesh(sector(RI + .3, RO - .02, -29, 29, .14), m.steel); b.position.z = zb; g.add(b);
    const l = mesh(sector(RI + .42, RO - .12, -25, 25, .36), m.lining); l.position.z = zl; g.add(l); add(id, g); };
  pad('ipad', -.48, -.2); pad('opad', 1.48, 1.2);
  add('pspr', grp(tubeMesh([V(PC - .9, .5, -.62), V(PC - .9, -.5, -.62), V(PC - .6, -.9, -.9), V(PC + .2, -.95, -.95)], .045, m.spring, 6), tubeMesh([V(PC - .9, .5, -.62), V(PC - .6, .9, -.9), V(PC + .2, .95, -.95)], .045, m.spring, 6)));

  /* mounting bolts, sleeves, bushings at the ears */
  for (const [ex, ey] of EARS) {
    const b = grp(cylZ(.19, -2.35, -.3, m.steel, 16), (() => { const h = hexZ(.6, .28, m.steel); h.position.z = -2.5; return h; })()); b.position.set(ex, ey, 0); add('bolts', b);
    const s = grp(ring(.2, .27, -1.0, -.6, m.steel, 20)); s.position.set(ex, ey, 0); add('sleeve', s);
    for (const z of [-1.12, -.5]) { const r = grp(ring(.27, .44, -.06, .06, m.rubber, 24)); r.position.set(ex, ey, z); add('bush', r); }
  }

  /* splash shield: dished stamping behind the rotor, open where the caliper sits */
  add('shield', LZarc([[1.85, -1.42], [5.7, -1.3], [5.95, -.95], [5.87, -.92], [5.62, -1.22], [1.85, -1.34], [1.85, -1.42]], m.steel, 42, 318, 96));
  for (const a of [100, 190, 280]) { const b = grp(cylZ(.12, -2.0, -1.3, m.steel, 12), (() => { const h = hexZ(.4, .18, m.steel); h.position.z = -1.25; return h; })()); b.position.set(Math.cos(a * D) * 2.25, Math.sin(a * D) * 2.25, 0); add('shbolt', b); }

  /* context: spindle and steering knuckle with its caliper bosses (not removed, drawn ghosted) */
  const ctx = new THREE.Group();
  ctx.add(LZ([[0, -3.6], [1.5, -3.6], [1.5, -2.5], [1.1, -2.2], [.87, -1.7], [.87, -1.05], [.69, -.95], [.69, .05], [.5, .6], [.42, 2.2], [.42, 3.2], [.35, 3.3], [.35, 3.95], [0, 3.95]], m.ghost, 48));
  { const k = mesh(new THREE.BoxGeometry(2.6, 3.2, 1.0), m.ghost); k.position.set(0, 0, -3.1); ctx.add(k);
    const up = mesh(new THREE.BoxGeometry(1.2, 4.2, .9), m.ghost); up.position.set(-.3, 3.6, -3.2); up.rotation.z = .12; ctx.add(up);
    const lo = mesh(new THREE.BoxGeometry(1.4, 3.6, .9), m.ghost); lo.position.set(-.2, -3.3, -3.2); ctx.add(lo);
    const arm = mesh(new THREE.BoxGeometry(5.0, .9, .8), m.ghost); arm.position.set(-3.6, -1.6, -3.3); arm.rotation.z = -.15; ctx.add(arm);
    for (const [ex, ey] of EARS) { const bs = cylZ(.55, -2.3, -1.2, m.ghost, 20); bs.position.set(ex, ey, 0); ctx.add(bs);
      const w = mesh(new THREE.BoxGeometry(Math.hypot(ex, ey) - 1.0, .8, .8), m.ghost); w.position.set(ex / 2 + .3, ey / 2, -2.75); w.rotation.z = Math.atan2(ey, ex); ctx.add(w); } }

  return { G, ctx };
}

export default {
  PLATE, PARTS, STEPS, SOURCES, build: buildDisc,
  view: { center: [3, 1, 4], dir: [1, .55, .72] },
  mainAxis: [[0, 0, 0], [0, 0, 20]],
  showAt0: ['rotor', 'caliper', 'cap', 'shield'],
  axes: [{ a: [0, 0, -9], b: [0, 0, 21] }, { a: [PC, 0, -3], b: [PC, 0, 10], from: 13, follow: 'caliper' }],
};
