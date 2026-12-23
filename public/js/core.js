/* Bare Metal Manual: shared 3D helpers.
   Everything is procedural (no downloaded models or textures), so there are no asset licenses to track. */
import * as THREE from 'three';

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const IN = 0.0254; // inches to meters

/* ---------- seeded random ---------- */
let seed = 11;
export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/* ---------- smooth keyframe curves: kf([[x,v],...])(x) ---------- */
export function kf(keys) {
  const k = [...keys].sort((a, b) => a[0] - b[0]);
  return x => {
    if (x <= k[0][0]) return k[0][1];
    if (x >= k[k.length - 1][0]) return k[k.length - 1][1];
    let i = 0; while (x > k[i + 1][0]) i++;
    const [x0, y0] = k[i], [x1, y1] = k[i + 1];
    const m = (j) => {
      if (j <= 0) return (k[1][1] - k[0][1]) / (k[1][0] - k[0][0]);
      if (j >= k.length - 1) return (k[j][1] - k[j - 1][1]) / (k[j][0] - k[j - 1][0]);
      // monotone-ish: zero tangent at local extrema keeps panels from overshooting
      const d0 = (k[j][1] - k[j - 1][1]) / (k[j][0] - k[j - 1][0]), d1 = (k[j + 1][1] - k[j][1]) / (k[j + 1][0] - k[j][0]);
      return d0 * d1 <= 0 ? 0 : (d0 + d1) / 2;
    };
    const h = x1 - x0, t = (x - x0) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * h * m(i) + (-2 * t3 + 3 * t2) * y1 + (t3 - t2) * h * m(i + 1);
  };
}

/* superellipse point for angle th */
export const se = (th, a, b, n) => {
  const c = Math.cos(th), s = Math.sin(th), e = 2 / n;
  return [a * Math.sign(c) * Math.abs(c) ** e, b * Math.sign(s) * Math.abs(s) ** e];
};

