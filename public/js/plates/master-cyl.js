/* Brake master cylinder: 1951 Chevrolet 3100 (1/2-ton). Exploded shop-manual plate.
   Geometry is built in inches. The bore axis is +z (toward the open, pushrod end), +y up.
   Sourced: single-reservoir, single-piston unit; mounted under the cab floor and filled through an access hole in the floor;
   1-1/8 in bore on 1951-52 1/2-tons (repair kits). The internal parts and teardown order follow the standard single-piston
   ("combination type") master cylinder in the Army's 1944 hydraulic brake manual, not a factory print of the '51 unit.
   Every dimension except the bore is drawn in proportion and is marked draft. */
import * as THREE from 'three';
import { V, lathe, coil, tubeMesh, hexGeo, mesh, grp, rrect } from '../core.js';

export const SOURCES = [
  { id: 's1', t: 'Brothers Trucks dual master cylinder conversion kit, 1947-54 (CJ Pony Parts)', u: 'https://www.cjponyparts.com/brothers-trucks-master-cylinder-chevy-gmc-truck/p/DMCK054DISCDRUM/', what: 'The kit replaces "the original single reservoir cylinder" on 1947-54 Chevy and GMC trucks' },
  { id: 's2', t: 'Master cylinder floor plug, Chevy truck 1947-59 (CJ Pony Parts)', u: 'https://www.cjponyparts.com/master-cylinder-floor-plug-chevy-truck/p/477011136/', what: 'Covers "the original master cylinder access opening in the cab floor"' },
  { id: 's3', t: 'Filling Station: 1951-1966 truck master cylinder kit, 1-1/8 in bore', u: 'https://store.fillingstation.com/detail/FS-223/Chevrolet_19511966_TRUCK_MASTER_CYLINDER_KIT_118_BORE.html', what: 'Fits 1-1/8 in bore master cylinders, listed for 1951-1952 1/2-ton. Replaces GM 5454427, 5450962 and 5465201' },
  { id: 's4', t: 'Classic Parts: (1951-59) Master Cylinder Kit, 1/2, 3/4 and 1 ton', u: 'https://classicparts.com/1951-59-master-cylinder-kit-1-2-3-4-1-ton', what: '1-1/8 in cylinder bore; GM 5454427' },
  { id: 's5', t: 'Old Chevy Trucks: master cylinder repair kit', u: 'https://oldchevytrucks.com/me315.html', what: '1-1/8 in bore, "correct for 1951-1959 1/2-ton"; for original cylinders with no wear on the cylinder walls' },
  { id: 's6', t: 'TM 9-1827C Hydraulic Brakes (Wagner Lockheed), US Army, 1944', u: 'http://studebaker-info.org/Tech/Brakes/TM_9-1827C.pdf', what: 'Generic single-piston master cylinder: part names, how the ports and check valve work, teardown order (para. 7-10), and hone limits' },
  { id: 's7', t: '1948-51 Chevrolet Truck Shop Manual, Section 5 Brakes, pp. 5-23 and 5-24 (main cylinder)', u: 'https://chevy.oldcarmanualproject.com/1948_51truckshop/51ctsm0523.htm', what: 'Factory parts layout (Fig. 46), removal, disassembly, inspection, piston fit and compensating port clearance' },
  { id: 's8', t: '1948-51 Chevrolet Truck Shop Manual, Section 5 Brakes, pp. 5-8 and 5-9 (toe board clearance)', u: 'https://chevy.oldcarmanualproject.com/1948_51truckshop/51ctsm0508.htm', what: 'Factory brake pedal to toe pan clearance, set at the push rod clevis' },
  { id: 's9', t: '1929-54 Chevrolet Master Parts & Accessories Catalog, p. 293 (Group 4.650 brake main cylinder)', u: 'https://chevy.oldcarmanualproject.com/parts/1929_54/293.htm', what: '1951 1/2-ton: 5453837, 1-1/8 in cylinder, stamped 341 H. 1947-50 1/2-ton: 5450927, 1 in' },
  { id: 's10', t: '1948-51 Chevrolet Truck Shop Manual, Section 5 Brakes, p. 5-9 (brake tubing)', u: 'https://chevy.oldcarmanualproject.com/1948_51truckshop/51ctsm0509.htm', what: 'Factory: 3/16 in double-lap flared steel tubing on all lines of 1951 1/2-tons' },
];

