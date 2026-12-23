/* Bare Metal Manual v2: Vehicle view (realistic truck) + Shop manual (exploded plates) + Upgrade planner (classic app). */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { V, IN, materials, studioEnv, blobTex, TEX } from './core.js';
import { buildTruck, DIM, truckFinish } from './truck.js';
import { buildVehicle } from './bodies.js';
import { specFor } from './vehicles.js';
import { photoFor } from './photos.js';
import { PLATE_LIST, VEHICLE, setVehicle, fitLevel, fitsVehicle, fitLabel } from './plates.js';
import { MODELS, SOURCES as CSRC, EQ, SYSNAMES, subsFor, subRecord, equipped, yearsFor, modelLine } from './catalog.js';
let DEF, PARTS = [], STEPS = [{ t: '' }], PLATE, SOURCES = [];

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const DPR = Math.min(2, devicePixelRatio || 1);

/* ======================= shared renderer helpers ======================= */
function makeRenderer(host, alpha) {
  const r = new THREE.WebGLRenderer({ antialias: true, alpha, preserveDrawingBuffer: false });
  r.setPixelRatio(DPR); r.outputColorSpace = THREE.SRGBColorSpace;
  r.toneMapping = THREE.ACESFilmicToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  host.prepend(r.domElement); return r;
}
function fit(r, host, cam, ortho) {
  const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return false;
  const s = r.getSize(new THREE.Vector2()); if (s.x === w && s.y === h) return false;
  r.setSize(w, h, false);
  if (ortho) { const a = w / h; cam.left = -cam.userData.half * a; cam.right = cam.userData.half * a; cam.top = cam.userData.half; cam.bottom = -cam.userData.half; }
  else cam.aspect = w / h;
  cam.updateProjectionMatrix(); return true;
}

