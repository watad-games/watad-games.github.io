/* سيارات إنجاد: كل سيارة ملف واحد خفيف قطعها مدموجة (الهيكل والصبغ والزجاج)، وكفرات تدور وتلف وتنفش إذا نقص هواها، ونسخة بعيدة خفيفة */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { cnv } from './sand.js';
import { ripTex } from './dune.js';
import { Q } from './quality.js';
import { factoryRim, factoryTyre, farRim } from './wheels.js';

let _st; export function SAND() { return _st || (_st = ripTex()); }
/* ========== المواد ========== */
export const MAT = {};
/* انعكاس السما للسيارات بس: الرمل ما يلمع، وحسابه له يثقّل الجهاز بدون فايدة */
const EM = new Set(), ENV = { t: null, k: 1 }; const env = m => { EM.add(m); m.userData.ei = m.envMapIntensity; m.envMap = ENV.t; m.envMapIntensity = m.userData.ei * ENV.k; return m; };
export function setCarEnv(t, k) { ENV.t = t; ENV.k = k || 1; EM.forEach(m => { m.envMap = t; m.envMapIntensity = m.userData.ei * ENV.k; }); }
export function paintMat(hex, g, mt) {
  /* g: موديل حقيقي، ارتفاع كل نقطة محسوب مسبقاً في carY لأن إحداثيات الملف مضغوطة */
  const k = 'p' + hex + (g ? 'g' : '') + (mt ? 'm' : ''); if (MAT[k]) return MAT[k];
  const c = new THREE.Color(hex), l = c.getHSL({}).l;
  /* mt: صبغ مطفي شوي للموديلات الي سطحها فيه تموّج، عشان ما تبان مصدومة */
  const m = new THREE.MeshPhysicalMaterial(mt ? { color: c, metalness: .2, roughness: .58, clearcoat: .2, clearcoatRoughness: .4, envMapIntensity: .85 } : { color: c, metalness: l > .8 ? .2 : .4, roughness: .4, clearcoat: .55, clearcoatRoughness: .2, envMapIntensity: 1 });
  /* غبار البر على الجزء السفلي من السيارة */
  m.onBeforeCompile = sh => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vLy;' + (g ? '\nattribute float carY;' : '')).replace('#include <begin_vertex>', '#include <begin_vertex>\nvLy = ' + (g ? 'carY' : 'position.y') + ';');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vLy;')
      .replace('#include <color_fragment>', '#include <color_fragment>\nfloat dust = smoothstep(.72, .28, vLy) * ' + (mt ? '.07' : '.2') + ';\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62,.45,.29), dust);')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .95, smoothstep(.72, .28, vLy) * .5);')
      .replace('#include <clearcoat_normal_fragment_begin>', '#include <clearcoat_normal_fragment_begin>');
  };
  m.customProgramCacheKey = () => (g ? 'dustg' : 'dust') + (mt ? 'm' : '');
  return MAT[k] = env(m);
}
export function baseMats() {
  if (MAT.glass) return;
  MAT.glass = new THREE.MeshPhysicalMaterial({ color: 0x0b1116, metalness: .1, roughness: .04, clearcoat: 1, clearcoatRoughness: .02, envMapIntensity: 1.6, side: THREE.DoubleSide, transparent: true, opacity: .84 });
  /* الزجاج الأمامي أشفّ: ينشاف السواق من وراه، واللمعة تبقى قوية */
  MAT.glassF = MAT.glass.clone(); MAT.glassF.opacity = .30; MAT.glassF.color.set(0x1a2428); [MAT.glass, MAT.glassF].forEach(m => { m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', 'diffuseColor.a=min(1.,diffuseColor.a+dot(outgoingLight,vec3(.33))*.42);\n#include <opaque_fragment>'); }; m.customProgramCacheKey = () => 'glz'; });
  MAT.black = new THREE.MeshStandardMaterial({ color: 0x18191b, roughness: .75, metalness: .05 });
  MAT.trim = new THREE.MeshStandardMaterial({ color: 0x262729, roughness: .55, metalness: .2 });
  MAT.chrome = new THREE.MeshStandardMaterial({ color: 0xdfe3e8, roughness: .12, metalness: 1, envMapIntensity: 1.4 });
  MAT.tire = new THREE.MeshStandardMaterial({ color: 0x1b1b1b, roughness: .95 });
  MAT.rubber = new THREE.MeshStandardMaterial({ color: 0x1d1d1e, roughness: .86, envMapIntensity: .5 });
  MAT.tailR = new THREE.MeshPhysicalMaterial({ color: 0x7d0b0e, emissive: 0x5a0508, emissiveIntensity: .35, roughness: .22, clearcoat: 1, clearcoatRoughness: .05 });
  MAT.white = new THREE.MeshPhysicalMaterial({ color: 0xf3f3ef, roughness: .3, clearcoat: 1, metalness: .2 });
  MAT.sand = new THREE.MeshStandardMaterial({ color: 0xd9a868, roughness: 1 });
  ['glass', 'glassF', 'black', 'trim', 'chrome', 'rubber', 'tailR'].forEach(k => env(MAT[k]));
}


/* الهيكل: قطعة وحدة لكل الأجزاء، ولون كل نقطة ولمعتها ومعدنيتها محفوظة معها */
const CC = { vp: 'attribute vec4 cc;attribute vec4 mr;varying vec4 vCc;varying vec3 vMr;', vm: 'vCc=vec4(pow(cc.rgb,vec3(2.2)),cc.a);vMr=mr.xyz;' };
function ccMat(o, x, lo) {
  const m = new THREE.MeshStandardMaterial(Object.assign({ roughness: 1, metalness: 1 }, o)), U = lo ? { uP: { value: new THREE.Color(lo) } } : null;
  m.onBeforeCompile = sh => {
    if (U) Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + CC.vp).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + CC.vm);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vCc;varying vec3 vMr;' + (U ? 'uniform vec3 uP;' : ''))
      .replace('#include <color_fragment>', (U ? 'diffuseColor.rgb*=mix(vCc.rgb,uP,vMr.z);' : 'diffuseColor.rgb*=vCc.rgb;') + (x ? 'diffuseColor.a*=vCc.a;' : ''))
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=max(.05,vMr.y);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vMr.x;');
  };
  m.customProgramCacheKey = () => 'cc' + (x ? 'x' : '') + (U ? 'p' : ''); return env(m);
}
/* الكفر: يدور داخل الرسم نفسه، فالجزء اللي على الأرض يبقى تحت: ينبسط وتنتفخ جوانبه كل ما نقص الهوا */
function tyreMat(ur, F) {
  const m = new THREE.MeshStandardMaterial({ color: 0x1d1d1e, roughness: .88, envMapIntensity: .5 }), A = { value: 0 }, U = { uA: A, uF: F, uR: { value: ur } };
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uA,uF,uR;')
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nmat2 wR=mat2(cos(uA),sin(uA),-sin(uA),cos(uA));objectNormal.xy=wR*objectNormal.xy;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
transformed.xy=wR*transformed.xy;{float dn=clamp((-transformed.y/uR-.3)/.7,0.,1.),rr=length(transformed.xy)/uR,sw=smoothstep(.62,.8,rr);dn*=dn*(3.-2.*dn);
transformed.z*=1.+uF*2.7*dn*sw;transformed.x*=1.+uF*.55*dn*sw;float low=-(1.-uF)*uR;if(rr>.6&&transformed.y<low+.04*uR)transformed.y=max(transformed.y,low);}`);
  };
  m.customProgramCacheKey = () => 'tyre'; m.userData.A = A; return env(m);
}

/* ========== السيارات ========== */
export const MODELS = [
  /* الطول 4.8 م والمقدمة نحو +x. ملف كل سيارة enjad-cars/<id>.bin يتحمّل وقت الحاجة بس */
  { id: 'patrol', k: 1.05, whl: { s: 'patrol', r: 0.375, ri: 0.57, hw: 0.345 }, W: 1.85, r: 0.375, dn: 0.045, wx: [-1.4, 1.45], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'pajero', k: 1.02, whl: { s: 'pajero', r: 0.385, ri: 0.578, hw: 0.34 }, W: 1.88, r: 0.385, dn: 0.02, wx: [-1.095, 1.63], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'lc', k: 1.03, whl: { s: 'lc', r: 0.395, ri: 0.597, hw: 0.355 }, W: 1.95, r: 0.395, dn: 0.03, wx: [-1.27, 1.49], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'fortuner', whl: { s: 'fortuner', r: 0.387, ri: 0.58, hw: 0.34 }, W: 1.88, r: 0.387, dn: 0.03, wx: [-1.355, 1.4], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'hilux', k: 1.04, whl: { s: 'hilux', r: 0.38, ri: 0.613, hw: 0.34 }, W: 1.85, r: 0.38, wx: [-1.4, 1.6], ar: .5, front: 2.55, rear: -2.55 },
  { id: 'fj', whl: { s: 'fj', r: 0.437, ri: 0.562, hw: 0.33 }, W: 1.95, r: 0.437, wx: [-1.44, 1.49], ar: .5, front: 2.3, rear: -2.3 },
  null,
  null,
  { id: 'prado', whl: { s: 'prado', r: 0.383, ri: 0.58, hw: 0.34 }, W: 1.95, r: 0.383, wx: [-1.3, 1.45], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'tahoe', k: 1.07, whl: { s: 'tahoe', r: 0.377, ri: 0.56, hw: 0.33 }, W: 1.9, r: 0.377, wx: [-1.31, 1.45], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'raptor', k: 1.15, whl: { s: 'raptor', r: 0.378, ri: 0.485, hw: 0.337 }, W: 1.95, r: 0.378, wx: [-1.37, 1.63], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'yukon', k: 1.13, whl: { s: 'yukon', r: .338, ri: .56, hw: .33 }, W: 1.96, r: .338, wx: [-1.27, 1.605], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'suburban', k: 1.14, whl: { s: 'suburban', r: 0.337, ri: 0.548, hw: 0.317 }, W: 1.7, r: 0.337, wx: [-1.23, 1.6], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'sierra', k: 1.15, whl: { s: 'sierra', r: 0.343, ri: 0.56, hw: 0.33 }, W: 1.64, r: 0.343, wx: [-1.53, 1.6], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'silverado', k: 1.15, whl: { s: 'silverado', r: 0.345, ri: 0.593, hw: 0.33 }, W: 1.72, r: 0.345, wx: [-1.44, 1.63], ar: .5, front: 2.4, rear: -2.4 },
  null,
  { id: 'dargo', W: 1.95, r: .44, wx: [-1.4, 1.44], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'pathfinder', whl: { s: 'pathfinder', r: 0.392, ri: 0.589, hw: 0.334 }, W: 1.9, r: 0.392, wx: [-1.29, 1.6], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'hiluxth', k: 1.06, whl: { s: 'hiluxth', r: 0.325, ri: 0.6, hw: 0.307 }, W: 1.75, r: 0.325, wx: [-1.1855, 1.5645], ar: .5, front: 2.41, rear: -2.41 },
  { id: 'hiluxjp', k: 1.04, whl: { s: 'hiluxjp', r: 0.328, ri: 0.582, hw: 0.29 }, W: 1.7, r: 0.328, wx: [-1.185, 1.485], ar: .5, front: 2.4, rear: -2.38 },
  { id: 'corolla', k: .9625, low: 1, whl: { s: 'corolla', r: 0.3283, ri: 0.64, hw: 0.324 }, W: 1.87, r: 0.3283, wx: [-1.4257, 1.3871], ar: .5, front: 2.4, rear: -2.34 }
];
/* k: الطول الحقيقي للسيارة على طول الموديل، عشان المقاسات بين السيارات وبين الرجال تطلع صح */
MODELS.forEach(M => { if (!M) return; const k = M.k || (M.k = 1); M.W *= k; M.r *= k; M.wx = M.wx.map(v => v * k); M.front *= k; M.rear *= k; if (M.dn) M.dn *= k; if (M.whl) M.whl.r *= k; });
/* سيارات شلناها: رقمها باقي ويعطي سيارة ثانية، عشان الألعاب المحفوظة ما تخرب */
MODELS[6] = MODELS[4]; MODELS[7] = MODELS[2]; MODELS[15] = MODELS[8];
/* مجلد السيارات. مهم: لو تغيّرت طريقة ملفات السيارات نغيّر الرقم هنا وفي build.py، ونخلي المجلد القديم مكانه (cars-old)،
   لأن اللي فتح الموقع قبل يشتغل عنده محرك اللعبة القديم أول مرة، ولو أخذ ملفات جديدة تطلع السيارة ناقصة */
export const DIR = 'enjad-cars2';
const CARS = {};
/* نقرا ملف السيارة ونفك ضغطه مرة وحدة، وكل السيارات من نفس الموديل تشترك فيه */
export function loadCar(M) {
  const o = CARS[M.id]; if (o && (!o.bad || performance.now() < o.t)) return o.p;
  if (WB && WA && WA.id !== M.id) WA.abort();
  const e = CARS[M.id] = { g: null, p: null, q: 0, n: o ? o.n + 1 : 0 };
  e.p = Promise.all([pull(M, e, 0), MeshoptDecoder.ready]).then(([b]) => { parse(M, e, b); window.dispatchEvent(new Event('njmodels')); return e; })
    .catch(err => { console.warn('car', M.id, err); e.bad = 1; e.g = null; e.t = performance.now() + Math.min(8000, 1500 * (e.n + 1)); return e; });
  return e.p;
}
/* ينزّل ملف السيارة ويحسب كم وصل منه. إذا وقف التحميل ٦ ثواني نقطعه ونعيده من جديد */
async function pull(M, e, k) {
  const ac = typeof AbortController === 'function' ? new AbortController() : null; let w; const alive = () => { clearTimeout(w); if (ac) w = setTimeout(() => ac.abort(), 6000); };
  try {
    alive(); const r = await fetch(DIR + '/' + M.id + '.bin?now=' + k, ac ? { signal: ac.signal, priority: 'high' } : {}); if (!r.ok && r.status) throw new Error(r.status);
    const n = +r.headers.get('content-length') || 0; if (!r.body || !r.body.getReader || !n) return await r.arrayBuffer();
    const rd = r.body.getReader(), L = []; let g = 0; for (;;) { alive(); const { done, value } = await rd.read(); if (done) break; L.push(value); g += value.length; e.q = Math.min(.99, g / n); }
    const b = new Uint8Array(g); let o = 0; L.forEach(c => { b.set(c, o); o += c.length; }); return b.buffer;
  } catch (err) { if (k < 2) { e.q = 0; e.k = 1; return pull(M, e, k + 1); } throw err; } finally { clearTimeout(w); }
}
/* حال التحميل للي ينتظر: النسبة، وهل تعثّر */
export const carLoad = M => { const e = CARS[M.id]; return { q: e ? e.q || 0 : 0, bad: !!(e && (e.bad || e.n || e.k)) }; };
/* والمقدم يختار: ننزّل باقي السيارات على هدوء وحدة وحدة، فالتبديل يصير فوري */
let WQ = null, WB = 0, WA = null;
export function warmCars(i) {
  const cn = navigator.connection; if (WB || (cn && cn.saveData)) return; if (!WQ) WQ = new Set(); let m = null;
  for (let d = 1; d < MODELS.length && !m; d++) { const c = MODELS[(i + d) % MODELS.length]; if (!CARS[c.id] && !WQ.has(c.id)) m = c; }
  if (!m) return; WB = 1; WA = new AbortController(); WA.id = m.id; WQ.add(m.id); fetch(DIR + '/' + m.id + '.bin?now=0', { priority: 'low', signal: WA.signal }).then(r => r.arrayBuffer()).catch(() => { WQ.delete(m.id); return new Promise(r => setTimeout(r, 4000)); }).then(() => { WB = 0; });
}
export const carReady = M => !!(CARS[M.id] && CARS[M.id].g);
function parse(M, e, b) {
  const n0 = new DataView(b).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n0))), base = 4 + n0, at = q => new Uint8Array(b, base + q[0], q[1]), G = {};
  H.parts.forEach(p => {
    const P = new Uint8Array(p.n * 8), X = new Uint8Array(p.n * 12), I = new Uint8Array(p.t * p.b); MeshoptDecoder.decodeVertexBuffer(P, p.n, 8, at(p.p)); MeshoptDecoder.decodeVertexBuffer(X, p.n, 12, at(p.x)); MeshoptDecoder.decodeIndexBuffer(I, p.t, p.b, at(p.i));
    const q = new Int16Array(P.buffer), pos = new Float32Array(p.n * 3), nor = new Int8Array(p.n * 4), cc = new Uint8Array(p.n * 4), mr = new Uint8Array(p.n * 4);
    for (let i = 0; i < p.n; i++) { for (let k = 0; k < 3; k++) { pos[i * 3 + k] = q[i * 4 + k] / H.s; nor[i * 4 + k] = X[i * 12 + k]; } for (let k = 0; k < 4; k++) cc[i * 4 + k] = X[i * 12 + 4 + k]; mr[i * 4] = X[i * 12 + 8]; mr[i * 4 + 1] = X[i * 12 + 9]; mr[i * 4 + 2] = X[i * 12 + 10]; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true));
    if (p.k !== 'p' && p.k !== 'g' && p.k !== 't' && p.k !== 'm' && !/^[0-3]?[pgGt]$/.test(p.k)) { g.setAttribute('cc', new THREE.BufferAttribute(cc, 4, true)); g.setAttribute('mr', new THREE.BufferAttribute(mr, 4, true)); }
    if (p.u) { const U = new Uint8Array(p.n * 8); MeshoptDecoder.decodeVertexBuffer(U, p.n, 8, at(p.u)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(U.buffer), 2)); }
    g.setIndex(new THREE.BufferAttribute(p.b === 4 ? new Uint32Array(I.buffer) : new Uint16Array(I.buffer), 1)); g.computeBoundingSphere(); G[p.k] = g;
    if (p.img) { const u = URL.createObjectURL(new Blob([at(p.img)], { type: p.it || 'image/png' })), t = new THREE.TextureLoader().load(u, () => URL.revokeObjectURL(u)); t.colorSpace = THREE.SRGBColorSpace; t.flipY = !!p.fy; if (p.wr) { t.wrapS = p.wr[0]; t.wrapT = p.wr[1]; } e.mm = new THREE.MeshStandardMaterial({ map: t, roughness: .5, transparent: !!p.al, polygonOffset: true, polygonOffsetFactor: -1 }); env(e.mm); if (p.it) { /* خطوط الجنب: تنشاف من بعيد بعد، فوق البودي الخفيف */ t.anisotropy = 4; e.mm.depthWrite = false; e.mf = e.mm.clone(); e.mf.polygonOffsetFactor = -8; e.mf.polygonOffsetUnits = -80; env(e.mf); } }
  });
  if (M.k !== 1) { Object.keys(G).forEach(q => { if (!M.whl || q[0] !== 'w') G[q].scale(M.k, M.k, M.k); }); H.wh.forEach(w => { w.x *= M.k; w.y *= M.k; w.z *= M.k; w.R *= M.k; }); }
  /* كفر الوكالة بمقاسه الحقيقي: السيارة تنزل أو ترتفع على قد نصف قطره */
  if (M.whl) { const R = M.whl.r; M.dy = R - H.wh.reduce((a, w) => a + w.y, 0) / H.wh.length - (M.dn || 0); Object.keys(G).forEach(k => { if (k[0] !== 'w') { G[k].translate(0, M.dy, 0); G[k].computeBoundingSphere(); } }); H.wh.forEach(w => { w.y = w.R = R; }); }
  /* النسخة البعيدة (وهي اللي ترمي الظل دايم) نزيد لها كفرات بسيطة */
  const L = [G.lo], fr = M.whl ? farRim(M.whl) : [.6, [150, 153, 157, .47, .43]]; H.wh.forEach(w => { [[1, .3, [28, 28, 29], 0, 230], [fr[0], .32, fr[1], fr[1][3] * 255, fr[1][4] * 255]].forEach(([k, d, c, m, r]) => { const q = new THREE.CylinderGeometry(w.R * k, w.R * k, d, k === 1 ? 18 : 12).rotateX(Math.PI / 2).translate(w.x, w.y, w.z), n = q.attributes.position.count, cc = new Uint8Array(n * 4), mr = new Uint8Array(n * 4), nr = new Int8Array(n * 4); q.deleteAttribute('uv'); for (let i = 0; i < n; i++) { cc.set([c[0], c[1], c[2], 255], i * 4); mr.set([m, r, 0, 0], i * 4); for (let j = 0; j < 3; j++) nr[i * 4 + j] = Math.round(q.attributes.normal.getComponent(i, j) * 127); } q.setAttribute('normal', new THREE.BufferAttribute(nr, 4, true)); q.setAttribute('cc', new THREE.BufferAttribute(cc, 4, true)); q.setAttribute('mr', new THREE.BufferAttribute(mr, 4, true)); L.push(q); }); });
  G.lo = mergeGeometries(L); G.lo.computeBoundingSphere(); e.g = G; e.wh = H.wh;
  if (H.cab) { const c = H.cab, k = M.k, dy = M.dy || 0; M.cab = { x: c.x * k, y: c.y * k + dy, z: c.z * k, h: c.h.map(q => [q[0] * k, 0, q[2] * k]), sw: [c.sw[0] * k, c.sw[1] * k + dy, c.sw[2] * k] }; if (c.tg) { const t = c.tg, Y = v => [v[0] * k, v[1] * k + dy, v[2] * k]; M.tg = { t: t.t, sh: t.sh, y: t.y * k + dy, x: t.x * k, r: t.r * k, w: t.w * k, bf: t.bf * k, bw: Math.max(t.bw, t.y + .16) * k + dy, bz: t.bz * k, br: t.br * k + dy, l: t.l.map(q => ({ h: Y(q.h), ax: q.ax, a: q.a, hd: Y(q.hd) })), pg: t.pg.map(q => [q[0], q[1]]) }; } if (G.m) splitDecal(G, c.dp.map(q => q.map(p => [p[0] * k, p[1] * k + dy]))); }
}
/* الخطوط اللي على الباب تنفتح معه */
function splitDecal(G, D) {
  const g = G.m, A = ['position', 'normal', 'uv'].map(n => g.attributes[n]).filter(Boolean), I = g.index, sz = A.map(a => a.itemSize), n = sz.reduce((a, b) => a + b, 0), get = i => { const v = []; A.forEach(a => { for (let c = 0; c < a.itemSize; c++) v.push(a.getComponent(i, c)); }); return v; };
  let T = []; const out = [[], []], big = D.map(q => { let a = 0; q.forEach((p, i) => { const r = q[(i + 1) % q.length]; a += p[0] * r[1] - p[1] * r[0]; }); return a < 0 ? [...q].reverse() : q; });
  for (let i = 0; i < I.count; i += 3) T.push([get(I.getX(i)), get(I.getX(i + 1)), get(I.getX(i + 2))]);
  big.forEach(q => { let ins = T; T = []; q.forEach((a, k) => {
    const b = q[(k + 1) % q.length], nx = a[1] - b[1], ny = b[0] - a[0], keep = [], d = v => (v[0] - a[0]) * nx + (v[1] - a[1]) * ny;
    ins.forEach(t => { const e = t.map(d), c = e.filter(v => v >= 0).length; if (c === 3) return keep.push(t); if (!c) return T.push(t);
      [1, 0].forEach(w => { const P = []; for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; if ((e[i] >= 0) === !!w) P.push(t[i]); if ((e[i] >= 0) !== (e[j] >= 0)) { const s = e[i] / (e[i] - e[j]); P.push(t[i].map((v, m) => v + (t[j][m] - v) * s)); } } for (let i = 1; i < P.length - 1; i++) (w ? keep : T).push([P[0], P[i], P[i + 1]]); }); });
    ins = keep; }); ins.forEach(t => out[t[0][2] + t[1][2] + t[2][2] > 0 ? 1 : 0].push(t)); });
  [['mb', T], ['0m', out[0]], ['1m', out[1]]].forEach(([k, L]) => { const q = new THREE.BufferGeometry(), F = new Float32Array(L.length * 3 * n); let o = 0; L.forEach(t => t.forEach(v => { F.set(v, o); o += n; })); const B = new THREE.InterleavedBuffer(F, n); let c = 0; ['position', 'normal', 'uv'].filter(z => g.attributes[z]).forEach((z, i) => { q.setAttribute(z, new THREE.InterleavedBufferAttribute(B, sz[i], c)); c += sz[i]; }); q.boundingSphere = g.boundingSphere || (g.computeBoundingSphere(), g.boundingSphere); G[k] = q; });
}
/* لوحات سعودية: لكل فريق لوحة برقمها وحروفها. مكان كل لوحة على كل سيارة مقاس من السطح
   [س، ص، ع، ٠ طويلة أو ١ مربعة أو ٢ مربعة كبيرة، الميل] للأمام ثم الخلف */
const PLP = {
  patrol: [[2.407,.74,0,0,0],[-2.193,.892,-.365,2,-.03]],
  pajero: [[2.384,.66,0,0,0],[-2.394,.956,0,0,0]],
  lc: [[2.405,.735,0,0,0],[-2.33,.955,0,0,-.12]],
  fortuner: [[2.406,.59,0,0,.03],[-2.328,1.045,0,0,0]],
  hilux: [[2.545,.54,0,0,0],[-2.422,.65,0,0,-.15]],
  fj: [[2.312,.735,0,0,0],[-2.312,.61,0,0,0]],
  tacoma: [[2.51,.655,0,0,.05],[-2.462,.665,0,0,-.05]],
  gclass: [[2.4,.735,0,0,0],[-2.125,.575,0,0,0]],
  prado: [[2.412,.648,0,0,0],[-2.325,.965,0,0,0]],
  tahoe: [[2.393,.49,0,1,.15],[-2.336,.95,0,0,-.15]],
  raptor: [[2.41,.575,0,0,.03],[-2.394,.56,0,0,-.15]],
  yukon: [[2.404,.51,0,0,0],[-2.382,.535,0,0,-.15]],
  suburban: [[2.405,.49,0,1,-.03],[-2.359,.5,0,1,-.15]],
  sierra: [[2.405,.47,0,0,0],[-2.33,.5,0,0,-.06]],
  silverado: [[2.402,.54,0,0,0],[-2.394,.56,0,0,-.09]],
  defender: [[2.415,.545,0,0,0],[-2.125,.585,0,0,0]],
  dargo: [[2.434,.690,0,0,0],[-2.300,1.195,0,0,.02]],
  pathfinder: [[2.376,.62,0,0,0],[-2.324,.81,0,0,-.15]],
  hiluxth: [[2.404,.578,0,0,0],[-2.412,.662,0,0,0]],
  hiluxjp: [[2.352,.365,0,0,0],[-2.363,.6,0,0,0]],
  corolla: [[2.405,.487,0,0,0],[-2.337,.825,0,0,.1]]
};
const PLN = [['2030', 'أسد', 'ASD'], ['1727', 'صقر', 'XGR'], ['1932', 'نسر', 'NSR'], ['1139', 'بطل', 'BTL'], ['2034', 'سعد', 'SED'], ['1351', 'نهر', 'NHR'], ['1448', 'برق', 'BRG'], ['1446', 'رعد', 'RED']], PLT = [], PLG = {};
function plateTex(i) {
  i = ((i | 0) % PLN.length + PLN.length) % PLN.length; if (PLT[i]) return PLT[i];
  const [num, al, en] = PLN[i], F = '"Readex Pro",Tahoma,Arial,sans-serif', N = num.replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
  const paint = (g, w, h) => {
    g.fillStyle = '#15161a'; g.fillRect(0, 0, w, h);
    const one = (x, y, W, H) => {
      const sw = Math.round(Math.min(W * .15, H * .62)), m = x + (W - sw) * .54, e = x + W - sw, mid = y + H / 2, fs = Math.min(H * .5, W * .135), row = (g, t, a, b, y, r) => { const n = t.length, q = Math.min((b - a) / (n + .35), fs * .92); [...t].forEach((c, k) => g.fillText(c, (a + b) / 2 + (k - (n - 1) / 2) * q * (r ? -1 : 1), y)); }; g.save(); g.fillStyle = '#f8f8f4'; g.beginPath(); g.roundRect(x, y, W, H, 8); g.fill(); g.clip();
      g.strokeStyle = g.fillStyle = '#14151a'; g.lineWidth = 4; g.beginPath(); g.moveTo(m, y); g.lineTo(m, y + H); g.moveTo(e, y); g.lineTo(e, y + H); g.moveTo(x, mid); g.lineTo(e, mid); g.stroke();
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 ' + fs + 'px ' + F; const cy1 = y + H * .27, cy2 = y + H * .775;
      row(g, N, x, m, cy1); row(g, num, x, m, cy2); row(g, al, m, e, cy1, 1); row(g, en, m, e, cy2, 1);
      /* الشريط: نخلة، السعودية، KSA */
      const sx = e + sw / 2, u = H / 112; g.strokeStyle = g.fillStyle = '#0d5c36'; g.lineWidth = 2.6 * u; g.beginPath(); g.moveTo(sx, y + 27 * u); g.lineTo(sx, y + 14 * u); g.stroke(); g.lineWidth = 2 * u; for (let k = 0; k < 5; k++) { const a = -Math.PI * (k + .5) / 5; g.beginPath(); g.moveTo(sx, y + 14 * u); g.quadraticCurveTo(sx + Math.cos(a) * 8 * u, y + 14 * u + Math.sin(a) * 11 * u, sx + Math.cos(a) * 13 * u, y + 17 * u + Math.sin(a) * 5 * u); g.stroke(); }
      g.fillStyle = '#14151a'; g.direction = 'rtl'; g.font = '700 ' + 13 * u + 'px ' + F; g.fillText('السعودية', sx, y + 38 * u, sw - 6); g.direction = 'ltr'; g.font = '700 ' + 17 * u + 'px ' + F; ['K', 'S', 'A'].forEach((c, k) => g.fillText(c, sx, y + (55 + k * 17.5) * u)); g.restore();
    };
    one(8, 8, 496, 105); one(8, 121, 254, 120);
  };
  const c = cnv(512, 256, paint), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = Q.lv > 1 ? 8 : 4;
  try { document.fonts.load('700 40px "Readex Pro"', 'أ1').then(() => { paint(c.getContext('2d'), 512, 256); t.needsUpdate = true; }).catch(() => {}); } catch (e) {}
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: .5 }); env(m); return PLT[i] = m;
}
/* لوحة ورا: لو كانت على باب الشنطة تنفتح معه */
const onGate = M => { const p = PLP[M.id] && PLP[M.id][1], g = M.tg && M.tg.pg; if (!p || !g) return -1; let c = 0; for (let i = 0, j = g.length - 1; i < g.length; j = i++) if ((g[i][1] > p[1]) !== (g[j][1] > p[1]) && p[2] < (g[j][0] - g[i][0]) * (p[1] - g[i][1]) / (g[j][1] - g[i][1]) + g[i][0]) c ^= 1; return c ? (M.tg.l.length > 1 && p[2] > 0 ? 1 : 0) : -1; };
function plateGeo(M, w) {
  const key = M.id + (w || 0); if (key in PLG) return PLG[key]; const P = PLP[M.id]; if (!P) return null; const L = P.map((p, b) => [p, b]).filter(q => w == null || q[1] === w);
  return PLG[key] = mergeGeometries(L.map(([[x, y, z, sq, k], b]) => {
    const W = sq > 1 ? .365 : sq ? .335 : .52, H = sq > 1 ? .228 : sq ? .158 : .118, g = new THREE.BoxGeometry(.02, H + .012, W + .012), uv = g.attributes.uv, R = sq ? [0, 113, 270, 249] : [0, 0, 512, 121];
    for (let i = 0; i < uv.count; i++) { if (i < 4) uv.setXY(i, (R[0] + (R[2] - R[0]) * uv.getX(i)) / 512, 1 - (R[3] + (R[1] - R[3]) * uv.getY(i)) / 256); else uv.setXY(i, .9, .2); }
    if (b) g.rotateY(Math.PI); return g.rotateZ(b ? k : -k).translate(x * M.k - (b ? -1 : 1) * .01, y * M.k + (M.dy || 0), z * M.k);
  }));
}
let CM, CX, SHADOW; const mk = (g, m) => { const o = new THREE.Mesh(g, m); return o; };
function assemble(car, M, hex) {
  const e = CARS[M.id], ud = car.userData, body = ud.body; if (!e || !e.g || body.userData.gw) return; const G = e.g;
  if (!CM) { CM = ccMat({ envMapIntensity: 1, side: THREE.DoubleSide }); CX = ccMat({ transparent: true, depthWrite: false }, true); SHADOW = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }); }
  const near = new THREE.Group(); [['c', CM], ['n', CM], ['p', paintMat(hex)], ['g', MAT.glass], ['G', MAT.glassF], ['t', MAT.tailR], ['m', e.mf ? null : e.mm], ['x', CX]].forEach(([k, m]) => { if (G[k] && m) near.add(mk(G[k], m)); }); if (e.mf && G.m) { const o = mk(G.m, e.mm); o.castShadow = false; body.add(o); ud.dc = o; ud.dm = [e.mf, e.mm]; if (G.mb) { near.add(mk(G.mb, e.mm)); ud.dsp = 1; } }
  /* البابين الأماميين على مفصلاتهم */
  if (M.cab) ud.doors = [0, 1].map(i => { const d = new THREE.Group(), h = M.cab.h[i]; d.position.set(h[0], 0, h[2]); [['p', paintMat(hex)], ['c', CM], ['n', CM], ['g', MAT.glassF], ['x', CX], ['m', e.mm]].forEach(([k, m]) => { const g = G[i + k]; if (g && m) { const o = mk(g, m); o.position.set(-h[0], 0, -h[2]); d.add(o); } }); near.add(d); return d; });
  { const w = onGate(M), pg = plateGeo(M, w < 0 ? null : 0), add = (g, p, h) => { if (!g) return; const o = mk(g, plateTex(ud.pi)); o.name = 'plate'; if (h) o.position.set(-h[0], -h[1], -h[2]); p.add(o); }; add(pg, near);
    /* باب الشنطة أو الحوض على مفصلته: ٠ مسكّر، ١ مفتوح */
    if (M.tg) { const T = M.tg, L = T.l.map((l, i) => { const d = new THREE.Group(), h = l.h; d.position.set(h[0], h[1], h[2]); [['p', paintMat(hex)], ['c', CM], ['n', CM], ['g', MAT.glass], ['t', MAT.tailR], ['x', CX]].forEach(([k, m]) => { const g = G[(i + 2) + k]; if (g && m) { const o = mk(g, m); o.position.set(-h[0], -h[1], -h[2]); d.add(o); } }); if (w === i) add(plateGeo(M, 1), d, h); near.add(d); return d; });
      ud.gate = { k: 0, L, set(k) { this.k = k; L.forEach((d, i) => { d.rotation[T.l[i].ax === 2 ? 'z' : 'y'] = T.l[i].a * k; }); }, hand(i, o) { const l = T.l[i]; L[i].updateWorldMatrix(true, false); return L[i].localToWorld(o.set(l.hd[0] - l.h[0], l.hd[1] - l.h[1], l.hd[2] - l.h[2])); } }; } } body.add(near);
  ud.gwG = new THREE.Group(); car.add(ud.gwG); ud.air = { value: .035 };
  body.userData.gw = e.wh.map((w, i) => {
    const st = new THREE.Group(), sp = new THREE.Group(), gen = !!M.whl, Rw = gen ? w.R : 1, own = gen && M.whl.own, flip = gen && w.sg < 0, rim = mk(gen && !own ? factoryRim(M.whl) : G['w' + i + ':rim'], CM), tg = gen ? factoryTyre(M.whl) : G['w' + i + ':tyre'];
    st.position.set(w.x, w.y, w.z); if (gen && !own) { rim.scale.setScalar(Rw); if (flip) rim.rotation.y = Math.PI; } sp.add(rim); st.add(sp);
    if (tg) { const tm = tyreMat(gen ? 1 : w.R, ud.air), ty = mk(tg, tm); if (gen) { ty.scale.setScalar(Rw); if (flip) ty.rotation.y = Math.PI; } ty.onBeforeRender = () => { tm.userData.A.value = flip ? -sp.rotation.z : sp.rotation.z; }; st.add(ty); }
    ud.gwG.add(st); return { st, sp, front: w.front, R: w.R, y: w.y };
  });
  const lo = mk(G.lo, SHADOW); lo.castShadow = true; body.add(lo); ud.near = near; ud.lo = lo; ud.loM = ccMat({ envMapIntensity: 1 }, false, hex); ud.lodN = null; lod(car, ud.wantN !== false);
}
/* قريبة: التفاصيل كلها. بعيدة: قطعة وحدة خفيفة */
export function lod(car, n) { const u = car.userData; u.wantN = n; if (!u.lo || u.lodN === n) return; u.lodN = n; u.near.visible = u.gwG.visible = n; u.lo.material = n ? SHADOW : u.loM; if (u.dc) { u.dc.material = u.dm[n ? 1 : 0]; if (u.dsp) u.dc.visible = !n; } }
/* هوا الكفرات: من ٣٥ رطل (.035) إلى ١٥ (.16). السيارة تنزل على قد ما ينبسط الكفر */
export function setAir(car, psi) { const u = car.userData; if (!u.air) { u.psi0 = psi; return 0; } const f = .035 + (35 - psi) / 20 * .165; u.air.value = f; return (f - .035) * (u.M.r || .4); }
export function makeCar(mi, hex, pi) {
  baseMats();
  const M = MODELS[mi] || MODELS[0], car = new THREE.Group(), body = new THREE.Group(), W = M.W, front = M.front, rear = M.rear; car.add(body);
  /* ظل ناعم تحت السيارة */
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 2.4).rotateX(-Math.PI / 2), SHM()); sh.position.y = .03; sh.renderOrder = 1; car.add(sh);
  { /* ظل التلامس تحت السيارة (من صورة الظل) */
    if (!AOT) { AOT = new THREE.TextureLoader().load(DIR + '/ao.png'); AOT.colorSpace = THREE.SRGBColorSpace; AOM = new THREE.MeshBasicMaterial({ map: AOT, transparent: true, opacity: .8, depthWrite: false, color: 0x000000, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }); }
    const ao = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.9, (front - rear) * 1.16), AOM); ao.rotation.x = -Math.PI / 2; ao.rotation.z = Math.PI / 2; ao.position.y = .04; ao.renderOrder = 3; car.add(ao); }
  car.userData = { body, wheels: [], M, front, rear, pi: pi | 0 };
  const want = () => { if (car.userData.gone) return; if (carReady(M)) return assemble(car, M, hex); loadCar(M).then(() => { if (carReady(M)) want(); else setTimeout(want, 2000); }); }; want();
  return car;
}
export function dropCar(car) { const u = car.userData; u.gone = 1; if (u.loM) { EM.delete(u.loM); u.loM.dispose(); } if (u.gwG) u.gwG.traverse(o => { if (o.isMesh && o.material.userData.A) { EM.delete(o.material); o.material.dispose(); } }); }
let AOT = null, AOM = null, _sm; const SHM = () => _sm || (_sm = new THREE.MeshBasicMaterial({ map: SHT(), transparent: true, depthWrite: false, opacity: .55 }));
let _sht; function SHT() { if (_sht) return _sht; const c = cnv(128, 64, (g) => { const r = g.createRadialGradient(64, 32, 4, 64, 32, 62); r.addColorStop(0, 'rgba(0,0,0,.8)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.save(); g.scale(1, .5); g.fillRect(0, 0, 128, 128); g.restore(); g.fillStyle = r; g.fillRect(0, 0, 128, 64); }); return _sht = new THREE.CanvasTexture(c); }

