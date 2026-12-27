/* الغراز والطلعة على أصول البر: الرمل المحفور والصاج والكريك يبقون مكانهم على الأرض، والرجال ينزلون ويحفرون وينسّمون ويركبون.
   كل سيارة لها موقع غراز (site) ورجالين: السواق ورفيقه. المسافات بالمتر: f قدام السيارة، r يمينها */
import * as THREE from 'three';
import { sstep, cnv } from './sand.js';
import { SAND as SANDN } from './cars.js';
import { duneShader, windUV } from './dune.js';
import { STAND, pose, mix, makeMan, menReady } from './men.js';
import { Q } from './quality.js';
const cl = (v, a, b) => Math.min(b, Math.max(a, v)), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), ss = sstep, gs = (a, b) => Math.exp(-a * a - b * b), PI = Math.PI;

/* ===== العدّة ===== */
let _g = {};
function boardGeo() { /* صاج: لوح بلاستيك بحزوز وفتحات وأطراف مرفوعة شوي */
  if (_g.b) return _g.b; const s = new THREE.Shape(), L = .56, W = .165; s.moveTo(-L, -W * .8); s.lineTo(-L * .86, -W); s.lineTo(L * .86, -W); s.lineTo(L, -W * .8); s.lineTo(L, W * .8); s.lineTo(L * .86, W); s.lineTo(-L * .86, W); s.lineTo(-L, W * .8); s.closePath();
  for (const x of [-L * .72, L * .72]) { const h = new THREE.Path(); h.moveTo(x - .045, -.07); h.lineTo(x + .045, -.07); h.lineTo(x + .045, .07); h.lineTo(x - .045, .07); h.closePath(); s.holes.push(h); }
  const g = new THREE.ExtrudeGeometry(s, { depth: .028, bevelEnabled: true, bevelSize: .012, bevelThickness: .01, bevelSegments: 1, steps: 1 }).rotateX(-PI / 2), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), k = Math.max(0, Math.abs(x) - L * .74) / (L * .26); P.setY(i, P.getY(i) + k * k * .035); } g.computeVertexNormals();
  const U = g.attributes.uv; for (let i = 0; i < U.count; i++) U.setXY(i, P.getX(i) / 1.12 + .5, P.getZ(i) / .33 + .5); return _g.b = g;
}
function boardMat() { if (_g.bm) return _g.bm; const c = cnv(256, 80, (g, w, h) => { g.fillStyle = '#e06a1a'; g.fillRect(0, 0, w, h); for (let x = 34; x < w - 30; x += 15) for (let y = 9; y < h; y += 15) { g.fillStyle = '#a6460c'; g.fillRect(x, y, 9, 8); g.fillStyle = '#ff9a4a'; g.fillRect(x, y, 9, 2); } g.fillStyle = 'rgba(214,160,104,.35)'; for (let i = 0; i < 90; i++) g.fillRect(Math.random() * w, Math.random() * h, 14, 2); }), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return _g.bm = new THREE.MeshStandardMaterial({ map: t, roughness: .75, metalness: 0 }); }
const board = () => { const m = new THREE.Mesh(boardGeo(), boardMat()); m.castShadow = m.receiveShadow = true; m.visible = false; return m; };
function shovel() { /* الكريك: أصله عند راس الصفيحة، ويده تمتد فوق (ص) */
  const G = new THREE.Group(), wd = _g.w || (_g.w = new THREE.MeshStandardMaterial({ color: 0x8a6238, roughness: .75 })), st = _g.s || (_g.s = new THREE.MeshStandardMaterial({ color: 0x5b6067, roughness: .45, metalness: .65, side: THREE.DoubleSide }));
  const h = new THREE.Mesh(_g.h || (_g.h = new THREE.CylinderGeometry(.017, .02, 1.12, 8).translate(0, .84, 0)), wd); if (!_g.bl) { const g = new THREE.PlaneGeometry(.23, .30, 8, 8), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i) + .15, w = y < .13 ? Math.sqrt(Math.max(0, 1 - ((.13 - y) / .13) ** 2)) : 1; P.setXYZ(i, x * w, y, -.030 + x * x * w * w * 2.6 - Math.max(0, y - .2) * .1); } g.computeVertexNormals(); _g.bl = g; }
  const b = new THREE.Mesh(_g.bl, st), k = new THREE.Mesh(_g.k || (_g.k = new THREE.CylinderGeometry(.021, .026, .16, 8).translate(0, .34, -.012)), st), sd = new THREE.Mesh(_g.sd || (_g.sd = new THREE.SphereGeometry(.1, 10, 6).scale(.95, 1.15, .42).translate(0, .16, .02)), new THREE.MeshLambertMaterial({ color: 0xd8a068 })); sd.visible = false;
  G.add(h, b, k, sd); G.children.forEach(o => { o.castShadow = true; }); G.userData.sand = sd; G.visible = false; return G;
}

