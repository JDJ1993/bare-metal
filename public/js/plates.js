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
    fits: [{ make: 'Chevrolet', model: '3100 pickup · Advance Design', from: 1951, to: 1951, sub: ['3100'], st: 'sourced', src: ['s1', 's2', 's3'] }] },
  { id: 'front-susp', sys: 'suspension', plate: 'Plate 3-1', label: 'Front axle end and steering knuckle', load: () => import('./plates/front-susp.js'),
    fits: [{ make: 'Chevrolet', model: '3100 pickup · Advance Design', from: 1951, to: 1951, sub: ['3100'], st: 'sourced', src: ['s2', 's4'] }] },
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
