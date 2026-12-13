/* Ford front drum brake, driver side: Bendix-type duo-servo with the cable self-adjuster, 10 in drum.
   Representative of the V8 Mustang, Fairlane, Torino, Ranchero and Falcon of the mid 1960s to early 1970s.
   Geometry in inches: spindle axis +z (outboard), +y up, -x toward the front of the car.
   Sourced: 10 x 2-1/2 in front shoes, the self-adjuster parts (cable, cable guide, adjusting lever, adjusting screw, socket),
   and tapered roller front wheel bearings. Every other dimension is drawn in proportion and marked draft. */
import * as THREE from 'three';
import { V, lathe, coil, tubeMesh, hexGeo, mesh, grp, rrect } from '../core.js';

const CFG = { R: 5.0, W: 2.5, studs: 5, bc: 4.5, flangeR: 3.1 }; // 10 in drum, 2-1/2 in shoes; 5 studs drawn, bolt circle not sourced

export const SOURCES = [
  { id: 'f1', t: 'CJ Pony Parts: Front Drum Brake Shoe 10 x 2-1/2 Set, Mustang 67-73 (BS169)', u: 'https://www.cjponyparts.com/front-drum-brake-shoe-mustang/p/BS169/', what: '10 x 2-1/2 in front drum shoes for 1967-73 Mustang; one set does one axle; also fits front and rear of 428 V8 cars' },
  { id: 'f2', t: 'CJ Pony Parts: Drum Brake Self-Adjuster Kit, Driver Side, Mustang V8 1965-1973 (H2514)', u: 'https://www.cjponyparts.com/drum-brake-self-adjuster-kit-driver-side-v8-1965-1973/p/H2514/', what: 'Kit contents: adjusting screw, cable guide, self-adjuster cable, adjusting lever, socket, retaining ring, adjusting hole rubber plug. Fits 1964.5-73 Mustang V8, front or rear drums' },
  { id: 'f3', t: 'CJ Pony Parts: Brake Hardware Kit, Mustang V8 Front Drum With Self Adjusters 1964-1971 (BHK1)', u: 'https://www.cjponyparts.com/brake-hardware-kit-v8-front-drum-w-self-adjusters-1964-1971/p/BHK1/', what: 'Front drum hardware kit for V8 Mustangs with self-adjusters, 1964.5-71' },
  { id: 'f4', t: "Mac's Antique Auto Parts: 1962-70 Fairlane, 1967-71 Ranchero, 1968-71 Torino/Montego front or rear drum brake shoes 10 x 2-1/2 (42-39558-1)", u: 'https://www.macsautoparts.com/1962-70-fairlane-1967-71-ranchero-1968-71-torino-montego-front-or-rear-drum-brake-shoes-10-x-2-1-2-42-39558-1.html', what: '10 x 2-1/2 in shoes for 10 in drums, front or rear. Fitment table: Fairlane 1962-71, Falcon 1966-70, Mustang 1967-73, Ranchero 1966-71, Torino 1968-71 (with engine notes)' },
  { id: 'f5', t: 'Muscle Cars and Classics: brake shoe self adjuster repair kit', u: 'https://www.musclecarsandclassics.ca/brakes/drum-brakes/drum-brake-adjuster-kit/brake-shoe-self-adjuster-repair-kit', what: 'Self-adjuster repair kit, passenger side, front or rear. Fitment: Fairlane 1962-70, Falcon 1962-70, Mustang 1964-73, Ranchero 1963-71, Torino 1968-71; notes "63/65 Falcon/Ranchero all body styles w/ V8"' },
  { id: 'f6', t: 'Ford Truck Enthusiasts forum: how does the auto drum brake adjuster cable work', u: 'https://www.ford-trucks.com/forums/1487695-how-does-auto-drum-brake-adjuster-cable-work.html', what: 'Cable eye sits on the anchor, a half-moon cable guide sits on the rear (secondary) shoe, the cable pulls the lever across the star wheel. Adjusts only when braking in reverse' },
  { id: 'f7', t: 'Ford Truck Enthusiasts forum: self adjusters on front drums', u: 'https://www.ford-trucks.com/forums/1438774-self-adjusters-on-front-drums.html', what: 'Cable, adjusting levers and cable guides; cable on the rear shoe side; works only when backing up. Poster: self-adjusters on 1961 FoMoCo cars, 1964 2WD F-100, 1967 4WD F-100 and Bronco' },
  { id: 'f8', t: "Eckler's: 1964-1970 Mustang inner front wheel bearing and race set (44-133190-1)", u: 'https://ecklers.com/1964-1970-mustang-inner-front-wheel-bearing-and-race-set-44-133190-1.html', what: 'Tapered roller bearing, cup and cone. Bearing stamped LM67048, race LM67010' },
  { id: 'f9', t: 'CJ Pony Parts: Wheel Bearing And Race, Inner Front, Mustang V8 1965-1966 / Mustang 1967-1969 (A6)', u: 'https://www.cjponyparts.com/wheel-bearing-and-race-inner-front-mustang-v8-1965-1966-mustang-1967-1969/p/A6/', what: 'Same inner front bearing and race for 1965-66 V8 and 1967-69 Mustangs (except 1969 Boss)' },
  { id: 'f10', t: 'CJ Pony Parts: Brake Shoe Front 10 x 2-1/4 Pair, Mustang 1965-1973 (BS154)', u: 'https://www.cjponyparts.com/brake-shoe-front-10-x-2-1-4-pair-1965-1973/p/BS154/', what: '10 x 2-1/4 in front drum shoes listed for 1964.5-73 Mustang' },
  { id: 'f11', t: 'CJ Pony Parts: Brake Shoe Front 9 x 2-1/4 Set, Mustang 6-Cylinder 1965-1970 (BS243)', u: 'https://www.cjponyparts.com/brake-shoe-front-9-inch-x-2-1-4-inch-set-6-cylinder/p/BS243/', what: 'Product title (search listing): six-cylinder Mustangs used 9 x 2-1/4 in front shoes' },
  { id: 'f12', t: 'CJ Pony Parts: Front Drum Brake Shoe 11 x 2 Set, Bronco 1966-1975 (BS851)', u: 'https://www.cjponyparts.com/front-drum-brake-shoe-11-inch-x-2-inch-set-bronco-1966-1975/p/BS851/', what: 'Product title (search listing): Bronco front drums used 11 x 2 in shoes' },
  { id: 'f66c', t: '1966 Ford Falcon, Fairlane and Mustang Shop Manual, p. 2-40 (brake checks and adjustments)', u: 'https://archive.org/details/1966-falcon-shop-manual/page/n47', what: 'Factory 1966 Mustang and Fairlane drum sizes, boring limits, runout, wheel cylinder bores, hone limits, lining wear (PDF page 48)' },
  { id: 'f66d', t: '1966 Ford Falcon, Fairlane and Mustang Shop Manual, p. 2-41 (brake torque limits)', u: 'https://archive.org/details/1966-falcon-shop-manual/page/n48', what: 'Factory 1966 brake torques and front bearing end play (PDF page 49)' },
];