/* ======================= VEHICLE VIEW ======================= */
const VH = {};
function initVehicle() {
  const host = $('#vStage');
  const r = VH.r = makeRenderer(host, false); r.toneMappingExposure = 1.3;
  const scene = VH.scene = new THREE.Scene(); scene.environment = studioEnv(r);
  { const c = document.createElement('canvas'); c.width = 64; c.height = 512; const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 512);
    gr.addColorStop(0, '#202327'); gr.addColorStop(.45, '#3b3f45'); gr.addColorStop(.62, '#34383d'); gr.addColorStop(1, '#16181b'); g.fillStyle = gr; g.fillRect(0, 0, 64, 512);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; scene.background = t; }
  const cam = VH.cam = new THREE.PerspectiveCamera(28, 1, .05, 100);
  const ctl = VH.ctl = new OrbitControls(cam, r.domElement);
  ctl.enableDamping = true; ctl.maxPolarAngle = Math.PI * .495; ctl.minDistance = 1.2; ctl.maxDistance = 16; ctl.target.set(0, .8, 0);
  const M = VH.M = materials();
  loadVehicleModel();
  try {
    const rt = new THREE.WebGLRenderTarget(4, 4, { samples: 4, type: THREE.HalfFloatType });
    const comp = VH.comp = new EffectComposer(r, rt); comp.addPass(new RenderPass(scene, cam));
    const ao = VH.ao = new GTAOPass(scene, cam, 4, 4); ao.output = GTAOPass.OUTPUT.Default; ao.blendIntensity = .85;
    ao.updateGtaoMaterial({ radius: .35, distanceExponent: 1.6, thickness: 1, scale: 1.1, samples: 12 }); ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 16 });
    comp.addPass(ao); comp.addPass(new OutputPass());
  } catch (e) { VH.comp = null; console.warn('AO off', e); }
  scene.add(new THREE.HemisphereLight(0xdfe6ee, 0x2a2622, .35));
  const key = new THREE.DirectionalLight(0xfff4e6, 1.6); key.position.set(3.5, 7, -4.5); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 20 }); key.shadow.bias = -.0003; key.shadow.normalBias = .02; key.shadow.radius = 4;
  scene.add(key);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: .45 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 2.5), new THREE.MeshBasicMaterial({ map: blobTex(), transparent: true, opacity: .7, depthWrite: false }));
  blob.rotation.x = -Math.PI / 2; blob.position.y = .002; scene.add(blob);
  VH.blob = blob; placeBlobs();
  // body ghost material for X-ray
  VH.ghost = new THREE.MeshStandardMaterial({ color: '#9fb4c4', transparent: true, opacity: .1, depthWrite: false, metalness: 0, roughness: .4, side: THREE.DoubleSide });
  VH.dim = new THREE.MeshStandardMaterial({ color: '#59606a', transparent: true, opacity: .28, depthWrite: false, roughness: .6 });
  VH.xray = false; VH.sel = null;
  VH.homeView = () => { const W = host.clientWidth || 1000, H = host.clientHeight || 700, narrow = W < 640; const aw = Math.max(.6, (W - (narrow ? 0 : 250)) / H);
    const D = VH.T.dim, R = Math.max(2.1, D.len * .45) * (narrow ? 1.14 : 1), t = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)), d = Math.max(R / t, R / (t * aw)), c = V(D.mid, .72, 0);
    return { p: V(.72, .24, -.66).normalize().multiplyScalar(d).add(c), t: c }; };
  VH.home = VH.homeView(); cam.position.copy(VH.home.p); ctl.target.copy(VH.home.t); ctl.update(); VH.moved = false;
  ctl.addEventListener('start', () => { VH.moved = true; hideHint(); });
  const hideHint = () => { $('#vHint').classList.add('gone'); try { localStorage.setItem('bm.hinted', '1'); } catch (e) { /* private mode */ } };
  try { if (localStorage.getItem('bm.hinted')) $('#vHint').classList.add('gone'); } catch (e) { /* private mode */ }
  setTimeout(hideHint, 9000);
  new ResizeObserver(() => { if (fit(r, host, cam, false)) { VH.home = VH.homeView(); if (!VH.moved && !VH.sel) { cam.position.copy(VH.home.p); ctl.target.copy(VH.home.t); } } }).observe(host);
  renderVehiclePanel(); renderVehicleCallouts(); renderVehiclePhoto(); host.querySelector('.loading')?.remove();
  r.domElement.addEventListener('pointerdown', () => { VH.fly = null; });
}
/* Build (or rebuild) the 3D model for the picked vehicle: the original '50s step-side, or a parametric era-archetype body. */
function loadVehicleModel() {
  const spec = VH.spec = specFor(VEHICLE);
  if (VH.T && VH.T.key === spec.key) return;
  if (VH.T) { VH.scene.remove(VH.T.root); VH.T.root.traverse(o => { if (o.isMesh) o.geometry.dispose(); }); }
  const M = VH.M;
  let T;
  if (spec.arch === 'step50') { T = buildTruck(M); T.dim = { ...DIM, TRR: DIM.TRR, len: 5, mid: -.1 }; }
  else T = buildVehicle(M, spec);
  T.key = spec.key; VH.T = T; VH.scene.add(T.root);
  M.paint.color.set(spec.color); M.dash.color.set(spec.color);
  truckFinish(M, spec.arch === 'step50');
  $$('[data-paint]').forEach(b => b.setAttribute('aria-pressed', 'false')); $('#vPaintDot').style.background = spec.color;
  VH.all = []; T.root.traverse(o => { if (o.isMesh) { o.userData.mat = o.material; VH.all.push(o); } });
  if (VH.blob) placeBlobs();
  if (VH.ghost) applyVehicleMats();
}
function placeBlobs() {
  for (const b of VH.wblobs || []) VH.scene.remove(b);
  const d = VH.T.dim; VH.blob.scale.set(d.len / 5.2, 1, 1); VH.blob.position.x = d.mid;
  VH.wblobs = VH.T.wheels.map(w => { const b = new THREE.Mesh(new THREE.PlaneGeometry(.5, .32), new THREE.MeshBasicMaterial({ map: blobTex(), transparent: true, opacity: .9, depthWrite: false })); b.rotation.x = -Math.PI / 2; b.position.set(w.position.x, .003, w.position.z); VH.scene.add(b); return b; });
}
/* System list text follows the layout actually drawn for the picked vehicle. */
function sysList() {
  const s = VH.spec || { arch: 'step50' };
  if (s.arch === 'step50') return SYS;
  const P = s.P, car = !['pickup', 'utility'].includes(s.arch);
  const fs = { beam: 'Solid I-beam front axle on leaf springs', sla: 'Independent A-arm front with coil springs', torsion: 'Independent A-arm front with torsion bars', twinbeam: 'Twin I-beam front with coil springs', solid4: `Solid 4x4 front axle on ${P.fsSpring === 'coil' ? 'coil' : 'leaf'} springs` }[P.fs];
  const rs = { leaf: 'leaf-spring rear', coil: 'coil-spring rear with control arms', irs: 'independent rear with transverse leaf' }[P.rs];
  return SYS.map(([k, n, d]) => [k, n, {
    engine: P.engine === 'v8' ? 'V8, 4-barrel carburetor, air cleaner' : 'Inline-6, carburetor, air cleaner',
    fuel: `Tank${s.arch === 'pickup' && s.tankCab ? ' behind the seat' : car ? ' under the trunk floor' : ''}, fuel line to the pump`,
    electrical: 'Charging system, starter, battery',
    drivetrain: `Bell housing, ${P.trans === 'auto' ? 'automatic' : 'manual'} transmission, open driveshaft, ${P.rs === 'irs' ? 'frame-mounted differential' : 'rear axle'}${P.fs === 'solid4' ? ', transfer case' : ''}`,
    brakes: `${P.fb === 'disc' ? (P.rb === 'disc' ? 'Four-wheel disc' : 'Front disc, rear drum') : 'Four-wheel hydraulic drums'}`,
    suspension: `${fs}, ${rs}, steering box`,
    exhaust: P.exh === 'dual' ? 'Dual exhaust and mufflers' : 'Single exhaust and muffler',
    frame: P.frame === 'unibody' ? 'Unit body with welded-in frame rails' : 'Full ladder frame with rear kick-up',
    body: { pickup: 'Cab, front sheet metal and slab-side bed', utility: 'Body, removable top, tailgate', ute: 'Body shell, cab and bed', sports: s.coupe ? 'Two-seat coupe body and glass' : 'Two-seat roadster body and windshield' }[s.arch] || 'Body shell, glass and interior',
  }[k] || d]);
}
const archNote = () => VH.spec && VH.spec.shape ? `shaped after the ${VH.spec.shape}` : VH.spec && VH.spec.arch !== 'step50' ? `a generic ${VH.spec.label}` : "a generic early-'50s half-ton";
const SYS = [
  ['engine', 'Engine', 'Inline-6, carburetor, oil-bath air cleaner'],
  ['cooling', 'Cooling', 'Radiator, fan, water pump, hoses'],
  ['fuel', 'Fuel', 'Tank behind the seat, filler on the cab corner'],
  ['electrical', 'Electrical', 'Generator, starter, battery'],
  ['drivetrain', 'Drivetrain', 'Bell housing, 3-speed, enclosed driveshaft, banjo rear axle'],
  ['brakes', 'Brakes', 'Four-wheel hydraulic drums, single master cylinder'],
  ['suspension', 'Suspension & steering', 'I-beam front axle on leaf springs, steering box'],
  ['exhaust', 'Exhaust', 'Single exhaust and muffler'],
  ['frame', 'Frame', 'Ladder frame with rear kick-up'],
  ['body', 'Body', 'Cab, hood, fenders, step-side bed'],
];
const platesFor = sys => PLATE_LIST.filter(p => p.sys === sys && fitsVehicle(p));
const platesMaybe = sys => PLATE_LIST.filter(p => p.sys === sys && fitLevel(p) === 'some');
const isArchetype = () => VEHICLE.make === 'Chevrolet' && VEHICLE.model === '3100 pickup · Advance Design';
const csrc = id => { const x = CSRC[id]; return x ? `<a href="${x.u}" target="_blank" rel="noopener" title="${esc(x.what)}">${esc(x.t)}</a>` : esc(id); };
const stChip = st => `<span class="chip ${st}">${st === 'sourced' ? 'Sourced' : st === 'draft' ? 'Draft' : 'Not sourced yet'}</span>`;
/* Vehicle picker card: make, model line, year, sub-model, then the sub-model's factory equipment with option pickers. */
function vehiclePickerHtml() {
  const v = VEHICLE, lines = MODELS[v.make] || [], g = modelLine(v.make, v.model, v.year), subs = subsFor(v.make, v.model, v.year), s = subRecord(v);
  const li = lines.indexOf(g);
  const sel = (id, label, opts) => `<label class="vpick"><span>${label}</span><select id="${id}">${opts}</select></label>`;
  const ph = photoFor(v);
  let h = `<div class="vcard">${ph ? `<button class="vthumb" data-vmode="photo" title="Show it large in Explore"><img src="${ph.src}" srcset="${ph.srcset}" sizes="340px" alt="${esc(ph.alt)}" width="800" height="450" loading="lazy" decoding="async"><small>${esc(ph.kind)}: ${esc(ph.credit)}. ${esc(ph.note)}</small></button>` : ''}<div class="vgrid">
    ${sel('vpMake', 'Make', Object.keys(MODELS).map(m => `<option${m === v.make ? ' selected' : ''}>${esc(m)}</option>`).join(''))}
    ${sel('vpModel', 'Model', lines.map((x, i) => `<option value="${i}"${i === li ? ' selected' : ''}>${esc(x[0])} (${x[1]}–${String(x[2]).slice(2)})</option>`).join(''))}
    ${sel('vpYear', 'Year', yearsFor(g).map(y => `<option${y === v.year ? ' selected' : ''}>${y}</option>`).join(''))}
    ${sel('vpSub', 'Sub-model', subs.length ? `<option value="">Any / not sure</option>` + subs.map(x => `<option value="${esc(x.id)}"${s && s.id === x.id ? ' selected' : ''}>${esc(x.name)}</option>`).join('') : `<option value="">Not in the catalog yet</option>`)}
  </div>`;
  if (s) {
    const eqd = equipped(v), rows = Object.entries(s.eq || {}).filter(([, ids]) => ids.length);
    h += `<h4>Factory equipment</h4>`;
    h += rows.length ? `<table class="facts eqt"><tbody>${rows.map(([sys, ids]) => `<tr><th>${esc(SYSNAMES[sys])}</th><td>${ids.length > 1
      ? `<select class="eqpick" data-sys="${sys}" aria-label="${esc((SYSNAMES && SYSNAMES[sys]) || sys)} fitted"><option value="">Not sure (${ids.length} offered)</option>${ids.map(id => `<option value="${id}"${eqd[sys] === id ? ' selected' : ''}>${esc(EQ[id].name)}${s.std && s.std[sys] === id ? ' · standard' : ''}</option>`).join('')}</select>`
      : `${esc(EQ[ids[0]].name)}${s.std && s.std[sys] === ids[0] ? ' <small>standard</small>' : ''}`}</td></tr>`).join('')}
      ${s.ratios ? `<tr><th>Axle ratio</th><td>${esc(s.ratios)}</td></tr>` : ''}</tbody></table>`
      : `<p class="note">No factory equipment for this sub-model has been sourced yet.</p>`;
    if (s.notes) h += `<p class="note">${esc(s.notes)}</p>`;
    h += `<div class="src">${stChip(s.st)} ${s.src.map(csrc).join(' · ')}</div>`;
    h += `<p class="note">Lists only what a source confirms; other factory options are left out until sourced.</p>`;
  } else if (subs.length) h += `<p class="note">Pick a sub-model to see its factory engine, transmission, axle, brakes and suspension, and the plates that fit it.</p>`;
  else h += `<p class="note">Sub-models for this vehicle aren't in the catalog yet. Plates listed for the whole model still show.</p>`;
  return h + `</div>`;
}
function setXray(on) {
  VH.xray = on; $('#vXray').setAttribute('aria-pressed', on); applyVehicleMats();
}
function applyVehicleMats() {
  const s = VH.sel;
  for (const m of VH.all) {
    const sy = m.userData.sys;
    if (sy === 'body') m.material = VH.xray ? VH.ghost : m.userData.mat;
    else m.material = s && s !== 'body' && sy !== s ? VH.dim : m.userData.mat;
  }
}
const FOCUS = { engine: 2.8, cooling: 2.6, fuel: 3, electrical: 2.8, drivetrain: 4.5, brakes: 3.0, suspension: 3.6, exhaust: 4.2, frame: 7, body: 0 };
function selectSystem(k) {
  VH.sel = k || null;
  if (VH.sel) setVehicleMode('3d');
  setXray(!!VH.sel && VH.sel !== 'body');
  applyVehicleMats();
  if (VH.sel && FOCUS[VH.sel]) {
    const D = VH.T.dim, c = VH.sel === 'brakes' ? V(D.FX, D.WR, -D.TF) : VH.sel === 'frame' || VH.sel === 'drivetrain' || VH.sel === 'exhaust' ? V(-.2, .45, 0) : VH.T.sys[VH.sel].anchor.clone();
    const dir = VH.sel === 'brakes' ? V(.9, .45, -.8).normalize() : V(.85, .5, -1).normalize();
    flyV(c.clone().addScaledVector(dir, FOCUS[VH.sel]), c);
  } else flyV(VH.home.p.clone(), VH.home.t.clone());
  renderVehiclePanel(); renderVehicleCallouts();
}
function flyV(p, t) { if (reduced) { VH.cam.position.copy(p); VH.ctl.target.copy(t); return; } VH.fly = { p0: VH.cam.position.clone(), t0: VH.ctl.target.clone(), p1: p, t1: t, k: 0 }; }
/* Photo mode: an image of the picked vehicle over the 3D stage, when photos.js has one. The 3D view stays the default. */
function renderVehiclePhoto() {
  const ph = photoFor(VEHICLE), box = $('#vPhoto');
  $('#vMode').hidden = $('#vModeSep').hidden = !ph;
  if (!ph) return setVehicleMode('3d');
  const img = box.querySelector('img');
  if (img.dataset.slug !== ph.slug) { img.dataset.slug = ph.slug; img.srcset = ph.srcset; img.sizes = '100vw'; img.src = ph.src; img.alt = ph.alt; box.style.setProperty('--bg', `url(${ph.src.replace('-1600', '-800')})`); }
  box.querySelector('figcaption').textContent = `${ph.kind}: ${ph.credit}`;
}
function setVehicleMode(m) {
  const photo = m === 'photo' && !!photoFor(VEHICLE);
  $('#vStage').classList.toggle('photo', photo); $('#vPhoto').hidden = !photo;
  $$('#vMode [data-vmode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.vmode === (photo ? 'photo' : '3d')));
}
/* Explore panel: the systems list, or one system with links out to its Manual plates and to Upgrades. */
function renderVehiclePanel() {
  const s = VH.sel, list = sysList(), i = list.findIndex(x => x[0] === s), info = list[i];
  const card = p => `<a class="plateCard" href="#manual/${p.id}"><div><b>${esc(p.plate)}</b><span>${esc(p.label)}</span><small>Exploded drawing, numbered parts list, teardown order</small></div><span class="btn pri" aria-hidden="true">Open</span></a>`;
  const maybe = p => `<a class="plateCard dim" href="#manual/${p.id}"><div><b>May fit · ${esc(p.plate)}</b><span>${esc(p.label)}</span><small>Fits some versions of this vehicle. Set the sub-model and options under Your vehicle to check.</small></div><span class="btn" aria-hidden="true">Open</span></a>`;
  if (info) {
    const yes = platesFor(s), some = platesMaybe(s);
    $('#vPanel').innerHTML = `<div class="phead"><small>System ${i + 1} of ${list.length}</small><h2>${esc(info[1])}</h2><p class="lede">${esc(info[2])}</p></div>
      <p class="note">Layout is ${archNote()}, not a factory print of ${isArchetype() ? 'one truck' : 'this vehicle'}.</p>
      <h4>In the shop manual</h4>
      ${yes.length ? yes.map(card).join('') : `<div class="plateCard dim"><div><b>Shop manual</b><span>No plate drawn yet</span><small>Nothing is drawn yet for this system on ${esc(VEHICLE.label)}.</small></div></div>`}
      ${some.map(maybe).join('')}
      <div class="xlinks"><a class="xlink" href="#upgrades"><div><b>Upgrades</b><span>See which swaps work for this vehicle</span></div></a></div>`;
    return;
  }
  const ph = photoFor(VEHICLE), sub = subRecord(VEHICLE), subs = subsFor(VEHICLE.make, VEHICLE.model, VEHICLE.year);
  $('#vPanel').innerHTML = `<div class="vsum">${ph ? `<img src="${ph.src.replace('-1600', '-800')}" alt="" width="96" height="54">` : ''}<div><b>${esc(VEHICLE.label)}</b><small>${sub ? esc(sub.name) : subs.length ? 'Sub-model not picked' : 'Model level'}</small></div><button class="btn" data-act="vehicle">Change</button></div>
    <div class="phead"><small>Explore</small><h2>Systems</h2><p class="lede">Tap a number on the vehicle, or a system here, to see it through the body and find its manual plates.</p></div>
    <ol class="sysList">${list.map(([k, n, d], j) => `<li><button data-v="${k}"><span class="no">${j + 1}</span><span><b>${esc(n)}</b><small>${esc(d)}</small></span>${platesFor(k).length ? `<em>${platesFor(k).length > 1 ? platesFor(k).length + ' plates' : 'Plate'}</em>` : platesMaybe(k).length ? `<em class="maybe">May fit</em>` : ''}</button></li>`).join('')}</ol>
    ${isArchetype() ? '' : `<p class="note">The 3D model is ${archNote()}${VH.spec && VH.spec.shape ? `, drawn from ${VH.spec.dims || 'published dimensions'}${VH.spec.photos === false ? '' : ' and photos'}. Not affiliated with or endorsed by the manufacturer` : ', not modeled on this vehicle yet'}. Plates and equipment follow the vehicle you picked.</p>`}`;
}
/* Callouts: a numbered pin on each system that tracks the model every frame, plus a label in a side column joined by a
   leader. Labels never re-sort while the camera moves (that reshuffle was the jitter): they fade out during a drag or fly,
   and re-flow once, after the view settles. */
const NS = 'http://www.w3.org/2000/svg';
function renderVehicleCallouts() {
  const box = $('#vCallouts');
  box.innerHTML = '<svg id="vLeaders" aria-hidden="true"></svg>' + SYS.map(([k, n], i) => {
    const c = `${VH.sel === k ? ' on' : ''}${VH.sel && VH.sel !== k ? ' dim' : ''}`;
    return `<button class="vc${c}" data-v="${k}" tabindex="-1" aria-hidden="true"><span class="no">${i + 1}</span>${esc(n)}</button><button class="vpin${c}" data-v="${k}" tabindex="-1" aria-hidden="true" title="${esc(n)}">${i + 1}</button>`;
  }).join('');
  const svg = $('#vLeaders');
  VH.co = SYS.map(([k]) => { const path = document.createElementNS(NS, 'path'); if (VH.sel === k) path.classList.add('on'); svg.appendChild(path); return { k, pin: box.querySelector(`.vpin[data-v="${k}"]`), lab: box.querySelector(`.vc[data-v="${k}"]`), path, x: 0, y: 0 }; });
  VH.coLaid = false;
}
function layoutVehicleCallouts() {
  if (!VH.co) return;
  const host = $('#vStage'), box = $('#vCallouts'), W = host.clientWidth, H = host.clientHeight, pv = V();
  // "moving" is measured on screen: the largest pin shift since last frame. Damping tails under half a pixel count as still.
  let d = W !== VH.lastW || H !== VH.lastH ? 99 : 0; VH.lastW = W; VH.lastH = H;
  for (const o of VH.co) {
    pv.copy(VH.T.sys[o.k].anchor).project(VH.cam);
    const x = (pv.x + 1) / 2 * W, y = (1 - pv.y) / 2 * H; d = Math.max(d, Math.abs(x - o.x), Math.abs(y - o.y));
    o.x = x; o.y = y; o.vis = pv.z < 1;
    o.pin.style.transform = `translate3d(${o.x.toFixed(1)}px,${o.y.toFixed(1)}px,0)`;
    o.pin.style.visibility = o.vis ? '' : 'hidden';
  }
  const now = performance.now();
  if (d > .5) VH.lastMove = now;
  const moving = now - (VH.lastMove || 0) < 160;
  const narrow = W < 640;
  box.classList.toggle('moving', moving || narrow);
  if (moving || narrow) { VH.coLaid = false; box.classList.remove('show'); return; }
  if (VH.coLaid) return;
  // settled: lay the labels out once in two columns, ordered top to bottom, and fade them in
  VH.coLaid = true;
  const left = VH.co.filter(o => o.x < W / 2).sort((a, b) => a.y - b.y), right = VH.co.filter(o => o.x >= W / 2).sort((a, b) => a.y - b.y);
  for (const [col, side] of [[left, -1], [right, 1]]) {
    const gap = 40, n = col.length, y0 = Math.max(70, Math.min(H - 90 - n * gap, H / 2 - n * gap / 2));
    col.forEach((o, j) => {
      const by = y0 + j * gap, w = o.lab.offsetWidth, bx = side < 0 ? 20 : W - w - 20, ex = side < 0 ? bx + w : bx;
      o.lab.style.transform = `translate(${bx}px,${by - 14}px)`;
      o.path.setAttribute('d', `M${ex} ${by}L${ex - side * 24} ${by}L${o.x.toFixed(1)} ${o.y.toFixed(1)}`);
    });
  }
  $('#vLeaders').setAttribute('viewBox', `0 0 ${W} ${H}`);
  requestAnimationFrame(() => box.classList.add('show'));
}
function tickVehicle(dt) {
  if (VH.fly) { const f = VH.fly; f.k = Math.min(1, f.k + dt * 1.3); const e = 1 - (1 - f.k) ** 3; VH.cam.position.lerpVectors(f.p0, f.p1, e); VH.ctl.target.lerpVectors(f.t0, f.t1, e); if (f.k >= 1) VH.fly = null; }
  if (VH.T.root.userData.fan) VH.T.root.userData.fan.rotation.x += dt * (VH.sel === 'cooling' ? 8 : 0);
  const host = $('#vStage');
  if (fit(VH.r, host, VH.cam, false) && VH.comp) VH.comp.setSize(host.clientWidth, host.clientHeight);
  VH.ctl.update(); VH.cam.updateMatrixWorld();
  if (VH.comp && !VH.xray) VH.comp.render(dt); else VH.r.render(VH.scene, VH.cam);
  layoutVehicleCallouts();
}

/* ======================= SHOP MANUAL PLATE ======================= */
const PL = { step: 0, mode: 'plate', sel: null, hov: null, labels: true };
const CLS = ['iron', 'steel', 'rubber', 'lining', 'spring', 'ghost', 'chrome', 'dark', 'bronze'];
function plateMats() {
  const S = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .85, metalness: 0, side: THREE.DoubleSide, ...o });
  const cast = TEX.cast();
  return {
    plate: { iron: S('#c3c0b8'), steel: S('#e2e1dc'), rubber: S('#6a6c6f'), lining: S('#8e8478'), spring: S('#cfd6db'), chrome: S('#e8e8e4'), dark: S('#4a4c50'), bronze: S('#d6c08e'),
      ghost: S('#d9d3c6', { transparent: true, opacity: .35, depthWrite: false }) },
    photo: { iron: S('#55585c', { metalness: .55, roughness: .72, roughnessMap: cast, bumpMap: cast, bumpScale: .4 }), steel: S('#a9aeb3', { metalness: .9, roughness: .3 }),
      rubber: S('#1c1c1d', { roughness: .9 }), lining: S('#5b5048', { roughness: .95, bumpMap: TEX.lining(), bumpScale: .6 }), spring: S('#b9b39a', { metalness: .85, roughness: .35 }),
      chrome: S('#e0e2e4', { metalness: 1, roughness: .12 }), dark: S('#101112'), bronze: S('#b08a4a', { metalness: .9, roughness: .35 }), ghost: S('#7b8288', { transparent: true, opacity: .25, depthWrite: false, metalness: .5, roughness: .5 }) },
    sel: S('#e2571f', { roughness: .55, emissive: '#5a1a05' }),
    hov: S('#f0b07a', { roughness: .7 }),
  };
}
const INK_VS = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`;
const INK_FS = `uniform sampler2D tCol,tNrm,tDep; uniform vec2 px; uniform float ink; varying vec2 vUv;
float d(vec2 o){ return texture2D(tDep, vUv+o).x; } vec3 n(vec2 o){ return texture2D(tNrm, vUv+o).xyz*2.-1.; }
void main(){ vec4 c=texture2D(tCol,vUv);
  float d0=d(vec2(0)); vec3 n0=n(vec2(0));
  float de=0., ne=0.;
  vec2 o[4]; o[0]=vec2(px.x,0.); o[1]=vec2(-px.x,0.); o[2]=vec2(0.,px.y); o[3]=vec2(0.,-px.y);
  for(int i=0;i<4;i++){ de=max(de,abs(d(o[i])-d0)); ne=max(ne,1.-dot(n(o[i]),n0)); }
  float e=max(smoothstep(.0015,.004,de), smoothstep(.18,.5,ne));
  gl_FragColor=vec4(mix(c.rgb, vec3(.11,.15,.2), e*ink), c.a); }`;
function initManual() {
  const host = $('#mStage');
  const r = PL.r = makeRenderer(host, true); r.toneMappingExposure = 1.0; r.shadowMap.enabled = false;
  const scene = PL.scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(r); PL.envPlate = pm.fromScene(new RoomEnvironment(), .04).texture; PL.envPhoto = studioEnv(r);
  scene.environment = PL.envPlate;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x9a8f80, .5));
  const dl = new THREE.DirectionalLight(0xffffff, .9); dl.position.set(-3, 5, 6); scene.add(dl);
  const half = .42; const cam = PL.cam = new THREE.OrthographicCamera(-half, half, half, -half, -20, 20); cam.userData.half = half;
  const ctl = PL.ctl = new OrbitControls(cam, r.domElement); ctl.enableDamping = true; ctl.minZoom = .5; ctl.maxZoom = 6;
  PL.mats = plateMats();
  PL.ink = { col: new THREE.WebGLRenderTarget(1, 1, { samples: 4 }), nrm: new THREE.WebGLRenderTarget(1, 1) };
  PL.ink.nrm.depthTexture = new THREE.DepthTexture(1, 1);
  PL.nrmMat = new THREE.MeshNormalMaterial({ side: THREE.DoubleSide });
  PL.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ vertexShader: INK_VS, fragmentShader: INK_FS, uniforms: { tCol: { value: null }, tNrm: { value: null }, tDep: { value: null }, px: { value: new THREE.Vector2() }, ink: { value: 1 } }, transparent: true }));
  PL.quadScene = new THREE.Scene(); PL.quadScene.add(PL.quad); PL.quadCam = new THREE.Camera();
  r.domElement.addEventListener('pointerdown', () => { PL.fly = null; });
  new ResizeObserver(() => { if (fit(r, host, cam, true)) fitPlate(true); }).observe(host);
  // picking
  const ray = new THREE.Raycaster(), mp = new THREE.Vector2();
  const pick = e => { const b = r.domElement.getBoundingClientRect(); mp.set((e.clientX - b.left) / b.width * 2 - 1, -(e.clientY - b.top) / b.height * 2 + 1); ray.setFromCamera(mp, cam);
    const hits = ray.intersectObjects(Object.values(PL.parts).filter(x => x.g.visible).flatMap(x => x.meshes), false); return hits[0]?.object.userData.part || null; };
  let down = null;
  r.domElement.addEventListener('pointerdown', e => down = [e.clientX, e.clientY]);
  r.domElement.addEventListener('pointerup', e => { if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 5) selectPart(pick(e)); down = null; });
  r.domElement.addEventListener('pointermove', e => { if (e.buttons) return; const id = pick(e); if (id !== PL.hov) { PL.hov = id; applyPlateMats(); r.domElement.style.cursor = id ? 'pointer' : ''; showTip(id, e); } else showTip(id, e); });
  r.domElement.addEventListener('pointerleave', () => { PL.hov = null; applyPlateMats(); showTip(null); });
  host.querySelector('.loading')?.remove();
  document.fonts?.ready.then(() => { if (PL.root) fitPlate(true); });
}
/* build one plate's parts into the scene (geometry in inches, scaled to meters) */
async function loadPlate(id) {
  const entry = PLATE_LIST.find(x => x.id === id) || PLATE_LIST[0];
  if (PL.id === entry.id) return;
  PL.id = entry.id; DEF = (await entry.load()).default; ({ PARTS, STEPS, PLATE, SOURCES } = DEF);
  PARTS.forEach((p, i) => p.no = i + 1);
  if (PL.root) { PL.scene.remove(PL.root); PL.root.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
  const ph = {}; for (const c of CLS) { ph[c] = new THREE.MeshBasicMaterial(); ph[c].name = c; }
  const { G, ctx } = DEF.build(ph);
  const root = PL.root = new THREE.Group(); root.scale.setScalar(IN); PL.scene.add(root);
  PL.parts = {};
  for (const p of PARTS) {
    const g = G[p.id]; if (!g) continue; root.add(g);
    const meshes = []; g.traverse(o => { if (o.isMesh) { o.userData.cls = o.material.name; o.userData.part = p.id; meshes.push(o); } });
    const kids = g.children.map(k => ({ o: k, home: k.position.clone() }));
    PL.parts[p.id] = { p, g, meshes, home: g.position.clone(), cur: V(), kids };
  }
  ctx.traverse(o => { if (o.isMesh) o.userData.cls = 'ghost'; }); root.add(ctx); PL.ctx = ctx;
  // centerlines, dashed like a printed plate
  const dash = (a, b) => { const g = new THREE.BufferGeometry().setFromPoints([V(...a), V(...b)]); const l = new THREE.Line(g, new THREE.LineDashedMaterial({ color: '#1d2733', dashSize: .9, gapSize: .45, transparent: true, opacity: .55 })); l.computeLineDistances(); return l; };
  PL.axes = (DEF.axes || []).map(ax => { const l = dash(ax.a, ax.b); l.userData = ax; root.add(l); return l; });
  PL.step = STEPS.length - 1; PL.sel = null; PL.hov = null;
  $('#mHead').innerHTML = `<small>${esc(PLATE.plate.toUpperCase())} · ${esc(PLATE.section.toUpperCase())} · STATUS: ${esc(PLATE.status.toUpperCase())}</small><h2>${esc(PLATE.title)}</h2><p>${esc(PLATE.sub)}</p>`;
  $('#mBlock').innerHTML = [['PLATE', PLATE.plate.replace(/^Plate /, '')], ['SECTION', PLATE.section], ['DRAWN TO', PLATE.drawnTo], ['OTHER DIMS', 'PROPORTIONAL'], ['SOURCE STATUS', PLATE.status], ['ORDER', 'TEARDOWN']].map(([k, v]) => `<div><b>${k}</b>${esc(String(v).toUpperCase())}</div>`).join('');
  applyPlateMats(); applyStep(true); fit(PL.r, $('#mStage'), PL.cam, true); resetPlateView(true);
}
function showTip(id, e) {
  const t = $('#mTip'); if (!id || !e) { t.hidden = true; return; }
  const p = PARTS.find(x => x.id === id), b = $('#mStage').getBoundingClientRect();
  t.hidden = false; t.textContent = `${p.no}  ${p.name}`; t.style.transform = `translate(${e.clientX - b.left + 14}px,${e.clientY - b.top + 14}px)`;
}
function applyPlateMats() {
  const set = PL.mats[PL.mode];
  for (const id in PL.parts) for (const m of PL.parts[id].meshes) m.material = id === PL.sel ? PL.mats.sel : id === PL.hov ? PL.mats.hov : set[m.userData.cls] || set.steel;
  PL.ctx.traverse(o => { if (o.isMesh) o.material = set.ghost; });
  const photo = PL.mode === 'photo';
  PL.scene.environment = photo ? PL.envPhoto : PL.envPlate; PL.r.toneMappingExposure = photo ? 1.25 : 1.0;
  $('#mStage').classList.toggle('photo', photo);
}
function partTarget(x, s) {
  const p = x.p; let off = [0, 0, 0];
  if (s >= p.step) off = p.ex; else if (p.path) { for (const [st, o] of p.path) if (s >= st) off = o; }
  else if (p.rideStep != null && s >= p.rideStep) off = p.ex; // sub-parts ride with their parent until their own step
  return V(...off);
}
function applyStep(snap) {
  const s = PL.step;
  for (const id in PL.parts) {
    const x = PL.parts[id]; x.tgt = x.home.clone().add(partTarget(x, s));
    x.kidT = x.kids.map(k => { const t = k.home.clone(); const d = DEF.kid && DEF.kid(id, k.home, s); if (d) t.add(V(...d)); return t; });
    const e = DEF.extra && DEF.extra(id, s); if (e) x.tgt.add(V(...e));
    if (snap || reduced) { x.g.position.copy(x.tgt); x.kids.forEach((k, i) => k.o.position.copy(x.kidT[i])); }
  }
  if (!snap) fitPlate(false);
  for (const l of PL.axes) { const ax = l.userData; if (ax.follow) { const x = PL.parts[ax.follow]; l.position.copy(x.tgt).sub(x.home); } }
  renderPlateUI();
}
function resetPlateView(instant) {
  const c = V(...(DEF.view?.center || [0, 0, 0])).multiplyScalar(IN), dir = V(...(DEF.view?.dir || [1, .55, .72])).normalize();
  PL.cam.position.copy(c.clone().addScaledVector(dir, 3)); PL.ctl.target.copy(c); PL.cam.zoom = 1; PL.cam.updateProjectionMatrix(); PL.ctl.update();
  fitPlate(instant);
}
/* frame everything that is visible at the current step, leaving room for the title, tools and step bar */
function fitPlate(instant) {
  if (!PL.root) return;
  const host = $('#mStage'), W = host.clientWidth, H = host.clientHeight; if (!W || !H) return;
  PL.root.updateMatrixWorld(true); PL.cam.updateMatrixWorld(); const inv = PL.cam.matrixWorldInverse, pts = [];
  // measure every mesh where it will END UP at this step (parts and their sub-parts at their targets), then put them back
  const saved = [];
  for (const id in PL.parts) { const x = PL.parts[id]; saved.push([x.g, x.g.position.clone()]); x.g.position.copy(x.tgt || x.home);
    x.kids.forEach((k, i) => { saved.push([k.o, k.o.position.clone()]); if (x.kidT) k.o.position.copy(x.kidT[i]); }); }
  PL.root.updateMatrixWorld(true);
  const m = new THREE.Matrix4();
  for (const id in PL.parts) for (const o of PL.parts[id].meshes) {
    let b; if (o.isInstancedMesh) { o.computeBoundingBox(); b = o.boundingBox; } else { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); b = o.geometry.boundingBox; } m.multiplyMatrices(inv, o.matrixWorld);
    for (const cx of [b.min.x, b.max.x]) for (const cy of [b.min.y, b.max.y]) for (const cz of [b.min.z, b.max.z]) pts.push(V(cx, cy, cz).applyMatrix4(m));
  }
  for (const [o, pos] of saved) o.position.copy(pos);
  PL.root.updateMatrixWorld(true);
  if (PL.ctx) { const b = new THREE.Box3().setFromObject(PL.ctx); if (!b.isEmpty()) for (const cx of [b.min.x, b.max.x]) for (const cy of [b.min.y, b.max.y]) for (const cz of [b.min.z, b.max.z]) pts.push(V(cx, cy, cz).applyMatrix4(inv)); }
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const p of pts) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); }
  // free area = the stage minus the title, the toolbar, the step bar and the title block, measured from the DOM so
  // long titles, wrapped subtitles and the phone layout never sit on top of the drawing
  const hb = host.getBoundingClientRect();
  const rel = el => { if (!el || !el.offsetWidth) return null; const b = el.getBoundingClientRect(); return { l: b.left - hb.left, t: b.top - hb.top, r: b.right - hb.left, b: b.bottom - hb.top }; };
  const head = rel($('#mHead')), tools = rel($('#view-manual .mtools')), bar = rel($('#view-manual .stepbar')), blk = rel($('#mBlock'));
  const narrow = W < 700, pad = narrow ? 18 : 30, side = narrow ? 26 : 56; // pad/side leave room for callouts
  let T = head ? head.b + pad : (narrow ? 110 : 150), B = bar ? bar.t - pad : H - (narrow ? 140 : 110);
  if (tools) { if (tools.t > H / 2) B = Math.min(B, tools.t - pad); else if (!head || tools.l < head.r) T = Math.max(T, tools.b + pad); }
  // the title block sits bottom right: either stop above it or stay left of it, whichever gives the bigger drawing
  const rects = blk ? [[side, W - side, T, Math.min(B, blk.t - pad)], [side, blk.l - pad, T, B]] : [[side, W - side, T, B]];
  const half = PL.cam.userData.half, a = W / H, bw = Math.max(1e-6, x1 - x0), bh = Math.max(1e-6, y1 - y0);
  let best = null;
  for (const [L, R, T0, B0] of rects) {
    if (R - L < 40 || B0 - T0 < 40) continue;
    const z = Math.min((2 * half * a) * (R - L) / W / bw, (2 * half) * (B0 - T0) / H / bh);
    if (!best || z > best.z * 1.02) best = { z, L, R, T: T0, B: B0 };
  }
  if (!best) best = { z: Math.min((2 * half * a) / bw, (2 * half) / bh), L: 0, R: W, T: 0, B: H };
  const zoom = Math.max(.12, best.z);
  PL.ctl.minZoom = Math.min(.5, zoom * .6);
  // shift so the box center lands in the middle of the free area
  const upp = (2 * half) / H / zoom;
  const cxv = (x0 + x1) / 2 - ((best.L + best.R) / 2 - W / 2) * upp, cyv = (y0 + y1) / 2 + ((best.T + best.B) / 2 - H / 2) * upp;
  const right = V(1, 0, 0).applyQuaternion(PL.cam.quaternion), up = V(0, 1, 0).applyQuaternion(PL.cam.quaternion);
  const shift = right.multiplyScalar(cxv).add(up.multiplyScalar(cyv));
  const t1 = PL.ctl.target.clone().add(shift), p1 = PL.cam.position.clone().add(shift);
  if (instant || reduced) { PL.ctl.target.copy(t1); PL.cam.position.copy(p1); PL.cam.zoom = zoom; PL.cam.updateProjectionMatrix(); PL.fly = null; }
  else PL.fly = { t0: PL.ctl.target.clone(), p0: PL.cam.position.clone(), z0: PL.cam.zoom, t1, p1, z1: zoom, k: 0 };
}
function selectPart(id, fromList) { PL.sel = id && PL.sel !== id ? id : null; if (PL.sel && PL.tab && PL.tab !== 'parts') PL.tab = 'parts'; applyPlateMats(); renderPlateUI(); if (PL.sel && !fromList) $('#view-manual .panel').scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); }
function tickManual(dt) {
  const k = 1 - Math.exp(-dt * 7);
  for (const id in PL.parts) { const x = PL.parts[id]; if (!x.tgt) continue; x.g.position.lerp(x.tgt, k); x.kids.forEach((kd, i) => kd.o.position.lerp(x.kidT[i], k)); }
  const host = $('#mStage'); fit(PL.r, host, PL.cam, true);
  if (PL.fly) { const f = PL.fly; f.k = Math.min(1, f.k + dt * 1.6); const e = 1 - (1 - f.k) ** 3; PL.ctl.target.lerpVectors(f.t0, f.t1, e); PL.cam.position.lerpVectors(f.p0, f.p1, e); PL.cam.zoom = f.z0 + (f.z1 - f.z0) * e; PL.cam.updateProjectionMatrix(); if (f.k >= 1) PL.fly = null; }
  PL.ctl.update();
  const r = PL.r, w = host.clientWidth * DPR, h = host.clientHeight * DPR, ink = PL.ink;
  if (PL.mode === 'plate') {
    if (ink.col.width !== w || ink.col.height !== h) { ink.col.setSize(w, h); ink.nrm.setSize(w, h); }
    PL.axes.forEach(l => l.visible = PL.step >= (l.userData.from || 0));
    PL.scene.overrideMaterial = PL.nrmMat; r.setRenderTarget(ink.nrm); r.setClearColor(0x000000, 0); r.clear(); r.render(PL.scene, PL.cam);
    PL.scene.overrideMaterial = null; r.setRenderTarget(ink.col); r.clear(); r.render(PL.scene, PL.cam);
    r.setRenderTarget(null); const u = PL.quad.material.uniforms; u.tCol.value = ink.col.texture; u.tNrm.value = ink.nrm.texture; u.tDep.value = ink.nrm.depthTexture; u.px.value.set(1.15 / w * DPR, 1.15 / h * DPR);
    r.clear(); r.render(PL.quadScene, PL.quadCam);
  } else { PL.axes.forEach(l => l.visible = false); r.setRenderTarget(null); r.clear(); r.render(PL.scene, PL.cam); }
  layoutPlateCallouts();
}
/* numbered callouts with leaders, placed beside each part and relaxed apart */
/* anchor: the vertex of the part nearest its bounding-box center, so leaders land on metal, not in the hole of a ring */
function anchorOf(x) {
  if (!x.anc) {
    const src = x.kids.length > 1 && x.p.qty > 1 ? x.kids[x.kids.length - 1].o : x.g;
    src.updateMatrixWorld(true); const inv = x.g.matrixWorld.clone().invert(), b = new THREE.Box3().setFromObject(src), c = b.getCenter(V()), v = V(); let best = null, bd = 1e9;
    src.traverse(o => { if (!o.isMesh) return; const pa = o.geometry.attributes.position; const step = Math.max(1, pa.count / 400 | 0);
      for (let i = 0; i < pa.count; i += step) { v.fromBufferAttribute(pa, i).applyMatrix4(o.matrixWorld); const d = v.distanceToSquared(c); if (d < bd) { bd = d; best = v.clone(); } } });
    x.anc = best ? best.applyMatrix4(inv) : V();
  }
  return x.anc.clone().applyMatrix4(x.g.matrixWorld);
}
function layoutPlateCallouts() {
  const host = $('#mStage'), W = host.clientWidth, H = host.clientHeight, box = $('#mCallouts'), svg = $('#mLeaders');
  if (!PL.labels) { box.style.display = 'none'; return; } box.style.display = '';
  const s = PL.step, pv = V();
  const MA = DEF.mainAxis || [[0, 0, 0], [0, 0, 40]];
  const a0 = V(...MA[0]).applyMatrix4(PL.root.matrixWorld).project(PL.cam), a1 = V(...MA[1]).applyMatrix4(PL.root.matrixWorld).project(PL.cam);
  let ax = (a1.x - a0.x) * W, ay = -(a1.y - a0.y) * H; const al = Math.hypot(ax, ay) || 1; ax /= al; ay /= al; const nx = -ay, ny = ax;
  const items = [];
  for (const p of PARTS) {
    const x = PL.parts[p.id]; if (!x) continue;
    const shown = s >= p.step || (s === 0 && (DEF.showAt0 || []).includes(p.id));
    const el = box.querySelector(`[data-part="${p.id}"]`); if (!el) continue;
    if (!shown) { el.style.display = 'none'; continue; }
    const c = anchorOf(x); if (!c) continue; c.project(PL.cam);
    const X = (c.x + 1) / 2 * W, Y = (1 - c.y) / 2 * H;
    const side = (p.ex[1] < -.5 || (p.ex[1] === 0 && p.no % 2)) ? 1 : -1;
    const dist = p.rideStep != null ? 34 : 52 + (p.no % 3) * 14;
    items.push({ p, el, X, Y, bx: X + nx * side * dist, by: Y + ny * side * dist });
  }
  for (let it = 0; it < 40; it++) for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
    const a = items[i], b = items[j], dx = b.bx - a.bx, dy = b.by - a.by, d = Math.hypot(dx, dy) || .01;
    if (d < 30) { const f = (30 - d) / 2; a.bx -= dx / d * f; a.by -= dy / d * f; b.bx += dx / d * f; b.by += dy / d * f; }
  }
  const k = PL.coSnap ? 1 : .35; PL.coSnap = false;
  PL.coPos = PL.coPos || {};
  if (svg.childElementCount !== PARTS.length * 2) { svg.innerHTML = PARTS.map(() => '<path/><circle r="2.2"/>').join(''); }
  const nodes = svg.children; let ni = 0;
  for (const o of items) {
    o.bx = Math.max(16, Math.min(W - 16, o.bx)); o.by = Math.max(16, Math.min(H - 16, o.by));
    // smooth the bubble's offset from its part (not its screen position), so it never trails the part while panning
    let ox = o.bx - o.X, oy = o.by - o.Y; const pp = PL.coPos[o.p.id];
    if (pp && pp.s === s) { ox = pp.x + (ox - pp.x) * k; oy = pp.y + (oy - pp.y) * k; o.bx = o.X + ox; o.by = o.Y + oy; }
    PL.coPos[o.p.id] = { x: ox, y: oy, s };
    o.el.style.display = ''; o.el.style.transform = `translate3d(${(o.bx - 13).toFixed(1)}px,${(o.by - 13).toFixed(1)}px,0)`;
    const on = PL.sel === o.p.id || PL.hov === o.p.id, cur = STEPS[s] && o.p.step === s && s > 0;
    o.el.classList.toggle('on', on); o.el.classList.toggle('cur', !!cur);
    const dx = o.X - o.bx, dy = o.Y - o.by, dd = Math.hypot(dx, dy) || 1;
    const path = nodes[ni++], dot = nodes[ni++];
    path.setAttribute('d', `M${(o.bx + dx / dd * 13).toFixed(1)} ${(o.by + dy / dd * 13).toFixed(1)}L${o.X.toFixed(1)} ${o.Y.toFixed(1)}`); path.setAttribute('class', on ? 'on' : '');
    dot.setAttribute('cx', o.X.toFixed(1)); dot.setAttribute('cy', o.Y.toFixed(1)); dot.setAttribute('class', on ? 'on' : ''); path.style.display = dot.style.display = '';
  }
  for (; ni < nodes.length; ni++) nodes[ni].style.display = 'none';
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
}
function renderPlateUI() {
  const s = PL.step, st = STEPS[s];
  $('#mStepT').textContent = s === 0 ? 'Assembled' : `Step ${s} of ${STEPS.length - 1}`;
  $('#mStepD').textContent = st.t;
  $('#mStep').value = s; $('#mStep').max = STEPS.length - 1;
  $('#mPrev').disabled = s === 0; $('#mNext').disabled = s === STEPS.length - 1;
  $('#mCallouts').innerHTML = PARTS.map(p => `<button class="co" data-part="${p.id}" aria-label="${p.no}: ${esc(p.name)}" style="display:none">${p.no}</button>`).join('');
  $$('.mtab').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === (PL.tab || 'parts')));
  const tab = PL.tab || 'parts', sel = PL.sel && PARTS.find(p => p.id === PL.sel);
  let h = '';
  if (tab === 'parts') {
    h += sel ? `<div class="detail"><div class="dh"><span class="badge">${sel.no}</span><h3>${esc(sel.name)}</h3><button class="x" data-act="clear" aria-label="Clear selection">×</button></div>
      <p>${esc(sel.what)}</p><p><b>Inspect:</b> ${esc(sel.check)}</p>
      <p class="meta">Qty ${sel.qty} · ${sel.step ? `Comes off in <a href="#" data-step="${sel.step}">step ${sel.step}: ${esc(STEPS[sel.step].t)}</a>` : 'Stays on the truck for this job'}</p>
      <p class="meta"><span class="chip draft">Draft</span> ${esc(PLATE.partNote)}</p></div>` : `<p class="hint">Tap a number, a part on the drawing, or a row to look closer.</p>`;
    h += `<table class="plist"><thead><tr><th>No.</th><th>Part</th><th>Qty</th></tr></thead><tbody>${PARTS.map(p => `<tr data-part="${p.id}" class="${PL.sel === p.id ? 'on' : ''}${s >= p.step && p.step === s && s > 0 ? ' cur' : ''}" tabindex="0"><td>${p.no}</td><td>${esc(p.name)}</td><td>${p.qty}</td></tr>`).join('')}</tbody></table>`;
  } else if (tab === 'proc') {
    h += `<p class="hint">Teardown order. Reassembly is the reverse. Step through it below the drawing or tap a step.</p><ol class="steps">${STEPS.map((x, i) => `<li class="${i === s ? 'on' : ''}"><button data-step="${i}"><span class="no">${i}</span><span><b>${esc(x.t)}</b><small>${esc(x.d)}</small>${i ? `<span class="pn">${PARTS.filter(p => p.step === i).map(p => `<i>${p.no}</i>`).join('')}</span>` : ''}</span></button></li>`).join('')}</ol>`;
  } else {
    const src = id => { const x = SOURCES.find(s => s.id === id); return `<a href="${x.u}" target="_blank" rel="noopener">${esc(x.t)}</a>`; };
    h += `<table class="facts"><tbody>${PLATE.facts.map(([k, v, st, s2]) => `<tr><th>${esc(k)}</th><td>${esc(v)}<div class="src"><span class="chip ${st}">${st === 'missing' ? 'Not sourced yet' : st === 'sourced' ? 'Sourced' : 'Draft'}</span> ${s2.map(src).join(' · ')}</div></td></tr>`).join('')}</tbody></table>
      <div class="job"><h4>Job requirements</h4><dl><dt>Where</dt><dd>${PLATE.job.where}</dd><dt>Difficulty</dt><dd>${PLATE.job.level}</dd><dt>Tools</dt><dd>${PLATE.job.tools.map(esc).join(', ')}</dd></dl>
      <h4>Before you start</h4><ul>${PLATE.job.safety.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <p class="note">${esc(PLATE.drawingNote)}</p>
      ${fitsHtml(src)}
      <h4 class="srcH">Sources</h4><ol class="sources">${SOURCES.map(x => `<li><a href="${x.u}" target="_blank" rel="noopener">${esc(x.t)}</a><small>${esc(x.what)}</small></li>`).join('')}</ol>`;
  }
  $('#mPanel').innerHTML = h;
  $('#mMode').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === PL.mode));
  $('#mLabels').setAttribute('aria-pressed', PL.labels);
}
function fitsHtml(src) {
  const e = PLATE_LIST.find(x => x.id === PL.id);
  if (!e || !e.fits) return '';
  return `<h4 class="srcH">Fits</h4><table class="facts"><tbody>${e.fits.map(f => `<tr><th>${esc(fitLabel(f))}</th><td><div class="src"><span class="chip ${f.st}">${f.st === 'sourced' ? 'Sourced' : 'Draft'}</span> ${f.src.map(src).join(' · ')}</div></td></tr>`).join('')}</tbody></table>`;
}
function setStep(s) { PL.step = Math.max(0, Math.min(STEPS.length - 1, s)); applyStep(false); }

/* ======================= MANUAL: TABLE OF CONTENTS ======================= */
const SYSNAME = Object.fromEntries(SYS.map(([k, n]) => [k, n]));
const plateNum = p => { const m = /(\d+)-(\d+)/.exec(p.plate); return m ? +m[1] * 100 + +m[2] : 1e4; };
const SORTED = [...PLATE_LIST].sort((a, b) => plateNum(a) - plateNum(b));
function fitsSummary(p) {
  const names = [...new Set((p.fits || []).map(f => `${f.make} ${f.model.split(' · ')[0]}`))];
  return names.length ? names.slice(0, 3).join(', ') + (names.length > 3 ? ` and ${names.length - 3} more` : '') : '';
}
function plateCards(list, kind) {
  const order = SYS.map(x => x[0]), groups = {};
  for (const p of list) (groups[p.sys] = groups[p.sys] || []).push(p);
  return order.filter(k => groups[k]).map(k => `<section class="msec"><h3>${esc(SYSNAME[k])}<small>${groups[k].length} plate${groups[k].length > 1 ? 's' : ''}</small></h3><ul class="pgrid">${groups[k].map(p => `<li><a class="pcard${kind === 'some' ? ' maybe' : ''}" href="#manual/${p.id}"><b>${esc(p.plate)}${kind === 'some' ? ' · may fit' : ''}</b><span>${esc(p.label)}</span><small>${kind === 'some' ? 'Fits some versions. Set the sub-model and options under Your vehicle to check. ' : ''}${kind === 'no' ? esc(fitsSummary(p)) : ''}</small><i>Open plate</i></a></li>`).join('')}</ul></section>`).join('');
}
function renderManualIndex() {
  const yes = SORTED.filter(p => fitLevel(p) === 'yes'), some = SORTED.filter(p => fitLevel(p) === 'some'), no = SORTED.filter(p => fitLevel(p) === 'no');
  $('#mIndex').innerHTML = `<div class="mwrap">
    <header class="mtitle"><div><small>Shop manual · ${esc(VEHICLE.label)}</small><h2>Plates for your vehicle</h2><p>Each plate is one assembly drawn exploded, like a factory manual plate, with a numbered parts list, teardown order, specs and sources.</p></div><button class="btn" data-act="vehicle">Change vehicle</button></header>
    ${yes.length ? plateCards(yes, 'yes') : `<p class="mempty">No plates are drawn for the ${esc(VEHICLE.label)} yet. Plates are added one assembly at a time${some.length ? '; the ones below may fit, depending on options' : ''}. Plates for other vehicles are at the bottom.</p>`}
    ${some.length ? `<h3 class="vh">May fit</h3>${plateCards(some, 'some')}` : ''}
    ${no.length ? `<details class="mother"><summary>Plates for other vehicles <small>${no.length} plates</small></summary>${plateCards(no, 'no')}</details>` : ''}
  </div>`;
}

/* ======================= ROUTING ======================= */
/* Hash routes, so the browser Back button always steps back one screen:
   #explore, #explore/<system>, #manual (table of contents), #manual/<plate>, #upgrades.
   Old links (#vehicle, #manual-<plate>, #planner) still work and are rewritten to the new form. */
const SYS_KEYS = SYS.map(x => x[0]);
function parseHash() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (h.startsWith('explore/') && SYS_KEYS.includes(h.slice(8))) return { r: 'explore', sys: h.slice(8) };
  if (h === 'manual') return { r: 'manual-home' };
  if (/^manual[/-]/.test(h)) { const id = h.slice(7); return PLATE_LIST.some(p => p.id === id) ? { r: 'manual', id } : { r: 'manual-home' }; }
  if (h === 'upgrades' || h === 'planner') return { r: 'upgrades' };
  return { r: 'explore' };
}
const hashOf = R => R.r === 'explore' ? (R.sys ? 'explore/' + R.sys : 'explore') : R.r === 'manual-home' ? 'manual' : R.r === 'manual' ? 'manual/' + R.id : 'upgrades';
const nav = h => { if (location.hash !== '#' + h) location.hash = h; };
let route = 'explore', R = { r: 'explore' };
const lastIn = { explore: 'explore', manual: 'manual', upgrades: 'upgrades' };
const section = r => r.startsWith('manual') ? 'manual' : r;
function go() {
  const prevView = route;
  R = parseHash();
  const h = hashOf(R); if (location.hash.slice(1) !== h) history.replaceState(null, '', '#' + h);
  route = R.r;
  $$('.view').forEach(v => v.hidden = v.id !== 'view-' + route);
  const sec = section(route); lastIn[sec] = h;
  // each tab returns you to where you left that section; tapping the tab you're on goes to its top level
  $$('.nav a').forEach(a => { const on = a.dataset.r === sec; a.setAttribute('aria-current', on ? 'page' : 'false'); a.href = '#' + (on ? a.dataset.r : lastIn[a.dataset.r]); });
  if (route === 'explore') { if (!VH.r) initVehicle(); if ((R.sys || null) !== VH.sel) selectSystem(R.sys || null); }
  if (route === 'manual-home') renderManualIndex();
  if (route === 'manual') { if (!PL.r) initManual(); loadPlate(R.id); }
  if (route === 'upgrades') openPlanner();
  renderCrumbs();
  const ttl = { explore: R.sys ? SYSNAME[R.sys] : 'Explore', 'manual-home': 'Shop manual', manual: (PLATE_LIST.find(p => p.id === R.id) || {}).label, upgrades: 'Upgrades' }[route];
  document.title = `${ttl} · Bare Metal Manual`;
  // move focus to the new screen's breadcrumb when the screen changes, so keyboard and screen-reader users land in it
  if (prevView !== route && go.ran) { const c = $(`#crumb-${route} [aria-current]`); if (c) c.focus({ preventScroll: true }); if (innerWidth <= 900) scrollTo(0, 0); }
  go.ran = true;
}
function renderCrumbs() {
  const crumb = (items, back, cx) => `${back ? `<a class="bk" href="#${back[0]}">${esc(back[1])}</a>` : ''}<ol>${items.map(([t, href], i) => i === items.length - 1 ? `<li aria-current="page" tabindex="-1"><span>${esc(t)}</span></li>` : href ? `<li><a href="#${href}">${esc(t)}</a></li>` : `<li><span>${esc(t)}</span></li>`).join('')}</ol>${cx ? `<span class="cx">${esc(cx)}</span>` : ''}`;
  const fitTxt = p => ({ yes: `Fits your ${VEHICLE.label}`, some: `May fit your ${VEHICLE.label}`, no: `Not listed for your ${VEHICLE.label}` })[fitLevel(p)];
  if (route === 'explore') $('#crumb-explore').innerHTML = R.sys ? crumb([['Explore', 'explore'], [SYSNAME[R.sys]]], ['explore', 'All systems'], 'Drag to turn · Esc goes back') : crumb([['Explore']], null, `${VEHICLE.label} · 10 systems`);
  if (route === 'manual-home') { const n = PLATE_LIST.filter(p => fitLevel(p) === 'yes').length; $('#crumb-manual-home').innerHTML = crumb([['Shop manual']], null, `${n} plate${n === 1 ? '' : 's'} fit your ${VEHICLE.label}`); }
  if (route === 'manual') { const p = PLATE_LIST.find(x => x.id === R.id); $('#crumb-manual').innerHTML = crumb([['Shop manual', 'manual'], [SYSNAME[p.sys] || p.sys], [`${p.plate}: ${p.label}`]], ['manual', 'All plates'], fitTxt(p)); }
  if (route === 'upgrades') $('#crumb-upgrades').innerHTML = crumb([['Upgrades']], null, `Plan swaps for your ${VEHICLE.label}`);
}

