/* رمل النفود والسدو والواحة: الأساس المشترك بين إنجاد والقافلة ومدينة الأسرة. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

function hash(x, y) { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; }
function vnoise(x, y) { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf); const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
function fbm(x, y, o) { let s = 0, a = .5, f = 1; for (let i = 0; i < o; i++) { s += a * vnoise(x * f, y * f); f *= 2.03; a *= .5; } return s; }
const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function duneH(x, z) {
  /* كثبان حقيقية: جهة الريح ناعمة طويلة، والجهة الثانية حادة (وجه الانهيار) */
  const wx = x * .86 + z * .5, wz = -x * .5 + z * .86;
  const warp = fbm(x * .0042 + 3, z * .0042 - 7, 4) * 3.4;
  const sv = wx * .0046 + warp + Math.sin(wz * .0041) * 1.3, f = sv - Math.floor(sv);
  const pk = .74 + fbm(x * .003, z * .003, 2) * .14, prof = f < pk ? Math.pow(sstep(0, pk, f), 1.25) : 1 - sstep(pk, 1, f);
  const mask = Math.max(0, fbm(x * .0021 + 5, z * .0021 + 1, 4) * 1.9 - .35);
  const big = fbm(x * .0015 - 9, z * .0015 + 4, 5) * 42;
  return big + prof * 24 * mask + fbm(x * .035, z * .035, 2) * .55 - 24;
}

/* النفود: كثبان duneH ومعها عروق رمل أعلى بقمم حادة (إنجاد والقافلة) */
const WIND = [.864, .503];
function nafud(x, z) {
  const a = x * WIND[0] + z * WIND[1], b = -x * WIND[1] + z * WIND[0], sv = a * .0105 + fbm(x * .006 + 11, z * .006 + 2, 3) * 2.6 + Math.sin(b * .011) * .8, f = sv - Math.floor(sv);
  const prof = f < .72 ? Math.pow(f / .72, 1.5) : Math.pow(1 - (f - .72) / .28, 1.15), m = sstep(.42, .7, fbm(x * .0034 + 21, z * .0034 + 9, 3));
  return duneH(x, z) + prof * 17 * m;
}

/* ضجيج ناعم يتكرر كل ٦٤ وحدة، محفوظ كصورة عشان الرمل ما يحسبه لكل نقطة بالشاشة */
let _nz; function noiseTex() {
  if (_nz) return _nz; const N = 256, d = new Uint8Array(N * N * 4), L = 64; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const X = x / 4, Y = y / 4, i = Math.floor(X), j = Math.floor(Y), f = X - i, g = Y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), h = (a, b) => hash(a % L + 7, b % L + 3), a = h(i, j), b = h(i + 1, j), c = h(i, j + 1), e = h(i + 1, j + 1), k = (y * N + x) * 4; d[k] = d[k + 1] = d[k + 2] = 255 * (a + (b - a) * u + (c - a) * v + (a - b - c + e) * u * v); d[k + 3] = 255; }
  _nz = new THREE.DataTexture(d, N, N); _nz.wrapS = _nz.wrapT = THREE.RepeatWrapping; _nz.magFilter = THREE.LinearFilter; _nz.minFilter = THREE.LinearMipmapLinearFilter; _nz.generateMipmaps = true; _nz.needsUpdate = true; return _nz;
}
/* رمل النفود: وجه الانهيار أنعم وأغمق، حبيبات تلمع قريب من الكاميرا، وخيوط رمل تزحف مع الريح */
function nafudShader(mat, SU, lite) {
  mat.customProgramCacheKey = () => 'nafud' + (lite ? 1 : 0);
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, SU, { uNz: { value: noiseTex() } });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;varying vec3 vWN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP=position;vWN=normal;');
    /* الخفيف للأجهزة الضعيفة: بدون الخيوط الزاحفة واللمعة */
    if (lite) { sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;varying vec3 vWN;').replace('#include <color_fragment>', '#include <color_fragment>\nfloat sDist=length(vWP-cameraPosition);diffuseColor.rgb*=mix(vec3(1.),vec3(.96,.88,.8),smoothstep(.93,.85,normalize(vWN).y));').replace('#include <normal_fragment_maps>', THREE.ShaderChunk.normal_fragment_maps.replace('vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;', 'vec3 mapN=texture2D(normalMap,vNormalMapUv).xyz*2.-1.;mapN.xy*=mix(.9,.2,smoothstep(14.,120.,sDist));')); return; }
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vWP;varying vec3 vWN;uniform float uT,uWind,uGl;
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
uniform sampler2D uNz;float n21(vec2 p){return texture2D(uNz,p*.015625).r;}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
float sDist=length(vWP-cameraPosition),slip=smoothstep(.93,.85,normalize(vWN).y);
vec2 wq=vec2(dot(vWP.xz,vec2(${WIND[0]},${WIND[1]})),dot(vWP.xz,vec2(${-WIND[1]},${WIND[0]})));
diffuseColor.rgb*=mix(vec3(1.),vec3(.96,.88,.8),slip);
diffuseColor.rgb*=.94+.12*n21(vWP.xz*.8)*smoothstep(160.,20.,sDist)+.05*h21(floor(vWP.xz*28.))*smoothstep(16.,4.,sDist);
if(sDist<110.&&uWind>.01){float snake=smoothstep(.6,.88,n21(vec2(wq.x*.16-uT*1.5,wq.y*1.1+n21(wq*.12+uT*.12)*3.)))*n21(vec2(wq.x*.03-uT*.35,wq.y*.05));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.72,.46),snake*.1*uWind*smoothstep(110.,12.,sDist)*(1.-slip));}`)
      .replace('#include <normal_fragment_maps>', THREE.ShaderChunk.normal_fragment_maps.replace('vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;', `vec3 mapN=texture2D(normalMap,vNormalMapUv).xyz*2.-1.;vec3 mapB=texture2D(normalMap,vNormalMapUv.yx*.137+.31).xyz*2.-1.;
