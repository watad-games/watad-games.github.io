/* إنجاد ثلاثي الأبعاد: عالم صحراوي واقعي، سيارات جيب، غراز حقيقي، ليل ومطر وكاميرا سينمائية.
   يُبنى بـ esbuild إلى src/enjad3d.js ويتحمّل فقط لما تفتح اللعبة. */
import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { audioInit, audioFrame, sfx, audioMute, audioMuted, audioVol } from './audio.js';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { fbm, hash, sstep, nafud, nafudShader, cnv, sandTex, dotTex, WIND, saduBand, bannerTex, woolTex, sideView } from './sand.js';
import { makeTV } from './tv.js';
import { makeLife } from './life.js';
import { Q } from './quality.js';
import { MAT, baseMats, MODELS, makeCar, dropCar, loadCar, carReady, carLoad, warmCars, lod, SAND, setCarEnv } from './cars.js';
import { makeLanes, makeDrive } from './drive.js';
import { makeCam } from './cam.js';



function smoothIco(d) { const e = new THREE.IcosahedronGeometry(1, d); e.deleteAttribute('normal'); e.deleteAttribute('uv'); return mergeVertices(e); }

/* ========== المسار ========== */
const CTRL = [[400, 250], [330, 262], [250, 230], [190, 160], [200, 80], [140, 10], [40, -20], [-50, 10], [-130, -30], [-170, -110], [-240, -165], [-320, -205], [-390, -240]];
const curve = new THREE.CatmullRomCurve3(CTRL.map(p => new THREE.Vector3(p[0], 0, p[1])), false, 'centripetal');
const NS = 700, TP = [], TY = [], TT = [];
for (let i = 0; i <= NS; i++) { const p = curve.getPointAt(i / NS); TP.push(p); TT.push(curve.getTangentAt(i / NS)); }
(() => { const raw = TP.map(p => nafud(p.x, p.z)); for (let i = 0; i <= NS; i++) { let s = 0, n = 0; for (let k = -40; k <= 40; k++) { const j = Math.min(NS, Math.max(0, i + k)); s += raw[j]; n++; } TY.push(s / n + .2); } })();
const PIT = (() => { const p = TP[0], t = TT[0]; return new THREE.Vector3(p.x + t.x * -26 + t.z * 6, 0, p.z + t.z * -26 - t.x * 6); })();
const CAMP = TP[NS].clone(), CTR = TP[NS].clone().addScaledVector(TT[NS], 18); /* CTR: نص المخيم */
/* شبكة للبحث السريع عن أقرب نقطة على المسار */
const GRID = new Map(), GC = 24;
TP.forEach((p, i) => { const k = Math.floor(p.x / GC) + ',' + Math.floor(p.z / GC); if (!GRID.has(k)) GRID.set(k, []); GRID.get(k).push(i); });
function nearTrack(x, z) { const cx = Math.floor(x / GC), cz = Math.floor(z / GC); let bd = 1e9, bi = -1; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const l = GRID.get((cx + a) + ',' + (cz + b)); if (!l) continue; for (const i of l) { const d = (TP[i].x - x) ** 2 + (TP[i].z - z) ** 2; if (d < bd) { bd = d; bi = i; } } } return [Math.sqrt(bd), bi]; }
/* الأرض: النفود ومعه طعوس أصغر تطلع عليها السيارات وتنزل. height ياخذ الارتفاع من نفس شبكة الأرض المرسومة عشان الكفرات تلمس الرمل بالضبط */
function taas(x, z) { const a = x * WIND[0] + z * WIND[1], b = -x * WIND[1] + z * WIND[0], sv = a * .024 + fbm(x * .013 + 31, z * .013 - 5, 3) * 2.2 + Math.sin(b * .026) * .55, f = sv - Math.floor(sv), pr = f < .68 ? sstep(0, .68, f) : 1 - sstep(.68, 1, f); return pr * 4.4 * sstep(.36, .6, fbm(x * .011 - 13, z * .011 + 17, 2)); }
let HG = null, HX = null, HZ = null;
const HL = new Map(); /* جدول يعطي خانة الشبكة على طول بدل البحث */
function cell(A, v) { const n = A.length - 1; if (v <= A[0] || v >= A[n]) return -1; let T = HL.get(A); if (!T) { T = new Uint16Array(4097); let j = 0; for (let k = 0; k <= 4096; k++) { const x = A[0] + (A[n] - A[0]) * k / 4096; while (j < n - 1 && A[j + 1] <= x) j++; T[k] = j; } HL.set(A, T); } let a = T[Math.floor((v - A[0]) / (A[n] - A[0]) * 4096)]; while (a < n - 1 && A[a + 1] <= v) a++; return a; }
function height(x, z) {
  if (!HG) return rawH(x, z);
  const i = cell(HX, x), j = cell(HZ, z); if (i < 0 || j < 0) return rawH(x, z);
  const n = HX.length, u = (x - HX[i]) / (HX[i + 1] - HX[i]), v = (z - HZ[j]) / (HZ[j + 1] - HZ[j]), a = HG[j * n + i], d = HG[j * n + i + 1], b = HG[(j + 1) * n + i], c = HG[(j + 1) * n + i + 1];
  return u + v <= 1 ? a + (d - a) * u + (b - a) * v : c + (b - c) * (1 - u) + (d - c) * (1 - v);
}
/* الرمل ما يوقف أكثر من ٣٣ درجة تقريباً: أي وجه أوقف من كذا ينهال لين يهدأ. وعند الدروب ينهال أكثر شوي عشان تطلعه السيارات */
function repose() {
  const n = HX.length, L = new Float32Array(n * n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const d = nearTrack(HX[i], HZ[j]), q = d[1] < 0 ? 0 : sstep(74, 58, d[0]); L[j * n + i] = .64 - .22 * q; }
  for (let r = 0; r < 44; r++) {
    let w = 0; const fw = r % 2 === 0;
    for (let J = 0; J < n; J++) { const j = fw ? J : n - 1 - J; for (let I = 0; I < n; I++) { const i = fw ? I : n - 1 - I, p = j * n + i;
      if (i < n - 1) { const m = L[p] * (HX[i + 1] - HX[i]), e = HG[p + 1] - HG[p]; if (e > m) { const k = (e - m) * .5; HG[p + 1] -= k; HG[p] += k; w = 1; } else if (e < -m) { const k = (-e - m) * .5; HG[p + 1] += k; HG[p] -= k; w = 1; } }
      if (j < n - 1) { const m = L[p] * (HZ[j + 1] - HZ[j]), e = HG[p + n] - HG[p]; if (e > m) { const k = (e - m) * .5; HG[p + n] -= k; HG[p] += k; w = 1; } else if (e < -m) { const k = (-e - m) * .5; HG[p + n] += k; HG[p] -= k; w = 1; } } } }
    if (!w) break;
  }
}
function rawH(x, z) {
  let h = nafud(x, z) + taas(x, z);
  const dp = Math.hypot(x - PIT.x, z - PIT.z), base = TY[0];
  const pw = sstep(74, 44, dp); h = h * (1 - pw) + (base - .5 + fbm(x * .06, z * .06, 2) * .9 + fbm(x * .25, z * .25, 3) * .35) * pw;
  const dc = Math.hypot(x - CTR.x, z - CTR.z), cw = sstep(58, 30, dc); h = h * (1 - cw) + TY[NS] * cw;
  return h;
}

