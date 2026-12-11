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
  { id: 'chevy-216-235-i6', sys: 'engine', plate: 'Plate 1-1', label: 'Chevrolet 216 / 235 inline six, full engine', load: () => import('./plates/chevy-216-235-i6.js'),
    fits: [
      { make: 'Chevrolet', model: '3100 pickup · Advance Design', from: 1951, to: 1951, note: '216', st: 'sourced', src: ['s2'] },
      { make: 'Chevrolet', model: '3100 pickup · Advance Design', from: 1954, to: 1954, note: '235', st: 'sourced', src: ['s3'] },
      { make: 'Chevrolet', model: 'Bel Air', from: 1950, to: 1952, note: '216 with manual, 235 with Powerglide', st: 'sourced', src: ['s1', 's4'] },
      { make: 'Chevrolet', model: 'Bel Air', from: 1953, to: 1961, note: '235 six', st: 'sourced', src: ['s1'] },
      { make: 'Chevrolet', model: 'Impala', from: 1958, to: 1961, note: '235 six', st: 'sourced', src: ['s1'] },
      { make: 'Chevrolet', model: '3100 pickup · Task Force', from: 1955, to: 1959, note: '235 six', st: 'sourced', src: ['s1'] },
      { make: 'Chevrolet', model: 'C10 pickup', from: 1960, to: 1962, note: '235 six', st: 'sourced', src: ['s1'] },
    ] },
  { id: 'chevy-sbc', sys: 'engine', plate: 'Plate 1-2', label: 'Chevrolet small-block V8, full engine', load: () => import('./plates/chevy-sbc.js'),
    fits: [
      { make: 'Chevrolet', model: 'Bel Air', from: 1955, to: 1956, note: '265', st: 'sourced', src: ['s1'] },
      { make: 'Chevrolet', model: 'Corvette', from: 1955, to: 1956, note: '265', st: 'sourced', src: ['s1'] },
      { make: 'Chevrolet', model: 'Corvette', from: 1964, to: 1965, note: '327', st: 'sourced', src: ['s1'] },
      { make: 'Chevrolet', model: 'Corvette', from: 1969, to: 1975, note: '350', st: 'sourced', src: ['s1'] },
      { make: 'Chevrolet', model: 'Camaro', from: 1967, to: 1975, note: '302, 350', st: 'sourced', src: ['s1'] },
      { make: 'Chevrolet', model: 'Nova / Chevy II', from: 1968, to: 1975, note: '350', st: 'sourced', src: ['s1'] },
      { make: 'Chevrolet', model: 'Impala', from: 1969, to: 1975, note: '350', st: 'sourced', src: ['s1'] },
      { make: 'Chevrolet', model: 'Chevelle', from: 1969, to: 1969, note: '350', st: 'sourced', src: ['s1'] },
      { make: 'Chevrolet', model: 'El Camino', from: 1969, to: 1969, note: '350', st: 'sourced', src: ['s1'] },
      { make: 'Chevrolet', model: 'C10 pickup', from: 1970, to: 1972, note: '350', st: 'sourced', src: ['s1'] },
      { make: 'Chevrolet', model: 'C10 pickup · Square Body', from: 1973, to: 1975, note: '350', st: 'sourced', src: ['s1'] },
    ] },
  { id: 'ford-small-block', sys: 'engine', plate: 'Plate 1-3', label: 'Ford small-block V8 (Windsor), full engine', load: () => import('./plates/ford-small-block.js'),
    fits: [
      { make: 'Ford', model: 'Fairlane', from: 1962, to: 1970, note: '221, 260, 289, 302, 351W', st: 'sourced', src: ['s1'] },
      { make: 'Ford', model: 'Falcon', from: 1963, to: 1964, note: '260', st: 'sourced', src: ['s1'] },
      { make: 'Ford', model: 'Falcon', from: 1966, to: 1970, note: '302', st: 'sourced', src: ['s1'] },
      { make: 'Ford', model: 'Mustang', from: 1965, to: 1973, note: '260, 289, 302, 351W', st: 'sourced', src: ['s1'] },
      { make: 'Ford', model: 'Galaxie', from: 1963, to: 1963, note: '260', st: 'sourced', src: ['s1'] },
      { make: 'Ford', model: 'Galaxie', from: 1968, to: 1974, note: '302, 351W', st: 'sourced', src: ['s1'] },
      { make: 'Ford', model: 'Torino', from: 1969, to: 1975, note: '302, 351W', st: 'sourced', src: ['s1'] },
      { make: 'Ford', model: 'Ranchero', from: 1972, to: 1975, note: '302', st: 'sourced', src: ['s1'] },
      { make: 'Ford', model: 'Bronco', from: 1969, to: 1975, note: '302', st: 'sourced', src: ['s1'] },
      { make: 'Ford', model: 'F-100 pickup', from: 1969, to: 1975, note: '302', st: 'sourced', src: ['s1'] },
    ] },
  { id: 'mopar-la', sys: 'engine', plate: 'Plate 1-4', label: 'Chrysler LA small-block V8, full engine', load: () => import('./plates/mopar-la.js'),
    fits: [
      { make: 'Dodge', model: 'Dart', from: 1964, to: 1975, note: '273, 318, 340, 360', st: 'sourced', src: ['s1'] },
      { make: 'Dodge', model: 'Coronet', from: 1965, to: 1969, note: '273', st: 'sourced', src: ['s1'] },
      { make: 'Dodge', model: 'Coronet', from: 1974, to: 1975, note: '360', st: 'sourced', src: ['s1'] },
      { make: 'Dodge', model: 'Challenger', from: 1970, to: 1970, note: '340', st: 'sourced', src: ['s1'] },
      { make: 'Dodge', model: 'Challenger', from: 1974, to: 1974, note: '360', st: 'sourced', src: ['s1'] },
      { make: 'Dodge', model: 'Charger', from: 1974, to: 1975, note: '360', st: 'sourced', src: ['s1'] },
      { make: 'Dodge', model: 'D100 Sweptline pickup', from: 1971, to: 1971, note: '360', st: 'sourced', src: ['s1'] },
      { make: 'Dodge', model: 'D100 pickup', from: 1972, to: 1975, note: '360', st: 'sourced', src: ['s1'] },
    ] },
];

/* The vehicle the app is showing. The vehicle picker will set this; for now it is the '51 3100. */
export const VEHICLE = { make: 'Chevrolet', model: '3100 pickup · Advance Design', year: 1951, label: '1951 Chevrolet 3100' };

export const fitsVehicle = (entry, v = VEHICLE) =>
  !entry.fits || entry.fits.some(f => f.make === v.make && f.model === v.model && v.year >= f.from && v.year <= f.to);

export const fitLabel = f => `${f.from === f.to ? f.from : f.from + '–' + f.to} ${f.make} ${f.model.split(' · ')[0]}${f.note ? ' (' + f.note + ')' : ''}`;
