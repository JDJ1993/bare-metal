/* Front disc brake, driver side: Chrysler B and E-body, Kelsey-Hayes single-piston pin-type floating caliper (1970-74). Exploded shop-manual plate.
   Geometry is built in inches (group scaled by IN). The spindle axis is +z (outboard), +y up, +x toward the rear of the car.
   Sourced: '66-'69 B and E-body cars used a four-piston caliper; '70-'72 a single-piston Kelsey-Hayes pin-type caliper (E-body to '74);
   two-piece rotor and hub on cars of this era; replacement rotor-hub 1.005 in nominal, 0.94 in discard, 5 on 4.5 in.
   Rotor diameter, caliper shape, adapter, bearings and the spindle are drawn in proportion and marked draft. */
import * as THREE from 'three';
import { V, lathe, tubeMesh, hexGeo, mesh, grp } from '../core.js';

export const SOURCES = [
  { id: 's1', t: 'For A-Bodies Only forum: "Disc-O-Tech" article (reposted)', u: 'https://www.forabodiesonly.com/mopar/threads/need-disc-o-tech-article.376456', what: 'B/E-body: Bendix four-piston on \'66-\'69 cars, single-piston Kelsey-Hayes pin-type on \'70-\'72. "All the disc-brake-equipped cars of this era used two-piece rotor/hub assemblies"; later cars use one-piece. 1973-75 A-body slider calipers use a smaller 2.60 in piston vs the common 2.75 in. (Magazine article quoted on a forum.)' },
  { id: 's2', t: 'Finditparts: Raybestos FRC4065 remanufactured caliper', u: 'https://www.finditparts.com/products/3839199/raybestos-frc4065', what: 'Front left caliper, cast iron, 3 in (76.2 mm) piston, 3/8-24 bleeder. Fits Challenger 1970-74, Charger 1970-72, Coronet 1969-72, Barracuda and Cuda 1970-74, Road Runner and Satellite 1970-72.' },
  { id: 's3', t: 'FR Sport: Cardone reman disc brake caliper 18-4065', u: 'https://frsport.com/products/cardone-reman-disc-brake-caliper-18-4065', what: 'Fitment table: Challenger 1971-74, Charger 1970-72 (incl. 1971 Charger Super Bee), Coronet 1970-72 (incl. 1970 Coronet Super Bee), Barracuda and Cuda 1970-74, Road Runner 1970-72.' },
  { id: 's4', t: 'Classic Industries: MN8044 1969-74 Mopar B/E-body front brake caliper seal kit', u: 'https://www.classicindustries.com/product/mn8044.html', what: 'Seals for one caliper. For pin-type calipers only: 1969-74 Charger and Coronet, 1969-71 Super Bee, 1970-74 Challenger and other B/E cars. Not for B-bodies with slider-type calipers.' },
  { id: 's5', t: 'Finditparts: Raybestos 7008R brake rotor and hub assembly', u: 'https://finditparts.com/products/1726875/raybestos-7008r', what: 'Replacement rotor and hub: 1.005 in nominal, 0.94 in discard thickness, 5 studs on 4.5 in, 4.839 in overall height. Fits 1970-72 Challenger, Charger, Coronet and Plymouth B/E cars.' },
  { id: 's6', t: 'For A-Bodies Only forum: E-body brake conversion confusion', u: 'https://www.forabodiesonly.com/mopar/threads/e-body-brake-conversion-confusion.569959/post-1974835756', what: 'Members state all B/E-body calipers have 2.75 in pistons regardless of type; pin-style brackets interchange \'70-72 and \'73 on. (Forum, not factory.)' },
  { id: 's7', t: 'OER: 154904 single piston brake caliper pair, 1973-81 (slider type)', u: 'https://www.oerparts.com/product/154904.html', what: 'Slider-type caliper, 2.75 in bore, for 1973 and later slider brackets (e.g. Charger 1973-78). Does not fit pin-type brackets.' },
  { id: 's8', t: 'OER: MN1521 disc brake backing plates, 1973-74 B/E-body', u: 'https://www.oerparts.com/product/mn1521.html', what: 'Reproduction 1973-74 B and E-body disc brake backing plates (dust or splash shields). Listed for 1970-72 Challenger, Charger and Coronet only as a conversion part.' },
];