/* ======================= UPGRADES (the planner, embedded) ======================= */
const vParam = () => [VEHICLE.make, VEHICLE.model, VEHICLE.year, VEHICLE.sub || ''].join('|');
function openPlanner() {
  const f = $('#planFrame'); if (f.dataset.tried) return; f.dataset.tried = 1;
  fetch('planner.html', { method: 'HEAD' }).then(r => { if (!r.ok) throw 0; f.src = 'planner.html?embed=1&v=' + encodeURIComponent(vParam()); })
    .catch(() => { f.hidden = true; $('#planNote').hidden = false; });
}

/* ======================= VEHICLE SHEET ======================= */
const sheet = $('#vSheet');
function renderSheet() {
  const keep = document.activeElement && sheet.contains(document.activeElement) ? document.activeElement.id || (document.activeElement.dataset.sys && '.eqpick[data-sys="' + document.activeElement.dataset.sys + '"]') : null;
  $('#vSheetBody').innerHTML = vehiclePickerHtml();
  const yes = PLATE_LIST.filter(p => fitLevel(p) === 'yes').length, some = PLATE_LIST.filter(p => fitLevel(p) === 'some').length;
  $('#vSheetFit').textContent = `${yes} manual plate${yes === 1 ? '' : 's'} fit${some ? ` · ${some} may fit` : ''}`;
  if (keep) { const el = keep.startsWith('.') ? sheet.querySelector(keep) : document.getElementById(keep); if (el) el.focus(); }
}
function openSheet() { renderSheet(); if (!sheet.open) sheet.showModal(); $('#vSwitch').setAttribute('aria-expanded', 'true'); }
function closeSheet() { if (sheet.open) sheet.close(); }
sheet.addEventListener('close', () => $('#vSwitch').setAttribute('aria-expanded', 'false'));
sheet.addEventListener('click', e => { if (e.target === sheet) closeSheet(); }); // tap on the backdrop
$('#vSwitch').addEventListener('click', openSheet);
$('#vSheetX').addEventListener('click', closeSheet);
$('#vSheetDone').addEventListener('click', closeSheet);