/* ========== قوامات مولّدة ========== */
function pitTex() {
  /* آثار كفرات متلخبطة حول الغراز */
  const c = cnv(512, 512, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    for (let k = 0; k < 26; k++) {
      const cx = w / 2 + (Math.random() - .5) * 160, cy = h / 2 + (Math.random() - .5) * 160, r = 60 + Math.random() * 170, a0 = Math.random() * 6.3, a1 = a0 + 1 + Math.random() * 2.5;
      [-9, 9].forEach(off => { g.beginPath(); g.arc(cx, cy, r + off, a0, a1); g.strokeStyle = 'rgba(80,45,18,' + (.12 + Math.random() * .16) + ')'; g.lineWidth = 9; g.stroke(); });
    }
    const r2 = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2); r2.addColorStop(0, 'rgba(90,50,20,.25)'); r2.addColorStop(.6, 'rgba(90,50,20,.08)'); r2.addColorStop(1, 'rgba(90,50,20,0)');
    g.fillStyle = r2; g.fillRect(0, 0, w, h);
  });
  return new THREE.CanvasTexture(c);
}
function signTex(txt, bg, fg, w, h, fs) {
  const c = cnv(w || 256, h || 128, (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 8; g.strokeRect(8, 8, W - 16, H - 16); g.fillStyle = fg; g.font = '900 ' + (fs || 64) + 'px "Readex Pro",Tahoma,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; g.fillText(txt, W / 2, H / 2 + 4); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
const TL = curve.getLength(), midOff = u => 5 * Math.sin(u * 18.8 + .6);
let LN = null; /* دروب السيارات وأماكن الوقوف (drive.js) تنحسب بعد التضاريس */

/* ========== الحالة العامة ========== */
let R = null;
function el(tag, cls, parent) { const e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; }

/* أثر الكفرات: شريطين لكل سيارة ماخذين لون الرمل اللي تحتهم، قاعهم مدكوك وغامق وحوافهم رمل مرفوع، والقديم تدفنه الريح.
   نرسل لكرت الشاشة القطع الجديدة بس، والبهتان ينحسب هناك */
const TRN = 700, TRS = .5, TRP = [[-.52, 0, 0], [-.36, .075, .75], [-.25, .06, 1], [-.17, .012, 1], [0, .004, 1], [.17, .012, 1], [.25, .06, 1], [.36, .075, .75], [.52, 0, 0]], TRW = TRP.length;
let _tm; function trailTex() {
  if (_tm) return _tm;
  const W = 96, H = 384, hg = new Float32Array(W * H), tone = new Float32Array(W * H), per = (x, y, f) => fbm(x * f, Math.cos(y / H * 6.2832) * f * H / 6.2832 + 40, 2) * .55 + fbm(x * f + 9, Math.sin(y / H * 6.2832) * f * H / 6.2832 + 80, 2) * .55, ED = new Float32Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const u = (x + .5) / W * 2 - 1, n = per(x, y, .08), g = per(x, y, .4), e = Math.abs(u) + (n - .5) * .22, fl = sstep(.46, .3, e), bank = sstep(.3, .44, e) * sstep(.66, .5, e); ED[y * W + x] = n;
    /* نقشة الكفر: بلوكات مايلة ناعمة، تختفي بأماكن لأن الرمل ينهار عليها */
    const ph = (y / H * 26 + Math.abs(u) * 2.2) % 1, tr = sstep(.12, .3, ph) * sstep(.92, .74, ph) * fl * sstep(.38, .6, n + .06);
    hg[y * W + x] = tr * .5 + g * (.35 + bank * 1.5) + bank * .5; tone[y * W + x] = 1 - fl * (.2 + tr * .05) - bank * (g < .5 ? .1 : -.05) + (g - .5) * .16;
  }
  const tex = (f, srgb) => { const c = cnv(W, H, q => { const d = q.createImageData(W, H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) f(x, y, d.data, (y * W + x) * 4); q.putImageData(d, 0, 0); }), t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t; };
  const at = (x, y) => hg[((y + H) % H) * W + Math.min(W - 1, Math.max(0, x))];
  const map = tex((x, y, d, i) => { const v = Math.min(255, Math.max(0, tone[y * W + x] * 232)), u = Math.abs((x + .5) / W * 2 - 1); d[i] = v; d[i + 1] = v * .985; d[i + 2] = v * .96; d[i + 3] = 255 * sstep(1, .62, u + (ED[y * W + x] - .5) * .7); }, true);
  const nm = tex((x, y, d, i) => { const dx = (at(x - 1, y) - at(x + 1, y)) * 1.5, dy = (at(x, y - 1) - at(x, y + 1)) * -1.5, l = Math.hypot(dx, dy, 1); d[i] = (dx / l * .5 + .5) * 255; d[i + 1] = (dy / l * .5 + .5) * 255; d[i + 2] = (1 / l * .5 + .5) * 255; d[i + 3] = 255; });
  return _tm = { map, nm };
}
function trailMat(U) {
  const T = trailTex(), m = new THREE.MeshLambertMaterial({ map: T.map, normalMap: T.nm, normalScale: new THREE.Vector2(.9, .9), vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  m.onBeforeCompile = sh => { sh.uniforms.uL = U; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uL;varying float vAg;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvAg=1.-smoothstep(' + (TRN * TRS * .72).toFixed(1) + ',' + (TRN * TRS * .97).toFixed(1) + ',uL-uv.y*2.6);'); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vAg;').replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.a*=vAg;'); };
  m.customProgramCacheKey = () => 'trail'; return m;
}
let HC = null; const _sc = [1, 1, 1];
function sandCol(x, z) { const i = cell(HX, x), j = cell(HZ, z), n = HX.length; if (i < 0 || j < 0) return _sc; const u = (x - HX[i]) / (HX[i + 1] - HX[i]), v = (z - HZ[j]) / (HZ[j + 1] - HZ[j]), a = (j * n + i) * 3, b = a + n * 3; for (let k = 0; k < 3; k++) _sc[k] = (HC[a + k] * (1 - u) + HC[a + 3 + k] * u) * (1 - v) + (HC[b + k] * (1 - u) + HC[b + 3 + k] * u) * v; return _sc; }
let _ti; function trailIx() { if (_ti) return _ti; const ix = []; for (let s = 0; s < TRN; s++) for (let w = 0; w < 2; w++) for (let k = 0; k < TRW - 1; k++) { const a = (s * 2 + w) * TRW + k, b = (((s + 1) % TRN) * 2 + w) * TRW + k; ix.push(a, a + 1, b, a + 1, b + 1, b); } return _ti = new THREE.BufferAttribute(new Uint16Array(ix), 1); }
function makeTrail(scene) {
  const SV = TRW * 2, V = TRN * SV, P = new Float32Array(V * 3), N = new Int8Array(V * 4), U = new Float32Array(V * 2), C = new Uint8Array(V * 4), uL = { value: 0 };
  const g = new THREE.BufferGeometry(), at = (n, A, z, q9) => { const q = new THREE.BufferAttribute(A, z, q9); q.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, q); return q; }, L = [at('position', P, 3), at('normal', N, 4, true), at('uv', U, 2), at('color', C, 4, true)]; g.setIndex(trailIx());
  const m = new THREE.Mesh(g, trailMat(uL)); m.frustumCulled = false; m.receiveShadow = true; m.visible = false; scene.add(m);
  let h = 0, len = 0, px = 0, pz = 0, live = false, st = 0;
  const sec = (s, x, z, dx, dz, al, hw) => {
    s = (s + TRN) % TRN; const lx = -dz, lz = dx; sandCol(x, z); const r = _sc[0] * 255, gg = _sc[1] * 255, b = _sc[2] * 255, e = .5, nx = (height(x - e, z) - height(x + e, z)) / (2 * e), nz = (height(x, z - e) - height(x, z + e)) / (2 * e);
    for (let w = 0; w < 2; w++) for (let k = 0; k < TRW; k++) { const i = (s * 2 + w) * TRW + k, q = TRP[k], o = (w ? hw : -hw) + q[0], X = x + lx * o, Z = z + lz * o, k0 = TRP[Math.max(0, k - 1)], k1 = TRP[Math.min(TRW - 1, k + 1)], sl = (k0[1] - k1[1]) / (k1[0] - k0[0]) * .9, a = nx + lx * sl, c = nz + lz * sl, l = Math.hypot(a, 1, c) / 127;
      P[i * 3] = X; P[i * 3 + 1] = height(X, Z) + .03 + q[1]; P[i * 3 + 2] = Z; N[i * 4] = a / l; N[i * 4 + 1] = 1 / l; N[i * 4 + 2] = c / l; U[i * 2] = (q[0] / .52 + 1) / 2; U[i * 2 + 1] = len / 2.6; C[i * 4] = r; C[i * 4 + 1] = gg; C[i * 4 + 2] = b; C[i * 4 + 3] = al * q[2] * 255; }
    L.forEach(q => q.addUpdateRange(s * SV * q.itemSize, SV * q.itemSize));
  };
  return {
    m, reset() { C.fill(0); live = false; m.visible = false; L[3].clearUpdateRanges(); L[3].needsUpdate = true; }, lift() { live = false; },
    drop() { scene.remove(m); g.dispose(); m.material.dispose(); },
    step(x, z, hw) {
      if (!live) { px = x; pz = z; live = true; st = 0; return; }
      const D = Math.hypot(x - px, z - pz), n = Math.min(12, Math.floor(D / TRS)); if (!n) return; if (D > 8) { live = false; return; }
      const dx = (x - px) / D, dz = (z - pz) / D;
      if (!st) { sec(h, px, pz, dx, dz, 0, hw); h = (h + 1) % TRN; }
      for (let k = 1; k <= n; k++) { st++; len += TRS; px += dx * TRS; pz += dz * TRS; sec(h, px, pz, dx, dz, Math.min(1, st / 5), hw); h = (h + 1) % TRN; }
      sec(h, px, pz, dx, dz, 0, hw); h = (h + 1) % TRN; sec(h, px, pz, dx, dz, 0, hw); h = (h + TRN - 1) % TRN; uL.value = len; m.visible = true; L.forEach(q => { q.needsUpdate = true; });
    }
  };
}
/* الشجر والعشب والصخور: نعطي كرت الشاشة القريب من الكاميرا بس */
function veg(scene, geo, mat, far, cast) {
  const A = [], im = { o: null, far, cast }; let n = 0;
  im.add = m => { m.toArray(A, n * 16); n++; };
  im.done = () => { im.A = new Float32Array(A); im.n = n; const o = im.o = new THREE.InstancedMesh(geo, mat, n); o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); o.count = 0; o.castShadow = cast; o.receiveShadow = true; o.frustumCulled = false; scene.add(o); return im; };
  im.pick = (cx, cz, dx, dz, k) => { const F = far * k, f2 = F * F, T = im.o.instanceMatrix.array, S = im.A; let c = 0; for (let i = 0; i < n; i++) { const x = S[i * 16 + 12] - cx, z = S[i * 16 + 14] - cz, d = x * x + z * z; if (d > f2 || (d > 2600 && x * dx + z * dz < Math.sqrt(d) * .3)) continue; const s = i * 16; for (let j = 0; j < 16; j++) T[c * 16 + j] = S[s + j]; c++; } im.o.count = c; im.o.visible = c > 0; im.o.instanceMatrix.clearUpdateRanges(); im.o.instanceMatrix.addUpdateRange(0, c * 16); im.o.instanceMatrix.needsUpdate = true; };
  return im;
}
function buildWorld(scene) {
  /* التضاريس */
  const SZ = 1900, SEG = 360, g = new THREE.PlaneGeometry(SZ, SZ, SEG, SEG); g.rotateX(-Math.PI / 2);
  { /* نقاط أكثر في النص حول الطريق عشان القمم تطلع حادة، وأقل عند الأفق */ const p = g.attributes.position, u = g.attributes.uv, w = (t, a) => t * (a + (1 - a) * t * t * t * t); for (let i = 0; i < p.count; i++) { const x = w(p.getX(i) / SZ * 2, .5) * SZ / 2, z = w(p.getZ(i) / SZ * 2, .36) * SZ / 2; p.setX(i, x); p.setZ(i, z); u.setXY(i, x / SZ, z / SZ); } }
  const pos = g.attributes.position, col = new Float32Array(pos.count * 3), cA = new THREE.Color(0xc4743c), cB = new THREE.Color(0xe39f5c), cC = new THREE.Color(0x9c5429), tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), z = pos.getZ(i); pos.setY(i, rawH(x, z)); }
  { const n = SEG + 1; HX = new Float64Array(n); HZ = new Float64Array(n); HG = new Float32Array(n * n); for (let i = 0; i < n; i++) { HX[i] = pos.getX(i); HZ[i] = pos.getZ(i * n); } for (let i = 0; i < n * n; i++) HG[i] = pos.getY(i); }
  repose();
  LN = makeLanes({ TP, TT, NS, TL, height, midOff, pit: PIT });
  { /* أماكن وقوف: السيارة توقف دايم بأرض مستوية. نادراً ما نلقى حولها مستوي، فنمهّد مكان صغير بين الكثبان */
    const pad = p => { const y0 = height(p.x, p.z), r = 11, n = SEG + 1; for (let j = 0; j < n; j++) { if (Math.abs(HZ[j] - p.z) > r) continue; for (let i = 0; i < n; i++) { const d = Math.hypot(HX[i] - p.x, HZ[j] - p.z); if (d < r) { const k = sstep(r, 4.6, d), q = j * n + i; HG[q] += (y0 - HG[q]) * k * .92; } } } };
    for (let l = 0; l < 8; l++) for (let k = 1; k < 100; k++) { const p = LN.rest(l, k / 100 * TL, 0); if (p.sl > 6.5) pad(p); }
    for (let i = 0; i < pos.count; i++) pos.setY(i, HG[i]);
  }
  g.computeVertexNormals();
  const nrm = g.attributes.normal;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), y = pos.getY(i), ny = nrm.getY(i);
    tmp.copy(cA).lerp(cB, sstep(-2, 14, y) * .7).lerp(cC, sstep(.985, .9, ny) * .55);
    const v = .93 + fbm(x * .05, z * .05, 2) * .14; tmp.multiplyScalar(v);
    col[i * 3] = tmp.r; col[i * 3 + 1] = tmp.g; col[i * 3 + 2] = tmp.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); HC = col;
  const SU = { uT: { value: 0 }, uWind: { value: 1 }, uGl: { value: 1 } }, TM = {}, tmat = lite => TM[lite] || (TM[lite] = (() => { const m = new THREE.MeshLambertMaterial({ vertexColors: true, normalMap: SAND(), normalScale: new THREE.Vector2(.85, .85) }); nafudShader(m, SU, lite); return m; })());
  /* الأرض مقسومة بلاطات تشترك بنفس النقاط: اللي وراك ما ينرسم */
  const terrain = new THREE.Group(), TN = 12, TS = SEG / TN, n1 = SEG + 1; for (let b = 0; b < TN; b++) for (let a = 0; a < TN; a++) {
    const e = new THREE.BufferGeometry(), ix = new Uint32Array(TS * TS * 6); Object.keys(g.attributes).forEach(k => e.setAttribute(k, g.attributes[k])); let o = 0, lo = 1e9, hi = -1e9; const x0 = HX[a * TS], x1 = HX[(a + 1) * TS], z0 = HZ[b * TS], z1 = HZ[(b + 1) * TS];
    for (let j = b * TS; j < (b + 1) * TS; j++) for (let i = a * TS; i < (a + 1) * TS; i++) { const p = j * n1 + i, q = p + n1; ix[o++] = p; ix[o++] = q; ix[o++] = p + 1; ix[o++] = q; ix[o++] = q + 1; ix[o++] = p + 1; lo = Math.min(lo, HG[p]); hi = Math.max(hi, HG[p]); }
    e.setIndex(new THREE.BufferAttribute(ix, 1)); e.boundingSphere = new THREE.Sphere(new THREE.Vector3((x0 + x1) / 2, (lo + hi) / 2, (z0 + z1) / 2), Math.hypot(x1 - x0, z1 - z0, hi - lo) / 2 + 4); e.boundingBox = new THREE.Box3(new THREE.Vector3(x0, lo - 3, z0), new THREE.Vector3(x1, hi + 3, z1));
    const m = new THREE.Mesh(e, null); m.receiveShadow = true; m.matrixAutoUpdate = false; terrain.add(m);
  }
  terrain.look = lv => { terrain.material = tmat(lv < 1 ? 1 : 0); terrain.children.forEach(m => { m.material = terrain.material; m.castShadow = lv > 0; }); }; terrain.look(Q.lv); scene.add(terrain);
  /* صخور وجبال بعيدة */
  const rockMat = new THREE.MeshLambertMaterial({ color: 0xb5794a }), smooth = (r, d) => { const e = new THREE.IcosahedronGeometry(r, d); e.deleteAttribute('normal'); e.deleteAttribute('uv'); return mergeVertices(e); };
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * Math.PI * 2 + hash(i, 3) * .3, rr = 820 + hash(i, 7) * 160, s = 40 + hash(i, 9) * 90;
    const geo = smooth(1, 7), p = geo.attributes.position;
    for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k), z = p.getZ(k), n = .75 + fbm(x * 2 + i, z * 2, 4) * .6; p.setXYZ(k, x * n, Math.max(-.2, y) * n * (.6 + hash(i, 1) * .5), z * n); }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, rockMat); m.scale.set(s * (1.4 + hash(i, 4)), s, s); m.position.set(Math.cos(a) * rr, height(Math.cos(a) * rr * .9, Math.sin(a) * rr * .9) - 6, Math.sin(a) * rr); scene.add(m);
  }
  /* شجيرات صحراوية */
  const mm = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
  const VG = [], inst = (geo, mat, max, put, far, cast, r) => { const im = veg(scene, geo, mat, far, cast); let n = 0; put((x, y, z, sx, sy, sz, ry) => { if (n >= max) return false; n++; sc.set(sx, sy, sz); q.setFromAxisAngle(UP, ry); mm.compose(tmpP.set(x, y, z), q, sc); im.add(mm); if (r) LN.obs(x, z, r * sx); return true; }); VG.push(im.done()); return im; };
  /* شفرة: ثلاث أوجه بدون قاعدة */
  const blade = (r, h) => { const b = new THREE.ConeGeometry(r, h, 3, 1, true), a = b.toNonIndexed(), P = [], N = [], U9 = [], p = a.attributes.position, n = a.attributes.normal; for (let i = 0; i < p.count; i += 3) { const v = [0, 1, 2].map(k => [p.getX(i + k), p.getY(i + k), p.getZ(i + k)]); if (v[0][1] === v[1][1] && v[1][1] === v[2][1]) continue; if (new Set(v.map(String)).size < 3) continue; v.forEach((q9, k) => { P.push(...q9); N.push(n.getX(i + k), n.getY(i + k), n.getZ(i + k)); U9.push(0, 0); }); } const g9 = new THREE.BufferGeometry(); g9.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g9.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g9.setAttribute('uv', new THREE.Float32BufferAttribute(U9, 2)); return g9; };
  const tmpP = new THREE.Vector3(), free = (x, z, d) => LN.far(x, z) > d && Math.hypot(x - PIT.x, z - PIT.z) > (d < 2 ? 40 : 54) && Math.hypot(x - CTR.x, z - CTR.z) > 40;
  /* عشب بري: شفرات رفيعة بدل كور */
  const blades = []; for (let k = 0; k < 16; k++) { const b = blade(.045, .7 + hash(k, 1) * .6); b.translate(0, .4, 0); b.rotateZ((hash(k, 2) - .5) * 1.5); b.rotateY(k * 2.4); b.translate((hash(k, 3) - .5) * .35, 0, (hash(k, 4) - .5) * .35); blades.push(b); }
  inst(mergeGeometries(blades), new THREE.MeshLambertMaterial({ color: 0x9a8f4c }), 700, add => { for (let i = 0; i < 5000; i++) { const nearR = i % 2, k = Math.floor(hash(i, 21) * NS), a = (nearR ? 6.5 + hash(i, 22) * 34 : 0) * (hash(i, 23) > .5 ? 1 : -1), x = nearR ? TP[k].x - TT[k].z * a : (hash(i, 11) - .5) * 1300, z = nearR ? TP[k].z + TT[k].x * a : (hash(i, 12) - .5) * 1300; if (!free(x, z, 1.8)) continue; const s = .45 + hash(i, 13) * .6; if (!add(x, height(x, z) - .04, z, s, s, s, hash(i, 14) * 6)) break; } }, 150, false);
  /* طلح: جذع مايل وتاج مسطّح */
  const tk = [], cr = [];
  [[0, 0, 0], [.5, .7, .5], [-.55, .5, 2.6]].forEach(([lx, lz, ry], k) => { const c = new THREE.CylinderGeometry(.07, .17, 3.1, 6); c.translate(0, 1.5, 0); c.rotateZ(k ? .42 : .08); c.rotateY(ry); tk.push(c); });
  [[0, 3.3, 0, 2.3], [1.5, 3, .9, 1.6], [-1.4, 3.05, -.7, 1.7], [.3, 3.7, -1, 1.4]].forEach(([x, y, z, w], k) => { const g3 = new THREE.IcosahedronGeometry(1, 1 + (Q.lv > 1 ? 1 : 0)), p3 = g3.attributes.position; for (let v = 0; v < p3.count; v++) { const a = p3.getX(v), b = p3.getY(v), c = p3.getZ(v), n = .82 + fbm(a * 3 + k * 5, c * 3 + b * 2, 3) * .42; p3.setXYZ(v, a * n * w + x, b * n * w * .26 + y, c * n * w + z); } g3.computeVertexNormals(); cr.push(g3); });
  const spots = []; for (let i = 0; spots.length < 80 && i < 3000; i++) { const nearR = i % 3, k = Math.floor(hash(i, 31) * NS), a = (24 + hash(i, 32) * 50) * (hash(i, 33) > .5 ? 1 : -1), x = nearR ? TP[k].x - TT[k].z * a : (hash(i, 34) - .5) * 900, z = nearR ? TP[k].z + TT[k].x * a : (hash(i, 35) - .5) * 900; if (free(x, z, 6.5) && !spots.some(o => Math.hypot(o[0] - x, o[1] - z) < 14)) spots.push([x, z, .85 + hash(i, 36) * .8, hash(i, 37) * 6]); }
  const plant = add => spots.forEach(([x, z, s, a]) => add(x, height(x, z) - .1, z, s, s, s, a));
  inst(mergeGeometries(tk), new THREE.MeshLambertMaterial({ color: 0x5a4030 }), 80, plant, 420, true, 1);
  inst(mergeGeometries(cr), new THREE.MeshLambertMaterial({ color: 0x66713a, flatShading: true }), 80, plant, 420, true);
  /* شجيرات رمث وغضا مدورة */
  const shr = []; for (let k = 0; k < 40; k++) { const b = blade(.038, .55 + hash(k, 71) * .5), t9 = hash(k, 72) * 1.25; b.translate(0, .3, 0); b.rotateZ(t9); b.rotateY(k * 2.4); shr.push(b); }
  inst(mergeGeometries(shr), new THREE.MeshLambertMaterial({ color: 0x7d7a42 }), 420, add => { for (let i = 0; i < 2600; i++) { const k = Math.floor(hash(i, 73) * NS), a = (hash(i, 74) - .5) * 190, x = TP[k].x - TT[k].z * a, z = TP[k].z + TT[k].x * a; if (!free(x, z, 2.6)) continue; const s = .8 + hash(i, 75) * 1.3; if (!add(x, height(x, z) - .05, z, s, s * .85, s, hash(i, 76) * 6)) break; } }, 210, true, .7);
  /* صخور متناثرة بعيد عن مسارات السيارات */
  const rkG = smooth(1, 2), rkP = rkG.attributes.position; for (let v = 0; v < rkP.count; v++) { const a = rkP.getX(v), b = rkP.getY(v), c = rkP.getZ(v), n = .7 + fbm(a * 1.7 + 4, c * 1.7 + b * 1.3, 4) * .7; rkP.setXYZ(v, a * n, b * n * .7, c * n); } rkG.computeVertexNormals();
  const rkM = new THREE.MeshLambertMaterial({ color: 0x9c6f4a });
  inst(rkG, rkM, 260, add => { for (let i = 0; i < 1500; i++) { const c = Math.floor(i / 5), k = Math.floor(hash(c, 51) * NS), a = (13 + hash(c, 52) * 45) * (hash(c, 53) > .5 ? 1 : -1), x = TP[k].x - TT[k].z * a + (hash(i, 54) - .5) * 5, z = TP[k].z + TT[k].x * a + (hash(i, 55) - .5) * 5; if (!free(x, z, 4.5)) continue; const s = .25 + Math.pow(hash(i, 56), 3) * 1.7; if (!add(x, height(x, z) + s * .1, z, s * 1.3, s, s, hash(i, 57) * 6)) break; } }, 260, true, 1);
  /* أرضية الغراز: آثار كفرات وحفر */
  const pc = LN.pos(-22, -4), pg2 = new THREE.PlaneGeometry(76, 76, 36, 36); pg2.rotateX(-Math.PI / 2); const pp = pg2.attributes.position;
  for (let k = 0; k < pp.count; k++) { const x = pp.getX(k) + pc.x, z = pp.getZ(k) + pc.z; pp.setY(k, height(x, z) + .06); pp.setX(k, x); pp.setZ(k, z); }
  pg2.computeVertexNormals();
  const pit = new THREE.Mesh(pg2, new THREE.MeshLambertMaterial({ map: pitTex(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 })); pit.receiveShadow = true; scene.add(pit);
  /* قمم الكثبان القريبة من الطريق: يطير منها الرمل مع الريح */
  const crests = []; for (let i = 0; i < NS; i += 9) for (let o = -110; o <= 110; o += 11) { const x = TP[i].x - TT[i].z * o + (hash(i, o) - .5) * 8, z = TP[i].z + TT[i].x * o, h0 = height(x, z); if (h0 - (height(x + WIND[0] * 7, z + WIND[1] * 7) + height(x - WIND[0] * 7, z - WIND[1] * 7)) / 2 > 1.5) crests.push(new THREE.Vector3(x, h0, z)); }
  return { terrain, SU, crests, veg: VG, vx: 1e9, vz: 0, va: 9 };
}
function signs(scene, goal, sur) {
  /* محطة كل ٥٠ كلم: لوحة سدو، وصندوق المفاجأة وفانوس جنبها */
  const grp = new THREE.Group(); grp.P = []; scene.add(grp);
  const wood = new THREE.MeshStandardMaterial({ color: 0x5b3d24, roughness: .95 }), box = new THREE.MeshStandardMaterial({ color: 0x8a5a30, roughness: .9 }), lamp = new THREE.MeshStandardMaterial({ color: 0xffd27a, emissive: 0xffa83a, emissiveIntensity: 1.4 });
  const qm = sur ? new THREE.MeshStandardMaterial({ map: bannerTex('؟', '#1b1a4b', 256, 256, 150), roughness: .8 }) : box;
  const add = (g, m, x, y, z) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
  for (let km = 50; km < goal; km += 50) {
    const i = Math.round(km / goal * NS), p = TP[i], t = TT[i], o9 = midOff(i / NS), x = p.x - t.z * o9, z = p.z + t.x * o9, st = new THREE.Group();
    st.position.set(x, height(x, z), z); st.lookAt(x - t.x * 20, st.position.y, z - t.z * 20);
    [-1.5, 1.5].forEach(k => st.add(add(new THREE.CylinderGeometry(.08, .1, 3.5, 8), wood, k, 1.75, 0)));
    const bm = new THREE.MeshStandardMaterial({ color: 0xb0b0b0, map: bannerTex(ar(km) + ' كلم', '#b5331d', 512, 256, 120), roughness: .8 });
    st.add(add(new THREE.BoxGeometry(3.2, 1.6, .08), [wood, wood, wood, wood, bm, bm], 0, 2.7, 0));
    const c1 = add(new THREE.BoxGeometry(1, 1, 1), qm, .75, .5, 1.1), c2 = add(new THREE.BoxGeometry(.75, .6, .7), box, -.45, .3, 1); c1.rotation.y = .3; c2.rotation.y = -.4; st.add(c1, c2, add(new THREE.CylinderGeometry(.13, .16, .36, 8), lamp, -.45, .78, 1));
    grp.add(st); grp.P.push([x, z]);
  }
  return grp;
}
/* بيوت شعر بأروقة سدو: للمخيم وللكراج */
let _ck; function campKit() {
  if (_ck) return _ck;
  const rugT = new THREE.CanvasTexture(cnv(512, 256, (g, w, h) => { g.fillStyle = '#8c1f24'; g.fillRect(0, 0, w, h); for (let k = 0; k < 4; k++) saduBand(g, 0, 14 + k * 64, w, 34, k % 2 ? '#8c1f24' : '#f4e6cf'); })); rugT.colorSpace = THREE.SRGBColorSpace; rugT.anisotropy = 8;
  return _ck = { wool: new THREE.MeshStandardMaterial({ color: 0x2a2320, roughness: 1, side: THREE.DoubleSide }), wood: new THREE.MeshStandardMaterial({ color: 0x6b4a2a, roughness: .9 }), lampM: new THREE.MeshStandardMaterial({ color: 0xffd27a, emissive: 0xffa83a, emissiveIntensity: 1.6 }), ropeM: new THREE.MeshStandardMaterial({ color: 0xd9c9a8, roughness: 1 }), rug: new THREE.MeshStandardMaterial({ map: rugT, roughness: 1 }) };
}
function tentMesh(W) {
  const K = campKit(), tent = new THREE.Group(), wall = new THREE.MeshStandardMaterial({ map: woolTex(Math.round(W / 3)), roughness: 1, side: THREE.DoubleSide }), side = new THREE.MeshStandardMaterial({ map: woolTex(2), roughness: 1, side: THREE.DoubleSide }), n = Math.round(W / 4.6);
  const put = (g, m, x, y, z, sh) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = !!sh; tent.add(o); return o; };
  const g = new THREE.PlaneGeometry(W + .8, 7.4, W * 2, 14), p = g.attributes.position;
  for (let k = 0; k < p.count; k++) { const x = p.getX(k), v = p.getY(k) / 3.7, peak = Math.abs(Math.cos(x / W * Math.PI * n)); p.setZ(k, 2.35 + (1 - Math.pow(Math.abs(v), 1.4)) * (1 + peak * .55) - .12 * Math.abs(v)); }
  g.computeVertexNormals(); g.rotateX(-Math.PI / 2); put(g, K.wool, 0, 0, 0, 1).receiveShadow = true;
  put(new THREE.PlaneGeometry(W, 2.4), wall, 0, 1.2, -3.4, 1);
  [-1, 1].forEach(sd => put(new THREE.PlaneGeometry(6.8, 2.4).rotateY(Math.PI / 2), side, sd * W / 2, 1.2, 0, 1));
  for (let k = 0; k <= n; k++) { const x = -W / 2 + k * W / n; put(new THREE.CylinderGeometry(.06, .07, 2.4, 6), K.wood, x, 1.2, 3.5, 1); put(new THREE.CylinderGeometry(.018, .018, 4, 4), K.ropeM, x, 1.15, 5).rotation.x = -.94; if (k < n) put(new THREE.CylinderGeometry(.12, .15, .32, 8), K.lampM, x + W / n / 2, 2.1, 2.6); }
  put(new THREE.PlaneGeometry(W - 1, 5.4).rotateX(-Math.PI / 2), K.rug, 0, .06, 0).receiveShadow = true;
  for (let k = 0; k < n * 2; k++) put(new THREE.BoxGeometry(1.5, .45, .7), new THREE.MeshStandardMaterial({ color: k % 2 ? 0x1b1a4b : 0xc8432b, roughness: 1 }), -W / 2 + (k + .5) * W / n / 2, .3, -2.6);
  return tent;
}
function fireMesh() {
  const fire = new THREE.Group(), flames = [];
  for (let k = 0; k < 5; k++) { const lg = new THREE.Mesh(new THREE.CylinderGeometry(.08, .1, 1.3, 6), new THREE.MeshStandardMaterial({ color: 0x3a2412 })); lg.rotation.z = Math.PI / 2; lg.rotation.y = k * Math.PI / 5; lg.position.y = .1; fire.add(lg); }
  for (let k = 0; k < 3; k++) { const fl = new THREE.Mesh(new THREE.ConeGeometry(.28 - k * .06, .9 - k * .2, 8), new THREE.MeshBasicMaterial({ color: [0xff7a1a, 0xffb020, 0xffe28a][k], transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false })); fl.position.y = .5; fire.add(fl); flames.push(fl); }
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(26, 26).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff7a22, map: dotTex(), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6 })); glow.position.y = .16; fire.add(glow);
  return { fire, flames, glow };
}
/* الكراج: السيارة على فرشة سدو قدام بيت الشعر، والليل والنجوم وراها */
function buildGarage(gscene) {
  const K = campKit(), lampG = new THREE.MeshStandardMaterial({ color: 0x5a2c08, emissive: 0xff8f24, emissiveIntensity: 1.5 });
  gscene.fog = new THREE.Fog(0x191734, 22, 95);
  nightDome(gscene).visible = true; const st = starsFx(gscene); st.s.visible = st.moon.visible = true; st.moon.position.set(-3000, 620, -300); st.moon.scale.set(420, 420, 1);
  /* رمل وكثبان حول المخيم */
  const g = new THREE.PlaneGeometry(190, 190, 150, 150).rotateX(-Math.PI / 2), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), d = Math.hypot(x, z), a = x * .6 + z * .8, f0 = a * .035 + fbm(x * .02 + 4, z * .02, 3) * 2.4, f = f0 - Math.floor(f0), rd = f < .7 ? sstep(0, .7, f) : 1 - sstep(.7, 1, f); p.setY(i, sstep(17, 46, d) * (rd * 7 + 1.5) + fbm(x * .3, z * .3, 2) * .22 * sstep(4, 7, d) - .1); }
  g.computeVertexNormals(); const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 22, u.getY(i) * 22);
  const nt = sandTex().clone(); nt.wrapS = nt.wrapT = THREE.RepeatWrapping; nt.repeat.set(1, 1); nt.needsUpdate = true;
  const sand = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x6a452f, roughness: 1, normalMap: nt, normalScale: new THREE.Vector2(.8, .8), envMapIntensity: .1 })); sand.receiveShadow = true; gscene.add(sand);
  /* فرشة سدو مدورة تحت السيارة */
  const mt = new THREE.CanvasTexture(cnv(1024, 1024, (c, w) => { const R0 = w / 2; c.translate(R0, R0); const disc = (r, f) => { c.beginPath(); c.arc(0, 0, r * R0, 0, 7); c.fillStyle = f; c.fill(); }, teeth = (r, h, n, f) => { c.fillStyle = f; for (let k = 0; k < n; k++) { c.save(); c.rotate(k / n * Math.PI * 2); const q = Math.PI * r * R0 / n; c.beginPath(); c.moveTo(-q, -r * R0); c.lineTo(q, -r * R0); c.lineTo(0, -(r + h) * R0); c.fill(); c.restore(); } };
    disc(1, '#f4e6cf'); teeth(.945, .05, 72, '#1b1a4b'); disc(.95, '#8c1f24'); teeth(.87, .055, 60, '#f4e6cf'); disc(.872, '#1b1a4b'); disc(.85, '#f2a93b'); disc(.835, '#8c1f24'); teeth(.66, .11, 40, '#f4e6cf'); teeth(.66, .07, 40, '#1b1a4b'); disc(.662, '#f4e6cf'); disc(.645, '#c8432b'); disc(.6, '#7a1a20'); teeth(.42, .1, 28, '#f2a93b'); disc(.422, '#1b1a4b'); disc(.4, '#7a1a20'); })); mt.colorSpace = THREE.SRGBColorSpace; mt.anisotropy = 8;
  const matt = new THREE.Mesh(new THREE.CylinderGeometry(4.3, 4.35, .1, 72), [new THREE.MeshStandardMaterial({ color: 0xf4e6cf, roughness: 1 }), new THREE.MeshStandardMaterial({ map: mt, roughness: 1, envMapIntensity: .25 }), K.wool]); matt.position.y = .07; matt.receiveShadow = true; gscene.add(matt);
  /* الكاميرا تطالع من زاوية ثابتة، فالمخيم كله وراء السيارة */
  const t1 = tentMesh(16); t1.position.set(-13.5, 0, -6.5); t1.rotation.y = 1.02; const t2 = tentMesh(11); t2.position.set(-4, 0, -19); t2.rotation.y = .35; gscene.add(t1, t2);
  const warm = (x, y, z, i, d) => { const l = new THREE.PointLight(0xffa04a, i, d, 1.7); l.position.set(x, y, z); gscene.add(l); return l; }; warm(-12.4, 2.4, -5.8, 34, 17); warm(-4, 2.4, -17.6, 26, 15);
  const F = fireMesh(); F.fire.position.set(-8.2, 0, 3.4); F.glow.material.opacity = .4; gscene.add(F.fire); F.light = warm(-8.2, 1.4, 3.4, 30, 26); /* المجلس في «أنت وحظك» يحتاج نور النار نفسه */
  /* فوانيس حول الفرشة */
  [.05, 1.15, 2.2, 3.1, 4.15, 5.2].forEach(a => { const x = Math.cos(a) * 5, z = Math.sin(a) * 5, b = new THREE.Mesh(new THREE.CylinderGeometry(.11, .14, .3, 10), lampG); b.position.set(x, .24, z); const c = new THREE.Mesh(new THREE.ConeGeometry(.15, .13, 10), K.wood); c.position.set(x, .46, z); gscene.add(b, c); });
  return F;
}
function buildCamp(scene) {
  const grp = new THREE.Group(), c = CAMP, y = TY[NS], t = TT[NS];
  grp.position.set(c.x + t.x * 22, y, c.z + t.z * 22); grp.rotation.y = Math.atan2(-t.z, t.x);
  const { wood, lampM } = campKit(), tentAt = (W, tx, tz, ry) => { const t9 = tentMesh(W); t9.position.set(tx, 0, tz); t9.rotation.y = ry; grp.add(t9); };
  tentAt(16, -3, -15, 0); tentAt(11, 14, -8, -1.1); tentAt(11, 13, 10, -2.1);
  /* بوابة المخيم: فوق الطريق، يدخل الفايز من تحتها */
  [-7.4, 7.4].forEach(z => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.16, .22, 7.4, 10), wood); p.position.set(-14, 3.7, z); p.castShadow = true; grp.add(p); const lm = new THREE.Mesh(new THREE.CylinderGeometry(.22, .28, .6, 8), lampM); lm.position.set(-14, 4.6, z * .93); grp.add(lm); });
  const bnM = new THREE.MeshStandardMaterial({ color: 0xa8a8a8, map: bannerTex('المخيم', '#b5331d', 1536, 192, 112), roughness: .8 });
  const ban = new THREE.Mesh(new THREE.BoxGeometry(.16, 1.9, 14.8), [bnM, bnM, wood, wood, wood, wood]); ban.position.set(-14, 6.3, 0); ban.castShadow = true; grp.add(ban);
  /* علم يرفرف */
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.08, .1, 11, 10), MAT.chrome); pole.position.set(4, 5.5, -10); grp.add(pole);
  const fg = new THREE.PlaneGeometry(3.2, 2, 16, 8); fg.translate(1.6, 0, 0);
  const flag = new THREE.Mesh(fg, new THREE.MeshStandardMaterial({ color: 0xc8432b, roughness: .8, side: THREE.DoubleSide })); flag.position.set(4.08, 9.8, -10); flag.castShadow = true; grp.add(flag);
  /* نار */
  const { fire, flames, glow } = fireMesh(); fire.position.set(2, 0, -3);
  grp.add(fire);
  /* صناديق وقرب */
  const crateM = new THREE.MeshStandardMaterial({ color: 0x8a6a3e, roughness: .9 });
  [[-2, -6], [-3, -5.6], [-2.4, -6.4]].forEach((p, i) => { const b = new THREE.Mesh(new THREE.BoxGeometry(1, .7, .8), crateM); b.position.set(p[0], .35 + (i === 2 ? .7 : 0), p[1]); b.rotation.y = i * .4; b.castShadow = true; grp.add(b); });
  scene.add(grp);
  return { flag, flames, glow, grp };
}

