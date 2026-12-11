/* Dual-reservoir (tandem, two-circuit) brake master cylinder, 1967 on. One module, three variants: variant('gm' | 'ford' | 'mopar').
   Geometry is in inches. The bore axis is +z (toward the open, push-rod end at the firewall), +y up, outlets on +x (drawn side; real port side varies).
   Bore drawn at the sourced 1 in (drum) size. Every other dimension is drawn in proportion and marked so in drawingNote.
   GM teardown, check-valve layout and torques: 1968 Buick chassis service manual (GM Delco Moraine / Bendix unit).
   Ford teardown, layout and hone limit: 1967 Thunderbird shop manual, Group 2.
   Mopar: restorer and reproduction-part sources only; the internal teardown is the general tandem layout and is marked draft. */
import * as THREE from 'three';
import { V, lathe, coil, tubeMesh, hexGeo, mesh, rrect } from '../core.js';

/* ---------- sources ---------- */
const SRC = {
  c1: { id: 'c1', t: 'NHTSA report DOT HS 806 359: evaluation of FMVSS 105, hydraulic brake systems', u: 'https://crashstats.nhtsa.dot.gov/Api/Public/ViewPublication/806359', what: 'FMVSS 105 requires a dual braking system. The first version, 105-68, took effect January 1, 1968. "All domestic passenger cars had dual master cylinders by the 1967 model year, some as early as 1962."' },
  c2: { id: 'c2', t: 'The Truth About Cars: dual-circuit brakes for the A100 (2011)', u: 'https://www.thetruthaboutcars.com/2011/03/buying-into-nanny-state-safety-diktats-dual-circuit-brakes-for-the-a100/?print=1', what: '"For the 1967 model year, cars and light trucks sold in the United States were required to have a dual-circuit brake system." Names no rule.' },
  g1: { id: 'g1', t: '1968 Buick Chassis Service Manual, Section 5 brakes, para. 55-1 dual master cylinder (Team Buick)', u: 'https://www.teambuick.com/reference/library/68_chassis/files/50-a.pdf', what: 'GM factory manual. Delco Moraine and Bendix units. Two-letter ID stamp; secondary piston codes. Drum-only: a rubber check valve and spring under each outlet; front disc: rear outlet only. Teardown order (stop bolt, lock ring, primary, secondary; drill 13/64, tap 1/4-20 to pull the brass tube fitting inserts). Do not hone; max piston-to-bore clearance .0055 in. Piston extension screw 80-100 lb in; stop screw 33 lb in; mounting nuts 24 lb ft; push rod clevis nut 14 lb ft. New diaphragm and cover, beaded side to casting, push bail wire into place.' },
  g2: { id: 'g2', t: 'Chevrolet Service News 1967: dual main cylinder component replacement (Corvette Action Center)', u: 'https://corvetteactioncenter.com/tech/knowledgebase/print.php?id=30', what: '1967 Chevrolet passenger cars and light trucks use a dual main cylinder from Delco Moraine or Bendix. Bendix units have a secondary piston stop bolt on the bottom of the casting; Delco Moraine units do not (outside). Match the two-letter code on the closed end of the barrel; secondary pistons are coded by rings or grooves; primary pistons have a deep or shallow push rod socket.' },
  g3: { id: 'g3', t: "Eckler's: Nova drum brake master cylinder, 1967-1974", u: 'https://www.ecklers.com/nova-drum-brake-master-cylinder-front-1967-1974-85-297153-1.html', what: '1 in bore. Fits 1967-68 Chevy II and 1969-74 Nova, drum brakes.' },
  g4: { id: 'g4', t: "Eckler's: Nova OE-fit master cylinder, 1967-1972", u: 'https://www.ecklers.com/nova-oe-fit-master-cylinder-1967-1972-85-366514-1.html', what: '1.125 in bore, cast iron. 1967-68 Chevy II and 1969-72 Nova with disc brakes; not for 4-wheel drum.' },
  g5: { id: 'g5', t: 'OPGI CV10548: master cylinder, dual, 1967-72 Chevy (AC Delco)', u: 'https://opgi.com/brake-systems/master-cylinders-boosters/new-master-cylinders1/master-cylinder-dual-bolt-top-67-72-chevy-ac-delco-CV10548.html', what: 'Dual reservoir, 1 in bore. Fits 1967-72 Chevelle and El Camino. This service unit has a bolt-on lid, not the original bail cover.' },
  g6: { id: 'g6', t: 'OPGI CH27375: master cylinder, disc brake, 1-1/8 in bore', u: 'https://www.opgi.com/brake-systems/master-cylinders-boosters/master-cylinder-disc-brake-1969-77-CH27375.html', what: '1-1/8 in bore, disc brake, single-bail reservoir lid. Fits 1971-77 Chevelle and El Camino (disc), 1973-80 Blazer and C10/K10.' },
  g7: { id: 'g7', t: 'JEGS 555-631200: OE-style master cylinder, 1967-77 GM F-body', u: 'https://www.jegs.com/i/jegs-555-631200-o-e-style-replacement-brake-master-cylinder-for-select-1967-1977-gm-models', what: '1-1/8 in bore, disc front / drum rear, dual bail cap. Fits 1967-77 F-body (Camaro). Replaces GM casting 5463809.' },
  g8: { id: 'g8', t: 'CJ Pony Parts MC36239: master cylinder, dual bowl, power brakes, C10 1967-1970', u: 'https://www.cjponyparts.com/brake-master-cylinder-dual-bowl-power-brakes-chevrolet-c10/p/MC36239/', what: '1 in bore, dual bowl. 1967-70 Chevrolet C10 with power brakes.' },
  g9: { id: 'g9', t: 'H&H Classic Parts: 1967 Impala master cylinder', u: 'https://hhclassic.com/ag-1159143.1159161.1159619-1967-impala-master-cylinder.html', what: 'Separate drum-brake and disc-brake master cylinders listed for 1967-70 Impala, Caprice, Bel Air and Biscayne.' },
  g10: { id: 'g10', t: 'Camaro Research Group: master cylinder', u: 'https://camaros.org/mcyl.shtml', what: 'Bench bleeding ends with "install the cap and bails". A replacement must have the correct bore, outlet port location and size, and rear piston (push rod) hole depth. Refers to the GM chassis service manual for rebuilding.' },
  f1: { id: 'f1', t: '1967 Ford Thunderbird Shop Manual, Group 2 Brakes (Old Car Manual Project)', u: 'https://www.oldcarmanualproject.com/manuals/Ford/1967/TBird%20Shop/Group%202/index.htm', what: 'Ford factory manual. Fig. 1 and Fig. 20 (pages 2-8, 2-23): filler cap, retainer, primary and secondary reservoirs, primary and secondary piston assemblies and return springs, piston stop on the bottom, secondary outlet port on the bottom at the front, bleeder. Pages 2-23/24: teardown, do not take apart the primary piston assembly, do not remove the outlet tube seats, check valves and springs, clean in denatured alcohol. Page 2-26: master cylinder bore 1 in, maximum honed diameter 1.003 in; power unit push rod adjustment 0.980-0.995 in. Page 2-1: fluid within 1/4 to 1/2 in of the reservoir top.' },
  f2: { id: 'f2', t: 'Auto Krafters MC36251: master cylinder, 1 in bore', u: 'https://autokrafters.com/master-cylinder-1-inch-bore-1967-70-ford-fairlane-1968-71-torino-montego-1967-70-mustang-1965-66-galaxie-ltd-mc36251', what: 'Dual reservoir, 1 in bore, manual disc or drum brakes. Fits 1967-70 Fairlane, 1967-70 Mustang, 1968-71 Torino, 1967-71 Ranchero (also Mercury models).' },
  f3: { id: 'f3', t: "Mac's Antique Auto Parts 44-42484: 1967-1972 Mustang dual bowl master cylinder, power disc", u: 'https://www.macsautoparts.com/1967-1972-mustang-dual-bowl-master-cylinder-for-power-disc-brakes-44-42484-1.html', what: 'Dual bowl, power disc brakes, 1967-72 Mustang. Legacy number C8ZZ-2140-A.' },
  m1: { id: 'm1', t: 'Mopar Connection Magazine: master cylinder, lines and hoses install, part 1 (1968 Road Runner)', u: 'https://moparconnectionmagazine.com/gallery-master-cylinder-brake-lines-hoses-park-brake-cable-installation-part-1/', what: 'Bendix-style drum brake master cylinder, a reproduction of Chrysler 2660809 with a 1 in bore, 9/16-20 and 1/2-20 inverted flare ports, internal residual pressure valves, a piston stop and the "S-clamp lid". Mounts to the firewall on studs that reach into the car (B-body, manual brakes).' },
  m2: { id: 'm2', t: 'Roseville Moparts MC1323: manual drum / power drum master cylinder', u: 'https://www.rosevillemoparts.com/product/66-72-b-70-74-e-body-manual-drum-drum-power-drum-master-cylinder/', what: '1 in bore, dual bowl, internal residual valves, drum/drum only, manual or power. Lists A, B and E-body cars including Dart, Coronet, Charger and Challenger (title: 66-72 B, 70-74 E body). Cast iron, 8 in long, 5 in high, 3-3/8 in mounting hole centers.' },
  m3: { id: 'm3', t: 'Mancini Racing MBMMC5621: Bendix-style master cylinder', u: 'https://manciniracing.com/mbmmomacy.html', what: 'Near copy of Chrysler 2225621. 1.125 in bore, internal 10 lb residual valve for the rear brakes, 9/16-20 and 1/2-20 inverted flare ports, 4 mounting bolts. Described for disc applications (title says disc/drum).' },
  m4: { id: 'm4', t: 'Mopar Connection Magazine: classic Mopar brake restoration guide (1966-70 B-body)', u: 'https://moparconnectionmagazine.com/?p=13099', what: 'Early cars may have a single reservoir; later ones are dual. The pedal push rod is held in by an O-ring. Front disc cars need a different master cylinder and distribution block. Check the bore for pitting and ridges; hone a good bore; an original can be sleeved.' },
  m5: { id: 'm5', t: 'Chrysler 1967 Dual Hydraulic Brakes, Master Technicians Service Conference session 232 (Imperial Club)', u: 'https://web.imperialclub.info/Repair/Lit/Master/232/back.htm', what: 'Contents only were read: tandem master cylinder hydraulics, residual pressure, compensating ports, residual valve servicing, piston retainers. Not transcribed yet.' },
};
const pick = ids => ids.map(i => SRC[i]);

