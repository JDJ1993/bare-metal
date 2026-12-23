/* Which body and running-gear layout the Vehicle view draws for each catalog model line.
   `like` names a body shaped after the real vehicle (likeness.js); every catalog
   line has one. The wb, fo, ro, w, belt and roof numbers here are rough proportions for the generic era body
   (bodies.js), the fallback when a line has no `like`; they are not published dimensions. Running gear follows the equipment the picked sub-model lists in
   catalog.js where it can (engine layout, automatic vs manual, disc vs drum); otherwise a common layout for the
   type. Paint colors are just period-style colors, not factory paint codes. */
import { EQ, equipped, eqIs } from './catalog.js';

const C = { seafoam: '#6a9484', green: '#3f5e4b', red: '#7d1d1a', blue: '#2c4a6b', cream: '#d9cfb4', black: '#121314', teal: '#2f6f6c', yellow: '#c99a1e', orange: '#b5541c', silver: '#9aa1a6', maroon: '#4e1a22', aqua: '#7fb3ad', copper: '#8a4a2a', lime: '#7a8f2a', white: '#e8e6df', plum: '#4b2a52', gold: '#a88a48', brown: '#4a3426' };

/* model line -> (year) => spec. arch: pickup | utility | round50 | full | mid | pony | sports | ute */
const MAP = {
  'Chevrolet|3100 pickup · Advance Design': () => ({ arch: 'pickup', round: true, step: true, tankCab: true, wb: 2.946, color: C.seafoam, engine: 'i6', fs: 'beam', rs: 'leaf' }),
  'Chevrolet|3100 pickup · Task Force': () => ({ arch: 'pickup', round: true, wb: 2.92, color: C.aqua, engine: 'i6', fs: 'beam', rs: 'leaf' }),
  'Chevrolet|C10 pickup': y => y <= 1966 ? { arch: 'pickup', wb: 2.92, color: C.cream, engine: 'i6', fs: y <= 1962 ? 'torsion' : 'sla', rs: 'coil', quad: y <= 1962, belt: 1.12, roof: 1.74 }
    : y <= 1972 ? { arch: 'pickup', wb: 2.92, color: C.orange, engine: 'v8', fs: 'sla', rs: 'coil', strip: true, tankCab: true, belt: 1.1, roof: 1.72, like: 'c10_67', year: y, shape: '1967-72 C10 Fleetside, short bed' }
      : { arch: 'pickup', wb: 2.98, color: C.silver, engine: 'v8', fs: 'sla', rs: 'leaf', belt: 1.18, roof: 1.8, w: 1.01 },
  'Chevrolet|C10 pickup · Square Body': () => ({ arch: 'pickup', wb: 2.98, color: C.silver, engine: 'v8', fs: 'sla', rs: 'leaf', belt: 1.18, roof: 1.8, w: 1.01 }),
  'Chevrolet|K5 Blazer': y => ({ ...(y <= 1972 ? { like: 'blazer69', year: y, shape: '1969-72 K5 Blazer' } : {}), arch: 'utility', wb: 2.64, ro: .9, color: C.blue, white: true, engine: 'v8', fs: 'solid4', fsSpring: 'leaf', rs: 'leaf' }),
  'Chevrolet|Bel Air': y => y <= 1957 ? { arch: 'round50', wb: 2.92, color: y <= 1954 ? C.maroon : C.teal, engine: y <= 1954 ? 'i6' : 'v8', fs: 'sla', rs: 'leaf' }
    : { arch: 'full', fins: y <= 1961, wb: 3.02, color: C.cream, engine: 'v8', fs: 'sla', rs: 'coil', bpillar: true },
  'Chevrolet|Corvette': y => y <= 1962 ? { arch: 'sports', coupe: false, wb: 2.59, color: C.white, engine: y <= 1954 ? 'i6' : 'v8', fs: 'sla', rs: 'leaf', exh: 'dual' }
    : { arch: 'sports', coupe: true, hideaway: true, wb: 2.49, fo: 1.05, color: C.red, engine: 'v8', fs: 'sla', rs: 'irs', exh: 'dual', fb: y >= 1965 ? 'disc' : 'drum', rb: y >= 1965 ? 'disc' : 'drum' },
  'Chevrolet|Impala': y => ({ arch: 'full', fins: y <= 1961, wb: 3.02, color: y <= 1964 ? C.red : C.blue, engine: 'v8', fs: 'sla', rs: 'coil', exh: 'dual' }),
  'Chevrolet|El Camino': y => y <= 1960 ? { arch: 'ute', wb: 3.0, w: .99, color: C.aqua, engine: 'v8', fs: 'sla', rs: 'coil', bench: true }
    : { arch: 'ute', wb: 2.95, hip: y >= 1968 ? .025 : 0, color: C.copper, engine: 'v8', fs: 'sla', rs: 'coil', bench: true },
  'Chevrolet|Chevelle': y => ({ ...(y >= 1968 && y <= 1972 ? { like: 'chevelle68', year: y, shape: `${y >= 1971 ? '1971-72' : y} Chevelle sport coupe` } : {}), arch: 'mid', wb: y >= 1968 ? 2.85 : 2.92, hip: y >= 1968 ? .03 : 0, color: y >= 1968 ? C.black : C.blue, engine: 'v8', fs: 'sla', rs: 'coil', exh: 'dual', wheel: 'rally', scoop: y >= 1970 }),
  'Chevrolet|Nova / Chevy II': y => ({ ...(y >= 1968 && y <= 1972 ? { like: 'nova68', year: y, shape: '1968-72 Nova coupe' } : {}), arch: 'mid', wb: 2.79, fo: .78, ro: .98, w: .9, belt: .95, roof: 1.36, hip: y >= 1968 ? .015 : 0, color: C.yellow, engine: y <= 1967 ? 'i6' : 'v8', fs: 'sla', rs: 'leaf', frame: 'unibody', bench: true }),
  'Chevrolet|Camaro': y => ({ ...(y <= 1969 ? { like: 'camaro67', year: y, shape: y === 1969 ? '1969 Camaro coupe' : '1967-68 Camaro coupe' } : {}), arch: 'pony', wb: 2.74, fast: y >= 1970 ? .9 : .5, fo: y >= 1970 ? .98 : .88, color: y >= 1970 ? C.orange : C.blue, engine: 'v8', fs: 'sla', rs: 'leaf', exh: 'dual' }),

  'Ford|F-1 / F-100 pickup': () => ({ arch: 'pickup', round: true, wb: 2.9, color: C.blue, engine: 'i6', fs: 'beam', rs: 'leaf' }),
  'Ford|F-100 pickup': y => y <= 1966 ? { arch: 'pickup', wb: 2.9, color: C.lime, engine: y <= 1964 ? 'i6' : 'v8', fs: y <= 1964 ? 'beam' : 'twinbeam', rs: 'leaf', belt: 1.13, roof: 1.76, quad: false }
    : { arch: 'pickup', wb: 2.92, color: C.red, engine: 'v8', fs: 'twinbeam', rs: 'leaf', belt: 1.17, roof: 1.79, strip: true, ...(y <= 1972 ? { like: 'f100_67', year: y, shape: '1967-72 F-100 Styleside, short bed' } : {}) },
  'Ford|Bronco': y => ({ like: 'bronco66', year: y, shape: '1966-77 Bronco wagon', arch: 'utility', wb: 2.34, fo: .62, ro: .72, w: .86, color: C.yellow, white: true, engine: 'v8', fs: 'solid4', fsSpring: 'coil', rs: 'leaf' }),
  'Ford|Ranchero': y => y <= 1959 ? { arch: 'ute', wb: 2.95, w: .98, color: C.cream, engine: 'v8', fs: 'sla', rs: 'leaf', bench: true }
    : y <= 1966 ? { arch: 'ute', wb: 2.78, w: .9, fo: .8, ro: 1.0, color: C.teal, engine: 'i6', fs: 'sla', rs: 'leaf', frame: 'unibody', bench: true }
      : { arch: 'ute', wb: 2.95, hip: .02, color: C.gold, engine: 'v8', fs: 'sla', rs: 'leaf', bench: true },
  'Ford|Thunderbird': y => y <= 1957 ? { arch: 'sports', coupe: false, wb: 2.59, fo: 1.0, ro: 1.15, color: C.aqua, engine: 'v8', fs: 'sla', rs: 'leaf' }
    : { arch: 'full', fins: y <= 1960, wb: 2.88, ro: 1.3, roof: 1.33, color: C.plum, engine: 'v8', fs: 'sla', rs: 'leaf', frame: 'unibody', exh: 'dual' },
  'Ford|Fairlane': y => y <= 1957 ? { arch: 'round50', wb: 2.93, color: C.red, engine: 'v8', fs: 'sla', rs: 'leaf' }
    : y <= 1961 ? { arch: 'full', fins: true, wb: 2.99, color: C.aqua, engine: 'v8', fs: 'sla', rs: 'leaf' }
      : { arch: 'mid', wb: 2.93, color: C.teal, engine: 'v8', fs: 'sla', rs: 'leaf', frame: 'unibody' },
  'Ford|Galaxie': y => ({ arch: 'full', fins: y <= 1961, wb: 3.02, color: y <= 1964 ? C.white : C.maroon, engine: 'v8', fs: 'sla', rs: y >= 1965 ? 'coil' : 'leaf' }),
  'Ford|Falcon': () => ({ arch: 'mid', wb: 2.78, fo: .78, ro: 1.0, w: .88, belt: .93, roof: 1.36, color: C.aqua, engine: 'i6', fs: 'sla', rs: 'leaf', frame: 'unibody', bench: true }),
  'Ford|Mustang': y => ({ ...(y <= 1966 ? { like: 'mustang65', year: y, shape: '1965-66 Mustang hardtop' } : {}), arch: 'pony', wb: y >= 1971 ? 2.77 : 2.74, fast: y >= 1969 ? .95 : .8, fo: y >= 1969 ? .96 : .86, w: y >= 1971 ? .96 : .9, color: y >= 1969 ? C.yellow : C.red, engine: 'v8', fs: 'sla', rs: 'leaf', exh: 'dual', scoop: y >= 1969 }),
  'Ford|Torino': y => ({ arch: 'mid', wb: 2.97, hip: .03, roof: 1.34, color: C.lime, engine: 'v8', fs: 'sla', rs: y >= 1972 ? 'coil' : 'leaf', frame: y >= 1972 ? 'ladder' : 'unibody', exh: 'dual' }),

  'Dodge|B / C-series pickup': () => ({ arch: 'pickup', round: true, wb: 2.74, color: C.maroon, engine: 'i6', fs: 'beam', rs: 'leaf' }),
  'Dodge|D100 Sweptline pickup': y => ({ arch: 'pickup', wb: 2.89, color: C.blue, engine: y <= 1966 ? 'i6' : 'v8', fs: 'beam', rs: 'leaf', belt: 1.16, roof: 1.78, quad: y <= 1965 }),
  'Dodge|D100 pickup': y => ({ like: 'd100_72', year: y, shape: '1972-75 D100 Sweptline, short bed', dims: 'its published wheelbase', arch: 'pickup', wb: 2.92, color: C.gold, engine: 'v8', fs: 'sla', rs: 'leaf', belt: 1.17, roof: 1.79 }),
  'Dodge|Power Wagon': () => ({ arch: 'pickup', round: true, wb: 3.2, fo: .9, color: C.green, engine: 'i6', fs: 'solid4', fsSpring: 'leaf', rs: 'leaf', WR: .45, lift: .2 }),
  'Dodge|Coronet': y => y <= 1956 ? { arch: 'round50', wb: 3.03, color: C.green, engine: y <= 1952 ? 'i6' : 'v8', fs: 'sla', rs: 'leaf' }
    : y <= 1959 ? { arch: 'full', fins: true, wb: 3.0, color: C.cream, engine: 'v8', fs: 'torsion', rs: 'leaf' }
      : { arch: 'mid', wb: 2.98, hip: y >= 1968 ? .025 : 0, color: C.red, engine: 'v8', fs: 'torsion', rs: 'leaf', frame: 'unibody' },
  'Dodge|Dart': y => y <= 1961 ? { arch: 'full', fins: true, wb: 2.99, color: C.white, engine: 'v8', fs: 'torsion', rs: 'leaf', frame: 'unibody' }
    : { arch: 'mid', wb: y <= 1966 ? 2.82 : 2.82, fo: .8, ro: 1.0, w: .9, belt: .95, color: C.lime, engine: y <= 1966 ? 'i6' : 'v8', fs: 'torsion', rs: 'leaf', frame: 'unibody', bench: true },
  'Dodge|Polara': y => ({ arch: 'full', fins: y <= 1961, wb: 3.1, color: C.silver, engine: 'v8', fs: 'torsion', rs: 'leaf', frame: 'unibody', bpillar: false }),
  'Dodge|Charger': y => ({ ...(y >= 1968 && y <= 1970 ? { like: 'charger68', year: y, shape: `${y} Charger` } : {}), arch: 'pony', wb: y >= 1971 ? 2.92 : 2.97, fast: y <= 1967 ? 1.0 : .6, fo: 1.0, ro: 1.15, w: .98, roof: 1.33, color: y <= 1967 ? C.silver : C.black, engine: 'v8', fs: 'torsion', rs: 'leaf', exh: 'dual', quad: false }),
  'Dodge|Super Bee': () => ({ arch: 'mid', wb: 2.95, hip: .03, color: C.yellow, engine: 'v8', fs: 'torsion', rs: 'leaf', frame: 'unibody', exh: 'dual', wheel: 'steel', scoop: true }),
  'Dodge|Challenger': y => ({ like: 'challenger70', year: y, shape: `${y >= 1972 ? '1972-74' : y} Challenger hardtop`, arch: 'pony', wb: 2.79, fast: .35, w: .97, belt: .92, roof: 1.27, color: C.plum, engine: 'v8', fs: 'torsion', rs: 'leaf', exh: 'dual', quad: true, scoop: true }),
};