/* ======================= EVENTS ======================= */
addEventListener('hashchange', go);
function setPaintOpen(on) { $('#vPaint').hidden = !on; $('#vPaintBtn').setAttribute('aria-expanded', on); }
document.addEventListener('click', e => {
  const t = e.target.closest('button,a,tr');
  if (!e.target.closest('.paint')) setPaintOpen(false);
  if (!t) return;
  if (t.dataset.act === 'vehicle') return openSheet();
  if (t.dataset.vmode) { e.preventDefault(); if (t.closest('#vSheet')) { closeSheet(); nav('explore'); } return setVehicleMode(t.dataset.vmode); }
  if (t.closest('#vPanel') || t.closest('#vCallouts')) { const v = t.dataset.v; if (v) { e.preventDefault(); nav(v === VH.sel ? 'explore' : 'explore/' + v); } return; }
  if (t.id === 'vXray') return setXray(!VH.xray);
  if (t.id === 'vReset') { VH.moved = false; VH.home = VH.homeView(); setVehicleMode('3d'); if (VH.sel) return nav('explore'); setXray(false); return flyV(VH.home.p.clone(), VH.home.t.clone()); }
  if (t.id === 'vPaintBtn') return setPaintOpen($('#vPaint').hidden);
  if (t.dataset.paint) { VH.M.paint.color.set(t.dataset.paint); VH.M.dash.color.set(t.dataset.paint); $('#vPaintDot').style.background = t.dataset.paint; $$('[data-paint]').forEach(b => b.setAttribute('aria-pressed', b === t)); return; }
  if (t.classList.contains('co')) return selectPart(t.dataset.part);
  if (t.closest('#mPanel')) {
    if (t.dataset.step != null) { e.preventDefault(); setStep(+t.dataset.step); return; }
    if (t.dataset.part) return selectPart(t.dataset.part, true);
    if (t.dataset.act === 'clear') return selectPart(null);
  }
  if (t.classList.contains('mtab')) { PL.tab = t.dataset.tab; renderPlateUI(); return; }
  if (t.id === 'mPrev') return setStep(PL.step - 1);
  if (t.id === 'mNext') return setStep(PL.step + 1);
  if (t.id === 'mAll') return setStep(STEPS.length - 1);
  if (t.id === 'mReset') return resetPlateView();
  if (t.id === 'mLabels') { PL.labels = !PL.labels; renderPlateUI(); return; }
  if (t.dataset.mode) { PL.mode = t.dataset.mode; applyPlateMats(); renderPlateUI(); return; }
});
document.addEventListener('keydown', e => {
  if (e.target.matches('tr[data-part]') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); selectPart(e.target.dataset.part); }
  const typing = e.target.matches('input,select,textarea');
  if (route === 'manual' && !typing) { if (e.key === 'ArrowRight') setStep(PL.step + 1); if (e.key === 'ArrowLeft') setStep(PL.step - 1); }
  // Esc steps back one level: close the paint picker, clear a picked part, then go up to the parent screen
  if (e.key === 'Escape' && !sheet.open && !typing) {
    if (!$('#vPaint').hidden) return setPaintOpen(false);
    if (route === 'manual' && PL.sel) return selectPart(null);
    if (route === 'manual') return nav('manual');
    if (route === 'explore' && R.sys) return nav('explore');
  }
  // tablist arrows (Parts list / Teardown / Specs)
  if (e.target.classList.contains('mtab') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
    e.stopPropagation(); const tabs = $$('.mtab'), i = tabs.indexOf(e.target), n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
    PL.tab = n.dataset.tab; renderPlateUI(); $(`.mtab[data-tab="${n.dataset.tab}"]`).focus();
  }
}, true);
$('#mStep').addEventListener('input', e => setStep(+e.target.value));
function renderVehicleName() { $('#vehName').textContent = VEHICLE.label; $('#vSwitch').setAttribute('aria-label', `Your vehicle: ${VEHICLE.label}. Change vehicle`); }
renderVehicleName();
addEventListener('vehiclechange', () => {
  renderVehicleName(); renderCrumbs();
  if (sheet.open) renderSheet();
  if (VH.r) { loadVehicleModel(); if (!VH.moved && !VH.sel) { VH.home = VH.homeView(); VH.cam.position.copy(VH.home.p); VH.ctl.target.copy(VH.home.t); } renderVehiclePanel(); renderVehicleCallouts(); renderVehiclePhoto(); }
  if (route === 'manual-home') renderManualIndex();
  if (PL.r && PL.id) renderPlateUI();
  const f = $('#planFrame'); if (f.src && f.contentWindow) f.contentWindow.postMessage({ type: 'bm-vehicle', v: vParam() }, location.origin);
});
document.addEventListener('change', e => {
  const t = e.target; if (!t.closest || !t.closest('#vSheetBody')) return;
  if (t.id === 'vpMake') { const g = MODELS[t.value][0]; return setVehicle({ make: t.value, model: g[0], year: yearsFor(g)[0], sub: null, cfg: {} }); }
  if (t.id === 'vpModel') { const g = MODELS[VEHICLE.make][+t.value], ys = yearsFor(g); return setVehicle({ model: g[0], year: ys.includes(VEHICLE.year) ? VEHICLE.year : ys[0], sub: null, cfg: {} }); }
  if (t.id === 'vpYear') return setVehicle({ year: +t.value, cfg: {} });
  if (t.id === 'vpSub') return setVehicle({ sub: t.value || null, cfg: {} });
  if (t.classList.contains('eqpick')) return setVehicle({ cfg: { ...VEHICLE.cfg, [t.dataset.sys]: t.value || null } });
});

go();
let last = performance.now();
function loop(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (route === 'explore' && VH.r) tickVehicle(dt);
  if (route === 'manual' && PL.r && PL.root) tickManual(dt);
  if (++frames === 8) window.done = true;
  requestAnimationFrame(loop);
}
let frames = 0;
requestAnimationFrame(loop);
window.__bm = { VH, PL, setStep, selectPart, selectSystem };