/* ---------- variant settings ---------- */
const CFG = {
  gm: {
    src: ['c1', 'c2', 'g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7', 'g8', 'g9', 'g10'],
    sub: 'GM 1967 on · cast-iron tandem, two bail-wire cover (Delco Moraine shown) · 1 in drum bore drawn',
    vehicle: 'GM cars and light trucks, 1967 on',
    zDiv: -.95, retainer: 'gm', stop: 'inside', bleed: false, secOut: 'side', mounts: 2, diaphragm: true,
    names: { ret: 'Cover bail wires', cover: 'Reservoir cover', gask: 'Cover diaphragm', stop: 'Secondary piston stop bolt', snap: 'Lock ring', seats: 'Brass tube fitting inserts', valves: 'Residual check valves and springs' },
  },
  ford: {
    src: ['c1', 'c2', 'f1', 'f2', 'f3'],
    sub: 'Ford 1967 on · cast-iron tandem, single wire retainer · 1 in bore (1967 Thunderbird manual)',
    vehicle: 'Ford cars, 1967 on',
    zDiv: -1.55, retainer: 'ford', stop: 'bottom', bleed: true, secOut: 'down', mounts: 2, diaphragm: false,
    names: { ret: 'Filler cap retainer', cover: 'Filler cap (cover)', gask: 'Filler cap gasket', stop: 'Secondary piston stop bolt', snap: 'Snap ring', seats: 'Outlet tube seats', valves: 'Outlet check valves and springs' },
  },
  mopar: {
    src: ['c1', 'c2', 'm1', 'm2', 'm3', 'm4', 'm5'],
    sub: 'Chrysler 1967 on · Bendix-style cast-iron tandem, spring-clamp lid · 1 in drum bore',
    vehicle: 'Dodge and Plymouth A, B and E-body cars, 1967 on',
    zDiv: -.95, retainer: 'mopar', stop: 'bottom', bleed: false, secOut: 'side', mounts: 4, diaphragm: false,
    names: { ret: 'Lid clamp', cover: 'Reservoir lid', gask: 'Lid gasket', stop: 'Piston stop', snap: 'Piston retainer (snap ring)', seats: 'Outlet tube seats', valves: 'Residual pressure valves and springs' },
  },
};

const YEAR_FACT = ['Dual brakes and 1967', 'Every US-built car had a dual master cylinder by the 1967 model year. The federal standard that requires a dual system, FMVSS 105, took effect January 1, 1968. Some sources say 1967 cars were already required to have it.', 'sourced', ['c1', 'c2']];