export const PLATE = {
  title: 'Brake master cylinder',
  vehicle: '1951 Chevrolet 3100 pickup (1/2-ton)',
  sub: '1951 Chevrolet 3100 ½-ton · single-reservoir, single-piston · 1-1/8 in bore',
  plate: 'Plate 5-3', section: 'Brakes', drawnTo: '1-1/8 in bore',
  status: 'draft',
  drawingNote: "Drawing: the bore is drawn to the factory 1-1/8 in figure; every other dimension is in proportion, not measured. The internal parts follow the factory parts layout (Fig. 46, p. 5-23); the stop is drawn as a washer and wire ring where the factory unit uses a pedal stop and lock ring. Casting shape, mounting ears and the outlet end are generic. Status: draft until checked against the factory manual and a real cylinder.",
  partNote: 'Names follow the factory parts layout (Fig. 46, p. 5-23) where they differ from the generic Army manual. GM part number for the assembly is in the specs, from the 1929-54 Master Parts Catalog.',
  facts: [
    ['Type', 'Single reservoir, single piston (one circuit feeds all four wheels)', 'sourced', ['s1']],
    ['Location', 'Under the cab floor, filled through an access hole in the floor', 'sourced', ['s2']],
    ['Bore', '1-1/8 in on the 1951 1/2-ton (GM 5453837, stamped 341 H). 1947-50 1/2-tons used a 1 in cylinder, and the factory spec table on p. 5-36 still lists 1 in, so measure yours before ordering.', 'sourced', ['s9', 's3', 's4']],
    ['GM part number', 'Main cylinder assembly 5453837 (1951 1/2-ton only; 1952 1/2-ton is listed with the 1953-54 Dubl-Duti unit)', 'sourced', ['s9']],
    ['Repair kit', 'Vendors cross the 1-1/8 in kit to GM 5454427', 'sourced', ['s3', 's4']],
    ['Internal layout', 'Factory Fig. 46: boot, lock ring, push rod assembly (with pedal stop), filler plug and gasket, body, secondary cup, piston, primary cup (with a brass support ring), spring, valve assembly, end plug gasket, valve seat, end plug', 'sourced', ['s7']],
    ['Piston fit', '.001 to .005 in clearance between piston and bore. More than that means replace the cylinder (the factory gives no hone oversize).', 'sourced', ['s7']],
    ['Compensating port', 'With the piston against the pedal stop, the primary cup edge must clear the center of the compensating port by at least .035 in. Less, replace the primary cup.', 'sourced', ['s7']],
    ['Pedal clearance', '13/16 in between the top of the pedal arm and the toe pan, set at the push rod clevis (all models except Forward Control)', 'sourced', ['s8']],
    ['Brake lines', '3/16 in steel tubing, double-lap flared, on all lines', 'sourced', ['s10']],
    ['Cleaning', 'Factory says wash parts in clean alcohol and keep gasoline, kerosene and oil off the rubber parts', 'sourced', ['s7']],
  ],
  job: { where: 'Driveway job (removal) plus bench work', level: 'Moderate', time: 'Not estimated yet',
    tools: ['Flare-nut (line) wrenches', 'Socket set', 'Pliers (stop wire)', 'Bench vise with soft jaws', 'Brake cylinder hone and drill', 'Bench bleeding kit', 'Fresh brake fluid (sealed bottle)', 'Brake parts cleaner or clean brake fluid, lint-free rags', 'Rubber gloves, safety glasses'],
    safety: ['Brake fluid lifts paint: cover the floor and paint, and rinse spills with water right away.', 'Never mix silicone (DOT 5) fluid with glycol (DOT 3/4) fluid. Use one type and flush fully if switching.', 'Clean internals only with brake fluid or brake parts cleaner. Petroleum solvents, gasoline or oil swell the rubber cups.', 'Bench-bleed the cylinder before fitting it, then bleed all four wheels.', 'A single-circuit system loses all brakes if any line leaks. Test the pedal before driving.'] },
};