export const PLATE = {
  title: 'Front disc brake, driver side',
  vehicle: '1970-74 Dodge B and E-body cars with factory front discs',
  sub: 'Kelsey-Hayes single-piston pin-type caliper (1970-72 B-body, 1970-74 E-body) · two-piece rotor and hub',
  plate: 'Plate 5-8', section: 'Brakes', drawnTo: '1.005 in rotor, 2.75 in piston',
  status: 'draft',
  drawingNote: 'Drawing: rotor thickness follows the sourced 1.005 in replacement rotor and the stud circle the sourced 5 on 4.5 in; the piston is drawn at 2.75 in (sources disagree, see the facts). Rotor diameter, caliper shape, the adapter, guide pin hardware, bearings, knuckle and splash shield are in proportion, not measured. Status: draft until checked against a factory manual.',
  partNote: 'Names follow the parts sold for 1970-74 B and E-body pin-type brakes. Part numbers not listed until sourced from a factory parts catalog.',
  facts: [
    ['Caliper type', 'Single piston, Kelsey-Hayes pin type (the caliper floats on two guide pins)', 'sourced', ['s1', 's4']],
    ['Years', 'B-body 1970-72, E-body 1970-74', 'sourced', ['s1', 's2', 's3', 's4']],
    ['Piston size', 'Drawn at 2.75 in. Forum members and the 1973-up slider listing say 2.75 in; the Raybestos FRC4065 listing says 3 in.', 'draft', ['s6', 's7', 's2']],
    ['Rotor and hub', 'Two-piece on cars of this era; many replacements are one piece', 'sourced', ['s1', 's5']],
    ['Rotor thickness', '1.005 in nominal, 0.94 in discard (replacement rotor-hub)', 'sourced', ['s5']],
    ['Wheel studs', '5 on 4.5 in', 'sourced', ['s5']],
    ['Rotor diameter', 'Not sourced for these cars. Drawn about 11 in.', 'missing', []],
    ['Guide pin bushings and positioners', 'Drawn as the common pin-type hardware layout; not confirmed from a factory source', 'draft', []],
    ['Other designs', 'Four-piston caliper on 1966-69 B-bodies (an article says Bendix). From 1973 B-bodies moved to a slider caliper (2.75 in bore) that does not interchange with pin-type brackets.', 'sourced', ['s1', 's7']],
    ['Splash shield', 'Factory part on 1973-74 B/E cars; not confirmed for 1970-72. Drawn in proportion.', 'draft', ['s8']],
    ['Torques, bearing adjustment, runout', 'Not sourced yet. Use the factory service manual.', 'missing', []],
  ],
  job: { where: 'Driveway job (caliper rebuild on the bench)', level: 'Moderate', time: 'Not estimated yet',
    tools: ['Floor jack and two jack stands', 'Lug wrench', 'Socket set (guide pins, adapter bolts)', 'Flare-nut (line) wrench', 'C-clamp or caliper piston tool', 'Pliers (cotter pin)', 'Seal puller or pry bar, seal driver', 'Wheel bearing grease', 'Brake fluid (sealed bottle), bleeder hose and jar', 'Brake cleaner, rags, rubber gloves'],
    safety: ['Support the car on jack stands, never on the jack alone.', 'Brake dust: wet-clean it, never blow it out with compressed air.', 'Never use compressed air to pop a piston out with fingers in the way. Pad the caliper with a block of wood and use low pressure.', 'Brake fluid lifts paint. Rinse spills with water right away.', 'Keep grease and fluid off the pads and rotor faces.', 'Pin-type and slider calipers do not interchange. Check which bracket your car has before buying parts.', 'Bleed the brakes and test the pedal before driving.'] },
};

/* caliper moves out toward the rear when lifted off; rebuild parts slide out of the bore toward +z */
const CAL = [8, 1.5, -5];
const ANC = [-3, -9, -2];
const add3 = (a, b) => a.map((v, i) => v + b[i]);