const JOB = (extraTools = [], extraSafety = []) => ({
  where: 'Driveway job (removal) plus bench work', level: 'Moderate', time: 'Not estimated yet',
  tools: ['Flare-nut (line) wrenches', 'Socket set', 'Snap ring pliers', 'Bench vise with soft jaws', 'Bench bleeding kit (two return tubes)', 'Fresh brake fluid (sealed bottle)', 'Lint-free rags, rubber gloves, safety glasses', ...extraTools],
  safety: ['Brake fluid lifts paint: cover the fender and rinse spills with water right away.', 'Never mix silicone (DOT 5) fluid with glycol (DOT 3/4) fluid.', 'Keep oil, gasoline and kerosene away from the rubber parts. They swell the seals.', 'Bench-bleed the cylinder before fitting it, then bleed all four wheels.', 'A dual system still loses half its brakes if one circuit leaks. Watch the brake warning lamp and test the pedal before driving.', ...extraSafety],
});

/* ---------- plate text per variant ---------- */
function plateText(k) {
  const c = CFG[k];
  const common = {
    title: 'Dual brake master cylinder', plate: 'Plate 5-9', section: 'Brakes', drawnTo: '1 in bore', status: 'draft', vehicle: c.vehicle, sub: c.sub,
  };
  if (k === 'gm') return { ...common,
    drawingNote: 'Drawing: the bore is drawn to the sourced 1 in drum size. Casting shape, reservoir split, port positions and every other dimension are in proportion, not measured. The parts and teardown follow the 1968 Buick chassis manual for the GM Delco Moraine and Bendix units; the Chevrolet manual has not been read yet. The stop bolt is drawn in the Delco position, inside the front reservoir.',
    partNote: 'Names and order follow the 1968 Buick chassis manual (GM). GM part numbers are not listed until sourced; match the two-letter code on the barrel.',
    facts: [
      ['Type', 'Tandem master cylinder: two pistons in one bore, two reservoirs, two separate brake circuits. Built by Delco Moraine or Bendix.', 'sourced', ['g1', 'g2']],
      YEAR_FACT,
      ['Bore', '1 in on the drum-brake units listed (Chevy II/Nova 1967-74, Chevelle and El Camino 1967-72, C10 1967-70 power). 1-1/8 in on front-disc units (Camaro, Nova 1967-72, Chevelle 1971 on, 1973 on trucks).', 'sourced', ['g3', 'g4', 'g5', 'g6', 'g7', 'g8']],
      ['Identification', 'Two letters stamped on the closed end of the barrel give the displacement. Replace only with a cylinder with the same letters. Secondary pistons are coded by rings or grooves; primary pistons have a deep or shallow push rod socket.', 'sourced', ['g1', 'g2', 'g10']],
      ['Check valves', 'Drum brakes all round: a rubber check valve and spring under each outlet insert. Front disc: under the rear outlet only.', 'sourced', ['g1']],
      ['Stop bolt', 'Delco Moraine: inside, on the bottom of the front reservoir. Bendix: outside, on the bottom of the casting, with a seal ring. Torque 33 lb in.', 'sourced', ['g1', 'g2']],
      ['Torques', 'Piston extension screw 80-100 lb in. Mounting nuts 24 lb ft. Push rod clevis lock nut 14 lb ft (manual brakes). From the 1968 Buick manual; check the Chevrolet manual for your car.', 'sourced', ['g1']],
      ['Bore wear', 'GM says do not hone. Polish light stains with crocus cloth; replace a pitted cylinder. Max piston-to-bore clearance .0055 in.', 'sourced', ['g1']],
      ['Cover', 'New diaphragm, beaded side toward the casting, then the cover and bail wires.', 'sourced', ['g1', 'g10']],
      ['Part numbers', 'A 1-1/8 in F-body disc reproduction is listed as replacing GM casting 5463809. Other GM numbers not sourced yet.', 'sourced', ['g7']],
    ],
    job: JOB(['Drill, 13/64 in bit and 1/4-20 tap (tube fitting inserts)', 'Crocus cloth', 'Torque wrench (inch-pounds)']),
  };
  if (k === 'ford') return { ...common,
    drawingNote: 'Drawing: the bore is drawn to the sourced 1 in. The layout (filler cap with one wire retainer, primary reservoir larger, stop bolt on the bottom, secondary outlet on the bottom at the front, bleeder at the front) follows Fig. 1 and Fig. 20 of the 1967 Thunderbird shop manual. Casting shape and every other dimension are in proportion, not measured.',
    partNote: 'Names and order follow the 1967 Ford Thunderbird shop manual, Group 2. Ford part numbers not listed until sourced.',
    facts: [
      ['Type', 'Tandem: primary piston at the push rod end, secondary piston in front, each with its own reservoir. The secondary outlet is on the bottom at the front.', 'sourced', ['f1']],
      YEAR_FACT,
      ['Bore', '1 in (1967 Thunderbird). 1 in replacements are listed for 1967-70 Mustang and Fairlane, 1968-71 Torino and 1967-71 Ranchero, manual disc or drum.', 'sourced', ['f1', 'f2']],
      ['Hone limit', 'Maximum honed bore 1.003 in, then replace.', 'sourced', ['f1']],
      ['Primary piston', 'Factory pre-adjusted. Do not remove the screw that holds its spring retainer, spring, pumping cup retainer, primary cup and protector.', 'sourced', ['f1']],
      ['Tube seats', 'Do not remove the outlet tube seats, check valves or check valve springs.', 'sourced', ['f1']],
      ['Fluid level', 'Within 1/4 to 1/2 in of the top of each reservoir.', 'sourced', ['f1']],
      ['Power push rod', 'Booster push rod adjustment 0.980-0.995 in (1967 Thunderbird power unit).', 'sourced', ['f1']],
      ['Torques', 'Not on the manual pages read so far.', 'missing', ['f1']],
      ['Part numbers', "Mac's lists C8ZZ-2140-A for a 1967-72 Mustang power disc unit. Others not sourced yet.", 'sourced', ['f3']],
    ],
    job: JOB(['Brake cylinder hone (only within the 1.003 in limit)', 'Denatured alcohol or clean brake fluid']),
  };
  return { ...common,
    drawingNote: 'Drawing: the bore is drawn to the sourced 1 in drum size; overall length and height are close to the 8 in by 5 in listed for the reproduction. The internal parts follow the general tandem layout, not a Chrysler factory print, and the piston stop position is a guess. Every other dimension is in proportion. Status: draft until checked against the Chrysler service manual.',
    partNote: 'Internal part names and order are the general tandem layout (draft). Chrysler numbers 2660809 (drum) and 2225621 come from reproduction listings.',
    facts: [
      ['Type', 'Cast-iron tandem, Bendix style, two reservoirs under one lid.', 'sourced', ['m1', 'm2']],
      YEAR_FACT,
      ['Bore', '1 in on the drum-brake unit (Chrysler 2660809).', 'sourced', ['m1', 'm2']],
      ['Disc-brake unit', 'Disc cars need a different master cylinder and distribution block. A 1-1/8 in reproduction of 2225621 with one 10 lb residual valve for the rear brakes is sold for disc cars; the listing also says disc/drum.', 'draft', ['m3', 'm4']],
      ['Residual valves', 'Internal, in the outlets (drum unit).', 'sourced', ['m1', 'm2']],
      ['Ports', '9/16-20 and 1/2-20 inverted flare.', 'sourced', ['m1', 'm3']],
      ['Lid', 'One lid held by a spring clamp ("S-clamp lid").', 'sourced', ['m1']],
      ['Size', '8 in long, 5 in high, mounting holes on 3-3/8 in centers (reproduction).', 'sourced', ['m2']],
      ['Internal layout', 'Piston stop, piston retainer, two pistons with cups and springs, residual valves under the tube seats. General tandem layout; Chrysler 1967 dual brake guide not transcribed yet.', 'draft', ['m1', 'm5']],
      ['Torques, hone limit', 'Not sourced. Use the Chrysler service manual.', 'missing', ['m5']],
    ],
    job: JOB(['Brake cylinder hone', 'Steel rod and hammer (push rod O-ring)']),
  };
}

