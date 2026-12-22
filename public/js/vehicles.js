/* Which body and running-gear layout the Vehicle view draws for each catalog model line.
   `like` names a body shaped after the real vehicle (likeness.js); lines without one still use a generic era body
   (bodies.js), where wheelbase and overhangs are rough proportions to make each model line
   read differently, not published dimensions. Running gear follows the equipment the picked sub-model lists in
   catalog.js where it can (engine layout, automatic vs manual, disc vs drum); otherwise a common layout for the
   type. Paint colors are just period-style colors, not factory paint codes. */
import { EQ, equipped, eqIs } from './catalog.js';

const C = { seafoam: '#6a9484', green: '#3f5e4b', red: '#7d1d1a', blue: '#2c4a6b', cream: '#d9cfb4', black: '#121314', teal: '#2f6f6c', yellow: '#c99a1e', orange: '#b5541c', silver: '#9aa1a6', maroon: '#4e1a22', aqua: '#7fb3ad', copper: '#8a4a2a', lime: '#7a8f2a', white: '#e8e6df', plum: '#4b2a52', gold: '#a88a48', brown: '#4a3426' };

/* model line -> (year) => spec. arch: step50 | pickup | utility | round50 | full | mid | pony | sports | ute */
const MAP = {
  'Chevrolet|3100 pickup · Advance Design': () => ({ arch: 'step50', color: C.seafoam, engine: 'i6' }),
  'Chevrolet|3100 pickup · Task Force': () => ({ arch: 'pickup', round: true, wb: 2.92, color: C.aqua, engine: 'i6', fs: 'beam', rs: 'leaf' }),
  'Chevrolet|C10 pickup': y => y <= 1966 ? { arch: 'pickup', wb: 2.92, color: C.cream, engine: 'i6', fs: y <= 1962 ? 'torsion' : 'sla', rs: 'coil', quad: y <= 1962, belt: 1.12, roof: 1.74 }
    : y <= 1972 ? { arch: 'pickup', wb: 2.92, color: C.orange, engine: 'v8', fs: 'sla', rs: 'coil', strip: true, tankCab: true, belt: 1.1, roof: 1.72, like: 'c10_67', year: y, shape: '1967-72 C10 Fleetside, short bed' }
      : { arch: 'pickup', wb: 2.98, color: C.silver, engine: 'v8', fs: 'sla', rs: 'leaf', belt: 1.18, roof: 1.8, w: 1.01 },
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

  'Ford|F-1 / F-100 pickup': () => ({ arch: 'step50', color: C.blue, engine: 'i6' }),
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

  'Dodge|B / C-series pickup': () => ({ arch: 'step50', color: C.maroon, engine: 'i6' }),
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

const ARCH_NAMES = {
  step50: "early-'50s step-side pickup", pickup: "'60s-'70s slab-side pickup", utility: 'short-wheelbase 4x4 utility', round50: "early-'50s full-size car",
  full: "'60s full-size hardtop", mid: "'60s-'70s intermediate hardtop", pony: 'long-hood fastback coupe', sports: 'two-seat sports car', ute: 'car-based pickup',
};

export function specFor(v) {
  const f = MAP[v.make + '|' + v.model], s = f ? f(v.year) : { arch: 'step50', color: C.green, engine: 'i6' };
  const eq = equipped(v), spec = { ...s, P: {} };
  // follow the picked sub-model's equipment where it says enough
  const en = eq.engine && EQ[eq.engine] ? EQ[eq.engine].name : '';
  if (/V8/.test(en)) spec.engine = 'v8'; else if (/inline-6|Slant-6/.test(en)) spec.engine = 'i6';
  const tn = eq.trans && EQ[eq.trans] ? EQ[eq.trans].name : '';
  spec.trans = /automatic|Hydra-Matic|Powerglide|TorqueFlite|Cruise-O-Matic/.test(tn) ? 'auto' : tn ? 'manual' : (s.trans || 'manual');
  if (eq.brakes && eqIs(eq.brakes, 'disc-front')) spec.fb = 'disc';
  if (eq.brakes === 'disc-4-jl8') { spec.fb = 'disc'; spec.rb = 'disc'; }
  if (eq.axle === 'gm-torque-tube' && spec.arch !== 'step50') spec.rs = spec.rs || 'leaf';
  spec.label = ARCH_NAMES[spec.arch];
  const P = spec.P;
  P.engine = spec.engine || 'v8'; P.trans = spec.trans; P.fs = spec.fs || 'sla'; P.rs = spec.rs || 'leaf'; P.fsSpring = spec.fsSpring;
  P.fb = spec.fb || 'drum'; P.rb = spec.rb || 'drum'; P.exh = spec.exh || 'single';
  if (spec.frame) P.frame = spec.frame;
  if (spec.wheel) P.wheel = spec.wheel;
  if (spec.WR) { P.WR = spec.WR; P.tireW = .13; }
  if (spec.lift) P.FY = .55 + spec.lift * .5;
  if (P.fb === 'disc' && spec.arch !== 'step50') P.booster = true;
  spec.key = JSON.stringify([spec.arch, spec.wb, spec.fins, spec.hip, spec.fast, spec.coupe, P, spec.round, spec.quad, spec.scoop, spec.white, spec.strip, spec.tankCab, spec.w, spec.belt, spec.roof, spec.fo, spec.ro, spec.like, spec.like && spec.year]);
  return spec;
}
