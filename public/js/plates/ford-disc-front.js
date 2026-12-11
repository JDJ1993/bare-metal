/* Front disc brake, driver side: Ford single-piston floating caliper (1968 on). Exploded shop-manual plate.
   Geometry is built in inches (group scaled by IN). The spindle axis is +z (outboard), +y up, +x toward the rear of the car.
   Sourced: 1965-67 cars used a Kelsey-Hayes four-piston fixed caliper; from 1968 a single-piston floating caliper. One caliper
   part covers 1968-73 Mustang, 1968-70 Fairlane and Falcon, 1968-71 Torino and Ranchero. 1968-73 Mustang rotor is 11.29 in with a
   0.875 in discard thickness. Two locating pins and two insulators per caliper. Everything else is drawn in proportion and marked draft. */
import * as THREE from 'three';
import { V, lathe, tubeMesh, hexGeo, mesh, grp } from '../core.js';

export const SOURCES = [
  { id: 's1', t: 'The Mustang Source forum: FAQ, adding front disc brakes', u: 'https://themustangsource.com/forums/f633/faq-adding-front-disc-brakes-388614', what: '"65-67 used Kelsey-Hayes 4 piston fixed calipers." "Starting in 68, the calipers evolved to a single piston, floating design." Rotors were originally two-piece; replacements are one-piece. (Forum FAQ, not factory.)' },
  { id: 's2', t: 'CJ Pony Parts: 4-piston disc brake caliper, Mustang 1965-66 (BC20-V)', u: 'https://www.cjponyparts.com/disc-brake-caliper-mustang/p/BC20-V/', what: 'Four-piston Kelsey-Hayes caliper reproduction for 1964.5-66 Mustang factory disc cars, with transfer tubes.' },
  { id: 's3', t: 'SAE 680018: Ford\'s Second Generation Disc Brake (Beevers and Hogan, 1968)', u: 'https://saemobilus.sae.org/content/680018/', what: 'Abstract: development of Ford\'s floating caliper disc brake; in 1968 it became the power-brake option on Ford car lines, in two sizes (15 in and 14 in wheel cars). Read as a summary only.' },
  { id: 's4', t: 'CJ Pony Parts: disc brake caliper, single piston, driver side, Mustang 1968-73 (BC3L)', u: 'https://www.cjponyparts.com/disc-brake-caliper-single-piston-driver-side-1968-1973/p/BC3L/', what: 'Single-piston caliper, direct-fit reproduction for 1968-73 Mustang.' },
  { id: 's5', t: 'CJ Pony Parts: disc brake caliper piston, Mustang 1968-73 (BCP3)', u: 'https://www.cjponyparts.com/disc-brake-caliper-piston-mustang/p/BCP3/', what: 'Steel OEM-style piston; two per car (one per caliper); 1968-73 Mustang with factory front discs. Size not listed.' },
  { id: 's6', t: 'CJ Pony Parts: disc brake rotor, front, stock, Mustang 1968-69 (BR2)', u: 'https://www.cjponyparts.com/disc-brake-rotor-front-stock/p/BR2/', what: 'Outside diameter 11.29 in, discard thickness 0.875 in. Not for 1969 Boss/Shelby, which use the 1970 rotor.' },
  { id: 's7', t: 'CJ Pony Parts: disc brake rotor, front, OE-style, Mustang 1970-73 (BR3)', u: 'https://www.cjponyparts.com/disc-brake-rotor-front-oe-style/p/BR3/', what: 'Outside diameter 11.29 in, discard thickness 0.875 in, overall height 4.231 in. 1970-73 Mustang with factory front discs.' },
  { id: 's8', t: 'FR Sport: Cardone reman disc brake caliper 18-4012', u: 'https://frsport.com/products/cardone-reman-disc-brake-caliper-18-4012', what: 'One caliper listed for 1968-70 Fairlane, 1968-70 Falcon, 1968-73 Mustang, 1968-71 Ranchero, 1968-71 Torino, plus Cougar, Comet, Cyclone and Montego.' },
  { id: 's9', t: 'Finditparts: Raybestos DPS85001 caliper piston', u: 'https://www.finditparts.com/products/1693500/raybestos-dps85001', what: 'Steel piston listed for 1968-70 Fairlane, 1967-70 Falcon, 1968-73 Mustang, 1967-71 Ranchero, 1968-71 Torino and Mercury models.' },
  { id: 's10', t: 'AutoKrafters: disc brake caliper hardware kit (C8OZ-2B295K)', u: 'https://autokrafters.com/disc-brake-caliper-hardware-kit-1968-71-ford-fairlane-torino-1968-70-falcon-1968-73-mustang-and-others-c8oz-2b295k', what: 'Per car: 4 locating pin insulators, 4 pad anti-rattle clips, 4 pad hold-down pins, 4 hold-down spring clips. Fits factory-disc 1968-70 Fairlane and Falcon, 1968-73 Mustang, 1968-71 Ranchero and Torino.' },
  { id: 's11', t: 'CJ Pony Parts: brake caliper to spindle mounting kit, Mustang 1968-73 (F1263)', u: 'https://www.cjponyparts.com/brake-caliper-to-spindle-hardware-1968-1973/p/F1263/', what: 'Per car: 4 drilled grade-8 bolts and 4 split lock washers, original style.' },
  { id: 's12', t: 'CJ Pony Parts: brake caliper locating pin, Mustang 1968-73 (HW1179)', u: 'https://www.cjponyparts.com/brake-caliper-locating-pin-4-per-car-1968-1973/p/HW1179/', what: 'Four per car. "Maintains caliper location."' },
  { id: 's13', t: 'CJ Pony Parts: caliper pin insulator, Mustang 1968-73 (HW1184)', u: 'https://www.cjponyparts.com/caliper-pin-insulator-mustang-1968-1973/p/HW1184/', what: 'One caliper requires two.' },
];