/* ---------- parts (teardown order) ---------- */
function partsFor(k) {
  const c = CFG[k], n = c.names;
  const P = [];
  const add = o => P.push(o);
  add({ id: 'nuts', name: k === 'mopar' ? 'Mounting nuts or bolts' : 'Mounting nuts', qty: c.mounts, cls: 'steel', step: 1, ex: [0, -2.6, 0],
    what: k === 'gm' ? 'Hold the cylinder to the firewall or power booster studs.' : 'Hold the flange to the firewall or power booster.',
    check: k === 'gm' ? 'Torque 24 lb ft on refit (1968 Buick manual).' : 'Torque not sourced yet.' });
  add({ id: 'ret', name: n.ret, qty: k === 'gm' ? 2 : 1, cls: 'spring', step: 2, ex: [0, 6.2, 0],
    what: k === 'gm' ? 'Spring wire bails that snap over the cover, one per reservoir.' : k === 'ford' ? 'Wire retainer that hooks at both ends and holds the filler cap down.' : 'Spring clamp that holds the lid down.',
    check: 'Replace a bent or weak retainer. A loose cover lets moisture in.' });
  add({ id: 'cover', name: n.cover, qty: 1, cls: 'steel', step: 2, ex: [0, 4.6, 0],
    what: 'Stamped steel lid over both reservoirs.', check: 'Clean the vent area and check for rust.' });
  add({ id: 'gask', name: n.gask, qty: 1, cls: 'rubber', step: 2, ex: [0, 3.1, 0],
    what: c.diaphragm ? 'Rubber diaphragm with a bellows over each reservoir. It keeps air and moisture off the fluid as the level drops.' : 'Seals the lid to the reservoir top.',
    check: c.diaphragm ? 'Fit a new one, beaded side toward the casting.' : 'Replace if torn or swollen. Make sure it seats.' });
  add({ id: 'rod', name: 'Push rod (manual brakes)', qty: 1, cls: 'steel', step: 3, ex: [0, 0, 14],
    what: 'Links the pedal to the primary piston. Power brake cars use the booster push rod instead.',
    check: k === 'mopar' ? 'Held in the piston by an O-ring; tap it out.' : k === 'gm' ? 'Primary pistons come with a deep or shallow socket: match the rod.' : 'Check the rod end for wear.' });
  add({ id: 'boot', name: 'Boot (manual brakes)', qty: 1, cls: 'rubber', step: 3, ex: [0, 0, 12.4], what: 'Keeps dirt out of the open end of the bore.', check: 'Replace if torn.' });
  add({ id: 'stop', name: n.stop, qty: 1, cls: 'steel', step: 4, ex: c.stop === 'inside' ? [0, 4.2, 0] : [0, -2.6, 0],
    what: c.stop === 'inside' ? 'Threads down into the bore through the floor of the front reservoir and stops the secondary piston from moving back too far. Bendix units have it outside on the bottom, with a seal ring.' : k === 'ford' ? 'Threads into the bottom of the body and stops the secondary piston from moving back too far.' : 'Stops the secondary piston from moving back too far. Position drawn is not sourced.',
    check: c.stop === 'inside' ? 'Torque 33 lb in on refit.' : k === 'ford' ? 'Remove before the snap ring or the secondary piston will not come out.' : 'Not every unit may have one. Check before you pull the pistons.' });
  if (c.bleed) add({ id: 'bleed', name: 'Bleed screw', qty: 1, cls: 'steel', step: 4, ex: [0, 0, -2.2], what: 'Bleeder at the front of the body, on units that have one.', check: 'Remove if fitted ("if required" in the manual).' });
  add({ id: 'snap', name: n.snap, qty: 1, cls: 'spring', step: 5, ex: [0, 0, 10.6], what: 'Spring ring in a groove at the open end of the bore. Holds both piston assemblies in.', check: 'Push the primary piston in slightly to take the load off, then remove with snap ring pliers.' });
  add({ id: 'prim', name: 'Primary piston', qty: 1, cls: 'steel', step: 6, ex: [0, 0, 9],
    what: 'Rear piston, pushed by the push rod. Pressurizes the circuit fed from the rear reservoir.',
    check: k === 'ford' ? 'Comes out as an assembly with its spring and cups. Ford says do not take it apart.' : 'Replace if scored or pitted.' });
  add({ id: 'pspr', name: 'Primary return spring, retainer and screw', qty: 1, cls: 'spring', step: 6, ex: [0, 0, 9],
    what: 'Sits between the two pistons. Held to the primary piston by a screw.',
    check: k === 'gm' ? 'Piston extension screw 80-100 lb in on refit.' : k === 'ford' ? 'Factory pre-adjusted; leave the screw alone.' : 'Comes in the rebuild kit.' });
  add({ id: 'pcup', name: 'Primary piston cup and seal', qty: 2, cls: 'rubber', step: k === 'ford' ? 6 : 8, rideStep: 6, ex: [0, 0, 9],
    what: 'Front cup pushes the fluid; rear seal keeps fluid in the bore.',
    check: k === 'ford' ? 'Ford supplies the primary piston as an assembly.' : 'Always replace. Lips face the fluid they hold.' });
  add({ id: 'sec', name: 'Secondary piston', qty: 1, cls: 'steel', step: 7, ex: [0, 0, 8.5],
    what: 'Floating front piston. Pushed by the fluid trapped ahead of the primary piston; pressurizes the front-reservoir circuit.',
    check: k === 'gm' ? 'Length is coded by rings or grooves on the shank. Match the original.' : 'Replace if scored or pitted.' });
  add({ id: 'sspr', name: 'Secondary return spring', qty: 1, cls: 'spring', step: 7, ex: [0, 0, 8.5], what: 'Returns the secondary piston.', check: 'Replace if rusty or weak.' });
  add({ id: 'scup', name: 'Secondary piston cups and seals', qty: 2, cls: 'rubber', step: 8, rideStep: 7, ex: [0, 0, 8.5],
    what: k === 'ford' ? 'Seal and pumping cup, protector and primary cup on the secondary piston.' : 'Primary cup in front, secondary seals at the rear of the secondary piston.',
    check: 'Always replace. Note the direction of each lip before removing.' });
  add({ id: 'seats', name: n.seats, qty: 2, cls: 'bronze', step: 9, ex: [0, 0, 0],
    what: 'Seats for the brake pipe flares, pressed into each outlet.',
    check: k === 'gm' ? 'Drill 13/64 in, tap 1/4-20, pull out with a screw and washer. Press in new inserts.' : k === 'ford' ? 'Ford says do not remove.' : 'Removal method not sourced yet.' });
  add({ id: 'valves', name: n.valves, qty: 2, cls: 'rubber', step: 9, ex: [0, 0, 0],
    what: k === 'gm' ? 'Hold a little pressure in the drum-brake lines. Drawn as on a drum-brake unit: front disc units have only one, under the rear outlet.' : k === 'ford' ? 'Outlet check valves under the tube seats.' : 'Hold residual pressure in the drum lines. A disc unit has one, for the rear.',
    check: k === 'ford' ? 'Leave in place (Ford).' : 'Replace with the kit.' });
  add({ id: 'body', name: 'Body with two reservoirs', qty: 1, cls: 'iron', step: 10, ex: [0, 0, 0],
    what: 'Cast-iron bore and two reservoirs in one piece. Each reservoir feeds the bore through a compensating port and an inlet port.',
    check: k === 'gm' ? 'Do not hone (GM). Clearance limit .0055 in. Blow ports clear; never push wire through them.' : k === 'ford' ? 'Hone only to 1.003 in maximum.' : 'Check for pitting and ridges. Hone or sleeve; limit not sourced.' });
  return P;
}

