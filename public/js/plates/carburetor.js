/* Carburetor: 1951 Chevrolet 3100 (1/2-ton), 216 inline six. Exploded shop-manual plate.
   Rochester Model B one-barrel, first design, manual choke. Geometry in inches, +y is the carburetor's vertical
   axis (air flows down), +x toward the fuel inlet side, +z toward the throttle lever side.
   Sourced: carburetor type (carbking's Chevrolet truck carburetor list), first-design details (carbdoc), and the part
   names and teardown order (Rochester Products Bulletin 9D-6, Aug 1951). Every dimension is drawn in proportion only. */
import * as THREE from 'three';
import { V, lathe, coil, tubeMesh, hexGeo, mesh, grp, rrect } from '../core.js';

export const SOURCES = [
  { id: 's1', t: 'Stovebolt forum: Chevrolet 6 truck original carburetor use (carbking)', u: 'https://www.stovebolt.com/ubbthreads/ubbthreads.php/topics/919767/re-chevrolet-6-original-carburetor-use', what: "Carburetion specialist's list of Chevrolet six truck carburetors. 1949 and 1950 216 trucks: Carter W-1 #684. Every 1951 truck entry except the cab-over is a Rochester B (7003863, 7002051, 7003864)." },
  { id: 's2', t: 'Stovebolt forum: Rochester vs Carter on the 216 (carbking)', u: 'https://www.stovebolt.com/ubbthreads/ubbthreads.php/topics/1307302/threesixhundred', what: 'The W-1 #684 was used on 1949 trucks and some 1950 trucks; GM moved to its own Rochester carburetors in the early 1950s.' },
  { id: 's3', t: 'Carb Doc: Rochester Model B history and identification', u: 'https://carbdoc.com/tech/rochester/rochester-model-b-history-identification-parts-kits.html', what: 'Model B built 1950-67. First design with manual choke on 1950-51 units, 10-32 air horn screws (12-28 from 1952), slotted-stem leather pump cup.' },
  { id: 's4', t: 'Rochester Bulletin 9D-6 (Aug 1951), Model B, p. 3-4', u: 'https://oldcarmanualproject.com/manuals/Carbs/Rochester/B/1951-B/MCarbRoch1951-B_0003.htm', what: 'Concentric float bowl, central main discharge nozzle, main well support hung from the cover, vacuum power valve, anti-percolator pump plunger. Four cover screws give access to float, needle, main well and power valve.' },
  { id: 's5', t: 'Rochester Bulletin 9D-6, Model B, p. 8 (disassembly)', u: 'https://oldcarmanualproject.com/manuals/Carbs/Rochester/B/1951-B/MCarbRoch1951-B_0011.htm', what: 'Cover and bowl disassembly order and part names. Main metering jets are calibrated by fuel flow, not drill size.' },
  { id: 's6', t: 'Rochester Bulletin 9D-6, Model B, p. 9 (throttle body, inspection)', u: 'https://oldcarmanualproject.com/manuals/Carbs/Rochester/B/1951-B/MCarbRoch1951-B_0012.htm', what: 'Do not remove the throttle valve and shaft. Inspection points. Bowl and pump reassembly.' },
  { id: 's8', t: '1948-51 Chevrolet Truck Shop Manual, pp. 6-58 to 6-61 (GM Model B carburetor)', u: 'https://chevy.oldcarmanualproject.com/1948_51truckshop/51ctsm0660.htm', what: 'Factory: Model B on all 1950-51 conventional trucks; 216 venturi and throttle bore; idle mixture and idle speed; float level gauge and float drop' },
  { id: 's9', t: '1948-51 Chevrolet Truck Shop Manual, p. 6-63 (Fig. 83 carburetor layout)', u: 'https://chevy.oldcarmanualproject.com/1948_51truckshop/51ctsm0663.htm', what: 'Factory exploded view and parts names; throttle body is serviced only as an assembly' },
  { id: 's10', t: '1929-54 Chevrolet Master Parts & Accessories Catalog, pp. 200-201 (Groups 3.724-3.725 carburetor)', u: 'https://chevy.oldcarmanualproject.com/parts/1929_54/200.htm', what: 'Exchange carburetor for 1950-53 w/216: 7004600. Rochester repair kit 7004363 (gaskets not included); gasket unit 7001386 (Rochester, 1st type); Rochester tag and casting identification table' },
  { id: 's7', t: 'Rochester Bulletin 9D-6, Model B, p. 10 (cover assembly)', u: 'https://oldcarmanualproject.com/manuals/Carbs/Rochester/B/1951-B/MCarbRoch1951-B_0013.htm', what: 'Cover reassembly. Float setting is given in the separate adjustment bulletin.' },
];

