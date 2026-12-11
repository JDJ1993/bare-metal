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
  { id: 'ford-drum-front', sys: 'brakes', plate: 'Plate 5-4', label: 'Ford front drum brake, self-adjusting, 10 in', load: () => import('./plates/ford-drum-front.js'),
    fits: [
      { make: 'Ford', model: 'Mustang', from: 1967, to: 1973, note: 'V8 with front drums, 10 × 2-1/2 in shoes', st: 'sourced', src: ['f1', 'f2', 'f4'] },
      { make: 'Ford', model: 'Mustang', from: 1965, to: 1966, note: 'V8 with front drums, narrower 10 × 2-1/4 in shoes', st: 'sourced', src: ['f2', 'f3', 'f10'] },
      { make: 'Ford', model: 'Fairlane', from: 1962, to: 1970, note: 'cars with 10 × 2-1/2 in front drums', st: 'sourced', src: ['f4', 'f5'] },
      { make: 'Ford', model: 'Torino', from: 1968, to: 1971, note: 'cars with 10 × 2-1/2 in front drums', st: 'sourced', src: ['f4', 'f5'] },
      { make: 'Ford', model: 'Ranchero', from: 1966, to: 1971, note: '10 × 2-1/2 in front drums', st: 'sourced', src: ['f4', 'f5'] },
      { make: 'Ford', model: 'Falcon', from: 1966, to: 1970, note: 'cars with 10 × 2-1/2 in front drums', st: 'sourced', src: ['f4', 'f5'] },
    ] },
  { id: 'mopar-drum-front', sys: 'brakes', plate: 'Plate 5-5', label: 'Chrysler/Dodge front drum brake, self-adjusting, 11 in', load: () => import('./plates/mopar-drum-front.js'),
    fits: [
      { make: 'Dodge', model: 'Coronet', from: 1965, to: 1972, note: 'cars with 11 in front drums', st: 'sourced', src: ['m1', 'm2', 'm3'] },
      { make: 'Dodge', model: 'Charger', from: 1966, to: 1972, note: 'cars with 11 in front drums', st: 'sourced', src: ['m1', 'm2', 'm3'] },
      { make: 'Dodge', model: 'Super Bee', from: 1968, to: 1971, note: '11 in drums', st: 'sourced', src: ['m2', 'm3'] },
      { make: 'Dodge', model: 'Challenger', from: 1970, to: 1972, note: 'cars with 11 in front drums', st: 'sourced', src: ['m1', 'm4'] },
    ] },
  { id: 'gm-disc-front', sys: 'brakes', plate: 'Plate 5-6', label: 'GM front disc brake, single-piston', load: () => import('./plates/gm-disc-front.js'),
    fits: [
      { make: 'Chevrolet', model: 'Camaro', from: 1969, to: 1969, note: 'J52 front disc; included on SS, required on Z28', st: 'sourced', src: ['s1', 's5', 's7'] },
      { make: 'Chevrolet', model: 'Camaro', from: 1970, to: 1975, note: 'front disc', st: 'sourced', src: ['s8'] },
      { make: 'Chevrolet', model: 'Chevelle', from: 1969, to: 1975, note: 'front disc cars', st: 'sourced', src: ['s3', 's4', 's7'] },
      { make: 'Chevrolet', model: 'El Camino', from: 1969, to: 1975, note: 'front disc cars', st: 'sourced', src: ['s3', 's4', 's7'] },
      { make: 'Chevrolet', model: 'Nova / Chevy II', from: 1969, to: 1974, note: 'front disc cars', st: 'sourced', src: ['s4', 's7'] },
      { make: 'Chevrolet', model: 'Impala', from: 1971, to: 1975, note: 'full-size, larger caliper and rotor', st: 'sourced', src: ['s9'] },
      { make: 'Chevrolet', model: 'Bel Air', from: 1971, to: 1975, note: 'full-size, larger caliper and rotor', st: 'sourced', src: ['s9'] },
      { make: 'Chevrolet', model: 'C10 pickup', from: 1971, to: 1972, note: '11.86 in rotor, 5 on 5 in', st: 'sourced', src: ['s10', 's11', 's12'] },
      { make: 'Chevrolet', model: 'C10 pickup · Square Body', from: 1973, to: 1975, note: '11.86 in rotor, 5 on 5 in', st: 'draft', src: ['s12', 's14'] },
    ] },
  { id: 'ford-disc-front', sys: 'brakes', plate: 'Plate 5-7', label: 'Ford front disc brake, single-piston', load: () => import('./plates/ford-disc-front.js'),
    fits: [
      { make: 'Ford', model: 'Mustang', from: 1968, to: 1973, note: 'factory front disc', st: 'sourced', src: ['s4', 's6', 's7', 's8', 's10'] },
      { make: 'Ford', model: 'Fairlane', from: 1968, to: 1970, note: 'factory front disc', st: 'sourced', src: ['s8', 's9', 's10'] },
      { make: 'Ford', model: 'Falcon', from: 1968, to: 1970, note: 'factory front disc', st: 'sourced', src: ['s8', 's10'] },
      { make: 'Ford', model: 'Torino', from: 1968, to: 1971, note: 'factory front disc', st: 'sourced', src: ['s8', 's9', 's10'] },
      { make: 'Ford', model: 'Ranchero', from: 1968, to: 1971, note: 'factory front disc', st: 'sourced', src: ['s8', 's10'] },
    ] },
  { id: 'mopar-disc-front', sys: 'brakes', plate: 'Plate 5-8', label: 'Chrysler/Dodge front disc brake, pin-type single-piston', load: () => import('./plates/mopar-disc-front.js'),
    fits: [
      { make: 'Dodge', model: 'Challenger', from: 1970, to: 1974, note: 'E-body, front disc cars', st: 'sourced', src: ['s2', 's3', 's4', 's5'] },
      { make: 'Dodge', model: 'Charger', from: 1970, to: 1972, note: 'B-body, front disc cars', st: 'sourced', src: ['s1', 's2', 's3', 's5'] },
      { make: 'Dodge', model: 'Coronet', from: 1970, to: 1972, note: 'B-body, front disc cars', st: 'sourced', src: ['s1', 's2', 's3', 's5'] },
      { make: 'Dodge', model: 'Super Bee', from: 1970, to: 1971, note: 'front disc cars', st: 'sourced', src: ['s3', 's4'] },
    ] },
  { id: 'dual-master-cyl-gm', sys: 'brakes', plate: 'Plate 5-9', label: 'Dual master cylinder, GM', load: () => import('./plates/dual-master-cyl.js').then(m => ({ default: m.variant('gm') })),
    fits: [
      { make: 'Chevrolet', model: 'Bel Air', from: 1967, to: 1970, note: 'drum or front disc unit', st: 'sourced', src: ['g9', 'g2', 'c1'] },
      { make: 'Chevrolet', model: 'Impala', from: 1967, to: 1970, note: 'drum or front disc unit', st: 'sourced', src: ['g9', 'g2', 'c1'] },
      { make: 'Chevrolet', model: 'Corvette', from: 1967, to: 1967, note: 'Corvette-specific unit, bore not sourced', st: 'sourced', src: ['g2'] },
      { make: 'Chevrolet', model: 'Chevelle', from: 1967, to: 1975, note: '1 in drum 1967-72; 1-1/8 in front disc 1971 on', st: 'sourced', src: ['g5', 'g6'] },
      { make: 'Chevrolet', model: 'El Camino', from: 1967, to: 1975, note: '1 in drum 1967-72; 1-1/8 in front disc 1971 on', st: 'sourced', src: ['g5', 'g6'] },
      { make: 'Chevrolet', model: 'Camaro', from: 1967, to: 1975, note: '1-1/8 in front disc; drum bore not sourced', st: 'sourced', src: ['g7', 'g2'] },
      { make: 'Chevrolet', model: 'Nova / Chevy II', from: 1967, to: 1974, note: '1 in drum; 1-1/8 in disc 1967-72', st: 'sourced', src: ['g3', 'g4'] },
      { make: 'Chevrolet', model: 'C10 pickup', from: 1967, to: 1970, note: 'power brakes, 1 in', st: 'sourced', src: ['g8', 'g2'] },
      { make: 'Chevrolet', model: 'C10 pickup · Square Body', from: 1973, to: 1975, note: 'front disc, 1-1/8 in', st: 'sourced', src: ['g6'] },
      { make: 'Chevrolet', model: 'K5 Blazer', from: 1973, to: 1975, note: 'front disc, 1-1/8 in', st: 'sourced', src: ['g6'] },
    ] },
  { id: 'dual-master-cyl-ford', sys: 'brakes', plate: 'Plate 5-9', label: 'Dual master cylinder, Ford', load: () => import('./plates/dual-master-cyl.js').then(m => ({ default: m.variant('ford') })),
    fits: [
      { make: 'Ford', model: 'Thunderbird', from: 1967, to: 1967, note: '1 in, factory manual unit', st: 'sourced', src: ['f1'] },
      { make: 'Ford', model: 'Mustang', from: 1967, to: 1972, note: '1 in manual disc or drum 1967-70; power disc 1967-72', st: 'sourced', src: ['f2', 'f3'] },
      { make: 'Ford', model: 'Fairlane', from: 1967, to: 1970, note: '1 in, manual disc or drum', st: 'sourced', src: ['f2'] },
      { make: 'Ford', model: 'Torino', from: 1968, to: 1971, note: '1 in, manual disc or drum', st: 'sourced', src: ['f2'] },
      { make: 'Ford', model: 'Ranchero', from: 1967, to: 1971, note: '1 in, manual disc or drum', st: 'sourced', src: ['f2'] },
    ] },
  { id: 'dual-master-cyl-mopar', sys: 'brakes', plate: 'Plate 5-9', label: 'Dual master cylinder, Chrysler/Dodge', load: () => import('./plates/dual-master-cyl.js').then(m => ({ default: m.variant('mopar') })),
    fits: [
      { make: 'Dodge', model: 'Dart', from: 1967, to: 1975, note: 'drum brakes, 1 in', st: 'sourced', src: ['m2'] },
      { make: 'Dodge', model: 'Coronet', from: 1967, to: 1972, note: 'drum brakes, 1 in', st: 'sourced', src: ['m2'] },
      { make: 'Dodge', model: 'Charger', from: 1967, to: 1972, note: 'drum brakes, 1 in', st: 'sourced', src: ['m2'] },
      { make: 'Dodge', model: 'Challenger', from: 1970, to: 1974, note: 'drum brakes, 1 in', st: 'sourced', src: ['m2'] },
    ] },
];

/* The vehicle the app is showing. The vehicle picker will set this; for now it is the '51 3100. */
export const VEHICLE = { make: 'Chevrolet', model: '3100 pickup · Advance Design', year: 1951, label: '1951 Chevrolet 3100' };

export const fitsVehicle = (entry, v = VEHICLE) =>
  !entry.fits || entry.fits.some(f => f.make === v.make && f.model === v.model && v.year >= f.from && v.year <= f.to);

export const fitLabel = f => `${f.from === f.to ? f.from : f.from + '–' + f.to} ${f.make} ${f.model.split(' · ')[0]}${f.note ? ' (' + f.note + ')' : ''}`;