function stepsFor(k) {
  const pre = { t: 'Assembled', d: 'Dual master cylinder off the car, on the bench. The rear reservoir feeds the primary piston; the front reservoir feeds the secondary piston.' };
  if (k === 'gm') return [pre,
    { t: 'Remove from the car', d: 'Disconnect the brake pipes at the cylinder and tape the ends. Manual brakes: disconnect the push rod at the pedal. Remove the two mounting nuts.' },
    { t: 'Remove the cover and drain', d: 'Push the bail wires aside and lift off the cover and diaphragm. Pump the push rod to empty the cylinder and throw the old fluid away.' },
    { t: 'Remove the push rod and boot', d: 'Manual brakes only. Pull the boot off the end of the body with the push rod.' },
    { t: 'Remove the stop bolt', d: 'Delco Moraine: unscrew the secondary piston stop bolt from the bottom of the front reservoir. Bendix: it is on the outside bottom, with a seal ring.' },
    { t: 'Remove the lock ring', d: 'Push the primary piston in a little and take the lock ring out of its groove in the bore.' },
    { t: 'Remove the primary piston', d: 'Pull out the primary piston assembly with its spring.' },
    { t: 'Remove the secondary piston', d: 'Remove the secondary piston, spring and retainer. Air into the stop bolt hole pushes a stuck piston out.' },
    { t: 'Strip the pistons', d: 'Take the primary seal, protector and secondary seals off the secondary piston. Remove the piston extension screw from the primary piston, then the spring retainer and seals.' },
    { t: 'Pull the inserts and valves', d: 'Drill each brass tube fitting insert with a 13/64 in drill, tap it 1/4-20 and pull it with a screw and washer. Lift out the rubber check valve and spring underneath. Disc-brake units have a valve under the rear outlet only.' },
    { t: 'Clean and inspect', d: 'Clean with clean brake fluid, never gasoline, kerosene or anything with mineral oil. Do not hone: polish light stains with crocus cloth and replace a pitted cylinder (max clearance .0055 in). Rebuild in reverse: valves and springs, new inserts, seals, secondary then primary, lock ring, stop bolt 33 lb in, new diaphragm and cover, bails.' },
  ];
  if (k === 'ford') return [pre,
    { t: 'Remove from the car', d: 'Disconnect and cap the brake lines with a flare-nut wrench. Manual brakes: unhook the push rod at the pedal. Remove the mounting nuts.' },
    { t: 'Remove the filler cap and drain', d: 'Clean the outside of the cylinder. Unhook the retainer, lift off the filler cap and gasket and pour out the fluid.' },
    { t: 'Remove the push rod and boot', d: 'Manual brakes only.' },
    { t: 'Remove the stop bolt', d: 'Remove the secondary piston stop bolt from the bottom of the cylinder, and the bleed screw if there is one.' },
    { t: 'Remove the snap ring', d: 'Use snap ring pliers to take the snap ring out of the groove at the rear of the bore.' },
    { t: 'Remove the primary piston', d: 'Pull out the primary piston assembly. Do not take it apart: Ford pre-adjusts it and leaves the screw, spring, cups and protector together.' },
    { t: 'Remove the secondary piston', d: 'Remove the secondary piston assembly and its return spring.' },
    { t: 'Strip the secondary piston', d: 'Remove the pumping cup, protector, primary cup and pumping cup retainer from the secondary piston.' },
    { t: 'Leave the tube seats', d: 'Do not remove the outlet tube seats, outlet check valves or check valve springs.' },
    { t: 'Clean and inspect', d: 'Clean all parts in clean denatured alcohol and blow the passages out with air. Check the bore for pitting, scoring or rust; hone no further than 1.003 in. Dip parts in clean brake fluid and rebuild in reverse: secondary piston, primary piston, snap ring, stop bolt, bleed screw, gasket and cap.' },
  ];
  return [pre,
    { t: 'Remove from the car', d: 'Disconnect and cap the brake lines. Manual brakes: unhook the push rod at the pedal. Remove the mounting nuts or bolts.' },
    { t: 'Remove the lid and drain', d: 'Swing the spring clamp off, lift the lid and gasket and pour out the fluid.' },
    { t: 'Remove the push rod and boot', d: 'Manual brakes only. The rod is held in the piston by an O-ring: clamp the cylinder in a soft-jawed vise and tap the rod out with a steel rod.' },
    { t: 'Remove the piston stop', d: 'If your cylinder has a piston stop, remove it before the pistons. Its position is not sourced: check your casting.' },
    { t: 'Remove the piston retainer', d: 'Push the primary piston in a little and remove the retainer from the end of the bore.' },
    { t: 'Remove the primary piston', d: 'Pull out the primary piston with its spring. Lay the parts out in order.' },
    { t: 'Remove the secondary piston', d: 'Remove the secondary piston and spring. Note the order and direction of every part.' },
    { t: 'Strip the pistons', d: 'Remove the cups from both pistons, noting which way each lip faces.' },
    { t: 'Tube seats and residual valves', d: 'The residual valves sit in the outlets under the tube seats. The removal method is not sourced yet; check the Chrysler service manual first.' },
    { t: 'Clean and inspect', d: 'Check the bore for pitting and ridges. Hone a sound bore smooth, or have an original sleeved. Rebuild with new rubber parts dipped in brake fluid, in reverse order.' },
  ];
}

