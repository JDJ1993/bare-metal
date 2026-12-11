/* Shop-manual plate registry. One plate = one module in ./plates/ with a default export:
   { PLATE, PARTS, STEPS, SOURCES, build(mats) -> {G, ctx}, view:{center,dir}, mainAxis, showAt0, axes, kid(), extra() }
   See plates/brakes-front.js for the reference implementation. Add a plate by adding one line here.

   Plates are per ASSEMBLY, not per vehicle: one plate lists every vehicle that used that assembly in `fits`.
   fits: [{ make, model, from, to, note?, st, src }]
     make/model match the planner catalog (planner.html CAT), e.g. 'Chevrolet', '3100 pickup · Advance Design'.
     from/to are model years (inclusive). st is 'sourced' or 'draft'. src lists source ids from the plate's SOURCES.
   Only list a vehicle when a source says it used this assembly. Leave it out if unsure. */
export const PLATE_LIST = [
  { id: 'brakes-front', sys: 'brakes', plate: 'Plate 5-1', label: 'Front wheel brake, driver side', load: () => import('./plates/brakes-front.js'),
    fits: [{ make: 'Chevrolet', model: '3100 pickup · Advance Design', from: 1951, to: 1951, note: '½-ton', st: 'sourced', src: ['s1', 's2', 's3'] }] },
  { id: 'front-susp', sys: 'suspension', plate: 'Plate 3-1', label: 'Front axle end and steering knuckle', load: () => import('./plates/front-susp.js'),
    fits: [{ make: 'Chevrolet', model: '3100 pickup · Advance Design', from: 1951, to: 1951, note: '½-ton', st: 'sourced', src: ['s2', 's4'] }] },
  { id: 'gm-3-speed-manual', sys: 'drivetrain', plate: 'Plate 7-1', label: 'GM 3-speed synchromesh manual (column shift)', load: () => import('./plates/gm-3-speed-manual.js'),
    fits: [{ make: 'Chevrolet', model: '3100 pickup · Advance Design', from: 1950, to: 1954, note: '3-speed', st: 'sourced', src: ['s1', 's2', 's3'] }] },
  { id: 'th350', sys: 'drivetrain', plate: 'Plate 7-2', label: 'Turbo Hydra-Matic 350 automatic', load: () => import('./plates/th350.js'),
    fits: [
      { make: 'Chevrolet', model: 'Camaro', from: 1969, to: 1975, note: 'TH350 automatic', st: 'sourced', src: ['s3', 's4'] },
      { make: 'Chevrolet', model: 'Chevelle', from: 1969, to: 1975, note: 'TH350 automatic', st: 'sourced', src: ['s3', 's5'] },
      { make: 'Chevrolet', model: 'El Camino', from: 1969, to: 1975, note: 'TH350 automatic', st: 'sourced', src: ['s3'] },
      { make: 'Chevrolet', model: 'Nova / Chevy II', from: 1970, to: 1975, note: 'TH350 automatic', st: 'sourced', src: ['s3'] },
      { make: 'Chevrolet', model: 'Impala', from: 1969, to: 1975, note: 'TH350 automatic', st: 'sourced', src: ['s3'] },
      { make: 'Chevrolet', model: 'Bel Air', from: 1970, to: 1975, note: 'TH350 automatic', st: 'sourced', src: ['s3'] },
      { make: 'Chevrolet', model: 'K5 Blazer', from: 1969, to: 1975, note: 'TH350 automatic', st: 'sourced', src: ['s3'] },
      { make: 'Chevrolet', model: 'C10 pickup · Square Body', from: 1975, to: 1975, note: 'TH350 automatic', st: 'sourced', src: ['s3'] },
      { make: 'Chevrolet', model: 'Corvette', from: 1975, to: 1975, note: 'TH350 automatic', st: 'sourced', src: ['s3'] }] },
  { id: 'ford-c4', sys: 'drivetrain', plate: 'Plate 7-3', label: 'Ford C4 automatic', load: () => import('./plates/ford-c4.js'),
    fits: [
      { make: 'Ford', model: 'Mustang', from: 1965, to: 1973, note: 'C4 automatic', st: 'sourced', src: ['s1', 's2'] },
      { make: 'Ford', model: 'Falcon', from: 1964, to: 1970, note: 'C4 automatic', st: 'sourced', src: ['s1', 's2'] },
      { make: 'Ford', model: 'Fairlane', from: 1964, to: 1970, note: 'C4 automatic', st: 'sourced', src: ['s1', 's2'] },
      { make: 'Ford', model: 'Ranchero', from: 1964, to: 1975, note: 'C4 automatic', st: 'sourced', src: ['s1', 's2'] },
      { make: 'Ford', model: 'Torino', from: 1968, to: 1975, note: 'C4 automatic', st: 'sourced', src: ['s1', 's2'] },
      { make: 'Ford', model: 'Galaxie', from: 1964, to: 1969, note: 'C4 automatic', st: 'sourced', src: ['s2'] },
      { make: 'Ford', model: 'F-100 pickup', from: 1964, to: 1966, note: 'C4 automatic', st: 'sourced', src: ['s1', 's2'] },
      { make: 'Ford', model: 'F-100 pickup', from: 1967, to: 1975, note: 'C4 automatic', st: 'sourced', src: ['s1', 's2'] },
      { make: 'Ford', model: 'Thunderbird', from: 1968, to: 1975, note: 'C4 automatic, per one source', st: 'draft', src: ['s1'] },
      { make: 'Ford', model: 'Bronco', from: 1973, to: 1975, note: 'C4 automatic, per one source', st: 'draft', src: ['s1'] }] },
  { id: 'torqueflite-727', sys: 'drivetrain', plate: 'Plate 7-4', label: 'TorqueFlite A-727 automatic', load: () => import('./plates/torqueflite-727.js'),
    fits: [
      { make: 'Dodge', model: 'Dart', from: 1963, to: 1971, note: 'V8 with A-727', st: 'sourced', src: ['s3'] },
      { make: 'Dodge', model: 'Coronet', from: 1965, to: 1971, note: 'V8 with A-727', st: 'sourced', src: ['s3', 's4'] },
      { make: 'Dodge', model: 'Charger', from: 1966, to: 1971, note: 'V8 with A-727', st: 'sourced', src: ['s3', 's4'] },
      { make: 'Dodge', model: 'Super Bee', from: 1968, to: 1971, note: 'A-727', st: 'sourced', src: ['s3', 's4'] },
      { make: 'Dodge', model: 'Polara', from: 1965, to: 1971, note: 'V8 with A-727', st: 'sourced', src: ['s3', 's4'] },
      { make: 'Dodge', model: 'Challenger', from: 1970, to: 1971, note: 'V8 with A-727', st: 'sourced', src: ['s3'] },
      { make: 'Dodge', model: 'D100 Sweptline pickup', from: 1965, to: 1968, note: 'with A-727', st: 'sourced', src: ['s4'] }] },
];

/* The vehicle the app is showing. The vehicle picker will set this; for now it is the '51 3100. */
export const VEHICLE = { make: 'Chevrolet', model: '3100 pickup · Advance Design', year: 1951, label: '1951 Chevrolet 3100' };

export const fitsVehicle = (entry, v = VEHICLE) =>
  !entry.fits || entry.fits.some(f => f.make === v.make && f.model === v.model && v.year >= f.from && v.year <= f.to);

export const fitLabel = f => `${f.from === f.to ? f.from : f.from + '–' + f.to} ${f.make} ${f.model.split(' · ')[0]}${f.note ? ' (' + f.note + ')' : ''}`;
