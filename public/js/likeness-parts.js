/* Bare Metal Manual: parts shared by the likeness bodies (likeness.js, likeness-muscle.js, likeness-trucks.js). */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { V, mesh } from './core.js';
import { line } from './sheetmetal.js';

export const grid = (z0, z1, y0, y1, nz, ny) => { const l = []; for (let i = 0; i <= nz; i++) { const z = z0 + (z1 - z0) * i / nz; l.push([z, y0, z, y1]); } for (let j = 0; j <= ny; j++) { const y = y0 + (y1 - y0) * j / ny; l.push([z0, y, z1, y]); } return l; };
export const both = l => l.concat(l.map(([a, b, c, d]) => [-a, b, -c, d]));
/* dark cabin tub so you don't look through the glass at the road */
export function tub(M, add, xa, xb, w, y0, y1) {
  const L = xa - xb, cx = (xa + xb) / 2, bx = (l, h, d, x, y, z, m = M.paintInner) => add(mesh(new THREE.BoxGeometry(l, h, d), m, x, y, z));
  bx(L, .015, w * 2, cx, y0, 0); for (const s of [1, -1]) bx(L, y1 - y0, .02, cx, (y0 + y1) / 2, s * w);
  bx(.02, y1 - y0, w * 2, xa, (y0 + y1) / 2, 0); bx(.02, y1 - y0, w * 2, xb, (y0 + y1) / 2, 0);
}
export function rearSeat(M, add, x, y, w) { add(mesh(new RoundedBoxGeometry(.42, .13, w * 2, 4, .05), M.vinyl, x, y, 0)); const b = mesh(new RoundedBoxGeometry(.12, .4, w * 2, 4, .05), M.vinyl, x - .24, y + .2, 0); b.rotation.z = -.3; add(b); }
export function handle(sh, x, y, M, add) { for (const s of [1, -1]) add(mesh(new RoundedBoxGeometry(.12, .018, .024, 3, .008), M.chrome, x, y, s * (sh.sideZ(x, y) + .012))); }
export function mirror(sh, x, y, M, add) { const z = -sh.sideZ(x, y - .04); line([V(x, y - .03, z + .02), V(x + .01, y + .03, z - .045)], .008, M.chrome, add); const h = mesh(new THREE.CylinderGeometry(.055, .045, .03, 28), M.chrome, x, y + .06, z - .07); h.rotation.z = Math.PI / 2; add(h); }
/* inside of a slab-side pickup box: floor strips, side walls, wheel tubs, front panel, tailgate skin, cab gap */
export function pickupBox(M, add, { bx0, x1, cr, RX }) {
  const BL = bx0 - x1, cx = (bx0 + x1) / 2, fl = .70, tp = 1.10;
  add(mesh(new THREE.BoxGeometry(BL, .02, 1.78), M.bedFloor, cx, fl, 0));
  for (let i = 0; i < 8; i++) add(mesh(new THREE.BoxGeometry(BL - .04, .008, .012), M.satinChrome, cx, fl + .013, -.77 + i * .22));
  for (const s of [1, -1]) { add(mesh(new THREE.BoxGeometry(BL, tp - fl, .012), M.paint, cx, (tp + fl) / 2, s * .888)); add(mesh(new RoundedBoxGeometry(.98, .15, .24, 5, .05), M.paint, RX, .87, s * .775)); add(mesh(new THREE.BoxGeometry(.96, .12, .01), M.paint, RX, .755, s * .665)); }
  add(mesh(new THREE.BoxGeometry(.025, tp - fl + .02, 1.80), M.paint, bx0 - .012, (tp + fl) / 2, 0)); add(mesh(new THREE.BoxGeometry(.03, tp - fl, 1.77), M.paint, x1 + .018, (tp + fl) / 2, 0));
  add(mesh(new THREE.BoxGeometry(.012, .62, 1.84), M.paint, bx0 - .004, .83, 0)); add(mesh(new THREE.BoxGeometry(.012, .62, 1.84), M.paint, cr + .004, .83, 0));
}