/* ========== جسيمات الرمل ========== */
/* نور المخيم: عمود ضو يبان من بعيد ويدلّ الضايعين */
function campBeam(scene) {
  const t = TT[NS], g = new THREE.CylinderGeometry(5.5, 1.1, 190, 28, 1, true); g.translate(0, 95, 0);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { k: { value: .4 } }, vertexShader: 'varying float h;varying float f;void main(){h=uv.y;vec4 p=modelViewMatrix*vec4(position,1.);f=abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz)));gl_Position=projectionMatrix*p;}', fragmentShader: 'uniform float k;varying float h;varying float f;void main(){gl_FragColor=vec4(1.,.9,.66,k*pow(f,1.6)*pow(1.-h,1.5));}' }));
  m.position.set(CAMP.x + t.x * 30, TY[NS] - 1, CAMP.z + t.z * 30); m.frustumCulled = false; scene.add(m); return m;
}
function particles(scene, NN, SC, COLr, OP, mx) {
  /* الحيّة بس تنحسب وتنرسل وتنرسم، وحجم الوحدة له حد عشان ما تغطي الشاشة وتثقّل */
  const N = NN || 900, g = new THREE.BufferGeometry(), p = new Float32Array(N * 3), a = new Float32Array(N), at = (n, A, z) => { const q = new THREE.BufferAttribute(A, z); q.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, q); return q; }, AP = at('position', p, 3), AA = at('alpha', a, 1);
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { map: { value: DOT() }, color: { value: new THREE.Color(COLr || 0xd9a36a) }, scale: { value: SC || 150 }, op: { value: OP || .75 }, mx: { value: mx || 240 }, res: PRES },
    vertexShader: 'attribute float alpha;varying float va;uniform float scale,mx,res;void main(){va=alpha;vec4 mv=modelViewMatrix*vec4(position,1.);float s=scale*(.35+ (1.-alpha)*.9)/-mv.z;va*=smoothstep(.6,3.,-mv.z);gl_PointSize=min(s,mx)*res;gl_Position=projectionMatrix*mv;}',
    fragmentShader: 'uniform sampler2D map;uniform vec3 color;uniform float op;varying float va;void main(){float t=texture2D(map,gl_PointCoord).a*va*op;if(t<.004)discard;gl_FragColor=vec4(color,t);}' });
  const pts = new THREE.Points(g, mat); pts.frustumCulled = false; pts.visible = false; scene.add(pts); g.setDrawRange(0, 0);
  const P = []; for (let i = 0; i < N; i++) P.push({ x: 0, y: -999, z: 0, vx: 0, vy: 0, vz: 0, life: 0, max: 1 });
  let n = 0, k = 0;
  return {
    emit(x, y, z, vx, vy, vz, spread, c, life) { for (let i = 0; i < c; i++) { let q; if (n < N) q = P[n++]; else q = P[k = (k + 1) % N]; q.x = x; q.y = y; q.z = z; q.vx = vx + (Math.random() - .5) * spread; q.vy = vy + Math.random() * spread * .6; q.vz = vz + (Math.random() - .5) * spread; q.life = q.max = life * (.6 + Math.random() * .6); } },
    step(dt) {
      if (!n) { if (pts.visible) pts.visible = false; return; } const d = Math.exp(-dt * .9);
      for (let i = 0; i < n; i++) { const q = P[i]; q.life -= dt; if (q.life <= 0) { n--; P[i] = P[n]; P[n] = q; i--; continue; } q.vy -= 3.2 * dt; q.vx *= d; q.vz *= d; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; a[i] = q.life / q.max; p[i * 3] = q.x; p[i * 3 + 1] = q.y; p[i * 3 + 2] = q.z; }
      pts.visible = n > 0; g.setDrawRange(0, n); AP.clearUpdateRanges(); AA.clearUpdateRanges(); AP.addUpdateRange(0, n * 3); AA.addUpdateRange(0, n); AP.needsUpdate = AA.needsUpdate = true;
    },
    mat, count: () => n
  };
}
let _dot; function DOT() { return _dot || (_dot = dotTex()); } const PRES = { value: 1 };
function rainFx(scene) {
  const N = [1500, 2600, 4200][Q.lv], g = new THREE.BufferGeometry(), p = new Float32Array(N * 6), e = new Float32Array(N * 2);
  for (let i = 0; i < N; i++) { const x = (Math.random() - .5) * 120, y = Math.random() * 60, z = (Math.random() - .5) * 120; p.set([x, y, z, x, y, z], i * 6); e[i * 2 + 1] = 1; }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('e', new THREE.BufferAttribute(e, 1));
  const m = new THREE.LineSegments(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, c: { value: new THREE.Vector3() } }, vertexShader: 'attribute float e;uniform float t;uniform vec3 c;void main(){vec3 p=position;p.y=mod(p.y-t*42.,60.)-24.;p.x=mod(p.x-c.x+60.,120.)-60.;p.z=mod(p.z-c.z+60.,120.)-60.;p+=c;p.y-=e*1.2;p.x-=e*.22;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}', fragmentShader: 'void main(){gl_FragColor=vec4(.76,.82,.89,.42);}' })); m.visible = false; m.frustumCulled = false; scene.add(m);
  return { m, step(dt, c) { if (!m.visible) return; m.material.uniforms.t.value = (m.material.uniforms.t.value + dt) % 600; m.material.uniforms.c.value.copy(c); } };
}
function nightDome(scene) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(4600, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 d;void main(){float h=clamp(normalize(d).y,0.,1.);vec3 c=mix(vec3(.075,.07,.19),vec3(.035,.045,.16),smoothstep(0.,.32,h));c=mix(c,vec3(.01,.013,.06),smoothstep(.25,.9,h));c+=vec3(.12,.06,.05)*exp(-h*16.);gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}' }));
  m.renderOrder = -2; m.visible = false; scene.add(m); return m;
}
/* غيوم خفيفة ممدودة تاخذ لون الشمس */
function cloudDome(scene) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(4400, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.ShaderMaterial({ side: THREE.BackSide, transparent: true, depthWrite: false, uniforms: { c: { value: new THREE.Color(0xffffff) }, t: { value: 0 } }, vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 d;uniform vec3 c;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.1+3.7;a*=.5;}return s;}void main(){vec3 e=normalize(d);vec2 p=e.xz/(e.y+.09);float f=fb(vec2(p.x*.55+t*.004,p.y*1.7)+fb(p*.8)*.9);float a=smoothstep(.46,.8,f)*smoothstep(.03,.16,e.y)*(1.-.45*smoothstep(.4,1.,e.y));gl_FragColor=vec4(c,a*.75);\n#include <colorspace_fragment>\n}' }));
  m.renderOrder = -1; scene.add(m); return m;
}
let _cg; function coneGrad() { return _cg || (_cg = new THREE.CanvasTexture(cnv(4, 128, (g, w, h) => { const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, '#fff'); l.addColorStop(.5, '#444'); l.addColorStop(1, '#000'); g.fillStyle = l; g.fillRect(0, 0, w, h); }))); }
function starsFx(scene) {
  const N = 2500, g = new THREE.BufferGeometry(), p = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { const u = Math.random(), v = Math.random() * .48 + .02, th = u * Math.PI * 2, ph = Math.acos(1 - v); p.set([Math.sin(ph) * Math.cos(th) * 4000, Math.cos(ph) * 4000, Math.sin(ph) * Math.sin(th) * 4000], i * 3); }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const s = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 2.8, sizeAttenuation: false, transparent: true, opacity: .9, fog: false })); s.visible = false; scene.add(s);
  const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: (() => { const c = cnv(256, 256, (g2) => { const r = g2.createRadialGradient(128, 128, 30, 128, 128, 128); r.addColorStop(0, 'rgba(255,250,230,1)'); r.addColorStop(.28, 'rgba(255,248,225,1)'); r.addColorStop(.32, 'rgba(200,215,255,.35)'); r.addColorStop(1, 'rgba(120,140,220,0)'); g2.fillStyle = r; g2.fillRect(0, 0, 256, 256); g2.fillStyle = 'rgba(200,195,175,.5)'; [[110, 110, 9], [150, 135, 6], [125, 150, 5]].forEach(c2 => { g2.beginPath(); g2.arc(c2[0], c2[1], c2[2], 0, 7); g2.fill(); }); }); return new THREE.CanvasTexture(c); })(), fog: false, depthWrite: false }));
  moon.scale.set(520, 520, 1); moon.position.set(-1500, 1300, -2400); moon.visible = false; scene.add(moon);
  return { s, moon };
}