/* ===== رمل الغراز: رقعة على الأرض نفسها، ما تتحرك مع السيارة ===== */
export function makeSite(R, { height, sandCol }) {
  const NX = Q.lv ? 60 : 40, NZ = Q.lv ? 34 : 24, X0 = -5.8, X1 = 6.6, Z1 = 3.8, n = (NX + 1) * (NZ + 1), P = new Float32Array(n * 3), C = new Float32Array(n * 4), UV = new Float32Array(n * 2), H0 = new Float32Array(n), F = new Float32Array(n * 2), ix = [];
  const cx = i => { const u = i / NX; return X0 + (X1 - X0) * u; }, cz = j => { const u = j / NZ * 2 - 1; return Z1 * (u * .62 + u * u * u * .38); };
  for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) { const k = j * (NX + 1) + i; F[k * 2] = cx(i); F[k * 2 + 1] = cz(j); if (i < NX && j < NZ) { const a = k, b = k + 1, c = k + NX + 1, d = c + 1; ix.push(a, c, b, b, c, d); } }
  const g = new THREE.BufferGeometry(), at = (nm, A, s) => { const q = new THREE.BufferAttribute(A, s); q.setUsage(THREE.DynamicDrawUsage); g.setAttribute(nm, q); return q; }, pa = at('position', P, 3); at('color', C, 4); at('uv', UV, 2); const DG = new Float32Array(n), dg = at('dg', DG, 1), CC = new Float32Array(n * 3); g.setIndex(ix); g.computeVertexNormals();
  const m = new THREE.Mesh(g, R.siteM || (R.siteM = new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, normalMap: SANDN(), normalScale: new THREE.Vector2(.85, .85), polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), duneShader(R.siteM, R.world.SU, Q.lv < 1 ? 1 : 0, 1), R.siteM)); m.receiveShadow = true; m.frustumCulled = false; m.visible = false; m.renderOrder = 1;
  const G = new THREE.Group(), bd = [board(), board()], sv = shovel(); G.add(m, ...bd, sv); R.scene.add(G);
  const S = { G, m, bd, sv, on: false, x: 0, z: 0, yaw: 0, fx: 1, fz: 0, fill: 0, dig: [0, 0, 0, 0], W: 1.9, wx: [-1.4, 1.5], r: .4, tw: .8, key: '' };
  /* ارتفاع الرمل فوق الأرض الأصلية عند نقطة حول السيارة */
  const nz = (a, b) => Math.sin(a * 2.3 + b * 1.7) * .5 + Math.sin(a * 5.1 - b * 3.3 + 1.3) * .3 + Math.sin(a * 9.7 + b * 8.1) * .2;
  /* حدود البقعة بيضاوية متعرجة، تذوب في الرمل اللي حولها */
  S.rho = (f, r) => Math.hypot((f - .3) / (f > .3 ? 6.2 : 5.9), r / 3.7) + nz(f * .5 + S.x, r * .5 + S.z) * .07;
  S.dh = (f, r) => {
    const q = S.fill; if (q <= .001) return 0; const rh = S.rho(f, r), e = ss(.97, .36, rh); if (!e) return 0; let h = .15 * q, t = 0;
    for (let k = 0; k < 4; k++) { const wx = S.wx[k >> 1], z = (k & 1 ? 1 : -1) * S.tw, d = S.dig[k], a = f - wx, b = r - z, fr = k > 1;
      h += q * (1 - d) * .13 * gs((a - S.r * 1.15) / .34, b / .30); /* كومة قدام الكفر */ h += q * (fr ? .07 : .20) * gs((a + S.r * 1.75) / .42, b / .34) * (1 - d * .3); /* رمل التفحيط ورا الكفر */ h += q * .045 * (1 - d) * gs(a / .5, (Math.abs(b) - .26) / .12);
      const L = fr ? 1.55 : .95, tr = ss(-.34, -.12, a) * ss(L, L - .75, a) * ss(.36, .20, Math.abs(b)); t = Math.max(t, d * tr); /* الخندق قدام الكفر على مسار مايل */ h += d * .20 * gs((a - .30) / .42, (r - (k & 1 ? 1 : -1) * (S.tw + .98)) / .30); /* الرمل المشال على الجنب */ }
    h = h * (1 - t) - .015 * t + nz(f + S.x, r + S.z) * .016 * q * (1 - t * .7); if (S.rut) { /* أثر الكفرات بعد ما طلعت */ const u = ss(.17, .10, Math.abs(Math.abs(r) - S.tw)) * ss(S.wx[0] - .4, S.wx[0], f); h = h * (1 - u * .85 * S.rut); } return h * e;
  };
  S.w = (f, r) => [S.x + S.fx * f - S.fz * r, S.z + S.fz * f + S.fx * r]; S.l = (x, z) => { const a = x - S.x, b = z - S.z; return [a * S.fx + b * S.fz, -a * S.fz + b * S.fx]; };
  S.h = (x, z) => { if (!S.on) return height(x, z); const q = S.l(x, z); return height(x, z) + (q[0] > X0 && q[0] < X1 && Math.abs(q[1]) < Z1 ? S.dh(q[0], q[1]) : 0); };
  const shape = () => { for (let k = 0; k < n; k++) { const f = F[k * 2], r = F[k * 2 + 1], h = S.dh(f, r); P[k * 3 + 1] = H0[k] + h - S.y; const e = ss(1, .86, S.rho(f, r)); C[k * 4 + 3] = e * ss(0, .05, S.fill); const w = 1 - .20 * ss(-.004, -.03, h - .15 * S.fill * .4) * S.fill; C[k * 4] = CC[k * 3] * w; C[k * 4 + 1] = CC[k * 3 + 1] * w; C[k * 4 + 2] = CC[k * 3 + 2] * w; const bx = Math.max(0, Math.abs(f - .1) - 2.5), bz = Math.max(0, Math.abs(r) - 1.0); DG[k] = Math.max(ss(.008, .05, Math.abs(h)), ss(1.55, .45, Math.hypot(bx, bz) + nz(f * .9, r * .9) * .35)) * ss(0, .3, S.fill) * .92; } dg.needsUpdate = true; pa.needsUpdate = g.attributes.color.needsUpdate = true; g.computeVertexNormals(); };
  S.place = (c) => {
    const M = c.obj.userData.M; S.on = true; S.x = c.x; S.z = c.z; S.yaw = c.yaw; S.fx = Math.cos(c.yaw); S.fz = -Math.sin(c.yaw); S.W = M.W; S.wx = M.wx; S.r = M.r; S.tw = M.whl ? M.W / 2 - .13 : M.W / 2 - .15; S.rut = 0; S.dig = [0, 0, 0, 0]; S.y = height(c.x, c.z); G.position.set(0, 0, 0); m.position.set(S.x, S.y, S.z); const q = sandCol(S.x, S.z); S.c = [q[0], q[1], q[2]];
    for (let k = 0; k < n; k++) { const p = S.w(F[k * 2], F[k * 2 + 1]); P[k * 3] = p[0] - S.x; P[k * 3 + 2] = p[1] - S.z; H0[k] = height(p[0], p[1]); const w9 = windUV(p[0], p[1], 1900); UV[k * 2] = w9[0]; UV[k * 2 + 1] = w9[1]; const q9 = sandCol(p[0], p[1]); CC[k * 3] = q9[0]; CC[k * 3 + 1] = q9[1]; CC[k * 3 + 2] = q9[2]; } g.attributes.uv.needsUpdate = true; m.visible = true; S.key = ''; bd.forEach(b => { b.visible = false; b.userData.st = ''; }); sv.visible = false; sv.userData.st = '';
  };
  S.off = () => { S.on = false; m.visible = false; bd.forEach(b => { b.visible = false; }); sv.visible = false; };
  /* مكان الصاج: طرفه تحت الكفر الأمامي ومايل لقدام */
  S.seatBoard = (i, k, press) => { const b = bd[i], s = i ? 1 : -1, f = S.wx[1] + S.r * .55 + .50 + (1 - k) * .55, f0 = f - .5, f1 = f + .5, p0 = S.w(f0, s * S.tw), p1 = S.w(f1, s * S.tw), y0 = S.h(...p0) + .012, y1 = S.h(...p1) + .022, p = S.w(f, s * S.tw); b.visible = true; b.position.set(p[0], (y0 + y1) / 2 + (press ? -.01 : .012), p[1]); b.rotation.set(0, S.yaw, Math.atan2(y1 - y0, 1), 'YZX'); b.userData.st = 'g'; };
  S.plant = () => { const p = S.w(S.wx[1] - .55, S.tw + 1.25); sv.visible = true; sv.userData.sand.visible = false; sv.position.set(p[0], S.h(...p) - .17, p[1]); sv.rotation.set(.10, S.yaw + .5, -.14); sv.userData.st = 'g'; };
  S.step = () => { if (!S.on) return; const k = (S.fill * 100 | 0) + '|' + S.dig.map(d => d * 40 | 0).join() + '|' + ((S.rut || 0) * 20 | 0); if (k !== S.key) { S.key = k; shape(); return true; } };
  return S;
}