export const PLATE = {
  title: 'Carburetor, Rochester Model B',
  vehicle: '1951 Chevrolet 3100 pickup (1/2-ton)',
  sub: '1951 Chevrolet 3100 ½-ton · 216 six · Rochester B one-barrel, manual choke',
  plate: 'Plate 6-1', section: 'Fuel', drawnTo: 'Proportion only',
  status: 'draft',
  drawingNote: "Drawing: no dimension on this plate is measured. Shapes and positions follow the Model B layout in Rochester's 1951 service bulletin; sizes are in proportion only. Status: draft until checked against a real '51 truck carburetor.",
  partNote: "Name and teardown order from Rochester Bulletin 9D-6 (1951), checked against the factory shop manual layout (Fig. 83). Kit and exchange numbers from the 1929-54 Master Parts Catalog are in the specs. Check your carburetor's tag before buying a kit: a 70-year-old truck may wear a replacement.",
  facts: [
    ['Carburetor', 'GM (Rochester) Model B, one barrel, downdraft. The factory manual says it was used on all 1950-51 conventional trucks; a carburetor specialist notes 1949 and some 1950 trucks used a Carter W-1.', 'sourced', ['s8', 's1', 's2']],
    ['Size (216 engine)', 'Main venturi 1.218 in I.D.; throttle bore 1-1/2 in. The 235 version is 1.343 in and 1-9/16 in, so check before swapping.', 'sourced', ['s8']],
    ['Design', 'First design: manual choke, 10-32 air horn screws, slotted-stem leather pump cup', 'sourced', ['s3']],
    ['Layout', 'Concentric float bowl, central main nozzle, main well support hung from the cover, vacuum power valve', 'sourced', ['s4']],
    ['Tag numbers', "1951 truck Rochester B numbers on the list: 7003863, 7002051, 7003864. Which one a 216 half-ton got isn't confirmed. GM's later exchange unit for 1950-53 216 engines is 7004600.", 'draft', ['s1', 's10']],
    ['Kits (GM numbers)', 'Repair kit 7004363 (all Rochester-equipped 1932-54; gaskets not included). Gasket unit 7001386 (Rochester 1st type).', 'sourced', ['s10']],
    ['Main metering jet', 'Fixed jet, calibrated by fuel flow, not drill size. Do not drill it out.', 'sourced', ['s5']],
    ['Float level', 'Set with factory gauge 3696192 seated in the main nozzle: bend the arms so each float just touches the top of the gauge and sits centered. No dimension is given; without the gauge, use the setting printed in your kit.', 'sourced', ['s8']],
    ['Float drop', '1-3/4 in from the cover gasket surface to the bottom of the float, cover held right side up. Bend the tang at the rear of the float arm.', 'sourced', ['s8']],
    ['Idle mixture', 'Seat the idle needle lightly, back out 1-1/2 to 2-1/2 turns, then adjust for best idle on a warm engine', 'sourced', ['s8']],
    ['Idle speed', '450 to 500 rpm, set with the throttle stop screw', 'sourced', ['s8']],
  ],
  job: { where: 'Driveway job (bench rebuild)', level: 'Moderate', time: 'Not estimated yet',
    tools: ['Screwdrivers, including a narrow one sized to the jet and screws', 'Small open-end wrenches', 'Small pointed pick', 'Carburetor rebuild kit (match the tag number)', 'Carburetor cleaner (dip or spray)', 'Compressed air and safety glasses', 'Float gauge', 'Clean tray or egg carton for small parts', 'Flashlight'],
    safety: ['Engine cold, battery negative cable off, no flame or sparks nearby: gasoline is in the bowl and line.', 'Plug the fuel line and stuff a rag in the manifold opening so nothing drops into the engine.', 'Wear eye protection with compressed air and cleaner.', 'Lay parts out in order. The check balls are small and easy to lose or swap.'] },
};

