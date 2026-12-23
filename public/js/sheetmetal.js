/* Bare Metal Manual: sheet-metal kit for bodies that follow a real vehicle's proportions (see likeness.js).
   A body is lofted from named feature lines (rocker, creases, shoulder, hood edge, centerline), so character lines stay
   crisp, wheel openings are cut to an exact curve, and the nose and tail are real faces with cut-outs for lamps and grille.
   No logos, badges, script or plate text. Axes: +x forward, +y up, -z driver side. Units: meters. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { V, surface, sweep, rrect, tubeMesh, mesh } from './core.js';

const TAU = Math.PI * 2;
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
const val = (f, x) => typeof f === 'function' ? f(x) : f;

/* ---------- lofted shell ----------
   S: { x0, x1, lines: [{ y, z, r }] bottom -> centerline, side: index of the shoulder line, bot(x), arches: [{ x, y, rx, ry, p }],
        nose(y, z), tail(y, z): how far the end face sits from x0 / x1, blend, open: [xa, xb, lineIndex] or whole-length cut */
export function makeShell(S) {
  const K = 5, MS = 6, blend = S.blend || .4, n = S.lines.length;
  const lineRow = i => i === 0 ? 0 : (i - 1) * (K + MS) + MS + (K >> 1);
  const section = x => {
    const P = S.lines.map(l => [val(l.y, x), val(l.z, x)]), out = [], cut = [];
    for (let i = 0; i < n; i++) {
      if (i === 0 || i === n - 1) { cut.push([P[i], P[i]]); continue; }
      const a = P[i - 1], b = P[i], c = P[i + 1], la = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1e-6, lc = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1e-6;
      const r = val(S.lines[i].r ?? .02, x), ra = Math.min(r, la * .48), rc = Math.min(r, lc * .48);
      cut.push([[lerp(b[0], a[0], ra / la), lerp(b[1], a[1], ra / la)], [lerp(b[0], c[0], rc / lc), lerp(b[1], c[1], rc / lc)]]);
    }
    for (let i = 0; i < n; i++) {
      if (i > 0) for (let k = i === 1 ? 0 : 1; k < MS + (i === 1 ? 0 : 1); k++) { const t = k / (MS + (i === 1 ? 0 : 1)); out.push([lerp(cut[i - 1][1][0], cut[i][0][0], t), lerp(cut[i - 1][1][1], cut[i][0][1], t)]); }
      if (i > 0 && i < n - 1) for (let k = 0; k < K; k++) { const t = k / (K - 1), u = 1 - t, a = cut[i][0], b = P[i], c = cut[i][1]; out.push([u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]]); }
    }
    out.push(P[n - 1].slice());
    return out;
  };
  const shoulder = lineRow(S.side);
  const yb = x => {
    let y = val(S.bot, x);
    for (const a of S.arches || []) { const d = Math.abs(x - a.x) / a.rx; if (d < 1) y = Math.max(y, a.y + a.ry * (1 - d ** (a.p || 2)) ** (1 / (a.p || 2))); }
    return y;
  };
  const trimmed = x => {
    const R = section(x), b = yb(x); let j = 0;
    while (j < shoulder && R[j][0] < b) j++;
    if (j > 0) { const p = R[j - 1], q = R[j], t = (b - p[0]) / ((q[0] - p[0]) || 1e-6), c = [b, lerp(p[1], q[1], t)]; for (let k = 0; k < j; k++) R[k] = c; }
    return R;
  };
  const wx = (x, y, z) => {
    let o = x;
    if (S.nose) o += S.nose(y, Math.abs(z)) * smooth((x - (S.x0 - blend)) / blend);
    if (S.tail) o += S.tail(y, Math.abs(z)) * smooth(((S.x1 + blend) - x) / blend);
    return o;
  };
  const sideZ = (x, y) => { const R = section(x); for (let j = 1; j <= shoulder; j++) if (R[j][0] >= y) { const t = (y - R[j - 1][0]) / ((R[j][0] - R[j - 1][0]) || 1e-6); return lerp(R[j - 1][1], R[j][1], Math.max(0, Math.min(1, t))); } return R[shoulder][1]; };
  const topY = (x, z = 0) => { const R = section(x); z = Math.abs(z); for (let j = R.length - 1; j > shoulder; j--) if (R[j - 1][1] >= z) { const t = (z - R[j][1]) / ((R[j - 1][1] - R[j][1]) || 1e-6); return lerp(R[j][0], R[j - 1][0], t); } return R[shoulder][0]; };
  return { S, section, trimmed, lineRow, shoulder, yb, wx, sideZ, topY, front: (y, z) => S.x0 + (S.nose ? S.nose(y, Math.abs(z)) : 0), rear: (y, z) => S.x1 + (S.tail ? S.tail(y, Math.abs(z)) : 0) };
}

