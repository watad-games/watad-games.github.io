/* مطبخ الكشتة ثلاثي الأبعاد: نفود وطعس كبير يستر الجلسات عن الهوا، ولكل أسرة جلستها ونارها وشخصها.
   ينبني مع إنجاد في نفس الملف (src/enjad3d.js) ويشتغل بـ window.KS3D */
import * as THREE from 'three';
import { fbm, hash, sstep, cnv, sandTex, dotTex, nafud, nafudShader, tuft, sideView } from './sand.js';
import { Q, tuner, prep } from './quality.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import * as P from './kitprops.js';
import { makeCar, setCarEnv, dropCar, lod, MODELS, carReady } from './cars.js';
import { makePerson, stepPerson, reach, rest, hold } from './person.js';
import { makePlay } from './kplay.js';
import { sfx, audioInit, audioMute, audioMuted, kashtaFrame } from './audio.js';

const V3 = THREE.Vector3, C3 = THREE.Color, lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const el = (tag, cls, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; };
let R = null;

/* ========== الأرض ========== الطعس الكبير ورا الجلسات: جهة الهوا طويلة، وجهتنا وجه الانهيار */
const zc = x => -30 + Math.sin(x * .031 + .6) * 3 + Math.sin(x * .083) * 1.1, hc = x => 10.5 + Math.sin(x * .023 + 2) * 2.4 + fbm(x * .03 + 5, 2, 2) * 2 - Math.max(0, Math.abs(x) - 95) * .045;
function hgt(x, z) {
  const c = zc(x), H = Math.max(1, hc(x)), d = z - c; let r = d < 0 ? H * Math.pow(sstep(-70, 0, d), 1.15) : H * (1 - clamp(d / (H / .56), 0, 1)); if (d > 0) { const f = H / .56, k = clamp((d - f * .78) / (f * .5), 0, 1); r = Math.max(r, H * .22 * (1 - k) * (1 - k) * .82); }
  const D = Math.hypot(x * .8, z - 4), far = sstep(46, 210, D), ro = fbm(x * .05 + 3, z * .05, 3) * 2.2 - .9, fl = sstep(26, 60, Math.hypot(x * .45, z - 1));
  return r + ro * fl * (d > 0 ? 1 : .6) + far * Math.max(-4, nafud(x + 900, z - 400) * .75 + 4) * (d < 0 ? sstep(-60, -140, d) : 1) + (fbm(x * .35, z * .35, 2) - .4) * .07;
}
function buildGround(scene) {
  const SZ = 1100, SEG = [190, 250, 320][Q.lv], g = new THREE.PlaneGeometry(SZ, SZ, SEG, SEG).rotateX(-Math.PI / 2), p = g.attributes.position, u = g.attributes.uv, w = t => t * (.13 + .87 * t * t);
  for (let i = 0; i < p.count; i++) { const x = w(p.getX(i) / SZ * 2) * SZ / 2, z = w(p.getZ(i) / SZ * 2) * SZ / 2 - 8; p.setXYZ(i, x, hgt(x, z), z); u.setXY(i, x / SZ, z / SZ); } g.computeVertexNormals();
  const n = g.attributes.normal, col = new Float32Array(p.count * 3), a = new C3(0xc48a58), b = new C3(0xdfb27e), c = new C3(0xa66c40), t = new C3(); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); t.copy(a).lerp(b, sstep(-1, 12, y) * .6 + .15).lerp(c, sstep(.97, .86, n.getY(i)) * .3).multiplyScalar(.92 + fbm(x * .06, z * .06, 2) * .16); col.set([t.r, t.g, t.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const st = sandTex(); st.repeat.set(430, 430); const SU = R.SU = { uT: R.uT, uWind: { value: 1 }, uGl: { value: 0 } }, mk = l => { const m = new THREE.MeshLambertMaterial({ vertexColors: true, normalMap: st, normalScale: new THREE.Vector2(.55, .55) }); nafudShader(m, SU, l); return m; }, hi = mk(false), lo = mk(true), o = new THREE.Mesh(g, Q.lv < 1 ? lo : hi); o.receiveShadow = true; o.castShadow = Q.lv > 0; scene.add(o); R.gnd = lv => { o.material = lv < 1 ? lo : hi; o.castShadow = lv > 0; };
  /* غضا ورمث وعشب، بعيد عن مكان النار */
  const inst = (geo, mat, L, cast) => { const m = new THREE.InstancedMesh(geo, mat, L.length), M = new THREE.Matrix4(), q = new THREE.Quaternion(), y = new V3(0, 1, 0), s = new V3(); L.forEach((e, i) => { q.setFromAxisAngle(y, e[3] * 6.28); M.compose(new V3(e[0], hgt(e[0], e[1]) - .04, e[1]), q, s.setScalar(e[2])); m.setMatrixAt(i, M); }); m.castShadow = cast; m.receiveShadow = true; scene.add(m); return m; }, T = [], S = [];
  for (let i = 0; i < 1600 && T.length < 230; i++) { const x = (hash(i, 1) - .5) * 230, z = -34 + hash(i, 2) * 130; if (z > -9 && z < 26 && Math.abs(x) < 62) continue; const d = z - zc(x); if (d > -1 && d < 15) continue; T.push([x, z, .5 + hash(i, 3) * .6, hash(i, 4)]); } for (let i = 0; i < 900 && S.length < 46; i++) { const x = (hash(i, 21) - .5) * 210, z = -30 + hash(i, 22) * 110; if (z > -10 && z < 30 && Math.abs(x) < 66) continue; const d = z - zc(x); if (d > -3 && d < 17) continue; S.push([x, z, .9 + hash(i, 23) * 1.1, hash(i, 24)]); }
  inst(tuft(18, .62, 1), new THREE.MeshLambertMaterial({ color: 0x9c9150 }), T, false);
  const sh = []; for (let k = 0; k < 28; k++) { const L = .7 + hash(k, 31) * .7, c9 = new THREE.CylinderGeometry(.006, .02, L, 4); c9.translate(0, L / 2, 0); c9.rotateZ((hash(k, 32) - .5) * 1.9); c9.rotateY(hash(k, 33) * 6.28); c9.translate((hash(k, 34) - .5) * .3, 0, (hash(k, 35) - .5) * .3); sh.push(c9.toNonIndexed()); for (let j = 0; j < 3; j++) { const q = new THREE.ConeGeometry(.05, .46, 3, 1, true); q.translate(0, L * (.7 + j * .12), 0); q.rotateZ((hash(k, 32) - .5) * 1.9 + (hash(k, j + 36) - .5) * .5); q.rotateY(hash(k, 33) * 6.28); sh.push(q.toNonIndexed()); } } inst(mergeGeometries(sh), new THREE.MeshLambertMaterial({ color: 0x7f8650 }), S, false);
}

/* ========== السما والوقت ========== tod: ٠ العصر، ١ الغروب، ٢ الليل */
const SKY = [[0x4f86c2, 0x9cc3dd, 0xf0d9b0, 0xfff1cf], [0x34508e, 0xc58a8a, 0xffb066, 0xffd796], [0x050918, 0x0f1836, 0x28305a, 0x8fa5d8]];
const SUNL = [[0xffe3b6, 5.2], [0xffbd85, 4.6], [0x86a4f2, 1.5]], HEM = [[0xb9d4f5, 0xc09468, 1.7], [0xb7b4e0, 0x9a7f70, 1.7], [0x5a72c0, 0x323a58, 1.5]], FOGC = [0xe9cfa4, 0xd98d62, 0x141a34], FOGD = [.0024, .0034, .0042], EXPO = [.62, .74, 1.02];
const SUNP = [[26, 304], [8, 292], [38, 38]]; /* ارتفاع واتجاه */
function buildSky(scene) {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: new C3() }, b: { value: new C3() }, c: { value: new C3() }, s: { value: new C3() }, uD: { value: new V3() }, uN: { value: 0 }, uE: { value: 0 }, uT: R.uT }, vertexShader: 'varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}', fragmentShader: `varying vec3 vD;uniform vec3 a,b,c,s,uD;uniform float uN,uE,uT;
float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 d=normalize(vD);float y=max(d.y,0.);float g=max(dot(d,uD),0.);
vec3 k=mix(c,b,smoothstep(0.,.26,y));k=mix(k,a,smoothstep(.16,.72,y));
k+=s*(pow(g,7.)*.34*(1.-uN)+pow(g,60.)*.5*(1.-uN)+pow(g,900.)*6.*(1.-uN));
if(uE>.01){float cl=n2(vec2(d.x*3.+4.,d.y*26.))*.6+n2(vec2(d.x*8.,d.y*60.))*.4;cl=smoothstep(.55,.85,cl)*smoothstep(.02,.10,y)*smoothstep(.42,.16,y);k=mix(k,mix(vec3(1.,.52,.34),vec3(.42,.26,.42),smoothstep(.06,.34,y)),cl*.55*uE);}
if(uN>.01){vec3 q=d*210.;vec3 i=floor(q);float r=h(i);float st=step(.991,r)*smoothstep(.3,.02,length(fract(q)-.5))*(.35+.65*h(i+7.))*(.55+.45*sin(uT*2.+r*900.));float mw=smoothstep(.34,0.,abs(dot(d,normalize(vec3(.5,.45,.62)))))*n2(d.xy*5.+d.z*3.);k+=(vec3(st)*1.3+vec3(.34,.38,.6)*mw*.20)*uN*smoothstep(.0,.16,y);float mo=smoothstep(.99955,.9997,dot(d,uD));k=mix(k,vec3(1.,.97,.88)*1.1,mo*uN);k+=vec3(.5,.6,.9)*pow(g,90.)*.35*uN;}
gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` }), o = new THREE.Mesh(new THREE.SphereGeometry(900, 40, 24), m); o.frustumCulled = false; o.renderOrder = -5; scene.add(o); return m.uniforms;
}
const _a = new C3(), _b = new C3(), mixc = (o, A, t) => { const i = Math.min(1, Math.floor(t)), f = t - i; return o.set(A[i]).lerp(_b.set(A[i + 1]), f); }, mixn = (A, t) => { const i = Math.min(1, Math.floor(t)); return lerp(A[i], A[i + 1], t - i); };
function setTod(t) {
  const S = R.sky; ['a', 'b', 'c', 's'].forEach((k, i) => mixc(S[k].value, SKY.map(r => r[i]), t)); const nt = R.night = sstep(1.15, 1.85, t); S.uN.value = nt; S.uE.value = sstep(.45, .95, t) * sstep(1.7, 1.2, t);
  const e = t < 1.35 ? lerp(SUNP[0][0], -5, sstep(0, 1.35, t)) : SUNP[2][0], az = t < 1.35 ? lerp(SUNP[0][1], SUNP[1][1], t) : SUNP[2][1]; R.sunDir.setFromSphericalCoords(1, (90 - Math.max(e, t < 1.35 ? 6 : e)) * Math.PI / 180, az * Math.PI / 180); S.uD.value.setFromSphericalCoords(1, (90 - e) * Math.PI / 180, az * Math.PI / 180);
  const dip = 1 - .92 * Math.exp(-Math.pow((t - 1.35) / .12, 2)); R.sun.color.copy(mixc(_a, SUNL.map(r => r[0]), t)); R.sun.intensity = mixn(SUNL.map(r => r[1]), t) * dip; R.hem.color.copy(mixc(_a, HEM.map(r => r[0]), t)); R.hem.groundColor.copy(mixc(_a, HEM.map(r => r[1]), t)); R.hem.intensity = mixn(HEM.map(r => r[2]), t);
  R.scene.fog.color.copy(mixc(_a, FOGC, t)); R.scene.fog.density = mixn(FOGD, t); R.renderer.toneMappingExposure = mixn(EXPO, t); R.tod = t;
}

