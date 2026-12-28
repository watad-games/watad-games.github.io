/* مباني المدينة: كل خاماتها في صورة وحدة بطبقات، وكل مدينة تنرسم برسمتين بدل مية.
   نور الفوانيس محسوب مع الخامة نفسها، فما فيه أنوار زيادة تثقّل على الجهاز */
import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { fbm, saduBand, cnv } from '../enjad3d/sand.js';
const V3 = THREE.Vector3, PI = Math.PI, N = 256;
function speckle(g, w, h, n, cols, smin, smax) { for (let i = 0; i < n; i++) { g.fillStyle = cols[i % cols.length]; const s = smin + Math.random() * (smax - smin); g.fillRect(Math.random() * w, Math.random() * h, s, s * (.4 + Math.random())); } }
/* ===== الطبقات ===== الشفافية في السدو والعلم معناها: هنا لون الأسرة */
const DRAW = {
  white: g => { g.fillStyle = '#fff'; g.fillRect(0, 0, N, N); },
  mud: g => {
    g.fillStyle = '#cfa97c'; g.fillRect(0, 0, N, N); const im = g.getImageData(0, 0, N, N), d = im.data;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const n = fbm(x * .05, y * .05, 4) * 46 + (Math.random() - .5) * 18 - 22 + Math.sin(y * .45 + fbm(x * .02, y * .1, 2) * 6) * 3; const i = (y * N + x) * 4; d[i] += n; d[i + 1] += n * .86; d[i + 2] += n * .7; }
    g.putImageData(im, 0, 0); speckle(g, N, N, 900, ['rgba(90,60,30,.35)', 'rgba(240,215,170,.35)', 'rgba(170,130,70,.5)'], 1, 2.5);
    g.strokeStyle = 'rgba(214,180,120,.55)'; g.lineWidth = 1; for (let i = 0; i < 120; i++) { const x = Math.random() * N, y = Math.random() * N, a = Math.random() * PI; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 6, y + Math.sin(a) * 6); g.stroke(); }
  },
  sadu: g => { g.clearRect(0, 0, N, N); g.save(); g.scale(1, 4); g.fillStyle = '#1b1a4b'; g.fillRect(0, 9, N, 3); g.fillRect(0, 52, N, 3); saduBand(g, 0, 14, N, 36); g.restore(); },
  trunk: g => { g.save(); g.scale(4, 1); const w = 64, h = N; g.fillStyle = '#6e5235'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 10) { g.fillStyle = 'rgba(40,28,16,.55)'; g.beginPath(); g.moveTo(0, y); g.lineTo(w / 2, y + 6); g.lineTo(w, y); g.lineTo(w, y + 3); g.lineTo(w / 2, y + 9); g.lineTo(0, y + 3); g.fill(); } speckle(g, w, h, 200, ['rgba(160,120,80,.4)'], 1, 2); g.restore(); },
  leaf: g => { g.clearRect(0, 0, N, N); g.save(); g.scale(4, 1); const w = 64, h = N; g.strokeStyle = '#3d5f22'; g.lineWidth = 3; g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.stroke(); for (let y = 6; y < h; y += 7) { const L = (1 - y / h) * .2 + .8; g.strokeStyle = y % 14 ? '#5b8a2c' : '#4b7826'; g.lineWidth = 3; g.beginPath(); g.moveTo(w / 2, y); g.lineTo(w / 2 - w * .48 * L, y + 14); g.moveTo(w / 2, y); g.lineTo(w / 2 + w * .48 * L, y + 14); g.stroke(); } g.restore(); },
  field: g => { g.save(); g.scale(2, 2); const w = 128, h = 128; g.fillStyle = '#6f4b2d'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 16) { g.fillStyle = '#5b3c22'; g.fillRect(x, 0, 6, h); } speckle(g, w, h, 300, ['rgba(40,25,10,.4)', 'rgba(140,100,60,.4)'], 1, 2); g.restore(); },
  door: g => { g.save(); g.scale(4, 2); const w = 64, h = 128; g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,.25)'; for (let x = 0; x < w; x += 16) g.fillRect(x, 0, 2, h); g.fillStyle = 'rgba(255,240,200,.9)'; for (let y = 16; y < h; y += 24) for (let x = 8; x < w; x += 16) { g.beginPath(); g.arc(x, y, 2.5, 0, 7); g.fill(); } g.strokeStyle = 'rgba(255,240,200,.8)'; g.lineWidth = 2; g.beginPath(); g.moveTo(8, 64); g.lineTo(32, 44); g.lineTo(56, 64); g.lineTo(32, 84); g.closePath(); g.stroke(); g.restore(); },
  wool: g => { g.fillStyle = '#231d1b'; g.fillRect(0, 0, N, N); for (let y = 0; y < N; y += 3) { g.fillStyle = 'rgba(255,240,215,' + Math.random() * .06 + ')'; g.fillRect(0, y, N, 1); } g.fillStyle = '#e9dcc0'; g.fillRect(0, 60, N, 9); g.fillRect(0, 190, N, 9); saduBand(g, 0, 104, N, 50); },
  shm: g => { g.save(); g.scale(4, 4); g.fillStyle = '#f6f2ec'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#c41e2a'; for (let y = 0; y < 64; y += 8) for (let x = 0; x < 64; x += 8) if (((x + y) / 8) % 2 === 0) g.fillRect(x, y, 5, 5); g.restore(); },
  flag: g => { g.clearRect(0, 0, N, N); g.save(); g.scale(1, 2); saduBand(g, 0, 0, N, 24); saduBand(g, 0, 104, N, 24); g.restore(); }
};
const LAY = Object.keys(DRAW), LI = {}; LAY.forEach((k, i) => { LI[k] = i; });
let ARR = null;
function arrTex() {
  if (ARR) return ARR; const d = new Uint8Array(N * N * 4 * LAY.length);
  LAY.forEach((k, L) => { const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d', { willReadFrequently: true }); DRAW[k](g); const s = g.getImageData(0, 0, N, N).data, o = L * N * N * 4; /* الصورة تنقلب عشان فوق يبقى فوق */ for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const a = (y * N + x) * 4, b = o + ((N - 1 - y) * N + x) * 4; d[b] = s[a]; d[b + 1] = s[a + 1]; d[b + 2] = s[a + 2]; d[b + 3] = s[a + 3]; } });
  /* ورق النخل: لون أخضر تحت الشفاف عشان ما تطلع حواف سودا */
  { const o = LI.leaf * N * N * 4; for (let i = 0; i < N * N; i++) if (d[o + i * 4 + 3] < 8) { d[o + i * 4] = 82; d[o + i * 4 + 1] = 126; d[o + i * 4 + 2] = 40; } }
  const t = ARR = new THREE.DataArrayTexture(d, N, N, LAY.length); t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
/* ===== وصف الخامة ===== t: الطبقة، c: اللون، k: النوع (١ شباك، ٢ فانوس ونار، ٣ ماء، ٤ ذهب)، thin: قماش أو ورق ينشاف من الجهتين، u: تكرار */
const D = (t, c, o) => Object.assign({ t: LI[t], c: new THREE.Color(c).convertLinearToSRGB(), k: 0, u: 1 }, o);
let MAT = null;
export function mats() {
  if (MAT) return MAT; const W = 'white';
  return MAT = {
    mud: D('mud', 0xffffff), plaster: D('mud', 0xf3e2c4), mudDark: D('mud', 0xb59372), wood: D(W, 0x6a4527), woodL: D(W, 0x9a6b3e), dark: D(W, 0x1d140e), win: D(W, 0x24170e, { k: 1 }), glow: D(W, 0x3a2a14, { k: 2 }),
    trunk: D('trunk', 0xffffff), leaf: D('leaf', 0xd8f0b0, { thin: 1 }), leafD: D(W, 0x4f7a2a), dates: D(W, 0xc8701e), water: D(W, 0x2a8296, { k: 3 }), stone: D(W, 0x9d8f7c), field: D('field', 0xffffff), crop: D(W, 0x4f7f2c), crop2: D(W, 0x76983a),
    hair: D('wool', 0xffffff, { u: 2 }), white: D(W, 0xf3efe7), shm: D('shm', 0xffffff), agal: D(W, 0x151515), rope: D(W, 0x3b2a1a), gold: D(W, 0xd8a83a, { k: 4 }), sack1: D(W, 0xd9822b), sack2: D(W, 0xb8322a), sack3: D(W, 0xe2c23d), sack4: D(W, 0x7a4d2a), green: D(W, 0x3c8a3e),
    foam: D(W, 0xd9f0f2), hair2: D('wool', 0xffffff, { thin: 1 }), rock: D(W, 0x8e7356), grass: D(W, 0x7c9a3c)
  };
}
const TM = {};
export function teamMat(kind, hex) {
  const key = kind + hex; if (TM[key]) return TM[key];
  return TM[key] = kind === 'sadu' ? D('sadu', hex, { thin: 1 }) : kind === 'door' ? D('door', new THREE.Color(hex).lerp(new THREE.Color(0x3a2414), .25)) : kind === 'flag' ? D('flag', hex, { thin: 1 }) : D('white', hex, { thin: 1 });
}
/* ===== تجميع الأشكال ===== */
const prim = geo => {
  const u = geo.userData; if (u.pr) return u.pr; let g = geo; if (!g.attributes.normal) g.computeVertexNormals();
  if (!g.index) { g = g.clone(); for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k); g = mergeVertices(g, 1e-4); }
  return u.pr = { p: g.attributes.position.array, n: g.attributes.normal.array, u: g.attributes.uv ? g.attributes.uv.array : null, i: g.index.array, c: g.attributes.position.count, box: geo.type === 'BoxGeometry' };
};
class Buf {
  constructor() { this.nv = 0; this.ni = 0; this.cap(1024, 2048); }
  cap(v, i) { const mk = (T, n, o) => { const a = new T(n); if (o) a.set(o); return a; }; if (v) { this.cv = v; this.p = mk(Float32Array, v * 3, this.p); this.n = mk(Int8Array, v * 4, this.n); this.u = mk(Float32Array, v * 2, this.u); this.c = mk(Uint8Array, v * 4, this.c); this.x = mk(Uint8Array, v * 4, this.x); } if (i) { this.ci = i; this.i = mk(Uint32Array, i, this.i); } }
  need(v, i) { if (this.nv + v > this.cv) this.cap(Math.max(this.nv + v, this.cv * 2)); if (this.ni + i > this.ci) this.cap(0, Math.max(this.ni + i, this.ci * 2)); }
  geo() {
    const g = new THREE.BufferGeometry(), v = this.nv, A = (k, a, s, nm) => g.setAttribute(k, new THREE.BufferAttribute(a.slice(0, v * s), s, nm)); A('position', this.p, 3); A('normal', this.n, 4, true); A('uv', this.u, 2); A('aC', this.c, 4, true); A('aX', this.x, 4, true);
    g.setIndex(new THREE.BufferAttribute(v > 65535 ? this.i.slice(0, this.ni) : Uint16Array.from(this.i.subarray(0, this.ni)), 1)); return g;
  }
}
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _n = new THREE.Matrix3(), _s = new V3(), _p = new V3();
export class Bld {
  constructor() { this.s = null; this.t = null; }
  /* sw: يتمايل مع الهوا (٠ إلى ١)، دالة من بعد النقطة عن أصل القطعة */
  add(geo, mat, x = 0, y = 0, z = 0, ry = 0, s = 1, rx = 0, rz = 0, sw = null) {
    const P = prim(geo), B = mat.thin ? (this.t || (this.t = new Buf())) : (this.s || (this.s = new Buf())); _e.set(rx, ry, rz); _q.setFromEuler(_e); if (typeof s === 'number') _s.set(s, s, s); else _s.copy(s); _m.compose(_p.set(x, y, z), _q, _s); _n.getNormalMatrix(_m);
    const noB = P.box && y < .02 && !rx && !rz, ni = P.i.length - (noB ? 6 : 0); B.need(P.c, ni); const e = _m.elements, f = _n.elements, o = B.nv, r = Math.round(mat.c.r * 255), g = Math.round(mat.c.g * 255), b = Math.round(mat.c.b * 255), U = mat.u;
    for (let i = 0; i < P.c; i++) {
      const a = P.p[i * 3], c = P.p[i * 3 + 1], d = P.p[i * 3 + 2], j = o + i, X = e[0] * a + e[4] * c + e[8] * d + e[12], Y = e[1] * a + e[5] * c + e[9] * d + e[13], Z = e[2] * a + e[6] * c + e[10] * d + e[14]; B.p[j * 3] = X; B.p[j * 3 + 1] = Y; B.p[j * 3 + 2] = Z;
      const n0 = P.n[i * 3], n1 = P.n[i * 3 + 1], n2 = P.n[i * 3 + 2]; let q = f[0] * n0 + f[3] * n1 + f[6] * n2, w = f[1] * n0 + f[4] * n1 + f[7] * n2, t = f[2] * n0 + f[5] * n1 + f[8] * n2; const l = 127 / (Math.hypot(q, w, t) || 1); B.n[j * 4] = q * l; B.n[j * 4 + 1] = w * l; B.n[j * 4 + 2] = t * l;
      if (P.u) { B.u[j * 2] = P.u[i * 2] * U; B.u[j * 2 + 1] = P.u[i * 2 + 1]; } B.c[j * 4] = r; B.c[j * 4 + 1] = g; B.c[j * 4 + 2] = b; B.x[j * 4] = mat.t; B.x[j * 4 + 1] = mat.k; B.x[j * 4 + 2] = sw ? Math.max(0, Math.min(255, 255 * sw(X, Y, Z, i))) : 0; B.x[j * 4 + 3] = sw ? sw.f || 0 : 0;
    }
    let k = B.ni; for (let i = 0; i < P.i.length; i++) { if (noB && i >= 18 && i < 24) continue; B.i[k++] = P.i[i] + o; } B.ni = k; B.nv += P.c; return this;
  }
  /* يلصق بناء جاهز بمكانه في الأرض */
  put(o, x = 0, y = 0, z = 0, ry = 0, sc = 1) {
    const C = Math.cos(ry) * sc, S = Math.sin(ry) * sc, c1 = Math.cos(ry), s1 = Math.sin(ry); for (const k of ['s', 't']) { const A = o[k]; if (!A || !A.nv) continue; const B = this[k] || (this[k] = new Buf()); B.need(A.nv, A.ni); const v0 = B.nv;
      for (let i = 0; i < A.nv; i++) { const j = v0 + i, a = A.p[i * 3], d = A.p[i * 3 + 2]; B.p[j * 3] = a * C + d * S + x; B.p[j * 3 + 1] = A.p[i * 3 + 1] * sc + y; B.p[j * 3 + 2] = -a * S + d * C + z; const n0 = A.n[i * 4], n2 = A.n[i * 4 + 2]; B.n[j * 4] = n0 * c1 + n2 * s1; B.n[j * 4 + 1] = A.n[i * 4 + 1]; B.n[j * 4 + 2] = -n0 * s1 + n2 * c1; }
      B.u.set(A.u.subarray(0, A.nv * 2), v0 * 2); B.c.set(A.c.subarray(0, A.nv * 4), v0 * 4); B.x.set(A.x.subarray(0, A.nv * 4), v0 * 4); for (let i = 0; i < A.ni; i++) B.i[B.ni + i] = A.i[i] + v0; B.nv += A.nv; B.ni += A.ni; }
    return this;
  }
  mesh() { return this; }
  trim() { for (const k of ['s', 't']) if (this[k]) { const b = this[k]; b.cv = b.nv; b.ci = b.ni; b.p = b.p.slice(0, b.nv * 3); b.n = b.n.slice(0, b.nv * 4); b.u = b.u.slice(0, b.nv * 2); b.c = b.c.slice(0, b.nv * 4); b.x = b.x.slice(0, b.nv * 4); b.i = b.i.slice(0, b.ni); } return this; }
  /* المجسم النهائي بخامتين: ثابت، وقماش وورق */
  obj(ms, cast = true) { const G = new THREE.Group(); [['s', ms[0]], ['t', ms[1]]].forEach(([k, m]) => { if (!this[k] || !this[k].nv) return; const o = new THREE.Mesh(this[k].geo(), m); o.castShadow = cast; o.receiveShadow = true; if (k === 't' && m.userData.dep) o.customDepthMaterial = m.userData.dep; G.add(o); }); return G; }
}
export const drop = g => { if (g.parent) g.parent.remove(g); g.traverse(o => { if (o.geometry) o.geometry.dispose(); }); };
/* ===== نور الليل ===== صفين فوانيس على الممشى، ودفا خفيف من البيوت. في إحداثيات الأرض نفسها */
export const LAMP = `uniform float uNt,uLk;
vec3 lampL(vec3 p,vec3 n){float l=0.;if(uLk>0.){vec3 a=vec3(abs(p.x),p.y,p.z),m=vec3(p.x<0.?-n.x:n.x,n.y,n.z);
vec3 d=vec3(1.75,2.5,11.)-a;float r=dot(d,d);l+=max(0.,dot(m,d)*inversesqrt(r)*.75+.25)/(.6+r*.32);
d.z-=5.;r=dot(d,d);l+=max(0.,dot(m,d)*inversesqrt(r)*.75+.25)/(.6+r*.32);d.z-=5.;r=dot(d,d);l+=max(0.,dot(m,d)*inversesqrt(r)*.75+.25)/(.6+r*.32);d.z-=4.5;r=dot(d,d);l+=max(0.,dot(m,d)*inversesqrt(r)*.75+.25)/(.6+r*.32);}
vec3 h=vec3(0.,5.,3.)-p;float q=dot(h,h);l=l*2.6*uLk+max(0.,dot(n,h)*inversesqrt(q)*.7+.3)*(.10+.32*uLk)/(1.+q*.008);return vec3(1.,.58,.24)*l*uNt;}`;
export const lampAt = (x, z, k) => { let l = 0; if (k) for (const zz of [11, 6, 1, -3.5]) { const dx = 1.75 - Math.abs(x), dz = zz - z, r = dx * dx + dz * dz + 1.8; l += .75 / (.6 + r * .32); } return Math.min(1, (l * 2.6 + (k ? .34 : .08)) / 5); };
/* SU: أرقام مشتركة (الوقت والهوا والليل ولون السما) */
export function cityMat(SU, base) {
  const own = { uLk: { value: 0 } }, key = 'city';
  const mk = thin => {
    const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .94, metalness: 0, side: thin ? THREE.DoubleSide : THREE.FrontSide }); m.customProgramCacheKey = () => key + (thin ? 1 : 0);
    const vs = s => s.replace('#include <common>', '#include <common>\nattribute vec4 aC,aX;varying vec4 vC;varying vec3 vX,vLp,vNl;varying vec2 vUu;uniform float uT,uWd;' + SWAY).replace('#include <begin_vertex>', '#include <begin_vertex>\nvC=aC;vX=aX.xyz*255.;vUu=uv;vLp=position;vNl=normal;' + (thin ? 'transformed=swy(transformed,aX,uv);' : ''));
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, own, { uArr: { value: arrTex() }, uT: SU.uT, uWd: SU.uWd, uNt: SU.uNt, uSky: SU.uSky }); s.vertexShader = vs(s.vertexShader);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nprecision highp sampler2DArray;uniform sampler2DArray uArr;uniform vec3 uSky;varying vec4 vC;varying vec3 vX,vLp,vNl;varying vec2 vUu;\n' + LAMP)
        .replace('#include <color_fragment>', `float ly=floor(vX.x+.5),kd=floor(vX.y+.5);vec4 tx=texture(uArr,vec3(vUu,ly));vec3 tn=vC.rgb*vC.rgb*(vC.rgb*.305306+.682171)+vC.rgb*.012523;
${thin ? `if(abs(ly-${LI.leaf}.)<.5&&tx.a<.42)discard;` : ''}
diffuseColor.rgb=(abs(ly-${LI.sadu}.)<.5||abs(ly-${LI.flag}.)<.5)?mix(tn,tx.rgb,tx.a):tx.rgb*tn;`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=roughness;if(kd>2.5)roughnessFactor=kd>3.5?.38:.12;')
        .replace('#include <emissivemap_fragment>', `vec3 nl=normalize(vNl);${thin ? 'if(!gl_FrontFacing)nl=-nl;' : ''}
if(kd>.5&&kd<1.5)totalEmissiveRadiance+=vec3(1.,.38,.05)*2.2*uNt;else if(kd>1.5&&kd<2.5)totalEmissiveRadiance+=vec3(1.,.55,.15)*(.2+3.*uNt);
else{if(kd>2.5){float fr=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),4.);if(kd<3.5)diffuseColor.rgb=mix(diffuseColor.rgb,uSky,.18+.6*fr);else diffuseColor.rgb*=1.25;}
if(uNt>.02)totalEmissiveRadiance+=diffuseColor.rgb*lampL(vLp,nl);}`);
    };
    if (thin) { const d = m.userData.dep = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }); d.customProgramCacheKey = () => 'cityd'; d.onBeforeCompile = s => { s.uniforms.uArr = { value: arrTex() }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aX;varying float vL;varying vec2 vUu;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvL=aX.x*255.;vUu=uv;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nprecision highp sampler2DArray;uniform sampler2DArray uArr;varying float vL;varying vec2 vUu;').replace('#include <map_fragment>', `if(abs(vL-${LI.leaf}.)<.5&&texture(uArr,vec3(vUu,floor(vL+.5))).a<.42)discard;`); }; }
    return m;
  };
  const r = [mk(0), mk(1)]; r.own = own; return r;
}
/* تمايل النخل ورفرفة العلم */
const SWAY = `vec3 swy(vec3 p,vec4 x,vec2 u){if(x.w>.5){float d=u.x*2.4;p.z+=sin(d*2.2-uT*6.*(.6+uWd*.3))*d*.09*(1.+uWd*.4);}else if(x.z>0.){float h=p.x*.7+p.z*.9;p+=vec3(sin(uT*1.3+h),.35*cos(uT*1.7+h*1.3),cos(uT*1.1+h))*x.z*.15*uWd;}return p;}`;
/* أرض الأسرة: تراب ممهّد وممشى أفتح، صورة وحدة لكل المدن */
let PG = null; export function plotTex() {
  if (PG) return PG; const n = 256; PG = new THREE.CanvasTexture(cnv(512, 512, (g, w, h) => {
    const t = document.createElement('canvas'); t.width = t.height = n; const q = t.getContext('2d'), im = q.createImageData(n, n), d = im.data;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const v = (fbm(x * .06, y * .06, 3) - .5) * 34 + (Math.random() - .5) * 14, e = Math.min(x, y, 255 - x, 255 - y), i = (y * n + x) * 4, a = Math.min(1, Math.max(0, (16 - Math.abs(x - 128) - (fbm(x * .1, y * .1, 2) - .5) * 9) / 8)), b = Math.min(1, Math.max(0, (y - 84) / 16)), pw = a * a * (3 - 2 * a) * b * b * (3 - 2 * b); d[i] = 200 + v + pw * 26; d[i + 1] = 146 + v * .85 + pw * 34; d[i + 2] = 98 + v * .7 + pw * 36; d[i + 3] = 255 * Math.min(1, e / 5); }
    q.putImageData(im, 0, 0); g.drawImage(t, 0, 0, w, h); speckle(g, w, h, 900, ['rgba(110,70,40,.35)', 'rgba(240,210,165,.35)'], 1, 2.4);
  })); PG.colorSpace = THREE.SRGBColorSpace; PG.anisotropy = 4; return PG;
}
export function groundMat(SU, own) {
  const m = new THREE.MeshStandardMaterial({ map: plotTex(), roughness: 1, transparent: true, opacity: .97 }); m.customProgramCacheKey = () => 'plot';
  m.onBeforeCompile = s => { Object.assign(s.uniforms, own, { uNt: SU.uNt }); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLp=position;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLp;' + LAMP).replace('#include <emissivemap_fragment>', 'if(uNt>.02)totalEmissiveRadiance+=diffuseColor.rgb*lampL(vLp,vec3(0.,1.,0.));'); };
  return m;
}