export const PLATE = {
  title: 'Ford front drum brake, driver side',
  vehicle: 'Ford V8 cars with 10 in front drums, mid 1960s to early 1970s',
  sub: 'Ford V8 Mustang, Fairlane, Torino, Ranchero, Falcon · Bendix-type duo-servo, cable self-adjuster · 10 × 2-1/2 in shoes',
  plate: 'Plate 5-4', section: 'Brakes', drawnTo: '10 × 2-1/2 in drum/shoe',
  status: 'draft',
  drawingNote: 'Drawing: drum diameter and shoe width are drawn to the sourced 10 × 2-1/2 in figures. Every other dimension, the stud count and the spring layout are in proportion, not measured. Status: draft until checked against a Ford shop manual and a real car.',
  partNote: 'Names follow the self-adjuster kit (cable, cable guide, adjusting lever, adjusting screw, socket). Ford part numbers are not listed until sourced from a Ford parts catalog.',
  facts: [
    ['Brake type', 'Bendix-type duo-servo drum: one wheel cylinder, one anchor pin at the top, star adjuster linking the shoe bottoms', 'draft', ['f2', 'f6']],
    ['Self-adjuster', 'Cable from the anchor pin, over a cable guide on the secondary shoe, to an adjusting lever on the star wheel', 'sourced', ['f2', 'f6', 'f7']],
    ['When it adjusts', 'Only when the brakes are applied while backing up', 'sourced', ['f6', 'f7']],
    ['Drum / shoe size', '10 in drum, 10 × 2-1/2 in front shoes (1967-73 Mustang; Fairlane, Torino, Ranchero)', 'sourced', ['f1', 'f4']],
    ['Earlier and six-cylinder cars', '1965-66 Mustang front shoes 10 × 2-1/4 in; six-cylinder Mustangs used 9 × 2-1/4 in', 'sourced', ['f10', 'f11']],
    ['Front wheel bearings', 'Tapered roller, inner and outer, each a cone in a pressed-in cup (inner stamped LM67048)', 'sourced', ['f8', 'f9']],
    ['Other Ford drums', 'Trucks, Bronco, Galaxie and Thunderbird used larger 11 in drums (Bronco: 11 × 2 in front shoes). Not drawn here.', 'sourced', ['f12', 'f7']],
    ['Bolt pattern', 'Not sourced yet. Five studs are drawn.', 'missing', []],
    ['Drum limits (1966)', 'Mustang V8 and Fairlane: 10.0 in drum, rebore to 10.060 in max, runout .007 in max. Mustang six: 9.0 in drum, 9.060 in max.', 'sourced', ['f66c']],
    ['Front shoe width (1966 Fairlane)', 'Passenger cars 2.25 in; station wagon, heavy-duty and 390 cars 2.50 in', 'sourced', ['f66c']],
    ['Front wheel cylinder (1966)', 'Mustang V8 1.125 in bore (six 1.062). Fairlane 200 and 289 cars 1.125 in. Hone .003 in max; six-cylinder Mustang front cylinders cannot be honed.', 'sourced', ['f66c']],
    ['Linings (1966)', 'Wear limit .031 in above the rivets; max .008 in gap to the shoe midway between rivets', 'sourced', ['f66c']],
    ['Wheel bearing adjustment (1966)', 'Torque the spindle nut to 17-25 ft-lb, back off to the next cotter slot. End play .0005-.0065 in at assembly.', 'sourced', ['f66d']],
    ['Torques (1966, ft-lb)', 'Backing plate (carrier plate) to spindle 25-45. Wheel cylinder to backing plate 5-7 (Mustang, Falcon), 10-20 (Fairlane). Brake hose bolt 10-15. Bleeder screw 50 in-lb max (55 Fairlane). Lug nuts 75-110 (5-lug).', 'sourced', ['f66d']],
    ['Part numbers', 'Not sourced yet beyond the bearing stamping above.', 'missing', []],
  ],
  job: { where: 'Driveway job', level: 'Moderate', time: 'Not estimated yet',
    tools: ['Floor jack and two jack stands', 'Lug wrench', 'Pliers (cotter pin)', 'Brake spring tool', 'Hold-down spring tool or pliers', 'Brake adjusting spoon and a small screwdriver', 'Flare-nut (line) wrench', 'Seal driver or wood block', 'Wheel bearing grease', 'Brake cleaner, rags'],
    safety: ['Support the car on jack stands, never on the jack alone.', 'Brake dust: wet-clean it, never blow it out with compressed air or dry-brush it.', 'Keep grease and fluid off the linings.', 'Work one side at a time so the other side shows how the springs, cable and lever go back.', 'After the job, test the self-adjuster by making several firm stops while backing up.'] },
};