/* ---------- geometry helpers ---------- */
const BR = .5, RB = .9;                         // bore radius (1 in) and barrel radius (drawn)
const ZF = -4.48, ZR = 2.65;                     // front of casting, rear face of bore
const RES = { x: 1.45, z0: -4.05, z1: 2.2, y0: .55, y1: 3.3 };
const LZ = (pts, m, seg = 48) => { const o = mesh(lathe(pts, seg), m); o.rotation.x = Math.PI / 2; return o; };
const cylZ = (r, z0, z1, m, seg = 32) => { const o = mesh(new THREE.CylinderGeometry(r, r, z1 - z0, seg), m); o.rotation.x = Math.PI / 2; o.position.z = (z0 + z1) / 2; return o; };
const cylX = (r, x0, x1, m, seg = 28) => { const o = mesh(new THREE.CylinderGeometry(r, r, x1 - x0, seg), m); o.rotation.z = Math.PI / 2; o.position.x = (x0 + x1) / 2; return o; };
const cylY = (r, y0, y1, m, seg = 28) => mesh(new THREE.CylinderGeometry(r, r, y1 - y0, seg), m, 0, (y0 + y1) / 2, 0);
const path = pts => { const s = new THREE.Path(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath(); return s; };
const shapeOf = pts => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath(); return s; };
const rr = (cx, cy, w, h, r) => rrect(w, h, r, 6).map(([x, y]) => [x + cx, y + cy]);
/* plan-view slab: shape drawn in (x, -z), extruded up from y0 by h */
function slab(outer, holes, y0, h, m, bevel = 0) {
  const s = shapeOf(outer); holes.forEach(hp => s.holes.push(path(hp)));
  const g = new THREE.ExtrudeGeometry(s, { depth: h - 2 * bevel, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 6 });
  const o = mesh(g, m); o.rotation.x = -Math.PI / 2; o.position.y = y0 + bevel; return o;
}
const resCav = zDiv => {
  const zc = (a, b) => -(a + b) / 2, w = (RES.x - .16) * 2;
  const f0 = RES.z0 + .16, f1 = zDiv - .08, r0 = zDiv + .08, r1 = RES.z1 - .16;
  return { front: rr(0, zc(f0, f1), w, f1 - f0, .22), rear: rr(0, zc(r0, r1), w, r1 - r0, .22), fz: (f0 + f1) / 2, rz: (r0 + r1) / 2, fl: f1 - f0, rl: r1 - r0 };
};