export const PLATE = {
  title: 'Front disc brake, driver side',
  vehicle: '1968-73 Ford intermediate and pony cars with factory front discs',
  sub: 'Ford single-piston floating caliper (1968 on) · drawn to the 11.29 in Mustang rotor',
  plate: 'Plate 5-7', section: 'Brakes', drawnTo: '11.29 in rotor',
  status: 'draft',
  drawingNote: 'Drawing: rotor diameter is drawn to the sourced 11.29 in (1968-73 Mustang) and the thickness just above the 0.875 in discard limit. Piston size, caliper shape, the anchor plate, stud circle, bearings, knuckle and splash shield are in proportion, not measured. Hub and rotor are drawn as one piece; see the facts. Status: draft until checked against a factory manual.',
  partNote: 'Names follow the parts sold for 1968-73 Mustang and Torino brakes. Part numbers not listed until sourced from a factory parts catalog.',
  facts: [
    ['Caliper type', 'Single piston, floating, 1968 on', 'sourced', ['s1', 's4', 's5']],
    ['Earlier design', '1965-67: Kelsey-Hayes four-piston fixed caliper with transfer tubes. Not this plate.', 'sourced', ['s1', 's2']],
    ['Caliper mounting', 'Two locating pins per caliper, each in a rubber insulator', 'sourced', ['s10', 's12', 's13']],
    ['Pad hardware', 'Per car: 4 anti-rattle clips, 4 hold-down pins, 4 hold-down spring clips (hold-down pins not drawn)', 'sourced', ['s10']],
    ['Mounting to spindle', 'Two drilled grade-8 bolts and lock washers per side. Drawn through a separate anchor plate; that layout is not confirmed.', 'draft', ['s11']],
    ['Rotor (Mustang)', '11.29 in diameter, 0.875 in discard thickness. 1969 Boss and Shelby use the 1970 rotor.', 'sourced', ['s6', 's7']],
    ['Rotor and hub', 'Drawn one piece. A forum FAQ says the originals were two-piece; the 1970-73 rotor lists a 4.231 in overall height, which suggests a hub is included. Check yours.', 'draft', ['s1', 's7']],
    ['Piston', 'Steel, one per caliper. Size not sourced; drawn in proportion.', 'sourced', ['s5', 's9']],
    ['Design history', 'Ford floating caliper made the power-brake option across Ford car lines in 1968, in two sizes', 'draft', ['s3']],
    ['Splash shield', 'Drawn in proportion; not sourced', 'draft', []],
    ['Torques, bearing adjustment, runout', 'Not sourced yet. Use the factory shop manual.', 'missing', []],
  ],
  job: { where: 'Driveway job (caliper rebuild on the bench)', level: 'Moderate', time: 'Not estimated yet',
    tools: ['Floor jack and two jack stands', 'Lug wrench', 'Socket set', 'Flare-nut (line) wrench', 'C-clamp or caliper piston tool', 'Pliers (cotter pin)', 'Seal puller or pry bar, seal driver', 'Safety wire for drilled bolts, if fitted', 'Wheel bearing grease', 'Brake fluid (sealed bottle), bleeder hose and jar', 'Brake cleaner, rags, rubber gloves'],
    safety: ['Support the car on jack stands, never on the jack alone.', 'Brake dust: wet-clean it, never blow it out with compressed air.', 'Never use compressed air to pop a piston out with fingers in the way. Pad the caliper with a block of wood and use low pressure.', 'Brake fluid lifts paint. Rinse spills with water right away.', 'Keep grease and fluid off the pads and rotor faces.', 'Bleed the brakes and test the pedal before driving.'] },
};