/* ---------- part data, in teardown order ---------- */
export const PARTS = [
  { id: 'pins', name: 'Caliper guide pins', qty: 2, cls: 'steel', step: 1, ex: [0, 0, -5], what: 'Bolts that hold the caliper to the adapter. The caliper floats on them.', check: 'Replace if rusted, pitted or bent. Clean and lightly lubricate with brake grease.' },
  { id: 'caliper', name: 'Caliper housing', qty: 1, cls: 'iron', step: 2, ex: CAL, what: 'Cast-iron housing that straddles the rotor. The single piston pushes the inboard pad; the housing floats and pulls the outboard pad in.', check: 'Hang it from wire, never by the hose. Look for fluid at the boot: wet means rebuild.' },
  { id: 'opad', name: 'Outboard pad', qty: 1, cls: 'lining', step: 3, path: [[2, CAL]], ex: add3(CAL, [1.5, 6.4, 2.2]), what: 'Rides in the outboard leg of the caliper.', check: 'Replace pads in axle sets. Check lining thickness and bonding.' },
  { id: 'ipad', name: 'Inboard pad', qty: 1, cls: 'lining', step: 3, path: [[2, CAL]], ex: add3(CAL, [1.5, 6.4, -.6]), what: 'Sits against the piston.', check: 'Push the piston back in slowly before fitting new pads; watch the master cylinder so it does not overflow.' },
  { id: 'bush', name: 'Guide pin bushings and positioners', qty: 2, cls: 'rubber', step: 4, path: [[2, CAL]], ex: add3(CAL, [0, 2, -3.8]), what: 'Rubber bushings in the caliper ears, with the positioners that keep the caliper centered on the guide pins.', check: 'Replace when cracked, swollen or hard. A caliper that drags often starts here.' },
  { id: 'cap', name: 'Hub grease cap', qty: 1, cls: 'steel', step: 5, ex: [0, 0, 15], what: 'Pressed into the hub to keep grease in and dirt out.', check: 'Pry evenly around the lip so it does not dent.' },
  { id: 'cotter', name: 'Cotter pin', qty: 1, cls: 'steel', step: 6, ex: [0, 1.6, 13.4], what: 'Locks the spindle nut.', check: 'Always fit a new one.' },
  { id: 'nut', name: 'Spindle nut', qty: 1, cls: 'steel', step: 6, ex: [0, 0, 12.2], what: 'Sets wheel bearing adjustment.', check: 'Set it to the factory bearing adjustment, not by feel alone.' },
  { id: 'washer', name: 'Spindle washer', qty: 1, cls: 'steel', step: 6, ex: [0, 0, 11.2], what: 'Washer between the nut and the outer bearing.', check: 'Replace if the face is scored.' },
  { id: 'obrg', name: 'Outer wheel bearing (tapered roller)', qty: 1, cls: 'steel', step: 7, ex: [0, 0, 10], what: 'Cone and rollers carrying the outer end of the hub.', check: 'Clean and inspect. Pitting, flaking or blue heat marks mean replace it and its race as a set.' },
  { id: 'hub', name: 'Front hub with wheel studs', qty: 1, cls: 'iron', step: 8, ex: [0, 0, 6], what: 'Carries both bearings and the five wheel studs (5 on 4.5 in).', check: 'Check studs for damaged threads. Separate the rotor from the hub only if one is being replaced.' },
  { id: 'rotor', name: 'Rotor (separate from hub)', qty: 1, cls: 'iron', step: 8, ex: [0, 0, 6], what: 'Vented braking disc. On these cars it is a separate piece fixed to the hub.', check: 'Measure thickness: replacement rotors list 0.94 in as the discard limit. Check runout and scoring.' },
  { id: 'iseal', name: 'Inner grease seal', qty: 1, cls: 'rubber', step: 9, path: [[8, [0, 0, 6]]], ex: [0, 0, 1.4], what: 'Keeps grease in the hub and off the rotor.', check: 'Always replace once removed.' },
  { id: 'ibrg', name: 'Inner wheel bearing (tapered roller)', qty: 1, cls: 'steel', step: 9, path: [[8, [0, 0, 6]]], ex: [0, 0, 2.7], what: 'Larger bearing at the inboard end of the hub.', check: 'Same checks as the outer bearing. Pack with fresh grease.' },
  { id: 'ocup', name: 'Outer bearing race (cup)', qty: 1, cls: 'steel', step: 10, path: [[8, [0, 0, 6]]], ex: [0, 0, 7.4], what: 'Pressed into the hub. The outer bearing runs on it.', check: 'Only drive out when replacing the bearing. Never mix an old race with a new bearing.' },
  { id: 'icup', name: 'Inner bearing race (cup)', qty: 1, cls: 'steel', step: 10, path: [[8, [0, 0, 6]]], ex: [0, 0, 4.1], what: 'Pressed into the inboard end of the hub.', check: 'Drive out from the other side with a brass drift, evenly around.' },
  { id: 'anchor', name: 'Caliper adapter', qty: 1, cls: 'iron', step: 11, ex: ANC, what: 'Bracket bolted to the spindle that the caliper hangs on. Pin-type adapters do not take slider calipers.', check: 'Only remove if damaged or to replace the spindle or shield.' },
  { id: 'abolts', name: 'Adapter bolts', qty: 2, cls: 'steel', step: 11, ex: add3(ANC, [0, 0, -2.2]), what: 'Hold the adapter to the spindle.', check: 'Replace if stretched or rusted.' },
  { id: 'shield', name: 'Splash shield', qty: 1, cls: 'steel', step: 12, ex: [0, 0, -5.5], what: 'Sheet-steel shield behind the rotor.', check: 'Only remove to replace it. Straighten so it cannot rub the rotor.' },
  { id: 'shbolt', name: 'Splash shield screws', qty: 3, cls: 'steel', step: 12, ex: [0, 0, -7.2], what: 'Hold the shield to the spindle.', check: 'Soak with penetrant; they rust in place.' },
  { id: 'boot', name: 'Piston boot', qty: 1, cls: 'rubber', step: 13, path: [[2, CAL]], ex: add3(CAL, [0, 0, 7.8]), what: 'Dust boot between the piston and the caliper bore.', check: 'Always replace. The seal kit covers one caliper.' },
  { id: 'piston', name: 'Caliper piston', qty: 1, cls: 'chrome', step: 13, path: [[2, CAL]], ex: add3(CAL, [0, 0, 5.6]), what: 'Fluid pressure pushes it out against the inboard pad.', check: 'Replace if pitted or scored. Measure it before ordering: piston size is listed differently by different suppliers.' },
  { id: 'pseal', name: 'Piston seal', qty: 1, cls: 'rubber', step: 13, path: [[2, CAL]], ex: add3(CAL, [0, 0, 3.6]), what: 'Seals the piston in the bore and pulls it back slightly when you let off the pedal.', check: 'Always replace. Pick it out with a wood or plastic tool.' },
  { id: 'bleed', name: 'Bleeder screw', qty: 1, cls: 'steel', step: 13, path: [[2, CAL]], ex: add3(CAL, [0, 2.2, 0]), what: 'Opened to bleed air out after any repair. 3/8-24 thread on the remanufactured caliper.', check: 'Soak with penetrant first; they snap easily.' },
];