/* ---------- part data, in teardown order ---------- */
export const PARTS = [
  { id: 'bolts', name: 'Mounting bolts', qty: 2, cls: 'steel', step: 1, ex: [-3.2, 0, 0], what: 'Hold the cylinder to its bracket under the floor.', check: 'Replace rusted or stretched bolts. Loosen the brake line first, with the cylinder still held.' },
  { id: 'plug', name: 'Filler plug (vented)', qty: 1, cls: 'steel', step: 2, ex: [0, 3.4, 0], what: 'Closes the reservoir. Reached through the access hole in the cab floor.', check: 'The vent must be clear or the brakes can drag.' },
  { id: 'pgask', name: 'Filler plug gasket', qty: 1, cls: 'rubber', step: 2, ex: [0, 2.1, 0], what: 'Seals the filler plug to the reservoir.', check: 'Replace with the rebuild kit.' },
  { id: 'rod', name: 'Push rod', qty: 1, cls: 'steel', step: 3, ex: [0, 0, 16.6], what: 'Links the brake pedal to the piston. Its length sets pedal free play.', check: 'Check the ball end for wear and the threads for damage. Note its length before changing it.' },
  { id: 'boot', name: 'Boot', qty: 1, cls: 'rubber', step: 3, ex: [0, 0, 11.6], what: 'Keeps road dirt and water out of the open end of the bore.', check: 'A torn boot lets grit score the bore. Replace it.' },
  { id: 'wire', name: 'Lock ring (snap ring)', qty: 1, cls: 'spring', step: 4, ex: [0, 0, 10.6], what: 'Snap ring in a groove at the end of the bore. Holds the pedal stop and push rod assembly in.', check: 'Pry it out with a screwdriver (factory step 5, p. 5-23).' },
  { id: 'washer', name: 'Pedal stop', qty: 1, cls: 'steel', step: 4, ex: [0, 0, 10.1], what: 'The piston rests against it when the pedal is up.', check: 'If the piston cannot return to it, the compensating port stays covered and the brakes drag.' },
  { id: 'piston', name: 'Piston', qty: 1, cls: 'steel', step: 5, ex: [0, 0, 8.2], what: 'Pushed by the push rod. Small holes in its head let fluid refill in front of the primary cup on the return stroke.', check: 'Clearance to the bore must be .001 to .005 in (factory). Bleeder holes in the head must be clean.' },
  { id: 'cup2', name: 'Secondary cup', qty: 1, cls: 'rubber', step: 5, ex: [0, 0, 9.6], what: 'Rubber cup on the rear of the piston. Stops fluid leaking out the open end.', check: 'Always replace. Fluid inside the boot means this cup has failed.' },
  { id: 'cup1', name: 'Primary cup', qty: 1, cls: 'rubber', step: 6, ex: [0, 0, 7.6], what: 'Seals in front of the piston and pushes the fluid. It passes the compensating port as the pedal goes down.', check: 'Always replace. Lip faces the front of the bore. The factory cup has a brass support ring in its base. With the piston at the stop, its edge must clear the compensating port by at least .035 in.' },
  { id: 'spring', name: 'Return spring and retainer', qty: 1, cls: 'spring', step: 6, ex: [0, 0, 7.2], what: 'Returns the piston and holds the check valve on its seat.', check: 'Replace if rusty or weak.' },
  { id: 'valve', name: 'Residual check valve', qty: 1, cls: 'steel', step: 6, ex: [0, 0, 6.8], what: 'Lets fluid out to the brakes easily, then holds a little pressure in the lines to keep air out.', check: 'Replace with the kit.' },
  { id: 'eplug', name: 'Outlet end plug (removable-head type)', qty: 1, cls: 'steel', step: 7, ex: [0, 0, -4.3], what: 'Closes the front of the bore and carries the brake line outlet, on cylinders built with a removable head.', check: 'The factory 1951 unit has this end plug (Fig. 46). Use a new gasket.' },
  { id: 'egask', name: 'End plug gasket', qty: 1, cls: 'rubber', step: 7, ex: [0, 0, -2.8], what: 'Seals the end plug to the body.', check: 'Replace whenever the plug comes out.' },
  { id: 'seat', name: 'Check valve seat', qty: 1, cls: 'rubber', step: 7, ex: [0, 0, -2.4], what: 'Rubber seat the check valve closes against.', check: 'Replace with the kit.' },
  { id: 'body', name: 'Body with integral reservoir', qty: 1, cls: 'iron', step: 8, ex: [0, 0, 0], what: 'Cast iron cylinder and fluid reservoir in one piece. Two small holes connect the reservoir to the bore: the compensating port just ahead of the primary cup and the intake port behind it.', check: 'Blow the ports clear with air, never a wire that leaves burrs. A pitted or scored bore must hone clean within limits or the cylinder is replaced.' },
];
PARTS.forEach((p, i) => p.no = i + 1);