/* ---------- part data, in teardown order ---------- */
export const PARTS = [
  { id: 'cap', name: 'Hub grease cap', qty: 1, cls: 'steel', step: 1, ex: [0, 0, 42], what: 'Pressed into the hub to keep grease in and dirt out.', check: 'Pry evenly around the lip. A dented cap lets dirt in.' },
  { id: 'cotter', name: 'Cotter pin', qty: 1, cls: 'steel', step: 2, ex: [0, 1.6, 39.5], what: 'Locks the spindle nut so it cannot back off.', check: 'Always fit a new one.' },
  { id: 'nut', name: 'Spindle (bearing adjusting) nut', qty: 1, cls: 'steel', step: 2, ex: [0, 0, 37.6], what: 'Sets wheel bearing preload.', check: 'Set it to the factory bearing adjustment, not by feel alone. Value not sourced yet.' },
  { id: 'washer', name: 'Spindle washer', qty: 1, cls: 'steel', step: 2, ex: [0, 0, 36], what: 'Keyed washer between the nut and the outer bearing.', check: 'Replace if the tang is worn or the face is scored.' },
  { id: 'obrg', name: 'Outer wheel bearing cone (tapered roller)', qty: 1, cls: 'steel', step: 3, ex: [0, 0, 33.5], what: 'Smaller tapered roller bearing at the outer end of the hub. Its cup stays pressed in the hub.', check: 'Clean and inspect rollers and cup: pitting, flaking or blue heat marks mean replace cone and cup as a set.' },
  { id: 'drum', name: 'Brake drum, 10 in', qty: 1, cls: 'iron', step: 4, ex: [0, 0, 29], what: 'Turns with the wheel. The shoes press outward against its inside face.', check: 'Measure the inside diameter against the limit cast on the drum. Look for scoring, hard spots and cracks.' },
  { id: 'hub', name: 'Front hub with wheel studs and bearing cups', qty: 1, cls: 'iron', step: 4, ex: [0, 0, 21.5], what: 'Carries both bearing cups and the wheel studs. Comes off with the drum.', check: 'Check studs for stretched threads and both cups for pitting.' },
  { id: 'ibrg', name: 'Inner wheel bearing cone (tapered roller)', qty: 1, cls: 'steel', step: 5, path: [[4, [0, 0, 21.5]], [5, [0, 0, 15.6]]], ex: [0, 0, 15.6], what: 'Larger tapered roller bearing at the inboard end of the hub.', check: 'Same checks as the outer bearing. Repack with wheel bearing grease.' },
  { id: 'seal', name: 'Grease seal', qty: 1, cls: 'rubber', step: 5, path: [[4, [0, 0, 21.5]], [5, [0, 0, 12.8]]], ex: [0, 0, 12.8], what: 'Keeps bearing grease from reaching the brake linings.', check: 'Always replace once removed. A leaking seal ruins linings.' },
  { id: 'rsprS', name: 'Shoe return spring, secondary (rear) shoe', qty: 1, cls: 'spring', step: 6, ex: [2.6, 4.2, 11.5], what: 'Pulls the rear shoe back onto the anchor pin when you let off the pedal.', check: 'Replace springs that are stretched, heat-discolored or have open coils.' },
  { id: 'rsprP', name: 'Shoe return spring, primary (front) shoe', qty: 1, cls: 'spring', step: 6, ex: [-2.6, 4.2, 11.5], what: 'Pulls the front shoe back onto the anchor pin.', check: 'Note which hole each spring hooks into before removing.' },
  { id: 'guide', name: 'Anchor pin shoe guide plate', qty: 1, cls: 'steel', step: 6, ex: [0, 2.9, 10], what: 'Keeps the upper shoe ends square to the anchor pin.', check: 'Must sit flat. A bent plate lets the shoes cock.' },
  { id: 'cable', name: 'Self-adjuster cable (eye and hook)', qty: 1, cls: 'steel', step: 7, ex: [3.4, 3.8, 14], what: 'Eye sits on the anchor pin under the return springs. The hook end pulls the adjusting lever.', check: 'Replace a frayed or stretched cable. Cables are known to snap.' },
  { id: 'cguide', name: 'Self-adjuster cable guide', qty: 1, cls: 'steel', step: 7, ex: [6.2, 1.4, 12], what: 'Half-moon guide in the secondary shoe web that the cable wraps around.', check: 'Groove must be smooth. A worn guide lets the cable slip off.' },
  { id: 'lever', name: 'Self-adjuster adjusting lever', qty: 1, cls: 'steel', step: 7, ex: [3, -5.4, 13], what: 'Pivots on the secondary shoe. When the cable pulls it, its tip turns the star wheel one notch.', check: 'The tip must sit on the star wheel teeth. Driver and passenger levers are different.' },
  { id: 'hdcup', name: 'Hold-down cup', qty: 2, cls: 'steel', step: 8, ex: [0, 0, 14], what: 'Retainer that locks onto the hold-down pin.', check: 'Press and turn a quarter turn to release.' },
  { id: 'hdspr', name: 'Hold-down spring', qty: 2, cls: 'spring', step: 8, ex: [0, 0, 12.2], what: 'Holds each shoe flat against the backing plate.', check: 'Replace with the shoes.' },
  { id: 'hdpin', name: 'Hold-down pin', qty: 2, cls: 'steel', step: 8, ex: [0, 0, -4.5], what: 'Passes through the backing plate and the shoe web.', check: 'Comes out the back once the cup is off.' },
  { id: 'shoeP', name: 'Primary (front) shoe, shorter lining', qty: 1, cls: 'lining', step: 9, ex: [-3.4, 0, 8], what: 'Faces the front of the car. It drags the rear shoe into the drum (the "servo" action).', check: 'Shorter lining goes to the front. Swapping primary and secondary is the classic mistake.' },
  { id: 'shoeS', name: 'Secondary (rear) shoe, longer lining', qty: 1, cls: 'lining', step: 9, ex: [3.4, 0, 8], what: 'Does most of the stopping work. Carries the cable guide and the adjusting lever.', check: 'Replace shoes in axle sets, both sides together.' },
  { id: 'adjspr', name: 'Adjusting screw spring', qty: 1, cls: 'spring', step: 9, ex: [0, -2.2, 11], what: 'Holds the lower shoe ends against the adjuster.', check: 'Hook it before fitting the shoes.' },
  { id: 'adj', name: 'Adjusting screw, pivot nut and socket (star wheel)', qty: 1, cls: 'steel', step: 9, ex: [0, -4, 9.5], what: 'Turning the star wheel spreads the lower shoe ends to take up lining wear.', check: 'Clean and grease the threads. The screws are left- and right-hand threaded by side; do not swap them.' },
  { id: 'links', name: 'Wheel cylinder links', qty: 2, cls: 'steel', step: 9, ex: [0, 3.6, 6.5], what: 'Short pushrods from the cylinder pistons to the shoe webs.', check: 'Make sure each seats in its boot and shoe notch.' },
  { id: 'wcyl', name: 'Wheel cylinder', qty: 1, cls: 'iron', step: 10, ex: [0, 3.6, 4.2], what: 'Fluid pressure pushes its two pistons out, which push the shoes into the drum.', check: 'Peel back a boot: any fluid behind it means rebuild or replace.' },
  { id: 'wcbolt', name: 'Wheel cylinder bolts', qty: 2, cls: 'steel', step: 10, ex: [0, 0, -4.5], what: 'Hold the cylinder to the backing plate from behind.', check: 'Use a flare-nut wrench on the brake line first and cap it.' },
  { id: 'wcboot', name: 'Wheel cylinder boot', qty: 2, cls: 'rubber', step: 11, rideStep: 10, ex: [0, 3.6, 4.2], what: 'Dust boot over each end of the cylinder.', check: 'Part of a rebuild kit.' },
  { id: 'wcpist', name: 'Wheel cylinder piston', qty: 2, cls: 'steel', step: 11, rideStep: 10, ex: [0, 3.6, 4.2], what: 'Pushed outward by fluid pressure.', check: 'Pitting or corrosion means replace.' },
  { id: 'wccup', name: 'Wheel cylinder cup', qty: 2, cls: 'rubber', step: 11, rideStep: 10, ex: [0, 3.6, 4.2], what: 'Rubber seal that holds pressure behind each piston.', check: 'Always replace when rebuilding. Hone or replace a pitted bore.' },
  { id: 'wcspr', name: 'Wheel cylinder spring', qty: 1, cls: 'spring', step: 11, rideStep: 10, ex: [0, 3.6, 4.2], what: 'Keeps the cups seated against the pistons.', check: 'Comes in most rebuild kits.' },
  { id: 'bleed', name: 'Bleeder screw', qty: 1, cls: 'steel', step: 11, rideStep: 10, ex: [0, 3.6, 4.2], what: 'Opened to bleed air from the system after any repair.', check: 'Soak with penetrant first. They snap easily.' },
  { id: 'anchor', name: 'Anchor pin', qty: 1, cls: 'steel', step: 12, ex: [0, 0, -7], what: 'Fixed post the shoes bear against when braking. Also holds the cable eye.', check: 'Check it is tight and not grooved.' },
  { id: 'bplate', name: 'Backing plate', qty: 1, cls: 'iron', step: 12, ex: [0, 0, -7], what: 'Mounts the whole brake to the spindle.', check: 'Only remove to replace it. File grooved shoe ledges smooth and grease them lightly.' },
];