/* model line -> (year) => [likeness, what it is shaped after, where its size comes from]. Sizes and gaps: docs/specs/body-dimensions.md.
   Third entry: left out when the main dimensions are published; WB when only the wheelbase is; SOME when a few are estimated; EYE when none were found. */
const WB = 'its published wheelbase', SOME = 'a mix of published and estimated dimensions', EYE = 'estimated proportions';
const pick = (y, ...rows) => rows.find(r => y <= r[0]).slice(1); // [last year, name, dims, false when no photo of it was found]
const as = (like, ...rows) => y => { const [name, dims, photos] = pick(y, ...rows); return { like, year: y, shape: name.replace('*', y), ...(dims ? { dims } : {}), ...(photos === false ? { photos } : {}) }; };
const FULL = [[1959], [1960, SOME], [1961], [1963, SOME], [1965], [1966, SOME], [1968], [1975, SOME]]; // years of full-size Chevrolet with published figures
const LIKE = {
  'Chevrolet|3100 pickup · Advance Design': as('advance', [1950, '1950 Advance Design 3100 step-side'], [1951, '1951 Advance Design 3100 step-side'], [1952, '1952 Advance Design 3100 step-side'], [1953, '1953 Advance Design 3100 step-side'], [1955, '1954-55 Advance Design 3100 step-side']),
  'Chevrolet|3100 pickup · Task Force': as('taskforce', [1959, '1955-59 Task Force step-side, short bed', WB]),
  'Chevrolet|C10 pickup': as('c10', [1963, '1960-63 C10 Fleetside, short bed'], [1966, '1964-66 C10 Fleetside, short bed'], [1975, '1973-75 C10 Fleetside, short bed', SOME]),
  'Chevrolet|C10 pickup · Square Body': as('c10', [1975, '1973-75 C10 Fleetside, short bed', SOME]),
  'Chevrolet|K5 Blazer': as('blazer', [1975, '1973-75 K5 Blazer', SOME]),
  'Chevrolet|Bel Air': as('belair', [1952, '1950-52 Chevrolet two-door', EYE], [1954, '1953-54 Bel Air two-door', EYE], [1955, '1955 Bel Air hardtop'], [1956, '1956 Bel Air hardtop', SOME], [1957, '1957 Bel Air hardtop'], ...FULL.map(([y, d]) => [y, '* Chevrolet full-size hardtop', d])),
  'Chevrolet|Impala': as('impala', ...FULL.map(([y, d]) => [y, '* Impala hardtop', d])),
  'Chevrolet|Corvette': as('corvette', [1955, '1953-55 Corvette roadster'], [1957, '1956-57 Corvette roadster'], [1960, '1958-60 Corvette roadster'], [1962, '1961-62 Corvette roadster'], [1967, '1963-67 Corvette coupe'], [1972, '1968-72 Corvette coupe'], [1973, '1973 Corvette coupe', SOME], [1975, '1974-75 Corvette coupe', SOME]),
  'Chevrolet|El Camino': as('elcamino', [1959, '1959 El Camino'], [1960, '1960 El Camino', SOME], [1964, '1964 El Camino'], [1965, '1965 El Camino', SOME], [1966, '1966 El Camino'], [1967, '1967 El Camino', SOME], [1972, '1968-72 El Camino'], [1975, '1973-75 El Camino', SOME]),
  'Chevrolet|Chevelle': as('chevelle', [1965, '1964-65 Chevelle hardtop'], [1967, '1966-67 Chevelle hardtop'], [1975, '1973-75 Chevelle coupe', SOME]),
  'Chevrolet|Nova / Chevy II': as('nova', [1965, '1962-65 Chevy II hardtop'], [1967, '1966-67 Chevy II hardtop'], [1975, '1973-75 Nova coupe', SOME]),
  'Chevrolet|Camaro': as('camaro', [1973, '1970-73 Camaro coupe'], [1975, '1974-75 Camaro coupe', SOME]),
  'Ford|F-1 / F-100 pickup': as('f1', [1950, '1950 F-1 pickup'], [1952, '1951-52 F-1 pickup'], [1955, '* F-100 pickup', SOME], [1956, '1956 F-100 pickup', SOME]),
  'Ford|F-100 pickup': as('f100', [1957, '1957 F-100 Styleside, short bed', WB], [1960, '1958-60 F-100 Styleside, short bed', WB], [1964, '1961-64 F-100 Styleside, short bed', WB], [1966, '1965-66 F-100 Styleside, short bed', WB], [1975, '1973-75 F-100 Styleside, short bed', SOME]),
  'Ford|Ranchero': as('ranchero', [1958, '1957-58 Ranchero', SOME], [1959, '1959 Ranchero', SOME], [1965, '1960-65 Falcon Ranchero', SOME], [1966, '1966 Ranchero', SOME], [1967, '1967 Ranchero', SOME], [1969, '1968-69 Ranchero', SOME], [1971, '1970-71 Ranchero', SOME], [1975, '1972-75 Ranchero', SOME]),
  'Ford|Thunderbird': as('thunderbird', [1955, '1955 Thunderbird with the hardtop'], [1957, '* Thunderbird with the hardtop', SOME], [1960, '1958-60 Thunderbird hardtop'], [1963, '1961-63 Thunderbird hardtop'], [1966, '1964-66 Thunderbird hardtop', SOME], [1971, '* Thunderbird hardtop', SOME], [1975, '* Thunderbird hardtop', SOME]),
  'Ford|Fairlane': as('fairlane', [1956, '1955-56 Fairlane hardtop'], [1957, '1957 Fairlane 500 hardtop'], [1958, '1958 Fairlane 500 hardtop', SOME], [1961, '* Ford full-size hardtop'], [1964, '1962-64 Fairlane hardtop', SOME], [1970, '* Fairlane hardtop']),
  'Ford|Galaxie': as('galaxie', [1961, '* Galaxie hardtop'], [1962, '1962 Galaxie hardtop', SOME], [1963, '1963 Galaxie hardtop'], [1964, '1964 Galaxie hardtop', SOME], [1965, '1965 Galaxie hardtop'], [1966, '1966 Galaxie hardtop', SOME], [1967, '1967 Galaxie hardtop'], [1975, '* Galaxie hardtop', SOME]),
  'Ford|Falcon': as('falcon', [1963, '1960-63 Falcon two-door'], [1965, '1964-65 Falcon hardtop', SOME], [1970, '1966-70 Falcon two-door', EYE]),
  'Ford|Mustang': as('mustang', [1968, '1967-68 Mustang hardtop', SOME], [1970, '* Mustang fastback', SOME], [1973, '1971-73 Mustang fastback', SOME]),
  'Ford|Torino': as('torino', [1971, '* Torino fastback'], [1975, '* Torino hardtop', SOME]),
  'Dodge|B / C-series pickup': as('bseries', [1953, '1950-53 Dodge B-series pickup', WB], [1956, '1954-56 Dodge C-series pickup', EYE], [1960, '* Dodge D100 pickup', EYE]),
  'Dodge|D100 Sweptline pickup': as('sweptline', [1964, '1961-64 D100 Sweptline, short bed', EYE], [1967, '1965-67 D100 Sweptline, short bed', EYE], [1971, '1968-71 D100 Sweptline, short bed', 'estimated proportions and written descriptions', false]),
  'Dodge|Power Wagon': as('powerwagon', [1968, 'flat-fender Power Wagon', 'its published wheelbase and written descriptions', false]),
  'Dodge|Coronet': as('coronet', [1952, '1950-52 Coronet club coupe', SOME], [1954, '1953-54 Coronet club coupe', EYE], [1956, '1955-56 Coronet hardtop'], [1957, '1957 Coronet hardtop'], [1959, '* Coronet hardtop', SOME], [1970, '* Coronet hardtop'], [1974, '1971-74 Coronet sedan', SOME], [1975, '1975 Coronet coupe']),
  'Dodge|Dart': as('dart', [1962, '* Dart hardtop'], [1966, '1963-66 Dart hardtop'], [1969, '1967-69 Dart hardtop'], [1972, '1970-72 Dart hardtop'], [1975, '1973-75 Dart hardtop', SOME]),
  'Dodge|Polara': as('polara', [1964, '* Polara hardtop'], [1966, '* Polara hardtop', SOME], [1967, '1967 Polara hardtop', 'estimated dimensions and written descriptions', false], [1968, '1968 Polara hardtop', 'published dimensions and written descriptions', false], [1973, '* Polara hardtop', SOME]),
  'Dodge|Charger': as('charger', [1967, '1966-67 Charger'], [1972, '1971-72 Charger'], [1974, '1973-74 Charger'], [1975, '1975 Charger', SOME]),
  'Dodge|Super Bee': as('superbee', [1970, '* Super Bee'], [1971, '1971 Charger Super Bee']),
};

