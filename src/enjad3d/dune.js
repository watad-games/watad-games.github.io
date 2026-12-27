/* رمل إنجاد وشجيراته: نيم الريح على الرمل، ووجه الانهيار الناعم، والرمث والثمام، والنفود اللي ورا الأفق */
import * as THREE from 'three';
import { hash, fbm, sstep, WIND, nafud, cnv, noiseTex } from './sand.js';

/* نيم الريح: خطوط متقاربة غير منتظمة تلتقي وتتفرع، والوجه اللي مع الريح أطول. مجموع موجات متقاربة فالصورة تتكرر بدون فاصل */
let _rp; export function ripTex() {
  if (_rp) return _rp; const N = 512, H = new Float32Array(N * N), W = 46; let s0 = 7; const rnd = () => { s0 = (s0 * 16807) % 2147483647; return s0 / 2147483647; };
  for (let w = 0; w < W; w++) {
    const kx = Math.round((rnd() + rnd() + rnd() - 1.5) * 5), ky = Math.round(17 + (rnd() + rnd() + rnd() - 1.5) * 3.4), ph = rnd() * 6.283, cx = new Float32Array(N), sx = new Float32Array(N);
    for (let i = 0; i < N; i++) { const a = kx * i / N * 6.28318 + ph; cx[i] = Math.cos(a); sx[i] = Math.sin(a); }
    for (let j = 0; j < N; j++) { const b = ky * j / N * 6.28318, c = Math.cos(b), s = Math.sin(b); for (let i = 0; i < N; i++) H[j * N + i] += cx[i] * c - sx[i] * s; }
  }
  let m = 0; for (let i = 0; i < N * N; i++) m += H[i] * H[i]; m = 1 / Math.sqrt(m / N / N) * .62;
  for (let i = 0; i < N * N; i++) { const v = Math.max(-1, Math.min(1, H[i] * m)); H[i] = Math.pow((v + 1) / 2, 1.35) * 1.25 + (rnd() - .5) * .16; }
  const d = new Uint8Array(N * N * 4), at = (x, y) => H[((y + N) % N) * N + (x + N) % N];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    /* ميلان بسيط باتجاه الريح عشان يصير فيه وجه طويل ووجه قصير */
    const hx = at(x + 1, y) - at(x - 1, y), hy = at(x, y + 1) - at(x, y - 1), k = hy < 0 ? 1.75 : 1.15, nx = -hx * 1.3, ny = -hy * k, l = Math.hypot(nx, ny, 1), o = (y * N + x) * 4;
    d[o] = (nx / l * .5 + .5) * 255; d[o + 1] = (ny / l * .5 + .5) * 255; d[o + 2] = (1 / l * .5 + .5) * 255; d[o + 3] = Math.max(0, Math.min(255, at(x, y) * 205));
  }
  const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.repeat.set(620, 620); t.needsUpdate = true; return _rp = t;
}
/* إحداثيات الرمل ماشية مع الريح: خطوط النيم عمودية عليها */
export const windUV = (x, z, S) => [(-x * WIND[1] + z * WIND[0]) / S, (x * WIND[0] + z * WIND[1]) / S];