export const STEPS = [
  { t: 'Assembled', d: 'Master cylinder off the truck, on the bench. It mounts under the cab floor; the filler plug is reached through the hole in the floor.' },
  { t: 'Remove from the truck', d: 'From under the truck, loosen the brake line at the outlet with a flare-nut wrench and cap it. Unhook the push rod from the pedal, then remove the mounting bolts.' },
  { t: 'Drain the reservoir', d: 'Remove the filler plug and its gasket and pour out the old fluid. Clamp the body in a soft-jawed vise.' },
  { t: 'Remove the boot and push rod', d: 'Release the boot from the end of the body and pull it off with the push rod.' },
  { t: 'Remove the lock ring and pedal stop', d: 'Push the piston in slightly, pry the lock ring out of its groove with a screwdriver and lift out the pedal stop.' },
  { t: 'Remove the piston', d: 'Slide the piston out of the bore and peel the secondary cup off it. Light air pressure at the outlet will push a stuck piston out; cover the end with a rag.' },
  { t: 'Remove the primary cup, spring and valve', d: 'Tip the body: the primary cup, return spring and check valve come out of the open end, in that order.' },
  { t: 'Remove the end plug and valve seat', d: 'Removable-head type only. Unscrew the outlet end plug, then take out the gasket and the rubber valve seat.' },
  { t: 'Clean, inspect and hone the bore', d: 'Wash every metal part in clean brake fluid or brake parts cleaner. Hone only enough to clean the bore, then check piston clearance: .001 to .005 in (factory). Past that, replace the cylinder. Rebuild with all new rubber parts, dipped in brake fluid, in reverse order.' },
];

/* ---------- geometry (inches). bore 1-1/8 in: r .5625 ---------- */
const BR = .5625;
const LZ = (pts, m, seg = 64) => { const o = mesh(lathe(pts, seg), m); o.rotation.x = Math.PI / 2; return o; };
const cylZ = (r, z0, z1, m, seg = 32) => { const o = mesh(new THREE.CylinderGeometry(r, r, z1 - z0, seg), m); o.rotation.x = Math.PI / 2; o.position.z = (z0 + z1) / 2; return o; };
const cylX = (r, x0, x1, m, seg = 24) => { const o = mesh(new THREE.CylinderGeometry(r, r, x1 - x0, seg), m); o.rotation.z = Math.PI / 2; o.position.x = (x0 + x1) / 2; return o; };
const ring = (ri, ro, z0, z1, m, seg = 48) => LZ([[ri, z0], [ro, z0], [ro, z1], [ri, z1], [ri, z0]], m, seg);

