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
  { id: 'gm-sla-front', sys: 'suspension', plate: 'Plate 3-2', label: 'Coil-spring A-arm front suspension (GM)', load: () => import('./plates/gm-sla-front.js'),
    fits: [{ make: 'Chevrolet', model: 'C10 pickup', from: 1963, to: 1966, note: '2WD', st: 'sourced', src: ['g1', 'g4'] },
      { make: 'Chevrolet', model: 'C10 pickup', from: 1967, to: 1972, note: '2WD', st: 'sourced', src: ['g1', 'g3'] }] },
  { id: 'ford-twin-ibeam', sys: 'suspension', plate: 'Plate 3-3', label: 'Twin I-Beam front suspension (Ford truck)', load: () => import('./plates/ford-twin-ibeam.js'),
    fits: [{ make: 'Ford', model: 'F-100 pickup', from: 1965, to: 1966, note: '2WD', st: 'sourced', src: ['f1', 'f4'] },
      { make: 'Ford', model: 'F-100 pickup', from: 1967, to: 1975, note: '2WD', st: 'sourced', src: ['f1', 'f3'] }] },
  { id: 'ford-shock-tower-sla', sys: 'suspension', plate: 'Plate 3-4', label: 'Shock-tower front suspension (Ford car)', load: () => import('./plates/ford-shock-tower-sla.js'),
    fits: [{ make: 'Ford', model: 'Mustang', from: 1965, to: 1973, st: 'sourced', src: ['m1', 'm2', 'm3'] },
      { make: 'Ford', model: 'Falcon', from: 1960, to: 1970, st: 'sourced', src: ['m2', 'm3'] },
      { make: 'Ford', model: 'Fairlane', from: 1966, to: 1970, st: 'sourced', src: ['m2', 'm3'] },
      { make: 'Ford', model: 'Torino', from: 1968, to: 1971, st: 'sourced', src: ['m2', 'm3'] },
      { make: 'Ford', model: 'Ranchero', from: 1960, to: 1971, st: 'sourced', src: ['m3'] }] },
  { id: 'mopar-torsion-bar', sys: 'suspension', plate: 'Plate 3-5', label: 'Torsion-bar front suspension (Mopar)', load: () => import('./plates/mopar-torsion-bar.js'),
    fits: [{ make: 'Dodge', model: 'Dart', from: 1963, to: 1975, note: 'A-body', st: 'sourced', src: ['p1', 'p2'] },
      { make: 'Dodge', model: 'Coronet', from: 1965, to: 1972, note: 'B-body', st: 'sourced', src: ['p1', 'p2'] },
      { make: 'Dodge', model: 'Charger', from: 1966, to: 1972, note: 'B-body', st: 'sourced', src: ['p1', 'p2'] },
      { make: 'Dodge', model: 'Super Bee', from: 1968, to: 1971, note: 'B-body', st: 'sourced', src: ['p1', 'p2'] },
      { make: 'Dodge', model: 'Challenger', from: 1970, to: 1974, note: 'E-body', st: 'sourced', src: ['p1', 'p2'] }] },
  { id: 'saginaw-steering-box', sys: 'suspension', plate: 'Plate 3-6', label: 'Manual steering gear (Saginaw)', load: () => import('./plates/saginaw-steering-box.js'),
    fits: [{ make: 'Chevrolet', model: 'Chevelle', from: 1965, to: 1975, note: 'manual steering', st: 'sourced', src: ['b4'] },
      { make: 'Chevrolet', model: 'El Camino', from: 1965, to: 1975, note: 'manual steering', st: 'sourced', src: ['b4'] },
      { make: 'Chevrolet', model: 'Camaro', from: 1970, to: 1975, note: 'manual steering', st: 'sourced', src: ['b5'] },
      { make: 'Chevrolet', model: 'Nova / Chevy II', from: 1970, to: 1975, note: 'manual steering', st: 'sourced', src: ['b5'] },
      { make: 'Chevrolet', model: 'Impala', from: 1970, to: 1975, note: 'manual steering', st: 'sourced', src: ['b5'] },
      { make: 'Chevrolet', model: 'Bel Air', from: 1970, to: 1974, note: 'manual steering', st: 'sourced', src: ['b5'] }] },
];

/* The vehicle the app is showing. The vehicle picker will set this; for now it is the '51 3100. */
export const VEHICLE = { make: 'Chevrolet', model: '3100 pickup · Advance Design', year: 1951, label: '1951 Chevrolet 3100' };

export const fitsVehicle = (entry, v = VEHICLE) =>
  !entry.fits || entry.fits.some(f => f.make === v.make && f.model === v.model && v.year >= f.from && v.year <= f.to);

export const fitLabel = f => `${f.from === f.to ? f.from : f.from + '–' + f.to} ${f.make} ${f.model.split(' · ')[0]}${f.note ? ' (' + f.note + ')' : ''}`;