const ARCH_NAMES = {
  pickup: "'60s-'70s slab-side pickup", utility: 'short-wheelbase 4x4 utility', round50: "early-'50s full-size car",
  full: "'60s full-size hardtop", mid: "'60s-'70s intermediate hardtop", pony: 'long-hood fastback coupe', sports: 'two-seat sports car', ute: 'car-based pickup',
};

export function specFor(v) {
  const k = v.make + '|' + v.model, f = MAP[k]; let s = f ? f(v.year) : { arch: 'pickup', round: true, color: C.green, engine: 'i6' };
  if (!s.like && LIKE[k]) s = { ...s, ...LIKE[k](v.year) };
  const eq = equipped(v), spec = { ...s, P: {} };
  // follow the picked sub-model's equipment where it says enough
  const en = eq.engine && EQ[eq.engine] ? EQ[eq.engine].name : '';
  if (/V8/.test(en)) spec.engine = 'v8'; else if (/inline-6|Slant-6/.test(en)) spec.engine = 'i6';
  const tn = eq.trans && EQ[eq.trans] ? EQ[eq.trans].name : '';
  spec.trans = /automatic|Hydra-Matic|Powerglide|TorqueFlite|Cruise-O-Matic/.test(tn) ? 'auto' : tn ? 'manual' : (s.trans || 'manual');
  if (eq.brakes && eqIs(eq.brakes, 'disc-front')) spec.fb = 'disc';
  if (eq.brakes === 'disc-4-jl8') { spec.fb = 'disc'; spec.rb = 'disc'; }
  if (eq.axle === 'gm-torque-tube') spec.rs = spec.rs || 'leaf';
  spec.label = ARCH_NAMES[spec.arch];
  const P = spec.P;
  P.engine = spec.engine || 'v8'; P.trans = spec.trans; P.fs = spec.fs || 'sla'; P.rs = spec.rs || 'leaf'; P.fsSpring = spec.fsSpring;
  P.fb = spec.fb || 'drum'; P.rb = spec.rb || 'drum'; P.exh = spec.exh || 'single';
  if (spec.frame) P.frame = spec.frame;
  if (spec.wheel) P.wheel = spec.wheel;
  if (spec.WR) { P.WR = spec.WR; P.tireW = .13; }
  if (spec.lift) P.FY = .55 + spec.lift * .5;
  if (P.fb === 'disc') P.booster = true;
  spec.key = JSON.stringify([spec.arch, spec.wb, spec.fins, spec.hip, spec.fast, spec.coupe, P, spec.round, spec.quad, spec.scoop, spec.white, spec.strip, spec.tankCab, spec.w, spec.belt, spec.roof, spec.fo, spec.ro, spec.like, spec.like && spec.year]);
  return spec;
}
