/* إنجاد ثلاثي الأبعاد: عالم صحراوي واقعي، سيارات جيب، غراز حقيقي، ليل ومطر وكاميرا سينمائية.
   يُبنى بـ esbuild إلى src/enjad3d.js ويتحمّل فقط لما تفتح اللعبة. */
import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { audioInit, audioFrame, sfx, audioMute, audioMuted } from './audio.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { fbm, hash, sstep, nafud, nafudShader, cnv, sandTex, dotTex, WIND, saduBand, bannerTex, woolTex, sideView } from './sand.js';
import { makeTV } from './tv.js';
import { makeLife } from './life.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';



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
function cell(A, v) { let a = 0, b = A.length - 1; if (v <= A[0] || v >= A[b]) return -1; while (b - a > 1) { const m = (a + b) >> 1; if (A[m] <= v) a = m; else b = m; } return a; }
function height(x, z) {
  if (!HG) return rawH(x, z);
  const i = cell(HX, x), j = cell(HZ, z); if (i < 0 || j < 0) return rawH(x, z);
  const n = HX.length, u = (x - HX[i]) / (HX[i + 1] - HX[i]), v = (z - HZ[j]) / (HZ[j + 1] - HZ[j]), a = HG[j * n + i], d = HG[j * n + i + 1], b = HG[(j + 1) * n + i], c = HG[(j + 1) * n + i + 1];
  return u + v <= 1 ? a + (d - a) * u + (b - a) * v : c + (b - c) * (1 - u) + (d - c) * (1 - v);
}
function rawH(x, z) {
  let h = nafud(x, z) + taas(x, z);
  const dp = Math.hypot(x - PIT.x, z - PIT.z), base = TY[0];
  const pw = sstep(42, 14, dp); h = h * (1 - pw) + (base - 1.6 * Math.exp(-(dp * dp) / (2 * 13 * 13)) + fbm(x * .25, z * .25, 3) * .7) * pw;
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
function digTex() {
  const c = cnv(128, 128, (g, w, h) => { const r = g.createRadialGradient(64, 64, 4, 64, 64, 64); r.addColorStop(0, 'rgba(70,38,14,.75)'); r.addColorStop(.55, 'rgba(110,62,26,.45)'); r.addColorStop(1, 'rgba(110,62,26,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); for (let i = 0; i < 220; i++) { g.fillStyle = 'rgba(60,30,10,' + Math.random() * .3 + ')'; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } });
  return new THREE.CanvasTexture(c);
}
function signTex(txt, bg, fg, w, h, fs) {
  const c = cnv(w || 256, h || 128, (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 8; g.strokeRect(8, 8, W - 16, H - 16); g.fillStyle = fg; g.font = '900 ' + (fs || 64) + 'px "Readex Pro",Tahoma,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; g.fillText(txt, W / 2, H / 2 + 4); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function treadTex() { const c = cnv(64, 256, (g, w, h) => { g.fillStyle = '#1a1a1a'; g.fillRect(0, 0, w, h); g.fillStyle = '#0b0b0b'; for (let y = 0; y < h; y += 16) { g.fillRect(4, y, 24, 8); g.fillRect(36, y + 8, 24, 8); } }); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }

/* ========== المواد ========== */
const MAT = {};
function paintMat(hex, g, mt) {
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
  return MAT[k] = m;
}
function baseMats() {
  if (MAT.glass) return;
  MAT.glass = new THREE.MeshPhysicalMaterial({ color: 0x0b1116, metalness: .1, roughness: .04, clearcoat: 1, clearcoatRoughness: .02, envMapIntensity: 1.6, side: THREE.DoubleSide });
  MAT.black = new THREE.MeshStandardMaterial({ color: 0x18191b, roughness: .75, metalness: .05 });
  MAT.trim = new THREE.MeshStandardMaterial({ color: 0x262729, roughness: .55, metalness: .2 });
  MAT.chrome = new THREE.MeshStandardMaterial({ color: 0xdfe3e8, roughness: .12, metalness: 1, envMapIntensity: 1.4 });
  MAT.alloy = new THREE.MeshStandardMaterial({ color: 0xa9adb3, roughness: .3, metalness: .9 });
  const tt = treadTex(); tt.repeat.set(1, 6);
  MAT.tire = new THREE.MeshStandardMaterial({ color: 0x1b1b1b, roughness: .95, map: tt });
  MAT.tireSide = new THREE.MeshStandardMaterial({ color: 0x161616, roughness: .9 });
  MAT.rubber = new THREE.MeshStandardMaterial({ color: 0x1d1d1e, roughness: .86, envMapIntensity: .5 });
  MAT.rimIn = new THREE.MeshStandardMaterial({ color: 0x2b2d30, roughness: .6, metalness: .6, side: THREE.DoubleSide });
  MAT.rimSil = new THREE.MeshStandardMaterial({ color: 0xb4b8bd, roughness: .34, metalness: .85 });
  MAT.rimGun = new THREE.MeshStandardMaterial({ color: 0x5d6166, roughness: .36, metalness: .85 });
  MAT.rimBlk = new THREE.MeshStandardMaterial({ color: 0x24262a, roughness: .38, metalness: .7 });
  MAT.tailR = new THREE.MeshPhysicalMaterial({ color: 0x7d0b0e, emissive: 0x5a0508, emissiveIntensity: .35, roughness: .22, clearcoat: 1, clearcoatRoughness: .05 });
  MAT.lens = new THREE.MeshPhysicalMaterial({ color: 0xdfe6ea, metalness: 0, roughness: .04, clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: 1.3, transparent: true, opacity: .22, depthWrite: false });
  MAT.disc = new THREE.MeshStandardMaterial({ color: 0x55585c, roughness: .45, metalness: .85 });
  MAT.head = new THREE.MeshStandardMaterial({ color: 0xf4f1e6, emissive: 0xfff2c4, emissiveIntensity: .25, roughness: .1, metalness: .3 });
  MAT.tail = new THREE.MeshStandardMaterial({ color: 0x8a0d10, emissive: 0xff1a1a, emissiveIntensity: .35, roughness: .2 });
  MAT.amber = new THREE.MeshStandardMaterial({ color: 0xd98a1a, emissive: 0xff9a1a, emissiveIntensity: .2, roughness: .2 });
  MAT.can = new THREE.MeshStandardMaterial({ color: 0xb81e1a, roughness: .45, metalness: .3 });
  MAT.canvas = new THREE.MeshStandardMaterial({ color: 0x6b5a3e, roughness: .95 });
  MAT.white = new THREE.MeshPhysicalMaterial({ color: 0xf3f3ef, roughness: .3, clearcoat: 1, metalness: .2 });
  MAT.sand = new THREE.MeshStandardMaterial({ color: 0xd9a868, roughness: 1 });
}

/* ========== السيارات ==========
   كل موديل: طول، عرض، عجلات، شكل الهيكل السفلي، الكابينة، النوافذ، وإضافات. المحور x للأمام. */
const MODELS = [
  /* موديلات حقيقية (GLB) يحمّلها اللاعب عند الحاجة: الطول 4.8 م، المقدمة نحو +x */
  { id: 'patrol', glb: 'enjad-cars/patrol.glb', mats: { '@mesh_0': 'chrome' }, whl: { s: 'six', ri: .62 }, W: 1.85, r: .43, wx: [-1.4, 1.45], ar: .5, front: 2.4, rear: -2.4, wcut: { '@mesh_8': 'alloy' } },
  { id: 'pajero', glb: 'enjad-cars/pajero.glb', whl: { s: 'six2', ri: .66 }, W: 1.88, r: .415, wx: [-1.095, 1.63], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'lc', glb: 'enjad-cars/lc200.glb', whl: { s: 'five2', ri: .62 }, W: 1.95, r: 0.42, wx: [-1.27, 1.49], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'fortuner', glb: 'enjad-cars/fortuner.glb', std: 1, W: 1.88, r: .35, wx: [-1.355, 1.4], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'hilux', glb: 'enjad-cars/hilux.glb', whl: { s: 'six2', ri: .66 }, W: 1.85, r: .4, wx: [-1.4, 1.6], ar: .5, front: 2.55, rear: -2.55 },
  { id: 'fj', glb: 'enjad-cars/fj.glb', W: 1.95, r: .46, wx: [-1.44, 1.49], ar: .5, front: 2.3, rear: -2.3 },
  { id: 'tacoma', glb: 'enjad-cars/tacoma.glb', whl: { s: 'six2', ri: .63, m: 'rimBlk' }, W: 1.9, r: .4, wx: [-1.38, 1.72], ar: .5, front: 2.5, rear: -2.5 },
  { id: 'gclass', glb: 'enjad-cars/gclass.glb', W: 1.95, r: .43, wx: [-1.33, 1.6], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'prado', glb: 'enjad-cars/prado.glb', whl: { s: 'six', ri: .63 }, W: 1.95, r: 0.38, wx: [-1.3, 1.45], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'tahoe', glb: 'enjad-cars/tahoe.glb', whl: { s: 'five2', ri: .63, z: .8 }, W: 1.9, r: 0.38, wx: [-1.31, 1.45], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'raptor', glb: 'enjad-cars/raptor.glb', W: 1.95, r: 0.355, wx: [-1.37, 1.63], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'yukon', glb: 'enjad-cars/yukon.glb', mats: { tire_01: 'rubber' }, W: 1.96, r: .335, wx: [-1.27, 1.605], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'suburban', glb: 'enjad-cars/suburban.glb', whl: { s: 'five', ri: .6 }, W: 1.7, r: 0.345, wx: [-1.23, 1.6], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'sierra', glb: 'enjad-cars/sierra.glb', W: 1.64, r: 0.33, wx: [-1.53, 1.6], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'silverado', glb: 'enjad-cars/silverado.glb', whl: { s: 'five2', ri: .62, m: 'rimGun', z: .73 }, W: 1.72, r: 0.36, wx: [-1.44, 1.63], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'defender', glb: 'enjad-cars/defender.glb', W: 1.89, r: 0.39, wx: [-1.3, 1.57], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'dargo', glb: 'enjad-cars/dargo.glb', W: 1.93, r: 0.38, wx: [-1.4, 1.425], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'pathfinder', glb: 'enjad-cars/pathfinder.glb', whl: { s: 'six', ri: .64 }, W: 1.9, r: 0.41, wx: [-1.29, 1.6], ar: .5, front: 2.4, rear: -2.4 },
  { id: 'hiluxth', glb: 'enjad-cars/hiluxth.glb', std: 1, whl: { s: 'steel', ri: .6 }, W: 1.75, r: .358, wx: [-1.1855, 1.5645], ar: .5, front: 2.41, rear: -2.41 },
  { id: 'hiluxjp', glb: 'enjad-cars/hiluxjp.glb', std: 1, whl: { s: 'steel2', ri: .58 }, W: 1.7, r: .36, wx: [-1.185, 1.485], ar: .5, front: 2.4, rear: -2.38 }
];
/* تحميل الموديلات الحقيقية مرة واحدة والاحتفاظ بها */
let AOT = null, AOM = null;
const GLB = {};
function loadGLB(M) {
  if (GLB[M.id]) return GLB[M.id].p;
  const ld = new GLTFLoader(); ld.setMeshoptDecoder(MeshoptDecoder);
  const e = GLB[M.id] = { scene: null, p: null };
  e.p = ld.loadAsync(M.glb).then(g => { e.scene = g.scene; g.scene.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); window.dispatchEvent(new Event('njmodels')); return e; }).catch(err => { e.err = err; console.warn('glb', M.id, err); return e; });
  return e.p;
}
/* ارتفاع كل نقطة عن أرض السيارة (لغبار البر على الجزء السفلي) */
function carY(o, root) {
  const g = o.geometry; if (g.attributes.carY) return;
  root.updateMatrixWorld(true);
  const m = new THREE.Matrix4().copy(root.matrixWorld).invert().multiply(o.matrixWorld);
  const p = g.attributes.position, a = new Float32Array(p.count), v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m); a[i] = v.y; }
  g.setAttribute('carY', new THREE.BufferAttribute(a, 1));
}
/* بعض الملفات اتجاهات أسطحها مضغوطة فتطلع السيارة كأنها مصدومة: نعيد حسابها بنعومة مع حفظ الحواف الحادة */
function creaseNormals(o, deg) {
  let g = o.geometry; if (g.userData.cr) { o.geometry = g.userData.cr; return; }
  const orig = g; if (g.index) g = g.toNonIndexed();
  const p = g.attributes.position, c = p.count, N = new Float32Array(c * 3), groups = new Map(), q = x => Math.round(x * 2e3);
  const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), ct = Math.cos(deg * Math.PI / 180);
  for (let i = 0; i < c - 2; i += 3) {
    A.fromBufferAttribute(p, i); B.fromBufferAttribute(p, i + 1); C.fromBufferAttribute(p, i + 2); C.sub(B); A.sub(B); C.cross(A).normalize();
    for (let j = 0; j < 3; j++) { N.set([C.x, C.y, C.z], (i + j) * 3); const k = q(p.getX(i + j)) + ',' + q(p.getY(i + j)) + ',' + q(p.getZ(i + j)); let l = groups.get(k); if (!l) groups.set(k, l = []); l.push(i + j); }
  }
  const O = new Float32Array(c * 3);
  for (const l of groups.values()) for (const i of l) {
    let x = 0, y = 0, z = 0;
    for (const j of l) { const d = N[i * 3] * N[j * 3] + N[i * 3 + 1] * N[j * 3 + 1] + N[i * 3 + 2] * N[j * 3 + 2]; if (d >= ct) { x += N[j * 3]; y += N[j * 3 + 1]; z += N[j * 3 + 2]; } }
    const s = Math.hypot(x, y, z) || 1; O[i * 3] = x / s; O[i * 3 + 1] = y / s; O[i * 3 + 2] = z / s;
  }
  g.setAttribute('normal', new THREE.BufferAttribute(O, 3)); orig.userData.cr = g; o.geometry = g;
}
/* نقسم الجنط: الوجه الظاهر فضي، والجزء الداخلي غامق حتى ما يبان كأنه جنط بلا كفر */
function splitZ(o, thr, a, b) {
  const g = o.geometry;
  if (!g.userData.sz) {
    const pa = g.attributes.position, ix = g.index ? g.index.array : null, n = ix ? ix.length : pa.count, A = [], B = [];
    for (let t = 0; t < n; t += 3) {
      const i0 = ix ? ix[t] : t, i1 = ix ? ix[t + 1] : t + 1, i2 = ix ? ix[t + 2] : t + 2;
      const z = (Math.abs(pa.getZ(i0)) + Math.abs(pa.getZ(i1)) + Math.abs(pa.getZ(i2))) / 3;
      (z < thr ? B : A).push(i0, i1, i2);
    }
    g.setIndex(A.concat(B)); g.clearGroups(); g.addGroup(0, A.length, 0); g.addGroup(A.length, B.length, 1); g.userData.sz = 1;
  }
  o.material = [MAT[a], MAT[b]];
}
/* أجزاء من الجنط مرسومة بنفس مادة الصبغ: نخلي اللي داخل دائرة العجلة معدن */
function splitW(o, root, M, pm, b) {
  const g = o.geometry;
  if (!g.userData.sw) {
    root.updateMatrixWorld(true);
    const m = new THREE.Matrix4().copy(root.matrixWorld).invert().multiply(o.matrixWorld);
    const pa = g.attributes.position, ix = g.index ? g.index.array : null, n = ix ? ix.length : pa.count, A = [], B = [], v = new THREE.Vector3(), c = new THREE.Vector3();
    for (let t = 0; t < n; t += 3) {
      const i0 = ix ? ix[t] : t, i1 = ix ? ix[t + 1] : t + 1, i2 = ix ? ix[t + 2] : t + 2; c.set(0, 0, 0);
      for (const i of [i0, i1, i2]) c.add(v.fromBufferAttribute(pa, i)); c.multiplyScalar(1 / 3).applyMatrix4(m);
      (M.wx.some(x => Math.hypot(c.x - x, c.y - M.r) < M.r * .82) ? B : A).push(i0, i1, i2);
    }
    g.setIndex(A.concat(B)); g.clearGroups(); g.addGroup(0, A.length, 0); g.addGroup(A.length, B.length, 1); g.userData.sw = 1;
  }
  o.material = [pm, MAT[b]];
}
function skinGLB(root, hex, M) {
  baseMats();
  const map = (M && M.mats) || {};
  root.traverse(o => {
    if (!o.isMesh) return;
    if (M && M.sm) creaseNormals(o, M.sm);
    const nm = o.material && o.material.name, k = map[nm] || map['@' + o.name] || (M && M.std && (nm === 'paint' || MAT[nm]) ? nm : undefined);
    /* بعض الموديلات أسماء موادها مختلفة: نحدد لكل مادة هل هي صبغ أو زجاج أو إطار ... */
    if (k === 'paint' || (!k && nm === 'paint')) { carY(o, root); o.material = paintMat(hex, true, M && M.mt); const w = M && M.wcut && M.wcut['@' + o.name]; if (w) splitW(o, root, M, o.material, w); }
    else if (k && MAT[k]) { o.material = MAT[k]; const c = M.cut && M.cut['@' + o.name]; if (c) splitZ(o, c[0], k, c[1]); }
    else if (nm === 'glass') { o.material = MAT.glass; }
    else if (nm === 'tire') { o.material = MAT.rubber; }
    else if (nm === 'tail') { o.material = MAT.tailR; }
    else if (o.material) {
      const m = o.material; if (m.transmission) m.transmission = 0; if (m.opacity < 1 && m.transparent) { m.depthWrite = false; }
      if ('envMapIntensity' in m) m.envMapIntensity = 1;
    }
  });
}
/* نفصل الكفرات الأربع من الموديل عشان تدور وتلف: نقسم كل مجسم لقطعه المتصلة، ونلقى الكفر (القطعة الدائرية)، ثم ناخذ اللي داخله */
function pieces(o, m) {
  const g = o.geometry, p = g.attributes.position, n = p.count, par = new Int32Array(n), V = new Float32Array(n * 3), v = new THREE.Vector3(), map = new Map();
  const find = a => { while (par[a] !== a) { par[a] = par[par[a]]; a = par[a]; } return a; };
  for (let i = 0; i < n; i++) { par[i] = i; v.fromBufferAttribute(p, i).applyMatrix4(m); V.set([v.x, v.y, v.z], i * 3); const k = Math.round(v.x * 1e3) + ',' + Math.round(v.y * 1e3) + ',' + Math.round(v.z * 1e3), q = map.get(k); if (q == null) map.set(k, i); else par[i] = q; }
  const ix = g.index ? g.index.array : null, N = ix ? ix.length : n, at = t => ix ? ix[t] : t;
  for (let t = 0; t < N; t += 3) { const a = find(at(t)), b = find(at(t + 1)), c = find(at(t + 2)); par[b] = a; par[find(c)] = find(a); }
  const box = new Map();
  for (let i = 0; i < n; i++) { const k = find(i); let b = box.get(k); if (!b) box.set(k, b = [9, 9, 9, -9, -9, -9]); for (let q = 0; q < 3; q++) { const e = V[i * 3 + q]; if (e < b[q]) b[q] = e; if (e > b[q + 3]) b[q + 3] = e; } }
  return { o, m, V, N, at, find, n, box };
}
function splitWheels(inst, M) {
  inst.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(inst.matrixWorld).invert(), meshes = [], out = []; inst.traverse(o => { if (o.isMesh) meshes.push(o); });
  if (M.wh === undefined) {
    const P = meshes.map(o => pieces(o, new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld))), cen = []; M.wh = null;
    M.wx.forEach(wx => [1, -1].forEach(sg => { let best = null; P.forEach(q => q.box.forEach(b => { const dx = b[3] - b[0], dy = b[4] - b[1], cx = (b[0] + b[3]) / 2, cy = (b[1] + b[4]) / 2, cz = (b[2] + b[5]) / 2; if (cz * sg > M.W * .25 && dx > M.r * 1.5 && dx < M.r * 2.5 && Math.abs(dx - dy) < dx * .08 && Math.hypot(cx - wx, cy - M.r) < M.r * .4 && b[5] - b[2] < .7 && (!best || dx > best.R * 2)) best = { x: cx, y: cy, z: cz, R: dx / 2, sg, front: wx > 0 }; })); if (best) cen.push(best); }));
    if (cen.length === 4) {
      M.wh = cen;
      P.forEach(q => {
        const far = new Map(), g = q.o.geometry; for (let i = 0; i < q.n; i++) { const k = q.find(i), f = far.get(k) || [0, 0, 0, 0]; cen.forEach((c, w) => { const d = q.V[i * 3 + 2] * c.sg < c.sg * c.z - .42 ? 9 : Math.hypot(q.V[i * 3] - c.x, q.V[i * 3 + 1] - c.y); if (d > f[w]) f[w] = d; }); far.set(k, f); }
        const own = new Map(); far.forEach((f, k) => { const b = q.box.get(k); let w = -1; cen.forEach((c, u) => { if (f[u] < c.R * .8 || (f[u] < c.R * 1.03 && Math.hypot((b[0] + b[3]) / 2 - c.x, (b[1] + b[4]) / 2 - c.y) < c.R * .08)) w = u; }); own.set(k, w); });
        const grs = g.groups.length ? g.groups : [{ start: 0, count: q.N, materialIndex: 0 }], L = [0, 1, 2, 3, 4].map(() => ({ ix: [], gr: [] }));
        grs.forEach(a => { const s0 = L.map(l => l.ix.length); for (let t = a.start; t < Math.min(q.N, a.start + a.count); t += 3) L[own.get(q.find(q.at(t))) + 1].ix.push(q.at(t), q.at(t + 1), q.at(t + 2)); L.forEach((l, i) => { if (l.ix.length > s0[i]) l.gr.push([s0[i], l.ix.length - s0[i], a.materialIndex]); }); });
        g.userData.wh = L.map(l => { if (!l.ix.length) return null; const e = new THREE.BufferGeometry(); Object.keys(g.attributes).forEach(k => e.setAttribute(k, g.attributes[k])); e.setIndex(l.ix); if (g.groups.length) l.gr.forEach(a => e.addGroup(...a)); return e; });
      });
    }
  }
  if (!M.wh) return out;
  M.wh.forEach(c => { const st = new THREE.Group(), sp = new THREE.Group(); st.position.set(c.x, c.y, M.whl && M.whl.z ? M.whl.z * c.sg : c.z); st.add(sp); out.push({ st, sp, front: c.front }); if (M.whl) sp.add(wheelGLB(M, c)); });
  meshes.forEach(o => {
    const W4 = o.geometry.userData.wh; if (!W4 || !W4.slice(1).some(Boolean)) return;
    const m = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld);
    if (!M.whl) for (let k = 0; k < 4; k++) if (W4[k + 1]) { const w = new THREE.Mesh(W4[k + 1], o.material), c = M.wh[k]; w.castShadow = o.castShadow; w.matrixAutoUpdate = false; w.matrix.makeTranslation(-c.x, -c.y, -c.z).multiply(m); out[k].sp.add(w); }
    if (W4[0]) o.geometry = W4[0]; else o.visible = false;
  });
  return out;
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
    let g = new THREE.ExtrudeGeometry(s, { depth: .045, bevelEnabled: true, bevelThickness: .026, bevelSize: .015, bevelSegments: 3, steps: 1 });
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
  const key = st + ri; if (WPART[key]) return WPART[key];
  const V2 = THREE.Vector2, lathe = (pr, n) => new THREE.LatheGeometry(pr.map(p => new V2(p[0], p[1])), n).rotateX(Math.PI / 2), hw = .31, flat = g => { const q = g.index ? g.toNonIndexed() : g; Object.keys(q.attributes).forEach(k => { if (k !== 'position' && k !== 'normal') q.deleteAttribute(k); }); return q; };
  /* الكفر: جدار منفوخ شوي، كتف مدوّر، ومداس فيه خطوط */
  const pr = [[ri - .015, -hw * .8], [ri + .03, -hw * .92], [ri + (1 - ri) * .45, -hw], [.93, -hw * .97], [.975, -hw * .86], [.99, -hw * .72]];
  [-.36, .02, .4].forEach(z => pr.push([.992, z * hw - .02 - hw * .03], [.965, z * hw - .015 - hw * .03], [.965, z * hw + .015 - hw * .03], [.992, z * hw + .02 - hw * .03]));
  pr.push([.99, hw * .72], [.975, hw * .86], [.93, hw * .97], [ri + (1 - ri) * .45, hw], [ri + .03, hw * .92], [ri - .015, hw * .8]);
  const tyre = [flat(lathe(pr, 56))];
  for (let k = 0; k < 44; k++) [1, -1].forEach(sg => { const b = new THREE.BoxGeometry(.05, .085, hw * .34); b.translate(.957, 0, sg * hw * .8); b.rotateZ((k + (sg > 0 ? 0 : .5)) * Math.PI * 2 / 44); tyre.push(flat(b)); });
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
function wheelGLB(M, c) {
  const w = M.whl, P = wheelParts(w.s, w.ri || .64), g = new THREE.Group(), R = w.r || c.R; g.scale.set(R, R, R * (w.w || 1)); if (c.sg < 0) g.rotation.y = Math.PI;
  [['tyre', 'rubber'], ['dark', 'rimIn'], ['rim', w.m || 'rimSil'], ['chrome', 'chrome'], ['disc', 'disc']].forEach(([k, m]) => { const o = new THREE.Mesh(P[k], MAT[m]); o.castShadow = k === 'tyre' || k === 'rim'; g.add(o); });
  return g;
}
function attachGLB(body, M, hex) {
  const put = () => { const e = GLB[M.id]; if (!e || !e.scene) return; const inst = e.scene.clone(true); skinGLB(inst, hex, M); const gw = splitWheels(inst, M); body.add(inst); gw.forEach(w => body.parent.add(w.st)); body.userData.gw = gw; };
  if (GLB[M.id] && GLB[M.id].scene) put(); else loadGLB(M).then(put);
}
function extrude(pts, depth, bevel, arches, r) {
  const s = new THREE.Shape();
  if (arches) {
    /* الحافة السفلية من الخلف للأمام مع فتحات العجلات */
    const bot = pts[0][1], [rx, fx] = arches.wx, a = arches.ar;
    s.moveTo(pts[0][0], bot);
    [rx, fx].forEach(wx => { s.lineTo(wx - a, bot); s.lineTo(wx - a, r + .02); s.absarc(wx, r + .02, a, Math.PI, 0, true); s.lineTo(wx + a, bot); });
    for (let i = 1; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][1]);
    s.closePath();
  } else { s.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][1]); s.closePath(); }
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 5, curveSegments: 20 });
  g.translate(0, 0, -depth / 2); return g;
}
function quad(a, b, c, d, mat) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c, ...a, ...c, ...d], 3)); g.computeVertexNormals(); return new THREE.Mesh(g, mat); }
function wheel(r, w) {
  const g = new THREE.Group(), pr = [];
  const rr = r, ri = r * .6;
  for (let i = 0; i <= 12; i++) { const t = i / 12, a = t * Math.PI; pr.push(new THREE.Vector2(ri + (rr - ri) * Math.sin(a) * 1.0 + (Math.sin(a) > .98 ? 0 : 0), (t - .5) * w)); }
  const tireProf = [new THREE.Vector2(ri, -w / 2), new THREE.Vector2(rr - .05, -w / 2), new THREE.Vector2(rr, -w / 2 + .05), new THREE.Vector2(rr, w / 2 - .05), new THREE.Vector2(rr - .05, w / 2), new THREE.Vector2(ri, w / 2)];
  const tg = new THREE.LatheGeometry(tireProf, 40); tg.rotateX(Math.PI / 2);
  const tire = new THREE.Mesh(tg, MAT.tire); tire.castShadow = true; g.add(tire);
  const rimG = new THREE.CylinderGeometry(ri * .98, ri * .98, w * .7, 28); rimG.rotateX(Math.PI / 2);
  const rim = new THREE.Mesh(rimG, MAT.trim); g.add(rim);
  const face = new THREE.Mesh(new THREE.CylinderGeometry(ri * .92, ri * .92, .02, 28).rotateX(Math.PI / 2), MAT.alloy); face.position.z = w * .36; g.add(face);
  for (let k = 0; k < 6; k++) { const sp = new THREE.Mesh(new THREE.BoxGeometry(ri * 1.5, .055, .04), MAT.alloy); sp.rotation.z = k * Math.PI / 6; sp.position.z = w * .38; g.add(sp); }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .06, 16).rotateX(Math.PI / 2), MAT.chrome); hub.position.z = w * .4; g.add(hub);
  return g;
}
function makeCar(mi, hex) {
  baseMats();
  const M = MODELS[mi] || MODELS[0], paint = paintMat(hex), car = new THREE.Group(), body = new THREE.Group(); car.add(body);
  const W = M.W, r = M.r * 1.06, G = !!M.glb;
  let heads = [], front = M.front || 0, rear = M.rear || 0;
  if (G) attachGLB(body, M, hex); else {
  const lower = new THREE.Mesh(extrude(M.lower, W - .16, .08, { wx: M.wx, ar: M.ar }, r), paint); lower.castShadow = true; body.add(lower);
  const cab = new THREE.Mesh(extrude(M.cab, W - .24, .09), M.whiteRoof ? MAT.white : paint); cab.castShadow = true; body.add(cab);
  const zc = (W - .24) / 2 + .092;
  M.win.forEach(poly => { const s = new THREE.Shape(poly.map(p => new THREE.Vector2(p[0], p[1]))); const g = new THREE.ShapeGeometry(s); [1, -1].forEach(sg => { const m = new THREE.Mesh(g, MAT.glass); m.position.z = sg * zc; body.add(m); }); });
  /* الزجاج الأمامي والخلفي */
  const c = M.cab, A = c[0], B = c[1], C = c[2], D = c[3], zw = (W - .2) / 2 - .05;
  const inset = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
  const a1 = inset(A, B, .06), b1 = inset(B, A, .05), nx = (B[1] - A[1]), ny = -(B[0] - A[0]), nl = Math.hypot(nx, ny), ox = nx / nl * .065, oy = ny / nl * .065;
  body.add(quad([a1[0] + ox, a1[1] + oy, zw], [b1[0] + ox, b1[1] + oy, zw], [b1[0] + ox, b1[1] + oy, -zw], [a1[0] + ox, a1[1] + oy, -zw], MAT.glass));
  const c1 = inset(C, D, .1), d1 = inset(D, C, .25), mx = -(D[1] - C[1]), my = (D[0] - C[0]), ml = Math.hypot(mx, my), px = -mx / ml * .065, py = -my / ml * .065;
  body.add(quad([c1[0] + px, c1[1] + py, -zw], [d1[0] + px, d1[1] + py, -zw], [d1[0] + px, d1[1] + py, zw], [c1[0] + px, c1[1] + py, zw], MAT.glass));
  front = Math.max(...M.lower.map(p => p[0])); rear = Math.min(...M.lower.map(p => p[0]));
  /* المصدات والشبك */
  const bf = new THREE.Mesh(new THREE.BoxGeometry(.22, .26, W + .04), M.chromeBelt ? MAT.trim : MAT.black); bf.position.set(front + .06, .6, 0); bf.castShadow = true; body.add(bf);
  const br = new THREE.Mesh(new THREE.BoxGeometry(.2, .24, W + .02), MAT.black); br.position.set(rear - .05, .6, 0); body.add(br);
  const gr = new THREE.Mesh(new THREE.BoxGeometry(.04, .3, W * .5), MAT.black); gr.position.set(front + .055, .92, 0); body.add(gr);
  for (let k = 0; k < (M.chromeBelt ? 5 : 3); k++) { const bar = new THREE.Mesh(new THREE.BoxGeometry(.03, .035, W * .5), M.chromeBelt ? MAT.chrome : MAT.trim); bar.position.set(front + .07, .8 + k * (M.chromeBelt ? .06 : .1), 0); body.add(bar); }
  /* الأنوار */
  heads = [];
  [1, -1].forEach(sg => {
    let h;
    if (M.head === 'round') { h = new THREE.Mesh(new THREE.CylinderGeometry(.11, .11, .06, 24).rotateZ(Math.PI / 2), MAT.head); h.position.set(front + .05, .95, sg * W * .36); const ring = new THREE.Mesh(new THREE.TorusGeometry(.115, .018, 8, 24).rotateY(Math.PI / 2), MAT.chrome); ring.position.copy(h.position); ring.position.x += .02; body.add(ring); }
    else { h = new THREE.Mesh(new THREE.BoxGeometry(.06, .1, .34), MAT.head); h.position.set(front + .02, .98, sg * W * .33); }
    body.add(h); heads.push(h);
    const am = new THREE.Mesh(new THREE.BoxGeometry(.05, .05, .1), MAT.amber); am.position.set(front + .05, .72, sg * W * .4); body.add(am);
    const t = new THREE.Mesh(new THREE.BoxGeometry(.05, .26, .12), MAT.tail); t.position.set(rear - .01, 1.0, sg * (W / 2 - .1)); body.add(t);
    const mir = new THREE.Mesh(new THREE.BoxGeometry(.12, .14, .2), M.chromeBelt ? MAT.chrome : MAT.black); mir.position.set(c[0][0] - .2, c[0][1] + .12, sg * (W / 2 + .08)); body.add(mir);
    const hd = new THREE.Mesh(new THREE.BoxGeometry(.14, .025, .02), MAT.trim); hd.position.set(-.05, 1.18, sg * (W / 2 + .01)); body.add(hd);
  });
  /* خط الكتف */
  [1, -1].forEach(sg => { const sh2 = new THREE.Mesh(new THREE.BoxGeometry(front - rear - .3, .05, .03), paint); sh2.position.set((front + rear) / 2, c[0][1] - .14, sg * (W / 2 + .005)); body.add(sh2); });
  /* خط الشباك */
  [1, -1].forEach(sg => { const belt = new THREE.Mesh(new THREE.BoxGeometry(c[0][0] - c[3][0], .03, .02), M.chromeBelt ? MAT.chrome : MAT.black); belt.position.set((c[0][0] + c[3][0]) / 2, c[0][1] + .01, sg * zc); body.add(belt); });
  if (M.flare) M.wx.forEach(wx => [1, -1].forEach(sg => { const f = new THREE.Mesh(new THREE.TorusGeometry(M.ar + .03, .07, 6, 22, Math.PI), MAT.black); f.position.set(wx, r + .02, sg * (W / 2 - .02)); f.scale.z = 1.6; body.add(f); }));
  if (M.snorkel) { const sn = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .95, 12), MAT.black); sn.position.set(c[0][0] - .08, 1.55, W / 2 + .03); sn.rotation.z = .12; body.add(sn); const cap = new THREE.Mesh(new THREE.BoxGeometry(.18, .1, .1), MAT.black); cap.position.set(c[0][0] - .14, 2.04, W / 2 + .03); body.add(cap); }
  if (M.spare) { const sp = wheel(r * .95, .26); sp.rotation.y = Math.PI / 2; sp.position.set(rear - .2, 1.05, 0); body.add(sp); }
  if (M.bar) { const bb = new THREE.Mesh(new THREE.TorusGeometry(.4, .035, 8, 20, Math.PI), MAT.trim); bb.rotation.y = Math.PI / 2; bb.position.set(front + .2, .55, 0); bb.scale.set(1, 1, 1.8); body.add(bb); }
  const roofY = Math.max(...c.map(p => p[1])), roofX = [Math.min(c[1][0], c[2][0]), Math.max(c[1][0], c[2][0])];
  if (M.rack) {
    const rl = roofX[1] - roofX[0] - .3, rx = (roofX[0] + roofX[1]) / 2 - .05;
    [1, -1].forEach(sg => { const rail = new THREE.Mesh(new THREE.BoxGeometry(rl, .05, .05), MAT.trim); rail.position.set(rx, roofY + .18, sg * (W / 2 - .2)); body.add(rail); });
    for (let k = 0; k < 5; k++) { const cr = new THREE.Mesh(new THREE.BoxGeometry(.04, .04, W - .4), MAT.trim); cr.position.set(rx - rl / 2 + k * rl / 4, roofY + .18, 0); body.add(cr); }
    for (let k = 0; k < 4; k++) { const leg = new THREE.Mesh(new THREE.BoxGeometry(.05, .18, .05), MAT.trim); leg.position.set(rx + (k < 2 ? -1 : 1) * rl * .45, roofY + .09, (k % 2 ? 1 : -1) * (W / 2 - .2)); body.add(leg); }
    const can = new THREE.Mesh(new THREE.BoxGeometry(.36, .26, .16), MAT.can); can.position.set(rx - rl * .3, roofY + .33, .45); body.add(can);
    const can2 = can.clone(); can2.position.z = .25; body.add(can2);
    const bag = new THREE.Mesh(new THREE.BoxGeometry(.7, .22, .6), MAT.canvas); bag.position.set(rx + rl * .15, roofY + .31, -.2); bag.castShadow = true; body.add(bag);
  }
  if (M.rails) [1, -1].forEach(sg => { const rail = new THREE.Mesh(new THREE.BoxGeometry(roofX[1] - roofX[0] - .2, .04, .05), MAT.chrome); rail.position.set((roofX[0] + roofX[1]) / 2, roofY + .1, sg * (W / 2 - .2)); body.add(rail); });
  if (M.bed) {
    const bx0 = -.98, bx1 = -2.7, bl = bx0 - bx1, by = 1.22;
    const floor = new THREE.Mesh(new THREE.BoxGeometry(bl, .04, W - .2), MAT.black); floor.position.set((bx0 + bx1) / 2, .95, 0); body.add(floor);
    [1, -1].forEach(sg => { const wall = new THREE.Mesh(new THREE.BoxGeometry(bl, .42, .05), paint); wall.position.set((bx0 + bx1) / 2, by + .2, sg * (W / 2 - .03)); wall.castShadow = true; body.add(wall); const cap = new THREE.Mesh(new THREE.BoxGeometry(bl, .03, .09), MAT.black); cap.position.set((bx0 + bx1) / 2, by + .42, sg * (W / 2 - .03)); body.add(cap); });
    const tg = new THREE.Mesh(new THREE.BoxGeometry(.05, .42, W - .06), paint); tg.position.set(bx1 + .02, by + .2, 0); body.add(tg);
    const fw = new THREE.Mesh(new THREE.BoxGeometry(.05, .42, W - .06), paint); fw.position.set(bx0 - .02, by + .2, 0); body.add(fw);
    const can = new THREE.Mesh(new THREE.BoxGeometry(.36, .3, .18), MAT.can); can.position.set(-1.3, 1.12, .5); body.add(can);
    const tire2 = wheel(r * .95, .26); tire2.rotation.x = Math.PI / 2; tire2.position.set(-2.1, 1.12, -.3); body.add(tire2);
  }
  /* تفاصيل: عتبات، خطوط الأبواب، بطانة الرفارف، لوحات */
  const span = M.wx[1] - M.wx[0] - 2 * M.ar - .1;
  [1, -1].forEach(sg => {
    const step = new THREE.Mesh(new THREE.BoxGeometry(span, .06, .2), MAT.trim); step.position.set((M.wx[0] + M.wx[1]) / 2, .46, sg * (W / 2 + .02)); step.castShadow = true; body.add(step);
    const doors = M.bed ? [-.12, -.9] : [-.37, -1.34]; doors.concat([c[0][0] - .02]).forEach(dx => { const seam = new THREE.Mesh(new THREE.BoxGeometry(.012, .72, .01), MAT.black); seam.position.set(dx, .9, sg * (W / 2 - .045 + .05)); body.add(seam); });
    M.win.forEach(poly => { const xs = poly.map(p => p[0]), ys = poly.map(p => p[1]); const fr = new THREE.Mesh(new THREE.BoxGeometry(Math.max(...xs) - Math.min(...xs) + .06, .035, .012), MAT.black); fr.position.set((Math.max(...xs) + Math.min(...xs)) / 2, Math.min(...ys) - .02, sg * (zc + .004)); body.add(fr); });
  });
  M.wx.forEach(wx => { const ln = new THREE.Mesh(new THREE.CylinderGeometry(M.ar - .01, M.ar - .01, W - .14, 20, 1, true, -Math.PI / 2, Math.PI).rotateX(Math.PI / 2).rotateZ(0), new THREE.MeshStandardMaterial({ color: 0x0c0c0c, roughness: 1, side: THREE.BackSide })); ln.position.set(wx, r + .02, 0); ln.rotation.z = Math.PI / 2; body.add(ln); });
  const plateM = new THREE.MeshStandardMaterial({ map: plateTex(), roughness: .4 });
  const pf = new THREE.Mesh(new THREE.BoxGeometry(.02, .15, .5), [plateM, plateM, MAT.black, MAT.black, MAT.black, MAT.black]); pf.position.set(front + .18, .62, 0); body.add(pf);
  const pr2 = pf.clone(); pr2.position.set(rear - .16, .82, 0); body.add(pr2);
  }
  /* رمل الغراز حول الكفرات */
  const mounds = new THREE.Group(); mounds.visible = false;
  /* الرمل المتكوّم حول السيارة الغارزة: عند الكفرات، قدّام الصدام، وكومتين وراها من التفحيط */
  const bg = new THREE.PlaneGeometry(9.6, 5.2, 72, 42).rotateX(-Math.PI / 2), bp = bg.attributes.position, bu = bg.attributes.uv, gs = (a, b) => Math.exp(-(a * a + b * b));
  for (let k = 0; k < bp.count; k++) {
    const x = bp.getX(k) - .4, z = bp.getZ(k), n = fbm(x * 1.7 + M.W * 9, z * 1.7 + 4, 3); let y = -.3 + gs(x / 2.6, z / 1) * .2 + gs((x - front - .15) / .55, z / 1.15) * .42;
    for (const wx of M.wx) for (const sg of [-1, 1]) y += gs((x - wx - .1) / .85, (z - sg * (W / 2 + .16)) / .5) * .56;
    for (const sg of [-1, 1]) y += gs((x - M.wx[0] + 1.75) / .95, (z - sg * (W / 2 + .02)) / .55) * .78 - gs((x - M.wx[0] + .62) / .4, (z - sg * (W / 2 - .15)) / .3) * .34;
    bp.setXYZ(k, x, y * (.72 + n * .62) - (y > 0 ? 0 : .06), z); bu.setXY(k, x / 1900, z / 1900);
  }
  { const ca = new Float32Array(bp.count * 4); for (let k = 0; k < bp.count; k++) ca.set([1, 1, 1, sstep(-.16, .1, bp.getY(k)) * sstep(2.6, 2.1, Math.abs(bp.getZ(k)))], k * 4); bg.setAttribute('color', new THREE.BufferAttribute(ca, 4)); }
  bg.computeVertexNormals(); const berm = new THREE.Mesh(bg, BERM()); berm.receiveShadow = berm.castShadow = true; mounds.add(berm);
  /* عدّة الطلعة: صاجات رمل تحت الكفرات الخلفية وكريك مغروز جنب السيارة */
  const kit = new THREE.Group(), pm = PLANK(); kit.visible = false;
  [-1, 1].forEach(sg => { const p = new THREE.Mesh(new THREE.BoxGeometry(1.9, .05, .42), pm); p.position.set(M.wx[0] + 1.2, .1, sg * (W / 2 + .02)); p.rotation.z = .07; p.castShadow = true; kit.add(p); });
  const hw2 = new THREE.MeshStandardMaterial({ color: 0x7a5230, roughness: .8 }), sv = new THREE.Group(), hd = new THREE.Mesh(new THREE.CylinderGeometry(.025, .028, 1.25, 8), hw2), gr3 = new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, .24, 8).rotateX(Math.PI / 2), hw2), bl = new THREE.Mesh(new THREE.BoxGeometry(.05, .42, .3), MAT.trim);
  hd.position.y = .85; gr3.position.y = 1.48; bl.position.y = .12; sv.add(hd, gr3, bl); sv.children.forEach(o => { o.castShadow = true; }); sv.position.set(M.wx[0] - .3, .05, W / 2 + 1.05); sv.rotation.set(.22, .4, -.16); kit.add(sv); mounds.add(kit);
  const dm = new THREE.MeshBasicMaterial({ map: digTex(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
  M.wx.forEach((wx, wi) => [1, -1].forEach(sg => { const dg = new THREE.Mesh(new THREE.PlaneGeometry(wi ? 1.6 : 2.6, 1.1).rotateX(-Math.PI / 2), dm); dg.position.set(wx - (wi ? 0 : .5), .02, sg * (W / 2 - .12)); dg.name = 'dig'; mounds.add(dg); }));
  car.add(mounds);
  /* حبل السحب */
  const strap = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(front + .2, .62, 0), new THREE.Vector3(front + 4, .55, 0), new THREE.Vector3(front + 8.5, .62, 0)]), 24, .05, 6), new THREE.MeshStandardMaterial({ color: 0xf2a31b, roughness: .7 }));
  const anchor = new THREE.Mesh(new THREE.TorusGeometry(.38, .14, 8, 20), MAT.tire); anchor.position.set(front + 8.7, .5, 0); anchor.rotation.x = Math.PI / 2 - .3;
  const ropeG = new THREE.Group(); ropeG.add(strap, anchor); ropeG.visible = false; car.add(ropeG);
  /* العجلات */
  const wheels = [];
  if (!G) M.wx.forEach(wx => [1, -1].forEach(sg => { const wh = wheel(r, .3); wh.position.set(wx, r, sg * (W / 2 - .12)); if (sg < 0) wh.rotation.y = Math.PI; car.add(wh); wheels.push(wh); }));
  /* ظل ناعم تحت السيارة */
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 2.4).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: SHT(), transparent: true, depthWrite: false, opacity: .55 })); sh.position.y = .03; sh.renderOrder = 1; car.add(sh);
  { /* ظل التلامس تحت السيارة (من صورة الظل) */
    if (!AOT) { AOT = new THREE.TextureLoader().load('enjad-cars/ao.png'); AOT.colorSpace = THREE.SRGBColorSpace; AOM = new THREE.MeshBasicMaterial({ map: AOT, transparent: true, opacity: .8, depthWrite: false, color: 0x000000, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }); }
    const ao = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.9, (front - rear) * 1.16), AOM); ao.rotation.x = -Math.PI / 2; ao.rotation.z = Math.PI / 2; ao.position.y = .04; ao.renderOrder = 3; car.add(ao); }
  car.userData = { body, wheels, heads, M, front, rear, mounds, ropeG, berm, kit };
  return car;
}
let _pt; function plateTex() { if (_pt) return _pt; const c = cnv(256, 80, (g, w, h) => { g.fillStyle = '#f4f4f0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#222'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); g.fillStyle = '#1a1a1a'; g.font = '900 40px Tahoma,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('٤٥٦٧  ن ج د', w / 2, h / 2 + 2); }); _pt = new THREE.CanvasTexture(c); _pt.colorSpace = THREE.SRGBColorSpace; return _pt; }
let _bm; function BERM() { return _bm || (_bm = new THREE.MeshStandardMaterial({ color: 0xd8a068, vertexColors: true, transparent: true, roughness: 1, normalMap: sandTex(), normalScale: new THREE.Vector2(.5, .5), envMapIntensity: .22 })); }
let _pk; function PLANK() { if (_pk) return _pk; const c = cnv(256, 64, (g, w, h) => { g.fillStyle = '#d9641c'; g.fillRect(0, 0, w, h); g.fillStyle = '#7c3208'; for (let x = 14; x < w; x += 22) for (let y = 12; y < h; y += 20) { g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); } g.fillStyle = 'rgba(205,140,80,.4)'; for (let k = 0; k < 70; k++) g.fillRect(Math.random() * w, Math.random() * h, 12, 3); }), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return _pk = new THREE.MeshStandardMaterial({ map: t, roughness: .7, envMapIntensity: .3 }); }
let _sht; function SHT() { if (_sht) return _sht; const c = cnv(128, 64, (g) => { const r = g.createRadialGradient(64, 32, 4, 64, 32, 62); r.addColorStop(0, 'rgba(0,0,0,.8)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.save(); g.scale(1, .5); g.fillRect(0, 0, 128, 128); g.restore(); g.fillStyle = r; g.fillRect(0, 0, 128, 64); }); return _sht = new THREE.CanvasTexture(c); }

/* مسارات السيارات: ما فيه طريق، كل سيارة تطعّس بخطها فوق الكثبان. المختصر يطلعها على طعوس أبعد ثم ترجع لخطها */
const CUTL = 12, TL = curve.getLength(), LANES = [-9, 9, -22, 22, -35, 35, -48, 48];
const laneB = s => LANES[s % 8] + (s >= 8 ? 4.5 * (s % 2 ? 1 : -1) : 0);
const midOff = u => 5 * Math.sin(u * 18.8 + .6);
function laneOff(s, u) { const k = sstep(0, .05, u) * sstep(1, .93, u), b = laneB(s); return b * (.3 + .7 * k) + (midOff(u) + 3.6 * Math.sin(u * (44 + s % 8 * 5.3) + s * 2.1) + 1.3 * Math.sin(u * (105 + s % 8 * 7) + s * 4.3)) * k; }
function lanePos(s, u, add) { u = Math.min(1, Math.max(0, u)); const p = curve.getPointAt(u), t = curve.getTangentAt(u), o = laneOff(s, u) + (add || 0); return { x: p.x - t.z * o, z: p.z + t.x * o }; }
const LG = new Map(); /* نقاط المسارات بشبكة، عشان ما يجي شجر ولا صخر بدرب سيارة */
for (let s = 0; s < 8; s++) for (let i = 0; i <= 420; i++) { const q = lanePos(s, i / 420), k = Math.floor(q.x / 10) + ',' + Math.floor(q.z / 10); if (!LG.has(k)) LG.set(k, []); LG.get(k).push(q); }
function laneFar(x, z) { const a = Math.floor(x / 10), b = Math.floor(z / 10); let m = 99; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) (LG.get((a + i) + ',' + (b + j)) || []).forEach(q => { m = Math.min(m, Math.hypot(q.x - x, q.z - z)); }); return m; }

/* ========== الحالة العامة ========== */
let R = null;
function el(tag, cls, parent) { const e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; }

/* أثر الكفرات: شريطين لكل سيارة ماخذين لون الرمل اللي تحتهم، قاعهم مدكوك وغامق وحوافهم رمل مرفوع، والقديم تدفنه الريح */
const TRN = 1000, TRS = .45, TRP = [[-.52, 0, 0], [-.36, .075, .75], [-.25, .06, 1], [-.17, .012, 1], [0, .004, 1], [.17, .012, 1], [.25, .06, 1], [.36, .075, .75], [.52, 0, 0]], TRW = TRP.length;
let _tm; function trailMat() {
  if (_tm) return _tm;
  const W = 128, H = 512, hg = new Float32Array(W * H), tone = new Float32Array(W * H), per = (x, y, f) => fbm(x * f, Math.cos(y / H * 6.2832) * f * H / 6.2832 + 40, 3) * .5 + fbm(x * f + 9, Math.sin(y / H * 6.2832) * f * H / 6.2832 + 80, 3) * .5;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const u = (x + .5) / W * 2 - 1, n = per(x, y, .06), g = per(x, y, .3), e = Math.abs(u) + (n - .5) * .22, fl = sstep(.46, .3, e), bank = sstep(.3, .44, e) * sstep(.66, .5, e);
    /* نقشة الكفر: بلوكات مايلة ناعمة، تختفي بأماكن لأن الرمل ينهار عليها */
    const ph = (y / H * 26 + Math.abs(u) * 2.2) % 1, tr = sstep(.12, .3, ph) * sstep(.92, .74, ph) * fl * sstep(.38, .6, n + .06);
    hg[y * W + x] = tr * .5 + g * (.35 + bank * 1.5) + bank * .5; tone[y * W + x] = 1 - fl * (.2 + tr * .05) - bank * (g < .5 ? .1 : -.05) + (g - .5) * .16;
  }
  const tex = (f, srgb) => { const c = cnv(W, H, q => { const d = q.createImageData(W, H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) f(x, y, d.data, (y * W + x) * 4); q.putImageData(d, 0, 0); }), t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
  const at = (x, y) => hg[((y + H) % H) * W + Math.min(W - 1, Math.max(0, x))];
  const map = tex((x, y, d, i) => { const v = Math.min(255, Math.max(0, tone[y * W + x] * 232)), u = Math.abs((x + .5) / W * 2 - 1); d[i] = v; d[i + 1] = v * .985; d[i + 2] = v * .96; d[i + 3] = 255 * sstep(1, .62, u + (per(x, y, .1) - .5) * .7); }, true);
  const nm = tex((x, y, d, i) => { const dx = (at(x - 1, y) - at(x + 1, y)) * 1.5, dy = (at(x, y - 1) - at(x, y + 1)) * -1.5, l = Math.hypot(dx, dy, 1); d[i] = (dx / l * .5 + .5) * 255; d[i + 1] = (dy / l * .5 + .5) * 255; d[i + 2] = (1 / l * .5 + .5) * 255; d[i + 3] = 255; });
  return _tm = new THREE.MeshStandardMaterial({ map, normalMap: nm, normalScale: new THREE.Vector2(.9, .9), vertexColors: true, transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
}
let HC = null; const _sc = [1, 1, 1];
function sandCol(x, z) { const i = cell(HX, x), j = cell(HZ, z), n = HX.length; if (i < 0 || j < 0) return _sc; const u = (x - HX[i]) / (HX[i + 1] - HX[i]), v = (z - HZ[j]) / (HZ[j + 1] - HZ[j]), a = (j * n + i) * 3, b = a + n * 3; for (let k = 0; k < 3; k++) _sc[k] = (HC[a + k] * (1 - u) + HC[a + 3 + k] * u) * (1 - v) + (HC[b + k] * (1 - u) + HC[b + 3 + k] * u) * v; return _sc; }
function makeTrail(scene) {
  const V = TRN * TRW * 2, P = new Float32Array(V * 3), N = new Float32Array(V * 3), U = new Float32Array(V * 2), C = new Float32Array(V * 4), ix = [];
  for (let s = 0; s < TRN; s++) for (let w = 0; w < 2; w++) for (let k = 0; k < TRW - 1; k++) { const a = (s * 2 + w) * TRW + k, b = (((s + 1) % TRN) * 2 + w) * TRW + k; ix.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry(), at = (n, A, z) => { const q = new THREE.BufferAttribute(A, z); q.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, q); return q; }, L = [at('position', P, 3), at('normal', N, 3), at('uv', U, 2), at('color', C, 4)]; g.setIndex(ix);
  const m = new THREE.Mesh(g, trailMat()); m.frustumCulled = false; m.receiveShadow = true; m.visible = false; scene.add(m);
  let h = 0, len = 0, px = 0, pz = 0, live = false, st = 0;
  const sec = (s, x, z, dx, dz, al, hw) => {
    s = (s + TRN) % TRN; const lx = -dz, lz = dx; sandCol(x, z); const r = _sc[0], gg = _sc[1], b = _sc[2], e = .5, nx = (height(x - e, z) - height(x + e, z)) / (2 * e), nz = (height(x, z - e) - height(x, z + e)) / (2 * e);
    for (let w = 0; w < 2; w++) for (let k = 0; k < TRW; k++) { const i = (s * 2 + w) * TRW + k, q = TRP[k], o = (w ? hw : -hw) + q[0], X = x + lx * o, Z = z + lz * o, k0 = TRP[Math.max(0, k - 1)], k1 = TRP[Math.min(TRW - 1, k + 1)], sl = (k0[1] - k1[1]) / (k1[0] - k0[0]) * .9, a = nx + lx * sl, c = nz + lz * sl, l = Math.hypot(a, 1, c);
      P[i * 3] = X; P[i * 3 + 1] = height(X, Z) + .03 + q[1]; P[i * 3 + 2] = Z; N[i * 3] = a / l; N[i * 3 + 1] = 1 / l; N[i * 3 + 2] = c / l; U[i * 2] = (q[0] / .52 + 1) / 2; U[i * 2 + 1] = len / 2.6; C[i * 4] = r; C[i * 4 + 1] = gg; C[i * 4 + 2] = b; C[i * 4 + 3] = al * q[2]; }
  };
  const fade = (s, f) => { s = (s + TRN) % TRN; for (let i = s * 2 * TRW; i < (s + 1) * 2 * TRW; i++) C[i * 4 + 3] *= f; };
  return {
    m, reset() { C.fill(0); live = false; m.visible = false; L[3].needsUpdate = true; },
    lift() { if (live) { if (st) [0, .25, .5, .75].forEach((f, k) => fade(h - 1 - k, f)); live = false; L[3].needsUpdate = true; } },
    step(x, z, hw) {
      if (!live) { px = x; pz = z; }
      const D = Math.hypot(x - px, z - pz), n = Math.min(12, Math.floor(D / TRS)); if (!live) { live = true; st = 0; return; } if (!n) return;
      const dx = (x - px) / D, dz = (z - pz) / D;
      if (!st) { sec(h, px, pz, dx, dz, 0, hw); h = (h + 1) % TRN; }
      for (let k = 1; k <= n; k++) { st++; len += TRS; px += dx * TRS; pz += dz * TRS; sec(h, px, pz, dx, dz, Math.min(1, st / 5), hw); for (let q = 1; q < 40; q++) fade(h + q + 2, .93); h = (h + 1) % TRN; }
      sec(h, px, pz, dx, dz, 0, hw); fade(h + 1, 0); m.visible = true; L.forEach(q => { q.needsUpdate = true; });
    }
  };
}
function buildWorld(scene) {
  /* التضاريس */
  const SZ = 1900, SEG = 360, g = new THREE.PlaneGeometry(SZ, SZ, SEG, SEG); g.rotateX(-Math.PI / 2);
  { /* نقاط أكثر في النص حول الطريق عشان القمم تطلع حادة، وأقل عند الأفق */ const p = g.attributes.position, u = g.attributes.uv, w = (t, a) => t * (a + (1 - a) * t * t * t * t); for (let i = 0; i < p.count; i++) { const x = w(p.getX(i) / SZ * 2, .5) * SZ / 2, z = w(p.getZ(i) / SZ * 2, .36) * SZ / 2; p.setX(i, x); p.setZ(i, z); u.setXY(i, x / SZ, z / SZ); } }
  const pos = g.attributes.position, col = new Float32Array(pos.count * 3), cA = new THREE.Color(0xc4743c), cB = new THREE.Color(0xe39f5c), cC = new THREE.Color(0x9c5429), tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), z = pos.getZ(i); pos.setY(i, rawH(x, z)); }
  { const n = SEG + 1; HX = new Float64Array(n); HZ = new Float64Array(n); HG = new Float32Array(n * n); for (let i = 0; i < n; i++) { HX[i] = pos.getX(i); HZ[i] = pos.getZ(i * n); } for (let i = 0; i < n * n; i++) HG[i] = pos.getY(i); }
  g.computeVertexNormals();
  const nrm = g.attributes.normal;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), y = pos.getY(i), ny = nrm.getY(i);
    tmp.copy(cA).lerp(cB, sstep(-2, 14, y) * .7).lerp(cC, sstep(.985, .9, ny) * .55);
    const v = .93 + fbm(x * .05, z * .05, 2) * .14; tmp.multiplyScalar(v);
    col[i * 3] = tmp.r; col[i * 3 + 1] = tmp.g; col[i * 3 + 2] = tmp.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); HC = col;
  const st = sandTex();
  const terrain = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .97, metalness: 0, normalMap: st, normalScale: new THREE.Vector2(.85, .85), envMapIntensity: .45 }));
  const SU = { uT: { value: 0 }, uWind: { value: 1 }, uGl: { value: 1 } };
  nafudShader(terrain.material, SU);
  terrain.receiveShadow = true; terrain.castShadow = true; scene.add(terrain);
  /* صخور وجبال بعيدة */
  const rockMat = new THREE.MeshStandardMaterial({ color: 0xb5794a, roughness: 1, envMapIntensity: .25 }), smooth = (r, d) => { const e = new THREE.IcosahedronGeometry(r, d); e.deleteAttribute('normal'); e.deleteAttribute('uv'); return mergeVertices(e); };
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * Math.PI * 2 + hash(i, 3) * .3, rr = 820 + hash(i, 7) * 160, s = 40 + hash(i, 9) * 90;
    const geo = smooth(1, 12), p = geo.attributes.position;
    for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k), z = p.getZ(k), n = .75 + fbm(x * 2 + i, z * 2, 4) * .6; p.setXYZ(k, x * n, Math.max(-.2, y) * n * (.6 + hash(i, 1) * .5), z * n); }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, rockMat); m.scale.set(s * (1.4 + hash(i, 4)), s, s); m.position.set(Math.cos(a) * rr, height(Math.cos(a) * rr * .9, Math.sin(a) * rr * .9) - 6, Math.sin(a) * rr); scene.add(m);
  }
  /* شجيرات صحراوية */
  const mm = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
  const inst = (geo, mat, max, put) => { const im = new THREE.InstancedMesh(geo, mat, max); let n = 0; put((x, y, z, sx, sy, sz, ry) => { if (n >= max) return false; sc.set(sx, sy, sz); q.setFromAxisAngle(UP, ry); mm.compose(tmpP.set(x, y, z), q, sc); im.setMatrixAt(n++, mm); return true; }); im.count = n; im.castShadow = im.receiveShadow = true; im.frustumCulled = false; scene.add(im); return im; };
  const tmpP = new THREE.Vector3(), free = (x, z, d) => laneFar(x, z) > d && Math.hypot(x - PIT.x, z - PIT.z) > 36 && Math.hypot(x - CTR.x, z - CTR.z) > 40;
  /* عشب بري: شفرات رفيعة بدل كور */
  const blades = []; for (let k = 0; k < 16; k++) { const b = new THREE.ConeGeometry(.045, .7 + hash(k, 1) * .6, 3); b.translate(0, .4, 0); b.rotateZ((hash(k, 2) - .5) * 1.5); b.rotateY(k * 2.4); b.translate((hash(k, 3) - .5) * .35, 0, (hash(k, 4) - .5) * .35); blades.push(b); }
  inst(mergeGeometries(blades), new THREE.MeshStandardMaterial({ color: 0x9a8f4c, roughness: 1 }), 700, add => { for (let i = 0; i < 5000; i++) { const nearR = i % 2, k = Math.floor(hash(i, 21) * NS), a = (nearR ? 6.5 + hash(i, 22) * 34 : 0) * (hash(i, 23) > .5 ? 1 : -1), x = nearR ? TP[k].x - TT[k].z * a : (hash(i, 11) - .5) * 1300, z = nearR ? TP[k].z + TT[k].x * a : (hash(i, 12) - .5) * 1300; if (!free(x, z, 1.8)) continue; const s = .45 + hash(i, 13) * .6; if (!add(x, height(x, z) - .04, z, s, s, s, hash(i, 14) * 6)) break; } });
  /* طلح: جذع مايل وتاج مسطّح */
  const tk = [], cr = [];
  [[0, 0, 0], [.5, .7, .5], [-.55, .5, 2.6]].forEach(([lx, lz, ry], k) => { const c = new THREE.CylinderGeometry(.07, .17, 3.1, 6); c.translate(0, 1.5, 0); c.rotateZ(k ? .42 : .08); c.rotateY(ry); tk.push(c); });
  [[0, 3.3, 0, 2.3], [1.5, 3, .9, 1.6], [-1.4, 3.05, -.7, 1.7], [.3, 3.7, -1, 1.4]].forEach(([x, y, z, w], k) => { const g3 = new THREE.IcosahedronGeometry(1, 2), p3 = g3.attributes.position; for (let v = 0; v < p3.count; v++) { const a = p3.getX(v), b = p3.getY(v), c = p3.getZ(v), n = .82 + fbm(a * 3 + k * 5, c * 3 + b * 2, 3) * .42; p3.setXYZ(v, a * n * w + x, b * n * w * .26 + y, c * n * w + z); } g3.computeVertexNormals(); cr.push(g3); });
  const spots = []; for (let i = 0; spots.length < 80 && i < 3000; i++) { const nearR = i % 3, k = Math.floor(hash(i, 31) * NS), a = (24 + hash(i, 32) * 50) * (hash(i, 33) > .5 ? 1 : -1), x = nearR ? TP[k].x - TT[k].z * a : (hash(i, 34) - .5) * 900, z = nearR ? TP[k].z + TT[k].x * a : (hash(i, 35) - .5) * 900; if (free(x, z, 6.5) && !spots.some(o => Math.hypot(o[0] - x, o[1] - z) < 14)) spots.push([x, z, .85 + hash(i, 36) * .8, hash(i, 37) * 6]); }
  const plant = add => spots.forEach(([x, z, s, a]) => add(x, height(x, z) - .1, z, s, s, s, a));
  inst(mergeGeometries(tk), new THREE.MeshStandardMaterial({ color: 0x5a4030, roughness: 1 }), 80, plant);
  inst(mergeGeometries(cr), new THREE.MeshStandardMaterial({ color: 0x66713a, roughness: 1, flatShading: true }), 80, plant);
  /* شجيرات رمث وغضا مدورة */
  const shr = []; for (let k = 0; k < 46; k++) { const b = new THREE.ConeGeometry(.035, .55 + hash(k, 71) * .5, 3), t9 = hash(k, 72) * 1.25; b.translate(0, .3, 0); b.rotateZ(t9); b.rotateY(k * 2.4); shr.push(b); }
  inst(mergeGeometries(shr), new THREE.MeshStandardMaterial({ color: 0x7d7a42, roughness: 1 }), 420, add => { for (let i = 0; i < 2600; i++) { const k = Math.floor(hash(i, 73) * NS), a = (hash(i, 74) - .5) * 190, x = TP[k].x - TT[k].z * a, z = TP[k].z + TT[k].x * a; if (!free(x, z, 2.6)) continue; const s = .8 + hash(i, 75) * 1.3; if (!add(x, height(x, z) - .05, z, s, s * .85, s, hash(i, 76) * 6)) break; } });
  /* صخور متناثرة بعيد عن مسارات السيارات */
  const rkG = smooth(1, 4), rkP = rkG.attributes.position; for (let v = 0; v < rkP.count; v++) { const a = rkP.getX(v), b = rkP.getY(v), c = rkP.getZ(v), n = .7 + fbm(a * 1.7 + 4, c * 1.7 + b * 1.3, 4) * .7; rkP.setXYZ(v, a * n, b * n * .7, c * n); } rkG.computeVertexNormals();
  const rkM = new THREE.MeshStandardMaterial({ color: 0x9c6f4a, roughness: 1, envMapIntensity: .3 });
  inst(rkG, rkM, 260, add => { for (let i = 0; i < 1500; i++) { const c = Math.floor(i / 5), k = Math.floor(hash(c, 51) * NS), a = (13 + hash(c, 52) * 45) * (hash(c, 53) > .5 ? 1 : -1), x = TP[k].x - TT[k].z * a + (hash(i, 54) - .5) * 5, z = TP[k].z + TT[k].x * a + (hash(i, 55) - .5) * 5; if (!free(x, z, 4.5)) continue; const s = .25 + Math.pow(hash(i, 56), 3) * 1.7; if (!add(x, height(x, z) + s * .1, z, s * 1.3, s, s, hash(i, 57) * 6)) break; } });
  /* أرضية الغراز: آثار كفرات وحفر */
  const pg2 = new THREE.PlaneGeometry(70, 70, 48, 48); pg2.rotateX(-Math.PI / 2); const pp = pg2.attributes.position;
  for (let k = 0; k < pp.count; k++) { const x = pp.getX(k) + PIT.x, z = pp.getZ(k) + PIT.z; pp.setY(k, height(x, z) + .06); pp.setX(k, x); pp.setZ(k, z); }
  pg2.computeVertexNormals();
  const pit = new THREE.Mesh(pg2, new THREE.MeshStandardMaterial({ map: pitTex(), transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -3 })); pit.receiveShadow = true; scene.add(pit);
  /* قمم الكثبان القريبة من الطريق: يطير منها الرمل مع الريح */
  const crests = []; for (let i = 0; i < NS; i += 9) for (let o = -110; o <= 110; o += 11) { const x = TP[i].x - TT[i].z * o + (hash(i, o) - .5) * 8, z = TP[i].z + TT[i].x * o, h0 = height(x, z); if (h0 - (height(x + WIND[0] * 7, z + WIND[1] * 7) + height(x - WIND[0] * 7, z - WIND[1] * 7)) / 2 > 1.5) crests.push(new THREE.Vector3(x, h0, z)); }
  return { terrain, SU, crests };
}
function signs(scene, goal, sur) {
  /* محطة كل ٥٠ كلم: لوحة سدو، وصندوق المفاجأة وفانوس جنبها */
  const grp = new THREE.Group(); scene.add(grp);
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
    grp.add(st);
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
  const light = new THREE.PointLight(0xff8a2a, 0, 30, 1.6); light.position.y = 1.4; fire.add(light);
  return { fire, flames, light };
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
  const F = fireMesh(); F.fire.position.set(-8.2, 0, 3.4); F.light.intensity = 30; gscene.add(F.fire);
  /* فوانيس حول الفرشة */
  [.05, 1.15, 2.2, 3.1, 4.15, 5.2].forEach(a => { const x = Math.cos(a) * 5, z = Math.sin(a) * 5, b = new THREE.Mesh(new THREE.CylinderGeometry(.11, .14, .3, 10), lampG); b.position.set(x, .24, z); const c = new THREE.Mesh(new THREE.ConeGeometry(.15, .13, 10), K.wood); c.position.set(x, .46, z); gscene.add(b, c); });
  return F;
}
function buildCamp(scene) {
  const grp = new THREE.Group(), c = CAMP, y = TY[NS], t = TT[NS];
  grp.position.set(c.x + t.x * 22, y, c.z + t.z * 22); grp.rotation.y = Math.atan2(-t.z, t.x);
  const { wood, lampM } = campKit(), tentAt = (W, tx, tz, ry) => { const t9 = tentMesh(W); t9.position.set(tx, 0, tz); t9.rotation.y = ry; grp.add(t9); };
  tentAt(16, -3, -15, 0); tentAt(11, 14, -8, -1.1); tentAt(11, 13, 10, -2.1);
  /* بوابة نقطة النجاة: فوق الطريق، يدخل الفايز من تحتها */
  [-7.4, 7.4].forEach(z => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.16, .22, 7.4, 10), wood); p.position.set(-14, 3.7, z); p.castShadow = true; grp.add(p); const lm = new THREE.Mesh(new THREE.CylinderGeometry(.22, .28, .6, 8), lampM); lm.position.set(-14, 4.6, z * .93); grp.add(lm); });
  const bnM = new THREE.MeshStandardMaterial({ color: 0xa8a8a8, map: bannerTex('نقطة النجاة', '#b5331d', 1536, 192, 112), roughness: .8 });
  const ban = new THREE.Mesh(new THREE.BoxGeometry(.16, 1.9, 14.8), [bnM, bnM, wood, wood, wood, wood]); ban.position.set(-14, 6.3, 0); ban.castShadow = true; grp.add(ban);
  /* علم يرفرف */
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.08, .1, 11, 10), MAT.chrome); pole.position.set(4, 5.5, -10); grp.add(pole);
  const fg = new THREE.PlaneGeometry(3.2, 2, 16, 8); fg.translate(1.6, 0, 0);
  const flag = new THREE.Mesh(fg, new THREE.MeshStandardMaterial({ color: 0xc8432b, roughness: .8, side: THREE.DoubleSide })); flag.position.set(4.08, 9.8, -10); flag.castShadow = true; grp.add(flag);
  /* نار */
  const { fire, flames, light: fl } = fireMesh(); fire.position.set(2, 0, -3);
  grp.add(fire);
  /* صناديق وقرب */
  const crateM = new THREE.MeshStandardMaterial({ color: 0x8a6a3e, roughness: .9 });
  [[-2, -6], [-3, -5.6], [-2.4, -6.4]].forEach((p, i) => { const b = new THREE.Mesh(new THREE.BoxGeometry(1, .7, .8), crateM); b.position.set(p[0], .35 + (i === 2 ? .7 : 0), p[1]); b.rotation.y = i * .4; b.castShadow = true; grp.add(b); });
  scene.add(grp);
  return { flag, flames, fireLight: fl, grp };
}

