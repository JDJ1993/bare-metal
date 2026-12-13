/* Shop-manual plate registry. One plate = one module in ./plates/ with a default export:
   { PLATE, PARTS, STEPS, SOURCES, build(mats) -> {G, ctx}, view:{center,dir}, mainAxis, showAt0, axes, kid(), extra() }
   See plates/brakes-front.js for the reference implementation. Add a plate by adding one line here.

   Plates are per ASSEMBLY, not per vehicle: one plate lists every vehicle that used that assembly in `fits`.
   fits: [{ make, model, from, to, note?, st, src }]
     make/model match the catalog (js/catalog.js MODELS), e.g. 'Chevrolet', '3100 pickup · Advance Design'.
     from/to are model years (inclusive). st is 'sourced' or 'draft'. src lists source ids from the plate's SOURCES.
   Optional, to narrow a row below model level (both are ids from catalog.js):
     sub: ['boss302', 'mach1']  only these sub-models (SUBS ids for that make|model)
     eq:  ['ford-9in']          only vehicles with this factory equipment (EQ ids, all from one system: engine,
                                trans, axle, brakes or susp). Use eq for "where equipped" rows.
   A row without sub/eq fits every version of the model in those years, as before.
   Only list a vehicle when a source says it used this assembly. Leave it out if unsure. */
