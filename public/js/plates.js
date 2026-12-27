/* Shop-manual plate registry. One plate = one module in ./plates/ with a default export:
   { PLATE, PARTS, STEPS, SOURCES, build(mats) -> {G, ctx}, view:{center,dir}, mainAxis, showAt0, axes, kid(), extra() }
   See plates/brakes-front.js for the reference implementation. Add a plate by adding one entry here.

   Only list assemblies that belong to the truck in truck.js. fit records why: st is 'sourced' or 'draft', src lists source
   ids from the plate's own SOURCES that say the '51 half-ton used this assembly, note is an optional qualifier. */
export const PLATE_LIST = [
  { id: 'chevy-216-235-i6', sys: 'engine', plate: 'Plate 1-1', label: 'Chevrolet 216 / 235 inline six, full engine', load: () => import('./plates/chevy-216-235-i6.js'),
    fit: { note: '216', st: 'sourced', src: ['s2'] } },
  { id: 'front-susp', sys: 'suspension', plate: 'Plate 3-1', label: 'Front axle end and steering knuckle', load: () => import('./plates/front-susp.js'),
    fit: { st: 'sourced', src: ['s6', 's8', 's2', 's4'] } },
  { id: 'brakes-front', sys: 'brakes', plate: 'Plate 5-1', label: 'Front wheel brake, driver side', load: () => import('./plates/brakes-front.js'),
    fit: { st: 'sourced', src: ['s6', 's1', 's2', 's3'] } },
  { id: 'brakes-rear', sys: 'brakes', plate: 'Plate 5-2', label: 'Rear wheel brake and axle end, driver side', load: () => import('./plates/brakes-rear.js'),
    fit: { st: 'sourced', src: ['s7', 's8', 's11'] } },
  { id: 'master-cyl', sys: 'brakes', plate: 'Plate 5-3', label: 'Brake master cylinder', load: () => import('./plates/master-cyl.js'),
    fit: { st: 'sourced', src: ['s1', 's9'] } },
  { id: 'carburetor', sys: 'fuel', plate: 'Plate 6-1', label: 'Carburetor, Rochester B', load: () => import('./plates/carburetor.js'),
    fit: { st: 'sourced', src: ['s8', 's1'] } },
  { id: 'gm-3-speed-manual', sys: 'drivetrain', plate: 'Plate 7-1', label: 'GM 3-speed synchromesh manual (column shift)', load: () => import('./plates/gm-3-speed-manual.js'),
    fit: { note: '3-speed', st: 'sourced', src: ['s1', 's2', 's3'] } },
];