export function shellGeometry(sh) {
  const { S, trimmed, wx, lineRow } = sh, xs = new Set();
  const N = Math.ceil((S.x0 - S.x1) / .022); for (let i = 0; i <= N; i++) xs.add(lerp(S.x0, S.x1, i / N));
  for (const a of S.arches || []) for (let i = 0; i <= 56; i++) { const x = a.x + a.rx * Math.cos(Math.PI * i / 56); if (x < S.x0 && x > S.x1) xs.add(x); }
  for (const a of S.arches || []) for (const e of [1, -1]) xs.add(a.x + e * (a.rx + .0008));
  if (S.open) { xs.add(S.open[0]); xs.add(S.open[1]); }
  for (const x of S.stations || []) xs.add(x);
  xs.add(S.x0); xs.add(S.x1); // the even steps can round just past the ends
  const X = [...xs].filter(x => x <= S.x0 && x >= S.x1).sort((a, b) => b - a), pos = [], idx = [];
  const cutRow = S.open ? lineRow(S.open[2]) : 1e9; let half = 0;
  for (const x of X) {
    const R = trimmed(x), h = half = R.length;
    for (let j = 0; j < h; j++) pos.push(wx(x, R[j][0], R[j][1]), R[j][0], R[j][1]);
    for (let j = h - 2; j >= 0; j--) pos.push(wx(x, R[j][0], R[j][1]), R[j][0], -R[j][1]);
  }
  const C = half * 2 - 1;
  for (let i = 0; i < X.length - 1; i++) {
    const mid = (X[i] + X[i + 1]) / 2, op = S.open && mid < S.open[0] && mid > S.open[1];
    for (let j = 0; j < C - 1; j++) {
      const jj = j < half - 1 ? j : C - 2 - j; if (op && jj >= cutRow) continue;
      if (S.hollow != null && jj >= lineRow(S.hollow)) continue;
      const a = i * C + j, b = a + 1, c = a + C, d = c + 1; idx.push(a, b, c, b, d, c);
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}

/* ---------- end faces with cut-outs ---------- */
const area = p => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0) / 2;
export const mirrorPts = p => p.map(([z, y]) => [-z, y]).reverse();
export const ring = (z, y, r, n = 40, ry = r) => Array.from({ length: n }, (_, i) => [z + r * Math.cos(i / n * TAU), y + ry * Math.sin(i / n * TAU)]);
/* polygon with rounded corners; pts [[u, v, r?]] */
export function roundPoly(pts, r = .02, k = 6) {
  const out = [], n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[(i + n - 1) % n], b = pts[i], c = pts[(i + 1) % n], q = b[2] ?? r, la = Math.hypot(a[0] - b[0], a[1] - b[1]), lc = Math.hypot(c[0] - b[0], c[1] - b[1]), ra = Math.min(q, la * .49), rc = Math.min(q, lc * .49);
    const A = [lerp(b[0], a[0], ra / la), lerp(b[1], a[1], ra / la)], B = [lerp(b[0], c[0], rc / lc), lerp(b[1], c[1], rc / lc)];
    for (let j = 0; j <= k; j++) { const t = j / k, u = 1 - t; out.push([u * u * A[0] + 2 * u * t * b[0] + t * t * B[0], u * u * A[1] + 2 * u * t * b[1] + t * t * B[1]]); }
  }
  return dense(out, .05);
}
function dense(p, d) { const o = []; p.forEach((a, i) => { const b = p[(i + 1) % p.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.ceil(L / d)); if (L > 1e-6) for (let k = 0; k < m; k++) o.push([lerp(a[0], b[0], k / m), lerp(a[1], b[1], k / m)]); }); return o; }
const v2 = p => p.map(([a, b]) => new THREE.Vector2(a, b));
/* flat polygon (with holes) pushed onto a curved surface; at(u, v) -> Vector3. Normals come from the surface itself. */
export function patch(outline, holes, at) {
  let o = outline.filter((p, i) => { const q = outline[(i + 1) % outline.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-5; }); if (area(o) < 0) o = o.slice().reverse();
  const H = (holes || []).map(h => area(h) > 0 ? h.slice().reverse() : h), faces = THREE.ShapeUtils.triangulateShape(v2(o), H.map(v2)), all = o.concat(...H), pos = [], nrm = [], e = .002, a = V(), b = V();
  for (const [u, v] of all) { const p = at(u, v); pos.push(p.x, p.y, p.z); a.copy(at(u + e, v)).sub(at(u - e, v)); b.copy(at(u, v + e)).sub(at(u, v - e)); a.cross(b).normalize(); nrm.push(a.x, a.y, a.z); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3)); g.setIndex(faces.flat());
  // agree winding with the normals; summed over every face because single slivers give no reliable sign
  const vec = (arr, k) => V(arr[k * 3], arr[k * 3 + 1], arr[k * 3 + 2]); let agree = 0;
  for (const [i, j, k] of faces) { const p0 = vec(pos, i); agree += vec(pos, j).sub(p0).cross(vec(pos, k).sub(p0)).dot(vec(nrm, i)); }
  if (agree < 0) g.setIndex(faces.map(f => [f[0], f[2], f[1]]).flat());
  return g;
}
export const flip = g => { const i = [...g.index.array]; for (let k = 0; k < i.length; k += 3) [i[k + 1], i[k + 2]] = [i[k + 2], i[k + 1]]; g.setIndex(i); const n = g.attributes.normal; for (let k = 0; k < n.count; k++) n.setXYZ(k, -n.getX(k), -n.getY(k), -n.getZ(k)); return g; };