export const STEPS = [
  { t: 'Assembled', d: 'Front brake as it sits on the spindle with the wheel removed. Raise the car, set it on jack stands, and pull the wheel first.' },
  { t: 'Remove the grease cap', d: 'Pry the cap off evenly around its lip.' },
  { t: 'Remove cotter pin, nut and washer', d: 'Straighten and pull the cotter pin, unscrew the spindle nut and slide off the washer.' },
  { t: 'Remove the outer bearing', d: 'Rock the drum slightly and catch the outer bearing cone as it slides forward.' },
  { t: 'Pull the hub and drum', d: 'Slide the hub and drum off together. If a worn drum catches the shoes, back off the star wheel: hold the adjusting lever off it with a small screwdriver through the backing plate slot, then turn the star with a brake spoon.' },
  { t: 'Remove the seal and inner bearing', d: 'Drive the grease seal out from the outboard side and lift out the inner bearing cone. Leave the cups in the hub unless they are being replaced.' },
  { t: 'Unhook the return springs', d: 'Photograph the brake first. Use a brake spring tool to unhook both return springs from the anchor pin, then lift off the shoe guide plate.' },
  { t: 'Remove the self-adjuster', d: 'Lift the cable eye off the anchor pin, unhook the cable from the adjusting lever, take the cable guide out of the secondary shoe, and remove the lever.' },
  { t: 'Remove the hold-downs', d: 'Hold the pin from behind, press the cup and turn it a quarter turn. Remove cups, springs and pins.' },
  { t: 'Remove the shoes and adjuster', d: 'Spread the shoe tops off the anchor and lift both shoes away with the adjusting screw and its spring. Collect the two links.' },
  { t: 'Remove the wheel cylinder', d: 'Loosen the brake line with a flare-nut wrench and cap it. Remove the bolts from behind the backing plate.' },
  { t: 'Rebuild the wheel cylinder', d: 'Pull the boots, pistons, cups and spring. Inspect the bore. Fit a rebuild kit or replace the cylinder.' },
  { t: 'Backing plate (only if replacing)', d: 'Leave the backing plate and anchor pin on the spindle unless they are damaged.' },
];