/* ---------- parametric surface with optional seam wrap and hole mask ---------- */
export function surface(fn, nu, nv, { wrapU = false, mask = null } = {}) {
  const cols = wrapU ? nu : nu + 1, pos = [], uv = [], idx = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i < cols; i++) {
    const p = fn(i / nu, j / nv); pos.push(p.x, p.y, p.z); uv.push(i / nu, j / nv);
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    if (mask && mask((i + .5) / nu, (j + .5) / nv)) continue;
    const i1 = wrapU ? (i + 1) % nu : i + 1;
    const a = j * cols + i, b = j * cols + i1, c = (j + 1) * cols + i, d = (j + 1) * cols + i1;
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

/* ---------- sweep a 2D profile along a path. Profile x -> normal (axis x tangent), profile y -> axis ---------- */
export function sweep(profile, path, axis = V(0, 0, 1), { closed = true, caps = true } = {}) {
  const P = profile, n = P.length, m = path.length, pos = [], idx = [];
  const T = V(), N = V();
  for (let j = 0; j < m; j++) {
    const a = path[Math.max(0, j - 1)], b = path[Math.min(m - 1, j + 1)];
    T.copy(b).sub(a).normalize(); N.copy(axis).cross(T).normalize();
    for (const [px, py] of P) { const q = path[j].clone().addScaledVector(N, px).addScaledVector(axis, py); pos.push(q.x, q.y, q.z); }
  }
  const segs = closed ? n : n - 1;
  for (let j = 0; j < m - 1; j++) for (let i = 0; i < segs; i++) {
    const i1 = (i + 1) % n, a = j * n + i, b = j * n + i1, c = (j + 1) * n + i, d = (j + 1) * n + i1;
    idx.push(a, b, c, b, d, c);
  }
  if (caps && closed) {
    for (const j of [0, m - 1]) {
      const c = path[j]; const ci = pos.length / 3;
      // cap center: profile centroid
      let cx = 0, cy = 0; for (const [px, py] of P) { cx += px; cy += py; } cx /= n; cy /= n;
      const a = path[Math.max(0, j - 1)], b = path[Math.min(m - 1, j + 1)];
      T.copy(b).sub(a).normalize(); N.copy(axis).cross(T).normalize();
      const q = c.clone().addScaledVector(N, cx).addScaledVector(axis, cy); pos.push(q.x, q.y, q.z);
      for (let i = 0; i < n; i++) { const i1 = (i + 1) % n; j === 0 ? idx.push(ci, j * n + i1, j * n + i) : idx.push(ci, j * n + i, j * n + i1); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const g2 = g.toNonIndexed(); g2.computeVertexNormals();
  return smoothNormals(g2, 0.6);
}

/* weld positions and average normals below a crease angle (keeps hard edges hard) */
export function smoothNormals(g, crease = 0.6) {
  const p = g.attributes.position, nrm = g.attributes.normal, map = new Map(), out = new Float32Array(nrm.count * 3);
  const key = i => `${Math.round(p.getX(i) * 1e4)},${Math.round(p.getY(i) * 1e4)},${Math.round(p.getZ(i) * 1e4)}`;
  for (let i = 0; i < p.count; i++) { const k = key(i); if (!map.has(k)) map.set(k, []); map.get(k).push(i); }
  const cos = Math.cos(crease), a = V(), b = V();
  for (const list of map.values()) for (const i of list) {
    a.fromBufferAttribute(nrm, i); const s = V();
    for (const j of list) { b.fromBufferAttribute(nrm, j); if (a.dot(b) >= cos) s.add(b); }
    s.normalize(); out.set([s.x, s.y, s.z], i * 3);
  }
  g.setAttribute('normal', new THREE.BufferAttribute(out, 3));
  return g;
}

/* profiles */
export const circle = (r, n = 16) => Array.from({ length: n }, (_, i) => [Math.cos(i / n * Math.PI * 2) * r, Math.sin(i / n * Math.PI * 2) * r]);
export function rrect(w, h, r, nc = 4) { // rounded rect centered, CCW
  const pts = [], cs = [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, 1], [-w / 2 + r, -h / 2 + r, 2], [w / 2 - r, -h / 2 + r, 3]];
  for (const [cx, cy, q] of cs) for (let i = 0; i <= nc; i++) { const a = (q + i / nc) * Math.PI / 2; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
  return pts;
}

/* lathe around +Y from [[r,y],...]; helper to aim the axis */
export const lathe = (pts, seg = 64) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);

/* ---------- procedural textures ---------- */
const TX = {};
export function ctex(key, w, h, draw, srgb = false) {
  if (TX[key]) return TX[key];
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return TX[key] = t;
}
export function noise(g, w, h, base, amp, n, sz, alpha = .5) {
  g.fillStyle = `rgb(${base},${base},${base})`; g.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) { const v = Math.max(0, Math.min(255, base + (rnd() - .5) * 2 * amp)) | 0; g.fillStyle = `rgba(${v},${v},${v},${alpha})`; const s = sz * (1 + rnd() * 2); g.fillRect(rnd() * w, rnd() * h, s, s); }
}
export const TEX = {
  cast: () => ctex('cast', 512, 512, (g, w, h) => noise(g, w, h, 150, 110, 40000, 1.2)),
  fine: () => ctex('fine', 256, 256, (g, w, h) => noise(g, w, h, 140, 40, 9000, 1)),
  brushed: () => ctex('brushed', 512, 64, (g, w, h) => { for (let x = 0; x < w; x++) { const v = 110 + rnd() * 100 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x, 0, 1, h); } }),
  lining: () => ctex('lining', 256, 256, (g, w, h) => { noise(g, w, h, 120, 90, 20000, 1.5, .8); }),
  rubberRib: () => ctex('rib', 64, 256, (g, w, h) => { g.fillStyle = '#888'; g.fillRect(0, 0, w, h); g.fillStyle = '#222'; for (let y = 0; y < h; y += 16) g.fillRect(0, y, w, 6); }),
  wood: () => ctex('wood', 512, 1024, (g, w, h) => {
    const planks = 8, pw = w / planks;
    for (let i = 0; i < planks; i++) {
      const base = [120, 84, 52].map(c => c + (rnd() - .5) * 26);
      g.fillStyle = `rgb(${base.map(c => c | 0)})`; g.fillRect(i * pw, 0, pw, h);
      for (let k = 0; k < 90; k++) { const x = i * pw + rnd() * pw; g.strokeStyle = `rgba(40,24,12,${.08 + rnd() * .18})`; g.lineWidth = .6 + rnd() * 1.6; g.beginPath(); g.moveTo(x, 0); for (let y = 0; y <= h; y += 32) g.lineTo(x + Math.sin(y / 90 + k) * 3, y); g.stroke(); }
      g.fillStyle = 'rgba(20,12,6,.9)'; g.fillRect(i * pw, 0, 3, h);
    }
  }, true),
  tread: () => ctex('tread', 1024, 64, (g, w, h) => { // lateral sipes for the rib tread (normal/bump use)
    g.fillStyle = '#9a9a9a'; g.fillRect(0, 0, w, h); g.fillStyle = '#3a3a3a';
    for (let i = 0; i < 180; i++) { const x = i / 180 * w; g.fillRect(x, 0, 1.6, h); }
  }),
  radiator: () => ctex('rad', 256, 256, (g, w, h) => { g.fillStyle = '#111'; g.fillRect(0, 0, w, h); g.fillStyle = '#6a5a3a'; for (let x = 0; x < w; x += 4) g.fillRect(x, 0, 1, h); g.fillStyle = '#2a2a2a'; for (let y = 0; y < h; y += 32) g.fillRect(0, y, w, 3); }, true),
  lens: () => ctex('lens', 256, 256, (g, w, h) => { g.fillStyle = '#bbb'; g.fillRect(0, 0, w, h); g.strokeStyle = '#fff'; g.lineWidth = 3; for (let r = 8; r < 128; r += 12) { g.beginPath(); g.arc(128, 128, r, 0, 7); g.stroke(); } for (let x = 0; x < w; x += 14) { g.fillStyle = 'rgba(80,80,80,.5)'; g.fillRect(x, 0, 2, h); } }),
  ribMat: () => ctex('ribmat', 64, 64, (g, w, h) => { g.fillStyle = '#777'; g.fillRect(0, 0, w, h); g.fillStyle = '#eee'; g.fillRect(0, 20, w, 24); }),
};

/* ---------- materials ---------- */
export function materials() {
  const cast = TEX.cast(), fine = TEX.fine();
  const m = {
    paint: new THREE.MeshPhysicalMaterial({ color: '#3f5e4b', metalness: .2, roughness: .38, clearcoat: 1, clearcoatRoughness: .04, side: THREE.DoubleSide }),
    paintInner: new THREE.MeshStandardMaterial({ color: '#141a16', metalness: .2, roughness: .7, side: THREE.DoubleSide }),
    chrome: new THREE.MeshStandardMaterial({ color: '#f2f2f2', metalness: 1, roughness: .06 }),
    satinChrome: new THREE.MeshStandardMaterial({ color: '#cfd3d6', metalness: 1, roughness: .22 }),
    blackPaint: new THREE.MeshPhysicalMaterial({ color: '#0e0f10', metalness: .3, roughness: .45, clearcoat: .4, clearcoatRoughness: .3 }),
    grayPaint: new THREE.MeshPhysicalMaterial({ color: '#8d9092', metalness: .1, roughness: .45, clearcoat: .5, clearcoatRoughness: .2 }),
    chassis: new THREE.MeshStandardMaterial({ color: '#121314', metalness: .35, roughness: .62, roughnessMap: fine }),
    rubber: new THREE.MeshStandardMaterial({ color: '#141414', metalness: 0, roughness: .92 }),
    tire: new THREE.MeshStandardMaterial({ color: '#161616', metalness: 0, roughness: .88, bumpMap: TEX.tread(), bumpScale: 1.2 }),
    glass: new THREE.MeshPhysicalMaterial({ color: '#33464e', metalness: 0, roughness: .02, transparent: true, opacity: .3, envMapIntensity: 1.6, side: THREE.DoubleSide, depthWrite: false }),
    lens: new THREE.MeshPhysicalMaterial({ color: '#f4f1e6', metalness: 0, roughness: .08, transmission: 0, transparent: true, opacity: .8, bumpMap: TEX.lens(), bumpScale: .5 }),
    redLens: new THREE.MeshPhysicalMaterial({ color: '#8c0d0b', roughness: .15, clearcoat: 1, emissive: '#2a0000' }),
    iron: new THREE.MeshStandardMaterial({ color: '#4a4c4f', metalness: .55, roughness: .78, roughnessMap: cast, bumpMap: cast, bumpScale: .6 }),
    engine: new THREE.MeshPhysicalMaterial({ color: '#3b4a52', metalness: .3, roughness: .45, clearcoat: .5, clearcoatRoughness: .2, bumpMap: cast, bumpScale: .25 }),
    steel: new THREE.MeshStandardMaterial({ color: '#9aa0a5', metalness: .9, roughness: .32, roughnessMap: fine }),
    zinc: new THREE.MeshStandardMaterial({ color: '#b8b49a', metalness: .85, roughness: .35 }),
    alu: new THREE.MeshStandardMaterial({ color: '#c3c6c9', metalness: .9, roughness: .38, roughnessMap: TEX.brushed() }),
    brass: new THREE.MeshStandardMaterial({ color: '#b08a4a', metalness: .9, roughness: .35 }),
    copper: new THREE.MeshStandardMaterial({ color: '#9c5a35', metalness: .9, roughness: .4 }),
    radiator: new THREE.MeshStandardMaterial({ map: TEX.radiator(), metalness: .6, roughness: .6 }),
    wood: new THREE.MeshStandardMaterial({ map: TEX.wood(), roughness: .72, metalness: 0 }),
    seat: new THREE.MeshPhysicalMaterial({ color: '#6b3a20', roughness: .5, clearcoat: .35, clearcoatRoughness: .45, bumpMap: fine, bumpScale: .3 }),
    amber: new THREE.MeshPhysicalMaterial({ color: '#e08a12', roughness: .12, clearcoat: 1, emissive: '#4a2500', transparent: true, opacity: .92 }),
    vinyl: new THREE.MeshPhysicalMaterial({ color: '#3a2a22', roughness: .55, clearcoat: .3, clearcoatRoughness: .5, bumpMap: fine, bumpScale: .3 }),
    dash: new THREE.MeshPhysicalMaterial({ color: '#23372c', metalness: .25, roughness: .4, clearcoat: .8 }),
    gauge: new THREE.MeshStandardMaterial({ color: '#efe9d8', roughness: .4 }),
    lining: new THREE.MeshStandardMaterial({ color: '#4a4036', metalness: 0, roughness: .95, bumpMap: TEX.lining(), bumpScale: .8 }),
    exhaust: new THREE.MeshStandardMaterial({ color: '#3d3630', metalness: .6, roughness: .8, roughnessMap: cast }),
    dark: new THREE.MeshStandardMaterial({ color: '#08090a', roughness: .9 }),
    ribMat: new THREE.MeshStandardMaterial({ color: '#1b1b1b', roughness: .85, bumpMap: TEX.ribMat(), bumpScale: 2 }),
    wire: new THREE.MeshStandardMaterial({ color: '#111', roughness: .6 }),
    fluid: new THREE.MeshStandardMaterial({ color: '#c8a838', roughness: .3 }),
    wheelhouse: new THREE.MeshStandardMaterial({ color: '#0b0c0d', roughness: .95, side: THREE.DoubleSide }),
    bedFloor: new THREE.MeshStandardMaterial({ color: '#1c1d1f', metalness: .3, roughness: .7, roughnessMap: fine }),
    whiteTop: new THREE.MeshPhysicalMaterial({ color: '#e9e6de', metalness: .1, roughness: .4, clearcoat: .8, side: THREE.DoubleSide }),
  };
  TEX.wood().repeat.set(1, 1);
  return m;
}

/* ---------- studio environment: soft boxes for long, clean car-style reflections ---------- */
export function studioEnv(renderer) {
  const s = new THREE.Scene();
  const room = new THREE.Mesh(new THREE.BoxGeometry(30, 14, 30), new THREE.MeshBasicMaterial({ color: '#4a4d52', side: THREE.BackSide }));
  room.position.y = 6; s.add(room);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshBasicMaterial({ color: '#5d6065' }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -0.9; s.add(floor);
  const box = (w, h, x, y, z, ry, rx, I) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(I, I, I), side: THREE.DoubleSide })); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); s.add(m); };
  box(14, 3.2, 0, 11, 0, 0, Math.PI / 2, 6);          // overhead strip
  box(6, 2.2, 0, 10.8, 5, 0, Math.PI / 2, 3);
  box(4, 7, -12, 5, 2, Math.PI / 2, 0, 4.5);          // key side
  box(3, 7, 12, 5, -3, -Math.PI / 2, 0, 2.2);         // fill side
  box(10, 2, 2, 3.5, -14, 0, 0, 2.6);                 // back rim
  box(10, 1.2, -3, 2.2, 14, Math.PI, 0, 1.6);         // front low strip (horizon line on paint)
  const pm = new THREE.PMREMGenerator(renderer);
  const tex = pm.fromScene(s, 0.02).texture; pm.dispose();
  return tex;
}

