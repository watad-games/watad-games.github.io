/* حياة في البر: إبل سايبة ترعى من بعيد، وصقر يحوم، وسراب وقت الظهر. كلها للمنظر بس وما تأثر في اللعب */
import * as THREE from 'three';
import { makeCamel, animRacer } from './camel.js';
import { cnv } from './sand.js';
import { cry, sfx } from './audio.js';
import { makeFauna } from './fauna.js';
const cl = (v, a, b) => Math.min(b, Math.max(a, v));
function wingTex() {
  const t = new THREE.CanvasTexture(cnv(128, 64, (g, w, h) => {
    const k = g.createLinearGradient(0, 0, 0, h); k.addColorStop(0, '#6e4a2c'); k.addColorStop(.45, '#8a633c'); k.addColorStop(.62, '#a27c52'); k.addColorStop(1, '#4a3020'); g.fillStyle = k; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(35,20,10,.35)'; g.lineWidth = 2; for (let x = 4; x < w; x += 9) { g.beginPath(); g.moveTo(x, h * .42); g.lineTo(x + 3, h); g.stroke(); }
  })); t.colorSpace = THREE.SRGBColorSpace; return t;
}
/* الصقر: جسم انسيابي وجناحين كل واحد له مفصلين */
function makeFalcon() {
  const G = new THREE.Group(), m = new THREE.MeshStandardMaterial({ map: wingTex(), roughness: .9, side: THREE.DoubleSide }), d = new THREE.MeshStandardMaterial({ color: 0x7a5534, roughness: .9 }), l = new THREE.MeshStandardMaterial({ color: 0xd9bf98, roughness: .9 });
  const poly = p => { const g = new THREE.BufferGeometry(), v = [], u = [], ix = []; p.forEach(q => { v.push(q[0], 0, q[1]); u.push(Math.abs(q[1]) / .75, cl((q[0] + .28) / .5, 0, 1)); }); for (let i = 1; i < p.length - 1; i++) ix.push(0, i, i + 1); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); g.computeVertexNormals(); return g; };
  const b = new THREE.Mesh(new THREE.SphereGeometry(.1, 12, 8), d); b.scale.set(2.6, .85, .95); G.add(b); const be = new THREE.Mesh(new THREE.SphereGeometry(.09, 12, 8), l); be.scale.set(2.3, .75, .85); be.position.y = -.025; G.add(be);
  const h = new THREE.Mesh(new THREE.SphereGeometry(.068, 12, 8), d); h.position.set(.27, .02, 0); h.scale.set(1.25, .95, .9); G.add(h); const bk = new THREE.Mesh(new THREE.ConeGeometry(.02, .06, 6), new THREE.MeshStandardMaterial({ color: 0x2a2018 })); bk.rotation.z = -Math.PI / 2 - .35; bk.position.set(.365, .008, 0); G.add(bk);
  const tail = new THREE.Mesh(poly([[-.18, -.05], [-.18, .05], [-.52, .13], [-.55, 0], [-.52, -.13]]), m); G.add(tail);
  const W = [1, -1].map(s => { const a = new THREE.Group(); a.position.set(.04, .03, .05 * s); a.add(new THREE.Mesh(poly([[.14, 0], [.2, .3 * s], [-.12, .32 * s], [-.16, 0]]), m)); const c = new THREE.Group(); c.position.set(0, 0, .31 * s); c.add(new THREE.Mesh(poly([[.2, 0], [.1, .32 * s], [-.12, .56 * s], [-.17, .36 * s], [-.12, 0]]), m)); a.add(c); G.add(a); return { a, c, s }; });
  G.traverse(o => { if (o.isMesh) o.castShadow = true; }); G.scale.setScalar(2.1); G.userData.W = W; return G;
}
const MV = 'varying vec2 vu;varying float vd;varying vec3 vw;varying float vg;void main(){vu=uv;vec4 p=modelViewMatrix*vec4(position,1.);vd=-p.z;vec3 wv=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;vg=-wv.y/length(wv);vw=position;gl_Position=projectionMatrix*p;}';
const MF = `uniform float t;uniform float k;uniform vec3 c1;uniform vec3 c2;varying vec2 vu;varying float vd;varying vec3 vw;varying float vg;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
void main(){vec2 q=vu*2.-1.;float e=1.-smoothstep(.45,1.,length(q)+(n(vu*9.+t*.25)-.5)*.5);float w=n(vec2(vw.x*.12+t*.9,vw.z*.55))*.6+n(vec2(vw.x*.3-t*1.3,vw.z*1.3))*.4;
vec3 c=mix(c1,c2,smoothstep(.3,.75,w));c+=vec3(.35)*smoothstep(.8,.95,w);float a=e*(.62+.38*w)*k*smoothstep(30.,70.,vd)*(1.-smoothstep(.05,.12,vg));gl_FragColor=vec4(c,a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;
export function makeLife(R, { height, TP, TT, NS }) {
  const lite = Math.min(screen.width, screen.height) < 600 || (navigator.hardwareConcurrency || 8) < 5, L = { herd: null, f: null, wait: 5, cx: 1e9, mt: 0, ct: 6, ft: 11, sk: '', wt: 0 };
  const fa = L.fa = makeFauna(R, { height, TP, TT, NS, lite });
  /* السراب: مفرش يتبع شكل الأرض، يلمع كأنه موية، ويختفي كل ما قرّبنا */
  const mg = new THREE.PlaneGeometry(90, 34, 48, 18).rotateX(-Math.PI / 2), mm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, k: { value: 0 }, c1: { value: new THREE.Color(0x8fb6d8) }, c2: { value: new THREE.Color(0xe4eef4) } }, vertexShader: MV, fragmentShader: MF, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -8 }), mir = new THREE.Mesh(mg, mm), P0 = mg.attributes.position.array.slice(); mir.frustumCulled = false; mir.visible = false; R.scene.add(mir);
  const near = p => { let b = 1e9, i = 0; for (let k = 0; k <= NS; k += 5) { const d = (TP[k].x - p.x) ** 2 + (TP[k].z - p.z) ** 2; if (d < b) { b = d; i = k; } } return i; };
  const at = (i, a, l) => { i = cl(i, 0, NS); const p = TP[i], t = TT[i]; return [p.x + t.x * a - t.z * l, p.z + t.z * a + t.x * l]; };
  /* كم يغطي الكثيب المكان عن السيارة */
  const hid = (x, z, p) => { const y = height(x, z) + 1.6; let m = -9; for (let q = .1; q < .95; q += .06) m = Math.max(m, height(p.x + (x - p.x) * q, p.z + (z - p.z) * q) - (p.y + 3 + (y - p.y - 3) * q)); return m; };
  function place(p) {
    const i = near(p); let best = null;
    for (const s of [1, -1]) for (const a of [30, 55, 10]) for (const l of [36, 48, 62]) { const [x, z] = at(i, a, l * s), v = hid(x, z, p) * 2 + Math.abs(l - 40) * .02 + (R.drive && R.drive.LN.far(x, z) < 90 ? 4 : 0) + (R.drive ? Math.max(0, 24 - R.drive.road(x, z, 200)[0]) * .4 : 0); if (!best || v < best[0]) best = [v, x, z]; }
    L.hx = best[1]; L.hz = best[2]; const t = TT[i], yaw = Math.atan2(-t.z, t.x) + (Math.random() - .5) * .9;
    if (L.herd) L.herd.forEach((c, k) => { c.x = L.hx + (k ? Math.cos(k * 2.4) * (4 + k * 2.2) : 0); c.z = L.hz + (k ? Math.sin(k * 2.4) * (4 + k * 2.2) : 0); c.yaw = c.ty = yaw + (k % 2 ? .5 : -.2) * k * .4; c.v = 0; c.t = 1 + Math.random() * 4; });
    best = null; const j = i; for (const a of [75, 100, 130]) for (const l of [-45, -20, 18, 42]) { const k = Math.min(NS, j + Math.round(a * .72)), [x, z] = at(k, k === NS ? 20 : 0, l), v = height(x, z) + Math.max(0, hid(x, z, p) + 1.2) * 4 + (Math.abs(height(x + 24, z) - height(x - 24, z)) + Math.abs(height(x, z + 24) - height(x, z - 24)) + Math.abs(height(x + 12, z) + height(x - 12, z) - 2 * height(x, z))) * 2.5; if (!best || v < best[0]) best = [v, x, z]; }
    const q = mg.attributes.position; mir.rotation.y = 0; const an = Math.atan2(best[2] - p.z, best[1] - p.x) + Math.PI / 2, ca = Math.cos(an), sa = Math.sin(an);
    for (let k = 0; k < q.count; k++) { const x = P0[k * 3], z = P0[k * 3 + 2], X = best[1] + x * ca - z * sa, Z = best[2] + x * sa + z * ca; q.setXYZ(k, X, height(X, Z) + .22, Z); } q.needsUpdate = true;
  }
  function build() { L.herd = Array.from({ length: lite ? 3 : 5 }, (_, k) => { const o = makeCamel(k, k === 3 ? .62 : .92 + (k % 3) * .05); R.scene.add(o); return { o, x: 0, z: 0, yaw: 0, ty: 0, v: 0, t: 1, g: 0 }; }); L.f = makeFalcon(); R.scene.add(L.f); L.cx = 1e9; }
  /* وين الصوت من الكاميرا: القوة والجهة والبعد */
  const S3 = new THREE.Vector3(), ear = (p, near, max) => { const c = R.camera, d = S3.copy(p).sub(c.position).length(); S3.normalize(); const e = c.matrixWorld.elements; return [Math.max(0, max * Math.min(1, near / Math.max(near, d)) ), (S3.x * e[0] + S3.y * e[1] + S3.z * e[2]) * .8, cl((d - near) / 90, 0, 1)]; };
  function voices(dt, S) {
    const k = R.tv.T.sh ? R.tv.T.sh.k : ''; if (k !== L.sk) { L.sk = k; if (k === 'herd') L.ct = .5; if (k === 'bird') L.ft = .5; } const q = S.q ? .4 : 1; if (S.mode !== 'race') return;
    L.ct -= dt; if (L.ct < 0 && L.herd.length) { L.ct = (k === 'herd' ? 2.6 : 11) + Math.random() * (k === 'herd' ? 1.6 : 10); const i = Math.floor(Math.random() * L.herd.length), e = ear(L.herd[i].o.position, 15, .8); L.herd[i].w = 0; cry(i === 3 ? 'calf' : 'camel', e[0] * q, e[1], e[2]); }
    if (L.f && L.f.visible) { L.ft -= dt; if (L.ft < 0) { L.ft = (k === 'bird' ? 4 : 15) + Math.random() * (k === 'bird' ? 2 : 12); const e = ear(L.f.position, 12, .3); cry('falcon', e[0] * q, e[1], e[2]); } if (k === 'bird') { const c = R.t % 9; L.wt -= dt; if (c < 2 && L.wt < 0) { L.wt = .483; try { sfx('wing'); } catch (e) { } } } }
  }
  const on = v => { if (L.herd) L.herd.forEach(c => { c.o.visible = v; }); if (L.f) L.f.visible = v; if (!v) { mir.visible = false; fa.hide(); } };
  return {
    L,
    /* نجهّز الدواب كلها وشاشة التحميل ظاهرة، بدل ما تعلّق اللعبة أول ما تطلع */
    warm() { if (!L.herd) { try { build(); } catch (e) { L.herd = []; L.f = null; } L.fw = 0; try { fa.build(); } catch (e) { fa.F.on = 0; console.warn('fauna', e.message); } } },
    step(dt, p) {
      const S = R.state; if (S.mode === 'garage' || !p) return on(false);
      if (!L.herd) { L.wait -= dt; if (L.wait > 0) return; try { build(); } catch (e) { L.herd = []; L.f = null; } L.fw = .8; }
      if (L.fw && (L.fw -= dt) <= 0) { L.fw = 0; try { fa.build(); } catch (e) { fa.F.on = 0; console.warn('fauna', e.message); } }
      on(true); const far = Math.hypot(p.x - L.hx, p.z - L.hz); if (L.cx > 1e8 || far > 130) { place(p); L.cx = 0; }
      R.herd = L.herd; L.herd.forEach((c, k) => { const D = R.drive, w = D && D.road ? D.road(c.x, c.z, 22) : [99]; /* سيارة جاية أو قريبة: يبعد عن دربها ويهرول */ if (w[0] < 6.5) { c.ty = Math.atan2(-(c.z - w[2]), c.x - w[1]); c.fl = 1.4; c.t = 3; } c.fl = Math.max(0, (c.fl || 0) - dt); if (c.fl) c.w = 0; c.t -= dt; if (c.t < 0) { c.t = 4 + Math.random() * 7; c.w = c.w ? 0 : Math.random() < .7 ? .9 : 0; c.ty = c.yaw + (Math.random() - .5) * 1.2; if (Math.hypot(c.x - L.hx, c.z - L.hz) > 14) c.ty = Math.atan2(c.z - L.hz, L.hx - c.x); }
        c.v += ((c.fl ? 3 : c.w || 0) - c.v) * Math.min(1, dt * (c.fl ? 2.6 : 1.4)); if (c.v > .1) c.yaw += Math.atan2(Math.sin(c.ty - c.yaw), Math.cos(c.ty - c.yaw)) * Math.min(1, dt * (c.fl ? 3 : .7)); c.x += Math.cos(c.yaw) * c.v * dt; c.z -= Math.sin(c.yaw) * c.v * dt; /* ولا تتداخل مع سيارة ولا مع بعضها */ if (w[0] < 3) { const e = D.road(c.x, c.z, 0), d = e[0] || .01; if (d < 2.9) { c.x += (c.x - e[1]) / d * (2.9 - d); c.z += (c.z - e[2]) / d * (2.9 - d); } } L.herd.forEach((q, j) => { if (j >= k) return; const dx = c.x - q.x, dz = c.z - q.z, d = Math.hypot(dx, dz) || .01; if (d < 2.7) { const e = (2.7 - d) * Math.min(1, dt * 3) / d; c.x += dx * e; c.z += dz * e; } });
        const o = c.o, a = .8, y1 = height(c.x + Math.cos(c.yaw) * a, c.z - Math.sin(c.yaw) * a), y0 = height(c.x - Math.cos(c.yaw) * a, c.z + Math.sin(c.yaw) * a); o.position.set(c.x, Math.min(y0, y1) + Math.abs(y1 - y0) * .3 - .05, c.z); o.rotation.set(0, c.yaw, Math.atan2(y1 - y0, 2 * a) * .7, 'YZX');
        animRacer(o, dt, c.v, R.t + k * 3); /* ترعى: الرقبة تنزل للأرض وهي واقفة */ c.g += ((c.w || k === 1 ? 0 : 1) - c.g) * Math.min(1, dt * .8); const b = o.userData.bones; b[1].rotation.z -= c.g * .62; b[2].rotation.z -= c.g * .5; b[3].rotation.z += c.g * .35 + (1 - c.g) * .1; if (!c.w) b[2].rotation.z += (1 - c.g) * .2; });
      if (L.f) { const f = L.f, a = R.t * .36, r = 19 + Math.sin(R.t * .11) * 5, cx = p.x + Math.sin(R.t * .05) * 8, cz = p.z + Math.cos(R.t * .05) * 8, x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r; L.y = L.y == null ? p.y + 14 : L.y + (Math.max(p.y + 11, height(x, z) + 8) + Math.sin(R.t * .23) * 2.4 - L.y) * Math.min(1, dt * .5);
        f.position.set(x, L.y, z); f.rotation.set(-.42, -a - Math.PI / 2, .03, 'YXZ'); const cyc = R.t % 9, fl = cyc < 2.2 ? Math.sin(Math.PI * cyc / 2.2) : 0, w = Math.sin(R.t * 13) * fl * .55; f.userData.W.forEach(q => { q.a.rotation.x = -q.s * (.12 + w); q.c.rotation.x = -q.s * (-.05 + w * .8); q.c.rotation.y = q.s * .22; }); f.visible = !S.rain && !S.night; }
      const noon = !S.night && !S.rain && (S.hr === 1 || S.hr === 2) && S.mode === 'race'; mm.uniforms.t.value = R.t; mm.uniforms.k.value += ((noon ? .5 : 0) - mm.uniforms.k.value) * Math.min(1, dt * .6); mir.visible = mm.uniforms.k.value > .02;
      try { fa.step(dt, p, S, L.herd, R.tv.T.sh ? R.tv.T.sh.k : ''); } catch (e) { if (!L.er) { L.er = 1; console.warn('fauna', e.message); } }
      try { voices(dt, S); } catch (e) { }
    }
  };
}