/* ---------- geometry (inches) ----------
   Built in the same frame as plates/brakes-front.js: spindle axis +z (outboard), +y up, -x toward the front of the car.
   The shoe-plane parts are laid out on an 11 in reference and scaled in x and y by K = drum radius / 5.5,
   so the drum, linings and backing plate land on the sourced drum size. Shoe width W sets every z depth. */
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
const flat = (pts, d, bev = .02) => { // extruded flat plate from an [x,y] outline, centered on z = 0
  const s = new THREE.Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: !!bev, bevelThickness: bev, bevelSize: bev, bevelSegments: 1 }); g.translate(0, 0, -d / 2); return g;
};
const LZp = (pts, m, seg = 64) => { const o = mesh(lathe(pts, seg), m); o.rotation.x = Math.PI / 2; return o; }; // profile [r, z]
const cylZ = (r, z0, z1, m, seg = 32) => { const o = mesh(new THREE.CylinderGeometry(r, r, z1 - z0, seg), m); o.rotation.x = Math.PI / 2; o.position.z = (z0 + z1) / 2; return o; };
const cylX = (r, x0, x1, m, seg = 32) => { const o = mesh(new THREE.CylinderGeometry(r, r, x1 - x0, seg), m); o.rotation.z = Math.PI / 2; o.position.x = (x0 + x1) / 2; return o; };
const D = Math.PI / 180;

/* tapered roller bearing cone: inner ring with a tapered raceway and a rib, plus a ring of tapered rollers.
   big = +1 puts the large end of the rollers outboard (+z), -1 inboard. The cup (outer race) is pressed into the hub and drawn with it. */
function taperCone(ri, ro, w, big, m) {
  const g = new THREE.Group(), span = ro - ri, rs = ri + span * .16, rl = ri + span * .34, rbS = span * .11, rbL = span * .15, len = w * .78;
  const s = z => z * big;
  g.add(LZp([[ri, s(-w / 2)], [rs, s(-w / 2)], [rs, s(-w / 2 + .05)], [rl, s(w / 2 - .12)], [rl + rbL * 1.3, s(w / 2 - .12)], [rl + rbL * 1.3, s(w / 2)], [ri, s(w / 2)], [ri, s(-w / 2)]], m.steel, 48));
  const n = Math.max(12, Math.round((rs + rl) * 9)), rmS = rs + rbS, rmL = rl + rbL;
  const geo = new THREE.CylinderGeometry(rbL, rbS, len, 14); // +y end is the large end
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2, c = Math.cos(a), si = Math.sin(a);
    const dir = V(c * (rmL - rmS), si * (rmL - rmS), len * big).normalize();
    const r = mesh(geo, m.chrome); r.quaternion.setFromUnitVectors(V(0, 1, 0), dir);
    r.position.set(c * (rmS + rmL) / 2, si * (rmS + rmL) / 2, s(-.03)); g.add(r);
  }
  // pressed-steel cage band over the rollers
  g.add(LZp([[rmS + rbS * .7, s(-len / 2 + .02)], [rmS + rbS * 1.05, s(-len / 2 + .02)], [rmL + rbL * 1.05, s(len / 2 - .06)], [rmL + rbL * .7, s(len / 2 - .06)], [rmS + rbS * .7, s(-len / 2 + .02)]], m.steel, 48));
  g.userData.race = [rmS + rbS, rmL + rbL];
  return g;
}