/* site: رمل محفور ومدعوس حول السيارة المغرّزة، النيم ينمسح منه */
export function duneShader(mat, SU, lite, site) {
  mat.customProgramCacheKey = () => 'dune' + (lite ? 1 : 0) + (site ? 's' : '');
  const NM = f => THREE.ShaderChunk.normal_fragment_maps.replace('vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;', f);
  mat.onBeforeCompile = sh => {
    if (!SU.uNt) SU.uNt = { value: new THREE.Vector4(1, 1, 1, 0) }; Object.assign(sh.uniforms, SU, { uNz: { value: noiseTex() } });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;varying vec3 vWN;' + (site ? 'attribute float dg;varying float vDg;' : '')).replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP=(modelMatrix*vec4(position,1.)).xyz;vWN=normal;' + (site ? 'vDg=dg;' : ''));
    const HD = '#include <common>\nvarying vec3 vWP;varying vec3 vWN;uniform sampler2D uNz;uniform vec4 uNt;float n21(vec2 p){return texture2D(uNz,p*.015625).r;}' + (site ? 'varying float vDg;' : '');
    /* وين يبان النيم: على الأرض المكشوفة للريح، ويختفي على وجه الانهيار وببقع ناعمة */
    const BASE = `vec3 wn=normalize(vWN);float sDist=length(vWP-cameraPosition),slip=smoothstep(.925,.86,wn.y),pt=n21(vWP.xz*.09+3.),bare=smoothstep(.30,.62,pt)*(1.-slip);
${site ? 'bare*=1.-vDg;slip*=1.-vDg;diffuseColor.rgb*=1.-vDg*(.05+.13*(n21(vWP.xz*7.)-.3));' : ''}diffuseColor.rgb*=mix(vec3(1.),vec3(1.03,.95,.86),slip);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.4,.45,.15))),uNt.w)*uNt.rgb;`;
    if (lite) { sh.fragmentShader = sh.fragmentShader.replace('#include <common>', HD).replace('#include <color_fragment>', '#include <color_fragment>\n' + BASE).replace('#include <normal_fragment_maps>', NM('vec3 mapN=texture2D(normalMap,vNormalMapUv).xyz*2.-1.;mapN.xy*=(.25+bare)*mix(.95,.12,smoothstep(12.,95.,sDist));')); return; }
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', HD + '\nuniform float uT,uWind,uGl;float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}')
      .replace('#include <color_fragment>', `#include <color_fragment>
${BASE}
vec2 wq=vec2(dot(vWP.xz,vec2(${WIND[0]},${WIND[1]})),dot(vWP.xz,vec2(${-WIND[1]},${WIND[0]})));
vec4 rp=texture2D(normalMap,vNormalMapUv);float nr=smoothstep(46.,6.,sDist);
/* الحبيبات الخشنة الفاتحة على روس النيم والناعم الأحمر بينها، وبقع لون واسعة */
diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.86,.80,.74),vec3(1.09,1.10,1.10),rp.a),nr*bare*.75);
diffuseColor.rgb*=.93+.14*n21(vWP.xz*.31+9.);diffuseColor.rgb*=mix(vec3(1.),vec3(1.07,1.02,.93),smoothstep(.45,.75,n21(vWP.xz*.021)));
diffuseColor.rgb*=1.+(h21(floor(vWP.xz*46.))-.5)*.13*smoothstep(13.,2.5,sDist);
/* ألسنة الرمل المنهال على الوجه الحاد */
if(slip>.01){vec2 dn=normalize(wn.xz+1e-4);float ac=dot(vWP.xz,vec2(-dn.y,dn.x)),tn=n21(vec2(ac*1.15+n21(vWP.xz*.2)*2.,vWP.y*.42));diffuseColor.rgb*=1.+(smoothstep(.35,.7,tn)-.5)*.13*slip*smoothstep(150.,30.,sDist);}
if(sDist<110.&&uWind>.01){float snake=smoothstep(.6,.88,n21(vec2(wq.x*.16-uT*1.5,wq.y*1.1+n21(wq*.12+uT*.12)*3.)))*n21(vec2(wq.x*.03-uT*.35,wq.y*.05));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.72,.46),snake*.1*uWind*smoothstep(110.,12.,sDist)*(1.-slip));}`)
      .replace('#include <normal_fragment_maps>', NM(`vec3 mapN=rp.xyz*2.-1.,mapB=texture2D(normalMap,vNormalMapUv*.29+vec2(.31,.17)).xyz*2.-1.;
mapN.xy=(mapN.xy*(${site ? '.12*(1.-vDg)' : '.12'}+bare)*mix(1.05,.16,smoothstep(8.,60.,sDist))+mapB.xy*.34*smoothstep(.5,.78,n21(vWP.xz*.033+21.))*mix(1.,.35,smoothstep(40.,170.,sDist)))*(1.-slip*.93);${site ? 'if(vDg>.01){float e=.05;vec2 q=vWP.xz*5.;float n0=n21(q)+.5*n21(q*2.7);mapN.xy+=vDg*1.5*vec2(n0-n21(q+vec2(e*5.,0.))-.5*n21((q+vec2(e*5.,0.))*2.7),n0-n21(q+vec2(0.,e*5.))-.5*n21((q+vec2(0.,e*5.))*2.7));}' : ''}`))
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
if(sDist<30.){vec2 gc=floor(vWP.xz*24.);float gh=h21(gc);if(gh>.965){float gp=sin(gh*917.+dot(normalize(cameraPosition-vWP),vec3(h21(gc+7.),h21(gc+13.),h21(gc+19.))-.5)*70.);totalEmissiveRadiance+=vec3(1.,.86,.62)*smoothstep(.93,1.,gp)*.9*uGl*smoothstep(30.,8.,sDist);}}`);
  };
}

/* ===== الشجيرات: مرسومة أغصان رفيعة على ثلاث وجوه متقاطعة، فتبان طبيعية ووزنها خفيف ===== */
export function plantCanvas(kind) {
  const N = 256; return cnv(N, N, g => {
    let s = kind === 'ramth' ? 11 : 29; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; g.lineCap = 'round';
    if (kind === 'ramth') { /* الرمث والأرطى: أغصان خشبية قصيرة تتفرع كثير، وأطرافها خضرا رمادية */
      const ok = (x, y) => { const u = (x - N / 2) / (N * .46), v = (N - y) / (N * .9); return u * u * (1 + v * .15) + v * v * (.86 + .3 * Math.sin(x * .13 + 1) * Math.sin(x * .047)) < 1; };
      const br = (x, y, a, l, w, d) => { const n = 5; let px = x, py = y; for (let i = 0; i < n; i++) { a += (r() - .5) * .36; const qx = px + Math.sin(a) * l / n, qy = py - Math.cos(a) * l / n; if (!ok(qx, qy)) return; const gr = d >= 2 || (d === 1 && i > 2), k = .6 + r() * .62; g.strokeStyle = gr ? `rgb(${126 * k | 0},${121 * k | 0},${70 * k | 0})` : `rgb(${116 * k | 0},${94 * k | 0},${70 * k | 0})`; g.lineWidth = Math.max(1, w * (1 - i / n * .4)); g.beginPath(); g.moveTo(px, py); g.lineTo(qx, qy); g.stroke(); px = qx; py = qy; if (d < 3 && r() < (d ? .95 : .85)) br(px, py, a + (r() < .5 ? -1 : 1) * (.3 + r() * .5), l * (.36 + r() * .22), w * .6, d + 1); } };
      for (let i = 0; i < 17; i++) { const a = (i / 16 - .5) * 2.6; br(N / 2 + a * 9, N - 2, a + (r() - .5) * .22, 150 + r() * 80, 2.4, 0); }
    } else { /* الثمام والسبط: شفرات رفيعة مقوّسة صفرا وخضرا */
      for (let i = 0; i < 120; i++) { const a = (r() + r() - 1) * 1.15, l = 80 + r() * 135 - Math.abs(a) * 45, x = N / 2 + (r() - .5) * 34, k = .7 + r() * .55, q = r() < .5; g.strokeStyle = q ? `rgb(${168 * k | 0},${146 * k | 0},${86 * k | 0})` : `rgb(${142 * k | 0},${128 * k | 0},${66 * k | 0})`; g.lineWidth = 1.2 + r() * 1; g.beginPath(); g.moveTo(x, N - 2); g.quadraticCurveTo(x + Math.sin(a) * l * .45, N - l * .75, x + Math.sin(a) * l, N - Math.cos(a) * l * .86); g.stroke(); }
    }
  });
}
function plantTex(kind) {
  const N = 256, c = plantCanvas(kind), id = c.getContext('2d').getImageData(0, 0, N, N), d = id.data, o = new Uint8Array(N * N * 4), av = kind === 'ramth' ? [118, 104, 62] : [150, 130, 72];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = (y * N + x) * 4, j = ((N - 1 - y) * N + x) * 4, a = d[i + 3] / 255; for (let k = 0; k < 3; k++) o[j + k] = d[i + k] * a + av[k] * (1 - a); o[j + 3] = Math.min(255, d[i + 3] * 1.15); }
  const t = new THREE.DataTexture(o, N, N); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
const PM = {}; export function plantMat(kind) {
  if (PM[kind]) return PM[kind]; const m = PM[kind] = new THREE.MeshLambertMaterial({ map: plantTex(kind), alphaTest: .34, side: THREE.DoubleSide });
  /* النور من فوق على كل الوجوه، والبعيد نكثّفه شوي عشان ما يختفي */
  m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <alphatest_fragment>', 'float mp=max(0.,log2(max(length(dFdx(vMapUv)),length(dFdy(vMapUv)))*256.));diffuseColor.a*=1.+mp*.2;\n#include <alphatest_fragment>').replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nif(!gl_FrontFacing)normal=-normal;'); }; m.customProgramCacheKey = () => 'plant'; return m;
}
/* وجوه متقاطعة، والعمودي مايل لبرا شوي. الناظم أقرب لفوق */
export function plantGeo(w, h, n) {
  const P = [], U = [], V = [], I = []; for (let k = 0; k < n; k++) { const a = k / n * Math.PI + .3, c = Math.cos(a), s = Math.sin(a), ln = .16 * (k % 2 ? 1 : -1), b = P.length / 3; [[-1, 0], [1, 0], [1, 1], [-1, 1]].forEach(([u, v]) => { const o = v * ln * h; P.push(c * u * w / 2 - s * o, v * h, s * u * w / 2 + c * o); U.push((u + 1) / 2, v); V.push(c * u * .45, .9, s * u * .45); }); I.push(b, b + 1, b + 2, b, b + 2, b + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(V, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); return g;
}
/* النفود يمتد لين الأفق: حلقة خفيفة بعد أرض اللعب بدل الجبال */
export function farRing(mat, col) {
  const A = 168, RR = [905, 985, 1070, 1170, 1290, 1440, 1640, 1900, 2300, 2900], P = [], C = [], I = [], t = new THREE.Color();
  RR.forEach((r, j) => { for (let i = 0; i <= A; i++) { const a = i / A * Math.PI * 2, x = Math.cos(a) * r, z = Math.sin(a) * r, k = sstep(940, 1500, r), y = nafud(x, z) * (1 + k * .5) + fbm(x * .004 + 7, z * .004, 3) * 46 * k - (j < 2 ? 9 : 2) - k * 8; P.push(x, y, z); t.copy(col[0]).lerp(col[1], sstep(-2, 24, y) * .8).multiplyScalar(.95 + hash(i, j) * .06); C.push(t.r, t.g, t.b); } });
  for (let j = 0; j < RR.length - 1; j++) for (let i = 0; i < A; i++) { const p = j * (A + 1) + i, q = p + A + 1; I.push(p, p + 1, q, p + 1, q + 1, q); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); if (g.attributes.normal.getY(3) < 0) { const x = g.index.array; for (let i = 0; i < x.length; i += 3) { const s = x[i]; x[i] = x[i + 1]; x[i + 1] = s; } g.computeVertexNormals(); }
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true })); m.matrixAutoUpdate = false; return m;
}
