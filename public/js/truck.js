/* The one vehicle this site is about: a 1951 Chevrolet 3100 half-ton (Advance Design).
   Everything the app shows about the truck as a whole lives here: its name, factory equipment, picture, the 3D body record
   and the quick specs on the "My truck" sheet. Assemblies live in plates.js.
   Never add a spec without a factory source. The full transcription is in docs/specs/1951-chevrolet-3100.md. */

export const TRUCK = { label: '1951 Chevy 3100', full: '1951 Chevrolet 3100 half-ton pickup' };

export const PHOTO = {
  src: 'img/vehicles/chevy-advance-design-1600.webp', small: 'img/vehicles/chevy-advance-design-800.webp',
  alt: 'Sea-green early-1950s step-side pickup, three-quarter front view: round headlamps in the fenders, horizontal chrome grille bars, running boards and a step-side bed.',
  kind: 'Illustration', credit: 'AI-generated (Gemini), original design',
  note: 'Artwork of an Advance Design-era truck, not a photo of this one. Trim details may differ from factory.',
};

/* What the 3D view draws: buildVehicle() in bodies.js reads year and color for the body and P for the running gear. */
export const BODY = {
  year: 1951, color: '#6a9484',
  P: { engine: 'i6', trans: 'manual', fs: 'beam', rs: 'leaf', fb: 'drum', rb: 'drum', exh: 'single' },
};

const SM = (pg, t) => ({ t: `Shop manual ${pg}`, u: `https://chevy.oldcarmanualproject.com/1948_51truckshop/51ctsm${t}.htm` });
const AD = { t: 'Advance Design history', u: 'https://en.wikipedia.org/wiki/Chevrolet_Advance_Design' };
const ENG = { t: 'Chevrolet engine specifications', u: 'https://chevy.oldcarmanualproject.com/models/engine.htm' };

/* How the truck left the factory: [item, value, sources] */
export const FACTORY = [
  ['Engine', '216 cu in inline six, one-barrel, 92 hp', [ENG, AD]],
  ['Transmission', '3-speed manual, column shift. A 4-speed manual was also offered.', [SM('7-13', '0713'), AD]],
  ['Rear axle', 'Semi-floating hypoid, banjo housing, enclosed torque-tube driveshaft', [SM('4-2', '0402'), SM('4-5', '0405')]],
  ['Brakes', 'Duo-Servo hydraulic drums, 11 in, front and rear', [SM('5-2', '0502')]],
  ['Front end', 'Solid I-beam axle on leaf springs', [SM('3-16', '0316')]],
];

/* Numbers you reach for in the garage, all read from the 1948-51 truck shop manual: { t, plate, rows: [item, value, source] } */
export const QUICK = [
  { t: 'Tune-up', plate: 'chevy-216-235-i6', rows: [
    ['Firing order', '1-5-3-6-2-4', SM('6-47', '0647')],
    ['Points', '.018 in (.022 in when new)', SM('6-48', '0648')],
    ['Spark plugs', 'AC 44-5 Com., .035 in gap, 20-25 ft-lb', SM('6-48', '0648')],
    ['Valve lash, hot', 'Intake .006-.008 in, exhaust .013-.015 in', SM('6-48', '0648')],
    ['Idle speed', '450-500 rpm', SM('6-60', '0660')],
    ['Idle mixture', '1-1/2 to 2-1/2 turns out from lightly seated', SM('6-60', '0660')],
    ['Fan belt', '3/4 in deflection midway between pulleys', SM('6-48', '0648')],
    ['Oil pressure', '14 lb at 2000 rpm', SM('6-48', '0648')],
  ] },
  { t: 'Gear oil', plate: 'gm-3-speed-manual', rows: [
    ['3-speed transmission', '1-1/2 pints SAE 90', SM('7-13', '0713')],
    ['Rear axle', '4-1/2 pints SAE 90 multi-purpose', SM('4-10', '0410')],
  ] },
  { t: 'Brakes', plate: 'brakes-front', rows: [
    ['Shoe width', 'Front 2 in, rear 1-3/4 in', SM('5-2', '0502')],
    ['Minor adjustment', 'Light drag, then back off 14 notches', SM('5-11', '0511')],
    ['Pedal arm to toe pan', '13/16 in', SM('5-8', '0508')],
    ['Anchor pin nut', '60-80 ft-lb', SM('5-13', '0513')],
    ['Drum rebore limit', '.060 in over, never more', SM('5-28', '0528')],
  ] },
  { t: 'Front end', plate: 'front-susp', rows: [
    ['Toe-in', '1/16 to 3/16 in', SM('3-16', '0316')],
    ['Camber', '1° ± 1/2°', SM('3-16', '0316')],
    ['Caster', '1-3/4° ± 1/2°', SM('3-16', '0316')],
    ['Wheel bearing nut', '33 ft-lb with the wheel off, then back off 1/12 to 1/6 turn to line up the cotter pin', SM('3-8', '0308')],
    ['Spring U-bolt nuts', '75-90 ft-lb', SM('3-16', '0316')],
  ] },
  { t: 'Engine torques', plate: 'chevy-216-235-i6', rows: [
    ['Head bolts', '70-80 ft-lb', SM('6-48', '0648')],
    ['Rod nuts', '40-50 ft-lb, oiled threads', SM('6-48', '0648')],
    ['Main cap bolts', '100-110 ft-lb, oiled threads', SM('6-48', '0648')],
    ['Manifold clamps', 'Center 15-20, end 25-30 ft-lb', SM('6-48', '0648')],
  ] },
];