function buildMC(m) {
  const G = {};
  const add = (id, ...objs) => { const g = G[id] || (G[id] = new THREE.Group()); objs.forEach(o => g.add(o)); return g; };

  /* body: barrel with an open rear bore, a threaded boss at the front, reservoir cast on top, two mounting ears */
  add('body', LZ([[BR, 3.0], [1.0, 3.0], [1.06, 2.88], [1.06, 2.6], [.96, 2.5], [.96, -3.0], [.86, -3.3], [.86, -3.72], [.5, -3.72], [.5, -3.25], [.3, -3.1], [.3, -3.0], [BR, -3.0], [BR, 3.0]], m.iron, 72));
  { const s = new THREE.Shape(); rrect(2.5, 2.5, .38, 6).forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y));
    const g = new THREE.ExtrudeGeometry(s, { depth: 5.0, bevelEnabled: true, bevelThickness: .12, bevelSize: .1, bevelSegments: 3, curveSegments: 6 });
    const res = mesh(g, m.iron); res.position.set(0, 1.85, -2.85); add('body', res);
    const neck = mesh(new THREE.BoxGeometry(1.5, .9, 5.0), m.iron); neck.position.set(0, .7, -.35); add('body', neck);
    const lip = cylZ(.74, 0, .22, m.iron); lip.rotation.x = 0; lip.position.set(0, 3.2, -.4); add('body', lip);
    // two casting ribs along the reservoir sides
    for (const sx of [-1, 1]) { const rb = mesh(new THREE.BoxGeometry(.1, 1.3, 3.8), m.iron); rb.position.set(sx * 1.38, 1.75, -.35); add('body', rb); } }
  for (const z of [-2.2, 1.6]) { const ear = mesh(new THREE.BoxGeometry(.9, .45, .9), m.iron); ear.position.set(-1.25, 0, z); add('body', ear);
    const boss = cylX(.42, -1.7, -1.1, m.iron, 24); boss.position.set(-1.4, 0, z); add('body', boss); }

  /* mounting bolts: through the ears, heads outboard (-x) */
  for (const z of [-2.2, 1.6]) { const b = grp(cylX(.19, -1.9, .1, m.steel, 16), (() => { const h = mesh(hexGeo(.56, .3), m.steel); h.rotation.z = Math.PI / 2; h.position.x = -2.05; return h; })()); b.position.z = z; add('bolts', b); }

  /* filler plug + gasket on the reservoir top */
  { const g = new THREE.Group(); const h = mesh(hexGeo(1.0, .34), m.steel); h.position.y = 3.72; g.add(h);
    const sh = mesh(new THREE.CylinderGeometry(.5, .5, .4, 32), m.steel); sh.position.y = 3.38; g.add(sh);
    const vent = mesh(new THREE.CylinderGeometry(.07, .07, .1, 12), m.dark); vent.position.y = 3.92; g.add(vent);
    g.position.z = -.4; add('plug', g); }
  { const r = mesh(lathe([[.5, 0], [.76, 0], [.76, .07], [.5, .07], [.5, 0]], 40), m.rubber); r.position.set(0, 3.47, -.4); add('pgask', r); }

  /* rear stack (home positions inside the bore) */
  // piston: rear land (z 2.4-2.75) with a dished socket for the push rod, groove for the secondary cup, waist, front head with bleed holes
  add('piston', LZ([[.2, 2.76], [BR - .01, 2.76], [BR - .01, 2.42], [.42, 2.42], [.42, 2.05], [.48, 2.0], [.48, 1.25], [BR - .01, 1.2], [BR - .01, .96], [.1, .96], [.1, 1.05], [0, 1.05]], m.steel, 48));
  { const sock = LZ([[0, 2.55], [.2, 2.76], [.24, 2.76], [0, 2.5]], m.dark, 24); add('piston', sock); }
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; const h = cylZ(.045, .94, .99, m.dark, 8); h.position.x = Math.cos(a) * .32; h.position.y = Math.sin(a) * .32; add('piston', h); }
  // secondary cup: in the groove, lip toward the rear
  add('cup2', LZ([[.42, 2.08], [BR, 2.08], [BR + .01, 2.4], [.5, 2.4], [.48, 2.16], [.42, 2.16], [.42, 2.08]], m.rubber, 40));
  // primary cup: lip toward the front (pressure side)
  add('cup1', LZ([[0, .92], [BR - .01, .92], [BR + .01, .58], [.48, .58], [.46, .82], [0, .82]], m.rubber, 40));
  // return spring with a retainer cup at the piston end
  add('spring', coil(V(0, 0, .45), V(0, 0, -2.55), .4, 7, .055, m.spring),
    LZ([[.08, .5], [.44, .5], [.46, .56], [.5, .56], [.5, .5], [.46, .42], [.08, .42], [.08, .5]], m.steel, 32));
  // residual check valve: metal cage with a rubber face
  add('valve', LZ([[.15, -2.55], [.45, -2.55], [.47, -2.62], [.47, -2.85], [.4, -2.85], [.4, -2.62], [.15, -2.62], [.15, -2.55]], m.steel, 32),
    LZ([[0, -2.85], [.4, -2.85], [.4, -2.95], [0, -2.95]], m.rubber, 32));
  // stop washer + stop wire at the mouth of the bore
  add('washer', ring(.24, .6, 2.78, 2.86, m.steel));
  { const t = mesh(new THREE.TorusGeometry(.6, .045, 8, 48, Math.PI * 1.85), m.spring); t.position.z = 2.92; t.rotation.z = Math.PI * .58; add('wire', t); }
  // boot: bellows from the body lip to the push rod
  add('boot', LZ([[1.12, 2.5], [1.12, 3.05], [.94, 3.28], [.98, 3.5], [.74, 3.75], [.78, 3.98], [.54, 4.22], [.56, 4.44], [.32, 4.68], [.26, 4.8], [.26, 5.25]], m.rubber, 48));
  // push rod: ball end in the piston socket, threaded shank, lock nut, clevis to the pedal
  { const g = new THREE.Group();
    const ball = mesh(new THREE.SphereGeometry(.22, 20, 14), m.steel); ball.position.z = 2.72; g.add(ball);
    g.add(cylZ(.17, 2.75, 7.0, m.steel, 18));
    const n = mesh(hexGeo(.56, .26), m.steel); n.rotation.x = Math.PI / 2; n.position.z = 6.0; g.add(n);
    const cl = mesh(new THREE.BoxGeometry(.7, .7, .55), m.steel); cl.position.z = 7.2; g.add(cl);
    for (const sx of [-1, 1]) { const ear = mesh(new THREE.BoxGeometry(.14, .7, .8), m.steel); ear.position.set(sx * .26, 0, 7.85); g.add(ear); }
    g.add(cylX(.1, -.42, .42, m.steel, 12)).children.at(-1).position.z = 7.95;
    add('rod', g); }

  /* front: end plug (removable-head type) with outlet nipple, gasket, rubber valve seat */
  add('seat', ring(.18, .5, -3.0, -2.95, m.rubber, 40));
  add('egask', ring(.5, .86, -3.8, -3.72, m.rubber, 40));
  { const g = new THREE.Group(); g.add(cylZ(.48, -3.72, -3.28, m.steel, 32));
    const h = mesh(hexGeo(1.2, .42), m.steel); h.rotation.x = Math.PI / 2; h.position.z = -4.0; g.add(h);
    g.add(cylZ(.3, -4.6, -4.2, m.steel, 24)); g.add(cylZ(.12, -4.62, -4.58, m.dark, 12));
    add('eplug', g); }

  /* context (ghosted): brake line leaving the outlet */
  const ctx = new THREE.Group();
  ctx.add(tubeMesh([V(0, 0, -4.6), V(0, 0, -5.6), V(.6, -.3, -6.6), V(2.4, -.6, -7.4), V(5, -.6, -7.6)], .1, m.ghost, 8));
  return { G, ctx };
}

export default {
  PLATE, PARTS, STEPS, SOURCES, build: buildMC,
  view: { center: [0, 1.4, 4.5], dir: [1, .55, .72] },
  mainAxis: [[0, 0, 0], [0, 0, 20]],
  showAt0: ['body', 'plug', 'boot', 'rod', 'eplug', 'bolts'],
  axes: [{ a: [0, 0, -10], b: [0, 0, 26] }],
};