/* ===== وضعيات الشغل ===== */
const mir = P => { const z = a => [a[0], a[1], -a[2]]; return { ...P, pr: [-P.pr[0], P.pr[1], -P.pr[2]], ch: [P.ch[0], -P.ch[1], -P.ch[2]], hd: [-P.hd[0], P.hd[1]], fl: z(P.fr), fr: z(P.fl), ya: [-P.ya[1], -P.ya[0]], ta: [P.ta[1], P.ta[0]], hl: z(P.hr), hr: z(P.hl), el: z(P.er), er: z(P.el), dl: z(P.dr), dr: z(P.dl), nl: z(P.nr), nr: z(P.nl), g: [P.g[1], P.g[0]], hip: [P.hip[0], P.hip[1], -P.hip[2]] }; };
export const SQUAT = pose({ hip: [-.10, .43, 0], pr: [0, .38, 0], ch: [.24, 0, 0], hd: [0, .45], fl: [.04, .125, -.17], fr: [.0, .125, .17], ya: [.25, -.25], ta: [-.35, -.35], hl: [.44, .34, -.05], hr: [.46, .40, .05], el: [-.2, -.6, -1], er: [-.2, -.6, 1], dl: [.85, -.35, .3], dr: [.85, -.35, -.3], nl: [0, -.6, .8], nr: [0, -.6, -.8], g: [.55, .6] });
export const KNEEL = pose({ hip: [-.18, .46, 0], pr: [0, .72, 0], ch: [.22, 0, 0], hd: [0, .75], fl: [.16, .092, -.16], fr: [-.52, .11, .13], ya: [.12, -.05], ta: [0, -1.1], hl: [.62, .20, -.14], hr: [.62, .20, .14], el: [-.3, .1, -1], er: [-.3, .1, 1], dl: [1, -.25, 0], dr: [1, -.25, 0], nl: [0, -1, 0], nr: [0, -1, 0], g: [.25, .25] });
export const SIT = pose({ hip: [0, .60, 0], pr: [0, -.30, 0], ch: [.10, 0, 0], hd: [0, .02], fl: [.66, .24, -.12], fr: [.68, .24, .13], ya: [.05, -.08], ta: [.35, .35], hl: [.36, .62, -.16], hr: [.36, .62, .16], el: [-.4, -.5, -.7], er: [-.4, -.5, .7], dl: [1, -.05, .2], dr: [1, -.05, -.2], nl: [0, -1, 0], nr: [0, -1, 0], g: [.3, .3] });
export const DRIVE = pose({ hl: [.38, .96, -.17], hr: [.38, .96, .17], dl: [.45, .75, .45], dr: [.45, .75, -.45], nl: [.75, -.4, .3], nr: [.75, -.4, -.3], g: [1.15, 1.15] }, SIT);
const WAIST = pose({ hl: [.04, 1.02, -.23], hr: [.04, 1.02, .23], el: [-.5, 0, -1], er: [-.5, 0, 1], dl: [.6, -.5, .6], dr: [.6, -.5, -.6], nl: [0, -.2, 1], nr: [0, -.2, -1], ch: [-.02, 0, 0] });
const SHADE = pose({ hr: [.20, 1.70, .13], er: [.2, -.4, 1], dr: [.35, .2, -.9], nr: [0, -1, -.1], g: [.35, .15], hd: [.2, -.05] });
const CARRY = { hl: [.18, .92, -.26], hr: [.16, .80, .30], dl: [.6, -.8, .1], dr: [.7, -.6, 0], nl: [0, 0, 1], nr: [0, 0, -1], g: [.6, .9] };
const COME = t => { const a = Math.sin(t * 7) * .5 + .5; return pose({ hl: [.42 - a * .16, 1.30 + a * .22, -.24], hr: [.42 - a * .16, 1.30 + a * .22, .24], el: [0, -1, -.5], er: [0, -1, .5], dl: [.35 - a * .5, .95, .1], dr: [.35 - a * .5, .95, -.1], nl: [-1, .2, 0], nr: [-1, .2, 0], g: [.1 + a * .4, .1 + a * .4], hd: [0, .05] }); };
const STOP = pose({ hr: [.30, 1.72, .22], er: [-.2, -.8, .6], dr: [0, 1, 0], nr: [1, 0, 0], g: [.35, 1.3] }), THANKS = pose({ hr: [.17, 1.24, -.02], er: [0, -.6, 1], dr: [0, .35, -1], nr: [-1, 0, 0], ch: [.10, 0, 0], g: [.35, .1], hd: [0, .15] });
const WAVE = t => pose({ hl: [.05, 1.92, -.34 - Math.sin(t * 6) * .16], hr: [.05, 1.92, .34 + Math.sin(t * 6) * .16], el: [0, -.3, -1], er: [0, -.3, 1], dl: [0, 1, 0], dr: [0, 1, 0], nl: [1, 0, 0], nr: [1, 0, 0], g: [.05, .05], hd: [0, -.1] });
const LEAN = pose({ hip: [0, .945, .03], ch: [.14, 0, .04], hd: [.25, .1], hl: [.40, 1.12, .02], hr: [.40, 1.18, .05], dl: [.8, 0, .5], dr: [.8, 0, -.5], nl: [0, -1, 0], nr: [0, -1, 0], g: [.8, .8] });
/* الحفر: طرف الكريك ويده في محاور الرجال، وكل يد على الخشب */
const DK = [[0, [.78, .16, -.04], [-.55, 1, .22], .88, .30], [.32, [.98, -.10, -.02], [-.62, .82, .16], .80, .52], [.62, [.86, .26, -.04], [-.92, .42, .18], .85, .42], [.95, [.30, .62, -.92], [-.32, .25, .95], .90, .20], [1.3, [.50, .45, -.40], [-.5, .8, .4], .90, .24], [1.6, [.78, .16, -.04], [-.55, 1, .22], .88, .30]];
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function digPose(t) {
  t = t % 1.6; let i = 0; while (i < DK.length - 2 && t > DK[i + 1][0]) i++; const a = DK[i], b = DK[i + 1], k = ss(0, 1, (t - a[0]) / (b[0] - a[0])), L = (p, q) => p.map((v, n) => v + (q[n] - v) * k), tip = V(...L(a[1], b[1])), d = V(...L(a[2], b[2])).normalize(), hy = a[3] + (b[3] - a[3]) * k, ln = a[4] + (b[4] - a[4]) * k, lo = tip.clone().addScaledVector(d, .52), up = tip.clone().addScaledVector(d, 1.22), tw = -Math.atan2(tip.z, Math.max(.3, tip.x)) * .55;
  return { P: pose({ hip: [-.02, hy, 0], pr: [tw * .25, ln * .55, 0], ch: [ln * .55, tw * .75, 0], hd: [tw * .3, ln * .9 + .12], fl: [.24, .092, -.17], fr: [-.24, .11, .17], ya: [.15, -.35], ta: [0, -.12], hl: lo.toArray(), hr: up.toArray(), el: [-.3, -.5, -1], er: [-.6, .2, 1], dl: [.2, -.35, 1], dr: [.2, -.35, -1], nl: d.clone().cross(V(0, 0, 1)).toArray(), nr: d.clone().cross(V(0, 0, 1)).toArray(), g: [1.2, 1.2] }), tip, d, sand: t > .42 && t < .97 };
}