/* ========== المحرك ========== */
function mount(host) {
  if (R) { clearTimeout(R.bye); if (R.host !== host) { host.appendChild(R.renderer.domElement); host.appendChild(R.labels); R.host = host; } if (R.paused) { R.paused = false; R.snap = 1; } return R; }
  Q.gpu();
  const renderer = new THREE.WebGLRenderer({ antialias: Q.lv > 0 || (window.devicePixelRatio || 1) < 1.5, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .62;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  host.appendChild(renderer.domElement);
  const labels = el('div', 'nj3l', host);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(48, 1, .3, 6000);
  baseMats();
  const sky = new Sky(); sky.scale.setScalar(5000); scene.add(sky);
  const su = sky.material.uniforms; su.turbidity.value = 6; su.rayleigh.value = 1.6; su.mieCoefficient.value = .004; su.mieDirectionalG.value = .86;
  const hemi = new THREE.HemisphereLight(0xcfe3ff, 0xc08a55, .75); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d6, 3.2); sun.castShadow = true;
  sun.shadow.camera.near = 1; sun.shadow.camera.far = 600; sun.shadow.bias = -.0004; sun.shadow.normalBias = .04; sun.shadow.autoUpdate = false; sun.shadow.needsUpdate = true;
  scene.add(sun); scene.add(sun.target);
  /* كشّاف واحد بس للسيارة اللي نتابعها. الباقي نورهم مخروط ضو خفيف */
  const lamp = new THREE.SpotLight(0xfff1c8, 0, 70, .42, .55, 1.3); scene.add(lamp, lamp.target);
  scene.fog = new THREE.FogExp2(0xe9d4b2, .0014);
  const world = buildWorld(scene), camp = buildCamp(scene);
  /* العالم مطفي وما يعكس السما، عشان تبان ألوانه (السيارات لها لمعتها) */
  scene.traverse(o => { if (o.isMesh && o.material) [].concat(o.material).forEach(m => { if (m.isMeshStandardMaterial && m !== MAT.chrome) m.envMapIntensity = .3; }); });
  const k9 = [.45, .7, 1][Q.lv], parts = particles(scene, Math.round(1100 * k9), 230, 0xe6b27c, .85, 60), dust = particles(scene, Math.round(700 * k9), 1500, 0xf3dbb6, .5, [120, 190, 260][Q.lv]), rain = rainFx(scene), stars = starsFx(scene), dome = nightDome(scene), conf = [0xc8432b, 0xf2a93b, 0xf4e6cf, 0x1f7a6d].map(c => particles(scene, 160, 260, c, 1, 90));
  const pmrem = new THREE.PMREMGenerator(renderer);
  R = { host, renderer, labels, scene, camera, sky, su, hemi, sun, lamp, world, camp, parts, dust, rain, stars, dome, clouds: cloudDome(scene), conf, flare: particles(scene, 140, 2100, 0xe8502a, .6, [110, 170, 230][Q.lv]), beam: campBeam(scene), spin: particles(scene, Math.round(420 * k9), 1500, 0xe8bd86, .2, [120, 200, 280][Q.lv]), stormT: 0, near: [], nearT: 0, pmrem, envs: {}, gscene: null, cars: [], state: null, env: '', camPos: new THREE.Vector3(300, 120, 380), camLook: new THREE.Vector3(0, 0, 0), t: 0, last: performance.now(), signGoal: 0, signs: null, gcar: null, gkey: '', moving: -1, moveUntil: 0, paused: false, W: 1, H: 1, shT: 0, act: 0 };
  const ro = new ResizeObserver(() => resize()); ro.observe(host); R.ro = ro; look();
  R.drive = makeDrive(R, { LN, height, TL, sfx, say }); R.star = R.drive.star; R.camOn = i => R.cam.on(i); R.inView = (x, z) => R.cam.inView(x, z);
  R.cam = makeCam(R, { height, LN, TL, TT, TY, NS, CTR, el, esc, sideView });
  R.tv = makeTV(R, { height, TP, TT, TY, NS, TL, sfx, ar, esc, el });
  R.life = makeLife(R, { height, TP, TT, NS });
  setEnv('day'); Q.on = look;
  /* لو كرت الشاشة علّق أو انسحب من المتصفح: نرجّع المشهد لحاله، ولو ما رجع ننتقل للعرض المبسّط بدل ما تجمد الشاشة */
  const cv = renderer.domElement, r0 = R; cv.addEventListener('webglcontextlost', e => { e.preventDefault(); if (R !== r0) return; r0.lost = setTimeout(() => window.dispatchEvent(new Event('njlost')), 7000); if (Q.mode === 'auto' && Q.lv > 0) { Q.lv = 0; try { localStorage.setItem('njQa', '0'); } catch (x) { } } });
  cv.addEventListener('webglcontextrestored', () => { if (R !== r0) return; clearTimeout(r0.lost); r0.lost = 0; r0.envs = {}; r0.env = ''; look(); if (r0.state) setState(r0.state); });
  /* تجهيز الرسم بدون ما تعلّق الصفحة، وبعدها يبدأ المشهد */
  R.hold = 1; const ld = el('div', 'nj3load', host); ld.innerHTML = '<div class="njspin"></div><b>نجهّز البر…</b>'; const t0 = performance.now(), free = () => { if (R === r0) r0.hold = 0; ld.classList.add('off'); setTimeout(() => ld.remove(), 700); }, ready = () => { if (R !== r0) return ld.remove(); const S = r0.state, w = S && S.mode === 'race' && r0.cars.some(c => !c.obj.userData.lo); if (w && performance.now() - t0 < 12000) return setTimeout(ready, 120); r0.life.warm(); let d = 0; const go = () => { if (d) return; d = 1; try { warm(r0); } catch (e) { console.warn('warm', e.message); } free(); setTimeout(() => { if (R === r0 && !R.gscene && R.state && R.state.mode === 'title' && !R.paused) try { garage(); renderer.compileAsync(R.gscene, camera).catch(() => { }).then(() => primeCar(r0)); } catch (e) { } }, 700); }; setTimeout(go, 6000); try { renderer.compileAsync(scene, camera).then(go, go); } catch (e) { go(); } }; setTimeout(ready, 60);
  const loop = () => {
    r0.raf = requestAnimationFrame(loop); const now = performance.now(); if (R.paused || document.hidden || R.hold || R.lost) { R.last = now; return; }
    /* والمشهد هادي تكفي ٣٠ لقطة بالثانية، فيرتاح الجهاز وما يسخن */
    const calm = R.act <= 0 && !R.free && R.state && R.state.mode !== 'garage'; if (calm && now - R.last < 31) return; const dt = Math.min(.1, (now - R.last) / 1000); R.last = now; tick(dt); if (Q.tune(dt, calm)) look();
  };
  loop();
  return R;
}
/* وشاشة التحميل ظاهرة: نرسم كل شي مرة وحدة بمربع صغير، فتروح الصور والأشكال لكرت الشاشة قبل اللعب وما تعلّق لحظة ظهورها */
function warm(r) {
  const e0 = r.env; if (r.state && r.state.mode !== 'garage') { ['day0', 'day1', 'day2', 'day3', 'night', 'rain'].forEach(k => setEnv(k)); r.env = ''; const S = r.state; setEnv(S.night ? 'night' : S.rain ? 'rain' : 'day' + (S.mode === 'title' || S.mode === 'end' ? 3 : S.hr == null ? 2 : S.hr)); }
  const L = []; r.scene.traverse(o => { L.push([o, o.visible, o.frustumCulled]); o.visible = true; o.frustumCulled = false; }); r.renderer.setScissorTest(true); r.renderer.setScissor(0, 0, 8, 8); r.renderer.setViewport(0, 0, 8, 8); try { r.renderer.render(r.scene, r.camera); } finally { L.forEach(([o, v, f]) => { o.visible = v; o.frustumCulled = f; }); r.renderer.setScissorTest(false); resize(); }
}
/* والمقدم يقرأ شاشة البداية: نجهّز رسم السيارات على جنب، فما تعلّق أول ما يفتح الكراج ولا أول الرحلة */
function primeCar(r) {
  const M = MODELS[0]; loadCar(M).then(() => {
    if (R !== r || !carReady(M) || !r.state || r.state.mode !== 'title') return; const o = makeCar(0, '#ffffff'), G = o.userData; if (!G.lo) return dropCar(o); { const t = makeTrail(r.scene), p = r.camera.position; for (let k = 0; k < 6; k++) t.step(p.x + k * .6, p.z, .7); r.primeT = t; } o.traverse(q => { q.visible = true; }); const LM = G.lo.material; G.lo.material = G.loM; { const b = new THREE.BoxGeometry(.05, .05, .05); Object.values(MAT).forEach(m => { if (m && m.isMaterial) { const q = new THREE.Mesh(b, m); q.receiveShadow = true; o.add(q); } }); }
    const mini = sc => { sc.add(o); o.position.copy(r.camera.position).add(r.camera.getWorldDirection(new THREE.Vector3()).multiplyScalar(9)); r.renderer.setScissorTest(true); r.renderer.setScissor(0, 0, 4, 4); r.renderer.setViewport(0, 0, 4, 4); r.sun.shadow.needsUpdate = true; try { r.renderer.render(sc, r.camera); } catch (e) { } r.renderer.setScissorTest(false); resize(); sc.remove(o); };
    Promise.all([r.renderer.compileAsync(o, r.camera, r.scene), r.renderer.compileAsync(r.primeT.m, r.camera, r.scene)]).then(() => R === r && r.gscene ? r.renderer.compileAsync(o, r.camera, r.gscene) : 0).then(() => { if (R === r && r.state.mode === 'title') { mini(r.scene); G.lo.material = LM; mini(r.scene); if (r.gscene) mini(r.gscene); } /* نخليها محفوظة عشان ما ينمسح اللي جهّزناه */ r.prime = o; r.primeT.m.visible = false; }).catch(() => { });
  }).catch(() => { });
}
/* يطبّق مستوى الرسم: الدقة والظل وتفاصيل الرمل */
function look() {
  if (!R) return; const s = R.sun.shadow, sz = [1024, 1024, 2048][Q.lv], b = [30, 40, 56][Q.lv]; if (s.mapSize.x !== sz) { s.mapSize.set(sz, sz); if (s.map) { s.map.dispose(); s.map = null; } }
  Object.assign(s.camera, { left: -b, right: b, top: b, bottom: -b }); s.camera.updateProjectionMatrix(); s.needsUpdate = true; R.world.terrain.look(Q.lv); R.world.vx = 1e9; resize();
}
function resize() { if (!R) return; const w = R.host.clientWidth || innerWidth, h = R.host.clientHeight || innerHeight; R.W = w; R.H = h; const d = Math.max(.5, Q.maxDpr() * Q.dpr); if (R.renderer.getPixelRatio() !== d) R.renderer.setPixelRatio(d); R.renderer.setSize(w, h, false); PRES.value = h * d / 700; R.renderer.domElement.style.width = '100%'; R.renderer.domElement.style.height = '100%'; R.camera.clearViewOffset(); R.camera.aspect = w / h; R.camera.updateProjectionMatrix(); }
/* شريط صغير يشرح وش يصير الحين: خطوات الفزعة وضغط الكفرات */
function say(o) {
  const k = o ? (o.t || o.n + '|' + (o.psi == null ? '' : Math.round(o.psi))) : ''; if (R.sk === k) return; R.sk = k; if (!R.cap) R.cap = el('div', 'nj3cap', R.host); const c = R.cap; c.classList.toggle('on', !!o); if (!o) return;
  if (o.t) c.innerHTML = '<b>' + esc(o.t) + '</b>'; else c.innerHTML = o.st.map((x, i) => '<i class="' + (i < o.n ? 'ok' : i === o.n ? 'on' : '') + '">' + (i < o.n ? '✓ ' : '') + esc(x) + (i === 0 && i === o.n && o.psi != null ? ' <u>' + ar(Math.round(o.psi)) + '</u>' : '') + '</i>').join('');
}
function setEnv(kind) {
  if (R.env === kind) return; const kd = kind; R.env = kind;
  const { su, sun, hemi, scene, renderer, sky, stars } = R; R.sun.shadow.needsUpdate = true;
  let el2 = 32, az = 210;
  const hr = kind.indexOf('day') === 0 ? +(kind.charAt(3) || 2) : -1; if (hr >= 0) kind = 'day';
  if (kind === 'day') { el2 = 21; su.turbidity.value = 1.6; su.rayleigh.value = 2.1; su.mieCoefficient.value = .003; sun.color.set(0xffd29a); sun.intensity = 2.5; hemi.color.set(0x9cc3f2); hemi.groundColor.set(0x9a5f35); hemi.intensity = .4; scene.fog.color.set(0xdcb98c); scene.fog.density = .0009; renderer.toneMappingExposure = .62; sky.visible = true;
    /* الشروق والضحى والعصر والغروب: كل جولة ولها ضوها */
    const H = [[15, 128, 2.6, 2.6, 0xffc79a, 2.4, 0xb9b4e6, .6, 0xe9b595, .0012], [36, 165, 1.4, 1.9, 0xffe9c8, 2.35, 0x9cc3f2, .45, 0xdcc6a4, .0008], null, [13, 246, 4.5, 3, 0xffa869, 2.6, 0xa99ad8, .65, 0xe08f62, .0013]][hr];
    if (H) { el2 = H[0]; az = H[1]; su.turbidity.value = H[2]; su.rayleigh.value = H[3]; sun.color.set(H[4]); sun.intensity = H[5]; hemi.color.set(H[6]); hemi.intensity = H[7]; scene.fog.color.set(H[8]); scene.fog.density = H[9]; } }
  R.clouds.visible = kind === 'day'; if (kind === 'day') R.clouds.material.uniforms.c.value.set([0xffc9a6, 0xffffff, 0xfff2dc, 0xff9f78][hr]);
  if (kind === 'rain') { el2 = 25; su.turbidity.value = 20; su.rayleigh.value = .2; su.mieCoefficient.value = .05; sun.color.set(0xd6dce4); sun.intensity = 1.15; hemi.color.set(0xb4c0cc); hemi.groundColor.set(0x6e5a48); hemi.intensity = .8; scene.fog.color.set(0x8e979f); scene.fog.density = .0045; renderer.toneMappingExposure = .45; sky.visible = true; }
  if (kind === 'night') { el2 = 34; az = 40; sun.color.set(0xb4c6ff); sun.intensity = 2.3; hemi.color.set(0x7c8fd6); hemi.groundColor.set(0x3a3a50); hemi.intensity = 1.25; scene.fog.color.set(0x1f2040); scene.fog.density = .0016; renderer.toneMappingExposure = 1.0; sky.visible = false; }
  const ph = THREE.MathUtils.degToRad(90 - el2), th = THREE.MathUtils.degToRad(az), sp = new THREE.Vector3().setFromSphericalCoords(1, ph, th);
  su.sunPosition.value.copy(sp); R.sunDir = sp.clone();
  scene.background = null; R.dome.visible = kind === 'night';
  stars.s.visible = stars.moon.visible = kind === 'night';
  R.rain.m.visible = kind === 'rain';
  /* انعكاسات البيئة: كل ضو ينحسب مرة وحدة ويبقى جاهز */
  if (!R.envs[kd]) {
    const es = new THREE.Scene(); let s2 = null;
    if (kind === 'night') { es.background = new THREE.Color(0x2c3666); } else if (kind === 'rain') { es.background = new THREE.Color(0x5d656d); } else { s2 = new Sky(); s2.scale.setScalar(1000); Object.keys(su).forEach(k => { if (s2.material.uniforms[k]) s2.material.uniforms[k].value = su[k].value; }); es.add(s2); }
    R.envs[kd] = R.pmrem.fromScene(es, 0).texture; if (s2) { s2.geometry.dispose(); s2.material.dispose(); }
  }
  setCarEnv(R.envs[kd], kind === 'day' ? .5 : 1);
  { /* ضو السما على الرمل: قيمة جاهزة لكل وقت بدل حساب الانعكاس لكل نقطة */ const Y = { night: [.37, .52, 1.5, .1, .1, .2], rain: [.74, .9, 1.2, .25, .17, .13] }[kind] || [[4.4, 4.5, 6.2, 2.4, 1, .4], [6.4, 8.4, 12, 5, 2.2, .9], [4.2, 6, 8.8, 3.6, 1.5, .5], [3.4, 3.7, 5.4, 2, .9, .4]][hr < 0 ? 2 : hr]; hemi.intensity = .5; hemi.color.setRGB(Y[0], Y[1], Y[2]); hemi.groundColor.setRGB(Y[3], Y[4], Y[5]); const V = { night: null, rain: [2.2, 2.4, 2.9] }[kind]; const D9 = V || (kind === 'day' && [[12, 9.6, 9.6], [14, 16, 20.5], [11.5, 14.5, 18.5], [10.5, 8.8, 8.8]][hr < 0 ? 2 : hr]); if (D9) { sun.color.setRGB(D9[0], D9[1], D9[2]); sun.intensity = 1; } }
  R.fogB = scene.fog.density; R.fogC = scene.fog.color.clone(); R.world.SU.uGl.value = kind === 'day' ? (hr === 0 ? .12 : .38) : kind === 'night' ? .35 : 0; R.world.SU.uWind.value = kind === 'rain' ? .15 : kind === 'night' ? .5 : 1;
  R.world.terrain.material.normalScale.setScalar(hr === 0 || hr === 3 ? .5 : .85);
  MAT.tailR.emissiveIntensity = kind === 'night' ? 2.2 : .35;
}
function placeCar(car, x, z, yaw, sink) {
  const M = car.userData.M, fx = Math.cos(yaw), fz = -Math.sin(yaw), lx = -fz, lz = fx, hw = M.W / 2, hb = (M.wx[1] - M.wx[0]) / 2;
  const hF = height(x + fx * hb, z + fz * hb), hB = height(x - fx * hb, z - fz * hb), hL = height(x + lx * hw, z + lz * hw), hR = height(x - lx * hw, z - lz * hw);
  car.position.set(x, Math.max((hF + hB + hL + hR) / 4, height(x, z) - .14) - (sink || 0), z);
  car.rotation.set(Math.atan2(hR - hL, M.W) * .9, yaw, Math.atan2(hF - hB, hb * 2), 'YZX');
}
function dropR(c) { R.scene.remove(c.obj); dropCar(c.obj); if (c.tr) c.tr.drop(); c.lab.remove(); if (c.pop) c.pop.d.remove(); }
function syncCars(first) {
  const S = R.state, T = S.teams;
  while (R.cars.length > T.length) dropR(R.cars.pop());
  T.forEach((tm, i) => {
    let c = R.cars[i]; const key = tm.model + '|' + tm.paint;
    if (!c || c.key !== key) {
      if (c) dropR(c); const obj = makeCar(tm.model, tm.paint, i); R.scene.add(obj);
      c = R.cars[i] = { obj, key, slot: i, fresh: 1, lab: el('div', 'nj3lab', R.labels), x: 0, z: 0, yaw: 0, s: 0, o: 0, v: 0, acc: 0, lat: 0, st: 0, df: tm.frac, tf: tm.frac, sink: 0, sinkT: 0, psi: 35, drop: 0, slip: 0, rock: 0, todo: [], fin: 0, bp: 0, br: 0, vp: 0, vr: 0 };
      c.lab.innerHTML = '<b></b><span></span>'; const M = MODELS[tm.model] || MODELS[0]; if (!carReady(M)) loadCar(M).then(() => { R && (R.sun.shadow.needsUpdate = true); });
    }
    const b = c.lab.firstChild, s = c.lab.lastChild, w = tm.out ? '💧 انقطع الماء' : tm.stuck === 'sand' ? '🏜️ مغرزة' : tm.stuck === 'rope' ? '🪢 مغرزة' : ar(Math.round(tm.km)) + ' كم'; b.style.setProperty('--c', tm.col); if (b.textContent !== tm.name) b.textContent = tm.name; if (s.textContent !== w) s.textContent = w;
    c.lab.classList.toggle('cur', S.focus === i); c.lab.classList.toggle('out', !!tm.out);
  });
  R.drive.sync(S, first);
}
function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]); }
function ar(n) { return String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]); }
const STC = new THREE.Color(0xc98f55), tmpV = new THREE.Vector3(), tmpD = new THREE.Vector3();
/* لحظة الوصول يقدر المشهد يبطّي الوقت */
function tick(dt) { R.tv.step(dt); const q = dt * R.ts; R.t += q; frame(q); }
/* حركة جسم السيارة على نوابضها: ينزل مقدمها وهي تهدي ويرتفع وهي تسحب، ويميل باللفة، وكل ما نقص الهوا صارت أنعم */
function carBody(c, i, dt, tm) {
  const o = c.obj, u = o.userData, moving = c.v > .05, soft = 1 - (c.psi - 15) / 20; if (c.rock) { c.vx = Math.cos(c.yaw) * c.rock; c.vz = -Math.sin(c.yaw) * c.rock; } else c.vx = c.vz = 0;
  placeCar(o, c.x + c.vx, c.z + c.vz, c.yaw, c.sink + (c.drop || 0)); const gy = o.position.y, gx = o.rotation.x, gz = o.rotation.z;
  if (c.y == null) { c.y = gy; c.vy = 0; c.rx = gx; c.rz = gz; c.air = 0; } else if (moving) { c.vy -= 22 * dt; c.y += c.vy * dt; if (c.y <= gy) { if (c.air > .2) c.land = 1; c.air = 0; c.vy = Math.min(2.6, Math.max(-9, (gy - c.gy) / Math.max(.004, dt))); c.y = gy; } else if (c.y - gy > .12) c.air += dt; else c.air = 0; } else { c.y += (gy - c.y) * (1 - Math.exp(-dt * 12)); c.vy = 0; c.air = 0; }
  c.gy = gy; const k = 1 - Math.exp(-dt * (moving ? 9 : 14)); c.rx += (gx - c.rx) * k; c.rz += (gz - c.rz) * k; o.position.y = c.y; o.rotation.x = c.rx; o.rotation.z = c.rz;
  if (c.sink > .02) { o.rotation.z += c.sink * .2; o.rotation.x += c.sink * .11 * (i % 2 ? 1 : -1); }
  /* الهيكل على النوابض */
  const pT = Math.max(-.05, Math.min(.05, c.acc * .017)) + (c.slip > 8 ? Math.sin(R.t * 31) * .006 : 0), rT = Math.max(-.05, Math.min(.05, c.lat * .011 * (c.st > 0 ? 1 : -1))), h = Math.min(dt, .034); c.vp += (-70 * (c.bp - pT) - 9 * c.vp) * h; c.bp += c.vp * h; c.vr += (-70 * (c.br - rT) - 9 * c.vr) * h; c.br += c.vr * h; c.land = Math.max(0, (c.land || 0) - dt * 2.6);
  const w = Math.min(1, c.v / 9) * (1 - .5 * soft); u.body.rotation.z = c.bp + Math.sin(R.t * 4.1 + i * 2) * .008 * w; u.body.rotation.x = c.br + Math.sin(R.t * 3.3 + i) * .011 * w; u.body.position.y = Math.sin(R.t * 5.3 + i) * .02 * w + (c.slip > 8 ? Math.sin(R.t * 40) * .012 : 0) - Math.sin(c.land * Math.PI) * .09;
  const gw = u.body.userData.gw; if (gw) gw.forEach(q => { q.sp.rotation.z -= (c.v / q.R * (c.rev || 1) + (q.front ? c.slip * .35 : c.slip)) * dt; if (q.front) q.st.rotation.y = c.st + (c.slip > 8 ? Math.sin(R.t * 2.6) * .22 : 0); });
  const mv = c.sink > .05; if (mv && !u.mounds.visible) { sandCol(c.x, c.z); u.berm.material.color.setRGB(_sc[0] * 1.03, _sc[1] * 1.03, _sc[2] * 1.03); } u.mounds.visible = mv; if (mv) { u.mounds.position.set(-c.rock, c.sink * .95 + (c.drop || 0), 0); u.berm.scale.set(1, Math.max(.01, c.sink / .5), 1); u.kit.visible = tm.stuck === 'rope' || !!(c.todo[0] && (c.todo[0].k === 'self' || c.todo[0].k === 'tow')); u.mounds.children.forEach(o9 => { if (o9.name === 'dig') o9.visible = c.sink > .24; }); }
}
const lampG = () => { const g = new THREE.ConeGeometry(4.5, 22, 20, 1, true); g.translate(0, -11, 0); g.rotateZ(Math.PI / 2); return g; };
let _lg, _lm; function lampCone(ud) { const m = new THREE.Mesh(_lg || (_lg = lampG()), _lm || (_lm = new THREE.MeshBasicMaterial({ color: 0xfff3c2, transparent: true, opacity: .16, map: coneGrad(), blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }))); m.position.set(ud.front, .95, 0); return m; }
function sound(dt, S, n) {
  const f = R.cars[n], sc = R.drive.scene(), h = sc && sc.by != null && sc.by >= 0 ? R.cars[sc.by] : null, race = S.mode === 'race' || S.mode === 'end'; let c = f; if (h && h.help && h.v + h.slip > (f ? f.v + f.slip : 0)) c = h; const d = c ? Math.hypot(R.camera.position.x - c.x, R.camera.position.z - c.z) : 99, near = S.mode === 'garage' ? 0 : Math.max(0, 1 - Math.hypot(R.camera.position.x - CAMP.x, R.camera.position.z - CAMP.z) / 90);
  audioFrame(dt, { env: S.night ? 'night' : S.rain ? 'rain' : 'day', storm: S.mode === 'garage' ? 0 : Math.min(1, R.stormT / 2), mode: S.mode, t: R.t, title: S.mode === 'title', campNear: near, car: race && c ? { v: c.v, acc: c.acc, up: Math.sin(c.rz || 0), slip: c.slip, k: Math.max(.25, Math.min(1, 16 / Math.max(16, d))), id: (S.teams[c.slot] || {}).model || 0, on: c.v > .1 || c.slip > 1 || (sc && (sc.i === c.slot || h === c)) } : null });
}
function frame(dt) {
  const S = R.state; if (!S) { R.renderer.render(R.scene, R.camera); return; }
  if (S.mode === 'garage') { try { sound(dt, S, 0); } catch (e) { } return garageFrame(dt); }
  const night = S.night, T = S.teams, cam = R.camera, race = S.mode !== 'title';
  if (race) { const n = Math.max(1, Math.ceil(dt / .034)); for (let k = 0; k < n; k++) R.drive.step(dt / n); }
  const st = race ? R.star() : -1, fi = S.mode === 'end' && S.win >= 0 ? S.win : st >= 0 ? st : S.focus; if (st >= 0) { R.moving = st; R.moveUntil = R.t + .3; }
  R.act = st >= 0 || R.cars.some(c => c.v > .05) || R.stormT > 0 || S.mode === 'end' ? 1.6 : R.act - dt; if (R.lf !== S.focus) { R.lf = S.focus; R.act = 2.5; }
  try { sound(dt, S, fi); } catch (e) { }
  const cp = cam.position, FX = [.4, .7, 1][Q.lv];
  R.cars.forEach((c, i) => {
    const tm = T[i]; if (!tm) return; c.rev = c.help && c.help.ph === 1 ? 1 : 1; carBody(c, i, dt, tm);
    const ud = c.obj.userData, yaw = c.yaw, fx = Math.cos(yaw), fz = -Math.sin(yaw), rx = ud.M.wx[0], x = c.x, z = c.z, dc = Math.hypot(cp.x - x, cp.z - z), moving = c.v > .25;
    lod(c.obj, i === fi || c.help || dc < [16, 42, 85][Q.lv]);
    if (!c.tr && moving) c.tr = makeTrail(R.scene); if (c.tr) { if (moving && c.air < .05) c.tr.step(x + fx * rx, z + fz * rx, ud.M.W * .41 + (15 - Math.min(35, c.psi)) * -.0008); else if (c.air >= .05) c.tr.lift(); }
    if (moving && c.air < .05 && dc < 170) { /* رمل خفيف من الكفرات وغبار ورا السيارة على قد سرعتها */
      const q = Math.min(1, c.v / 11), up = Math.max(0, Math.sin(c.rz || 0)); c.em = (c.em || 0) + dt * (70 * q + up * 110) * FX; c.ed = (c.ed || 0) + dt * (night ? 9 : 34) * q * FX; c.ew = (c.ew || 0) + dt * (night || S.rain ? 0 : 11 * q) * FX;
      while (c.ew > 1) { c.ew--; R.spin.emit(x + fx * (ud.rear - 2.5) + (Math.random() - .5) * 2.4, c.y + 1.1, z + fz * (ud.rear - 2.5) + (Math.random() - .5) * 2.4, fx * c.v * .18 + WIND[0] * 2, 1.7, fz * c.v * .18 + WIND[1] * 2, 2.2, 1, 3.4); }
      while (c.em > 1) { c.em--; const s = Math.random() < .5 ? -1 : 1, w = Math.random() < .7 ? rx : ud.M.wx[1]; R.parts.emit(x + fx * w + fz * s * .85, c.y + .12, z + fz * w - fx * s * .85, -fx * (1.6 + q * 1.6 + up * 4) + fz * s * 1.4, 1 + q + up * 3, -fz * (1.6 + q * 1.6 + up * 4) - fx * s * 1.4, 1.6, 1, .8); }
      while (c.ed > 1) { c.ed--; R.dust.emit(x + fx * (ud.rear - .5) + (Math.random() - .5) * 1.4, c.y + .45, z + fz * (ud.rear - .5) + (Math.random() - .5) * 1.4, fx * c.v * .35 + WIND[0] * 1.4, 1.5, fz * c.v * .35 + WIND[1] * 1.4, 1.8, 1, 2.1); }
    }
    const on = night && tm.lamp && !tm.out; if (on && !c.cone) c.obj.add(c.cone = lampCone(ud)); if (c.cone) c.cone.visible = on;
    if (i === fi) { const L = R.lamp; L.intensity = on ? 140 : 0; if (on) { L.position.set(x + fx * (ud.front + .2), c.y + 1, z + fz * (ud.front + .2)); L.target.position.set(x + fx * 30, c.y - 1 + Math.sin(c.rz || 0) * 28, z + fz * 30); } }
    /* رمز المفاجأة يطلع فوق السيارة لما توصل */
    if (c.fxq) { const f = c.fxq; c.fxq = null; if (c.pop) c.pop.d.remove(); const d = el('div', 'nj3fx', R.labels); d.textContent = f.i; c.pop = { d, t: 0 };
      if (f.k === 'dune') R.dust.emit(x, c.y + 1, z, 0, 1.4, 0, 6, 16, 2.4); else if (f.k !== 'storm') R.conf[1].emit(x, c.y + 2, z, 0, 3, 0, 6, 45, 1.6); try { sfx({ storm: 'storm', dune: 'stuck', well: 'well', gold: 'gold', fuel: 'barrel' }[f.k] || 'tick'); } catch (e) { } }
  });
  cam.updateMatrixWorld();
  /* الريح: رمل يطير من قمم الكثبان القريبة، والعاصفة تغطي كل شي */
  R.world.SU.uT.value = R.t; R.nearT -= dt;
  if (R.nearT < 0) { R.nearT = .8; R.near = R.world.crests.filter(p => (p.x - cp.x) ** 2 + (p.z - cp.z) ** 2 < 24000).slice(0, [10, 22, 40][Q.lv]); }
  if (!S.rain) R.near.forEach(p => { if (Math.random() < dt * 4) R.spin.emit(p.x + (Math.random() - .5) * 7, p.y + .2, p.z + (Math.random() - .5) * 7, WIND[0] * 7, 1.7, WIND[1] * 7, 1.5, 1, 2.2); });
  R.stormT = Math.max(0, R.stormT - dt); const sk9 = Math.min(1, R.stormT / 1.6) * Math.min(1, (6 - R.stormT) / 1.2);
  if (R.fogB) { R.scene.fog.density = R.fogB + .05 * sk9; R.scene.fog.color.copy(R.fogC).lerp(STC, sk9 * (S.night ? .3 : .85)); }
  if (sk9 > .05) { const q9 = R.camLook; for (let k = 0; k < 4; k++) R.spin.emit(q9.x - WIND[0] * 18 + (Math.random() - .5) * 30, q9.y + Math.random() * 7, q9.z - WIND[1] * 18 + (Math.random() - .5) * 30, WIND[0] * 22, 1.5, WIND[1] * 22, 3, 1, 1.8); }
  R.beam.material.uniforms.k.value = (night ? .75 : S.rain ? .5 : .55) * (.88 + Math.sin(R.t * 1.7) * .12);
  /* دخان الاستغاثة البرتقالي عند كل سيارة مغرّزة */
  if (S.mode === 'race') R.cars.forEach((c, i) => { const m = T[i]; if (!m || !m.stuck || m.out || c.v > .05 || (c.todo[0] && c.todo[0].k === 'tow') || Math.hypot(cp.x - c.x, cp.z - c.z) > 260) return; c.fl = (c.fl || 0) + dt * 5; const y = c.yaw, a = -5.2, b = 3.2 * (i % 2 ? 1 : -1), x = c.x + Math.cos(y) * a + Math.sin(y) * b, z = c.z - Math.sin(y) * a + Math.cos(y) * b; while (c.fl > 1) { c.fl--; R.flare.emit(x, height(x, z) + .2, z, WIND[0] * 1.6, 6.6, WIND[1] * 1.6, 1.1, 1, 3.4); } });
  /* العلم والنار: نحركهم إذا المخيم قريب بس */
  if (Math.hypot(cp.x - CAMP.x, cp.z - CAMP.z) < 240) {
    const fp = R.camp.flag.geometry.attributes.position; if (!R.flag0) R.flag0 = fp.array.slice();
    for (let k = 0; k < fp.count; k++) { const x0 = R.flag0[k * 3]; fp.setZ(k, Math.sin(x0 * 2.4 - R.t * 6) * .22 * (x0 / 3.2) + Math.sin(R.flag0[k * 3 + 1] * 3 + R.t * 4) * .05 * (x0 / 3.2)); }
    fp.needsUpdate = true; R.camp.flag.geometry.computeVertexNormals(); R.camp.flames.forEach((f, k) => { f.scale.set(1 + Math.sin(R.t * 13 + k) * .12, 1 + Math.sin(R.t * 9 + k * 2) * .25, 1 + Math.cos(R.t * 11 + k) * .12); });
  }
  R.camp.flames.forEach(f => { f.visible = night; }); R.camp.glow.material.opacity = night ? .5 + Math.sin(R.t * 17) * .05 + Math.sin(R.t * 7.3) * .05 : 0;
  if (S.mode === 'end' && S.win >= 0 && R.cars[S.win] && R.cars[S.win].fin > .5 && Math.random() < dt * 7) { const p = R.cars[S.win].obj.position; R.conf[Math.random() * 4 | 0].emit(p.x + (Math.random() - .5) * 9, p.y + 6, p.z + (Math.random() - .5) * 9, 0, 3, 0, 6, 25, 2.4); }
  [R.parts, R.dust, R.spin, R.flare, ...R.conf].forEach(p => p.step(dt));
  { const f9 = R.cars[fi] || R.cars[0]; R.life.step(dt, f9 && f9.obj.position); }
  /* الكاميرا */
  if (R.free && race) fcFrame(dt); else R.cam.step(dt);
  R.dome.position.copy(cam.position); R.clouds.position.copy(cam.position); R.clouds.material.uniforms.t.value = R.t; R.rain.step(dt, cam.position); cam.updateMatrixWorld();
  /* الشجر القريب بس، ونعيد اختياره كل ما تحركت الكاميرا شوي */
  { const w = R.world; cam.getWorldDirection(tmpD); const a = Math.atan2(tmpD.z, tmpD.x), da = Math.abs(Math.atan2(Math.sin(a - w.va), Math.cos(a - w.va))); if (Math.hypot(cp.x - w.vx, cp.z - w.vz) > 7 || da > .12) { w.vx = cp.x; w.vz = cp.z; w.va = a; const l = Math.hypot(tmpD.x, tmpD.z) || 1; w.veg.forEach(v => v.pick(cp.x, cp.z, tmpD.x / l, tmpD.z / l, [.6, .85, 1.2][Q.lv])); } }
  labels(S, T, fi, dt);
  /* الظل يتبع المشهد بخطوات، وما ينعاد رسمه كل لحظة والمشهد ثابت */
  const gx = Math.round(R.camLook.x / 3) * 3, gz = Math.round(R.camLook.z / 3) * 3; R.shT -= dt; if (gx !== R.shx || gz !== R.shz) { R.shx = gx; R.shz = gz; R.sun.target.position.set(gx, Math.round(R.camLook.y), gz); R.sun.position.copy(R.sun.target.position).addScaledVector(R.sunDir, 250); R.sun.shadow.needsUpdate = true; } else if (R.act > 0 ? (Q.lv > 0 || R.shT < 0) : R.shT < 0) { R.shT = R.act > 0 ? .06 : .3; R.sun.shadow.needsUpdate = true; }
  if (!R.nr) R.renderer.render(R.scene, cam);
}
/* أسماء الأسر فوق السيارات: نكتب بالصفحة بس لما يتغير المكان */
function labels(S, T, fi, dt) {
  const cam = R.camera, W = R.W, H = R.H, side = sideView(W, H), end = S.mode === 'end' && R.tv.live(), put = (e, v) => { if (e.__s !== v) { e.__s = v; e.style.transform = v; } };
  R.cars.forEach((c, i) => {
    if (!T[i]) return; if (c.pop) { c.pop.t += dt; tmpV.set(c.x, c.y + 4.6 + c.pop.t * .7, c.z).project(cam); const k5 = c.pop.t; c.pop.d.style.opacity = tmpV.z < 1 ? Math.max(0, Math.min(1, 3 - k5)).toFixed(2) : 0; put(c.pop.d, 'translate(-50%,-100%) translate(' + ((tmpV.x * .5 + .5) * W).toFixed(0) + 'px,' + ((-tmpV.y * .5 + .5) * H).toFixed(0) + 'px) scale(' + Math.min(1, .3 + k5 * 3).toFixed(2) + ')'); if (k5 > 3) { c.pop.d.remove(); c.pop = null; } }
    tmpV.set(c.x, c.y + 3.2, c.z).project(cam); const me = i === fi, d = Math.hypot(cam.position.x - c.x, cam.position.z - c.z), vis = tmpV.z < 1 && Math.abs(tmpV.x) < 1.12 && Math.abs(tmpV.y) < (me ? 1.5 : 1.12) && d < 230 && !end && R.cam.C.k !== 'air' && S.mode !== 'title';
    if (c.lv !== vis) { c.lv = vis; c.lab.style.display = vis ? '' : 'none'; } if (!vis) return; const y = Math.max(me && !side ? (W < 861 ? (T.length > 4 ? 244 : 214) : 116) : 0, (-tmpV.y * .5 + .5) * H);
    put(c.lab, 'translate(-50%,-100%) translate(' + ((tmpV.x * .5 + .5) * W).toFixed(0) + 'px,' + y.toFixed(0) + 'px)'); const o = d > 120 ? '.6' : '1'; if (c.lo !== o) { c.lo = o; c.lab.style.opacity = o; }
  });
}
/* الكاميرا الحرة: يشغّلها المقدم متى ما بغى ويتحكم فيها بنفسه */
function fcOn(on) {
  if (!R) return false; on = !!on; if (on === !!R.free) return on;
  const cv = R.renderer.domElement;
  if (on) {
    const d = new THREE.Vector3().subVectors(R.camPos, R.camLook), L = Math.max(6, d.length());
    R.free = { t: R.camLook.clone(), yaw: Math.atan2(d.x, d.z), pit: Math.asin(Math.min(.98, Math.max(.06, d.y / L))), dist: Math.min(L, 400), p: new Map(), pd: 0, keys: {} };
    cv.style.touchAction = 'none'; cv.style.cursor = 'grab';
    if (!R.fcB) { R.fcB = 1; fcBind(cv); }
  } else { R.free = null; R.snap = 1; cv.style.touchAction = ''; cv.style.cursor = ''; }
  return on;
}
function fcPan(F, dx, dy) {
  const s = F.dist * .0017, sy = Math.sin(F.yaw), cy = Math.cos(F.yaw);
  F.t.x += (-cy * dx - sy * dy) * s; F.t.z += (sy * dx - cy * dy) * s;
}
function fcBind(cv) {
  const F = () => R && R.free;
  cv.addEventListener('pointerdown', e => {
    const f = F(); if (!f) return; try { cv.setPointerCapture(e.pointerId); } catch (_) { }
    f.p.set(e.pointerId, { x: e.clientX, y: e.clientY, b: e.button, sh: e.shiftKey || e.ctrlKey || e.metaKey }); f.pd = 0; cv.style.cursor = 'grabbing';
  });
  cv.addEventListener('pointermove', e => {
    const f = F(); if (!f || !f.p.has(e.pointerId)) return;
    const o = f.p.get(e.pointerId), dx = e.clientX - o.x, dy = e.clientY - o.y; o.x = e.clientX; o.y = e.clientY;
    if (f.p.size >= 2) {
      const a = [...f.p.values()], nd = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y);
      if (f.pd > 0 && nd > 0) f.dist = Math.min(700, Math.max(3, f.dist * f.pd / nd)); f.pd = nd;
      fcPan(f, dx / 2, dy / 2);
    } else if (o.b === 2 || o.b === 1 || o.sh) fcPan(f, dx, dy);
    else { f.yaw -= dx * .006; f.pit = Math.min(1.45, Math.max(.04, f.pit + dy * .005)); }
  });
  const up = e => { const f = F(); if (!f) return; f.p.delete(e.pointerId); f.pd = 0; if (!f.p.size) cv.style.cursor = 'grab'; };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', e => { const f = F(); if (!f) return; e.preventDefault(); f.dist = Math.min(700, Math.max(3, f.dist * Math.exp(e.deltaY * .0012))); }, { passive: false });
  cv.addEventListener('contextmenu', e => { if (F()) e.preventDefault(); });
  const kk = { ArrowUp: 'f', w: 'f', W: 'f', 'ص': 'f', ArrowDown: 'b', s: 'b', S: 'b', 'س': 'b', ArrowLeft: 'l', a: 'l', A: 'l', 'ش': 'l', ArrowRight: 'r', d: 'r', D: 'r', 'ي': 'r', q: 'o', Q: 'o', '-': 'o', e: 'i', E: 'i', '+': 'i', '=': 'i' };
  addEventListener('keydown', e => { const f = F(), t = e.target; if (!f || !kk[e.key] || (t && /INPUT|TEXTAREA|SELECT/.test(t.tagName))) return; f.keys[kk[e.key]] = 1; if (e.key.indexOf('Arrow') === 0) e.preventDefault(); });
  addEventListener('keyup', e => { const f = F(); if (f && kk[e.key]) f.keys[kk[e.key]] = 0; });
  addEventListener('blur', () => { const f = F(); if (f) f.keys = {}; });
}
function fcFrame(dt) {
  const f = R.free, K = f.keys, v = f.dist * .9 * dt;
  if (K.f) fcPan(f, 0, -v / (f.dist * .0017)); if (K.b) fcPan(f, 0, v / (f.dist * .0017));
  if (K.l) fcPan(f, -v / (f.dist * .0017), 0); if (K.r) fcPan(f, v / (f.dist * .0017), 0);
  if (K.o) f.dist = Math.min(700, f.dist * Math.exp(dt * 1.3)); if (K.i) f.dist = Math.max(3, f.dist * Math.exp(-dt * 1.3));
  f.t.x = Math.max(-4000, Math.min(4000, f.t.x)); f.t.z = Math.max(-4000, Math.min(4000, f.t.z));
  f.t.y += (height(f.t.x, f.t.z) + 1 - f.t.y) * Math.min(1, dt * 6);
  const h = Math.cos(f.pit) * f.dist, w = new THREE.Vector3(f.t.x + Math.sin(f.yaw) * h, f.t.y + Math.sin(f.pit) * f.dist, f.t.z + Math.cos(f.yaw) * h);
  const gy = height(w.x, w.z) + 1.2; if (w.y < gy) w.y = gy;
  const q1 = 1 - Math.exp(-dt * 12); R.camPos.lerp(w, q1); R.camLook.lerp(f.t, q1);
  { const g8 = height(R.camPos.x, R.camPos.z) + 1.3; if (R.camPos.y < g8) R.camPos.y = g8; }
  R.camera.position.copy(R.camPos); R.camera.lookAt(R.camLook);
}
/* ========== المعرض (اختيار السيارة) ========== */
function garage() {
  const gscene = R.gscene = new THREE.Scene(); R.genv = R.pmrem.fromScene(new RoomEnvironment(), .04).texture;
  R.gfire = buildGarage(gscene);
  const key = new THREE.SpotLight(0xfff0dc, 150, 40, .42, .8, 1.6); key.position.set(4, 11, 6); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); gscene.add(key); key.target.position.set(0, 0, 0); gscene.add(key.target);
  const rim = new THREE.SpotLight(0xffa24a, 70, 40, .6, .7, 1.6); rim.position.set(-7, 6, -6); gscene.add(rim);
  const fillL = new THREE.SpotLight(0x8fb4ff, 30, 40, .7, .8, 1.6); fillL.position.set(-3, 5, 8); gscene.add(fillL);
  gscene.add(new THREE.HemisphereLight(0x5a64b0, 0x3a2418, .9)); R.turn = new THREE.Group(); R.turn.position.y = .12; gscene.add(R.turn); R.gwait = el('div', 'nj3wait', R.host); R.gwait.textContent = 'نجيب السيارة…';
}
function garageFrame(dt) {
  if (!R.gscene) garage(); if (R.env !== 'garage') { R.env = 'garage'; setCarEnv(R.genv, .5); } const S = R.state, g = S.garage, key = g.model + '|' + g.paint + '|' + (g.i | 0), M = MODELS[g.model] || MODELS[0], ok = carReady(M);
  R.gwait.classList.toggle('on', !ok); R.gbusy = !ok;
  if (!ok) { const l = carLoad(M), nm = window.njNm ? window.njNm(g.model) : 'السيارة', tx = 'نجيب ' + nm + (l.q > 0 ? '… ' + Math.round(l.q * 100).toLocaleString('ar-SA-u-nu-arab') + '٪' : '…') + (l.bad ? ' · النت ضعيف، نعيد المحاولة' : ''); if (R.gtx !== tx) R.gwait.textContent = R.gtx = tx; }
  if (R.gcar) R.gcar.visible = R.gmod === g.model; /* ما تبقى السيارة القديمة واقفة مكان اللي اختاروها */
  if (R.gkey !== key && ok) { R.gmod = g.model;
    R.gkey = key; if (R.gcar) { R.turn.remove(R.gcar); dropCar(R.gcar); } R.gcar = makeCar(g.model, g.paint, g.i); R.turn.add(R.gcar);
  } else if (!ok) loadCar(M); else warmCars(g.model);
  R.turn.rotation.y += dt * .35;
  if (R.camera.fov !== 48) { R.camera.fov = 48; R.camera.updateProjectionMatrix(); }
  const a = .62 + Math.sin(R.t * .2) * .06, w = R.W, h = R.H, D = w / h < .8 ? 14.5 : 9.4; R.camera.position.set(Math.cos(a) * D, D * .245, Math.sin(a) * D); R.camera.lookAt(0, .9, 0); if (sideView(w, h)) R.camera.setViewOffset(w, h, w * .22, 0, w, h); else if (w > 860) R.camera.setViewOffset(w, h, w * .2, h * .04, w, h); else R.camera.setViewOffset(w, h, 0, h * .2, w, h);
  R.gfire.flames.forEach((f, k) => { f.scale.set(1 + Math.sin(R.t * 9 + k * 2) * .15, 1 + Math.sin(R.t * 13 + k) * .22, 1); });
  { /* بالمعرض: الكفرات الأمامية ملفوفة شوي */ const g9 = R.gcar && R.gcar.userData.body.userData.gw; if (g9) g9.forEach(w => { if (w.front) w.st.rotation.y = .32; }); }
  R.renderer.toneMappingExposure = 1.0;
  if (!R.nr) R.renderer.render(R.gscene, R.camera);
}
function setState(s) {
  if (!R) return;
  const prev = R.state; R.state = s;
  try {
    if (prev) {
      if (prev.mode === 'garage' && s.mode === 'race') sfx('start');
      if (s.lgn !== prev.lgn && s.log) { const ch = s.log.charAt(0); if (ch === '\u2713') { sfx('ok'); if (s.log.indexOf('\u0644\u062a\u0631') > -1) setTimeout(() => sfx('fuel'), 600); } else if (ch === '\u2717') sfx('bad'); else if (s.log.indexOf('\ud83d\uded2') === 0) sfx('buy'); else if (s.log.indexOf('\ud83d\udcb0') === 0) sfx('deny'); }
    }
  } catch (e) { }
  const race = s.mode === 'race' || s.mode === 'end', was = !!prev && (prev.mode === 'race' || prev.mode === 'end'), first = !was; R.labels.style.display = race ? '' : 'none';
  if (!race && was) { R.drive.reset(); R.cam.hide(); say(null); R.stormT = 0; }
  if (s.mode === 'garage') { R.tv.reset(); R.tv.clear(); return; }
  R.gbusy = false; if (R.gwait) R.gwait.classList.remove('on');
  if (prev && prev.mode === 'garage') { R.env = ''; if (R.gcar) { R.turn.remove(R.gcar); dropCar(R.gcar); R.gcar = null; R.gkey = ''; } }
  if (s.mode !== 'title') R.camera.clearViewOffset();
  if (first && race) R.cars.forEach(c => { if (c.tr) c.tr.reset(); });
  if (!prev || prev.mode === 'garage' || first !== !race) R.snap = 1;
  const hr = s.mode === 'title' || s.mode === 'end' ? 3 : s.hr == null ? 2 : s.hr; setEnv(s.night ? 'night' : s.rain ? 'rain' : 'day' + hr); R.renderer.toneMappingExposure = s.night ? 1.25 : s.rain ? .95 : [.62, .4, .5, .72][hr];
  const sk = s.goal + (s.sur ? 's' : ''); if (R.signGoal !== sk) { if (R.signs) { R.scene.remove(R.signs); R.signs.traverse(o => { if (o.geometry) o.geometry.dispose(); }); } R.signs = signs(R.scene, s.goal, s.sur); R.signP = R.signs.P; R.signGoal = sk; }
  syncCars(first);
  /* الوصول: السيارة تمشي آخر الطريق وتدخل من البوابة، وبعدها تطلع بطاقة الفايز */
  if (!prev || prev.mode !== s.mode) {
    if (s.mode === 'end' && prev && prev.mode === 'race' && s.win >= 0 && s.teams[s.win] && s.teams[s.win].frac >= .999 && !R.free) R.tv.startFin(s.win);
    else { R.tv.reset(); if (s.mode === 'end' && prev && prev.mode === 'race') try { sfx('win'); } catch (e) { } if (s.mode !== 'end') R.tv.clear(); }
  }
  R.tv.fresh();
}
function unmount() { if (!R) return; document.documentElement.classList.remove('njcap'); if (R.tv.live()) R.tv.endFin(); if (!R.paused) { clearTimeout(R.bye); R.bye = setTimeout(destroy, 120000); } R.paused = true; setCarEnv(null); R.env = ''; }
/* طلعوا من اللعبة من دقيقتين: نفضّي ذاكرة الجهاز، ولو رجعوا تنبني من جديد */
function destroy() {
  if (!R || !R.paused) return; const r = R; cancelAnimationFrame(r.raf); r.ro.disconnect(); Q.on = null; R.cars.forEach(dropR); const seen = new Set(), sc = [r.scene, r.gscene].filter(Boolean); sc.forEach(s => s.traverse(o => { if (o.geometry) seen.add(o.geometry); [].concat(o.material || []).forEach(m => { seen.add(m); }); })); seen.forEach(o => { try { o.dispose(); } catch (e) { } });
  R = null; r.renderer.dispose(); r.renderer.forceContextLoss(); r.host.innerHTML = '';
}
window.addEventListener('pointerdown', () => { try { audioInit(); } catch (e) { } }, { once: false, passive: true });
window.addEventListener('keydown', () => { try { audioInit(); } catch (e) { } }, { passive: true });
window.NJ3D = { _r: () => R, busy: () => !!(R && !R.paused && R.gbusy), _f: tick, freeCam: fcOn, freeOn: () => !!(R && R.free), sfx, mute: audioMute, muted: audioMuted, vol: audioVol, quality: v => { if (v) Q.set(v); return Q.mode; }, camDist: v => { if (v) { Q.setCam(v); if (R && R.cam.C.i >= 0) R.cam.C.i = -1, R.snap = 1; } return Q.cam; }, mount, setState, unmount, models: MODELS.length, ids: MODELS.map(m => m.id) };

/* سباق الهجن (hejin.js و camel.js) يشارك نفس الملف عشان three والصحراء ما يتحمّلون مرتين */
export { signTex, particles, smoothIco, buildGarage, makeCar };
import './hejin.js';
import './luck.js';