function buildFor(k) {
  const c = CFG[k];
  return function build(m) {
    const G = {};
    const add = (id, ...objs) => { const g = G[id] || (G[id] = new THREE.Group()); objs.forEach(o => g.add(o)); return g; };
    const cav = resCav(c.zDiv);
    const outerPlan = rr(0, -(RES.z0 + RES.z1) / 2, RES.x * 2, RES.z1 - RES.z0, .32);

    /* ---- body ---- */
    add('body', LZ([[BR, ZR], [RB, ZR], [RB, ZF + .45], [.8, ZF + .14], [.55, ZF], [0, ZF], [0, ZF + .22], [BR, ZF + .22], [BR, ZR]], m.iron, 72));
    add('body', slab(outerPlan, [cav.front, cav.rear], RES.y0, RES.y1 - RES.y0, m.iron, .05));          // reservoir walls
    add('body', slab(outerPlan, [], .62, .2, m.iron));                                                  // reservoir floor (top at .82), clear of the bore
    // compensating and inlet ports in each reservoir floor
    for (const z of [cav.fz - .35, cav.fz + .15, cav.rz - .55, cav.rz - .05]) add('body', mesh(new THREE.CylinderGeometry(z === cav.fz - .35 || z === cav.rz - .55 ? .045 : .09, .09, .02, 12), m.dark, 0, .83, z));
    // mounting flange at the rear
    { const fw = c.mounts === 4 ? 4.3 : 4.6, fh = c.mounts === 4 ? 2.6 : 1.5;
      const holes = (c.mounts === 4 ? [[-1.69, .9], [1.69, .9], [-1.69, -.9], [1.69, -.9]] : [[-1.69, 0], [1.69, 0]]);
      const s = shapeOf(rr(0, 0, fw, fh, .55)); holes.forEach(([x, y]) => s.holes.push(path(Array.from({ length: 16 }, (_, i) => [x + Math.cos(i / 16 * 6.283) * .22, y + Math.sin(i / 16 * 6.283) * .22]))));
      s.holes.push(path(Array.from({ length: 24 }, (_, i) => [Math.cos(-i / 24 * 6.283) * BR, Math.sin(-i / 24 * 6.283) * BR])));
      const f = mesh(new THREE.ExtrudeGeometry(s, { depth: .4, bevelEnabled: true, bevelThickness: .04, bevelSize: .04, bevelSegments: 2, curveSegments: 8 }), m.iron); f.position.z = ZR - .44; add('body', f);
      G._holes = holes; }
    // outlet bosses
    const ports = [{ z: -3.75, dir: c.secOut }, { z: -.55, dir: 'side' }];
    for (const p of ports) {
      if (p.dir === 'side') { const b = cylX(.4, .5, 1.42, m.iron); b.position.z = p.z; add('body', b); add('body', (() => { const o = cylX(.13, 1.4, 1.44, m.dark, 16); o.position.z = p.z; return o; })()); }
      else { const b = cylY(.42, -1.48, -.5, m.iron); b.position.z = p.z; add('body', b); const o = cylY(.13, -1.5, -1.46, m.dark, 16); o.position.z = p.z; add('body', o); }
    }
    // retainer ears
    const ear = (x, y, z, w = .22, h = .3, d = .3) => add('body', mesh(new THREE.BoxGeometry(w, h, d), m.iron, x, y, z));
    if (c.retainer === 'gm') for (const z of [cav.fz, cav.rz]) for (const sx of [-1, 1]) ear(sx * 1.52, 2.55, z);
    if (c.retainer === 'mopar') for (const sx of [-1, 1]) ear(sx * 1.52, 2.55, c.zDiv);
    if (c.retainer === 'ford') { ear(0, 2.6, RES.z0 - .1, .4, .3, .26); ear(0, 2.6, RES.z1 + .1, .4, .3, .26); }
    // stop bolt boss (outside, bottom) and bleeder boss
    if (c.stop === 'bottom') { const b = cylY(.34, -1.02, -.5, m.iron); b.position.z = -1.3; add('body', b); }
    if (c.bleed) { const b = cylZ(.26, ZF - .1, ZF + .3, m.iron, 20); b.position.x = .42; b.position.y = .42; add('body', b); }

    /* ---- mounting nuts on the front face of the flange ---- */
    for (const [x, y] of G._holes) { const n = mesh(hexGeo(.56, .3), m.steel); n.rotation.x = Math.PI / 2; const g = new THREE.Group(); g.add(n); g.position.set(x, y, ZR - .62); add('nuts', g); }
    delete G._holes;

    /* ---- gasket / diaphragm, cover, retainer ---- */
    add('gask', slab(outerPlan, [rr(0, -cav.fz, 2.3, cav.fl - .35, .2), rr(0, -cav.rz, 2.3, cav.rl - .35, .2)], RES.y1, .06, m.rubber));
    if (c.diaphragm) for (const [z, l] of [[cav.fz, cav.fl], [cav.rz, cav.rl]]) {
      const b = slab(rr(0, -z, 2.3, l - .35, .2), [], RES.y1 - .55, .58, m.rubber, .04); add('gask', b);
    }
    add('cover', slab(rr(0, -(RES.z0 + RES.z1) / 2, RES.x * 2 + .12, RES.z1 - RES.z0 + .12, .36), [], RES.y1 + .06, .1, m.steel, .02));
    for (const [z, l] of [[cav.fz, cav.fl], [cav.rz, cav.rl]]) add('cover', slab(rr(0, -z, 2.1, l - .5, .3), [], RES.y1 + .14, .2, m.steel, .06));
    const YT = RES.y1 + .38;
    const wire = pts => tubeMesh(pts.map(p => V(...p)), .065, m.spring, 8);
    if (c.retainer === 'gm' || c.retainer === 'mopar') for (const z of (c.retainer === 'gm' ? [cav.fz, cav.rz] : [c.zDiv]))
      add('ret', wire([[-1.66, 2.55, z], [-1.66, 3.15, z], [-1.42, YT, z], [0, YT + .06, z], [1.42, YT, z], [1.66, 3.15, z], [1.66, 2.55, z]]));
    if (c.retainer === 'mopar') add('ret', mesh(new THREE.BoxGeometry(.9, .05, .5), m.spring, 0, YT + .07, c.zDiv));
    if (c.retainer === 'ford') add('ret', wire([[0, 2.45, RES.z0 - .26], [0, 3.1, RES.z0 - .3], [0, YT - .05, RES.z0 + .35], [0, YT + .05, c.zDiv], [0, YT - .05, RES.z1 - .35], [0, 3.1, RES.z1 + .3], [0, 2.45, RES.z1 + .26]]));

    /* ---- push rod and boot ---- */
    add('boot', LZ([[.74, ZR + .01], [.76, ZR + .2], [.8, ZR + .42], [.84, ZR + .62], [.6, ZR + .84], [.64, ZR + 1.04], [.4, ZR + 1.26], [.26, ZR + 1.4], [.24, ZR + 1.7]], m.rubber, 40));
    { const g = new THREE.Group(); const ball = mesh(new THREE.SphereGeometry(.21, 20, 14), m.steel); ball.position.z = 2.36; g.add(ball);
      g.add(cylZ(.16, 2.4, 7.0, m.steel, 18)); const n = mesh(hexGeo(.5, .26), m.steel); n.rotation.x = Math.PI / 2; n.position.z = 6.0; g.add(n);
      const cl = mesh(new THREE.BoxGeometry(.66, .66, .5), m.steel); cl.position.z = 7.2; g.add(cl);
      for (const sx of [-1, 1]) { const e = mesh(new THREE.BoxGeometry(.13, .66, .8), m.steel); e.position.set(sx * .25, 0, 7.8); g.add(e); }
      add('rod', g); }

    /* ---- stop bolt, bleed screw ---- */
    if (c.stop === 'inside') { const g = new THREE.Group(); g.add(cylY(.1, .42, .82, m.steel, 14)); const h = mesh(hexGeo(.44, .18), m.steel); h.position.y = .91; g.add(h); g.position.z = -1.3; add('stop', g); }
    else { const g = new THREE.Group(); g.add(cylY(.1, -1.05, -.42, m.steel, 14)); const h = mesh(hexGeo(.5, .2), m.steel); h.position.y = -1.14; g.add(h); g.position.z = -1.3; add('stop', g); }
    if (c.bleed) { const g = new THREE.Group(); const h = mesh(hexGeo(.36, .22), m.steel); h.rotation.x = Math.PI / 2; h.position.z = ZF - .22; g.add(h); g.add(cylZ(.1, ZF - .75, ZF - .32, m.steel, 14)); g.add(cylZ(.07, ZF + .05, ZF - .12, m.steel, 12)); g.position.set(.42, .42, 0); add('bleed', g); }

    /* ---- snap ring ---- */
    { const t = mesh(new THREE.TorusGeometry(.53, .04, 8, 40, Math.PI * 1.85), m.spring); t.position.z = ZR - .12; t.rotation.z = Math.PI * .58; add('snap', t); }

    /* ---- primary piston (z .2 .. 2.45) ---- */
    add('prim', LZ([[.18, 2.46], [BR - .01, 2.46], [BR - .01, 2.22], [.42, 2.22], [.42, 1.96], [.48, 1.9], [.48, 1.8], [.36, 1.7], [.36, .62], [BR - .01, .56], [BR - .01, .34], [.4, .34], [.4, .2], [0, .2]], m.steel, 40));
    add('prim', LZ([[0, 2.2], [.18, 2.46], [.2, 2.46], [0, 2.14]], m.dark, 20));
    add('pcup', LZ([[.15, .3], [BR - .01, .3], [BR + .01, .02], [.44, .02], [.42, .22], [.15, .22], [.15, .3]], m.rubber, 36));
    add('pcup', LZ([[.42, 1.98], [BR, 1.98], [BR + .01, 2.2], [.47, 2.2], [.46, 2.06], [.42, 2.06], [.42, 1.98]], m.rubber, 36));
    // primary spring, retainer and extension screw
    add('pspr', coil(V(0, 0, -1.38), V(0, 0, .02), .32, 5.5, .05, m.spring),
      LZ([[.08, -1.36], [.4, -1.36], [.42, -1.3], [.42, -1.44], [.08, -1.44], [.08, -1.36]], m.steel, 28),
      cylZ(.075, -1.5, .22, m.steel, 12));
    /* ---- secondary piston (z -3.2 .. -1.5), cups, spring ---- */
    add('sec', LZ([[0, -1.5], [BR - .01, -1.5], [BR - .01, -1.82], [.4, -1.82], [.36, -1.92], [.36, -2.86], [BR - .01, -2.92], [BR - .01, -3.16], [.4, -3.16], [.4, -3.22], [0, -3.22]], m.steel, 40));
    add('scup', LZ([[.15, -3.18], [BR - .01, -3.18], [BR + .01, -3.46], [.44, -3.46], [.42, -3.26], [.15, -3.26], [.15, -3.18]], m.rubber, 36));
    add('scup', LZ([[.4, -1.82], [BR, -1.82], [BR + .01, -1.58], [.46, -1.58], [.44, -1.72], [.4, -1.72], [.4, -1.82]], m.rubber, 36));
    add('sspr', coil(V(0, 0, -4.24), V(0, 0, -3.48), .3, 3.2, .05, m.spring), LZ([[.1, -3.46], [.36, -3.46], [.36, -3.52], [.1, -3.52], [.1, -3.46]], m.steel, 24));

    /* ---- tube seats and residual valves, one child group per outlet ---- */
    for (const p of ports) {
      const side = p.dir === 'side';
      const seat = new THREE.Group(), valve = new THREE.Group();
      const ringG = LZ([[.12, -.07], [.23, -.07], [.23, .07], [.12, .07], [.12, -.07]], m.bronze, 24); seat.add(ringG);
      valve.add(LZ([[0, -.04], [.22, -.04], [.22, .04], [0, .04]], m.rubber, 24));
      const sp = coil(V(0, 0, .04), V(0, 0, .4), .14, 3, .025, m.spring); valve.add(sp);
      const orient = g => { if (side) g.rotation.y = -Math.PI / 2; else g.rotation.x = -Math.PI / 2; };
      orient(seat); orient(valve);
      if (side) { seat.position.set(1.3, 0, p.z); valve.position.set(1.12, 0, p.z); }
      else { seat.position.set(0, -1.36, p.z); valve.position.set(0, -1.18, p.z); }
      add('seats', seat); add('valves', valve);
    }

    /* ---- context (ghosted): booster face / firewall, studs, brake pipes ---- */
    const ctx = new THREE.Group();
    { for (const g of G.nuts.children) { const s = cylZ(.15, ZR - 1.0, ZR + .1, m.ghost, 12); s.position.x = g.position.x; s.position.y = g.position.y; ctx.add(s); } }
    for (const p of ports) {
      if (p.dir === 'side') ctx.add(tubeMesh([V(1.42, 0, p.z), V(1.85, 0, p.z), V(2.15, -.7, p.z - .3), V(2.3, -1.6, -6.5)], .095, m.ghost, 8));
      else ctx.add(tubeMesh([V(0, -1.48, p.z), V(0, -2.4, p.z), V(.8, -2.9, p.z - .6), V(2.6, -3.0, -6.5)], .095, m.ghost, 8));
    }
    return { G, ctx };
  };
}

