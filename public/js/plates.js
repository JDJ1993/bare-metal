/* Shop-manual plate registry. One plate = one module in ./plates/ with a default export:
   { PLATE, PARTS, STEPS, SOURCES, build(mats) -> {G, ctx}, view:{center,dir}, mainAxis, showAt0, axes, kid(), extra() }
   See plates/brakes-front.js for the reference implementation. Add a plate by adding one line here. */
export const PLATE_LIST = [
  { id: 'brakes-front', sys: 'brakes', plate: 'Plate 5-1', label: 'Front wheel brake, driver side', load: () => import('./plates/brakes-front.js') },
  { id: 'brakes-rear', sys: 'brakes', plate: 'Plate 5-2', label: 'Rear wheel brake and axle end, driver side', load: () => import('./plates/brakes-rear.js') },
  { id: 'front-susp', sys: 'suspension', plate: 'Plate 3-1', label: 'Front axle end and steering knuckle', load: () => import('./plates/front-susp.js') },
];