/* ---------- parts in Bulletin 9D-6 teardown order ---------- */
const UP = 4.6; // the cover lifts straight up in step 2; parts hung from it ride along
const C = (x, y, z) => [x, UP + y, z];
const ride = [[2, C(0, 0, 0)]];
export const PARTS = [
  { id: 'mnut', name: 'Carburetor flange nuts', qty: 2, cls: 'steel', step: 1, ex: [0, -6.8, 0], what: 'Hold the carburetor flange down on the intake manifold studs.', check: 'Chase the stud threads if the nuts were tight going off.' },
  { id: 'fgask', name: 'Flange gasket', qty: 1, cls: 'lining', step: 1, ex: [0, -5.8, 0], what: 'Seals the throttle body to the manifold.', check: 'Always replace. A leak here gives a lean, rough idle.' },
  { id: 'cscrew', name: 'Cover screws', qty: 4, cls: 'steel', step: 2, ex: C(0, 3.0, 0), what: 'Hold the cover (air horn) to the bowl. 10-32 thread on the first-design 1950-51 units.', check: 'Snug evenly. Over-tightening warps the cover and leaks at the gasket.' },
  { id: 'cbrkt', name: 'Choke cable bracket', qty: 1, cls: 'steel', step: 2, ex: C(-3.2, 1.4, -1.0), what: 'Clamps the choke cable housing to the cover. Held by one of the cover screws.', check: 'Note how the cable lines up before removing it.' },
  { id: 'cover', name: 'Cover and air horn', qty: 1, cls: 'iron', step: 2, ex: C(0, 0, 0), what: 'Top casting with the air horn and choke. The float, needle, main well and power valve all hang from it.', check: 'Lift it straight up so the floats and main well clear the bowl. Check the gasket face for warp.' },
  { id: 'hpin', name: 'Float hinge pin', qty: 1, cls: 'steel', step: 3, ex: C(5.2, -0.6, 1.4), path: ride, what: 'Pivot for the float arm.', check: 'Should slide out by hand. Replace if grooved.' },
  { id: 'float', name: 'Float assembly', qty: 1, cls: 'steel', step: 3, ex: C(5.2, -1.6, 0), path: ride, what: 'Twin brass floats on one arm. They lift the needle shut as the bowl fills.', check: 'Shake it: fuel sloshing inside means a leak, replace it. Check for dents and wear at the hinge holes.' },
  { id: 'needle', name: 'Float needle', qty: 1, cls: 'steel', step: 3, ex: C(3.4, -0.2, 0), path: ride, what: 'Shuts off fuel from the inlet when the float rises.', check: 'Comes matched to its seat. Replace the pair if the tip is grooved.' },
  { id: 'seat', name: 'Needle seat and fibre gasket', qty: 1, cls: 'chrome', step: 3, ex: C(3.4, 0.9, 0), path: ride, what: 'Threaded into the cover under the fuel inlet.', check: 'Fit a new factory-matched needle and seat with a new gasket.' },
  { id: 'cgask', name: 'Cover gasket', qty: 1, cls: 'lining', step: 3, ex: C(0, -1.4, 0), path: ride, what: 'Seals the cover to the bowl.', check: 'Always replace.' },
  { id: 'jet', name: 'Main metering jet', qty: 1, cls: 'chrome', step: 4, ex: C(-3.0, -3.4, 0), path: ride, what: 'Meters fuel to the main nozzle. Fixed size, so part-throttle and power mixtures need no adjusting.', check: "Use a screwdriver that fits the slot. Jets are calibrated by flow: clean with solvent and air, don't push a wire or drill through." },
  { id: 'pvalve', name: 'Power valve assembly', qty: 1, cls: 'chrome', step: 4, ex: C(-4.6, -2.4, 0), path: ride, what: 'Vacuum-controlled valve that opens to richen the mixture when manifold vacuum drops under load.', check: 'Blow through it: the ball must seat and unseat cleanly.' },
  { id: 'mwell', name: 'Main well support', qty: 1, cls: 'iron', step: 5, ex: C(-3.0, -2.4, 0), path: ride, what: 'Hangs from the cover into the middle of the bowl and carries the main and idle passages.', check: 'Blow out all passages with air after soaking.' },
  { id: 'mwgask', name: 'Main well support gasket', qty: 1, cls: 'lining', step: 5, ex: C(-3.0, -1.6, 0), path: ride, what: 'Seals the main well support to the cover.', check: 'Always replace.' },
  { id: 'pstem', name: 'Power stem and spring', qty: 1, cls: 'steel', step: 5, ex: C(-4.6, -0.2, 0), path: ride, what: 'Vacuum piston rod that pushes the power valve open when vacuum drops.', check: 'Must slide freely in its bore with no binding.' },
  { id: 'cvalve', name: 'Choke valve and screws', qty: 1, cls: 'steel', step: 6, ex: C(0, 1.5, 0), path: ride, what: 'Butterfly plate in the air horn. Closing it richens the mixture for a cold start.', check: 'Screws are staked; file the staking off before removing. Re-stake or use thread locker on assembly.' },
  { id: 'cspr', name: 'Choke spring', qty: 1, cls: 'spring', step: 6, ex: C(5.0, 1.2, 0), path: ride, what: 'Holds the choke valve open against the cable.', check: 'Note how it hooks before removing.' },
  { id: 'cshaft', name: 'Choke shaft and lever', qty: 1, cls: 'steel', step: 6, ex: C(3.2, 1.2, 0), path: ride, what: 'Turns the choke valve. The lever end takes the cable.', check: 'Wobble in its bores lets unfiltered air in. Replace the cover if worn.' },
  { id: 'cswiv', name: 'Choke swivel and retaining ring', qty: 1, cls: 'steel', step: 6, ex: C(6.4, 0.8, 0), path: ride, what: 'Clamps the choke cable wire to the choke lever.', check: 'Check the clamp screw threads.' },
  { id: 'kick', name: 'Throttle kick lever and spring', qty: 1, cls: 'steel', step: 7, ex: [1.8, -3.6, 2.4], what: 'Lever on the throttle shaft. Its flat face bears on the idle speed screw.', check: 'On assembly, the flat of the lever must sit against the idle screw.' },
  { id: 'pclip', name: 'Pump link pin springs', qty: 2, cls: 'spring', step: 7, ex: [-2.4, 0.3, 1.4], what: 'Clips that retain the pump link at each end.', check: 'Usually in the rebuild kit. Replace if loose.' },
  { id: 'plink', name: 'Pump link', qty: 1, cls: 'steel', step: 7, ex: [-2.2, 0, 1.0], what: 'Connects the throttle lever to the pump plunger so opening the throttle squirts fuel.', check: 'Replace if the ends or the lever holes are worn oval.' },
  { id: 'plunger', name: 'Pump plunger with leather cup', qty: 1, cls: 'steel', step: 7, ex: [-4.2, 2.0, 0], what: 'Pushes a shot of fuel to the pump jet when the throttle opens. Slotted stem with a leather cup on the first design.', check: "Always replace. A dried-out cup is the classic cause of a stumble off idle. Soak a new leather cup in fuel before fitting." },
  { id: 'pspr', name: 'Pump return spring', qty: 1, cls: 'spring', step: 7, ex: [-4.2, 0.9, 0], what: 'Lifts the plunger back up to refill the pump well.', check: 'Replace if shorter than the new one in the kit.' },
  { id: 'aball', name: 'Pump inlet check ball (aluminum, small)', qty: 1, cls: 'chrome', step: 7, ex: [-4.2, -0.1, 0], what: 'Lets fuel into the pump well and stops it going back.', check: "Small aluminum ball. Don't mix it up with the large steel discharge ball." },
  { id: 'pguide', name: 'Pump discharge guide', qty: 1, cls: 'steel', step: 8, ex: [2.6, 2.4, 0], what: 'Retains the discharge spring and ball. Pressed flush with the bowl surface.', check: 'Spread the slot slightly on assembly so it stays put.' },
  { id: 'bspr', name: 'Discharge spring (bronze)', qty: 1, cls: 'spring', step: 8, ex: [2.6, 1.9, 0], what: 'Holds the discharge ball on its seat.', check: 'Replace with the kit spring.' },
  { id: 'sball', name: 'Discharge check ball (steel, large)', qty: 1, cls: 'chrome', step: 8, ex: [2.6, 1.4, 0], what: 'Stops air being drawn back through the pump jet.', check: 'Large steel ball. Goes in before the bronze spring.' },
  { id: 'screen', name: 'Pump screen and retainer', qty: 1, cls: 'steel', step: 8, ex: [-4.2, -0.8, 0], what: 'Filters fuel entering the pump well at the bottom of the bowl.', check: 'Clean or replace; lock the retainer on assembly.' },
  { id: 'tbscrew', name: 'Throttle body screws', qty: 'Set', cls: 'steel', step: 9, ex: [0, -4.6, 0], what: 'Hold the bowl to the throttle body from underneath.', check: 'Tighten evenly on assembly. Screw count not confirmed from a source yet; three are drawn.' },
  { id: 'bgask', name: 'Bowl to throttle body gasket', qty: 1, cls: 'lining', step: 9, ex: [0, -1.6, 0], what: 'Seals the bowl to the throttle body.', check: 'Always replace.' },
  { id: 'tbody', name: 'Throttle body with throttle valve and shaft', qty: 1, cls: 'iron', step: 9, ex: [0, -3.0, 0], what: 'Bottom casting with the throttle valve and shaft.', check: "Leave the throttle valve and shaft in: the idle discharge holes depend on the valve's factory fit. A loose shaft means replacing the throttle body." },
  { id: 'idle', name: 'Idle mixture needle and spring', qty: 1, cls: 'steel', step: 9, ex: [-3.4, -3.0, 0], what: 'Sets the idle mixture.', check: 'Count the turns to seat it lightly before removing so you can start from the same setting. Factory start point: 1-1/2 to 2-1/2 turns out. A ridged tip means replace.' },
  { id: 'bowl', name: 'Float bowl', qty: 1, cls: 'iron', step: 9, ex: [0, 0, 0], what: 'Concentric bowl around the main nozzle, so fuel stays put on hills and in corners. Holds the pump well.', check: 'Clean every passage. Check the gasket faces for warp and the pump well for scoring.' },
];
PARTS.forEach((p, i) => p.no = i + 1);