mapN.xy=(mapN.xy*mix(.45,1.15,n21(vWP.xz*.07))+mapB.xy*.8)*(1.-slip*.85)*mix(1.,.3,smoothstep(18.,170.,sDist));`))
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
if(sDist<30.){vec2 gc=floor(vWP.xz*24.);float gh=h21(gc);if(gh>.965){float gp=sin(gh*917.+dot(normalize(cameraPosition-vWP),vec3(h21(gc+7.),h21(gc+13.),h21(gc+19.))-.5)*70.);totalEmissiveRadiance+=vec3(1.,.86,.62)*smoothstep(.93,1.,gp)*.9*uGl*smoothstep(30.,8.,sDist);}}`);
  };
}

/* ========== قوامات مولّدة ========== */
function cnv(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; }
function sandTex() {
  /* تموجات الريح على الرمل كخريطة نتوءات */
  const N = 512, hgt = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = x / N, v = y / N, w = Math.sin((v * 14 + Math.sin(u * 6.283 * 2) * .35 + Math.sin(u * 6.283 * 5 + v * 9) * .08) * 6.283);
    hgt[y * N + x] = Math.pow((w + 1) / 2, 1.6) + (Math.random() - .5) * .18;
  }
  const c = cnv(N, N, (g) => {
    const id = g.createImageData(N, N), d = id.data;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const hx = hgt[y * N + (x + 1) % N] - hgt[y * N + (x + N - 1) % N], hy = hgt[((y + 1) % N) * N + x] - hgt[((y + N - 1) % N) * N + x];
      const nx = -hx * 1.6, ny = -hy * 1.6, nz = 1, l = Math.hypot(nx, ny, nz), o = (y * N + x) * 4;
      d[o] = (nx / l * .5 + .5) * 255; d[o + 1] = (ny / l * .5 + .5) * 255; d[o + 2] = (nz / l * .5 + .5) * 255; d[o + 3] = 255;
    }
    g.putImageData(id, 0, 0);
  });
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(620, 620); t.anisotropy = 8; t.colorSpace = THREE.NoColorSpace; return t;
}
function dotTex() { const c = cnv(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.4, 'rgba(255,255,255,.6)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }); return new THREE.CanvasTexture(c); }
/* شريط سدو: مثلثات متقابلة وخطوط، ولون الأرضية يتغير */
function saduBand(g, x, y, w, h, bg) {
  g.fillStyle = bg || '#f4e6cf'; g.fillRect(x, y, w, h); const n = Math.max(2, Math.round(w / h)), s = w / n;
  for (let i = 0; i < n; i++) { const a = x + i * s; g.fillStyle = '#c8432b'; g.beginPath(); g.moveTo(a, y); g.lineTo(a + s, y); g.lineTo(a + s / 2, y + h * .5); g.fill(); g.fillStyle = '#1b1a4b'; g.beginPath(); g.moveTo(a, y + h); g.lineTo(a + s, y + h); g.lineTo(a + s / 2, y + h * .5); g.fill(); g.fillStyle = '#f2a93b'; g.beginPath(); g.moveTo(a, y + h * .3); g.lineTo(a + s * .18, y + h * .5); g.lineTo(a, y + h * .7); g.lineTo(a - s * .18, y + h * .5); g.fill(); }
}
function bannerTex(txt, bg, w, h, fs) {
  const c = cnv(w, h, (g) => { const b = Math.round(h * .19); g.fillStyle = bg; g.fillRect(0, 0, w, h); saduBand(g, 0, 0, w, b); saduBand(g, 0, h - b, w, b); g.fillStyle = '#f2a93b'; g.fillRect(0, b, w, 4); g.fillRect(0, h - b - 4, w, 4); g.fillStyle = '#fff6e4'; g.font = '400 ' + fs + 'px Lalezar,"Readex Pro",Tahoma,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; g.fillText(txt, w / 2, h / 2 + fs * .06); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function woolTex(rx) { const c = cnv(256, 256, (g, w, h) => { g.fillStyle = '#231d1b'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 3) { g.fillStyle = 'rgba(255,240,215,' + Math.random() * .06 + ')'; g.fillRect(0, y, w, 1); } g.fillStyle = '#e9dcc0'; g.fillRect(0, 60, w, 9); g.fillRect(0, 190, w, 9); saduBand(g, 0, 104, w, 50); }); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, 1); t.anisotropy = 8; return t; }

/* حزمة عشب: شفرات رفيعة مايلة */
function tuft(n, h, sp) { const b = []; for (let k = 0; k < n; k++) { const c = new THREE.ConeGeometry(.04, h * (.8 + hash(k, 1) * .8), 3); c.translate(0, h * .5, 0); c.rotateZ((hash(k, 2) - .5) * 1.4 * sp); c.rotateY(k * 2.4); c.translate((hash(k, 3) - .5) * .4, 0, (hash(k, 4) - .5) * .4); b.push(c); } return mergeGeometries(b); }
function rippleTex() {
  const N = 256, c = cnv(N, N, (g) => {
    const id = g.createImageData(N, N), d = id.data;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const u = x / N * 6.283, v = y / N * 6.283, hx = Math.cos(u * 3 + v) * .5 + Math.cos(u * 5 - v * 2) * .3, hy = Math.cos(v * 4 + u) * .5 + Math.cos(v * 2 - u * 3) * .3;
      const nx = -hx * .35, ny = -hy * .35, l = Math.hypot(nx, ny, 1), o = (y * N + x) * 4; d[o] = (nx / l * .5 + .5) * 255; d[o + 1] = (ny / l * .5 + .5) * 255; d[o + 2] = (1 / l * .5 + .5) * 255; d[o + 3] = 255;
    }
    g.putImageData(id, 0, 0);
  });
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; return t;
}
function pondTex() { const t = new THREE.CanvasTexture(cnv(256, 256, (g) => { const r = g.createRadialGradient(128, 128, 20, 128, 128, 128); r.addColorStop(0, 'rgba(10,66,78,.97)'); r.addColorStop(.5, 'rgba(20,104,110,.94)'); r.addColorStop(.7, 'rgba(64,150,140,.8)'); r.addColorStop(.8, 'rgba(130,180,150,.5)'); r.addColorStop(1, 'rgba(150,180,140,.25)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); })); t.colorSpace = THREE.SRGBColorSpace; return t; }

/* الجوال ممسوك بالعرض: اللوحة على اليمين، فنزيح المشهد لليسار (نفس الشرط في style.css) */
export const sideView = (w, h) => w > h && w >= 540 && h <= 520;
export { noiseTex, hash, vnoise, fbm, sstep, duneH, WIND, nafud, nafudShader, cnv, sandTex, dotTex, saduBand, bannerTex, woolTex, tuft, rippleTex, pondTex };