/* ========== جسيمات الرمل ========== */
/* نور المخيم: عمود ضو يبان من بعيد ويدلّ الضايعين */
function campBeam(scene) {
  const t = TT[NS], g = new THREE.CylinderGeometry(5.5, 1.1, 190, 28, 1, true); g.translate(0, 95, 0);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { k: { value: .4 } }, vertexShader: 'varying float h;varying float f;void main(){h=uv.y;vec4 p=modelViewMatrix*vec4(position,1.);f=abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz)));gl_Position=projectionMatrix*p;}', fragmentShader: 'uniform float k;varying float h;varying float f;void main(){gl_FragColor=vec4(1.,.9,.66,k*pow(f,1.6)*pow(1.-h,1.5));}' }));
  m.position.set(CAMP.x + t.x * 30, TY[NS] - 1, CAMP.z + t.z * 30); m.frustumCulled = false; scene.add(m); return m;
}
function particles(scene, NN, SC, COLr, OP) {
  const N = NN || 900, g = new THREE.BufferGeometry(), p = new Float32Array(N * 3), a = new Float32Array(N);
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('alpha', new THREE.BufferAttribute(a, 1));
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { map: { value: dotTex() }, color: { value: new THREE.Color(COLr || 0xd9a36a) }, scale: { value: SC || 150 }, op: { value: OP || .75 } },
    vertexShader: 'attribute float alpha;varying float va;uniform float scale;void main(){va=alpha;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=scale*(.35+ (1.-alpha)*.9)/-mv.z;gl_Position=projectionMatrix*mv;}',
    fragmentShader: 'uniform sampler2D map;uniform vec3 color;uniform float op;varying float va;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(color,t.a*va*op);}' });
  const pts = new THREE.Points(g, mat); pts.frustumCulled = false; scene.add(pts);
  const P = []; for (let i = 0; i < N; i++) P.push({ x: 0, y: -999, z: 0, vx: 0, vy: 0, vz: 0, life: 0, max: 1 });
  let k = 0;
  return {
    emit(x, y, z, vx, vy, vz, spread, n, life) { for (let i = 0; i < n; i++) { const q = P[k = (k + 1) % N]; q.x = x; q.y = y; q.z = z; q.vx = vx + (Math.random() - .5) * spread; q.vy = vy + Math.random() * spread * .6; q.vz = vz + (Math.random() - .5) * spread; q.life = q.max = life * (.6 + Math.random() * .6); } },
    step(dt) { for (let i = 0; i < N; i++) { const q = P[i]; if (q.life > 0) { q.life -= dt; q.vy -= 3.2 * dt; q.vx *= .985; q.vz *= .985; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; a[i] = Math.max(0, q.life / q.max); } else a[i] = 0; p[i * 3] = q.x; p[i * 3 + 1] = q.y; p[i * 3 + 2] = q.z; } g.attributes.position.needsUpdate = true; g.attributes.alpha.needsUpdate = true; },
    mat
  };
}
function rainFx(scene) {
  const N = 5000, g = new THREE.BufferGeometry(), p = new Float32Array(N * 6);
  for (let i = 0; i < N; i++) { const x = (Math.random() - .5) * 160, y = Math.random() * 70, z = (Math.random() - .5) * 160; p.set([x, y, z, x - .25, y - 1.3, z], i * 6); }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const m = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xcfd9e6, transparent: true, opacity: .45 })); m.visible = false; m.frustumCulled = false; scene.add(m);
  return { m, step(dt, c) { if (!m.visible) return; m.position.set(c.x, 0, c.z); const a = g.attributes.position.array; for (let i = 0; i < N; i++) { const o = i * 6; a[o + 1] -= 46 * dt; a[o + 4] -= 46 * dt; if (a[o + 1] < c.y - 30) { a[o + 1] += 70; a[o + 4] += 70; } } g.attributes.position.needsUpdate = true; } };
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
  if (R) { if (R.host !== host) { host.appendChild(R.renderer.domElement); host.appendChild(R.labels); R.host = host; } R.paused = false; return R; }
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .62;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  host.appendChild(renderer.domElement);
  const labels = el('div', 'nj3l', host);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(48, 1, .3, 6000);
  baseMats();
  const sky = new Sky(); sky.scale.setScalar(5000); scene.add(sky);
  const su = sky.material.uniforms; su.turbidity.value = 6; su.rayleigh.value = 1.6; su.mieCoefficient.value = .004; su.mieDirectionalG.value = .86;
  const hemi = new THREE.HemisphereLight(0xcfe3ff, 0xc08a55, .75); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d6, 3.2); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -60, right: 60, top: 60, bottom: -60, near: 1, far: 600 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .03;
  scene.add(sun); scene.add(sun.target);
  scene.fog = new THREE.FogExp2(0xe9d4b2, .0014);
  const world = buildWorld(scene), camp = buildCamp(scene);
  /* العالم مطفي وما يعكس السما، عشان تبان ألوانه (السيارات لها لمعتها) */
  scene.traverse(o => { if (o.isMesh && o !== world.terrain) [].concat(o.material).forEach(m => { if (m.isMeshStandardMaterial && m !== MAT.chrome) m.envMapIntensity = .3; }); });
  const parts = particles(scene, 1400, 230, 0xe6b27c, .85), dust = particles(scene, 1500, 1500, 0xf3dbb6, .62), rain = rainFx(scene), stars = starsFx(scene), dome = nightDome(scene), conf = [0xc8432b, 0xf2a93b, 0xf4e6cf, 0x1f7a6d].map(c => particles(scene, 160, 260, c, 1));
  const pmrem = new THREE.PMREMGenerator(renderer);
  /* استوديو المعرض */
  const gscene = new THREE.Scene(); gscene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture; gscene.environmentIntensity = .5;
  const gfire = buildGarage(gscene);
  const key = new THREE.SpotLight(0xfff0dc, 150, 40, .42, .8, 1.6); key.position.set(4, 11, 6); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); gscene.add(key); key.target.position.set(0, 0, 0); gscene.add(key.target);
  const rim = new THREE.SpotLight(0xffa24a, 70, 40, .6, .7, 1.6); rim.position.set(-7, 6, -6); gscene.add(rim);
  const fillL = new THREE.SpotLight(0x8fb4ff, 30, 40, .7, .8, 1.6); fillL.position.set(-3, 5, 8); gscene.add(fillL);
  gscene.add(new THREE.HemisphereLight(0x5a64b0, 0x3a2418, .9));
  const turn = new THREE.Group(); turn.position.y = .12; gscene.add(turn);
  R = { host, renderer, labels, scene, camera, sky, su, hemi, sun, world, camp, parts, dust, rain, stars, dome, clouds: cloudDome(scene), conf, flare: particles(scene, 900, 2100, 0xe8502a, .72), beam: campBeam(scene), spin: particles(scene, 900, 1500, 0xe8bd86, .2), stormT: 0, near: [], nearT: 0, pmrem, gscene, gfire, turn, cars: [], state: null, env: '', camPos: new THREE.Vector3(300, 120, 380), camLook: new THREE.Vector3(0, 0, 0), t: 0, last: performance.now(), signGoal: 0, signs: null, gcar: null, gkey: '', moving: -1, moveUntil: 0, flash: 0, paused: false };
  const ro = new ResizeObserver(() => resize()); ro.observe(host); R.ro = ro; resize();
  R.tv = makeTV(R, { height, TP, TT, TY, NS, TL, sfx, ar, esc, el });
  R.life = makeLife(R, { height, TP, TT, NS });
  setEnv('day');
  const loop = () => { R.raf = requestAnimationFrame(loop); if (R.paused || document.hidden) { R.last = performance.now(); return; } const now = performance.now(), dt = Math.min(.1, (now - R.last) / 1000); R.last = now; if (R.hold) return; tick(dt); tune(dt); };
  loop();
  return R;
}
function resize() { if (!R) return; const w = R.host.clientWidth || innerWidth, h = R.host.clientHeight || innerHeight; R.renderer.setSize(w, h, false); R.renderer.domElement.style.width = '100%'; R.renderer.domElement.style.height = '100%'; R.camera.clearViewOffset(); R.camera.aspect = w / h; R.camera.updateProjectionMatrix(); }
function setEnv(kind) {
  if (R.env === kind) return; R.env = kind;
  const { su, sun, hemi, scene, renderer, sky, stars } = R;
  let el2 = 32, az = 210;
  const hr = kind.indexOf('day') === 0 ? +(kind.charAt(3) || 2) : -1; if (hr >= 0) kind = 'day';
  if (kind === 'day') { el2 = 21; su.turbidity.value = 1.6; su.rayleigh.value = 2.1; su.mieCoefficient.value = .003; sun.color.set(0xffd29a); sun.intensity = 2.5; hemi.color.set(0x9cc3f2); hemi.groundColor.set(0x9a5f35); hemi.intensity = .4; scene.fog.color.set(0xdcb98c); scene.fog.density = .0009; renderer.toneMappingExposure = .62; sky.visible = true;
    /* الشروق والضحى والعصر والغروب: كل جولة ولها ضوها */
    const H = [[8, 128, 2.6, 2.6, 0xffc79a, 2.4, 0xb9b4e6, .6, 0xe9b595, .0012], [36, 165, 1.4, 1.9, 0xffe9c8, 2.35, 0x9cc3f2, .45, 0xdcc6a4, .0008], null, [6, 246, 4.5, 3, 0xffa869, 2.6, 0xa99ad8, .65, 0xe08f62, .0013]][hr];
    if (H) { el2 = H[0]; az = H[1]; su.turbidity.value = H[2]; su.rayleigh.value = H[3]; sun.color.set(H[4]); sun.intensity = H[5]; hemi.color.set(H[6]); hemi.intensity = H[7]; scene.fog.color.set(H[8]); scene.fog.density = H[9]; } }
  R.clouds.visible = kind === 'day'; if (kind === 'day') R.clouds.material.uniforms.c.value.set([0xffc9a6, 0xffffff, 0xfff2dc, 0xff9f78][hr]);
  if (kind === 'rain') { el2 = 25; su.turbidity.value = 20; su.rayleigh.value = .2; su.mieCoefficient.value = .05; sun.color.set(0xd6dce4); sun.intensity = 1.15; hemi.color.set(0xb4c0cc); hemi.groundColor.set(0x6e5a48); hemi.intensity = .8; scene.fog.color.set(0x8e979f); scene.fog.density = .0045; renderer.toneMappingExposure = .45; sky.visible = true; }
  if (kind === 'night') { el2 = 34; az = 40; sun.color.set(0xb4c6ff); sun.intensity = 2.3; hemi.color.set(0x7c8fd6); hemi.groundColor.set(0x3a3a50); hemi.intensity = 1.25; scene.fog.color.set(0x1f2040); scene.fog.density = .0016; renderer.toneMappingExposure = 1.0; sky.visible = false; }
  const ph = THREE.MathUtils.degToRad(90 - el2), th = THREE.MathUtils.degToRad(az), sp = new THREE.Vector3().setFromSphericalCoords(1, ph, th);
  su.sunPosition.value.copy(sp); R.sunDir = sp.clone();
  scene.background = null; R.dome.visible = kind === 'night';
  stars.s.visible = stars.moon.visible = kind === 'night';
  R.rain.m.visible = kind === 'rain';
  /* انعكاسات البيئة */
  const es = new THREE.Scene();
  if (kind === 'night') { es.background = new THREE.Color(0x2c3666); } else if (kind === 'rain') { es.background = new THREE.Color(0x5d656d); } else { const s2 = new Sky(); s2.scale.setScalar(1000); Object.keys(su).forEach(k => { if (s2.material.uniforms[k]) s2.material.uniforms[k].value = su[k].value; }); es.add(s2); }
  if (R.envTex) R.envTex.dispose();
  R.envTex = R.pmrem.fromScene(es, 0).texture; scene.environment = R.envTex;
  R.fogB = scene.fog.density; R.fogC = scene.fog.color.clone(); R.world.SU.uGl.value = kind === 'day' ? .38 : kind === 'night' ? .35 : 0; R.world.SU.uWind.value = kind === 'rain' ? .15 : kind === 'night' ? .5 : 1;
  R.world.terrain.material.normalScale.setScalar(hr === 0 || hr === 3 ? .5 : .85);
  R.camp.fireLight.intensity = kind === 'night' ? 26 : 0;
  R.world.terrain.material.envMapIntensity = kind === 'rain' ? .3 : kind === 'night' ? .3 : .22;
  Object.keys(MAT).forEach(k => { if (k.startsWith('p') || k === 'glass') MAT[k].envMapIntensity = kind === 'night' ? 1.2 : 1.1; });
  MAT.tail.emissiveIntensity = kind === 'night' ? 2.2 : .35;
}
/* موقع السيارة على خطها واتجاهها */
function trackPose(s, f, add) { const u = Math.min(.9985, Math.max(.0015, f)), a = lanePos(s, u - .0015, add), b = lanePos(s, u + .0015, add), q = lanePos(s, f, add); return { x: q.x, z: q.z, yaw: Math.atan2(-(b.z - a.z), b.x - a.x) }; }
function placeCar(car, x, z, yaw, sink) {
  const M = car.userData.M, fx = Math.cos(yaw), fz = -Math.sin(yaw), lx = -fz, lz = fx, hw = M.W / 2, hb = (M.wx[1] - M.wx[0]) / 2;
  const hF = height(x + fx * hb, z + fz * hb), hB = height(x - fx * hb, z - fz * hb), hL = height(x + lx * hw, z + lz * hw), hR = height(x - lx * hw, z - lz * hw);
  car.position.set(x, Math.max((hF + hB + hL + hR) / 4, height(x, z) - .14) - (sink || 0), z);
  car.rotation.set(Math.atan2(hR - hL, M.W) * .9, yaw, Math.atan2(hF - hB, hb * 2), 'YZX');
}
function syncCars() {
  const S = R.state, T = S.teams;
  while (R.cars.length > T.length) { const c = R.cars.pop(); R.scene.remove(c.obj); if (c.tr) c.tr.forEach(t => { R.scene.remove(t.m); t.m.geometry.dispose(); }); if (c.spot) R.scene.remove(c.spot, c.spot.target); c.lab.remove(); if (c.pop) c.pop.d.remove(); }
  T.forEach((tm, i) => {
    let c = R.cars[i];
    const key = tm.model + '|' + tm.paint;
    if (!c || c.key !== key) {
      if (c) { R.scene.remove(c.obj); if (c.tr) c.tr.forEach(t => { R.scene.remove(t.m); t.m.geometry.dispose(); }); if (c.spot) R.scene.remove(c.spot, c.spot.target); c.lab.remove(); if (c.pop) c.pop.d.remove(); }
      const obj = makeCar(tm.model, tm.paint); R.scene.add(obj);
      c = R.cars[i] = { obj, key, df: tm.frac, tf: tm.frac, lane: 0, lab: el('div', 'nj3lab', R.labels), lost: tm.lost || 0, spin: 0, sink: tm.stuck ? .38 : 0, exitAnim: 0, heave: 0, off: 0, tow: -1, held: 0, ex: tm.ex || 0, stk: tm.stuck, steer: 0, wasStuck: !!tm.stuck, slot: i, fxn: (tm.fx && tm.fx.n) || 0, v: 0, air: 0 };
    }
    /* أي سيارة يصير لها شي (تمشي، تطلع من الغراز، تدور) تروح لها الكاميرا شوي ثم ترجع لصاحب الدور */
    const spot = s => { const b9 = R.cars[R.moving]; if (R.moving !== i && b9 && b9.exitAnim > 1 && R.t < R.moveUntil) return; const u = R.moving === i ? R.moveUntil : 0; R.moving = i; R.moveUntil = Math.max(u, R.t + s); };
    if ((tm.ex || 0) > c.ex && tm.stuck) { c.heave = 3; spot(4.2); sfx('dig'); }
    else if ((tm.lost || 0) > c.lost && tm.stuck) { c.spin = 2.6; spot(3.5); }
    c.lost = tm.lost || 0; if (tm.stuck === 'rope' && c.stk === 'sand') sfx('rope'); c.ex = tm.ex || 0; c.stk = tm.stuck;
    if (c.wasStuck && !tm.stuck) { c.exitAnim = EXT; c.spin = EXT - 1; c.sink0 = c.sink; c.tow = tm.fx && tm.fx.k === 'free' && tm.fx.n !== c.fxn && tm.fx.by !== i && R.cars[tm.fx.by] ? tm.fx.by : -1; spot(EXT + 2.2); sfx(c.tow >= 0 ? 'tow' : 'free'); }
    c.wasStuck = !!tm.stuck;
    if (tm.frac > c.tf + 1e-6) { const m = (tm.frac - c.df) * TL; c.d0 = c.df; c.vm = Math.min(55, Math.max(12, m / 7)); spot(Math.max(4, 3.5 + m / c.vm * 1.5)); }
    if (tm.fx && tm.fx.n !== c.fxn) { c.fxq = tm.fx; spot(6); } c.fxn = (tm.fx && tm.fx.n) || 0;
    c.tf = tm.frac;
    c.lab.innerHTML = '<b style="--c:' + tm.col + '">' + esc(tm.name) + '</b><span>' + (tm.out ? '💧 انقطع الماء' : tm.stuck === 'sand' ? '🏜️ مغرزة' : tm.stuck === 'rope' ? '🪢 مغرزة' : ar(Math.round(tm.km)) + ' كم') + '</span>';
    c.lab.classList.toggle('cur', S.focus === i); c.lab.classList.toggle('out', !!tm.out);
  });
}
function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]); }
function ar(n) { return String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]); }
/* الطلعة من الغراز: EXT كل المشهد، وآخر EXM ثانية يرجع فيها للطريق */
const STC = new THREE.Color(0xc98f55), EXT = 5.6, EXM = 1.8, ONE = new THREE.Vector3(1, 1, 1), tmpQ = new THREE.Vector3(), tmpM = new THREE.Matrix4();
const tmpV = new THREE.Vector3(), tmpL = new THREE.Vector3();
/* لو الجهاز ضعيف والحركة تقطّع: نخفف الدقة ثم الظلال على مراحل */
function tune(dt) {
  if (R.t < 4) return; R.fa = (R.fa || .02) * .97 + dt * .03; R.fq = R.fq || 0; R.fw = (R.fw || 0) + dt;
  if (R.fa < .042 || R.fw < 4 || R.fq > 2) return; R.fw = 0; R.fq++;
  if (R.fq === 3) R.sun.castShadow = false; else R.renderer.setPixelRatio(Math.min(R.renderer.getPixelRatio(), R.fq === 1 ? 1 : .75));
}
/* النقل المباشر يقدر يبطّي الوقت لحظة الوصول */
function tick(dt) { R.tv.step(dt); const q = dt * R.ts; R.t += q; frame(q); }
function frame(dt) {
  const S = R.state; if (!S) { R.renderer.render(R.scene, R.camera); return; }
  try {
    let near = 0; if (R.camera) { const d = Math.hypot(R.camera.position.x - CAMP.x, R.camera.position.z - CAMP.z); near = Math.max(0, 1 - d / 90); }
    audioFrame(dt, { away: R.tv.T.sh && (R.tv.T.sh.k === 'herd' || R.tv.T.sh.k === 'bird'), env: S.night ? 'night' : S.rain ? 'rain' : 'day', moving: R.t < R.moveUntil && S.mode === 'race', storm: S.mode === 'garage' ? 0 : Math.min(1, R.stormT / 2), spinning: R.cars.some(c => c.spin > 0) && S.mode !== 'garage', eng: S.teams[R.t < R.moveUntil && R.moving >= 0 ? R.moving : S.focus] ? S.teams[R.t < R.moveUntil && R.moving >= 0 ? R.moving : S.focus].model : 0, mode: S.mode, t: R.t, title: S.mode === 'title', campNear: S.mode === 'garage' ? 0 : near });
  } catch (e) { }
  if (S.mode === 'garage') return garageFrame(dt);
  const night = S.night, T = S.teams;
  /* السيارات */
  
  R.cars.forEach((c, i) => {
    const tm = T[i]; if (!tm) return;
    const hold = c.exitAnim > EXM; c.held = Math.max(0, c.held - dt); const wasMoving = !hold && c.held <= 0 && c.df < c.tf - 1e-5;
    if (wasMoving) { /* تبطي وهي طالعة الطعس وتسرع وهي نازلة */ const up = Math.sin(c.rz || 0), m = (c.tf - c.df) * TL, vt = Math.min((c.vm || 16) * Math.min(1.3, Math.max(.6, 1 - up * .95)), (S.mode === 'end' && S.win === i ? 10 : 3) + m * .9); c.v += (vt - c.v) * Math.min(1, dt * 2.2); c.df = Math.min(c.tf, c.df + dt * Math.max(2, c.v) / TL); } else c.v = 0;
    if (!wasMoving && !hold && c.df > c.tf) c.df = c.tf < .001 || c.df - c.tf > .12 ? c.tf : Math.max(c.tf, c.df - dt * .03); /* رجعة العاصفة بالتدريج، والرحلة الجديدة على طول */
    const xp = hold ? 1 - (c.exitAnim - EXM) / (EXT - EXM) : 0;
    const sinkT = tm.stuck && !wasMoving ? Math.min(.66, .36 + (tm.lost || 0) * .05) * (1 - (tm.stuck === 'rope' ? (tm.ex || 0) / 5 * .5 : 0)) : hold ? (c.sink0 || .4) * (1 - xp * .55) : 0; c.sink += (sinkT - c.sink) * Math.min(1, dt * (tm.stuck ? 1 : 1.6));
    let x, z, yaw;
    if (c.df <= .0005 && (tm.stuck || hold || c.tf <= .0005)) {
      const k = i, ang = k * 2.39996, rad = 7 + Math.sqrt(k) * 6.5;
      x = PIT.x + Math.cos(ang) * rad * .9; z = PIT.z + Math.sin(ang) * rad; const toT = Math.atan2(-(TP[4].z - z), TP[4].x - x); yaw = toT + Math.sin(k * 1.7) * .35;
      c.pit = { x, z, yaw };
    } else {
      const sp9 = c.tf - (c.d0 || 0);
      if (wasMoving && tm.cut && S.fork && sp9 > .002) c.cut = Math.sin(Math.PI * Math.min(1, Math.max(0, (c.df - c.d0) / sp9))) * CUTL * (i % 2 ? 1 : -1); else c.cut = (c.cut || 0) * Math.exp(-dt * 2);
      const ln = S.mode === 'end' && S.win === i ? sstep(.93, 1, c.df) : 0, P = trackPose(i, c.df, (c.cut || 0) - ln * laneOff(i, c.df)); x = P.x; z = P.z; yaw = P.yaw;
      if (!hold && c.exitAnim > 0 && c.from) { const e2 = Math.min(1, 1 - c.exitAnim / EXM), k2 = e2 * e2 * (3 - 2 * e2); x = c.from.x + (x - c.from.x) * k2; z = c.from.z + (z - c.from.z) * k2; const dy = Math.atan2(Math.sin(yaw - c.from.yaw), Math.cos(yaw - c.from.yaw)); yaw = c.from.yaw + dy * k2; c.off = 0; } else if (c.exitAnim <= 0) c.pit = null;
      /* الفايز يكمل ويدخل المخيم من تحت البوابة */
      const home = S.mode === 'end' && S.win === i && !wasMoving && c.df >= .999; c.fin = home ? Math.min(1, (c.fin || 0) + dt * .3) : 0;
      if (c.fin > 0) { const e = c.fin * (2 - c.fin) * 17, t9 = TT[NS]; x += t9.x * e; z += t9.z * e; }
    }
    /* الهزّ قدّام وورا: خفيف مع كل حفرة، ويقوى بالطلعة لين تنط السيارة من الغراز */
    let rock = 0;
    if (hold) { const w = Math.max(0, (xp - .82) / .18); rock = Math.sin(xp * 26) * (.18 + xp * .5) * (1 - w); c.off = rock + w * w * 3.4; }
    else if (c.heave > 0) { c.heave -= dt; const h9 = 1 - Math.max(0, c.heave) / 3; rock = Math.sin(h9 * 15.7) * .34 * Math.sin(h9 * Math.PI); c.off = rock; c.spin = Math.max(c.spin, .1); }
    else if (tm.stuck || wasMoving) c.off *= Math.exp(-dt * 3);
    if (c.off) { x += Math.cos(yaw) * c.off; z -= Math.sin(yaw) * c.off; }
    if (hold) c.from = { x, z, yaw };
    c.exitAnim = Math.max(0, c.exitAnim - dt);
    placeCar(c.obj, x, z, yaw, c.sink);
    { /* نوابض السيارة: تلين مع الكثبان، ولو طلعت القمة مسرعة تطير شوي وتنزل */
      const o = c.obj, gy = o.position.y, go = wasMoving && c.sink < .05;
      if (go && c.y != null) { c.vy -= 30 * dt; c.y += c.vy * dt; if (c.y <= gy) { if (c.air > .22) { c.land = 1; for (let k = 0; k < 14; k++) R.dust.emit(x + (Math.random() - .5) * 3, gy + .3, z + (Math.random() - .5) * 3, 0, 1.2, 0, 4, 1, 2); } c.air = 0; c.vy = Math.min(5, Math.max(-14, (gy - c.gy) / Math.max(.004, dt))); c.y = gy; } else if (c.y - gy > .16) c.air += dt; else c.air = 0; } else { c.y = gy; c.vy = 0; c.air = 0; }
      c.gy = gy; o.position.y = c.y; const k = c.rz == null || !(go || wasMoving) && !c.soft ? 1 : 1 - Math.exp(-dt * (c.air > .06 ? 1.6 : 10)); c.soft = wasMoving || (c.soft && Math.abs(o.rotation.z - c.rz) > .01);
      c.rx = k === 1 ? o.rotation.x : c.rx + (o.rotation.x - c.rx) * k; c.rz = k === 1 ? o.rotation.z : c.rz + (o.rotation.z - c.rz) * k; o.rotation.x = c.rx; o.rotation.z = c.rz; c.land = Math.max(0, (c.land || 0) - dt * 3);
    }
    c.obj.userData.mounds.visible = c.sink > .05; c.obj.userData.mounds.position.set(-c.off, c.sink * .95, 0);
    if (c.sink > .02) { c.obj.rotation.z += c.sink * .2 + rock * .07 + (hold ? xp * xp * .1 : 0); c.obj.rotation.x += c.sink * .11 * (i % 2 ? 1 : -1); }
    c.obj.userData.mounds.children.forEach(o9 => { if (o9.name === 'dig') o9.visible = c.sink > .24; }); c.obj.userData.berm.scale.set(1, Math.max(.01, c.sink / .5), 1); c.obj.userData.kit.visible = tm.stuck === 'rope' || (hold && c.tow < 0);
    c.obj.userData.ropeG.visible = tm.stuck === 'rope' || hold; c.obj.userData.ropeG.children[1].visible = !(hold && c.tow >= 0);
    if (c.obj.userData.ropeG.visible) { const D9 = c.obj.userData.front + 8.7, gz = height(x + Math.cos(yaw) * D9, z - Math.sin(yaw) * D9) - c.obj.position.y; c.obj.userData.ropeG.rotation.z = Math.atan2(gz + .1, D9) - c.obj.rotation.z; }
    const ud = c.obj.userData, moving = wasMoving || (c.exitAnim > 0 && !hold) || (c.fin > 0 && c.fin < 1), spinning = c.spin > 0;
    const wspd = moving ? 14 : spinning ? 26 : 0;
    ud.wheels.forEach((w, k) => { w.children.forEach(ch => { }); w.rotation.z -= wspd * dt * (k % 2 ? -1 : 1) * (w.rotation.y ? -1 : 1); });
    const gw = ud.body.userData.gw;
    if (gw) { const dy = c.pyaw == null ? 0 : Math.atan2(Math.sin(yaw - c.pyaw), Math.cos(yaw - c.pyaw)) / Math.max(.001, dt), st = moving ? Math.max(-.38, Math.min(.38, dy * .5)) : spinning || hold ? Math.sin(R.t * 2.6) * .3 : c.steer; c.steer += (st - c.steer) * Math.min(1, dt * 5); gw.forEach(w => { w.sp.rotation.z -= wspd * dt; if (w.front) w.st.rotation.y = c.steer; }); }
    c.pyaw = yaw; if (wasMoving) c.last9 = 1; else if (c.last9) { c.last9 = 0; if (R.moving === i && !c.fxq) R.moveUntil = Math.min(R.moveUntil, R.t + 1.4); } /* وصلت: الكاميرا ترجع لصاحب الدور */
    const fx = Math.cos(yaw), fz = -Math.sin(yaw), rx = ud.M.wx[0];
    /* أثر الكفرات */
    if (!c.tr) { c.tr = [makeTrail(R.scene), makeTrail(R.scene)]; c.tr[1].m.renderOrder = 1; } /* [الكفرات الأمامية، الخلفية]: باللفات يبان لكل زوج خطه */
    if (moving && c.air < .05) { const f9 = ud.M.wx[1], q9 = Math.sin(c.steer) * .32; c.tr[0].step(x + fx * f9 + fz * -q9, z + fz * f9 - fx * -q9, ud.M.W * .415); c.tr[1].step(x + fx * rx, z + fz * rx, ud.M.W * .41); } else if (c.air >= .05) c.tr.forEach(t => t.lift());
    ud.body.position.y = (moving ? Math.sin(R.t * 18 + i) * .02 + Math.sin(R.t * 5.3 + i) * .025 : 0) + (spinning ? Math.sin(R.t * 40) * .03 : 0) - Math.sin((c.land || 0) * Math.PI) * .13;
    ud.body.rotation.x = spinning ? Math.sin(R.t * 31) * .015 : moving ? Math.sin(R.t * 3.7 + i) * .018 : 0; ud.body.rotation.z = moving ? Math.sin(R.t * 4.6 + i * 2) * .014 : 0;
    /* رمل */
    if (spinning) { c.spin -= dt; for (let s = -1; s <= 1; s += 2) { const wxp = x + fx * rx + fz * s * .9, wzp = z + fz * rx - fx * s * .9, wy = c.obj.position.y + .25; R.parts.emit(wxp, wy, wzp, -fx * 7.5, 5.2, -fz * 7.5, 3.4, 4, 1.3); R.dust.emit(wxp - fx * 1.2, wy + .4, wzp - fz * 1.2, -fx * 1.6, 1.1, -fz * 1.6, 1.4, 1, 3.2); } }
    if (moving && c.air < .05) { /* رمل ينقذف من الكفرات الأربع، وغبار يمتد وراها */
      const up = Math.max(0, Math.sin(c.rz || 0)); c.em = (c.em || 0) + dt * (110 + up * 170); c.ed = (c.ed || 0) + dt * (night ? 18 : 78); c.ew = (c.ew || 0) + dt * (night || S.rain ? 0 : Math.min(26, c.v * 1.3));
      while (c.ew > 1) { c.ew--; R.spin.emit(x + fx * (ud.rear - 2.5) + (Math.random() - .5) * 2.4, c.obj.position.y + 1.1, z + fz * (ud.rear - 2.5) + (Math.random() - .5) * 2.4, fx * c.v * .18 + WIND[0] * 2, 1.7, fz * c.v * .18 + WIND[1] * 2, 2.2, 1, 3.6); }
      while (c.em > 1) { c.em--; const s = Math.random() < .5 ? -1 : 1, q = Math.random() < .7 ? rx : ud.M.wx[1]; R.parts.emit(x + fx * q + fz * s * .85, c.obj.position.y + .15, z + fz * q - fx * s * .85, -fx * (3 + up * 5) + fz * s * 1.6, 1.8 + up * 3, -fz * (3 + up * 5) - fx * s * 1.6, 2, 1, .9); }
      while (c.ed > 1) { c.ed--; R.dust.emit(x + fx * (ud.rear - .5) + (Math.random() - .5) * 1.4, c.obj.position.y + .5, z + fz * (ud.rear - .5) + (Math.random() - .5) * 1.4, fx * c.v * .4 + WIND[0] * 1.4, 1.9, fz * c.v * .4 + WIND[1] * 1.4, 2, 1, 2.2); }
    }
    /* أنوار */
    const lampOn = night && tm.lamp && !tm.out;
    if (lampOn && !c.spot) { c.spot = new THREE.SpotLight(0xfff1c8, 140, 70, .42, .55, 1.3); c.spot.castShadow = false; R.scene.add(c.spot, c.spot.target); c.cone = new THREE.Mesh(new THREE.ConeGeometry(4.5, 22, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff3c2, transparent: true, opacity: .16, map: coneGrad(), blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); c.cone.geometry.translate(0, -11, 0); c.cone.geometry.rotateZ(Math.PI / 2); c.obj.add(c.cone); c.cone.position.set(ud.front, .95, 0); }
    if (c.spot) { c.spot.visible = c.cone.visible = lampOn; if (lampOn) { c.spot.position.set(x + fx * (ud.front + .2), c.obj.position.y + 1, z + fz * (ud.front + .2)); c.spot.target.position.set(x + fx * 30, c.obj.position.y - 1, z + fz * 30); } }
    ud.heads.forEach(h => { h.material = lampOn ? HEADON() : MAT.head; });
    c.obj.visible = true;
    /* رمز المفاجأة يطلع فوق السيارة لما توصل */
    if (c.fxq && !wasMoving) { const f = c.fxq; c.fxq = null; if (c.pop) c.pop.d.remove(); const d = el('div', 'nj3fx', R.labels); d.textContent = f.i; c.pop = { d, t: 0 }; const py = c.obj.position.y;
      if (f.k === 'storm') R.stormT = 6;
      if (f.k === 'dune' || f.k === 'storm') R.dust.emit(x, py + 1, z, 0, 2, 0, f.k === 'storm' ? 16 : 8, 70, 3); else R.conf[1].emit(x, py + 2, z, 0, 3, 0, 6, 45, 1.6); try { sfx({ storm: 'storm', dune: 'stuck', well: 'well', gold: 'gold', fuel: 'barrel' }[f.k] || 'tick'); } catch (e) { } }
    if (c.pop) { c.pop.t += dt; tmpV.set(x, c.obj.position.y + 4.6 + c.pop.t * .7, z).project(R.camera); const k5 = c.pop.t, v5 = tmpV.z < 1; c.pop.d.style.opacity = v5 ? Math.max(0, Math.min(1, 3 - k5)) : 0; c.pop.d.style.transform = 'translate(-50%,-100%) translate(' + ((tmpV.x * .5 + .5) * R.host.clientWidth).toFixed(1) + 'px,' + ((-tmpV.y * .5 + .5) * R.host.clientHeight).toFixed(1) + 'px) scale(' + Math.min(1, .3 + k5 * 3).toFixed(2) + ')'; if (k5 > 3) { c.pop.d.remove(); c.pop = null; } }
    /* الملصقات */
    tmpV.set(x, c.obj.position.y + 3.4, z).project(R.camera);
    const vis = tmpV.z < 1 && Math.abs(tmpV.x) < 1.15 && Math.abs(tmpV.y) < (S.focus === i ? 1.6 : 1.15);
    c.lab.style.display = vis ? '' : 'none';
    if (vis) { c.lab.style.transform = 'translate(-50%,-100%) translate(' + ((tmpV.x * .5 + .5) * R.host.clientWidth).toFixed(1) + 'px,' + Math.max((S.focus === i || (R.moving === i && R.t < R.moveUntil)) && !R.tv.live() && !sideView(R.host.clientWidth, R.host.clientHeight) ? (R.host.clientWidth < 861 ? (T.length > 4 ? 244 : 214) : 116) + 0 : 0, (-tmpV.y * .5 + .5) * R.host.clientHeight).toFixed(1) + 'px)'; const d = R.camera.position.distanceTo(c.obj.position); c.lab.style.opacity = d > 260 ? .0 : d > 140 ? .55 : 1; }
  });
  /* الفزعة: سيارة اللي فزع توقف قدام المغرّزة وتسحبها بالحبل */
  R.cars.forEach(c => { if (c.tow < 0) return; const H = R.cars[c.tow]; if (!H || c.exitAnim <= EXM || !c.from) { c.tow = -1; return; }
    const f = c.from, d = 9.6, hx = f.x + Math.cos(f.yaw) * d, hz = f.z - Math.sin(f.yaw) * d; placeCar(H.obj, hx, hz, f.yaw, .06); H.held = .3; H.lab.style.display = 'none'; H.obj.userData.mounds.visible = false;
    const g9 = H.obj.userData.body.userData.gw; if (g9) g9.forEach(w => { w.sp.rotation.z -= dt * 7; });
    if (Math.random() < dt * 30) R.parts.emit(hx - Math.cos(f.yaw) * 1.6, H.obj.position.y + .3, hz + Math.sin(f.yaw) * 1.6, -Math.cos(f.yaw) * 4, 2.6, Math.sin(f.yaw) * 4, 2, 3, 1.1); });
  /* الريح: رمل يطير من قمم الكثبان القريبة، والعاصفة تغطي كل شي */
  R.world.SU.uT.value = R.t; R.nearT -= dt;
  if (R.nearT < 0) { R.nearT = .5; const cp = R.camera.position; R.near = R.world.crests.filter(p => (p.x - cp.x) ** 2 + (p.z - cp.z) ** 2 < 24000).slice(0, 40); }
  if (S.mode !== 'garage' && !S.rain) R.near.forEach(p => { if (Math.random() < dt * 5) R.spin.emit(p.x + (Math.random() - .5) * 7, p.y + .2, p.z + (Math.random() - .5) * 7, WIND[0] * 7, 1.7, WIND[1] * 7, 1.5, 1, 2.2); });
  R.stormT = Math.max(0, R.stormT - dt); const sk9 = Math.min(1, R.stormT / 1.6) * Math.min(1, (6 - R.stormT) / 1.2);
  if (R.fogB) { R.scene.fog.density = R.fogB + .034 * sk9; R.scene.fog.color.copy(R.fogC).lerp(STC, sk9 * (S.night ? .3 : .85)); }
  if (sk9 > .05) { const q9 = R.camLook; for (let k = 0; k < 5; k++) R.spin.emit(q9.x - WIND[0] * 18 + (Math.random() - .5) * 30, q9.y + Math.random() * 7, q9.z - WIND[1] * 18 + (Math.random() - .5) * 30, WIND[0] * 22, 1.5, WIND[1] * 22, 3, 1, 1.8); }
  R.spin.step(dt); R.flare.step(dt); R.beam.material.uniforms.k.value = (night ? .75 : S.rain ? .5 : .55) * (.88 + Math.sin(R.t * 1.7) * .12);
  /* دخان الاستغاثة البرتقالي عند كل سيارة مغرّزة */
  if (S.mode === 'race') R.cars.forEach((c, i) => { const m = T[i]; if (!m || !m.stuck || m.out || c.exitAnim > 0) return; c.fl = (c.fl || 0) + dt * 10; const p = c.obj.position, y = c.obj.rotation.y, a = -4.2, b = 2.6 * (i % 2 ? 1 : -1), x = p.x + Math.cos(y) * a + Math.sin(y) * b, z = p.z - Math.sin(y) * a + Math.cos(y) * b; while (c.fl > 1) { c.fl--; R.flare.emit(x, height(x, z) + .2, z, WIND[0] * 1.6, 6.6, WIND[1] * 1.6, 1.1, 1, 3.4); } });
  /* العلم والنار */
  const fp = R.camp.flag.geometry.attributes.position;
  if (!R.flag0) R.flag0 = fp.array.slice();
  for (let k = 0; k < fp.count; k++) { const x0 = R.flag0[k * 3]; fp.setZ(k, Math.sin(x0 * 2.4 - R.t * 6) * .22 * (x0 / 3.2) + Math.sin(R.flag0[k * 3 + 1] * 3 + R.t * 4) * .05 * (x0 / 3.2)); }
  fp.needsUpdate = true; R.camp.flag.geometry.computeVertexNormals();
  R.camp.flames.forEach((f, k) => { f.scale.set(1 + Math.sin(R.t * 13 + k) * .12, 1 + Math.sin(R.t * 9 + k * 2) * .25, 1 + Math.cos(R.t * 11 + k) * .12); f.visible = night; });
  if (night) R.camp.fireLight.intensity = 22 + Math.sin(R.t * 17) * 4 + Math.sin(R.t * 7.3) * 3;
  if (S.mode === 'end' && S.win >= 0 && R.cars[S.win] && R.cars[S.win].fin > .5 && Math.random() < dt * 7) { const p = R.cars[S.win].obj.position; R.conf[Math.random() * 4 | 0].emit(p.x + (Math.random() - .5) * 9, p.y + 6, p.z + (Math.random() - .5) * 9, 0, 3, 0, 6, 25, 2.4); }
  R.parts.step(dt); R.dust.step(dt); R.conf.forEach(c => c.step(dt)); R.dome.position.copy(R.camera.position); R.clouds.position.copy(R.camera.position); R.clouds.material.uniforms.t.value = R.t;
  { const f9 = R.cars[S.mode === 'end' && S.win >= 0 ? S.win : R.t < R.moveUntil && R.moving >= 0 ? R.moving : S.focus] || R.cars[0]; R.life.step(dt, f9 && f9.obj.position); }
  /* الكاميرا */
  camFrame(dt);
  R.rain.step(dt, R.camera.position);
  /* الظل يتبع الكاميرا */
  R.sun.target.position.copy(R.camLook); R.sun.position.copy(R.camLook).addScaledVector(R.sunDir, 250);
  if (!R.nr) R.renderer.render(R.scene, R.camera);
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
  } else { R.free = null; cv.style.touchAction = ''; cv.style.cursor = ''; }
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
let _ho; function HEADON() { return _ho || (_ho = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4cc, emissiveIntensity: 3.2 })); }
/* زاوية ما يغطيها كثيب: نختار أقرب وحدة تشوف السيارة كاملة */
function clearAng(car, p, yaw, d) {
  if (car.ca != null && Math.hypot(car.cx - p.x, car.cz - p.z) < 1) return car.ca;
  let best = 1e9; [2.3, -2.3, 2.75, -2.75, 1.8, -1.8, 1.2, -1.2, .7, -.7].forEach((o, i) => {
    const a = yaw + o, cx = Math.cos(a), cz = -Math.sin(a); let c = i * .22, y = Math.max(p.y + 2.9, height(p.x + cx * d, p.z + cz * d) + 1.7);
    for (let q = .2; q < 1; q += .13) c += Math.max(0, height(p.x + cx * d * q, p.z + cz * d * q) + .7 - (p.y + 1 + (y - p.y - 1) * q)) * 3;
    c += Math.max(0, y - p.y - 3.4) + Math.max(0, p.y - 1.5 - height(p.x + cx * d, p.z + cz * d)) * .5; if (c < best) { best = c; car.ca = a; } });
  car.cx = p.x; car.cz = p.z; return car.ca;
}
function camFrame(dt) {
  const S = R.state, mode = S.mode;
  if (R.free && mode !== 'title') { fcFrame(dt); return; }
  let want, look, tv = null;
  const carPos = i => R.cars[i] && R.cars[i].obj.position;
  const ang = R.t * .06;
  if (mode === 'title') {
    if (R.camera.fov !== 48) { R.camera.fov = 48; R.camera.updateProjectionMatrix(); }
    const t9 = TT[NS], a = Math.sin(ang * 1.4) * .5 + .35, d = R.camera.aspect < .8 ? 62 : 44; look = new THREE.Vector3(CTR.x, TY[NS] + 3.5, CTR.z);
    want = new THREE.Vector3(CTR.x + (-t9.x * Math.cos(a) - t9.z * Math.sin(a)) * d, look.y + 7, CTR.z + (-t9.z * Math.cos(a) + t9.x * Math.sin(a)) * d);
    const gy = height(want.x, want.z) + 3; if (want.y < gy) want.y = gy;
    const w = R.host.clientWidth, h = R.host.clientHeight; if (sideView(w, h)) R.camera.setViewOffset(w, h, w * .27, 0, w, h); else if (w > 860) R.camera.setViewOffset(w, h, w * .2, 0, w, h); else R.camera.clearViewOffset();
  } else {
    let fi = S.mode === 'end' && S.win >= 0 ? S.win : (R.t < R.moveUntil && R.moving >= 0 ? R.moving : S.focus);
    const p = carPos(fi);
    if (!p) { const c = TP[0]; look = new THREE.Vector3(c.x, TY[0], c.z); want = look.clone().add(new THREE.Vector3(40, 30, 40)); }
    else {
      const car = R.cars[fi], yaw = car.obj.rotation.y, follow = R.t < R.moveUntil && R.moving === fi, special = follow && !!(car.exitAnim > EXM || car.heave > 0 || (car.spin > 0 && S.teams[fi] && S.teams[fi].stuck));
      look = new THREE.Vector3(p.x, p.y + 1.2, p.z);
      if (S.mode === 'end' && car.fin > 0) { /* من داخل المخيم: الفايز قدام، والبوابة وراه */ const t9 = TT[NS], a = .5 + Math.sin(R.t * .22) * .28, d = R.camera.aspect < .8 ? 15 : 11.5; look.y += R.camera.aspect < .8 ? -2 : 1.1; want = new THREE.Vector3(p.x + (t9.x * Math.cos(a) - t9.z * Math.sin(a)) * d, p.y + 3.1, p.z + (t9.z * Math.cos(a) + t9.x * Math.sin(a)) * d); }
      else if ((tv = R.tv.camera(fi, p, (follow && (car.v > .5 || car.df < car.tf - 1e-4)) || (S.mode === 'end' && car.v > 1), special, dt)).want) { want = tv.want; look = tv.look; }
      else if (follow && (car.exitAnim > EXM || car.heave > 0 || (car.spin > 0 && S.teams[fi] && S.teams[fi].stuck))) { /* لقطة قريبة وواطية للغراز */ const tw = car.exitAnim > EXM && car.tow >= 0, a = yaw + (tw ? (R.camera.aspect < .8 ? 2.72 : 1.35) : 2.45) - R.t % 6 * .02, d = (tw ? 13.5 : 8.4) * (R.camera.aspect < .8 ? 1.55 : 1); if (tw) { look.x += Math.cos(yaw) * 4; look.z -= Math.sin(yaw) * 4; } look.y -= .5; want = new THREE.Vector3(look.x + Math.cos(a) * d, p.y + (tw ? (R.camera.aspect < .8 ? 5 : 3) : 2.3), look.z - Math.sin(a) * d); }
      else if (follow || (S.mode === 'end' && car.v > 1)) { const n9 = R.camera.aspect < .8 ? 1.25 : 1, a = yaw + Math.PI + Math.sin(R.t * .5) * .55 - .35; want = new THREE.Vector3(p.x + Math.cos(a) * 9 * n9, p.y + 3 * n9, p.z - Math.sin(a) * 9 * n9); }
      else { const d = R.camera.aspect < .8 ? 12.6 : 9.2, a = clearAng(car, p, yaw, d) + Math.sin(R.t * .15) * .22; want = new THREE.Vector3(p.x + Math.cos(a) * d, p.y + 2.9, p.z - Math.sin(a) * d); }
      const gy = height(want.x, want.z) + 1.7; if (want.y < gy) want.y = gy;
      /* لو فيه كثيب بين الكاميرا والسيارة نرفع الكاميرا فوقه */
      for (let q = .3; q < .95; q += .16) { const hh = height(look.x + (want.x - look.x) * q, look.z + (want.z - look.z) * q) + .7, ly = look.y + (want.y - look.y) * q; if (ly < hh) want.y += (hh - ly) / q; }
    }
  }
  const k = R.snap || (tv && tv.fix) ? 1 : 1 - Math.exp(-dt * (mode === 'title' ? .6 : R.t < R.moveUntil ? 4.6 : 1.9)); { const f0 = (tv && tv.cut) || R.snap; if (mode !== 'title') R.tv.lens(dt, f0); if (f0) { R.camLook.copy(look); R.camPos.copy(want); R.fp = null; } R.snap = 0; }
  /* الكاميرا مربوطة بالسيارة وهي تمشي، عشان ما تتأخر عنها */
  { const fi = mode === 'race' ? (R.t < R.moveUntil && R.moving >= 0 ? R.moving : S.focus) : S.win >= 0 && R.cars[S.win] && !R.cars[S.win].fin ? S.win : -1, p = fi >= 0 && carPos(fi); if (p && R.fpI === fi && R.fp && !(tv && tv.fix)) { tmpV.subVectors(p, R.fp); if (tmpV.length() < 12) { tmpV.multiplyScalar(.93); R.camPos.add(tmpV); R.camLook.add(tmpV); } } R.fpI = fi; R.fp = p ? (R.fp || new THREE.Vector3()).copy(p) : null; }
  { const f9 = R.camPos.distanceTo(want); if (mode === 'race' && f9 > 70) R.camPos.lerp(want, 1 - 45 / f9); }
  R.camPos.lerp(want, k); R.camLook.lerp(look, tv && tv.fix ? 1 : 1 - Math.exp(-dt * (R.t < R.moveUntil ? 6 : 2.8)));
  { const g8 = height(R.camPos.x, R.camPos.z) + 1.3; if (R.camPos.y < g8) R.camPos.y = g8; }
  R.camera.position.copy(R.camPos); R.camera.lookAt(R.camLook);
  if (mode !== 'title') { const w = R.host.clientWidth, h = R.host.clientHeight; if (R.tv.photo()) { if (w > 860 && w / h > 1) R.camera.setViewOffset(w, h, w * .08, h * .03, w, h); else R.camera.clearViewOffset(); } else if (sideView(w, h)) R.camera.setViewOffset(w, h, w * .22, 0, w, h); else if (mode === 'race') R.camera.setViewOffset(w, h, w > 860 ? w * .08 : 0, h * (w > 860 ? .1 : .07), w, h); else if (R.camera.view && R.camera.view.enabled) R.camera.clearViewOffset(); }
}
/* ========== المعرض (اختيار السيارة) ========== */
function garageFrame(dt) {
  const S = R.state, g = S.garage, key = g.model + '|' + g.paint;
  if (R.gkey !== key) {
    R.gkey = key; R.turn.clear();
    const car = makeCar(g.model, g.paint); car.traverse(o => { if (o.isMesh) o.castShadow = true; }); R.turn.add(car); R.gcar = car; R.flash = 1;
  }
  R.turn.rotation.y += dt * .35;
  R.labels.innerHTML = ''; if (R.camera.fov !== 48) { R.camera.fov = 48; R.camera.updateProjectionMatrix(); }
  const a = .62 + Math.sin(R.t * .2) * .06; const w = R.host.clientWidth, h = R.host.clientHeight, D = w / h < .8 ? 14.5 : 9.4; R.camera.position.set(Math.cos(a) * D, D * .245, Math.sin(a) * D); R.camera.lookAt(0, .9, 0); if (sideView(w, h)) R.camera.setViewOffset(w, h, w * .22, 0, w, h); else if (w > 860) R.camera.setViewOffset(w, h, w * .2, h * .04, w, h); else R.camera.setViewOffset(w, h, 0, h * .2, w, h);
  R.gfire.flames.forEach((f, k) => { f.scale.set(1 + Math.sin(R.t * 9 + k * 2) * .15, 1 + Math.sin(R.t * 13 + k) * .22, 1); }); R.gfire.light.intensity = 30 + Math.sin(R.t * 17) * 4 + Math.sin(R.t * 7.3) * 3;
  { /* بالمعرض: الكفرات الأمامية ملفوفة شوي */ const g9 = R.gcar && R.gcar.userData.body.userData.gw; if (g9) g9.forEach(w => { if (w.front) w.st.rotation.y = .32; }); }
  R.renderer.toneMappingExposure = 1.0;
  R.renderer.render(R.gscene, R.camera);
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
  if (s.mode === 'garage') { R.cars.forEach(c => c.lab.style.display = 'none'); return; }
  if (prev && prev.mode === 'garage') R.env = '';
  if (s.mode !== 'title') R.camera.clearViewOffset();
  if (prev && prev.mode === 'garage') R.cars.forEach(c => { if (c.tr) c.tr.forEach(t => t.reset()); });
  if (!prev || prev.mode === 'garage') R.snap = 1;
  const hr = s.mode === 'title' || s.mode === 'end' ? 3 : s.hr == null ? 2 : s.hr; setEnv(s.night ? 'night' : s.rain ? 'rain' : 'day' + hr); R.renderer.toneMappingExposure = s.night ? 1.25 : s.rain ? .95 : [.62, .4, .5, .72][hr];
  const sk = s.goal + (s.sur ? 's' : ''); if (R.signGoal !== sk) { if (R.signs) R.scene.remove(R.signs); R.signs = signs(R.scene, s.goal, s.sur); R.signGoal = sk; }
  syncCars();
  /* الوصول: السيارة تمشي آخر الطريق وتدخل من البوابة، وبعدها تطلع بطاقة الفايز */
  if (!prev || prev.mode !== s.mode) {
    if (s.mode === 'end' && prev && prev.mode === 'race' && s.win >= 0 && s.teams[s.win] && s.teams[s.win].frac >= .999 && !R.free) R.tv.startFin(s.win);
    else { R.tv.reset(); if (s.mode === 'end' && prev && prev.mode === 'race') try { sfx('win'); } catch (e) { } if (s.mode !== 'end') R.tv.clear(); }
  }
  R.tv.fresh();
  if (!prev || prev.mode === 'garage') { R.cars.forEach(c => { c.df = c.tf; }); }
}
function unmount() { if (!R) return; if (R.tv.live()) R.tv.endFin(); R.paused = true; }
function thumb(mi, hex, w, h) {
  baseMats();
  { const M0 = MODELS[mi] || MODELS[0]; if (M0.glb && !(GLB[M0.id] && GLB[M0.id].scene)) { loadGLB(M0); return ''; } }
  if (!R || !R.thumbR) {
    const tr = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, alpha: true }); tr.setSize(w || 360, h || 220); tr.outputColorSpace = THREE.SRGBColorSpace; tr.toneMapping = THREE.ACESFilmicToneMapping; tr.toneMappingExposure = 1;
    const sc = new THREE.Scene(); const pm = new THREE.PMREMGenerator(tr); sc.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
    sc.add(new THREE.HemisphereLight(0xffffff, 0x444444, 1.2)); const d = new THREE.DirectionalLight(0xffffff, 2.2); d.position.set(3, 6, 5); sc.add(d);
    const cam = new THREE.PerspectiveCamera(30, (w || 360) / (h || 220), .1, 100); cam.position.set(7.5, 2.6, 8.5); cam.lookAt(0, .9, 0);
    window.__njT = { tr, sc, cam }; if (R) R.thumbR = window.__njT;
  }
  const T = (R && R.thumbR) || window.__njT; T.sc.children.filter(o => o.userData && o.userData.M).forEach(o => T.sc.remove(o));
  const car = makeCar(mi, hex); T.sc.add(car); T.tr.render(T.sc, T.cam); const url = T.tr.domElement.toDataURL('image/png'); T.sc.remove(car); return url;
}
window.addEventListener('pointerdown', () => { try { audioInit(); } catch (e) { } }, { once: false, passive: true });
window.addEventListener('keydown', () => { try { audioInit(); } catch (e) { } }, { passive: true });
window.NJ3D = { _r: () => R, _f: tick, freeCam: fcOn, freeOn: () => !!(R && R.free), sfx, mute: audioMute, muted: audioMuted, mount, setState, unmount, thumb, models: MODELS.length, preload: () => Promise.all(MODELS.filter(m => m.glb).map(loadGLB)) };

/* سباق الهجن (hejin.js و camel.js) يشارك نفس الملف عشان three والصحراء ما يتحمّلون مرتين */
export { signTex, particles, smoothIco, buildGarage, makeCar };
import './hejin.js';
import './luck.js';