export const STEPS = [
  { t: 'Assembled', d: 'Carburetor as it sits on the intake manifold with the air cleaner off. Disconnect the battery and let the engine cool first.' },
  { t: 'Remove from the engine', d: 'Take off the air cleaner. Disconnect the fuel line (plug it), the throttle rod and the choke cable. Remove the two flange nuts and lift the carburetor off. Scrape the old flange gasket off the manifold.' },
  { t: 'Remove the cover', d: 'Remove the four cover screws and the choke bracket, then lift the cover straight up so the floats and main well clear the bowl.' },
  { t: 'Remove float, needle and seat', d: 'Push out the hinge pin and lift off the float. Remove the needle, then unscrew the seat and its red fibre gasket. Peel off the cover gasket.' },
  { t: 'Remove jet and power valve', d: 'With a screwdriver that fits the slot, remove the main metering jet, then the power valve assembly.' },
  { t: 'Remove the main well support', d: 'Remove the main well support and its gasket from the cover, then the power stem and spring.' },
  { t: 'Remove the choke', d: 'File off the screw staking, remove the choke valve and its screws, then the choke spring, shaft, retaining ring and swivel.' },
  { t: 'Remove the pump', d: 'Remove the throttle kick lever and spring, the pin springs and pump link, then lift out the plunger. Turn the bowl over to catch the return spring and the small aluminum ball.' },
  { t: 'Remove the discharge check and screen', d: 'Pry out the pump discharge guide, then tip out the bronze spring and the large steel ball. Remove the pump screen retainer and screen.' },
  { t: 'Separate bowl and throttle body', d: 'Remove the throttle body screws and gasket. Count turns and remove the idle needle and spring. Leave the throttle valve and shaft in place. Soak metal parts in cleaner, blow out every passage, and fit everything new from the kit.' },
];