/* ===== طاقم السيارة ===== */
export function makeCrew(R, { height, sandCol, sfx }) {
  const D = { list: new Map() }, up = V(0, 1, 0), qx = new THREE.Quaternion(), tv = V(0, 0, 0), tw = V(0, 0, 0); let dt = 0;
  const cab = c => { const M = c.obj.userData.M; return M.cab || { x: .15, y: .92, z: .40 }; };
  D.of = c => { let K = D.list.get(c); if (!K) { K = { c, S: makeSite(R, { height, sandCol }), men: null, st: 'in', on: false, done: true, dr: [0, 0], dt: [0, 0], n: 0 }; D.list.set(c, K); } return K; };
  D.drop = c => { const K = D.list.get(c); if (!K) return; if (K.men) K.men.forEach(m => R.scene.remove(m.M.root)); R.scene.remove(K.S.G); K.S.m.geometry.dispose(); D.list.delete(c); };
  /* ---- أدوات الرجال: كل خطوة مولّد يمشي مع الوقت ---- */
  const mk = (K, i) => { const M = makeMan((K.c.slot * 2 + i) % 8); R.scene.add(M.root); return { K, i, sd: i ? 1 : -1, M, x: 0, z: 0, yaw: 0, y: 0, cur: STAND, inn: true, g: null, ph: Math.random(), has: null, t: 0 }; };
  const see = (m, P, r) => { m.cur = mix(m.cur, P, 1 - Math.exp(-(r || 11) * dt)); };
  function* wait(m, s, P, r) { for (let t = 0; t < s; t += dt) { see(m, typeof P === 'function' ? P(t) : P || STAND, r); yield; } }
  function* turn(m, yaw, P) { for (let t = 0; t < 1.2 && Math.abs(wrap(yaw - m.yaw)) > .06; t += dt) { m.yaw += cl(wrap(yaw - m.yaw), -5 * dt, 5 * dt); see(m, P || STAND); yield; } m.yaw = yaw; }
  function* walk(m, to, sp, hold) { /* المشي في الرمل: خطوة قصيرة وثابتة، والرجل ما تزحلق */
    sp = sp || 1.5; let v = 0; for (let n = 0; n < 900; n++) {
      const p = typeof to === 'function' ? to() : to, dx = p[0] - m.x, dz = p[1] - m.z, L = Math.hypot(dx, dz); if (L < .06) break; const a = Math.atan2(-dz, dx), e = wrap(a - m.yaw); m.yaw += cl(e, -7 * dt, 7 * dt); const vt = Math.min(sp, .35 + L * 2.2) * cl(1.3 - Math.abs(e), .08, 1); v += (vt - v) * Math.min(1, dt * 7); const s = Math.min(L, v * dt); m.x += dx / L * s; m.z += dz / L * s;
      const T = 1.12 - .2 * (v - 1), st = v * T * .6; m.ph = (m.ph + dt / T) % 1; const foot = p => { p = (p + 1) % 1; if (p < .6) return [st * (.5 - p / .6), 0, 0]; const u = (p - .6) / .4; return [st * (-.5 + ss(0, 1, u)), Math.sin(u * PI) * (.09 + v * .02), u < .5 ? -.55 * Math.sin(u * PI) : .22 * Math.sin(u * PI)]; }, l = foot(m.ph), r = foot(m.ph + .5), sw = Math.sin((m.ph + .05) * 2 * PI) * cl(v / 1.6, 0, 1.2);
      const P = pose({ hip: [.02 + v * .02, .925 - Math.abs(Math.sin(m.ph * 2 * PI)) * .02 - v * .008, Math.sin(m.ph * 2 * PI) * -.018], pr: [sw * .08, .03 + v * .03, 0], ch: [.05 + v * .025, -sw * .14, 0], hd: [sw * .1, .08], fl: [l[0], .092 + l[1], -.10], fr: [r[0], .092 + r[1], .10], ya: [.08, -.08], ta: [l[2], r[2]], hl: [.06 - sw * .26, .83 + Math.abs(sw) * .05, -.27], hr: [.06 + sw * .26, .83 + Math.abs(sw) * .05, .27] }); if (hold) Object.assign(P, hold); see(m, P, 26); yield; } m.v = 0; }
  const at = (K, f, r) => () => K.S.on ? K.S.w(f, r) : carW(K.c, f, r), carW = (c, f, r) => { const a = Math.cos(c.yaw), b = -Math.sin(c.yaw); return [c.x + a * f - b * r, c.z + b * f + a * r]; };
  const near = K => K.on && Math.hypot(R.camera.position.x - K.c.x, R.camera.position.z - K.c.z) < 40;
  /* ---- النزول والركوب ---- */
  const seat = m => { const c = m.K.c, b = cab(c); return { f: b.x, y: b.y - .60, r: m.sd * b.z }; };
  function sit(m, k, th) { /* k: ٠ جالس، ١ واقف برا */ const c = m.K.c, s = seat(m), W = c.obj.userData.M.W, o = c.obj, sg = m.sd; m.inn = true;
    if (k <= 0) { tv.set(s.f, s.y, s.r); u9(o); o.localToWorld(tv); m.x = tv.x; m.z = tv.z; m.y = tv.y; m.yaw = c.yaw; o.getWorldQuaternion(m.q = m.q || new THREE.Quaternion()); m.lift = 1; return m.i ? SIT : DRIVE; }
    const k1 = ss(0, .55, k), k2 = ss(.45, 1, k); tv.set(s.f - .02 * k1 - .05 * k2, s.y, s.r + sg * (W / 2 + .12 - Math.abs(s.r)) * k1 * .55); u9(o); o.localToWorld(tv); const g = carW(c, s.f - .07, sg * (W / 2 + .52)), gy = gY(m, g[0], g[1]); m.x = tv.x + (g[0] - tv.x) * k2; m.z = tv.z + (g[1] - tv.z) * k2; m.y = tv.y + (gy - tv.y) * k2; m.yaw = c.yaw - sg * PI / 2 * k1; m.lift = 1 - k2; m.q = null;
    const S1 = pose({ hip: [-.02, .62, 0], pr: [0, .12, 0], ch: [.16, 0, 0], hd: [0, .35], fl: [.34, .10, -.13], fr: [.34, .10, .13], hl: [.10, .66, -.30], hr: [.12, .74, .32], dl: [.4, -.9, 0], dr: [.4, -.9, 0] }, SIT); return mix(mix(m.i ? SIT : DRIVE, S1, k1), STAND, k2); }
  const u9 = o => o.updateWorldMatrix(true, false), gY = (m, x, z) => m.K.S.h(x, z);
  function* out(m) { const K = m.K, d = m.i; if (!m.inn) return; K.dt[d] = 1; if (near(K)) sfx('door'); for (let t = 0; t < .45; t += dt) { see(m, sit(m, 0)); yield; } for (let t = 0; t < 1.25; t += dt) { m.cur = mix(m.cur, sit(m, t / 1.25), 1 - Math.exp(-18 * dt)); yield; } sit(m, 1); m.inn = false; m.lift = 0; m.q = null; const g = carW(K.c, seat(m).f + .55, m.sd * (K.c.obj.userData.M.W / 2 + .85)); yield* walk(m, g, 1.4); K.dt[d] = 0; if (near(K)) sfx('door2'); }
  function* inn(m, sp) { const K = m.K, d = m.i, M = K.c.obj.userData.M; if (m.inn) return; const s = seat(m); yield* walk(m, () => carW(K.c, s.f + .30, m.sd * (M.W / 2 + .95)), sp || 1.8, m.hold); K.dt[d] = 1; if (near(K)) sfx('door'); yield* walk(m, () => carW(K.c, s.f - .07, m.sd * (M.W / 2 + .52)), 1.2, m.hold); drop(m); yield* turn(m, K.c.yaw - m.sd * PI / 2); for (let t = 0; t < 1.15; t += dt) { m.cur = mix(m.cur, sit(m, 1 - t / 1.15), 1 - Math.exp(-18 * dt)); yield; } sit(m, 0); K.dt[d] = 0; for (let t = 0; t < .35; t += dt) { see(m, sit(m, 0)); yield; } if (near(K)) sfx('door2'); }
  function drop(m) { if (m.has) { m.has.forEach(o => { o.visible = false; o.userData.st = ''; }); m.has = null; } m.hold = null; }
  /* ---- الشغل ---- */
  const face = (K, a) => K.S.yaw + a;
  function* dig(m, w, n, to) { /* w: رقم الكفر ٠ ورا يسار، ١ ورا يمين، ٢ قدام يسار، ٣ قدام يمين */ const K = m.K, S = K.S, s = w & 1 ? 1 : -1, f = S.wx[w >> 1] + (w > 1 ? .62 : .5), sv = S.sv, mr = s < 0; if (sv.userData.st !== 'h' + m.i) { if (sv.userData.st === 'g') { yield* walk(m, at(K, S.wx[1] - .55, S.tw + 1.6), 1.7); yield* wait(m, .35, LEAN); } sv.visible = true; sv.userData.st = 'h' + m.i; }
    m.tool = sv; m.toolP = V(.22, .06, .30); m.toolD = V(.1, 1, .05); m.hold = { hr: [.20, .95, .30], dr: [.9, -.2, -.3], nr: [0, 0, -1], g: [.35, 1.2] }; yield* walk(m, at(K, f, s * (S.tw + 1.12)), 1.6, m.hold); yield* turn(m, face(K, s * PI / 2), Object.assign({}, STAND, m.hold)); m.hold = null;
    for (let k = 0; k < n; k++) for (let t = 0, th = 0; t < 1.6; t += dt) { const q = digPose(t); m.dig = q; see(m, mr ? mir(q.P) : q.P, 16); const e = V(q.tip.x, q.tip.y, mr ? -q.tip.z : q.tip.z), dd = V(q.d.x, q.d.y, mr ? -q.d.z : q.d.z); m.toolP.lerp(e, 1 - Math.exp(-16 * dt)); m.toolD.lerp(dd, 1 - Math.exp(-16 * dt)); sv.userData.sand.visible = q.sand; if (t > .32) S.dig[w] = Math.min(to, S.dig[w] + dt * .42); if (t > .95 && !th) { th = 1; const p = toW(m, V(.35, .7, mr ? .9 : -.9)), a = toW(m, V(.1, .75, mr ? 2.2 : -2.2)); R.parts.emit(p.x, p.y, p.z, (a.x - p.x) * 1.6, 1.5, (a.z - p.z) * 1.6, 1.1, 9, .8); if (near(K)) sfx('scoop'); } yield; }
    sv.userData.sand.visible = false; }
  const toW = (m, p) => { const c = Math.cos(m.yaw), s = Math.sin(m.yaw); return V(m.x + p.x * c + p.z * s, m.y + p.y, m.z - p.x * s + p.z * c); };
  function* plant(m) { const K = m.K, S = K.S; if (S.sv.userData.st !== 'h' + m.i) return; yield* walk(m, at(K, S.wx[1] - .55, S.tw + 1.62), 1.7, { hr: [.20, .95, .30], dr: [.9, -.2, -.3], nr: [0, 0, -1], g: [.35, 1.2] }); m.tool = null; S.plant(); yield* wait(m, .3, LEAN); }
  function* deflate(m, w, s) { const K = m.K, S = K.S, sd = w & 1 ? 1 : -1; yield* walk(m, at(K, S.wx[w >> 1] - .02, sd * (S.W / 2 + .62)), 1.7); yield* turn(m, face(K, sd * PI / 2)); for (let t = 0; t < s; t += dt) { see(m, SQUAT, 7); if (t > .5) { const p = toW(m, V(.55, .38, 0)), q = toW(m, V(-.3, .6, .4)); if (Math.random() < dt * 30) R.parts.emit(p.x, p.y, p.z, (q.x - p.x) * 1.5, .7, (q.z - p.z) * 1.5, .5, 1, .45); } yield; } }
  function* lay(m, i) { /* صاج: ياخذه من جنب السيارة ويدخله تحت الكفر من قدام */ const K = m.K, S = K.S, s = i ? 1 : -1, b = S.bd[i]; if (b.userData.st === 'g') return; b.visible = true; b.userData.st = 'h'; m.has = [b]; m.hold = CARRY; m.side = s; yield* walk(m, at(K, S.wx[1] + S.r * .55 + 1.62, s * (S.tw + .06)), 1.6, CARRY); yield* turn(m, face(K, PI), Object.assign({}, STAND, CARRY)); m.has = null; m.hold = null;
    for (let t = 0; t < 1.35; t += dt) { see(m, KNEEL, 9); S.seatBoard(i, ss(.45, 1.15, t)); yield; } S.seatBoard(i, 1); if (near(K)) sfx('scoop'); }
  function* take(m, i) { const K = m.K, S = K.S, b = S.bd[i], s = i ? 1 : -1; if (b.userData.st !== 'g') return; const f = S.wx[1] + S.r * .55 + .5; yield* walk(m, at(K, f + .75, s * (S.tw + .12)), 2.4, m.has ? CARRY : null); yield* turn(m, face(K, PI), m.has ? Object.assign({}, STAND, CARRY) : null); for (let t = 0; t < .6; t += dt) { see(m, KNEEL, 9); yield; } b.userData.st = 'h'; (m.has = m.has || []).push(b); m.hold = CARRY; m.side = 1; yield* wait(m, .2, Object.assign({}, STAND, CARRY)); }
  function* takeSv(m) { const K = m.K, S = K.S; if (S.sv.userData.st !== 'g') return; yield* walk(m, at(K, S.wx[1] - .5, S.tw + 1.6), 2.4, m.hold); S.sv.userData.st = 'h'; (m.has = m.has || []).push(S.sv); m.hold = CARRY; yield* wait(m, .25, Object.assign({}, STAND, CARRY)); }
  function* stow(m) { /* العدّة تنحط ورا في الشنطة */ const K = m.K, M = K.c.obj.userData.M; if (!m.has) return; yield* walk(m, () => carW(K.c, M.rear - .1, m.sd * (M.W / 2 + .75)), 2.6, m.hold); yield* walk(m, () => carW(K.c, M.rear - .75, m.sd * .25), 2.2, m.hold); yield* turn(m, K.c.yaw, Object.assign({}, STAND, CARRY)); yield* wait(m, .35, pose({ hl: [.55, 1.05, -.2], hr: [.55, 1.05, .2], ch: [.25, 0, 0], dl: [1, 0, 0], dr: [1, 0, 0], nl: [0, 1, 0], nr: [0, 1, 0] })); drop(m); if (near(K)) sfx('door2'); }
  function* bend(m, f, r, yaw, s, P) { const K = m.K; yield* walk(m, typeof f === 'function' ? f : at(K, f, r), 1.9); yield* turn(m, yaw()); yield* wait(m, s, P || SQUAT, 8); }
  /* ---- وهم ينتظرون ---- */
  function* idleOut(m) { const K = m.K, S = K.S; if (m.i === 0) { yield* walk(m, at(K, S.wx[1] + .2, -(S.W / 2 + 1.35)), 1.4); for (;;) { yield* turn(m, face(K, .5)); yield* wait(m, 2.6, WAIST); yield* wait(m, 2.6, SHADE); yield* turn(m, face(K, PI / 2 + .4)); yield* wait(m, 3.2, WAVE, 8); yield* wait(m, 1.6, STAND); } }
    for (;;) { if (S.dig[3] < .4) yield* dig(m, 3, 2, .42); else { yield* dig(m, 1, 1, .3); } m.tool = S.sv; m.toolP = V(.42, .02, .05); m.toolD = V(-.06, 1, 0); yield* wait(m, 5 + Math.random() * 4, LEAN, 6); if (S.dig[3] >= .4 && S.dig[1] >= .3) yield* wait(m, 9, LEAN); } }
  function* idleSide(m) { /* بعيد عن الواير وعلى الجنب */ const K = m.K, S = K.S; yield* walk(m, at(K, S.wx[1] + 2.6, S.tw + 3.6), 1.6); for (;;) { yield* turn(m, face(K, PI + .75)); yield* wait(m, 4 + Math.random() * 3, STAND, 5); yield* wait(m, 3, WAIST, 5); } }
  const loops = m => { const K = m.K; if (m.inn) return null; if (K.st === 'rope' && m.i === 1) return idleSide(m); return idleOut(m); };
  /* ---- المشاهد ---- */
  const SC = {
    out: [function* (m) { yield* out(m); yield* walk(m, at(m.K, m.K.S.wx[1] + .1, -(m.K.S.W / 2 + .7)), 1.5); yield* turn(m, face(m.K, -PI / 2)); yield* wait(m, 1.1, SQUAT, 7); }, function* (m) { yield* wait(m, .5, () => sit(m, 0)); yield* out(m); const M = m.K.c.obj.userData.M; yield* walk(m, () => carW(m.K.c, M.rear - .5, M.W / 2 + .3), 1.7); yield* wait(m, .4, STAND); m.K.S.sv.visible = true; m.K.S.sv.userData.st = 'h1'; }],
    back: [function* (m) { yield* inn(m, 2.2); }, function* (m) { const S = m.K.S; if (S.sv.userData.st === 'h1') yield* plant(m); yield* walk(m, at(m.K, S.wx[1] + .6, S.tw + 2.6), 2); yield* turn(m, face(m.K, PI / 2 + .5)); yield* wait(m, .2, STAND); }],
    air: [function* (m) { yield* out(m); yield* deflate(m, 2, 2.1); yield* deflate(m, 0, 1.6); yield* lay(m, 0); yield* inn(m, 2.2); }, function* (m) { const S = m.K.S; yield* dig(m, 3, 2, 1); m.K.auto = 1; yield* dig(m, 1, 1, .8); yield* plant(m); yield* deflate(m, 1, .9); yield* lay(m, 1); }],
    sig: [function* (m) { yield* inn(m, 2.2); }, function* (m) { yield* idleGo(m); for (; m.K.sig;) { see(m, COME(m.t), 9); yield; } yield* wait(m, .8, STOP); }],
    done: [function* (m) { yield* wait(m, .3, () => sit(m, 0)); }, function* (m) { const S = m.K.S; yield* take(m, 1); yield* take(m, 0); yield* takeSv(m); yield* stow(m); yield* inn(m, 2.4); }]
  };
  function* idleGo(m) { const K = m.K, S = K.S; if (S.sv.userData.st === 'h1') yield* plant(m); yield* walk(m, at(K, S.wx[1] + 2.6, S.tw + 3.4), 2.2); yield* turn(m, face(K, PI + .75)); }
  D.SC = SC; D.K = { walk, turn, wait, at, face, out, inn, bend, dig, plant, SQUAT, KNEEL, STAND, STOP, THANKS, CARRY, COME, carW, drop, take, takeSv, stow };
  D.play = (c, k, g) => { const K = D.of(c); K.run = k; K.auto = 0; if (!K.on || !K.men) { K.done = true; return K; } K.done = false; const q = g || SC[k]; K.men.forEach((m, i) => { m.g = q[i] ? q[i](m) : null; m.bz = !!m.g; m.t = 0; }); return K; };
  /* وضع ثابت بدون حركة: أول ما نشوف السيارة أو بعد قفزة */
  D.settle = (c, st) => { const K = D.of(c); K.st = st; K.done = true; K.sig = 0; K.run = ''; if (!K.men) return; K.men.forEach(m => { m.g = null; m.bz = false; drop(m); m.tool = null; const S = K.S; if (!st || st === 'in' || (m.i === 0 && (st === 'rope' || K.aIn))) { m.cur = sit(m, 0); m.inn = true; } else { m.inn = false; m.lift = 0; m.q = null; const p = st === 'rope' ? S.w(S.wx[1] + 2.6, S.tw + 3.6) : m.i ? S.w(S.wx[1] + .62, S.tw + 1.12) : S.w(S.wx[1] + .2, -(S.W / 2 + 1.35)); m.x = p[0]; m.z = p[1]; m.yaw = S.yaw + (st === 'rope' ? PI + .75 : m.i ? PI / 2 : .5); m.y = S.h(m.x, m.z); m.cur = STAND; if (st === 'sand' && m.i) { S.sv.visible = true; S.sv.userData.st = 'h1'; m.tool = S.sv; m.toolP = V(.42, .02, .05); m.toolD = V(-.06, 1, 0); m.cur = LEAN; } } }); K.dr = [0, 0]; K.dt = [0, 0]; };
  /* الموقع يطابق حال السيارة: مغرّزة بدون واير، أو معها واير والصاج محطوط */
  D.site = (c, st) => { const S = D.of(c).S; if (!st) { S.off(); return; } S.place(c); S.fill = 1; if (st === 'rope') { S.dig = [.8, .8, 1, 1]; S.seatBoard(0, 1); S.seatBoard(1, 1); S.plant(); } };
  const kq = new THREE.Quaternion(), mm = new THREE.Matrix4();
  D.step = d => {
    dt = d; D.list.forEach(K => { const c = K.c, S = K.S, cam = R.camera.position, dc = Math.hypot(cam.x - c.x, cam.z - c.z);
      S.G.visible = Math.hypot(cam.x - S.x, cam.z - S.z) < 120; S.step(); if (S.bd[0].userData.st === 'g') S.seatBoard(0, S.k0 == null ? 1 : S.k0, S.rut > .3); if (S.bd[1].userData.st === 'g') S.seatBoard(1, 1, S.rut > .3);
      const lim = [30, 42, 60][Q.lv], want = menReady() && (K.pin || dc < lim || (K.on && dc < lim + 8)) && K.rank < [1, 2, 4][Q.lv];
      if (want !== K.on) { K.on = want; if (want && !K.men) { K.men = [mk(K, 0), mk(K, 1)]; } if (K.men) { K.men.forEach(m => { m.M.root.visible = want; }); if (want) D.settle(c, K.st); else { K.done = true; K.men.forEach(m => { m.g = null; m.bz = false; }); } } }
      for (let i = 0; i < 2; i++) { K.dr[i] += cl(K.dt[i] - K.dr[i], -d * 2.4, d * 2.6); const h = c.obj.userData.doors; if (h && h[i]) h[i].rotation.y = (i ? 1 : -1) * K.dr[i] * 1.05; }
      if (!K.on) return; let bz = false;
      K.men.forEach(m => { m.t += d; if (m.g) { const r = m.g.next(); if (r.done) { m.g = null; m.bz = false; } } if (!m.g && !m.inn) m.g = loops(m); if (m.bz) bz = true; if (m.inn && !m.g) { m.cur = mix(m.cur, sit(m, 0), 1 - Math.exp(-12 * d)); if (m.i === 0) steer(m); } apply(m, d); }); if (!bz) K.done = true; });
  };
  const steer = m => { const a = cl(m.K.c.st * 1.6, -.9, .9), P = m.cur = Object.assign({}, m.cur), r = .19, R9 = b => [.38 + Math.sin(b) * r * .44, .945 + Math.sin(b) * r * .9, Math.cos(b) * r]; P.hr = R9(-a + .1); P.hl = R9(PI - a - .1); };
  function apply(m, d) { const M = m.M, r = M.root, P = Object.assign({}, m.cur); if (m.q) { r.position.set(m.x, m.y, m.z); r.quaternion.copy(m.q); } else { if (!m.lift) { const g = gY(m, m.x, m.z); m.y = Math.abs(g - m.y) > .8 ? g : m.y + (g - m.y) * Math.min(1, d * 12); const c = Math.cos(m.yaw), s = Math.sin(m.yaw), ft = a => { const x = m.x + a[0] * c + a[2] * s, z = m.z - a[0] * s + a[2] * c; return [a[0], a[1] + cl(gY(m, x, z) - m.y, -.3, .3), a[2]]; }; P.fl = ft(P.fl); P.fr = ft(P.fr); } r.position.set(m.x, m.y, m.z); r.quaternion.setFromAxisAngle(up, m.yaw); }
    /* العدّة في يده */
    if (m.tool) { const p = toW(m, m.toolP); m.tool.position.copy(p); const c = Math.cos(m.yaw), s = Math.sin(m.yaw), q = m.toolD; tw.set(q.x * c + q.z * s, q.y, -q.x * s + q.z * c).normalize(); const f = tv.set(c, 0, -s); f.addScaledVector(tw, -f.dot(tw)).normalize(); mm.makeBasis(kx.crossVectors(tw, f), tw, f); m.tool.quaternion.setFromRotationMatrix(mm); }
    if (m.has) m.has.forEach((o, i) => { const p = toW(m, V(.08, .86 + i * .02, .36 + i * .075)); o.position.copy(p); if (o === m.K.S.sv) { o.rotation.set(0, m.yaw, -PI / 2 + .2, 'YZX'); o.position.copy(toW(m, V(-.45, .75, -.30))); } else o.rotation.set(PI / 2, m.yaw, .12, 'YZX'); });
    M.set(P); }
  const kx = V(0, 0, 0); return D;
}