export const STEPS = [
  { t: 'Assembled', d: 'Front disc brake as it sits on the spindle with the wheel removed. Raise the car, set it on jack stands, and pull the wheel first.' },
  { t: 'Remove the guide pins', d: 'If the caliper is coming off for rebuild, disconnect the brake hose with a flare-nut wrench first and cap it. Then remove the two guide pins.' },
  { t: 'Lift off the caliper', d: 'Lift the caliper off the rotor and adapter. For pads only, hang it from wire with the hose still connected.' },
  { t: 'Remove the pads', d: 'Slide out the outboard and inboard pads.' },
  { t: 'Remove bushings and positioners', d: 'Remove the guide pin bushings and positioners from the caliper ears.' },
  { t: 'Remove the grease cap', d: 'Pry the cap off evenly around its lip.' },
  { t: 'Remove cotter pin, nut and washer', d: 'Straighten and pull the cotter pin, then remove the spindle nut and washer.' },
  { t: 'Remove the outer bearing', d: 'Rock the rotor slightly and catch the outer bearing as it slides out.' },
  { t: 'Pull the hub and rotor', d: 'Slide the hub and rotor off the spindle together. Separate them only if one is being replaced.' },
  { t: 'Remove the seal and inner bearing', d: 'Pry the grease seal out of the back of the hub and lift out the inner bearing.' },
  { t: 'Drive out the races (only if replacing)', d: 'Drive each race out from the opposite side with a brass drift. New bearings always get new races.' },
  { t: 'Adapter (only if replacing)', d: 'Remove the two bolts and lift the adapter off the spindle.' },
  { t: 'Splash shield (only if replacing)', d: 'Remove the screws and lift the shield off.' },
  { t: 'Rebuild the caliper', d: 'On the bench: remove the bleeder, pull the boot, remove the piston (pad the caliper with wood and use low air pressure at the inlet), then pick out the seal. Inspect the bore. Fit a seal kit or replace the caliper.' },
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
const RO = 5.5, RI = 3.55, RT = 1.005;          // rotor outer radius (proportional, about 11 in), inner radius (proportional), thickness (1.005 in, sourced)
const PC = 4.6, PR = 1.375;                      // pad/piston center radius (proportional), piston radius (2.75 in, see facts)
const EARS = [[4.05, 2.95], [4.05, -2.95]];      // guide pin centers
const BC = 2.25;                                 // stud circle radius (5 on 4.5 in, sourced)

export function buildDisc(mats) {
  const m = mats;
  const G = {};
  const add = (id, ...objs) => { const g = G[id] || (G[id] = new THREE.Group()); objs.forEach(o => g.add(o)); return g; };

  /* two-piece: hub (bearing barrel, flange, studs) and rotor (hat flange inboard of the hub flange, hat, vented cheeks) */
  add('hub', LZ([[1.25, -1.3], [1.62, -1.3], [1.7, -1.0], [1.7, 1.95], [1.45, 2.4], [1.2, 2.9], [1.06, 3.05], [1.06, 3.45], [.92, 3.45], [.92, 2.5], [.78, 2.5], [.78, -.25], [1.1, -.25], [1.1, -1.0], [1.25, -1.0], [1.25, -1.3]], m.iron, 72));
  add('hub', LZ([[1.6, 2.0], [3.25, 2.0], [3.3, 2.38], [1.45, 2.38], [1.6, 2.0]], m.iron, 96));
  add('rotor', LZ([[1.95, 1.74], [RI, 1.74], [RI, 1.99], [1.95, 1.99], [1.95, 1.74]], m.iron, 96));
  add('rotor', LZ([[RI - .25, 0], [RI, 0], [RI + .03, 1.99], [RI - .25, 1.99], [RI - .25, 0]], m.iron, 96));
  add('rotor', LZ([[RI, 0], [RO - .04, 0], [RO, .05], [RO, .28], [RI, .28], [RI, 0]], m.iron, 128));
  add('rotor', LZ([[RI, RT - .28], [RO, RT - .28], [RO, RT - .05], [RO - .04, RT], [RI, RT], [RI, RT - .28]], m.iron, 128));
  { const vg = new THREE.BoxGeometry(RO - RI - .1, .16, RT - .54); for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2, v = mesh(vg, m.iron); v.position.set(Math.cos(a) * (RO + RI) / 2, Math.sin(a) * (RO + RI) / 2, RT / 2); v.rotation.z = a; add('rotor', v); } }
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + Math.PI / 2; const s = grp(cylZ(.22, 1.5, 3.55, m.steel, 16), cylZ(.32, 1.52, 1.72, m.steel, 16)); s.position.set(Math.cos(a) * BC, Math.sin(a) * BC, 0); add('hub', s); }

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
    const br = mesh(sector(RO + .15, RO + .75, -25, 25, 2.72), m.iron); br.position.z = .52; g.add(br);
    const ol = mesh(sector(RI + .2, RO + .75, -28, 28, .45), m.iron); ol.position.z = RT + .8; g.add(ol);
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

  /* pads */
  const pad = (id, zb, zl) => { const g = new THREE.Group(); const b = mesh(sector(RI + .3, RO - .02, -30, 30, .14), m.steel); b.position.z = zb; g.add(b);
    const l = mesh(sector(RI + .42, RO - .12, -26, 26, .34), m.lining); l.position.z = zl; g.add(l); add(id, g); };
  pad('ipad', -.48, -.21); pad('opad', RT + .48, RT + .21);

  /* guide pins with bushings and positioners at the ears; pins thread into the adapter */
  for (const [ex, ey] of EARS) {
    const p = grp(cylZ(.2, -2.2, -.35, m.steel, 16), (() => { const h = hexZ(.62, .26, m.steel); h.position.z = -.24; return h; })()); p.position.set(ex, ey, 0); add('pins', p);
    const s = grp(LZ([[.21, -1.12], [.47, -1.12], [.47, -.98], [.44, -.98], [.44, -.62], [.47, -.62], [.47, -.48], [.21, -.48], [.21, -1.12]], m.rubber, 24)); s.position.set(ex, ey, 0); add('bush', s); const ps = mesh(new THREE.BoxGeometry(.9, .7, .06), m.steel); ps.position.set(ex, ey, -.45); add('bush', ps);
  }

  /* adapter: cast bracket inboard of the caliper, bolted to the spindle */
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
  showAt0: ['hub', 'rotor', 'caliper', 'cap', 'shield'],
  axes: [{ a: [0, 0, -9], b: [0, 0, 21] }, { a: [PC, 0, -3], b: [PC, 0, 10], from: 13, follow: 'caliper' }],
};