/* ---------- geometry (inches). bowl top at y=1.3, cover face 1.34..1.6, air horn up to 3.0 ---------- */
const D = Math.PI / 180;
const cylY = (r, y0, y1, m, seg = 32) => mesh(new THREE.CylinderGeometry(r, r, y1 - y0, seg), m, 0, (y0 + y1) / 2, 0);
const cylX = (r, x0, x1, m, seg = 24) => { const o = mesh(new THREE.CylinderGeometry(r, r, x1 - x0, seg), m); o.rotation.z = Math.PI / 2; o.position.x = (x0 + x1) / 2; return o; };
const cylZ = (r, z0, z1, m, seg = 24) => { const o = mesh(new THREE.CylinderGeometry(r, r, z1 - z0, seg), m); o.rotation.x = Math.PI / 2; o.position.z = (z0 + z1) / 2; return o; };
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
function plate(shape2d, holes, depth, m, bevel = .02) {
  const s = new THREE.Shape(); shape2d.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath();
  for (const [hx, hy, hr] of holes) { const h = new THREE.Path(); h.absarc(hx, hy, hr, 0, Math.PI * 2, true); s.holes.push(h); }
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1, curveSegments: 24 });
  g.rotateX(-Math.PI / 2); return mesh(g, m); // lies flat, thickness up +y from 0
}
const ovalFlange = (L, W, n = 40) => { const pts = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; const c = Math.cos(a), s = Math.sin(a); pts.push([Math.sign(c) * Math.abs(c) ** .55 * L / 2, s * W / 2]); } return pts; };
const screw = (m, len, head = .2) => grp(cylY(.075, -len, 0, m, 10), (() => { const h = mesh(lathe([[0, 0], [head, 0], [head, .08], [head * .8, .14], [0, .14]], 20), m); return h; })());
const ring = (ri, ro, y0, y1, m, seg = 48) => mesh(lathe([[ri, y0], [ro, y0], [ro, y1], [ri, y1], [ri, y0]], seg), m);