export const PLATE_LIST = [
  { id: 'brakes-front', sys: 'brakes', plate: 'Plate 5-1', label: 'Front wheel brake, driver side', load: () => import('./plates/brakes-front.js'),
    fits: [{ make: 'Chevrolet', model: '3100 pickup · Advance Design', from: 1951, to: 1951, sub: ['3100'], st: 'sourced', src: ['s6', 's1', 's2', 's3'] }] },
  { id: 'front-susp', sys: 'suspension', plate: 'Plate 3-1', label: 'Front axle end and steering knuckle', load: () => import('./plates/front-susp.js'),
    fits: [{ make: 'Chevrolet', model: '3100 pickup · Advance Design', from: 1951, to: 1951, sub: ['3100'], st: 'sourced', src: ['s6', 's8', 's2', 's4'] }] },
  { id: 'brakes-rear', sys: 'brakes', plate: 'Plate 5-2', label: 'Rear wheel brake and axle end, driver side', load: () => import('./plates/brakes-rear.js'),
    fits: [{ make: 'Chevrolet', model: '3100 pickup · Advance Design', from: 1951, to: 1951, sub: ['3100'], st: 'sourced', src: ['s7', 's8', 's11'] }] },
  { id: 'master-cyl', sys: 'brakes', plate: 'Plate 5-3', label: 'Brake master cylinder', load: () => import('./plates/master-cyl.js'),
    fits: [{ make: 'Chevrolet', model: '3100 pickup · Advance Design', from: 1951, to: 1951, sub: ['3100'], st: 'sourced', src: ['s1', 's9'] }] },
  { id: 'carburetor', sys: 'fuel', plate: 'Plate 6-1', label: 'Carburetor, Rochester B', load: () => import('./plates/carburetor.js'),
    fits: [{ make: 'Chevrolet', model: '3100 pickup · Advance Design', from: 1951, to: 1951, sub: ['3100'], st: 'sourced', src: ['s8', 's1'] }] },
  { id: 'gm-10-12-bolt', sys: 'drivetrain', plate: 'Plate 4-1', label: 'Rear axle, GM 10-bolt and 12-bolt (car)', load: () => import('./plates/gm-10-12-bolt.js'),
    fits: [
      { make: 'Chevrolet', model: 'Chevelle', from: 1964, to: 1972, note: '12-bolt or 10-bolt', st: 'sourced', src: ['g4', 'g5', 'g1'] },
      { make: 'Chevrolet', model: 'Camaro', from: 1967, to: 1972, note: '12-bolt or 10-bolt', st: 'sourced', src: ['g3', 'g4'] },
      { make: 'Chevrolet', model: 'Nova / Chevy II', from: 1964, to: 1972, note: '12-bolt or 10-bolt', st: 'sourced', src: ['g3', 'g5'] },
      { make: 'Chevrolet', model: 'Impala', from: 1964, to: 1972, note: '12-bolt or 10-bolt', st: 'sourced', src: ['g3'] },
      { make: 'Chevrolet', model: 'Bel Air', from: 1964, to: 1972, note: '12-bolt or 10-bolt', st: 'sourced', src: ['g3'] },
      { make: 'Chevrolet', model: 'El Camino', from: 1965, to: 1972, note: '12-bolt or 10-bolt', st: 'sourced', src: ['g3'] },
      { make: 'Chevrolet', model: 'Chevelle', from: 1973, to: 1975, note: '10-bolt 8.5', st: 'draft', src: ['g1', 'g2'] },
      { make: 'Chevrolet', model: 'Camaro', from: 1973, to: 1975, note: '10-bolt 8.5', st: 'draft', src: ['g1', 'g2'] },
      { make: 'Chevrolet', model: 'Nova / Chevy II', from: 1973, to: 1975, note: '10-bolt 8.5', st: 'draft', src: ['g1', 'g2'] },
      { make: 'Chevrolet', model: 'El Camino', from: 1973, to: 1975, note: '10-bolt 8.5', st: 'draft', src: ['g1', 'g2'] },
    ] },
  { id: 'ford-9-inch', sys: 'drivetrain', plate: 'Plate 4-2', label: 'Rear axle, Ford 9-inch', load: () => import('./plates/ford-9-inch.js'),
    fits: [
      { make: 'Ford', model: 'F-100 pickup', from: 1957, to: 1966, note: 'where equipped', st: 'sourced', src: ['f1'] },
      { make: 'Ford', model: 'F-100 pickup', from: 1967, to: 1975, note: 'where equipped', st: 'sourced', src: ['f1'] },
      { make: 'Ford', model: 'Bronco', from: 1966, to: 1975, st: 'sourced', src: ['f1', 'f2'] },
      { make: 'Ford', model: 'Mustang', from: 1965, to: 1973, note: 'where equipped', st: 'sourced', src: ['f1', 'f2'] },
      { make: 'Ford', model: 'Fairlane', from: 1957, to: 1970, note: 'where equipped', st: 'sourced', src: ['f1', 'f2'] },
      { make: 'Ford', model: 'Thunderbird', from: 1957, to: 1971, note: 'where equipped', st: 'sourced', src: ['f1'] },
      { make: 'Ford', model: 'Ranchero', from: 1957, to: 1959, note: 'where equipped', st: 'sourced', src: ['f1', 'f2'] },
      { make: 'Ford', model: 'Ranchero', from: 1967, to: 1973, note: 'where equipped', st: 'sourced', src: ['f1', 'f2'] },
      { make: 'Ford', model: 'Torino', from: 1968, to: 1973, note: 'where equipped', st: 'sourced', src: ['f2'] },
      { make: 'Ford', model: 'Galaxie', from: 1969, to: 1974, note: 'where equipped', st: 'draft', src: ['f2'] },
    ] },
  { id: 'chrysler-8-75', sys: 'drivetrain', plate: 'Plate 4-3', label: 'Rear axle, Chrysler 8-3/4', load: () => import('./plates/chrysler-8-75.js'),
    fits: [
      { make: 'Dodge', model: 'Dart', from: 1964, to: 1975, note: 'where equipped', st: 'sourced', src: ['c1'] },
      { make: 'Dodge', model: 'Coronet', from: 1965, to: 1974, note: 'where equipped', st: 'sourced', src: ['c1'] },
      { make: 'Dodge', model: 'Charger', from: 1966, to: 1974, note: 'where equipped', st: 'sourced', src: ['c1'] },
      { make: 'Dodge', model: 'Super Bee', from: 1968, to: 1971, note: 'where equipped', st: 'sourced', src: ['c1'] },
      { make: 'Dodge', model: 'Challenger', from: 1970, to: 1974, note: 'where equipped', st: 'sourced', src: ['c1'] },
      { make: 'Dodge', model: 'Polara', from: 1965, to: 1973, note: 'where equipped', st: 'sourced', src: ['c1'] },
      { make: 'Dodge', model: 'D100 Sweptline pickup', from: 1961, to: 1971, note: 'where equipped', st: 'draft', src: ['c1'] },
      { make: 'Dodge', model: 'D100 pickup', from: 1972, to: 1974, note: 'where equipped', st: 'draft', src: ['c1'] },
    ] },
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
  { id: 'chevy-bbc', sys: 'engine', plate: 'Plate 1-5', label: 'Chevrolet big-block V8 (Mark IV), full engine', load: () => import('./plates/chevy-bbc.js'),
    fits: [
      { make: 'Chevrolet', model: 'Chevelle', from: 1965, to: 1975, note: '396 1965-72, 454 1970-75', eq: ['chev-396-325', 'chev-396-350', 'chev-396-375', 'chev-396-z16', 'chev-402', 'chev-427-l72', 'chev-427-zl1', 'chev-454', 'chev-454-ls5', 'chev-454-ls6'], st: 'sourced', src: ['s1'] },
      { make: 'Chevrolet', model: 'Camaro', from: 1967, to: 1972, note: '396; 427 1968-69', eq: ['chev-396-325', 'chev-396-350', 'chev-396-375', 'chev-396-z16', 'chev-402', 'chev-427-l72', 'chev-427-zl1', 'chev-454', 'chev-454-ls5', 'chev-454-ls6'], st: 'sourced', src: ['s1'] },
      { make: 'Chevrolet', model: 'Impala', from: 1965, to: 1975, note: '396, 427, 454', eq: ['chev-396-325', 'chev-396-350', 'chev-396-375', 'chev-396-z16', 'chev-402', 'chev-427-l72', 'chev-427-zl1', 'chev-454', 'chev-454-ls5', 'chev-454-ls6'], st: 'sourced', src: ['s1'] },
      { make: 'Chevrolet', model: 'Bel Air', from: 1965, to: 1972, note: '396', eq: ['chev-396-325', 'chev-396-350', 'chev-396-375', 'chev-396-z16', 'chev-402', 'chev-427-l72', 'chev-427-zl1', 'chev-454', 'chev-454-ls5', 'chev-454-ls6'], st: 'sourced', src: ['s1'] },
      { make: 'Chevrolet', model: 'Corvette', from: 1965, to: 1974, note: '396 1965, 427 1966-69, 454 1970-74', eq: ['chev-396-325', 'chev-396-350', 'chev-396-375', 'chev-396-z16', 'chev-402', 'chev-427-l72', 'chev-427-zl1', 'chev-454', 'chev-454-ls5', 'chev-454-ls6'], st: 'sourced', src: ['s1'] },
      { make: 'Chevrolet', model: 'El Camino', from: 1966, to: 1975, note: '396 1966-70, 454 1970-75', eq: ['chev-396-325', 'chev-396-350', 'chev-396-375', 'chev-396-z16', 'chev-402', 'chev-427-l72', 'chev-427-zl1', 'chev-454', 'chev-454-ls5', 'chev-454-ls6'], st: 'sourced', src: ['s1'] },
      { make: 'Chevrolet', model: 'Nova / Chevy II', from: 1968, to: 1970, note: '396', eq: ['chev-396-325', 'chev-396-350', 'chev-396-375', 'chev-396-z16', 'chev-402', 'chev-427-l72', 'chev-427-zl1', 'chev-454', 'chev-454-ls5', 'chev-454-ls6'], st: 'sourced', src: ['s1'] },
      { make: 'Chevrolet', model: 'C10 pickup', from: 1970, to: 1972, note: '402', eq: ['chev-396-325', 'chev-396-350', 'chev-396-375', 'chev-396-z16', 'chev-402', 'chev-427-l72', 'chev-427-zl1', 'chev-454', 'chev-454-ls5', 'chev-454-ls6'], st: 'sourced', src: ['s1'] },
    ] },
  { id: 'ford-fe', sys: 'engine', plate: 'Plate 1-6', label: 'Ford FE big-block V8, full engine', load: () => import('./plates/ford-fe.js'),
    fits: [
      { make: 'Ford', model: 'Mustang', from: 1968, to: 1970, note: '428 Cobra Jet', eq: ['ford-390-2v', 'ford-390-4v', 'ford-428-cj'], st: 'sourced', src: ['s1'] },
      { make: 'Ford', model: 'Torino', from: 1968, to: 1969, note: '428 Cobra Jet', eq: ['ford-390-2v', 'ford-390-4v', 'ford-428-cj'], st: 'sourced', src: ['s1'] },
      { make: 'Ford', model: 'Galaxie', from: 1966, to: 1966, note: '428 (7-Litre)', eq: ['ford-390-2v', 'ford-390-4v', 'ford-428-cj'], st: 'sourced', src: ['s1'] },
      { make: 'Ford', model: 'Thunderbird', from: 1958, to: 1960, note: '352 V8 (not the optional 430)', st: 'sourced', src: ['s1'] },
      { make: 'Ford', model: 'F-100 pickup', from: 1968, to: 1975, note: '360, 390', eq: ['ford-390-2v', 'ford-390-4v', 'ford-428-cj'], st: 'sourced', src: ['s1', 's2'] },
    ] },
  { id: 'mopar-b-rb', sys: 'engine', plate: 'Plate 1-7', label: 'Chrysler B and RB big-block V8, full engine', load: () => import('./plates/mopar-b-rb.js'),
    fits: [
      { make: 'Dodge', model: 'Charger', from: 1966, to: 1971, note: '361 1966, 383 1967-71, 440', eq: ['mopar-361', 'mopar-383-2v', 'mopar-383-4v', 'mopar-400', 'mopar-440', 'mopar-440-6'], st: 'sourced', src: ['s1'] },
      { make: 'Dodge', model: 'Coronet', from: 1965, to: 1971, note: '383, 440', eq: ['mopar-361', 'mopar-383-2v', 'mopar-383-4v', 'mopar-400', 'mopar-440', 'mopar-440-6'], st: 'sourced', src: ['s1'] },
      { make: 'Dodge', model: 'Super Bee', from: 1968, to: 1971, note: '383, 440', eq: ['mopar-361', 'mopar-383-2v', 'mopar-383-4v', 'mopar-400', 'mopar-440', 'mopar-440-6'], st: 'sourced', src: ['s1'] },
      { make: 'Dodge', model: 'Challenger', from: 1970, to: 1971, note: '383, 440', eq: ['mopar-361', 'mopar-383-2v', 'mopar-383-4v', 'mopar-400', 'mopar-440', 'mopar-440-6'], st: 'sourced', src: ['s1'] },
      { make: 'Dodge', model: 'Polara', from: 1960, to: 1971, note: '383; 361, 413, 440', eq: ['mopar-361', 'mopar-383-2v', 'mopar-383-4v', 'mopar-400', 'mopar-440', 'mopar-440-6'], st: 'sourced', src: ['s1'] },
    ] },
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

/* The vehicle the app is showing: make, model, year, sub-model and picked factory options (see catalog.js).
   The vehicle picker changes it with setVehicle(); listeners get a 'vehiclechange' event on window. */
import { subsFor, subRecord, equipped, vehicleLabel, modelLine, EQ, eqIs } from './catalog.js';
const DEFAULT_VEHICLE = { make: 'Chevrolet', model: '3100 pickup · Advance Design', year: 1951, sub: '3100', cfg: {} };
function readVehicle() {
  try {
    const q = new URLSearchParams(location.search).get('v');
    const v = q ? (([make, model, year, sub]) => ({ make, model, year: +year, sub: sub || null, cfg: {} }))(q.split('|')) : JSON.parse(localStorage.getItem('bm.vehicle') || 'null');
    const g = v && modelLine(v.make, v.model, v.year);
    if (g && v.year >= g[1] && v.year <= g[2]) return { ...v, cfg: v.cfg || {}, sub: subsFor(v.make, v.model, v.year).some(s => s.id === v.sub) ? v.sub : null };
  } catch (e) { /* fall through to the default */ }
  return { ...DEFAULT_VEHICLE, cfg: {} };
}
export const VEHICLE = readVehicle();
Object.defineProperty(VEHICLE, 'label', { get() { return vehicleLabel(this); }, enumerable: false });
export function setVehicle(patch) {
  Object.assign(VEHICLE, patch);
  if (!subsFor(VEHICLE.make, VEHICLE.model, VEHICLE.year).some(s => s.id === VEHICLE.sub)) VEHICLE.sub = null;
  try { localStorage.setItem('bm.vehicle', JSON.stringify({ make: VEHICLE.make, model: VEHICLE.model, year: VEHICLE.year, sub: VEHICLE.sub, cfg: VEHICLE.cfg })); } catch (e) { /* private mode */ }
  dispatchEvent(new CustomEvent('vehiclechange', { detail: VEHICLE }));
}

/* How well one plate registry entry fits a vehicle: 'yes', 'some' (fits some versions or options of it) or 'no'.
   A fits row with no `sub` and no `eq` fits every version of that model in those years (the original contract). */
const RANK = { no: 0, some: 1, yes: 2 };
function rowLevel(f, v) {
  if (f.make !== v.make || f.model !== v.model || v.year < f.from || v.year > f.to) return 'no';
  const subs = subsFor(v.make, v.model, v.year), cur = subRecord(v);
  let lvl = 'yes';
  if (f.sub && f.sub.length) {
    if (cur) { if (!f.sub.includes(cur.id)) return 'no'; }
    else if (!subs.length || !subs.every(s => f.sub.includes(s.id))) lvl = 'some';
  }
  if (f.eq && f.eq.length) {
    const sys = EQ[f.eq[0]] ? EQ[f.eq[0]].sys : null;
    const hit = id => f.eq.some(w => eqIs(id, w));
    const offers = s => (s.eq && s.eq[sys] || []).some(hit);
    const unknown = s => !(s.eq && s.eq[sys] && s.eq[sys].length);
    if (cur) {
      if (hit(equipped(v)[sys])) return lvl;
      return offers(cur) || unknown(cur) ? 'some' : 'no';
    }
    const cand = f.sub ? subs.filter(s => f.sub.includes(s.id)) : subs;
    return !cand.length || cand.some(s => offers(s) || unknown(s)) ? 'some' : 'no';
  }
  return lvl;
}
export function fitLevel(entry, v = VEHICLE) {
  if (!entry.fits) return 'yes';
  return entry.fits.reduce((best, f) => { const l = rowLevel(f, v); return RANK[l] > RANK[best] ? l : best; }, 'no');
}
export const fitsVehicle = (entry, v = VEHICLE) => fitLevel(entry, v) === 'yes';

export const fitLabel = f => {
  const subNames = f.sub ? [...new Set(f.sub.map(id => { const s = (subsFor(f.make, f.model, f.from).concat(subsFor(f.make, f.model, f.to))).find(x => x.id === id); return s ? s.name.replace(/ \(.*\)$/, '') : id; }))] : [];
  const eqNames = f.eq ? f.eq.map(id => EQ[id] ? EQ[id].name : id) : [];
  const extra = [...subNames, ...eqNames, ...(f.note ? [f.note] : [])].join('; ');
  return `${f.from === f.to ? f.from : f.from + '–' + f.to} ${f.make} ${f.model.split(' · ')[0]}${extra ? ' (' + extra + ')' : ''}`;
};