/* end: 'front' | 'rear'. cuts: [{ pts (z,y), depth, back, wall, trim }] on the right side; both: false for a centered cut-out */
export function endFace(sh, end, cuts, M, add) {
  const f = end === 'front', x = f ? sh.S.x0 : sh.S.x1, R = sh.trimmed(x), face = f ? sh.front : sh.rear, d = f ? 1 : -1;
  const out = R.map(([y, z]) => [z, y]).concat(R.slice(0, -1).reverse().map(([y, z]) => [-z, y]));
  const at = k => (z, y) => V(face(y, z) - d * k, y, z), holes = [];
  const all = cuts.flatMap(c => c.both === false ? [c] : [c, { ...c, pts: mirrorPts(c.pts) }]);
  for (const c of all) {
    holes.push(c.pts);
    const n = c.pts.length, w = surface((u, v) => { const [z, y] = c.pts[Math.round(u * n) % n]; return at(c.depth * v)(z, y); }, n, 1);
    const wm = (c.wall || M.paint).clone ? c.wall || M.paint : M.paint; add(mesh(w, wm === M.paint || wm.side === THREE.DoubleSide ? wm : M.paintInner));
    if (c.back) { const g = patch(c.pts, [], at(c.depth)); add(mesh(f ? flip(g) : g, c.back)); }
    if (c.trim) loop(c.pts.map(([z, y]) => at(-.001)(z, y)), c.trim, c.trimMat || M.chrome, add);
  }
  const g = patch(out, holes, at(0)); // (z, y) order gives a -x normal
  add(mesh(f ? flip(g) : g, M.paint));
}
export function loop(pts, r, mat, add) { const c = new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0); add(new THREE.Mesh(new THREE.TubeGeometry(c, pts.length * 3, r, 6, true), mat)); }
export const line = (pts, r, mat, add) => add(tubeMesh(pts, r, mat, 6, .3));

/* thin bars laid on an end face, merged to one mesh. bars: [[z0, y0, z1, y1]] */
export function bars(sh, end, list, depth, w, t, mat, add) {
  const face = end === 'front' ? sh.front : sh.rear, d = end === 'front' ? 1 : -1, gs = [], up = V(1, 0, 0);
  for (const [z0, y0, z1, y1] of list) {
    const m = Math.max(1, Math.ceil(Math.abs(z1 - z0) / .12));
    for (let i = 0; i < m; i++) {
      const p = V(0, lerp(y0, y1, i / m), lerp(z0, z1, i / m)), q = V(0, lerp(y0, y1, (i + 1) / m), lerp(z0, z1, (i + 1) / m)); p.x = face(p.y, p.z) - d * depth; q.x = face(q.y, q.z) - d * depth;
      const L = p.distanceTo(q), g = new THREE.BoxGeometry(t, w, L + .001), dir = q.clone().sub(p).normalize(), side = up.clone().cross(dir).normalize(), nx = dir.clone().cross(side).normalize();
      g.applyMatrix4(new THREE.Matrix4().makeBasis(nx.negate(), side.negate(), dir).setPosition(p.add(q).multiplyScalar(.5))); gs.push(g);
    }
  }
  if (gs.length) add(mesh(mergeGeometries(gs), mat));
}