/* ---------- public ---------- */
export function variant(key = 'gm') {
  const k = CFG[key] ? key : 'gm', c = CFG[k];
  const PARTS = partsFor(k);
  PARTS.forEach((p, i) => p.no = i + 1);
  const loose = k !== 'ford'; // Ford: tube seats and check valves stay in
  return {
    PLATE: plateText(k), PARTS, STEPS: stepsFor(k), SOURCES: pick(c.src), build: buildFor(k),
    view: { center: [0, 1.6, 7], dir: [1, .55, .72] },
    mainAxis: [[0, 0, 0], [0, 0, 24]],
    showAt0: ['body', 'cover', 'ret', 'rod', 'boot', 'nuts', ...(c.stop === 'bottom' ? ['stop'] : []), ...(c.bleed ? ['bleed'] : [])],
    axes: [{ a: [0, 0, -8], b: [0, 0, 25] }, { a: [0, 3.4, c.zDiv], b: [0, 11, c.zDiv], from: 2 }],
    // tube seats and valves come straight out of their own outlet; Ford leaves them in
    kid: (id, home, s) => {
      if (!loose || s < 9 || (id !== 'seats' && id !== 'valves')) return null;
      const d = id === 'seats' ? 3.4 : 2.1;
      return home.y < -.6 ? [0, -d, 0] : [d, 0, 0];
    },
    // cups come off their pistons and drop below them; GM primary spring comes off after the extension screw
    extra: (id, s) => {
      if (s < 8) return null;
      if (id === 'pcup' && k !== 'ford') return [0, -1.8, 0];
      if (id === 'scup') return [0, -1.8, 0];
      if (id === 'pspr' && k === 'gm') return [0, 1.7, 0];
      return null;
    },
  };
}

export default variant('gm');
