/* سيارات إنجاد: كل سيارة ملف واحد خفيف قطعها مدموجة (الهيكل والصبغ والزجاج)، وكفرات تدور وتلف وتنفش إذا نقص هواها، ونسخة بعيدة خفيفة */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { fbm, sstep, cnv, sandTex } from './sand.js';
import { Q } from './quality.js';

let _st; export function SAND() { return _st || (_st = sandTex()); }
function digTex() {
  const c = cnv(128, 128, (g, w, h) => { const r = g.createRadialGradient(64, 64, 4, 64, 64, 64); r.addColorStop(0, 'rgba(70,38,14,.75)'); r.addColorStop(.55, 'rgba(110,62,26,.45)'); r.addColorStop(1, 'rgba(110,62,26,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); for (let i = 0; i < 220; i++) { g.fillStyle = 'rgba(60,30,10,' + Math.random() * .3 + ')'; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } });
  return new THREE.CanvasTexture(c);
}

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
  MAT.glass = new THREE.MeshPhysicalMaterial({ color: 0x0b1116, metalness: .1, roughness: .04, clearcoat: 1, clearcoatRoughness: .02, envMapIntensity: 1.6, side: THREE.DoubleSide });
  MAT.black = new THREE.MeshStandardMaterial({ color: 0x18191b, roughness: .75, metalness: .05 });
  MAT.trim = new THREE.MeshStandardMaterial({ color: 0x262729, roughness: .55, metalness: .2 });
  MAT.chrome = new THREE.MeshStandardMaterial({ color: 0xdfe3e8, roughness: .12, metalness: 1, envMapIntensity: 1.4 });
  MAT.tire = new THREE.MeshStandardMaterial({ color: 0x1b1b1b, roughness: .95 });
  MAT.rubber = new THREE.MeshStandardMaterial({ color: 0x1d1d1e, roughness: .86, envMapIntensity: .5 });
  MAT.tailR = new THREE.MeshPhysicalMaterial({ color: 0x7d0b0e, emissive: 0x5a0508, emissiveIntensity: .35, roughness: .22, clearcoat: 1, clearcoatRoughness: .05 });
  MAT.white = new THREE.MeshPhysicalMaterial({ color: 0xf3f3ef, roughness: .3, clearcoat: 1, metalness: .2 });
  MAT.sand = new THREE.MeshStandardMaterial({ color: 0xd9a868, roughness: 1 });
  ['glass', 'black', 'trim', 'chrome', 'rubber', 'tailR'].forEach(k => env(MAT[k]));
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
  { id: 'patrol', whl: { s: 'six', ri: .62 }, W: 1.85, r: .43, wx: [-1.4, 1.45], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'pajero', whl: { s: 'six2', ri: .66 }, W: 1.88, r: .415, wx: [-1.095, 1.63], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'lc', whl: { s: 'five2', ri: .62 }, W: 1.95, r: 0.42, wx: [-1.27, 1.49], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'fortuner', W: 1.88, r: .35, wx: [-1.355, 1.4], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'hilux', whl: { s: 'six2', ri: .66 }, W: 1.85, r: .4, wx: [-1.4, 1.6], ar: .5, front: 2.55, rear: -2.55 },
  { id: 'fj', W: 1.95, r: .46, wx: [-1.44, 1.49], ar: .5, front: 2.3, rear: -2.3 },
  { id: 'tacoma', whl: { s: 'six2', ri: .63, m: 'rimBlk' }, W: 1.9, r: .4, wx: [-1.38, 1.72], ar: .5, front: 2.5, rear: -2.5 },
  { id: 'gclass', W: 1.95, r: .43, wx: [-1.33, 1.6], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'prado', whl: { s: 'six', ri: .63 }, W: 1.95, r: 0.38, wx: [-1.3, 1.45], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'tahoe', whl: { s: 'five2', ri: .63, z: .8 }, W: 1.9, r: 0.38, wx: [-1.31, 1.45], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'raptor', W: 1.95, r: 0.355, wx: [-1.37, 1.63], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'yukon', W: 1.96, r: .335, wx: [-1.27, 1.605], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'suburban', whl: { s: 'five', ri: .6 }, W: 1.7, r: 0.345, wx: [-1.23, 1.6], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'sierra', W: 1.64, r: 0.33, wx: [-1.53, 1.6], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'silverado', whl: { s: 'five2', ri: .62, m: 'rimGun', z: .73 }, W: 1.72, r: 0.36, wx: [-1.44, 1.63], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'defender', W: 1.89, r: 0.39, wx: [-1.3, 1.57], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'dargo', W: 1.95, r: .44, wx: [-1.4, 1.44], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'pathfinder', whl: { s: 'six', ri: .64 }, W: 1.9, r: 0.41, wx: [-1.29, 1.6], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'hiluxth', whl: { s: 'steel', ri: .6 }, W: 1.75, r: .358, wx: [-1.1855, 1.5645], ar: .5, front: 2.41, rear: -2.41 },
  { id: 'hiluxjp', whl: { s: 'steel2', ri: .58 }, W: 1.7, r: .36, wx: [-1.185, 1.485], ar: .5, front: 2.4, rear: -2.38 }
];
const CARS = {};
/* نقرا ملف السيارة ونفك ضغطه مرة وحدة، وكل السيارات من نفس الموديل تشترك فيه */
export function loadCar(M) {
  if (CARS[M.id]) return CARS[M.id].p;
  const e = CARS[M.id] = { g: null, p: null };
  e.p = Promise.all([fetch('enjad-cars/' + M.id + '.bin').then(r => { if (!r.ok && r.status) throw new Error(r.status); return r.arrayBuffer(); }), MeshoptDecoder.ready]).then(([b]) => { parse(M, e, b); window.dispatchEvent(new Event('njmodels')); return e; })
    .catch(err => { console.warn('car', M.id, err); delete CARS[M.id]; e.bad = 1; return e; });
  return e.p;
}
export const carReady = M => !!(CARS[M.id] && CARS[M.id].g);
function parse(M, e, b) {
  const n0 = new DataView(b).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n0))), base = 4 + n0, at = q => new Uint8Array(b, base + q[0], q[1]), G = {};
  H.parts.forEach(p => {
    const P = new Uint8Array(p.n * 8), X = new Uint8Array(p.n * 12), I = new Uint8Array(p.t * p.b); MeshoptDecoder.decodeVertexBuffer(P, p.n, 8, at(p.p)); MeshoptDecoder.decodeVertexBuffer(X, p.n, 12, at(p.x)); MeshoptDecoder.decodeIndexBuffer(I, p.t, p.b, at(p.i));
    const q = new Int16Array(P.buffer), pos = new Float32Array(p.n * 3), nor = new Int8Array(p.n * 4), cc = new Uint8Array(p.n * 4), mr = new Uint8Array(p.n * 4);
    for (let i = 0; i < p.n; i++) { for (let k = 0; k < 3; k++) { pos[i * 3 + k] = q[i * 4 + k] / H.s; nor[i * 4 + k] = X[i * 12 + k]; } for (let k = 0; k < 4; k++) cc[i * 4 + k] = X[i * 12 + 4 + k]; mr[i * 4] = X[i * 12 + 8]; mr[i * 4 + 1] = X[i * 12 + 9]; mr[i * 4 + 2] = X[i * 12 + 10]; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true));
    if (p.k !== 'p' && p.k !== 'g' && p.k !== 't' && p.k !== 'm') { g.setAttribute('cc', new THREE.BufferAttribute(cc, 4, true)); g.setAttribute('mr', new THREE.BufferAttribute(mr, 4, true)); }
    if (p.u) { const U = new Uint8Array(p.n * 8); MeshoptDecoder.decodeVertexBuffer(U, p.n, 8, at(p.u)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(U.buffer), 2)); }
    g.setIndex(new THREE.BufferAttribute(p.b === 4 ? new Uint32Array(I.buffer) : new Uint16Array(I.buffer), 1)); g.computeBoundingSphere(); G[p.k] = g;
    if (p.img) { const u = URL.createObjectURL(new Blob([at(p.img)], { type: p.it || 'image/png' })), t = new THREE.TextureLoader().load(u, () => URL.revokeObjectURL(u)); t.colorSpace = THREE.SRGBColorSpace; t.flipY = !!p.fy; if (p.wr) { t.wrapS = p.wr[0]; t.wrapT = p.wr[1]; } e.mm = new THREE.MeshStandardMaterial({ map: t, roughness: .5, transparent: !!p.al, polygonOffset: true, polygonOffsetFactor: -1 }); env(e.mm); if (p.it) { /* خطوط الجنب: تنشاف من بعيد بعد، فوق البودي الخفيف */ t.anisotropy = 4; e.mm.depthWrite = false; e.mf = e.mm.clone(); e.mf.polygonOffsetFactor = -8; e.mf.polygonOffsetUnits = -80; env(e.mf); } }
  });
  /* النسخة البعيدة (وهي اللي ترمي الظل دايم) نزيد لها كفرات بسيطة */
  const L = [G.lo]; H.wh.forEach(w => { [[1, .3, [28, 28, 29], 0, 230], [.6, .32, [150, 153, 157], 120, 110]].forEach(([k, d, c, m, r]) => { const q = new THREE.CylinderGeometry(w.R * k, w.R * k, d, k === 1 ? 18 : 12).rotateX(Math.PI / 2).translate(w.x, w.y, w.z), n = q.attributes.position.count, cc = new Uint8Array(n * 4), mr = new Uint8Array(n * 4), nr = new Int8Array(n * 4); q.deleteAttribute('uv'); for (let i = 0; i < n; i++) { cc.set([c[0], c[1], c[2], 255], i * 4); mr.set([m, r, 0, 0], i * 4); for (let j = 0; j < 3; j++) nr[i * 4 + j] = Math.round(q.attributes.normal.getComponent(i, j) * 127); } q.setAttribute('normal', new THREE.BufferAttribute(nr, 4, true)); q.setAttribute('cc', new THREE.BufferAttribute(cc, 4, true)); q.setAttribute('mr', new THREE.BufferAttribute(mr, 4, true)); L.push(q); }); });
  G.lo = mergeGeometries(L); G.lo.computeBoundingSphere(); e.g = G; e.wh = H.wh;
}
/* عجلة كاملة (كفر وجنط وفحمات) للموديلات اللي عجلاتها الأصلية مكسّرة أو غير واقعية.
   نصف القطر ١ والمركز في الصفر والوجه الظاهر نحو +z، ثم نكبّرها على مقاس السيارة */
