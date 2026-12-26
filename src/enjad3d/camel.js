/* مطية السباق: جسم واحد ناعم يتشكّل بالكود وقت التشغيل (بدون ملفات)، وله عظام تتحرك،
   وفوقه الراكب الآلي. كل المطايا تشترك في نفس المجسم عشان تبقى اللعبة خفيفة. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { cnv, saduBand, dotTex } from './sand.js';

const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
/* ========== العظام ==========  [الأب، موضع المفصل] */
const FZ = .185, HZ = .175;
const B = [
  ['body', -1, 0, 1.5, 0], ['n1', 0, .7, 1.52, 0], ['n2', 1, 1.22, 1.36, 0], ['n3', 2, 1.62, 1.72, 0], ['tail', 0, -.98, 1.62, 0],
  ['fl0', 0, .5, 1.52, FZ], ['fl1', 5, .5, .7, FZ], ['fl2', 6, .5, .17, FZ],
  ['fr0', 0, .5, 1.52, -FZ], ['fr1', 8, .5, .7, -FZ], ['fr2', 9, .5, .17, -FZ],
  ['hl0', 0, -.6, 1.5, HZ], ['hl1', 11, -.82, .78, HZ], ['hl2', 12, -.77, .17, HZ],
  ['hr0', 0, -.6, 1.5, -HZ], ['hr1', 14, -.82, .78, -HZ], ['hr2', 15, -.77, .17, -HZ]
];
/* ========== الشكل ==========  كبسولات مدبّبة تندمج بنعومة: [مجموعة، من، إلى، نصف قطر، نصف قطر، عظمة البداية، عظمة النهاية، تفليطح z، نعومة] */
const P = [];
const cap = (g, a, b, ra, rb, ba, bb, fz, k) => P.push({ g, a, b, ra, rb, ba, bb: bb == null ? ba : bb, fz: fz || 1, k: k || .08 });
/* الجذع: صدر عميق وبطن مشدود وسنام صغير */
cap(0, [.46, 1.5, 0], [.28, 1.48, 0], .31, .35, 0, 0, .7, .12); cap(0, [.28, 1.49, 0], [-.3, 1.61, 0], .35, .27, 0, 0, .74, .14);
cap(0, [-.3, 1.6, 0], [-.7, 1.6, 0], .29, .28, 0, 0, .74, .14); cap(0, [-.7, 1.6, 0], [-.9, 1.55, 0], .24, .14, 0, 0, .8, .1);
cap(0, [.2, 1.78, 0], [-.12, 1.8, 0], .19, .17, 0, 0, .66, .16); cap(0, [.07, 2.0, 0], [0, 2.03, 0], .125, .1, 0, 0, .72, .16);
cap(0, [.42, 1.17, 0], [.3, 1.14, 0], .08, .07, 0, 0, .8, .1);
/* الرقبة: تنزل من الصدر وتمتد قدام */
cap(0, [.66, 1.52, 0], [.98, 1.37, 0], .205, .15, 0, 1, .74, .16); cap(1, [.96, 1.37, 0], [1.26, 1.38, 0], .165, .13, 1, 2, .8, .06); cap(1, [1.26, 1.38, 0], [1.52, 1.58, 0], .128, .108, 2, 2, .82, .06); cap(1, [1.52, 1.58, 0], [1.68, 1.86, 0], .106, .09, 2, 3, .85, .05);
/* الراس */
cap(1, [1.68, 1.9, 0], [1.84, 1.93, 0], .108, .1, 3, 3, .86, .05); cap(1, [1.84, 1.92, 0], [2.08, 1.85, 0], .088, .068, 3, 3, .82, .05); cap(1, [2.08, 1.85, 0], [2.17, 1.81, 0], .07, .058, 3, 3, .95, .03);
cap(1, [1.8, 1.83, 0], [2.11, 1.76, 0], .062, .04, 3, 3, .8, .025);
[1, -1].forEach(s => { cap(1, [1.8, 1.985, .06 * s], [1.87, 1.98, .062 * s], .034, .03, 3, 3, 1, .03); cap(1, [1.66, 1.98, .065 * s], [1.6, 2.07, .095 * s], .03, .012, 3, 3, 1, .02); });
/* الرجلين الأمامية */
[[2, FZ, 5], [3, -FZ, 8]].forEach(([g, z, b]) => {
  cap(g, [.54, 1.56, z * .82], [.42, 1.2, z * .95], .16, .115, 0, b, .62, .1); cap(g, [.42, 1.2, z * .95], [.5, .76, z], .1, .062, b, b, .9, .05); cap(g, [.5, .73, z], [.505, .67, z], .068, .064, b, b + 1, 1, .035);
  cap(g, [.5, .66, z], [.49, .24, z], .05, .04, b + 1, b + 1, 1, .03); cap(g, [.49, .2, z], [.5, .16, z], .05, .048, b + 1, b + 2, 1, .03); cap(g, [.51, .12, z], [.55, .055, z], .045, .055, b + 2, b + 2, 1.15, .03); cap(g, [.47, .045, z], [.6, .042, z], .05, .046, b + 2, b + 2, 1.6, .03);
});
/* الرجلين الخلفية */
[[4, HZ, 11], [5, -HZ, 14]].forEach(([g, z, b]) => {
  cap(g, [-.62, 1.6, z * .7], [-.54, 1.24, z * .95], .22, .15, 0, b, .56, .1); cap(g, [-.54, 1.22, z], [-.76, .86, z], .125, .062, b, b, .8, .07); cap(g, [-.8, .83, z], [-.82, .75, z], .056, .056, b, b + 1, 1, .03);
  cap(g, [-.82, .75, z], [-.78, .26, z], .05, .038, b + 1, b + 1, 1, .03); cap(g, [-.775, .2, z], [-.77, .16, z], .047, .045, b + 1, b + 2, 1, .03); cap(g, [-.76, .12, z], [-.72, .055, z], .042, .052, b + 2, b + 2, 1.15, .03); cap(g, [-.8, .045, z], [-.67, .042, z], .047, .044, b + 2, b + 2, 1.6, .03);
});
/* الذيل */
cap(6, [-.97, 1.62, 0], [-1.08, 1.4, 0], .04, .028, 0, 4, 1, .05); cap(6, [-1.08, 1.4, 0], [-1.1, 1.12, 0], .026, .022, 4, 4, 1, .02); cap(6, [-1.1, 1.12, 0], [-1.09, .98, 0], .045, .02, 4, 4, 1, .03);
P.forEach(p => { p.d = [p.b[0] - p.a[0], p.b[1] - p.a[1], p.b[2] - p.a[2]]; p.l2 = p.d[0] ** 2 + p.d[1] ** 2 + p.d[2] ** 2 || 1e-9; p.R = Math.max(p.ra, p.rb); });
const NG = 7;
function dPrim(p, x, y, z) {
  const f = p.fz, dx = x - p.a[0], dy = y - p.a[1], dz = z - p.a[2], t = Math.min(1, Math.max(0, (dx * p.d[0] + dy * p.d[1] + dz * p.d[2]) / p.l2));
  const ex = dx - p.d[0] * t, ey = dy - p.d[1] * t, ez = (dz - p.d[2] * t) / f; p.t = t;
  const l = Math.sqrt(ex * ex + ey * ey + ez * ez), r = p.ra + (p.rb - p.ra) * t; if (f === 1) return l - r;
  /* تقريب المسافة للشكل المفلطح */ const g = Math.sqrt(ex * ex + ey * ey + ez * ez / (f * f)) || 1e-6; return (l - r) * l / g;
}
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
const GD = new Float64Array(NG);
function sdf(x, y, z) {
  GD.fill(9); for (const p of P) { const d = dPrim(p, x, y, z); GD[p.g] = GD[p.g] > 8 ? d : smin(GD[p.g], d, p.k); }
  let d = GD[0]; for (let g = 1; g < NG; g++) d = smin(d, GD[g], g === 1 ? .1 : g === 6 ? .04 : .07); return d;
}
/* وزن كل عظمة عند نقطة: أقرب الكبسولات */
const WB = new Float64Array(B.length);
function weights(x, y, z) {
  const D = P.map(p => { const d = dPrim(p, x, y, z); return [d, p.t]; }); let m = 9; D.forEach(q => { if (q[0] < m) m = q[0]; }); WB.fill(0);
  D.forEach((q, i) => { const w = Math.exp(-(q[0] - m) / .028); if (w < .004) return; const p = P[i], t = q[1] * q[1] * (3 - 2 * q[1]); WB[p.ba] += w * (1 - t); WB[p.bb] += w * t; });
  const o = [...WB].map((w, i) => [w, i]).sort((a, b) => b[0] - a[0]).slice(0, 4), s = o.reduce((a, q) => a + q[0], 0); return o.map(q => [q[0] / s, q[1]]);
}
/* شبكة السطح */
function surface(h) {
  const x0 = -1.24, y0 = -.03, z0 = -.36, nx = Math.ceil(3.52 / h), ny = Math.ceil(2.24 / h), nz = Math.ceil(.72 / h), sx = nx + 1, sxy = sx * (ny + 1), F = new Float32Array(sxy * (nz + 1)).fill(1);
  /* نحسب خشن أول ونتخطى الفراغ البعيد */
  const C = 4;
  for (let k = 0; k <= nz; k += C) for (let j = 0; j <= ny; j += C) for (let i = 0; i <= nx; i += C) {
    const c = C * h / 2, d = sdf(x0 + i * h + c, y0 + j * h + c, z0 + k * h + c); if (Math.abs(d) > C * h * 1.35) { const v = d > 0 ? 1 : -1; for (let c1 = k; c1 < Math.min(nz + 1, k + C); c1++) for (let b1 = j; b1 < Math.min(ny + 1, j + C); b1++) for (let a1 = i; a1 < Math.min(nx + 1, i + C); a1++) F[a1 + b1 * sx + c1 * sxy] = v; continue; }
    for (let c1 = k; c1 < Math.min(nz + 1, k + C); c1++) for (let b1 = j; b1 < Math.min(ny + 1, j + C); b1++) for (let a1 = i; a1 < Math.min(nx + 1, i + C); a1++) F[a1 + b1 * sx + c1 * sxy] = sdf(x0 + a1 * h, y0 + b1 * h, z0 + c1 * h);
  }
  const V = [], I = [], id = new Int32Array(F.length).fill(-1), cs = [0, 1, sx, sx + 1, sxy, sxy + 1, sxy + sx, sxy + sx + 1], ed = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const o = i + j * sx + k * sxy; let n = 0; for (let c = 0; c < 8; c++) if (F[o + cs[c]] < 0) n++; if (!n || n === 8) continue;
    let X = 0, Y = 0, Z = 0, q = 0; for (const [a, b] of ed) { const fa = F[o + cs[a]], fb = F[o + cs[b]]; if (fa < 0 === fb < 0) continue; const t = fa / (fa - fb); X += (a & 1) + ((b & 1) - (a & 1)) * t; Y += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; Z += (a >> 2) + ((b >> 2) - (a >> 2)) * t; q++; }
    id[o] = V.length / 3; V.push(x0 + (i + X / q) * h, y0 + (j + Y / q) * h, z0 + (k + Z / q) * h);
  }
  for (let k = 1; k < nz; k++) for (let j = 1; j < ny; j++) for (let i = 1; i < nx; i++) { const o = i + j * sx + k * sxy, s = F[o] < 0;
    [[1, sx, sxy], [sx, sxy, 1], [sxy, 1, sx]].forEach(([e, u, v]) => { if (s === F[o + e] < 0) return; const a = id[o], b = id[o - u], c = id[o - u - v], d = id[o - v]; if (a < 0 || b < 0 || c < 0 || d < 0) return; if (s) I.push(a, b, c, a, c, d); else I.push(a, c, b, a, d, c); }); }
  return { V: new Float32Array(V), I };
}
const nAt = (x, y, z) => { const e = .006, a = sdf(x + e, y, z) - sdf(x - e, y, z), b = sdf(x, y + e, z) - sdf(x, y - e, z), c = sdf(x, y, z + e) - sdf(x, y, z - e), l = Math.hypot(a, b, c) || 1; return [a / l, b / l, c / l]; };
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function skinAttrs(g, wfn) { const p = g.attributes.position, n = p.count, si = new Uint8Array(n * 4), sw = new Float32Array(n * 4); for (let i = 0; i < n; i++) wfn(p.getX(i), p.getY(i), p.getZ(i)).forEach((q, k) => { sw[i * 4 + k] = q[0]; si[i * 4 + k] = q[1]; }); g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4)); return g; }
const BODY = {};
function bodyGeo(h) {
  if (BODY[h]) return BODY[h]; const { V, I } = surface(h), n = V.length / 3, N = new Float32Array(n * 3), C = new Float32Array(n * 3), U = new Float32Array(n * 2);
  const base = new THREE.Color(0xd2aa74), lite = new THREE.Color(0xead0a4), dark = new THREE.Color(0x8a5c33), blk = new THREE.Color(0x3a2618), c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    let x = V[i * 3], y = V[i * 3 + 1], z = V[i * 3 + 2]; for (let q = 0; q < 2; q++) { const d = sdf(x, y, z), m = nAt(x, y, z); x -= m[0] * d; y -= m[1] * d; z -= m[2] * d; } V.set([x, y, z], i * 3); const m = nAt(x, y, z); N.set(m, i * 3);
    c.copy(base).lerp(lite, ss(1.35, 1.12, y) * ss(.6, .9, y) * .7).lerp(dark, ss(1.92, 2.14, y) * ss(.5, .2, x) * .32).lerp(dark, ss(.24, .06, y) * .45);
    /* ركب داكنة، وخشم وعيون وذيل */ [[.5, .7], [-.82, .79]].forEach(k => c.lerp(dark, ss(.1, .03, Math.hypot(x - k[0], y - k[1])) * .35)); c.lerp(dark, ss(2.0, 2.16, x) * .5); if (x < -1.02) c.lerp(blk, ss(1.2, 1.06, y) * .85); if (y > 1.98 && x > 1.55 && x < 1.72) c.lerp(dark, .4); c.lerp(blk, ss(.045, .02, y) * .6);
    c.lerp(dark, ss(1.5, .9, x) * ss(.7, .95, x) * ss(-.2, -.9, m[1]) * .35); c.multiplyScalar(.95 + .1 * Math.abs(Math.sin(x * 37.1 + y * 53.7 + z * 91.3))); C.set([c.r, c.g, c.b], i * 3); U.set([x * 1.7 + z * .6, y * 1.7 + z * .6], i * 2);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(V, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setIndex(I);
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(.5, 1.1, 0), 3); return BODY[h] = skinAttrs(g, weights);
}
/* قماش وسيور ملصوقة على الجسم: ندخل من برا لين نلقى السطح */
function hit(cx, cy, cz, dx, dy, dz, r0) { let r = r0; for (let k = 0; k < 40; k++) { const d = sdf(cx + dx * r, cy + dy * r, cz + dz * r); if (d < .002) break; r -= Math.max(.002, d * .8); if (r < 0) break; } return r; }
function wrap(rows, a0, a1, na, off, uv) { /* rows: [مركز x,y, اتجاه المحور] */
  const v = [], u = [], ix = [], m = rows.length; rows.forEach((R, j) => { const tx = Math.cos(R[2]), ty = Math.sin(R[2]); for (let i = 0; i <= na; i++) { const a = a0 + (a1 - a0) * i / na, up = Math.cos(a), sd = Math.sin(a), dx = -ty * up, dy = tx * up, r = hit(R[0], R[1], 0, dx, dy, sd, R[3] || .75) + off + (R[4] || 0); v.push(R[0] + dx * r, R[1] + dy * r, sd * r); u.push(...uv(i / na, j / (m - 1))); if (i < na && j < m - 1) { const q = j * (na + 1) + i; ix.push(q, q + na + 1, q + 1, q + 1, q + na + 1, q + na + 2); } } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); g.computeVertexNormals(); return skinAttrs(g, weights);
}
let GEAR = null;
function gearGeo() {
  if (GEAR) return GEAR; const L = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n), sol = (i, j) => [.02 + i * .02, .01 + j * .005];
  const cloth = wrap(L(-.86, -.2, 14).map(x => [x, 1.52, .0]), -1.95, 1.95, 36, .016, (i, j) => [i, .07 + j * .93]);
  const strap = (cx, cy, ang, w, r0, a0, a1, n) => wrap([-1, -.6, .6, 1].map(k => [cx + Math.cos(ang) * w * k, cy + Math.sin(ang) * w * k, ang, r0, Math.abs(k) === 1 ? -.012 : 0]), a0, a1, n || 30, .014, sol);
  const st = [strap(.3, 1.48, 0, .03, .75, -Math.PI, Math.PI), strap(2.0, 1.83, -.3, .012, .3, -Math.PI, Math.PI, 20), strap(1.76, 1.9, 1.2, .012, .3, -Math.PI, Math.PI, 20), strap(1.12, 1.37, .05, .035, .4, -Math.PI, Math.PI, 24)];
  return GEAR = mergeGeometries([cloth, ...st]);
}
function gearTex(col, num) {
  const t = new THREE.CanvasTexture(cnv(512, 256, (g, w, h) => {
    g.fillStyle = col; g.fillRect(0, 0, w, h); const sh = g.createLinearGradient(0, 0, w, 0); sh.addColorStop(0, 'rgba(0,0,0,.18)'); sh.addColorStop(.5, 'rgba(255,255,255,.1)'); sh.addColorStop(1, 'rgba(0,0,0,.18)'); g.fillStyle = sh; g.fillRect(0, 0, w, h);
    /* حافة سدو من تحت الجهتين */ [0, 1].forEach(s => { g.save(); g.translate(s ? w : 0, 0); g.rotate(s ? Math.PI / 2 : -Math.PI / 2); if (s) saduBand(g, 0, 0, h, 34); else saduBand(g, -h, 0, h, 34); g.restore(); });
    g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(36, 0, 5, h); g.fillRect(w - 41, 0, 5, h);
    [[.2, -1], [.8, 1]].forEach(([x, s]) => { g.save(); g.translate(w * x, h * .5); g.rotate(s * -Math.PI / 2); g.scale(1, 1); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(-58, -40, 116, 80, 14); g.fill(); g.fillStyle = '#17121b'; g.font = '700 74px "Readex Pro",Tahoma,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.scale(1.5, 1); g.fillText(AR(num), 0, 4); g.lineWidth = 3; g.strokeStyle = '#17121b'; g.strokeText(AR(num), 0, 4); g.restore(); });
    g.fillStyle = col; g.fillRect(0, h - 14, w, 14);
  })); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
}
/* وبر خفيف */
let _fur; function furTex() { if (_fur) return _fur; _fur = new THREE.CanvasTexture(cnv(256, 256, g => { g.fillStyle = '#808080'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 5200; i++) { const x = Math.random() * 256, y = Math.random() * 256, v = Math.random() < .5 ? 0 : 255; g.strokeStyle = 'rgba(' + v + ',' + v + ',' + v + ',.16)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 7 - Math.random() * 5, y + 2 + Math.random() * 4); g.stroke(); } })); _fur.wrapS = _fur.wrapT = THREE.RepeatWrapping; _fur.anisotropy = 4; return _fur; }

/* ========== الراكب الآلي ========== صندوق صغير بقميص الفريق وخوذة، بدون أي ملامح */
const RM = {};
function robotMats() { if (RM.metal) return RM; const M = (c, r, m) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m || 0 }); Object.assign(RM, { metal: M(0xb9c0c7, .35, .8), dark: M(0x20242a, .55, .3), white: M(0xf4f4f0, .35), visor: M(0x0d1116, .12, .6), led: new THREE.MeshBasicMaterial({ color: 0x52ff9a }), whip: M(0x6b4a2a, .8), rope: M(0x2b2017, 1) }); return RM; }
const RG = {};
function rbox(w, h, d, r) { const s = new THREE.Shape(), a = w / 2 - r, b = h / 2 - r; s.absarc(a, b, r, 0, Math.PI / 2); s.absarc(-a, b, r, Math.PI / 2, Math.PI); s.absarc(-a, -b, r, Math.PI, Math.PI * 1.5); s.absarc(a, -b, r, Math.PI * 1.5, Math.PI * 2); const g = new THREE.ExtrudeGeometry(s, { depth: d - r, bevelEnabled: true, bevelThickness: r * .5, bevelSize: r * .4, bevelSegments: 2, curveSegments: 5 }); g.center(); return g; }
export function makeRobot(col, num) {
  const m = robotMats(), G = new THREE.Group(), add = (g, mat, x, y, z, p) => { const o = new THREE.Mesh(g, mat); o.position.set(x, y, z); o.castShadow = true; (p || G).add(o); return o; }, c = new THREE.Color(col), silk = new THREE.MeshStandardMaterial({ color: c, roughness: .55, emissive: c, emissiveIntensity: .12 });
  RG.base = RG.base || rbox(.3, .1, .3, .03); RG.tor = RG.tor || rbox(.24, .34, .27, .05); RG.vest = RG.vest || rbox(.25, .2, .12, .03); RG.head = RG.head || new THREE.SphereGeometry(.105, 20, 14); RG.brim = RG.brim || new THREE.SphereGeometry(.112, 20, 8, 0, Math.PI * 2, 0, Math.PI * .5); RG.vis = RG.vis || new THREE.CylinderGeometry(.115, .113, .055, 24, 1, false, Math.PI * .14, Math.PI * .72); RG.ant = RG.ant || new THREE.CylinderGeometry(.005, .007, .34, 5); RG.leg = RG.leg || new THREE.CapsuleGeometry(.035, .2, 4, 8); RG.arm = RG.arm || new THREE.CapsuleGeometry(.03, .22, 4, 8); RG.mot = RG.mot || new THREE.CylinderGeometry(.045, .045, .06, 14).rotateX(Math.PI / 2); RG.whip = RG.whip || new THREE.CylinderGeometry(.004, .011, .78, 5).translate(0, .39, 0); RG.dot = RG.dot || new THREE.SphereGeometry(.014, 8, 6);
  add(RG.base, m.dark, 0, .05, 0); const up = new THREE.Group(); up.position.y = .1; up.rotation.z = -.32; G.add(up);
  add(RG.tor, silk, 0, .2, 0, up); const nt = new THREE.CanvasTexture(cnv(64, 64, g => { g.fillStyle = '#fff'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#17121b'; g.font = '400 50px Lalezar,Tahoma,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(AR(num), 32, 36); })); nt.colorSpace = THREE.SRGBColorSpace;
  const pl = add(RG.plate = RG.plate || new THREE.PlaneGeometry(.17, .17), new THREE.MeshStandardMaterial({ map: nt, roughness: .6 }), -.137, .22, 0, up); pl.rotation.y = -Math.PI / 2; pl.castShadow = false;
  const head = new THREE.Group(); head.position.set(.03, .47, 0); up.add(head); add(RG.head, m.white, 0, 0, 0, head); const br = add(RG.brim, silk, 0, .008, 0, head); br.rotation.z = -.12; const vi = add(RG.vis, m.visor, .004, -.012, 0, head); vi.castShadow = false;
  [1, -1].forEach(s => { const l = add(RG.leg, m.metal, .06, .02, .17 * s); l.rotation.set(.5 * s, 0, .5); const a = add(RG.ant, m.dark, -.1, .52, .07 * s, up); a.rotation.set(.12 * s, 0, .25); });
  const led = add(RG.dot, m.led, -.14, .69, .09, up); led.castShadow = false;
  const la = add(RG.arm, silk, .17, .25, .13, up); la.rotation.z = 1.2; const motor = new THREE.Group(); motor.position.set(.1, .3, -.18); up.add(motor); add(RG.mot, m.metal, 0, 0, 0, motor); const spin = new THREE.Group(); motor.add(spin); const w = add(RG.whip, m.whip, 0, 0, -.03, spin); w.rotation.z = -.5;
  G.userData = { up, head, spin, led, hand: new THREE.Vector3(.31, .2, .13) }; return G;
}

/* ========== المطية كاملة ========== */
const COAT = [0xffffff, 0xf0dcb8, 0xd9a27c, 0xfff8ea, 0xb39a86];
let MAT0 = null;
const V = new THREE.Vector3(), V2 = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
export function makeRacer(col, num, coat, lite) {
  const g = bodyGeo(lite ? .04 : .031), root = new THREE.Group(), bones = B.map(b => { const o = new THREE.Bone(); o.name = b[0]; return o; });
  B.forEach((b, i) => { const p = b[1] < 0 ? [0, 0, 0] : B[b[1]].slice(2); bones[i].position.set(b[2] - p[0], b[3] - p[1], b[4] - p[2]); if (b[1] >= 0) bones[b[1]].add(bones[i]); });
  root.add(bones[0]); root.updateMatrixWorld(true); const sk = new THREE.Skeleton(bones);
  const fur = new THREE.MeshStandardMaterial({ vertexColors: true, color: COAT[coat % COAT.length], roughness: .86, bumpMap: furTex(), bumpScale: 1.1, envMapIntensity: .7 });
  /* الزعفران: يصبغ راس الفايز ورقبته وسنامه بعد النهاية */ const saf = { value: 0 };
  fur.onBeforeCompile = s => { s.uniforms.uSaf = saf; s.vertexShader = 'varying vec3 vBp;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvBp=position;'); s.fragmentShader = 'uniform float uSaf;varying vec3 vBp;\n' + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n{float q=sin(vBp.x*31.+vBp.y*17.)*sin(vBp.y*43.-vBp.z*29.)*.5+.5;float m=max(smoothstep(.62,1.05,vBp.x+q*.16),smoothstep(1.86,1.98,vBp.y+q*.05)*step(vBp.x,.6));float n=m*smoothstep(0.,1.,uSaf*1.6-(1.-m)*.3-q*.35);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.86,.34,.02),vec3(.6,.15,.01),q*.7),n*.9);}'); }; fur.customProgramCacheKey = () => 'saf';
  const m = new THREE.SkinnedMesh(g, fur); m.bind(sk, new THREE.Matrix4()); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; root.add(m);
  const gt = new THREE.SkinnedMesh(gearGeo(), new THREE.MeshStandardMaterial({ map: gearTex(col, num), roughness: .8, side: THREE.DoubleSide })); gt.bind(sk, new THREE.Matrix4()); gt.castShadow = false; gt.receiveShadow = true; gt.frustumCulled = false; root.add(gt);
  /* العيون */
  MAT0 = MAT0 || new THREE.MeshStandardMaterial({ color: 0x0c0806, roughness: .08 }); [1, -1].forEach(s => { const e = new THREE.Mesh(RG.eye = RG.eye || new THREE.SphereGeometry(.021, 10, 8), MAT0); e.position.set(1.855 - 1.62, 1.955 - 1.72, .076 * s); bones[3].add(e); });
  /* الراكب ورا السنام، والعنان من يده للراس */
  const rob = makeRobot(col, num); rob.position.set(-.45, 1.865 - 1.5, 0); bones[0].add(rob);
  const rein = [1, -1].map(s => { const r = new THREE.Mesh(RG.rein = RG.rein || new THREE.CylinderGeometry(.006, .006, 1, 5).translate(0, .5, 0), robotMats().rope); r.frustumCulled = false; bones[0].add(r); return { r, s }; });
  /* علامة الدور وظل التلامس */
  const ring = new THREE.Mesh(RG.ring = RG.ring || new THREE.RingGeometry(1.32, 1.45, 48).scale(1.25, .62, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(col), transparent: true, opacity: .8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6 })); ring.position.set(.3, .05, 0); ring.visible = false; root.add(ring);
  const sh = new THREE.Mesh(RG.sh = RG.sh || new THREE.PlaneGeometry(3.4, 1.5).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: dotTex(), color: 0x2a1505, transparent: true, depthWrite: false, opacity: .5, polygonOffset: true, polygonOffsetFactor: -4 })); sh.position.set(.1, .03, 0); root.add(sh);
  root.userData = { saf, bones, rob, rein, ring, ph: Math.random(), foot: [0, 0, 0, 0], w: 0, spin: Math.random() * 6 };
  return root;
}
/* جمل سايب في البر: بدون راكب ولا قماش */
export function makeCamel(coat, size) {
  const root = new THREE.Group(), bones = B.map(b => { const o = new THREE.Bone(); o.name = b[0]; return o; });
  B.forEach((b, i) => { const p = b[1] < 0 ? [0, 0, 0] : B[b[1]].slice(2); bones[i].position.set(b[2] - p[0], b[3] - p[1], b[4] - p[2]); if (b[1] >= 0) bones[b[1]].add(bones[i]); });
  root.add(bones[0]); root.updateMatrixWorld(true); const m = new THREE.SkinnedMesh(bodyGeo(.055), new THREE.MeshStandardMaterial({ vertexColors: true, color: COAT[coat % COAT.length], roughness: .9, envMapIntensity: .7 })); m.bind(new THREE.Skeleton(bones), new THREE.Matrix4()); m.castShadow = true; m.frustumCulled = false; root.add(m); root.scale.setScalar(size || 1);
  const n = () => new THREE.Object3D(); root.userData = { bones, rob: { userData: { up: n(), head: n(), spin: n(), led: n() } }, rein: [], ring: { visible: false }, ph: Math.random(), foot: [0, 0, 0, 0], w: 0, spin: Math.random() * 6 };
  return root;
}
/* ========== الركض ========== كل خف له مسار: يثبت على الأرض ويرجع مع حركتها، ثم ينطوي ويرجع قدام */
const LEG = [[11, 0, 0, -1], [14, .11, .5, -1], [5, .47, .13, 1], [8, .59, .63, 1]]; /* عظمة، توقيت الركض، توقيت المشي، اتجاه الركبة */
const REST = LEG.map(([b]) => { const p = B[b], k = B[b + 1], f = B[b + 2], a = [k[2] - p[2], k[3] - p[3]], c = [f[2] - k[2], f[3] - k[3]]; return { px: p[2], py: p[3], L1: Math.hypot(...a), L2: Math.hypot(...c), a1: Math.atan2(a[1], a[0]), a2: Math.atan2(c[1], c[0]), fx: f[2], fy: f[3] }; });
export function animRacer(o, dt, v, t, onFoot) {
  const u = o.userData, b = u.bones, go = Math.min(1, v / 1.2), gal = ss(3.4, 6.5, v), duty = .62 - .35 * ss(1, 10, v), sweep = .62 * (.55 + .45 * ss(1, 7, v));
  const f = v < .05 ? 0 : v * duty / (2 * sweep); u.ph = (u.ph + dt * f) % 1; u.w += (go - u.w) * Math.min(1, dt * 5); const w = u.w, T2 = Math.PI * 2, ph = u.ph;
  const pitch = (Math.sin((ph - .02) * T2) * .075 * gal + .015 * Math.sin(ph * T2 * 2) * (1 - gal)) * w, bob = (-.055 + Math.sin((ph + .1) * T2) * .05) * gal * w - .01 * (1 - gal) * w, roll = Math.sin(ph * T2) * .035 * (1 - gal) * w;
  b[0].position.y = 1.5 + bob; b[0].rotation.set(roll, 0, pitch); const cp = Math.cos(pitch), sp = Math.sin(pitch);
  LEG.forEach(([bi, pg, pw, kd], i) => {
    const R = REST[i], p = ((ph - (pg * gal + pw * (1 - gal))) % 1 + 1) % 1; let fx, fy, ft = 0;
    if (p < duty) { const q = p / duty; fx = sweep * (1 - 2 * q); fy = .07 * gal * ss(.72, 1, q) + .02 * gal * ss(.12, 0, q); ft = -.55 * ss(.6, 1, q) * gal; if (u.foot[i] !== 1) { u.foot[i] = 1; if (onFoot && w > .4) onFoot(o, R.fx + sweep, i); } }
    else { u.foot[i] = 0; const q = (p - duty) / (1 - duty), e = q * q * (3 - 2 * q); fx = -sweep + 2 * sweep * (e * .92 + q * .08); const lift = (.12 + .36 * gal) * Math.sin(Math.PI * Math.pow(q, .8)); fy = lift + .07 * gal * (1 - ss(0, .2, q)); ft = (kd > 0 ? -1.25 : -.85) * Math.sin(Math.PI * Math.pow(q, .75)) * (.4 + .6 * gal) + .25 * gal * ss(.75, 1, q); }
    /* من إحداثيات الأرض لإحداثيات الجسم */
    const gx = R.fx + fx * w, gy = R.fy + fy * w, dx = gx, dy = gy - (1.5 + bob), lx = dx * cp + dy * sp - R.px, ly = -dx * sp + dy * cp - (R.py - 1.5), D = Math.min(R.L1 + R.L2 - .004, Math.max(.35, Math.hypot(lx, ly))), base = Math.atan2(ly, lx);
    const ca = (R.L1 * R.L1 + D * D - R.L2 * R.L2) / (2 * R.L1 * D), a1 = base + kd * Math.acos(Math.min(1, Math.max(-1, ca))), kx = Math.cos(a1) * R.L1, ky = Math.sin(a1) * R.L1, a2 = Math.atan2(Math.sin(base) * D - ky, Math.cos(base) * D - kx);
    const r1 = a1 - R.a1, r2 = a2 - R.a2 - r1; b[bi].rotation.z = r1; b[bi + 1].rotation.z = r2; b[bi + 2].rotation.z = -(r1 + r2) - pitch + ft * w;
  });
  /* الرقبة تمتد وترجع مع كل خطوة، والراس يبقى ثابت */
  const nk = Math.sin((ph - .1) * T2) * w; b[1].rotation.z = -.05 * gal - pitch * .7 + nk * .055 * gal + .03 * Math.sin(ph * T2 * 2) * (1 - gal) * w; b[2].rotation.z = -.1 * gal + nk * .05 * gal + Math.sin(t * .9 + u.spin) * .02; b[3].rotation.z = .13 * gal - nk * .06 * gal; b[1].rotation.y = Math.sin(t * .5 + u.spin) * .03; b[3].rotation.y = Math.sin(t * .7 + u.spin * 2) * .06;
  b[4].rotation.z = -.5 * gal * w + Math.sin(ph * T2 * 1) * .22 * w; b[4].rotation.x = Math.sin(t * 5 + u.spin) * .16;
  /* الراكب الآلي يهتز ويلف العصا وقت الاندفاع */
  const r = u.rob.userData, wh = u.whip || 0; r.up.rotation.z = -.32 - pitch * .8 + nk * .07 * gal; r.head.rotation.z = .12 - nk * .05; r.sp = (r.sp || 0) + ((wh ? 15 : 0) - (r.sp || 0)) * Math.min(1, dt * 5); r.spin.rotation.z -= r.sp * dt; if (!wh && r.sp < 1) r.spin.rotation.z += (Math.sin(t * 2 + u.spin) * .15 - (r.spin.rotation.z % T2)) * Math.min(1, dt * 3); r.led.visible = Math.sin(t * 6 + u.spin) > -.2;
  if (u.ring.visible) { const s = 1 + Math.sin(t * 5) * .05; u.ring.scale.set(s, 1, s); u.ring.material.opacity = .6 + Math.sin(t * 5) * .22; }
}
/* العنان: خيط من يد الراكب لطرف الراس، يتحدّث بعد حركة العظام */
export function reins(o) {
  const u = o.userData, b = u.bones; o.updateMatrixWorld(true); const inv = RG.im = RG.im || new THREE.Matrix4(); inv.copy(b[0].matrixWorld).invert();
  u.rein.forEach(({ r, s }) => { V.copy(u.rob.userData.hand); V.z += .02 * s; u.rob.userData.up.localToWorld(V).applyMatrix4(inv); V2.set(1.99 - 1.62, 1.83 - 1.72, .075 * s); b[3].localToWorld(V2).applyMatrix4(inv); r.position.copy(V); V2.sub(V); r.scale.set(1, V2.length(), 1); r.quaternion.setFromUnitVectors(UP, V2.normalize()); });
}
export const PADG = 1;