/* caliper moves out toward the rear when lifted off; rebuild parts slide out of the bore toward +z */
const CAL = [8, 1.5, -5];
const ANC = [-3, -9, -2];
const add3 = (a, b) => a.map((v, i) => v + b[i]);

/* ---------- part data, in teardown order ---------- */
export const PARTS = [
  { id: 'pins', name: 'Caliper locating pins', qty: 2, cls: 'steel', step: 1, ex: [0, 0, -5], what: 'Hold the caliper in place on the anchor plate and keep it located while it floats.', check: 'Replace if rusted or bent. Fit new insulators with them.' },
  { id: 'caliper', name: 'Caliper housing', qty: 1, cls: 'iron', step: 2, ex: CAL, what: 'Cast-iron housing that straddles the rotor. The single piston pushes the inboard pad; the housing floats and pulls the outboard pad in.', check: 'Hang it from wire, never by the hose. Look for fluid at the boot: wet means rebuild.' },
  { id: 'opad', name: 'Outboard pad', qty: 1, cls: 'lining', step: 3, path: [[2, CAL]], ex: add3(CAL, [1.5, 6.4, 2.2]), what: 'Rides in the outboard leg of the caliper.', check: 'Replace pads in axle sets. Check lining thickness and bonding.' },
  { id: 'ipad', name: 'Inboard pad', qty: 1, cls: 'lining', step: 3, path: [[2, CAL]], ex: add3(CAL, [1.5, 6.4, -.6]), what: 'Sits against the piston.', check: 'Push the piston back in slowly before fitting new pads; watch the master cylinder so it does not overflow.' },
  { id: 'clips', name: 'Pad anti-rattle clips', qty: 2, cls: 'spring', step: 3, path: [[2, CAL]], ex: add3(CAL, [1.5, 7.6, .8]), what: 'Spring clips that stop the pads rattling in the caliper.', check: 'Part of the hardware kit. Replace with new pads.' },
  { id: 'insul', name: 'Locating pin insulators', qty: 2, cls: 'rubber', step: 4, path: [[2, CAL]], ex: add3(CAL, [0, 2, -3.6]), what: 'Rubber sleeves in the caliper ears that the locating pins pass through. They let the caliper float.', check: 'Replace when cracked, swollen or hard. A sticking caliper often starts here.' },
  { id: 'cap', name: 'Hub grease cap', qty: 1, cls: 'steel', step: 5, ex: [0, 0, 15], what: 'Pressed into the hub to keep grease in and dirt out.', check: 'Pry evenly around the lip so it does not dent.' },
  { id: 'cotter', name: 'Cotter pin', qty: 1, cls: 'steel', step: 6, ex: [0, 1.6, 13.4], what: 'Locks the spindle nut.', check: 'Always fit a new one.' },
  { id: 'nut', name: 'Spindle nut', qty: 1, cls: 'steel', step: 6, ex: [0, 0, 12.2], what: 'Sets wheel bearing adjustment.', check: 'Set it to the factory bearing adjustment, not by feel alone.' },
  { id: 'washer', name: 'Spindle washer', qty: 1, cls: 'steel', step: 6, ex: [0, 0, 11.2], what: 'Flat washer between the nut and the outer bearing.', check: 'Replace if the face is scored.' },
  { id: 'obrg', name: 'Outer wheel bearing (tapered roller)', qty: 1, cls: 'steel', step: 7, ex: [0, 0, 10], what: 'Cone and rollers carrying the outer end of the hub.', check: 'Clean and inspect. Pitting, flaking or blue heat marks mean replace it and its race as a set.' },
  { id: 'rotor', name: 'Rotor and hub', qty: 1, cls: 'iron', step: 8, ex: [0, 0, 6], what: 'Vented braking disc and wheel hub with the wheel studs.', check: 'Measure thickness: 0.875 in is the discard limit on 1968-73 Mustang rotors. Check runout and scoring.' },
  { id: 'iseal', name: 'Inner grease seal', qty: 1, cls: 'rubber', step: 9, path: [[8, [0, 0, 6]]], ex: [0, 0, 1.4], what: 'Keeps grease in the hub and off the rotor.', check: 'Always replace once removed.' },
  { id: 'ibrg', name: 'Inner wheel bearing (tapered roller)', qty: 1, cls: 'steel', step: 9, path: [[8, [0, 0, 6]]], ex: [0, 0, 2.7], what: 'Larger bearing at the inboard end of the hub.', check: 'Same checks as the outer bearing. Pack with fresh grease.' },
  { id: 'ocup', name: 'Outer bearing race (cup)', qty: 1, cls: 'steel', step: 10, path: [[8, [0, 0, 6]]], ex: [0, 0, 7.4], what: 'Pressed into the hub. The outer bearing runs on it.', check: 'Only drive out when replacing the bearing. Never mix an old race with a new bearing.' },
  { id: 'icup', name: 'Inner bearing race (cup)', qty: 1, cls: 'steel', step: 10, path: [[8, [0, 0, 6]]], ex: [0, 0, 4.1], what: 'Pressed into the inboard end of the hub.', check: 'Drive out from the other side with a brass drift, evenly around.' },
  { id: 'anchor', name: 'Anchor plate', qty: 1, cls: 'iron', step: 11, ex: ANC, what: 'Bracket that carries the caliper on the spindle. Layout drawn, not measured.', check: 'Only remove if damaged or to replace the spindle or shield.' },
  { id: 'abolts', name: 'Anchor plate bolts (drilled) and lock washers', qty: 2, cls: 'steel', step: 11, ex: add3(ANC, [0, 0, -2.2]), what: 'Grade-8 bolts, drilled for safety wire, with split lock washers.', check: 'Use the correct grade-8 bolts. Never substitute ordinary hardware.' },
  { id: 'shield', name: 'Splash shield', qty: 1, cls: 'steel', step: 12, ex: [0, 0, -5.5], what: 'Sheet-steel shield behind the rotor.', check: 'Only remove to replace it. Straighten so it cannot rub the rotor.' },
  { id: 'shbolt', name: 'Splash shield screws', qty: 3, cls: 'steel', step: 12, ex: [0, 0, -7.2], what: 'Hold the shield to the spindle.', check: 'Soak with penetrant; they rust in place.' },
  { id: 'boot', name: 'Piston boot', qty: 1, cls: 'rubber', step: 13, path: [[2, CAL]], ex: add3(CAL, [0, 0, 7.8]), what: 'Dust boot between the piston and the caliper bore.', check: 'Always replace.' },
  { id: 'piston', name: 'Caliper piston', qty: 1, cls: 'chrome', step: 13, path: [[2, CAL]], ex: add3(CAL, [0, 0, 5.6]), what: 'Steel piston. Fluid pressure pushes it out against the inboard pad.', check: 'Replace if pitted or scored. A piston that is locking up is a common fault on these cars.' },
  { id: 'pseal', name: 'Piston seal', qty: 1, cls: 'rubber', step: 13, path: [[2, CAL]], ex: add3(CAL, [0, 0, 3.6]), what: 'Seals the piston in the bore and pulls it back slightly when you let off the pedal.', check: 'Always replace. Pick it out with a wood or plastic tool.' },
  { id: 'bleed', name: 'Bleeder screw', qty: 1, cls: 'steel', step: 13, path: [[2, CAL]], ex: add3(CAL, [0, 2.2, 0]), what: 'Opened to bleed air out after any repair.', check: 'Soak with penetrant first; they snap easily.' },
];