export function build(mats) {
  const m = mats, G = {};
  const add = (id, ...objs) => { const g = G[id] || (G[id] = new THREE.Group()); objs.forEach(o => g.add(o)); return g; };

  /* throttle body: oval two-stud flange, barrel, throttle shaft along z, idle needle boss on -x */
  const FL = ovalFlange(4.4, 2.1);
  { const f = plate(FL, [[-1.65, 0, .2], [1.65, 0, .2], [0, 0, .78]], .28, m.iron); f.position.y = -1.7; add('tbody', f); }
  add('tbody', mesh(lathe([[.78, -1.42], [1.05, -1.42], [1.1, -1.0], [1.35, -.82], [1.5, -.66], [1.5, -.6], [.78, -.6], [.78, -1.42]], 48), m.iron));
  add('tbody', at(cylZ(.11, -1.75, 1.75, m.steel, 12), 0, -1.08, 0));
  { const b = cylZ(.22, 1.0, 1.4, m.iron, 16); b.position.y = -1.08; add('tbody', b); const b2 = cylZ(.22, -1.4, -1.0, m.iron, 16); b2.position.y = -1.08; add('tbody', b2); }
  { const v = mesh(new THREE.CylinderGeometry(.76, .76, .04, 40), m.steel); v.rotation.x = 14 * D; v.position.y = -1.08; add('tbody', v); }
  { const boss = cylX(.25, -1.55, -.95, m.iron, 16); boss.position.y = -.95; boss.rotation.z = Math.PI / 2 - 25 * D; add('tbody', boss); }
  { const lv = plate(rrect(1.4, .42, .2, 4), [[.5, 0, .1]], .1, m.steel); lv.rotation.set(Math.PI / 2, 0, 0); lv.position.set(-.45, -1.08 - .0, 1.85); add('tbody', lv); }
  add('idle', (() => { const g = grp(cylX(.07, -.7, .25, m.steel, 10), cylX(.17, .25, .55, m.steel, 16), coil(V(-.55, 0, 0), V(-.05, 0, 0), .14, 4, .03, m.spring));
    const k = cylX(.03, -.85, -.7, m.steel, 8); g.add(k); g.position.set(-1.4, -1.25, 0); g.rotation.z = -25 * D; return g; })());

  /* flange gasket and the two flange nuts on the manifold studs */
  { const f = plate(FL, [[-1.65, 0, .22], [1.65, 0, .22], [0, 0, .82]], .04, m.lining, 0); f.position.y = -1.78; add('fgask', f); }
  for (const sx of [-1, 1]) { const n = mesh(hexGeo(.5, .3), m.steel); n.position.set(sx * 1.65, -1.27, 0); add('mnut', n); }

  /* throttle body screws from underneath the flange edge region */
  for (const a of [90, 210, 330]) { const s = screw(m.steel, .55, .17); s.rotation.x = Math.PI; s.position.set(Math.cos(a * D) * 1.22, -.88, Math.sin(a * D) * 1.22 * .8); add('tbscrew', s); }
  add('bgask', ring(.8, 1.8, -.6, -.56, m.lining));

  /* float bowl: concentric round bowl, open top, central nozzle tower, pump well boss on -x */
  add('bowl', mesh(lathe([[.8, -.56], [1.8, -.56], [1.85, -.45], [1.85, 1.2], [1.95, 1.22], [1.95, 1.3], [1.72, 1.3], [1.72, -.3], [.55, -.3], [.55, .9], [.38, .9], [.38, -.56]], 72), m.iron));
  { const w = mesh(lathe([[.24, -.3], [.36, -.3], [.36, 1.3], [.24, 1.3]], 24), m.iron); w.position.set(-1.25, 0, 0); add('bowl', w); }
  { const w = cylY(.2, 1.0, 1.3, m.iron, 16); w.position.set(-.85, 1.15, -.85); add('bowl', w); }
  { const lug = cylY(.32, -.56, 1.25, m.iron, 20); lug.position.set(-1.95, .35, 0); add('bowl', lug); }
  for (const a of [45, 135, 225, 315]) { const e = cylY(.22, 1.0, 1.3, m.iron, 16); e.position.set(Math.cos(a * D) * 1.92, 1.15, Math.sin(a * D) * 1.92); add('bowl', e); }

  /* pump: plunger (slotted stem, leather cup), return spring, inlet ball, screen; link to the throttle lever */
  { const g = grp(cylY(.06, .2, 2.5, m.steel, 10), (() => { const c = mesh(lathe([[0, 0], [.22, 0], [.23, .16], [.18, .2], [0, .2]], 24), m.rubber); return c; })());
    const arm = cylX(.05, 0, .5, m.steel, 8); arm.position.y = 2.45; g.add(arm); g.position.set(-1.25, 0, 0); add('plunger', g); }
  add('pspr', coil(V(-1.25, -.28, 0), V(-1.25, .2, 0), .16, 5, .025, m.spring));
  { const b = mesh(new THREE.SphereGeometry(.07, 12, 8), m.chrome); b.position.set(-1.25, -.36, 0); add('aball', b); }
  { const s = ring(0, .22, -.48, -.44, m.steel, 20); s.position.set(-1.25, 0, 0); add('screen', s); const r2 = ring(.16, .23, -.44, -.4, m.steel, 20); r2.position.set(-1.25, 0, 0); add('screen', r2); }
  add('plink', tubeMesh([V(-.75, 2.45, .2), V(-.75, 2.2, 1.6), V(-.62, .2, 1.9), V(-.45, -.9, 1.9)], .045, m.steel, 6, .3));
  for (const p of [V(-.75, 2.4, .3), V(-.45, -.85, 1.95)]) { const c = mesh(new THREE.TorusGeometry(.09, .022, 6, 16), m.spring); c.position.copy(p); add('pclip', c); }
  add('kick', (() => { const g = grp(); const l = plate(rrect(.9, .32, .14, 4), [[-.25, 0, .1]], .08, m.steel); l.rotation.set(Math.PI / 2, 0, 0); l.position.set(.3, 0, 0); g.add(l);
    g.add(at(coil(V(0, 0, -.35), V(0, 0, -.05), .18, 3, .025, m.spring), 0, 0, 0)); g.position.set(0, -1.08, 1.75); return g; })());

  /* discharge check: large steel ball, bronze spring, guide pressed flush with the bowl top */
  const DC = V(-.85, 0, -.85);
  { const b = mesh(new THREE.SphereGeometry(.1, 14, 10), m.chrome); b.position.copy(DC).add(V(0, .95, 0)); add('sball', b); }
  add('bspr', coil(DC.clone().add(V(0, 1.03, 0)), DC.clone().add(V(0, 1.24, 0)), .07, 4, .018, m.spring));
  { const g = cylY(.12, 1.18, 1.3, m.steel, 14); g.position.add(DC); add('pguide', g); }

  /* cover gasket and cover: flat cover with air horn, fuel inlet boss on +x, screw ears, power piston boss */
  { const s = []; for (let i = 0; i < 64; i++) { const a = i / 64 * Math.PI * 2; s.push([Math.cos(a) * 1.95, Math.sin(a) * 1.95]); }
    const gk = plate(s, [[0, 0, 1.0], [-1.25, 0, .1], [.45 * 1, .5, .12]], .04, m.lining, 0); gk.position.y = 1.3; add('cgask', gk); }
  add('cover', mesh(lathe([[1.0, 1.34], [1.98, 1.34], [2.0, 1.55], [1.4, 1.62], [1.08, 1.7], [1.05, 2.95], [1.15, 3.0], [1.15, 3.08], [.95, 3.08], [.95, 1.5], [1.0, 1.34]], 72), m.iron));
  { const inlet = grp(cylX(.34, 1.7, 2.55, m.iron, 20), cylX(.22, 2.55, 2.95, m.iron, 6)); inlet.position.y = 1.45; add('cover', inlet); }
  { const pb = cylY(.3, 1.5, 2.05, m.iron, 20); pb.position.set(.45, 0, .55); add('cover', pb); }
  for (const a of [45, 135, 225, 315]) { const e = cylY(.24, 1.34, 1.6, m.iron, 16); e.position.set(Math.cos(a * D) * 1.92, 1.47, Math.sin(a * D) * 1.92); add('cover', e); }
  for (const sx of [-1, 1]) { const b = cylX(.14, 0, .2, m.iron, 12); b.position.set(sx * 1.12, 2.55, 0); add('cover', b); }
  for (const a of [45, 135, 225, 315]) { const s = screw(m.steel, .55); s.position.set(Math.cos(a * D) * 1.92, 1.6, Math.sin(a * D) * 1.92); add('cscrew', s); }
  { const b = plate([[-.5, 0], [.5, 0], [.5, .1], [-.5, .1]], [], .9, m.steel, 0); b.position.set(-.6, 1.62, -1.92); add('cbrkt', b);
    const t = cylZ(.12, -2.9, -2.2, m.steel, 12); t.position.set(-.6, 1.8, 0); add('cbrkt', t); }

  /* choke: shaft across the horn along x, butterfly valve with two screws, spring, swivel on the lever */
  add('cshaft', grp(cylX(.06, -1.3, 1.6, m.steel, 10), (() => { const l = plate(rrect(.8, .3, .14, 4), [[.25, 0, .07]], .07, m.steel); l.rotation.set(0, 0, Math.PI / 2); l.position.set(1.42, -.1, 0); return l; })()));
  G.cshaft.position.y = 2.55;
  { const v = mesh(new THREE.CylinderGeometry(.92, .92, .035, 40), m.steel); v.rotation.x = 8 * D; const g = grp(v);
    for (const sx of [-1, 1]) { const s = mesh(new THREE.CylinderGeometry(.06, .06, .12, 10), m.steel); s.position.set(sx * .4, .06, 0); g.add(s); }
    g.position.y = 2.55; add('cvalve', g); }
  add('cspr', coil(V(1.25, 2.55, 0), V(1.45, 2.55, 0), .16, 3, .025, m.spring));
  { const g = grp(cylZ(.08, -.1, .1, m.steel, 12), mesh(new THREE.TorusGeometry(.1, .025, 6, 16), m.steel)); g.position.set(1.6, 2.95, 0); add('cswiv', g); }

  /* parts hung under the cover: main well support (center), jet at its foot, power valve, power stem, float, needle, seat */
  add('mwell', mesh(lathe([[.0, -.5], [.3, -.5], [.3, .2], [.22, .3], [.22, 1.05], [.45, 1.1], [.45, 1.28], [.0, 1.28]], 32), m.iron));
  add('mwgask', ring(.24, .48, 1.28, 1.32, m.lining, 32));
  add('jet', grp(cylY(.13, -.75, -.5, m.chrome, 16), (() => { const h = mesh(hexGeo(.32, .12), m.chrome); h.position.y = -.8; return h; })()));
  { const g = grp(cylY(.1, .25, .75, m.chrome, 14), (() => { const h = mesh(hexGeo(.3, .14), m.chrome); h.position.y = .2; return h; })()); g.position.set(.45, 0, .55); add('pvalve', g); }
  { const g = grp(cylY(.035, .8, 2.0, m.steel, 8), cylY(.16, 1.65, 1.85, m.steel, 16), coil(V(0, 1.2, 0), V(0, 1.6, 0), .12, 4, .02, m.spring)); g.position.set(.45, 0, .55); add('pstem', g); }
  { const g = new THREE.Group();
    const pont = () => { const p = mesh(new THREE.CapsuleGeometry(.36, .8, 6, 16), m.steel); p.rotation.z = Math.PI / 2; p.scale.set(1, 1, .8); return p; };
    for (const sz of [-1, 1]) { const p = pont(); p.position.set(-.15, .7, sz * .9); g.add(p); }
    g.add(tubeMesh([V(-.15, .95, -.9), V(.6, 1.0, -.6), V(1.3, 1.1, -.25)], .04, m.steel, 6));
    g.add(tubeMesh([V(-.15, .95, .9), V(.6, 1.0, .6), V(1.3, 1.1, .25)], .04, m.steel, 6));
    g.add(at(cylZ(.06, -.3, .3, m.steel, 8), 1.3, 1.1, 0));
    const tang = mesh(new THREE.BoxGeometry(.3, .03, .2), m.steel); tang.position.set(1.15, 1.13, 0); g.add(tang);
    add('float', g); }
  add('hpin', at(cylZ(.035, -.55, .55, m.steel, 8), 1.3, 1.1, 0));
  add('needle', grp(cylY(.05, 1.15, 1.38, m.steel, 10), (() => { const c = mesh(new THREE.ConeGeometry(.05, .08, 10), m.steel); c.rotation.x = Math.PI; c.position.y = 1.39 + .02; return c; })()));
  G.needle.position.x = 1.15;
  { const g = grp(cylY(.12, 1.38, 1.62, m.chrome, 14), (() => { const h = mesh(hexGeo(.34, .1), m.chrome); h.position.y = 1.33; return h; })(), ring(.1, .2, 1.28, 1.3, m.lining, 18)); g.position.x = 1.15; add('seat', g); }

  /* no ghosted context: the manifold would sit where the throttle body explodes to */
  const ctx = new THREE.Group();
  return { G, ctx };
}

export default {
  PLATE, PARTS, STEPS, SOURCES, build,
  view: { center: [0, 1.5, 0], dir: [.3, .36, 1] },
  mainAxis: [[0, 0, 0], [0, 10, 0]],
  showAt0: ['cover', 'bowl', 'tbody', 'mnut', 'cscrew'],
  axes: [{ a: [0, -12, 0], b: [0, 11, 0] }],
};