/* soft blob texture for contact shadows */
export const blobTex = () => ctex('blob', 256, 256, (g, w, h) => {
  const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(.55, 'rgba(0,0,0,.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
});

/* coil spring along a segment */
export function coil(p1, p2, R, turns, wire, mat, hooks = 0) {
  const d = p2.clone().sub(p1), L = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize()), pts = [], n = Math.ceil(turns * 18);
  if (hooks) pts.push(V(0, -hooks, 0).applyQuaternion(q).add(p1), V(R * .6, -hooks * .4, 0).applyQuaternion(q).add(p1));
  for (let i = 0; i <= n; i++) { const t = i / n, a = t * turns * Math.PI * 2; pts.push(V(Math.cos(a) * R, t * L, Math.sin(a) * R).applyQuaternion(q).add(p1)); }
  if (hooks) pts.push(V(R * .6, L + hooks * .4, 0).applyQuaternion(q).add(p1), V(0, L + hooks, 0).applyQuaternion(q).add(p1));
  return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n * 3, wire, 8), mat);
}

export function tubeMesh(pts, r, mat, seg = 10, tens = .5) {
  const c = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', tens);
  return new THREE.Mesh(new THREE.TubeGeometry(c, Math.max(32, pts.length * 20), r, seg), mat);
}

/* hex prism (nut/bolt head), axis Y */
export function hexGeo(af, h, chamfer = true) {
  const r = af / Math.sqrt(3);
  const g = new THREE.CylinderGeometry(r, r, h, 6, 1); g.rotateY(Math.PI / 6);
  return g;
}

export const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); return o; };
export const grp = (...k) => { const g = new THREE.Group(); k.forEach(o => o && g.add(o)); return g; };
export const shade = o => { o.traverse(c => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } }); return o; };
