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
/* كل لبسات الشماغ محفوظة مع كل رجال، ونخفي اللي مو لبسته: مسدول، مرجوع ورا، طرف قدام وطرف ورا، متلطم. والوجه للثلاث الأولى، والعيون للمتلطم */
const PICK = 'float rc=floor(aC.a*15.+.5),ty=mod(floor(iC.a/64.+.001),4.);bool off=rc>10.5?(rc<12.5?ty>2.5:ty<2.5):rc>6.5&&abs(rc-7.-ty)>.5;';
/* نقشة الشماغ السعودي مثل الحقيقي، والقياسات بالمتر على قماش مقاس ٥٨ (١٤٧ سم):
   من الطرف: أبيض سادة، خطوط، شريط متعرج، خطوط، ثم النقشة الأساسية. وتقاطع الخطوط أحمر صافي */
const T = .06, DM = .32;
const wr=(x,m)=>((x%m)+m)%m;
function tileAt(x,y){/* x,y بوحدة خطوة النقشة */
 let f=0;for(let j=-1;j<=1&&!f;j++)for(let i=-1;i<=1;i++){const cx=Math.round(x)+i,cy=Math.round(y)+j;let dx=x-cx,dy=y-cy;if((cx+cy)&1){const t=dx;dx=dy;dy=t;}const a=.17,c=Math.cos(a),s=Math.sin(a),p=dx*c+dy*s,q=-dx*s+dy*c;const rg=1+.05*Math.sin(p*37)+.05*Math.sin(q*51+p*13);if(Math.pow(Math.abs(p)/(.535*rg),2.3)+Math.pow(Math.abs(q)/(.295*rg),2.3)<1){f=1;break;}}
 if(!f){const a=Math.abs(x-Math.round(x)),b=Math.abs(y-Math.round(y));if(a<.035||b<.035)f=.8;}
 const s=4/3,n=Math.floor(x),fx=x-n,m=wr(y+n,s),w=.085+.03*Math.sin(x*19+y*7);let z=1;if(Math.min(m,s-m)<w)z=0;else if(fx<w&&m<1+w)z=0;else if(1-fx<w&&m>s-1-w)z=0;
 const tr=t=>{const k=wr(t,2)/2;return 1-Math.abs(k*2-1);};return [f,z,tr(x-y),tr(x+y)];}
