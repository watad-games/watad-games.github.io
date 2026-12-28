/* أهل المدينة وإبلهم: أجسام مجهّزة على ثلاث درجات تفصيل، وحركاتهم محفوظة في صورة أرقام يقراها كرت الشاشة.
   كل الناس في كم رسمة بس، وظلهم مسطّح على الأرض فما يعيد حساب ظل المدينة كلها. الملف يجهّزه mkfolk (محفوظ مع ملاحظات العمل) */
import * as THREE from 'three';
let F = null, LP = null;
export function loadFolk(dir) {
  if (LP) return LP;
  const img = new Promise((ok, no) => { const t = new THREE.TextureLoader().load(dir + 'folk.webp', () => ok(t), undefined, no); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; });
  return LP = Promise.all([fetch(dir + 'folk.bin').then(r => { if (!r.ok && r.status) throw new Error('folk ' + r.status); return r.arrayBuffer(); }), img]).then(([b, map]) => {
    const n0 = new DataView(b).getUint32(0, true), J = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n0))), o0 = 4 + n0, at = (T, a) => new T(b, o0 + a[0], a[1]);
    const G = {}; for (const k in J.meshes) { const m = J.meshes[k], g = new THREE.InstancedBufferGeometry(), A = (n, T, a, s, nm) => g.setAttribute(n, new THREE.BufferAttribute(at(T, a), s, nm)); { const q = at(Uint16Array, m.p), P = new Float32Array(m.n * 3); for (let i = 0; i < m.n; i++) for (let j = 0; j < 3; j++) P[i * 3 + j] = m.lo[j] + q[i * 4 + j] / 65535 * (m.hi[j] - m.lo[j]); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); } A('normal', Int8Array, m.nr, 4, true); A('uv', Int16Array, m.uv, 2, true); A('aSi', Uint8Array, m.si, 4, false); A('aSw', Uint8Array, m.sw, 4, true); A('aC', Uint8Array, m.c, 4, true); g.setIndex(new THREE.BufferAttribute(at(Uint16Array, m.ix), 1)); G[k] = g; }
    /* الدوران والمكان لكل عظمة في كل لقطة: ثلاث نقاط لونية للعظمة */
    const tx = K => { const a = at(Int16Array, K.a), w = K.nb * 3, d = new Float32Array(w * K.rows * 4); for (let i = 0, n = K.nb * K.rows; i < n; i++) { const j = i * 7, x = a[j] / 32767, y = a[j + 1] / 32767, z = a[j + 2] / 32767, q = a[j + 3] / 32767, o = i * 12; d[o] = 1 - 2 * (y * y + z * z); d[o + 1] = 2 * (x * y - z * q); d[o + 2] = 2 * (x * z + y * q); d[o + 3] = a[j + 4] / 8192; d[o + 4] = 2 * (x * y + z * q); d[o + 5] = 1 - 2 * (x * x + z * z); d[o + 6] = 2 * (y * z - x * q); d[o + 7] = a[j + 5] / 8192; d[o + 8] = 2 * (x * z - y * q); d[o + 9] = 2 * (y * z + x * q); d[o + 10] = 1 - 2 * (x * x + y * y); d[o + 11] = a[j + 6] / 8192; } const t = new THREE.DataTexture(d, w, K.rows, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true; return t; };
    return F = { G, men: J.men, cam: J.cam, tm: tx(J.men), tc: tx(J.cam), map };
  }).catch(e => { LP = null; console.warn('folk', e); return null; });
}
export const folkReady = () => !!F;
/* لقطة الحركة: ph من ٠ إلى ١ */
export const frameOf = (K, clip, ph) => { const c = K.clips[clip]; ph -= Math.floor(ph); const f = ph * c[1], a = Math.floor(f) % c[1]; return [c[0] + a, c[0] + (a + 1) % c[1], f - Math.floor(f)]; };
const SKIN = w => `attribute vec4 aSi,aSw,aC,iP,iA,iC;uniform highp sampler2D uAn;
mat4x3 bm(int b,int f){vec4 a=texelFetch(uAn,ivec2(b*3,f),0),c=texelFetch(uAn,ivec2(b*3+1,f),0),d=texelFetch(uAn,ivec2(b*3+2,f),0);return mat4x3(a.x,c.x,d.x,a.y,c.y,d.y,a.z,c.z,d.z,a.w,c.w,d.w);}
mat4x3 sk(int f){return ${w > 2 ? 'bm(int(aSi.x),f)*aSw.x+bm(int(aSi.y),f)*aSw.y+bm(int(aSi.z),f)*aSw.z+bm(int(aSi.w),f)*aSw.w' : '(bm(int(aSi.x),f)*aSw.x+bm(int(aSi.y),f)*aSw.y)*(1./max(.01,aSw.x+aSw.y))'};}
mat4x3 pose(){return sk(int(iA.x))*(1.-iA.z)+sk(int(iA.y))*iA.z;}
vec3 plc(vec3 p){float c=cos(iP.w),s=sin(iP.w);return vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);}`;
/* ثلاث لبسات للشماغ محفوظة مع كل رجال، ونخفي اللي مو لبسته */
const PICK = 'float rc=floor(aC.a*12.75+.5);bool off=rc>6.5&&rc<9.5&&abs(rc-7.-floor(iC.a/64.+.001))>.5;';
/* نقشة الشماغ: قناع يتكرر (١ أبيض، ٠ أحمر)، والحاشية تنحسب من مكان النقطة في القماش */
let SM = null; function shmTex() {
  if (SM) return SM; const N = 128, d = new Uint8Array(N * N * 4); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const a = (x >> 3) & 7, b = (y >> 3) & 7, v = (((a - b + 8) & 3) < 2 ? a < 4 : b < 4) ? 0 : 255, o = (y * N + x) * 4; d[o] = d[o + 1] = d[o + 2] = v; d[o + 3] = 255; }
  SM = new THREE.DataTexture(d, N, N); SM.wrapS = SM.wrapT = THREE.RepeatWrapping; SM.magFilter = THREE.LinearFilter; SM.minFilter = THREE.LinearMipmapLinearFilter; SM.generateMipmaps = true; SM.anisotropy = 4; SM.needsUpdate = true; return SM;
}
const SHM = `vec3 shm(vec2 cu,float wh){float hd=(.76-cu.y-abs(cu.x))*.7071,mk=texture2D(uSm,cu*44.,.7).r;
if(wh>.5)return vec3(.80,.79,.75)*(hd<.05?1.-.10*step(abs(hd-.012),.0022)-.05*step(abs(hd-.020),.0012):1.);
if(hd<.0505){float al=(cu.y-abs(cu.x))*.7071,fw=smoothstep(.0008,.005,fwidth(hd)),ln=step(.0035,abs(hd-.0485))*step(.0025,abs(hd-.0135)),sq=step(abs(fract(al*42.)-.5)+abs((hd-.031)*42.)*.8,.42),e=ln*(1.-sq);e=hd<.011?step(.5,fract(al*90.)):e;mk=mix(e,.60,fw);}
vec3 c=mix(vec3(.64,.03,.06),vec3(.95,.92,.88),mk*sqrt(mk));return c*c*(c*.305306+.682171)+c*.012523;}`;
/* المكان iP: س ص ع والاتجاه. الحركة iA: لقطتين ونسبة المزج والحجم. اللون iC: الثوب، ثم الشماغ (٠ أحمر، ١ أبيض) أو لون البشت */
function mats(an, map, sadu, w, SU) {
  const U = { uAn: { value: an }, uSd: { value: sadu }, uSm: { value: shmTex() } };
  const m = new THREE.MeshLambertMaterial({ map, side: THREE.DoubleSide });
  m.customProgramCacheKey = () => 'folk' + w; m.userData.U = U;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, SU);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + SKIN(w) + 'varying vec4 vC,vI;varying vec3 vWp,vRp;')
      .replace('#include <uv_vertex>', 'vMapUv=uv*4.;')
      .replace('#include <beginnormal_vertex>', 'mat4x3 M=pose();vec3 objectNormal=plc(mat3(M)*normal);vC=aC;vI=iC;')
      .replace('#include <begin_vertex>', 'vec3 transformed=plc(M*vec4(position,1.)*iA.w)+iP.xyz;vWp=transformed;vRp=position;' + PICK + 'if(off)transformed=vec3(0.,-90.,0.);')
      /* الشماغ فوق البشت والثوب دايم: نقرّبه للعين ثلاث سم في العمق بس */
      .replace('#include <project_vertex>', '#include <project_vertex>\nfloat bz=rc>6.5?.032:abs(rc-3.)<.5&&position.y>1.68?.05:0.;if(bz>0.){vec4 q=projectionMatrix*vec4(mvPosition.xyz*(1.-bz/length(mvPosition.xyz)),1.);gl_Position.z=q.z/q.w*gl_Position.w;}');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vC,vI;varying vec3 vWp,vRp;uniform sampler2D uSd,uSm;' + (SU.glsl || '') + SHM)
      .replace('#include <map_fragment>', `float rg=floor(vC.a*12.75+.5);float bk=.3;vec3 fc=vC.rgb*vC.rgb;
if(rg>6.5||abs(rg-1.)<.5){fc=shm(vMapUv,mod(vI.a,2.));if(rg>6.5)fc*=vC.r*vC.r*1.12;bk=.72;}
else if(rg<2.5){fc=texture2D(map,vMapUv).rgb;if(rg<.5)fc*=vI.rgb;}
else if(rg>5.5)fc=texture2D(uSd,vMapUv).rgb;else if(rg>3.5){float bw=.035+.1*smoothstep(1.42,.2,vRp.y),az=abs(vRp.z);bool zr=(vRp.x>-.02&&az<bw+.03&&vRp.y<1.46)||(vRp.y>1.47&&az<.13);fc=zr?vec3(.58,.36,.09):vI.rgb;if(zr)bk=.75;}
bool bf=!gl_FrontFacing&&dot(normalize(vNormal),normalize(vViewPosition))<-.12;if(bf)fc*=bk; /* باطن القماش معتم، فما تطلع خطوط فاتحة عند الثنيات */
diffuseColor.rgb=fc;`)
      .replace('#include <normal_fragment_begin>', 'float faceDirection=bf?-1.:1.;vec3 normal=normalize(vNormal)*faceDirection;vec3 nonPerturbedNormal=normal;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + (SU.lamp || ''));
  };
  /* الظل: نفس الجسم ممدود على الأرض بعكس الشمس */
  const sh = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, stencilWrite: true, stencilFunc: THREE.NotEqualStencilFunc, stencilRef: 1, stencilZPass: THREE.ReplaceStencilOp, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6, uniforms: Object.assign({ uSun: SU.uSun, uSh: SU.uSh }, U), vertexShader: SKIN(2) + 'uniform vec3 uSun;varying float vD;void main(){vec3 p=plc(pose()*vec4(position,1.)*iA.w);'+PICK+'if(off)p=vec3(0.,-90.,0.);float h=max(0.,p.y);p.xz-=uSun.xz/uSun.y*h;p.y=.035;vec4 q=viewMatrix*vec4(p+iP.xyz,1.);vD=-q.z;gl_Position=projectionMatrix*q;}', fragmentShader: 'uniform float uSh;varying float vD;void main(){gl_FragColor=vec4(.13,.07,.03,uSh*smoothstep(260.,90.,vD));}' });
  return { m, sh, U };
}
/* طبقة: مجسم واحد يتكرر لعدد من الناس */
function layer(scene, geo, MT, max, shadow) {
  const g = new THREE.InstancedBufferGeometry(); for (const k of ['position', 'normal', 'uv', 'aSi', 'aSw', 'aC']) g.setAttribute(k, geo.attributes[k]); g.setIndex(geo.index); g.instanceCount = 0;
  const A = {}; for (const k of ['iP', 'iA', 'iC']) { const a = A[k] = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); }
  const bind = (mt, sh) => { const m = sh ? mt.sh : mt.m, o = new THREE.Mesh(g, m); o.frustumCulled = false; o.receiveShadow = !sh; o.castShadow = false; o.visible = false; if (sh) o.renderOrder = 2; scene.add(o); return o; };
  const L = { g, A, max, n: 0, o: bind(MT), s: shadow ? bind(MT, 1) : null };
  L.begin = () => { L.n = 0; }; L.add = (p, a, c) => { if (L.n >= max) return; const i = L.n++ * 4; A.iP.array.set(p, i); A.iA.array.set(a, i); A.iC.array.set(c, i); };
  L.end = () => { g.instanceCount = L.n; const v = L.n > 0; L.o.visible = v; if (L.s) L.s.visible = v && L.sh !== false; if (v) for (const k in A) { const a = A[k]; a.clearUpdateRanges(); a.addUpdateRange(0, L.n * 4); a.needsUpdate = true; } };
  return L;
}
const rgb = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
/* ألوان الثياب: أغلبها أبيض، ومعها ألوان الصوف والقطن. والبشت أسود أو بني أو بيج */
export const THOBE = [0xf5f2ea, 0xf5f2ea, 0xefe9da, 0xe6dcc4, 0xd8c8a6, 0xb9a88a, 0x9c8a70, 0x7d8590, 0xf5f2ea, 0xe9e2d0].map(rgb), BISHT = [0x2b2521, 0x4a2f1d, 0x6b4a2c, 0xb59a6d, 0x2f2a28, 0x5a3a22].map(rgb), COAT = [0xffffff, 0xf0dcb8, 0xd9a27c, 0xb39a86, 0xfff4dd];
export function makeFolk(scene, SU, sadu) {
  const G = F.G, hi = mats(F.tm, F.map, sadu, 4, SU), lo = mats(F.tm, F.map, sadu, 2, SU), ch = mats(F.tc, F.map, sadu, 4, SU), clo = mats(F.tc, F.map, sadu, 2, SU);
  const L = { m0: layer(scene, G.m0, hi, 40, 0), m1: layer(scene, G.m1, lo, 160, 1), m2: layer(scene, G.m2, lo, 160, 0), ms: layer(scene, G.m1, lo, 40, 1), b0: layer(scene, G.b0, hi, 40), b1: layer(scene, G.b1, lo, 60), c0: layer(scene, G.c0, ch, 16), c1: layer(scene, G.c1, clo, 16, 1), cs: layer(scene, G.c1, clo, 16, 1), cl: layer(scene, G.cl, clo, 16, 1) };
  ['dig', 'sack', 'pail', 'guard', 'mud', 'sit'].forEach(k => { L['p_' + k] = layer(scene, G['p_' + k], lo, 40, 1); }); L.ms.o.visible = false; L.cs.o.visible = false;
  const all = Object.values(L), cp = new THREE.Vector3();
  return {
    L, F, begin(cam, lv) { this.cp = cp.copy(cam.position); this.lv = lv; const e = cam.matrixWorldInverse.elements; this.v = [e[2], e[6], e[10], e[14]]; all.forEach(l => l.begin()); },
    /* p: س ص ع والاتجاه، fr: اللقطات */
    man(q, p, fr) {
      const v = this.v, z = -(p[0] * v[0] + (p[1] + 1) * v[1] + p[2] * v[2] + v[3]); if (z < -3) return; const d = Math.hypot(p[0] - cp.x, p[1] - cp.y, p[2] - cp.z), a = [fr[0], fr[1], fr[2], q.sz], near = [11, 20, 30][this.lv], mid = [42, 70, 100][this.lv], c = q.c;
      if (d < near) { L.m0.add(p, a, c); L.ms.add(p, a, c); } else if (d < mid) L.m1.add(p, a, c); else L.m2.add(p, a, c);
      if (q.b && d < mid) (d < near ? L.b0 : L.b1).add(p, a, q.b); const pr = L['p_' + q.prop]; if (pr && d < mid * 1.4) pr.add(p, a, c);
    },
    camel(q, p, fr) { const d = Math.hypot(p[0] - cp.x, p[1] - cp.y, p[2] - cp.z), a = [fr[0], fr[1], fr[2], q.sz]; if (d < [24, 45, 70][this.lv]) { L.c0.add(p, a, q.c); L.cs.add(p, a, q.c); } else L.c1.add(p, a, q.c); if (q.load) L.cl.add(p, a, q.c); },
    end() { all.forEach(l => l.end()); L.ms.o.visible = false; L.cs.o.visible = false; }
  };
}