/* wheel housings and rolled lips that follow the exact opening */
export function wheelwells(sh, M, add, depth = .26) {
  for (const a of sh.S.arches) for (const sd of [1, -1]) {
    const n = 48, p = a.p || 2, lip = [];
    for (let i = 0; i <= n; i++) { const c = Math.cos(Math.PI * i / n), x = a.x + a.rx * c * .9995, y = sh.yb(x); lip.push(V(x, y, sd * sh.sideZ(x, y))); }
    const zi = Math.min(...lip.map(q => Math.abs(q.z))) - depth;
    add(mesh(surface((u, v) => { const q = lip[Math.round(u * n)]; return V(q.x, q.y, v < .5 ? lerp(q.z, q.z - sd * .03, v * 2) : lerp(q.z - sd * .03, sd * zi, v * 2 - 1)); }, n, 2), M.wheelhouse));
    const disk = lip.map(q => [q.x, q.y]); add(mesh(patch(disk, [], (x, y) => V(x, y, sd * zi)), M.wheelhouse));
    add(tubeMesh(lip.map(q => V(q.x, q.y, q.z - sd * .003)), a.lip || .005, M.paint, 6, 0)); void p;
  }
}

/* ---------- greenhouse ----------
   G: { rail: [[x, y]] side-view roofline from windshield base over the roof to the backlight base (at the pillars),
        ctr: matching [[x, y]] on the centerline, seg: [i, j] rail indexes where the windshield ends and the backlight starts,
        side(x, y): half width, backPow: higher = flat backlight set between raised sail panels, belt(x): bottom of the side panel, dlo: [polygons] side glass, posts: [[x0,y0,x1,y1,r]] } */
export function greenhouse(G, M, add) {
  const cr = pts => new THREE.CatmullRomCurve3(pts.map(([x, y]) => V(x, y, 0)), false, 'catmullrom', .5);
  const pw = G.pow || 2.6, parts = [[0, G.seg[0], 'glass'], [G.seg[0], G.seg[1], 'roof'], [G.seg[1], G.rail.length - 1, 'back']];
  const railAll = [];
  for (const [a, b, kind] of parts) {
    const rc = cr(G.rail.slice(a, b + 1)), cc = cr(G.ctr.slice(a, b + 1)), st = kind === 'roof';
    const at = (t, s, off = 0) => { // t across -1..1, s along 0..1
      const r = rc.getPoint(s), c = cc.getPoint(s), zr = G.side(r.x, r.y), k = Math.abs(t) ** (st ? pw : kind === 'back' ? G.backPow || 2 : 2);
      const p = V(lerp(c.x, r.x, k), lerp(c.y, r.y, k), t * zr); if (off) p.y -= off; return p;
    };
    for (let i = a === 0 ? 0 : 1; i <= 24; i++) { const r = rc.getPoint(i / 24); railAll.push([r.x, r.y]); }
    const T = u => { const q = u * 2 - 1; return Math.sign(q) * (1 - (1 - Math.abs(q)) ** 1.5); };
    if (st) { add(mesh(surface((u, v) => at(T(u), v), 72, 40), G.roofMat || M.paint)); continue; }
    const w = kind === 'glass' ? { t: .955, a: .05, b: .955, ...(G.ws || {}) } : { t: .84, a: .07, b: .9, ...(G.bl || {}) };
    const hole = roundPoly([[-w.t, w.a], [w.t, w.a], [w.t2 ?? w.t, w.b], [-(w.t2 ?? w.t), w.b]].map(([p, q]) => [p, q]), .06, 6);
    // frame: grid with the opening left out, drawn as a patch so the edge is exact
    const gridHole = hole, big = []; for (let i = 0; i < 40; i++) big.push([-1 + i / 20, 0]); for (let i = 0; i < 20; i++) big.push([1, i / 20]); for (let i = 0; i < 40; i++) big.push([1 - i / 20, 1]); for (let i = 0; i < 20; i++) big.push([-1, 1 - i / 20]);
    const f = patch(big, [gridHole], (t, s) => at(Math.max(-1, Math.min(1, t)), Math.max(0, Math.min(1, s)))); add(mesh(f, kind === 'back' ? G.roofMat || M.paint : M.paint));
    add(mesh(surface((u, v) => { const s = lerp(w.a, w.b, v), tt = lerp(w.t, w.t2 ?? w.t, v); return at((u * 2 - 1) * tt, s, .004); }, 28, 14), M.glass));
    loop(hole.map(([t, s]) => at(t, s)), G.trimR || .0065, G.trimMat || M.chrome, add);
  }
  // side panels with door and quarter glass openings
  const x0 = G.rail[0][0], x1 = G.rail[G.rail.length - 1][0], belt = []; for (let i = 0; i <= 40; i++) { const x = lerp(x1, x0, i / 40); belt.push([x, G.belt(x)]); }
  for (const sd of [1, -1]) {
    const at = off => (x, y) => V(x, y, sd * (G.side(x, y) - off)), poly = railAll.concat(belt), g = patch(poly, G.dlo, at(0));
    add(mesh(sd > 0 ? g : flip(g), G.sideMat || M.paint));
    for (const d of G.dlo) { add(mesh(patch(d, [], at(.006)), M.glass)); loop(d.map(([x, y]) => at(-.001)(x, y)), G.trimR || .0065, G.trimMat || M.chrome, add); }
    for (const [a, b, c, d, r] of G.posts || []) { const p = []; for (let i = 0; i <= 6; i++) p.push(at(.002)(lerp(a, c, i / 6), lerp(b, d, i / 6))); add(tubeMesh(p, r || .008, G.trimMat || M.chrome, 8)); }
    const rail = railAll.slice(G.drip ? G.drip[0] : 0, G.drip ? G.drip[1] : undefined).map(([x, y]) => at(-.002)(x, y)); add(tubeMesh(rail, G.railR || .008, G.railMat || M.paint, 8));
  }
}