const WPART = {};
function spokes(st, ri, z0) {
  /* كل ذراع لوح مستوٍ له حواف مدوّرة، يبدأ من السرّة ويطلع مع ميلان خفيف لحافة الجنط */
  const o = [], r0 = .1, r1 = ri - .02, T = Math.PI * 2;
  const bar = (a, w0, w1, sk) => {
    const s = new THREE.Shape(), tx = Math.cos(sk) * r1, ty = Math.sin(sk) * r1, L = Math.hypot(tx - r0, ty), ux = (tx - r0) / L, uy = ty / L, p = (d, w) => [r0 + ux * d - uy * w, uy * d + ux * w];
    s.moveTo(...p(0, -w0)); s.lineTo(...p(L * .55, -(w0 * .55 + w1 * .45) * .86)); s.lineTo(...p(L, -w1)); s.lineTo(...p(L, w1)); s.lineTo(...p(L * .55, (w0 * .55 + w1 * .45) * .86)); s.lineTo(...p(0, w0)); s.closePath();
    let g = new THREE.ExtrudeGeometry(s, { depth: .045, bevelEnabled: true, bevelThickness: .026, bevelSize: .015, bevelSegments: Q.lv > 1 ? 3 : 1, steps: 1 });
    g.deleteAttribute('uv'); g.translate(0, 0, z0 - .071); g.applyMatrix4(new THREE.Matrix4().makeShear(0, .1, 0, 0, 0, 0)); g.rotateZ(a); g.computeVertexNormals(); o.push(g.index ? g.toNonIndexed() : g);
  };
  const n = st === 'five' || st === 'five2' ? 5 : 6;
  for (let k = 0; k < n; k++) { const a = k * T / n + T / 4;
    if (st === 'five2') { bar(a, .036, .036, .2); bar(a, .036, .036, -.2); }
    else if (st === 'six2') { bar(a, .032, .032, .16); bar(a, .032, .032, -.16); }
    else if (st === 'five') bar(a, .075, .115, 0);
    else bar(a, .06, .085, 0); }
  return o;
}
function wheelParts(st, ri) {
  const hi = Q.lv > 1, key = st + ri + (hi ? 'h' : ''); if (WPART[key]) return WPART[key];
  const V2 = THREE.Vector2, lathe = (pr, n) => new THREE.LatheGeometry(pr.map(p => new V2(p[0], p[1])), n).rotateX(Math.PI / 2), hw = .31, flat = g => { const q = g.index ? g.toNonIndexed() : g; Object.keys(q.attributes).forEach(k => { if (k !== 'position' && k !== 'normal') q.deleteAttribute(k); }); return q; };
  /* الكفر: جدار منفوخ شوي، كتف مدوّر، ومداس فيه خطوط */
  const pr = [[ri - .015, -hw * .8], [ri + .03, -hw * .92], [ri + (1 - ri) * .45, -hw], [.93, -hw * .97], [.975, -hw * .86], [.99, -hw * .72]];
  [-.36, .02, .4].forEach(z => pr.push([.992, z * hw - .02 - hw * .03], [.965, z * hw - .015 - hw * .03], [.965, z * hw + .015 - hw * .03], [.992, z * hw + .02 - hw * .03]));
  pr.push([.99, hw * .72], [.975, hw * .86], [.93, hw * .97], [ri + (1 - ri) * .45, hw], [ri + .03, hw * .92], [ri - .015, hw * .8]);
  const tyre = [flat(lathe(pr, hi ? 56 : 36))];
  for (let k = 0; k < (hi ? 44 : 30); k++) [1, -1].forEach(sg => { const b = new THREE.BoxGeometry(.05, .085, hw * .34); b.translate(.957, 0, sg * hw * .8); b.rotateZ((k + (sg > 0 ? 0 : .5)) * Math.PI * 2 / (hi ? 44 : 30)); tyre.push(flat(b)); });
  /* حافة الجنط والبرميل الداخلي */
  const lip = flat(lathe([[ri - .075, hw * .66], [ri - .035, hw * .8], [ri - .02, hw * .93], [ri + .012, hw * .95], [ri + .018, hw * .86], [ri - .01, hw * .8]].reverse(), 56));
  const barrel = flat(lathe([[ri - .01, hw * .85], [ri - .06, hw * .6], [ri - .08, -hw * .1], [ri - .05, -hw * .85]], 40));
  const back = flat(new THREE.CircleGeometry(ri - .06, 40).translate(0, 0, -hw * .35));
  /* جنط حديد (غمارات الشغل): صحن مقوّس بفتحات صغيرة وطاسة سودا في النص */
  if (st === 'steel' || st === 'steel2') {
    const m = st === 'steel' ? 16 : 8, hr = st === 'steel' ? .031 : .05, rb = ri - .15, z1 = hw * .42, z2 = hw * .78, za = r => z1 + (z2 - z1) * (rb + .075 - r) / .15;
    const face = flat(lathe([[0, hw * .66], [.15, hw * .66], [.17, hw * .6], [.24, hw * .6], [.27, z2 - .012], [rb - .085, z2 + .004], [rb - .07, z2 - .008], [rb + .075, z1], [ri - .055, z1 + .006], [ri - .035, hw * .7]].reverse(), 64)), holes = [];
    for (let k = 0; k < m; k++) holes.push(flat(new THREE.CircleGeometry(hr, 18).scale(1, st === 'steel' ? 1 : 1.35, 1).rotateY(Math.atan2(z2 - z1, .15) * .98).translate(rb, 0, za(rb) + .004).rotateZ((k + .5) * Math.PI * 2 / m)));
    const cap = flat(lathe([[0, hw * .66 + .055], [.06, hw * .66 + .05], [.085, hw * .66 + .03], [.09, hw * .6]].reverse(), 32)), nt = [];
    for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; nt.push(flat(new THREE.CylinderGeometry(.017, .02, .035, 6).rotateX(Math.PI / 2).translate(Math.cos(a) * .125, Math.sin(a) * .125, hw * .66 + .012))); }
    return WPART[key] = { tyre: mergeGeometries(tyre), dark: mergeGeometries([barrel, back, cap, ...holes]), rim: mergeGeometries([lip, face]), chrome: mergeGeometries(nt), disc: mergeGeometries([flat(new THREE.CylinderGeometry(ri * .5, ri * .5, .03, 24).rotateX(Math.PI / 2))]) };
  }
  const sp = spokes(st, ri, hw * .62);
  const hub = flat(lathe([[0, hw * .62 + .062], [.075, hw * .62 + .06], [.095, hw * .62 + .045], [.1, hw * .62 + .02], [.17, hw * .62 + .016], [.195, hw * .62 - .005], [.2, hw * .3]].reverse(), 36));
  const nuts = []; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + .5; nuts.push(flat(new THREE.CylinderGeometry(.017, .02, .03, 6).rotateX(Math.PI / 2).translate(Math.cos(a) * .138, Math.sin(a) * .138, hw * .62 + .028))); }
  const disc = [flat(new THREE.CylinderGeometry(ri * .72, ri * .72, .03, 40).rotateX(Math.PI / 2).translate(0, 0, hw * .02))];
  return WPART[key] = { tyre: mergeGeometries(tyre), dark: mergeGeometries([barrel, back]), rim: mergeGeometries([lip, ...sp, hub]), chrome: mergeGeometries(nuts), disc: mergeGeometries(disc) };
}
/* الجنط قطعة وحدة: كل جزء (الحافة والأذرع والمسامير والفحمات) بلونه ولمعته */
const RIMC = { rimSil: [180, 184, 189, .85, .34], rimGun: [93, 97, 102, .85, .36], rimBlk: [36, 38, 42, .7, .38] }, RIMG = {};
function rimGeo(w) {
  const key = w.s + w.ri + (w.m || '') + Q.lv; if (RIMG[key]) return RIMG[key]; const P = wheelParts(w.s, w.ri || .64), C = { dark: [43, 45, 48, .6, .6], rim: RIMC[w.m || 'rimSil'], chrome: [223, 227, 232, 1, .12], disc: [85, 88, 92, .85, .45] };
  return RIMG[key] = mergeGeometries(Object.keys(C).map(k => { const g = P[k].clone(), n = g.attributes.position.count, c = C[k], cc = new Uint8Array(n * 4), mr = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { cc.set([c[0], c[1], c[2], 255], i * 4); mr.set([c[3] * 255, c[4] * 255, 0, 0], i * 4); } g.setAttribute('cc', new THREE.BufferAttribute(cc, 4, true)); g.setAttribute('mr', new THREE.BufferAttribute(mr, 4, true)); return g; }));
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
  hiluxjp: [[2.352,.365,0,0,0],[-2.363,.6,0,0,0]]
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
function plateGeo(M) {
  if (PLG[M.id]) return PLG[M.id]; const P = PLP[M.id]; if (!P) return null;
  return PLG[M.id] = mergeGeometries(P.map(([x, y, z, sq, k], b) => {
    const W = sq > 1 ? .365 : sq ? .335 : .52, H = sq > 1 ? .228 : sq ? .158 : .118, g = new THREE.BoxGeometry(.02, H + .012, W + .012), uv = g.attributes.uv, R = sq ? [0, 113, 270, 249] : [0, 0, 512, 121];
    for (let i = 0; i < uv.count; i++) { if (i < 4) uv.setXY(i, (R[0] + (R[2] - R[0]) * uv.getX(i)) / 512, 1 - (R[3] + (R[1] - R[3]) * uv.getY(i)) / 256); else uv.setXY(i, .9, .2); }
    if (b) g.rotateY(Math.PI); return g.rotateZ(b ? k : -k).translate(x - (b ? -1 : 1) * .01, y, z);
  }));
}
let CM, CX, SHADOW; const mk = (g, m) => { const o = new THREE.Mesh(g, m); return o; };
function assemble(car, M, hex) {
  const e = CARS[M.id], ud = car.userData, body = ud.body; if (!e || !e.g || body.userData.gw) return; const G = e.g;
  if (!CM) { CM = ccMat({ envMapIntensity: 1, side: THREE.DoubleSide }); CX = ccMat({ transparent: true, depthWrite: false }, true); SHADOW = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }); }
  const near = new THREE.Group(); [['c', CM], ['p', paintMat(hex)], ['g', MAT.glass], ['t', MAT.tailR], ['m', e.mf ? null : e.mm], ['x', CX]].forEach(([k, m]) => { if (G[k] && m) near.add(mk(G[k], m)); }); if (e.mf && G.m) { const o = mk(G.m, e.mm); o.castShadow = false; body.add(o); ud.dc = o; ud.dm = [e.mf, e.mm]; } { const pg = plateGeo(M); if (pg) { const o = mk(pg, plateTex(ud.pi)); o.name = 'plate'; near.add(o); } } body.add(near);
  ud.gwG = new THREE.Group(); car.add(ud.gwG); ud.air = { value: .035 };
  body.userData.gw = e.wh.map((w, i) => {
    const st = new THREE.Group(), sp = new THREE.Group(), gen = !!M.whl, Rw = gen ? (M.whl.r || w.R) : 1, flip = gen && w.sg < 0, rim = mk(gen ? rimGeo(M.whl) : G['w' + i + ':rim'], CM), tg = gen ? wheelParts(M.whl.s, M.whl.ri || .64).tyre : G['w' + i + ':tyre'];
    st.position.set(w.x, w.y, w.z); if (gen) { rim.scale.set(Rw, Rw, Rw * (M.whl.w || 1)); if (flip) rim.rotation.y = Math.PI; } sp.add(rim); st.add(sp);
    if (tg) { const tm = tyreMat(gen ? 1 : w.R, ud.air), ty = mk(tg, tm); ty.scale.copy(rim.scale); ty.rotation.y = rim.rotation.y; ty.onBeforeRender = () => { tm.userData.A.value = flip ? -sp.rotation.z : sp.rotation.z; }; st.add(ty); }
    ud.gwG.add(st); return { st, sp, front: w.front, R: w.R, y: w.y };
  });
  const lo = mk(G.lo, SHADOW); lo.castShadow = true; body.add(lo); ud.near = near; ud.lo = lo; ud.loM = ccMat({ envMapIntensity: 1 }, false, hex); ud.lodN = null; lod(car, ud.wantN !== false);
}
/* قريبة: التفاصيل كلها. بعيدة: قطعة وحدة خفيفة */
export function lod(car, n) { const u = car.userData; u.wantN = n; if (!u.lo || u.lodN === n) return; u.lodN = n; u.near.visible = u.gwG.visible = n; u.lo.material = n ? SHADOW : u.loM; if (u.dc) u.dc.material = u.dm[n ? 1 : 0]; }
/* هوا الكفرات: من ٣٥ رطل (.035) إلى ١٥ (.16). السيارة تنزل على قد ما ينبسط الكفر */
export function setAir(car, psi) { const u = car.userData; if (!u.air) { u.psi0 = psi; return 0; } const f = .035 + (35 - psi) / 20 * .165; u.air.value = f; return (f - .035) * (u.M.r || .4); }
export function makeCar(mi, hex, pi) {
  baseMats();
  const M = MODELS[mi] || MODELS[0], car = new THREE.Group(), body = new THREE.Group(), W = M.W, front = M.front, rear = M.rear; car.add(body);
  /* رمل الغراز حول الكفرات */
  const mounds = new THREE.Group(); mounds.visible = false;
  /* الرمل المتكوّم حول السيارة الغارزة: عند الكفرات، قدّام الصدام، وكومتين وراها من التفحيط */
  const bg = new THREE.PlaneGeometry(9.6, 5.2, Q.lv ? 56 : 40, Q.lv ? 32 : 22).rotateX(-Math.PI / 2), bp = bg.attributes.position, bu = bg.attributes.uv, gs = (a, b) => Math.exp(-(a * a + b * b));
  for (let k = 0; k < bp.count; k++) {
    const x = bp.getX(k) - .4, z = bp.getZ(k), n = fbm(x * 1.7 + M.W * 9, z * 1.7 + 4, 3); let y = -.3 + gs(x / 2.6, z / 1) * .2 + gs((x - front - .15) / .55, z / 1.15) * .42;
    for (const wx of M.wx) for (const sg of [-1, 1]) y += gs((x - wx - .1) / .85, (z - sg * (W / 2 + .16)) / .5) * .56;
    for (const sg of [-1, 1]) y += gs((x - M.wx[0] + 1.75) / .95, (z - sg * (W / 2 + .02)) / .55) * .78 - gs((x - M.wx[0] + .62) / .4, (z - sg * (W / 2 - .15)) / .3) * .34;
    bp.setXYZ(k, x, y * (.72 + n * .62) - (y > 0 ? 0 : .06), z); bu.setXY(k, x / 1900, z / 1900);
  }
  { const ca = new Float32Array(bp.count * 4); for (let k = 0; k < bp.count; k++) ca.set([1, 1, 1, sstep(-.16, .1, bp.getY(k)) * sstep(2.6, 2.1, Math.abs(bp.getZ(k)))], k * 4); bg.setAttribute('color', new THREE.BufferAttribute(ca, 4)); }
  bg.computeVertexNormals(); const berm = new THREE.Mesh(bg, BERM().clone()); berm.receiveShadow = berm.castShadow = true; mounds.add(berm);
  /* عدّة الطلعة: صاجات رمل تحت الكفرات الخلفية وكريك مغروز جنب السيارة */
  const kit = new THREE.Group(), pm = PLANK(); kit.visible = false;
  [-1, 1].forEach(sg => { const p = new THREE.Mesh(new THREE.BoxGeometry(1.9, .05, .42), pm); p.position.set(M.wx[0] + 1.2, .1, sg * (W / 2 + .02)); p.rotation.z = .07; p.castShadow = true; kit.add(p); });
  const hw2 = new THREE.MeshStandardMaterial({ color: 0x7a5230, roughness: .8 }), sv = new THREE.Group(), hd = new THREE.Mesh(new THREE.CylinderGeometry(.025, .028, 1.25, 8), hw2), gr3 = new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, .24, 8).rotateX(Math.PI / 2), hw2), bl = new THREE.Mesh(new THREE.BoxGeometry(.05, .42, .3), MAT.trim);
  hd.position.y = .85; gr3.position.y = 1.48; bl.position.y = .12; sv.add(hd, gr3, bl); sv.children.forEach(o => { o.castShadow = true; }); sv.position.set(M.wx[0] - .3, .05, W / 2 + 1.05); sv.rotation.set(.22, .4, -.16); kit.add(sv); mounds.add(kit);
  const dm = new THREE.MeshBasicMaterial({ map: DIG(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
  M.wx.forEach((wx, wi) => [1, -1].forEach(sg => { const dg = new THREE.Mesh(new THREE.PlaneGeometry(wi ? 1.6 : 2.6, 1.1).rotateX(-Math.PI / 2), dm); dg.position.set(wx - (wi ? 0 : .5), .02, sg * (W / 2 - .12)); dg.name = 'dig'; mounds.add(dg); }));
  car.add(mounds);
  /* ظل ناعم تحت السيارة */
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 2.4).rotateX(-Math.PI / 2), SHM()); sh.position.y = .03; sh.renderOrder = 1; car.add(sh);
  { /* ظل التلامس تحت السيارة (من صورة الظل) */
    if (!AOT) { AOT = new THREE.TextureLoader().load('enjad-cars/ao.png'); AOT.colorSpace = THREE.SRGBColorSpace; AOM = new THREE.MeshBasicMaterial({ map: AOT, transparent: true, opacity: .8, depthWrite: false, color: 0x000000, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }); }
    const ao = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.9, (front - rear) * 1.16), AOM); ao.rotation.x = -Math.PI / 2; ao.rotation.z = Math.PI / 2; ao.position.y = .04; ao.renderOrder = 3; car.add(ao); }
  car.userData = { body, wheels: [], M, front, rear, mounds, berm, kit, pi: pi | 0 };
  if (carReady(M)) assemble(car, M, hex); else loadCar(M).then(() => { if (carReady(M)) assemble(car, M, hex); });
  return car;
}
export function dropCar(car) { const u = car.userData; if (u.loM) { EM.delete(u.loM); u.loM.dispose(); } u.berm.geometry.dispose(); u.berm.material.dispose(); if (u.gwG) u.gwG.traverse(o => { if (o.isMesh && o.material.userData.A) { EM.delete(o.material); o.material.dispose(); } }); }
let AOT = null, AOM = null, _dg, _sm; const DIG = () => _dg || (_dg = digTex()), SHM = () => _sm || (_sm = new THREE.MeshBasicMaterial({ map: SHT(), transparent: true, depthWrite: false, opacity: .55 }));
let _bm; function BERM() { return _bm || (_bm = new THREE.MeshLambertMaterial({ color: 0xd8a068, vertexColors: true, transparent: true, normalMap: SAND(), normalScale: new THREE.Vector2(.5, .5) })); }
let _pk; function PLANK() { if (_pk) return _pk; const c = cnv(256, 64, (g, w, h) => { g.fillStyle = '#d9641c'; g.fillRect(0, 0, w, h); g.fillStyle = '#7c3208'; for (let x = 14; x < w; x += 22) for (let y = 12; y < h; y += 20) { g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); } g.fillStyle = 'rgba(205,140,80,.4)'; for (let k = 0; k < 70; k++) g.fillRect(Math.random() * w, Math.random() * h, 12, 3); }), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return _pk = new THREE.MeshStandardMaterial({ map: t, roughness: .7, envMapIntensity: .3 }); }
let _sht; function SHT() { if (_sht) return _sht; const c = cnv(128, 64, (g) => { const r = g.createRadialGradient(64, 32, 4, 64, 32, 62); r.addColorStop(0, 'rgba(0,0,0,.8)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.save(); g.scale(1, .5); g.fillRect(0, 0, 128, 128); g.restore(); g.fillStyle = r; g.fillRect(0, 0, 128, 64); }); return _sht = new THREE.CanvasTexture(c); }