export const STEPS = [
  { t: 'Assembled', d: 'Front disc brake as it sits on the spindle with the wheel removed. Raise the car, set it on jack stands, and pull the wheel first.' },
  { t: 'Remove the locating pins', d: 'If the caliper is coming off for rebuild, disconnect the brake hose with a flare-nut wrench first and cap it. Then remove the two locating pins.' },
  { t: 'Lift off the caliper', d: 'Lift the caliper off the rotor and anchor plate. For pads only, hang it from wire with the hose still connected.' },
  { t: 'Remove the pads and clips', d: 'Remove the outboard and inboard pads and the anti-rattle clips (and hold-down pins and clips where fitted).' },
  { t: 'Remove the insulators', d: 'Push the two rubber insulators out of the caliper ears.' },
  { t: 'Remove the grease cap', d: 'Pry the cap off evenly around its lip.' },
  { t: 'Remove cotter pin, nut and washer', d: 'Straighten and pull the cotter pin, then remove the spindle nut and washer.' },
  { t: 'Remove the outer bearing', d: 'Rock the rotor slightly and catch the outer bearing as it slides out.' },
  { t: 'Pull the rotor and hub', d: 'Slide the rotor and hub off the spindle.' },
  { t: 'Remove the seal and inner bearing', d: 'Pry the grease seal out of the back of the hub and lift out the inner bearing.' },
  { t: 'Drive out the races (only if replacing)', d: 'Drive each race out from the opposite side with a brass drift. New bearings always get new races.' },
  { t: 'Anchor plate (only if replacing)', d: 'Remove the safety wire if fitted, then the two bolts and lock washers, and lift off the anchor plate.' },
  { t: 'Splash shield (only if replacing)', d: 'Remove the screws and lift the shield off.' },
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
const RO = 11.29 / 2, RI = 3.65, RT = .94;      // rotor outer radius (11.29 in, sourced), inner radius and thickness (proportional)
const PC = 4.7, PR = 1.3;                        // pad/piston center radius and piston radius (proportional)
const EARS = [[4.1, 3.0], [4.1, -3.0]];          // locating pin centers
const BC = 2.25;                                 // stud circle radius (proportional)

export function buildDisc(mats) {
  const m = mats;
  const G = {};
  const add = (id, ...objs) => { const g = G[id] || (G[id] = new THREE.Group()); objs.forEach(o => g.add(o)); return g; };

  /* rotor and hub: bearing barrel, flange with studs, hat, two cheeks with radial vanes */
  add('rotor', LZ([[1.25, -1.3], [1.62, -1.3], [1.7, -1.0], [1.7, 1.95], [1.45, 2.4], [1.2, 2.9], [1.06, 3.05], [1.06, 3.45], [.92, 3.45], [.92, 2.5], [.78, 2.5], [.78, -.25], [1.1, -.25], [1.1, -1.0], [1.25, -1.0], [1.25, -1.3]], m.iron, 72));
  add('rotor', LZ([[1.6, 1.95], [RI, 1.95], [RI + .05, 2.3], [1.45, 2.3], [1.6, 1.95]], m.iron, 96));
  add('rotor', LZ([[RI - .25, 0], [RI, 0], [RI + .05, 2.0], [RI - .25, 2.0], [RI - .25, 0]], m.iron, 96));
  add('rotor', LZ([[RI, 0], [RO - .04, 0], [RO, .05], [RO, .28], [RI, .28], [RI, 0]], m.iron, 128));
  add('rotor', LZ([[RI, RT - .28], [RO, RT - .28], [RO, RT - .05], [RO - .04, RT], [RI, RT], [RI, RT - .28]], m.iron, 128));
  { const vg = new THREE.BoxGeometry(RO - RI - .1, .16, RT - .54); for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2, v = mesh(vg, m.iron); v.position.set(Math.cos(a) * (RO + RI) / 2, Math.sin(a) * (RO + RI) / 2, RT / 2); v.rotation.z = a; add('rotor', v); } }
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

  /* caliper: inboard cylinder housing with bore, flange, bridge over the rotor rim, outboard leg, two ears for the locating pins */
  { const g = new THREE.Group();
    const hs = LZ([[0, -1.8], [PR + .42, -1.8], [PR + .5, -1.6], [PR + .5, -.55], [PR + .15, -.55], [PR, -.62], [PR, -1.62], [0, -1.62], [0, -1.8]], m.iron, 56); hs.position.set(PC, 0, 0); g.add(hs);
    const fl = mesh(sector(RI + .25, RO + .75, -28, 28, .45, [[PC, 0, PR]]), m.iron); fl.position.z = -.78; g.add(fl);
    const br = mesh(sector(RO + .15, RO + .75, -25, 25, 2.62), m.iron); br.position.z = .47; g.add(br);
    const ol = mesh(sector(RI + .2, RO + .75, -28, 28, .45), m.iron); ol.position.z = 1.72; g.add(ol);
    for (let i = -1; i <= 1; i += 2) { const rib = mesh(new THREE.BoxGeometry(.5, .3, 2.4), m.iron); rib.position.set(RO + .85, i * .9, .45); g.add(rib); }
    for (const [ex, ey] of EARS) { const e = LZ([[.46, -1.05], [.62, -1.05], [.62, -.55], [.46, -.55], [.46, -1.05]], m.iron, 24); e.position.set(ex, ey, 0); g.add(e);
      const lk = mesh(new THREE.BoxGeometry(.8, Math.abs(ey) - 1.4, .5), m.iron); lk.position.set(ex + .2, Math.sign(ey) * (Math.abs(ey) + 1.0) / 2, -.8); g.add(lk); }
    const boss = cylY(.3, PR + .4, PR + .75, m.iron); boss.position.set(PC - .6, 0, -1.2); g.add(boss);
    const boss2 = cylY(.22, PR + .4, PR + .7, m.iron); boss2.position.set(PC + .6, 0, -1.2); g.add(boss2);
    add('caliper', g); }
  add('piston', LZ([[0, -1.55], [PR - .02, -1.55], [PR - .02, -.58], [PR - .25, -.58], [PR - .25, -1.4], [0, -1.4], [0, -1.55]], m.chrome, 56));
  add('pseal', ring(PR - .06, PR + .14, -1.2, -1.02, m.rubber, 48));
  add('boot', LZ([[PR - .02, -.7], [PR + .3, -.7], [PR + .42, -.62], [PR + .3, -.56], [PR + .38, -.5], [PR + .15, -.46], [PR - .02, -.5], [PR - .02, -.7]], m.rubber, 48));
  for (const id of ['piston', 'pseal', 'boot']) G[id].position.set(PC, 0, 0);
  { const b = grp(cylY(.12, 0, .55, m.steel, 12), (() => { const h = mesh(hexGeo(.34, .2), m.steel); h.position.y = .5; return h; })(), cylY(.07, .6, .78, m.steel, 10)); b.position.set(PC + .6, PR + .6, -1.2); add('bleed', b); }

  /* pads and anti-rattle clips */
  const pad = (id, zb, zl) => { const g = new THREE.Group(); const b = mesh(sector(RI + .3, RO - .02, -30, 30, .14), m.steel); b.position.z = zb; g.add(b);
    const l = mesh(sector(RI + .42, RO - .12, -26, 26, .34), m.lining); l.position.z = zl; g.add(l); add(id, g); };
  pad('ipad', -.48, -.21); pad('opad', 1.42, 1.15);
  for (const z of [-.48, 1.42]) { const a = 31 * D, r0 = RI + .6, r1 = RO - .3;
    add('clips', tubeMesh([V(Math.cos(a) * r0, Math.sin(a) * r0, z - .1), V(Math.cos(a) * ((r0 + r1) / 2) + .15, Math.sin(a) * ((r0 + r1) / 2) + .2, z), V(Math.cos(a) * r1, Math.sin(a) * r1, z - .1)], .045, m.spring, 6)); }

  /* locating pins and insulators at the ears; pins thread into the anchor plate */
  for (const [ex, ey] of EARS) {
    const p = grp(cylZ(.2, -2.25, -.4, m.steel, 16), (() => { const h = hexZ(.62, .26, m.steel); h.position.z = -2.38; return h; })()); p.position.set(ex, ey, 0); add('pins', p);
    const s = grp(LZ([[.21, -1.12], [.47, -1.12], [.47, -.98], [.44, -.98], [.44, -.62], [.47, -.62], [.47, -.48], [.21, -.48], [.21, -1.12]], m.rubber, 24)); s.position.set(ex, ey, 0); add('insul', s);
  }

  /* anchor plate: cast bracket inboard of the caliper, bolted to the spindle */
  { const g = new THREE.Group();
    const pl = mesh(sector(1.9, RO + .2, -38, 38, .45, [[2.75, 1.4, .24], [2.75, -1.4, .24]]), m.iron); pl.position.z = -2.35; g.add(pl);
    for (const [ex, ey] of EARS) { const b = cylZ(.5, -2.15, -1.2, m.iron, 24); b.position.set(ex, ey, 0); g.add(b); }
    add('anchor', g); }
  for (const y of [1.4, -1.4]) { const b = grp(cylZ(.2, -3.5, -2.1, m.steel, 14), (() => { const h = hexZ(.62, .3, m.steel); h.position.z = -1.98; return h; })(), ring(.22, .38, -2.15, -2.1, m.steel, 20)); b.position.set(2.75, y, 0); add('abolts', b); }

  /* splash shield: dished stamping behind the rotor, open where the caliper sits */
  add('shield', LZarc([[1.85, -1.42], [5.8, -1.3], [6.05, -.95], [5.97, -.92], [5.72, -1.22], [1.85, -1.34], [1.85, -1.42]], m.steel, 44, 316, 96));
  for (const a of [100, 190, 280]) { const b = grp(cylZ(.12, -2.0, -1.3, m.steel, 12), (() => { const h = hexZ(.4, .18, m.steel); h.position.z = -1.25; return h; })()); b.position.set(Math.cos(a * D) * 2.25, Math.sin(a * D) * 2.25, 0); add('shbolt', b); }

  /* context: spindle and knuckle (not removed, drawn ghosted) */
  const ctx = new THREE.Group();
  ctx.add(LZ([[0, -3.6], [1.5, -3.6], [1.5, -2.5], [1.1, -2.2], [.87, -1.7], [.87, -1.05], [.69, -.95], [.69, .05], [.5, .6], [.42, 2.2], [.42, 3.2], [.35, 3.3], [.35, 3.95], [0, 3.95]], m.ghost, 48));
  { const k = mesh(new THREE.BoxGeometry(4.2, 4.2, 1.0), m.ghost); k.position.set(.9, 0, -3.1); ctx.add(k);
    const up = mesh(new THREE.BoxGeometry(1.2, 4.2, .9), m.ghost); up.position.set(-.3, 3.8, -3.2); up.rotation.z = .12; ctx.add(up);
    const lo = mesh(new THREE.BoxGeometry(1.4, 3.6, .9), m.ghost); lo.position.set(-.2, -3.5, -3.2); ctx.add(lo);
    const arm = mesh(new THREE.BoxGeometry(5.0, .9, .8), m.ghost); arm.position.set(-3.8, -1.6, -3.3); arm.rotation.z = -.15; ctx.add(arm); }

  return { G, ctx };
}

export default {
  PLATE, PARTS, STEPS, SOURCES, build: buildDisc,
  view: { center: [3, 1, 4], dir: [1, .55, .72] },
  mainAxis: [[0, 0, 0], [0, 0, 20]],
  showAt0: ['rotor', 'caliper', 'cap', 'shield'],
  axes: [{ a: [0, 0, -9], b: [0, 0, 21] }, { a: [PC, 0, -3], b: [PC, 0, 10], from: 13, follow: 'caliper' }],
};