/* ---------- small parts ---------- */
export function seam(sh, pts, side, M, add) { line(pts.map(([x, y]) => V(sh.wx(x, y, sh.sideZ(x, y)), y, side * (sh.sideZ(x, y) + .0008))), .0024, M.dark, add); }
export function topSeam(sh, pts, M, add) { line(pts.map(([x, z]) => { const y = sh.topY(x, z); return V(sh.wx(x, y, z), y + .0008, z); }), .0026, M.dark, add); }
export function headlamp(sh, z, y, r, depth, M, add, bezel = true) {
  for (const s of [1, -1]) {
    const g = new THREE.Group(); g.position.set(sh.front(y, z) - depth, y, s * z);
    M.headGlass ??= Object.assign(M.lens.clone(), { color: new THREE.Color('#e8eef2'), opacity: .38, roughness: .04, depthWrite: false });
    const l = mesh(new THREE.SphereGeometry(r, 36, 12, 0, TAU, 0, .7), M.headGlass); l.rotation.z = -Math.PI / 2; l.scale.set(1.55, .6, 1.55); l.position.x = -r * .45; g.add(l);
    M.reflector ??= Object.assign(M.satinChrome.clone(), { side: THREE.DoubleSide, roughness: .12 });
    const c = mesh(new THREE.SphereGeometry(r, 36, 14, 0, TAU, 0, Math.PI / 2), M.reflector); c.rotation.z = Math.PI / 2; c.scale.set(1.02, .5, 1.02); c.position.x = -.004; g.add(c);
    const bulb = mesh(new THREE.SphereGeometry(r * .16, 16, 10), M.satinChrome); bulb.position.x = -r * .28; g.add(bulb);
    if (bezel) { const b = mesh(new THREE.TorusGeometry(r + .004, .008, 10, 48), M.chrome); b.rotation.y = Math.PI / 2; g.add(b); }
    add(g);
  }
}
/* bumper blade: path in plan (z -> x), wraps around the corner. h: height, prof depth t */
export function blade(pathRight, y, h, t, M, add, mat, dy) {
  const p = pathRight.map(([x, z]) => V(x, y + (dy ? dy(z) : 0), z)), full = p.slice().reverse().map(q => V(q.x, q.y, -q.z)); full.push(...p.filter(q => q.z > 1e-4));
  const c = new THREE.CatmullRomCurve3(full, false, 'catmullrom', .4), pts = c.getSpacedPoints(90); add(mesh(sweep(rrect(t, h, Math.min(t, h) * .42, 5), pts, V(0, 1, 0)), mat || M.chrome));
}
