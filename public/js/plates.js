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
    fits: [{ make: 'Chevrolet', model: '3100 pickup · Advance Design', from: 1951, to: 1951, note: '½-ton', st: 'sourced', src: ['s6', 's1', 's2', 's3'] }] },
  { id: 'front-susp', sys: 'suspension', plate: 'Plate 3-1', label: 'Front axle end and steering knuckle', load: () => import('./plates/front-susp.js'),
    fits: [{ make: 'Chevrolet', model: '3100 pickup · Advance Design', from: 1951, to: 1951, note: '½-ton', st: 'sourced', src: ['s6', 's8', 's2', 's4'] }] },
  { id: 'brakes-rear', sys: 'brakes', plate: 'Plate 5-2', label: 'Rear wheel brake and axle end, driver side', load: () => import('./plates/brakes-rear.js'),
    fits: [{ make: 'Chevrolet', model: '3100 pickup · Advance Design', from: 1951, to: 1951, note: '½-ton', st: 'sourced', src: ['s7', 's8', 's11'] }] },
  { id: 'master-cyl', sys: 'brakes', plate: 'Plate 5-3', label: 'Brake master cylinder', load: () => import('./plates/master-cyl.js'),
    fits: [{ make: 'Chevrolet', model: '3100 pickup · Advance Design', from: 1951, to: 1951, note: '½-ton', st: 'sourced', src: ['s1', 's9'] }] },
  { id: 'carburetor', sys: 'fuel', plate: 'Plate 6-1', label: 'Carburetor, Rochester B', load: () => import('./plates/carburetor.js'),
    fits: [{ make: 'Chevrolet', model: '3100 pickup · Advance Design', from: 1951, to: 1951, note: '½-ton', st: 'sourced', src: ['s8', 's1'] }] },
];

/* The vehicle the app is showing. The vehicle picker will set this; for now it is the '51 3100. */
export const VEHICLE = { make: 'Chevrolet', model: '3100 pickup · Advance Design', year: 1951, label: '1951 Chevrolet 3100' };

export const fitsVehicle = (entry, v = VEHICLE) =>
  !entry.fits || entry.fits.some(f => f.make === v.make && f.model === v.model && v.year >= f.from && v.year <= f.to);

export const fitLabel = f => `${f.from === f.to ? f.from : f.from + '–' + f.to} ${f.make} ${f.model.split(' · ')[0]}${f.note ? ' (' + f.note + ')' : ''}`;