function tile(N=256,S=3){const d=new Uint8Array(N*N*4);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const s=[0,0,0,0];for(let b=0;b<S;b++)for(let a=0;a<S;a++){const v=tileAt((i+(a+.5)/S)/N*4,(j+(b+.5)/S)/N*4);for(let k=0;k<4;k++)s[k]+=v[k];}for(let k=0;k<4;k++)d[(j*N+i)*4+k]=Math.round(s[k]/(S*S)*255);}return d;}
/* مقطع الخطوط من طرف القماش لداخله: أحمر = قوة الخط، أخضر = تدرج بداية النقش ونهايته، أزرق = المتعرج ولا الأساسي */
const LN=[[.0116,.0122,.25],[.0600,.0630,.30],[.0715,.0750,.85],[.0785,.0990,1],[.1025,.1058,.9],[.2270,.2303,.9],[.2338,.2545,1],[.2580,.2613,.85]];
function prof(N=512){const d=new Uint8Array(N*4);for(let i=0;i<N;i++){let r=0;for(let k=0;k<8;k++){const x=(i+(k+.5)/8)/N*DM;for(const l of LN)if(x>=l[0]&&x<l[1])r+=l[2]/8;}const x=(i+.5)/N*DM,up=(a,b)=>Math.max(0,Math.min(1,(x-a)/(b-a)));const g=Math.max(Math.min(up(.110,.122),1-up(.212,.224)),up(.266,.278));d[i*4]=Math.round(r*255);d[i*4+1]=Math.round(g*255);d[i*4+2]=x>.245?255:0;d[i*4+3]=255;}return d;}
const SHM = (L => `vec3 shm(vec2 cu,float wh){vec2 dd=(vec2(${L.toFixed(4)}-cu.y)+vec2(-cu.x,cu.x))*.70711;vec4 a=texture2D(uSl,vec2(dd.x*${(1/DM).toFixed(4)},.5)),b=texture2D(uSl,vec2(dd.y*${(1/DM).toFixed(4)},.5)),m=texture2D(uSm,cu*${(1/T).toFixed(4)});
if(wh>.5)return vec3(.80,.79,.75)*(1.-.045*min(1.5,a.r+b.r));
float mo=smoothstep(-.08,.08,a.g-m.b*.9-.05)*smoothstep(-.08,.08,b.g-m.a*.9-.05),r=max(min(1.,.60*(a.r+b.r)),mo*mix(m.g,m.r,step(.5,min(a.b,b.b))));
vec3 c=mix(vec3(.93,.89,.88),vec3(.70,.028,.055),r);return c*c*(c*.305306+.682171)+c*.012523;}`)(1.0416);
let SM = null; function shmTex() {
  if (SM) return SM; const mk = (d, w, h, wrap) => { const t = new THREE.DataTexture(d, w, h); t.wrapS = t.wrapT = wrap; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t; };
  SM = [mk(tile(256, 2), 256, 256, THREE.RepeatWrapping), mk(prof(), 512, 1, THREE.ClampToEdgeWrapping)]; return SM;
}
/* المكان iP: س ص ع والاتجاه. الحركة iA: لقطتين ونسبة المزج والحجم. اللون iC: الثوب، ثم الشماغ (٠ أحمر، ١ أبيض) أو لون البشت */
function mats(an, map, sadu, w, SU) {
  const U = { uAn: { value: an }, uSd: { value: sadu }, uSm: { value: shmTex()[0] }, uSl: { value: shmTex()[1] } };
  const m = new THREE.MeshLambertMaterial({ map, side: THREE.DoubleSide });
  m.customProgramCacheKey = () => 'folk' + w; m.userData.U = U;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, SU);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + SKIN(w) + 'varying vec4 vC,vI;varying vec3 vWp,vRp;')
      .replace('#include <uv_vertex>', 'vMapUv=uv*4.;')
      .replace('#include <beginnormal_vertex>', 'mat4x3 M=pose();vec3 nm=normal;if(abs(aC.a*15.-12.)<.5&&iC.a>511.5)nm=normalize((position-vec3(.056,1.65,0.))/vec3(.0106,.0137,.0062));vec3 objectNormal=plc(mat3(M)*nm);vC=aC;vI=iC;')
      .replace('#include <begin_vertex>', PICK + 'vec3 ps=position;if(rc>11.5&&rc<12.5&&iC.a>511.5){ps.xz-=normalize(ps.xz-vec2(.056,0.))*uv.x*4.;ps.y+=uv.y*4.;}vec3 transformed=plc(M*vec4(ps,1.)*iA.w)+iP.xyz;vWp=transformed;vRp=position;if(off)transformed=vec3(0.,-90.,0.);')
      /* الشماغ فوق البشت والثوب دايم: نقرّبه للعين ثلاث سم في العمق بس */
      .replace('#include <project_vertex>', '#include <project_vertex>\nfloat bz=rc>6.5&&rc<11.5?mix(.032,.006,smoothstep(1.52,1.62,position.y)):abs(rc-4.)<.5?.012:0.;if(bz>0.){vec4 q=projectionMatrix*vec4(mvPosition.xyz*(1.-bz/length(mvPosition.xyz)),1.);gl_Position.z=q.z/q.w*gl_Position.w;}');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vC,vI;varying vec3 vWp,vRp;uniform sampler2D uSd,uSm,uSl;' + (SU.glsl || '') + SHM)
      .replace('#include <map_fragment>', `float rg=floor(vC.a*15.+.5);float bk=.3;vec3 fc=vC.rgb*vC.rgb;
if(rg>6.5&&rg<11.5){fc=shm(vMapUv,mod(floor(vI.a+.5),2.))*vC.r*vC.r*1.12;bk=.72;}
else if(rg>11.5&&rg<12.5){/* اللحية: شعر خفيف التفاوت، وبعضهم شايب */float hb=smoothstep(.52,.24,vC.r);vec3 h=floor(vRp*vec3(700.,130.,700.));float hn=fract(sin(dot(h,vec3(12.9,78.2,37.7)))*4375.5),fw=smoothstep(.012,.003,length(fwidth(vRp)));fc=vI.a>511.5?vec3(.45,.20,.088):mix(fc,vec3(.42,.41,.39),hb*.8*step(255.5,vI.a))*mix(1.,.55+.9*hn,hb*fw);bk=1.;}
else if(rg<2.5||rg>12.5){fc=texture2D(map,vMapUv).rgb;if(rg<.5)fc*=vI.rgb;}
else if(rg>5.5)fc=texture2D(uSd,vMapUv).rgb;else if(rg>3.5){float bw=.035+.1*smoothstep(1.42,.2,vRp.y),az=abs(vRp.z);bool zr=(vRp.x>-.02&&az<bw+.03&&vRp.y<1.49)||(vRp.y>1.45&&length(vRp.xz-vec2(.025,0.))<.118);fc=zr?vec3(.58,.36,.09):vI.rgb;if(zr)bk=.75;}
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