export function buildDrum(mats) {
  const m = mats, { R, W, studs, bc, flangeR } = CFG;
  const K = R / 5.5, WZ = .05 + W / 2, dz = W - 2; // WZ: mid-plane of the shoe web; dz: how far the hub stack moves out vs. a 2 in shoe
  const G = {};
  const add = (id, ...objs) => { const g = G[id] || (G[id] = new THREE.Group()); objs.forEach(o => g.add(o)); return g; };

  /* backing plate: dished steel stamping with a curled lip, an embossed ring and six shoe ledges */
  add('bplate', LZp([[1.35, -.06], [3.0, -.06], [3.2, .12], [3.7, .12], [3.9, -.06], [5.35, -.06], [5.62, .1], [5.78, .5], [5.78, .62], [5.68, .62], [5.68, .52], [5.54, .18], [5.3, .06], [3.86, .06], [3.66, .24], [3.24, .24], [3.04, .06], [1.35, .06], [1.35, -.06]], m.iron, 96));
  for (const a of [35, -35, 145, 215, 180, 0]) { const r = 4.85; const b = mesh(new THREE.BoxGeometry(.5, .5, .22), m.iron); b.position.set(Math.cos(a * D) * r, Math.sin(a * D) * r, .14); b.rotation.z = a * D; add('bplate', b); }
  { const slot = mesh(new THREE.BoxGeometry(.9, .32, .03), m.dark || m.rubber); slot.position.set(0, -4.65, -.05); add('bplate', slot); }
  for (const a of [40, 140, 220, 320]) { const b = grp(cylZ(.2, -.7, .05, m.steel, 16), (() => { const h = mesh(hexGeo(.56, .3), m.steel); h.rotation.x = Math.PI / 2; h.position.z = -.75; return h; })()); b.position.set(Math.cos(a * D) * 2.35, Math.sin(a * D) * 2.35, 0); add('bplate', b); }
  add('anchor', grp(cylZ(.38, -.55, WZ + .75, m.steel), cylZ(.5, WZ + .55, WZ + .75, m.steel), (() => { const n = mesh(hexGeo(1.0, .4), m.steel); n.rotation.x = Math.PI / 2; n.position.z = -.5; return n; })()));
  G.anchor.position.set(0, 4.65, 0);

  /* wheel cylinder (body + internals), axis x */
  const WC = V(0, 3.45, WZ - .1);
  { const body = grp(cylX(.56, -1.35, 1.35, m.iron, 32), (() => { const b = mesh(new THREE.BoxGeometry(1.5, .9, .5), m.iron); b.position.set(0, 0, -.6); return b; })(),
      (() => { const b = cylZ(.22, -WC.z, -.6, m.iron); b.position.y = -.1; return b; })());
    for (const sx of [-1, 1]) body.add(cylX(.62, sx * 1.35 - .08, sx * 1.35 + .08, m.iron));
    add('wcyl', body); }
  add('bleed', (() => { const g = grp(); const s = mesh(new THREE.CylinderGeometry(.13, .13, .75, 16), m.steel); s.position.y = .35; const h = mesh(hexGeo(.3, .2), m.steel); h.position.y = .55; g.add(s, h); g.position.set(.45, .45, 0); g.rotation.z = -.35; return g; })());
  { const prof = [[0, 0], [.48, 0], [.48, .08], [.56, .14], [.42, .26], [.54, .36], [.38, .48], [.48, .58], [.26, .7], [.26, .78], [0, .78]];
    for (const sx of [-1, 1]) { const b = mesh(lathe(prof, 40), m.rubber); b.rotation.z = -sx * Math.PI / 2; b.position.x = sx * 1.32; add('wcboot', b); } }
  for (const sx of [-1, 1]) { const p = grp(cylX(.5, -.32, .32, m.steel), cylX(.2, sx > 0 ? .32 : -.42, sx > 0 ? .42 : -.32, m.steel)); p.position.x = sx * 1.0; add('wcpist', p);
    const c = mesh(lathe([[0, 0], [.48, 0], [.5, .22], [.42, .22], [.4, .06], [0, .06]], 40), m.rubber); c.rotation.z = sx * Math.PI / 2; c.position.x = sx * .62; add('wccup', c); }
  add('wcspr', coil(V(-.6, 0, 0), V(.6, 0, 0), .26, 6, .035, m.spring));
  for (const id of ['wcyl', 'bleed', 'wcboot', 'wcpist', 'wccup', 'wcspr']) G[id].position.copy(WC);
  for (const sx of [-1, 1]) { const l = cylX(.12, 0, 1.0, m.steel, 12); l.position.set(sx * 1.95, 3.55, WC.z); l.rotation.z = Math.PI / 2 + sx * .18; add('links', l); }
  for (const sx of [-1, 1]) { const b = grp(cylZ(.18, -.5, .25, m.steel, 16), (() => { const h = mesh(hexGeo(.5, .3), m.steel); h.rotation.x = Math.PI / 2; h.position.z = -.6; return h; })()); b.position.set(sx * .55, 3.35, 0); add('wcbolt', b); }

  /* shoes: web + table + bonded lining. secondary on +x (rear), primary on -x (front). Table and lining run the full shoe width W */
  const shoe = (id, a0, a1, l0, l1) => {
    const g = new THREE.Group();
    const web = mesh(sector(4.2, 5.24, a0 * D, a1 * D, .2), m.steel); web.position.z = WZ; g.add(web);
    g.add(mesh(shell(5.24, 5.33, a0 * D, a1 * D, .05, W + .05), m.steel));
    g.add(mesh(shell(5.33, 5.49, l0 * D, l1 * D, .08, W + .02), m.lining));
    add(id, g);
  };
  shoe('shoeS', -72, 84, -66, 74);
  shoe('shoeP', 96, 252, 130, 230);

  /* return springs: anchor pin to a hole near each shoe top */
  const AP = V(0, 4.65, WZ + .5);
  add('rsprS', coil(V(2.3, 4.15, WZ + .5), AP, .2, 11, .055, m.spring, .25));
  add('rsprP', coil(V(-2.3, 4.15, WZ + .5), AP, .2, 11, .055, m.spring, .25));
  { const s = new THREE.Shape(); rrect(2.2, 1.1, .5, 6).forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); const h = new THREE.Path(); h.absarc(0, 0, .4, 0, Math.PI * 2, true); s.holes.push(h);
    const gp = mesh(new THREE.ExtrudeGeometry(s, { depth: .07, bevelEnabled: false }), m.steel); gp.position.set(0, 4.65, WZ + .2); add('guide', gp); }

  /* self-adjuster: the cable eye sits on the anchor pin, the cable runs over a guide on the secondary shoe web
     and down to the adjusting lever, whose tip rests on the star wheel */
  const CZ = WZ + .32;
  { const eye = new THREE.Mesh(new THREE.TorusGeometry(.48, .07, 10, 28), m.steel); eye.position.set(0, 4.65, WZ + .36);
    const P = (a, r = 4.35) => V(Math.cos(a * D) * r, Math.sin(a * D) * r, CZ);
    const cab = tubeMesh([V(.42, 4.4, CZ), V(1.6, 3.95, CZ), V(2.85, 3.0, CZ), P(30), P(18), P(8), V(4.25, -.3, CZ), V(3.95, -1.4, CZ), V(3.45, -2.3, CZ), V(2.9, -2.85, CZ)], .05, m.steel, 8, .4);
    const hook = tubeMesh([V(2.9, -2.85, CZ), V(2.8, -3.15, CZ + .15), V(2.62, -3.3, WZ + .62), V(2.5, -3.2, WZ + .72)], .07, m.steel, 8);
    add('cable', eye, cab, hook); }
  { const arc = (r, a0, a1, n = 9) => [...Array(n)].map((_, i) => { const a = (a0 + (a1 - a0) * i / (n - 1)) * D; return [Math.cos(a) * r, Math.sin(a) * r]; });
    const gd = mesh(flat([...arc(4.22, 6, 32), ...arc(4.8, 32, 6)], .1, .015), m.steel); gd.position.z = WZ + .16;
    const lip = mesh(shell(4.2, 4.28, 6 * D, 32 * D, WZ + .12, CZ + .12, 12), m.steel);
    add('cguide', gd, lip); }
  { const lev = mesh(flat([[2.65, -3.05], [2.95, -3.35], [2.2, -4.3], [.95, -5.05], [-.25, -5.28], [-.55, -5.12], [-.35, -4.96], [.85, -4.75], [2.0, -4.0]], .1, .015), m.steel); lev.position.z = WZ + .78;
    const tab = mesh(new THREE.BoxGeometry(.22, .12, .4), m.steel); tab.position.set(-.42, -5.12, WZ + .6);
    const piv = cylZ(.16, WZ + .1, WZ + .86, m.steel, 14); piv.position.x = 2.62; piv.position.y = -3.6;
    add('lever', lev, tab, piv); }

  /* hold-downs at the middle of each shoe */
  for (const sx of [-1, 1]) {
    const p = V(sx * 4.72, 0, 0);
    const pin = grp(cylZ(.07, -.2, WZ + .8, m.steel, 10), cylZ(.25, -.28, -.2, m.steel, 20)); pin.position.copy(p); add('hdpin', pin);
    const spr = coil(V(0, 0, WZ + .13), V(0, 0, WZ + .63), .26, 4, .05, m.spring); spr.position.copy(p); add('hdspr', spr);
    const cup = mesh(lathe([[.1, 0], [.34, 0], [.38, .08], [.38, .14], [.3, .14], [.3, .06], [.1, .06]], 32), m.steel); cup.rotation.x = -Math.PI / 2; cup.position.set(p.x, p.y, WZ + .65); add('hdcup', cup);
  }

  /* star adjuster at the bottom between the shoe ends: pivot nut, screw with star wheel, socket */
  { const g = new THREE.Group(); g.position.set(0, -4.7, WZ);
    g.add(cylX(.3, -1.45, -.55, m.steel, 20));
    const slotL = mesh(new THREE.BoxGeometry(.25, .7, .12), m.steel); slotL.position.x = -1.5; g.add(slotL);
    const star = mesh(gearGeo(.6, 18, .28, .2), m.steel); star.rotation.y = Math.PI / 2; star.position.x = -.42; g.add(star);
    g.add(cylX(.18, -.3, .95, m.steel, 16)); g.add(cylX(.3, .7, 1.45, m.steel, 6));
    const slotR = mesh(new THREE.BoxGeometry(.25, .7, .12), m.steel); slotR.position.x = 1.5; g.add(slotR);
    add('adj', g); }
  add('adjspr', coil(V(-1.95, -4.05, WZ + .45), V(1.95, -4.05, WZ + .45), .17, 14, .05, m.spring, .25));

  /* everything above lives in the shoe plane: scale it to the sourced drum size */
  const plane = ['bplate', 'anchor', 'wcyl', 'bleed', 'wcboot', 'wcpist', 'wccup', 'wcspr', 'links', 'wcbolt', 'shoeS', 'shoeP', 'rsprS', 'rsprP', 'guide', 'cable', 'cguide', 'lever', 'hdpin', 'hdspr', 'hdcup', 'adj', 'adjspr'];
  for (const id of plane) { const g = G[id]; g.scale.set(K, K, 1); g.position.x *= K; g.position.y *= K; }

  /* hub: bearing barrel with pressed-in cups, flange, studs on the bolt circle */
  const z = v => v + dz;
  const hub = add('hub', LZp([[1.25, z(-1.5)], [1.62, z(-1.5)], [1.7, z(-.3)], [1.75, z(1.85)], [flangeR, z(1.95)], [flangeR + .05, z(2.25)], [1.6, z(2.35)], [1.35, z(3.1)], [1.3, z(3.35)], [1.12, z(3.35)], [1.12, z(2.6)], [.9, z(2.5)], [.9, z(-.6)], [1.62, z(-.7)], [1.62, z(-.75)], [1.25, z(-.75)], [1.25, z(-1.5)]], m.iron, 72));
  for (let i = 0; i < studs; i++) { const a = i / studs * Math.PI * 2 + Math.PI / 2; const s = grp(cylZ(.25, z(1.9), z(3.4) + .4, m.steel, 16), cylZ(.32, z(1.9), z(2.05), m.steel, 16)); s.position.set(Math.cos(a) * bc / 2, Math.sin(a) * bc / 2, 0); hub.add(s); }

  /* drum: braking surface of radius R and depth to clear a W wide shoe, ribbed outside, web over the hub flange */
  const dw = W + .3; // inside depth of the braking surface
  add('drum', LZp([[R, -.05], [R + .72, -.05], [R + .78, .2], [R + .6, .45], [R + .55, .9], [R + .65, 1.05], [R + .55, 1.2], [R + .55, dw * .55], [R + .65, dw * .55 + .15], [R + .55, dw * .55 + .3], [R + .5, dw], [R + .3, dw + .25], [2.05, dw + .25], [2.05, dw], [R - .2, dw], [R, dw - .15], [R, -.05]], m.iron, 128));
  G.drum.position.z = 0;

  /* bearings: tapered roller cones. Cups are pressed into the hub bores */
  const ib = taperCone(.62, 1.6, .7, -1, m), ob = taperCone(.45, 1.12, .55, 1, m);
  ib.position.z = z(-1.12); ob.position.z = z(2.96); add('ibrg', ib); add('obrg', ob);
  for (const [b, w, big, ro] of [[ib, .7, -1, 1.62], [ob, .55, 1, 1.12]]) {
    const [rS, rL] = b.userData.race, zc = b.position.z, s = v => zc + v * big;
    hub.add(LZp([[rS, s(-w / 2 + .04)], [ro, s(-w / 2 + .04)], [ro, s(w / 2 - .02)], [rL, s(w / 2 - .02)], [rS, s(-w / 2 + .04)]], m.steel, 48));
  }
  add('seal', LZp([[.66, z(-1.85)], [1.6, z(-1.85)], [1.6, z(-1.5)], [1.45, z(-1.5)], [1.45, z(-1.72)], [.95, z(-1.72)], [.72, z(-1.55)], [.66, z(-1.6)], [.66, z(-1.85)]], m.rubber, 48));
  add('washer', LZp([[.46, z(3.42)], [1.1, z(3.42)], [1.1, z(3.54)], [.46, z(3.54)], [.46, z(3.42)]], m.steel, 40));
  { const g = new THREE.Group(); const h = mesh(hexGeo(1.12, .36), m.steel); h.rotation.x = Math.PI / 2; h.position.z = z(3.75); g.add(h);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; const c = mesh(sector(.46, .62, a + .2, a + Math.PI / 3 - .2, .2), m.steel); c.position.z = z(4.03); g.add(c); }
    add('nut', g); }
  { const g = new THREE.Group();
    g.add(tubeMesh([V(0, -.75, z(4.06)), V(0, .75, z(4.06)), V(.15, .95, z(4.06)), V(.3, .75, z(4.06)), V(.3, .4, z(4.06))], .055, m.steel, 6, .2));
    g.add(tubeMesh([V(0, .75, z(4.12)), V(.05, -.75, z(4.12))], .055, m.steel, 6));
    add('cotter', g); }
  add('cap', LZp([[1.12, z(3.3)], [1.24, z(3.3)], [1.28, z(3.55)], [1.17, z(3.62)], [1.17, z(4.3)], [1.0, z(4.55)], [0, z(4.6)], [0, z(4.5)], [.95, z(4.45)], [1.07, z(4.25)], [1.07, z(3.62)], [1.12, z(3.3)]], m.steel, 48));

  /* context: spindle and the stub of the steering knuckle (not removed, drawn ghosted) */
  const ctx = new THREE.Group();
  ctx.add(LZp([[0, -3.2], [1.4, -3.2], [1.4, -2.2], [.95, -2.0], [.66, -1.7], [.62, z(.8)], [.45, z(2.6)], [.42, z(4.4)], [0, z(4.4)]], m.ghost, 48));
  const knuckle = mesh(new THREE.BoxGeometry(2.4, 5.5, 1.2), m.ghost); knuckle.position.set(0, 0, -3.8); ctx.add(knuckle);
  return { G, ctx };
}

const SUBX = { wcboot: 2.6, wcpist: 1.6, wccup: .9 };
export default {
  PLATE, PARTS, STEPS, SOURCES, build: buildDrum,
  view: { center: [0, 1.5, 15], dir: [1, .55, .72] },
  mainAxis: [[0, 0, 0], [0, 0, 40]],
  showAt0: ['drum', 'hub', 'cap', 'bplate'],
  axes: [{ a: [0, 0, -11], b: [0, 0, 47] }, { a: [-5, CFG.R / 5.5 * 3.45, CFG.W / 2 - .05], b: [5, CFG.R / 5.5 * 3.45, CFG.W / 2 - .05], from: 11, follow: 'wcyl' }],
  // wheel cylinder rebuild: boots, pistons and cups slide out both ends, spring drops, bleeder lifts
  kid: (id, home, s) => s >= 11 && SUBX[id] ? [Math.sign(home.x) * SUBX[id], 0, 0] : null,
  extra: (id, s) => s >= 11 ? (id === 'wcspr' ? [0, -2.2, 0] : id === 'bleed' ? [0, 2, 0] : null) : null,
};