/* ========== الدخان والغبار والشرر ========== */
function puffs(scene, N, add) {
  const g = new THREE.BufferGeometry(), p = new Float32Array(N * 3), a = new Float32Array(N * 2), c = new Float32Array(N * 3); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('sa', new THREE.BufferAttribute(a, 2)); g.setAttribute('col', new THREE.BufferAttribute(c, 3));
  const tx = new THREE.CanvasTexture(cnv(96, 96, q => { if (add) { const r = q.createRadialGradient(48, 48, 0, 48, 48, 46); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.35, 'rgba(255,255,255,.6)'); r.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = r; q.fillRect(0, 0, 96, 96); return; } for (let i = 0; i < 24; i++) { const x = 48 + (hash(i, 81) - .5) * 42, y = 48 + (hash(i, 82) - .5) * 42, r = 11 + hash(i, 83) * 16, k = q.createRadialGradient(x, y, 0, x, y, r); k.addColorStop(0, 'rgba(255,255,255,.17)'); k.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = k; q.fillRect(0, 0, 96, 96); } }));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: { map: { value: tx }, k: { value: 800 } }, vertexShader: 'attribute vec2 sa;attribute vec3 col;varying float va;varying vec3 vc;uniform float k;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vc=col;va=sa.y*smoothstep(.3,1.4,-mv.z);gl_PointSize=min(420.,sa.x*k/-mv.z);gl_Position=projectionMatrix*mv;}', fragmentShader: 'uniform sampler2D map;varying float va;varying vec3 vc;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(vc,t.a*va);\n#include <colorspace_fragment>\n}' });
  const o = new THREE.Points(g, m); o.frustumCulled = false; o.renderOrder = add ? 8 : 7; scene.add(o); const L = Array.from({ length: N }, () => ({ l: 0 })); let i = 0;
  return { m, o, put(x, y, z, vx, vy, vz, s, al, life, gr, col, dr) { const q = L[i = (i + 1) % N]; q.x = x; q.y = y; q.z = z; q.vx = vx; q.vy = vy; q.vz = vz; q.s = s; q.a = al; q.l = q.m = life; q.g = gr; q.c = col; q.d = dr == null ? .6 : dr; },
    step(dt) { for (let j = 0; j < N; j++) { const q = L[j]; if (q.l > 0) { q.l -= dt; const e = Math.exp(-dt * q.d); q.vx *= e; q.vy *= e; q.vz *= e; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; const f = 1 - Math.max(0, q.l) / q.m; a[j * 2] = q.s * (1 + f * q.g); a[j * 2 + 1] = q.a * Math.min(1, f * 7) * (1 - f); c[j * 3] = q.c[0]; c[j * 3 + 1] = q.c[1]; c[j * 3 + 2] = q.c[2]; p[j * 3] = q.x; p[j * 3 + 1] = q.y; p[j * 3 + 2] = q.z; } else a[j * 2 + 1] = 0; } g.attributes.position.needsUpdate = g.attributes.sa.needsUpdate = g.attributes.col.needsUpdate = true; } };
}

/* ========== جلسة الأسرة ========== قدامها +z نحو الكاميرا */
export const RUG = [-.2, -1], FIRE = [.15, 1.25], PIT = [-2.45, 1.7];
let GLG = null, GLT = null; function glowTex() { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, 'rgba(255,140,60,.9)'); g.addColorStop(.35, 'rgba(220,90,30,.38)'); g.addColorStop(1, 'rgba(120,40,10,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
function makeCamp(i, n, col) {
  const o = new THREE.Group(), two = n > 4, gap = two ? 4.9 : 7.9, x = (i - (n - 1) / 2) * gap, z = two ? (i % 2 ? 9 : -2.4) : Math.abs(i - (n - 1) / 2) * 1.1; o.position.set(x, hgt(x, z), z); o.rotation.y = -x * .006; R.scene.add(o);
  const sm = new THREE.Group(); o.add(sm); const c = { i, o, sm, x, z, col, it: {}, gy: (px, pz) => hgt(x + px, z + pz) - o.position.y }, A = (k, m, px, pz, ry, py) => { m.position.set(px, (py || 0) + c.gy(px, pz), pz); m.rotation.y = ry || 0; (/^(jar|naj|mih|tray|jug)$/.test(k) ? sm : o).add(m); m.userData.s = 1; c.it[k] = m; return m; }, B = P.bake;
  A('ruwaq', B(P.ruwaq([[-3, -.6], [-2.5, -2], [-.6, -2.75], [1.4, -2.7], [3, -1.9]], 1.45)), 0, 0);
  const rg = A('rug', P.rug(3.7, 2.3), RUG[0], RUG[1], .02, .018); const cu = new THREE.Group(); [[-1.35, -1.82, 0], [-.5, -1.98, 1], [.4, -1.98, 0], [1.22, -1.86, 1]].forEach(([a, b, k]) => { const q = P.cushion(.78, k); q.position.set(a, .19, b); q.rotation.set(-.22, a * .16, 0); cu.add(q); }); [[-.93, -1.5, 0], [.86, -1.5, 1]].forEach(([a, b, k]) => { const q = P.markaa(k); q.position.set(a, .165, b); q.rotation.y = (a > 0 ? -1 : 1) * .12; cu.add(q); }); A('cush', B(cu), 0, 0);
  const f = A('fire', P.fire(R.uT), ...FIRE); f.userData.logs.visible = true; A('mansab', P.mansab(), ...FIRE); A('pot', P.pot(), ...FIRE, .5, .305); A('skf', P.skewers('raw'), ...FIRE, .4, .33); A('mnd', P.mound(), .72, 1.62, .3);
  A('dal', P.dallah(1.15), -.22, 1.02, 2.6, .03); const tr = new THREE.Group(); { const t = P.dates(); t.position.set(.25, 0, .02); tr.add(t); const d2 = P.dallah(1); d2.position.set(-.12, 0, -.05); d2.rotation.y = 2.2; tr.add(d2); [[.02, .13], [.09, .16], [-.02, .19]].forEach(([a, b]) => { const q = P.finjal(false); q.position.set(a, 0, b); tr.add(q); }); } A('tray', B(tr), .62, -.5, 0, .038);
  for (let k = 0; k < 3; k++) A('wood' + k, B(P.woodpile([4, 8, 12][k])), 1.62, 1.35, .5); A('chest', B(P.chest()), 2.15, -.35, -.5); A('cool', B(P.cooler()), 2.55, .5, -.75); A('jug', P.jug(), 2.95, -.2, 0); A('lamp', B(P.lantern()), -2.15, .1, 0); A('jar', P.jar(), .98, -.36, 0, .036); A('naj', P.najr(), -.72, .72, .4); A('mih', P.mihmas(), -.38, .52, .6);
  A('pit', B(P.pit()), ...PIT); A('sah', B(P.sahan()), -.15, -.72, .4, .038); A('brd', P.bread('done'), .35, -.95, 0, .04); A('skr', B(P.skewers('done')), -.72, -.62, .7, .055); A('tarp', P.tarp(), 2.3, .02, -.6); A('lit', P.litter(), 0, 0); A('bag', P.trashbag(), 2.95, 1.35, 0);
  const car = makeCar([5, 4, 2, 7, 3, 9, 1, 8][i % 8] % MODELS.length, [0xe9e4d8, 0xcfc4ad, 0xf2efe8, 0x8d8a83, 0xe2d6bd, 0xf4f2ec, 0xb7ab93, 0x6e6a63][i % 8]); A('car', car, i % 2 ? .9 : -.9, -4.55, i % 2 ? 3.0 : -.14);
  { const g = c.glow = new THREE.Mesh(GLG || (GLG = new THREE.PlaneGeometry(7, 7).rotateX(-Math.PI / 2)), new THREE.MeshBasicMaterial({ map: GLT || (GLT = glowTex()), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, fog: false })); g.position.set(FIRE[0], c.gy(...FIRE) + .06, FIRE[1]); g.visible = false; g.renderOrder = 2; o.add(g); }
  const p = c.p = makePerson(col); o.add(p); p.position.set(-.95, c.gy(-.95, 1.2), 1.25); p.rotation.y = 1.45; return c;
}
function dropCamp(c) { if (c.lab) c.lab.remove(); c.glow.material.dispose(); R.scene.remove(c.o); dropCar(c.it.car); }

/* ========== المحرك ========== */
function setCamps(n, cols) { const k = n + cols.join(); if (R.ck === k) return; R.ck = k; R.camps.forEach(dropCamp); R.camps = []; for (let i = 0; i < n; i++) R.camps.push(makeCamp(i, n, cols[i])); R.play.fresh(); }
let ENVK = {};
function envAt(t) { const k = t < .5 ? 0 : t < 1.5 ? 1 : 2; if (R.ek === k) return; R.ek = k; if (!ENVK[k]) { const t0 = R.tod, pm = new THREE.PMREMGenerator(R.renderer), es = new THREE.Scene(); setTod(k); R.scene.remove(R.skyO); es.add(R.skyO); ENVK[k] = pm.fromScene(es, 0, 1, 1200).texture; R.scene.add(R.skyO); pm.dispose(); if (t0 != null) setTod(t0); } R.scene.environment = ENVK[k]; R.scene.environmentIntensity = [.5, .55, .4][k]; setCarEnv(ENVK[k], [1, .9, .5][k]); }
function mount(host) {
  if (R) { if (R.host !== host) { host.appendChild(R.renderer.domElement); host.appendChild(R.labels); R.host = host; } if (R.paused) { R.paused = false; R.ek = -1; envAt(R.tod); R.last = performance.now(); } clearTimeout(R.bye); return R; }
  Q.gpu(); const renderer = new THREE.WebGLRenderer({ antialias: Q.lv > 0 || (window.devicePixelRatio || 1) < 1.5, powerPreference: 'high-performance' }); renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; host.appendChild(renderer.domElement); ENVK = {};
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(34, 1, .15, 1500); R = { host, renderer, scene, camera, labels: el('div', 'nj3l', host), uT: { value: 0 }, sunDir: new V3(), camps: [], t: 0, night: 0, tod: null, last: performance.now(), paused: false, state: null };
  scene.fog = new THREE.FogExp2(0xffffff, .003); R.sky = buildSky(scene); R.skyO = scene.children[scene.children.length - 1]; R.sun = new THREE.DirectionalLight(0xffffff, 3); R.sun.castShadow = true; Object.assign(R.sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 140 }); R.sun.shadow.bias = -.0005; R.sun.shadow.normalBias = .025; scene.add(R.sun, R.sun.target); R.hem = new THREE.HemisphereLight(0xffffff, 0x886644, 1); scene.add(R.hem);
  R.fl = [0, 1].map(() => { const l = new THREE.PointLight(0xff8a3c, 0, 15, 1.6); scene.add(l); return l; }); buildGround(scene); R.smoke = puffs(scene, [180, 320, 460][Q.lv]); R.spark = puffs(scene, [90, 160, 240][Q.lv], true); setTod(1); R.ek = -1; envAt(1);
  R.play = makePlay(R, { hgt, setTod, envAt, el, sfx }); R.ro = new ResizeObserver(resize); R.ro.observe(host); resize();
  R.tune = tuner(renderer, R.sun, [1024, 1536, 2048], R.ev = [.25, .08, .03], lv => { R.gnd(lv); R.play.level(lv); }); document.addEventListener('pointerdown', () => { if (R && !R.paused) try { audioInit(); } catch (x) { } });
  prep(R, 'نجهّز العزبة…', 'linear-gradient(#3b2a4a,#c77b4a)'); const me = R, loop = () => { if (R !== me) return; me.raf = requestAnimationFrame(loop); if (me.paused || document.hidden || me.hold) { me.last = performance.now(); return; } const now = performance.now(), dt = Math.min(.1, (now - me.last) / 1000); me.last = now; frame(dt); me.tune(dt); }; loop(); return R;
}
function resize() { if (!R) return; const w = R.host.clientWidth || innerWidth, h = R.host.clientHeight || innerHeight; R.renderer.setSize(w, h, false); R.renderer.domElement.style.width = R.renderer.domElement.style.height = '100%'; R.camera.aspect = w / h; R.camera.updateProjectionMatrix(); const k = h * R.renderer.getPixelRatio() / (2 * Math.tan(R.camera.fov * Math.PI / 360)); R.smoke.m.uniforms.k.value = R.spark.m.uniforms.k.value = k; R.freeT = 0; }
function setState(s) { if (!R) return; const p = R.state; if (s.cols.length) setCamps(s.cols.length, s.cols); R.state = s; if (R.tune && !R.tn) { R.tn = 1; R.tune(0); } R.play.set(s, p); }
function frame(dt) { if (!R.state || !R.camps.length) return; R.t += dt; R.uT.value += dt; R.play.step(dt); try { kashtaFrame(dt, R.play.snd()); } catch (e) { } if (!R.nd) R.renderer.render(R.scene, R.camera); }
function unmount() { if (!R || R.paused) return; R.paused = true; setCarEnv(null); clearTimeout(R.bye); R.bye = setTimeout(destroy, 120000); }
function destroy() { if (!R || !R.paused) return; const r = R; cancelAnimationFrame(r.raf); r.ro.disconnect(); r.camps.forEach(dropCamp); const seen = new Set(); r.scene.traverse(o => { if (o.geometry) seen.add(o.geometry); [].concat(o.material || []).forEach(m => seen.add(m)); }); seen.forEach(o => { try { o.dispose(); } catch (e) { } }); Object.keys(ENVK).forEach(k => ENVK[k].dispose()); ENVK = {}; R = null; r.renderer.dispose(); r.renderer.forceContextLoss(); r.host.innerHTML = ''; }
window.KS3D = { mount, setState, unmount, freeCam: on => R ? R.play.free(on) : false, freeOn: () => !!(R && R.play.isFree()), sfx: n => { try { sfx(n); } catch (e) { } }, mute: audioMute, muted: audioMuted, _r: () => R, _f: frame, _t: { setTod, envAt, THREE, P } };
