/* سباق الهجن (كانت رحلة القافلة): مطايا الأسر تركض بأقصى سرعتها في ميدان الهجن وعليها الراكب الآلي،
   والسيارات تمشي جنبها، والكاميرا تبدّل زواياها مثل النقل المباشر. الأسئلة هي اللي تقدّم المطية.
   ينبني مع إنجاد في نفس الملف (src/enjad3d.js) ويشتغل بـ window.RH3D */
import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { particles, smoothIco, makeCar } from './main.js';
import { fbm, hash, sstep, cnv, sandTex, dotTex, nafud, nafudShader, WIND, saduBand, bannerTex, woolTex, tuft, sideView } from './sand.js';
import { audioInit, hejinFrame, hoof, sfx, cry, audioMute, audioMuted } from './audio.js';
import { makeHud } from './tvhud.js';
import { Q, tuner, prep } from './quality.js';
import { makeRacer, animRacer, reins } from './camel.js';

const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const ESC = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const el = (tag, cls, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; };
const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a, b) => Math.min(b, Math.max(a, x));

/* ========== الميدان ========== حلقة: خطين مستقيمين وقوسين. s المسافة على الحلقة، و d البعد عن نص المضمار (موجب لبرا) */
const HL = 150, RC = 70, LS = HL * 2, LA = Math.PI * RC, LEN = 2 * (LS + LA), HW = 9.2, FIN = 212;
function tr(s, d, o) {
  s = ((s % LEN) + LEN) % LEN; let x, z, tx, tz;
  if (s < LS) { x = HL - s; z = RC; tx = -1; tz = 0; }
  else if (s < LS + LA) { const a = (s - LS) / RC; x = -HL - RC * Math.sin(a); z = RC * Math.cos(a); tx = -Math.cos(a); tz = -Math.sin(a); }
  else if (s < 2 * LS + LA) { x = -HL + s - LS - LA; z = -RC; tx = 1; tz = 0; }
  else { const a = (s - 2 * LS - LA) / RC; x = HL + RC * Math.sin(a); z = -RC * Math.cos(a); tx = Math.cos(a); tz = Math.sin(a); }
  o = o || {}; o.tx = tx; o.tz = tz; o.nx = tz; o.nz = -tx; o.x = x + o.nx * d; o.z = z + o.nz * d; o.yaw = Math.atan2(-tz, tx); return o;
}
const sd = (x, z) => Math.hypot(Math.max(Math.abs(x) - HL, 0), z) - RC;
const OX = 1200, OZ = -700;
function hgt(x, z) { const d = sd(x, z); if (d > 24) { const w = sstep(24, 150, d); return w * Math.max(-1, nafud(x + OX, z + OZ) * .9 + 9) + sstep(24, 40, d) * fbm(x * .05, z * .05, 2) * .8; } if (d < -15) return sstep(-15, -34, d) * (fbm(x * .03 + 4, z * .03, 3) * 3.4 - .6); return 0; }

/* ========== قوامات ========== */
const ctex = (c, rep) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
function trackTex() { return ctex(cnv(512, 1024, (g, w, h) => {
  g.fillStyle = '#c99c66'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { const x = Math.random() * w; g.fillStyle = Math.random() < .5 ? 'rgba(120,78,40,.07)' : 'rgba(255,232,190,.09)'; g.fillRect(x, 0, 1 + Math.random() * 7, h); }
  for (let i = 0; i < 1500; i++) { const x = w * (.06 + Math.random() * .88), y = Math.random() * h, r = 1.8 + Math.random() * 1.6; g.fillStyle = 'rgba(96,60,30,' + (.08 + Math.random() * .16) + ')'; g.beginPath(); g.ellipse(x, y, r, r * 1.35, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,236,200,.16)'; g.beginPath(); g.ellipse(x + 1.5, y - r * 1.4, r * .8, 1.6, 0, 0, 7); g.fill(); }
  const e = g.createLinearGradient(0, 0, w, 0); e.addColorStop(0, 'rgba(255,238,205,.4)'); e.addColorStop(.07, 'rgba(255,238,205,0)'); e.addColorStop(.93, 'rgba(255,238,205,0)'); e.addColorStop(1, 'rgba(255,238,205,.4)'); g.fillStyle = e; g.fillRect(0, 0, w, h);
}), 1); }
function roadTex() { return ctex(cnv(256, 512, (g, w, h) => {
  g.clearRect(0, 0, w, h); const l = g.createLinearGradient(0, 0, w, 0); l.addColorStop(0, 'rgba(150,105,60,0)'); l.addColorStop(.12, 'rgba(158,112,66,.75)'); l.addColorStop(.88, 'rgba(158,112,66,.75)'); l.addColorStop(1, 'rgba(150,105,60,0)'); g.fillStyle = l; g.fillRect(0, 0, w, h);
  [.26, .4, .6, .74].forEach(x => { for (let y = 0; y < h; y += 8) { g.fillStyle = 'rgba(84,54,28,' + (.2 + Math.random() * .16) + ')'; g.fillRect(w * x - 9 + (y / 8 % 2) * 2, y, 18, 5); } });
}), 1); }
function railTex() { return ctex(cnv(2048, 160, (g, w, h) => {
  const seg = [['#8c1f24', 'سباق الهجن'], ['#1b1a4b', 'الميدان'], ['#1f6e55', 'سباق الهجن'], ['#c8432b', 'بالتوفيق']], q = w / 4;
  seg.forEach(([c, t], i) => { g.fillStyle = c; g.fillRect(i * q, 0, q, h); g.fillStyle = '#fff6e4'; g.font = '400 74px Lalezar,"Readex Pro",Tahoma,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; g.fillText(t, i * q + q / 2, h / 2 + 7); [22, q - 92].forEach(x => { g.save(); g.translate(i * q + x, 26); saduBand(g, 0, 0, 70, h - 52); g.restore(); }); });
  g.fillStyle = '#f2a93b'; g.fillRect(0, 0, w, 7); g.fillRect(0, h - 7, w, 7);
}), 1); }
const bark = () => ctex(cnv(64, 128, (g, w, h) => { g.fillStyle = '#7a5a36'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 10) { g.fillStyle = 'rgba(50,32,15,.55)'; g.fillRect(0, y, w, 3); g.fillStyle = 'rgba(160,120,70,.35)'; g.fillRect(0, y + 4, w, 2); } }), 1);
const leafTex = () => ctex(cnv(256, 64, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#4f6b22'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke(); for (let x = 6; x < w - 6; x += 5) { const L = (h / 2 - 2) * Math.sin(Math.PI * Math.min(1, x / w * 1.15)); g.strokeStyle = 'rgb(' + (54 + Math.random() * 34 | 0) + ',' + (92 + Math.random() * 50 | 0) + ',' + (28 + Math.random() * 15 | 0) + ')'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(x, h / 2); g.lineTo(x + 9, h / 2 - L); g.moveTo(x, h / 2); g.lineTo(x + 9, h / 2 + L); g.stroke(); } }));

/* ========== بناء الميدان ========== */
let R = null;
const mesh = (g, m, c) => { const o = new THREE.Mesh(g, m); o.castShadow = c !== false; o.receiveShadow = true; return o; };
/* شريط يمشي مع الحلقة: بين بعدين (على الأرض) أو بين ارتفاعين (واقف) */
function ribbon(d0, d1, y0, y1, vl, s0, s1, n, seg) {
  const v = [], u = [], ix = [], o = {}; n = n || 520; seg = seg || 1; s0 = s0 || 0; s1 = s1 == null ? LEN : s1;
  for (let i = 0; i <= n; i++) { const s = s0 + (s1 - s0) * i / n; for (let k = 0; k <= seg; k++) { const f = k / seg; tr(s, lerp(d0, d1, f), o); v.push(o.x, lerp(y0, y1, f), o.z); u.push(f, s / vl); } if (i < n) for (let k = 0; k < seg; k++) { const a = i * (seg + 1) + k, b = a + seg + 1; if (y0 === y1) ix.push(a, b, a + 1, b, b + 1, a + 1); else ix.push(a, a + 1, b, b, a + 1, b + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
function bar(d, y, w, h) { return mergeGeometries([ribbon(d - w, d + w, y + h, y + h, 4, 0, LEN, 360), ribbon(d + w, d + w, y + h, y - h, 4, 0, LEN, 360), ribbon(d - w, d - w, y - h, y + h, 4, 0, LEN, 360)]); }
function inst(geo, mat, list, cast) { const m = new THREE.InstancedMesh(geo, mat, list.length), M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3(); list.forEach((a, i) => { e.set(a.rx || 0, a.ry || 0, a.rz || 0, 'YXZ'); q.setFromEuler(e); s.setScalar(a.s || 1); if (a.sy) s.y = a.sy; M.compose(p.set(a.x, a.y || 0, a.z), q, s); m.setMatrixAt(i, M); if (a.c) m.setColorAt(i, new THREE.Color(a.c)); }); m.castShadow = cast !== false; m.receiveShadow = true; m.frustumCulled = false; R.scene.add(m); return m; }
function waveMat(o) { const m = new THREE.MeshStandardMaterial(Object.assign({ roughness: .85, side: THREE.DoubleSide }, o)); m.onBeforeCompile = sh => { sh.uniforms.uT = R.uT; sh.vertexShader = 'uniform float uT;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat wk=uv.x;\n#ifdef USE_INSTANCING\nfloat wp=instanceMatrix[3][0]*.7+instanceMatrix[3][2]*.4;\n#else\nfloat wp=0.;\n#endif\ntransformed.z+=sin(uT*6.-wk*7.+wp)*.16*wk;transformed.y-=wk*wk*.08;'); }; return m; }
function buildField(scene) {
  /* الأرض */
  const SZ = 1700, SEG = 300, g = new THREE.PlaneGeometry(SZ, SZ, SEG, SEG); g.rotateX(-Math.PI / 2); const p = g.attributes.position, uv = g.attributes.uv, w = t => t * (.32 + .68 * t * t);
  for (let i = 0; i < p.count; i++) { const x = w(p.getX(i) / SZ * 2) * SZ / 2, z = w(p.getZ(i) / SZ * 2) * SZ / 2; p.setXYZ(i, x, hgt(x, z) - .05, z); uv.setXY(i, x / SZ, z / SZ); } g.computeVertexNormals();
  const nm = g.attributes.normal, col = new Float32Array(p.count * 3), cA = new THREE.Color(0xcb8248), cB = new THREE.Color(0xe6a766), cC = new THREE.Color(0xa25c2f), cT = new THREE.Color(0xcf9d62), tmp = new THREE.Color();
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), d = sd(x, z); tmp.copy(cA).lerp(cB, sstep(-2, 20, y) * .7).lerp(cC, sstep(.985, .9, nm.getY(i)) * .55).lerp(cT, sstep(46, 16, Math.abs(d)) * .8); tmp.multiplyScalar(.93 + fbm(x * .05, z * .05, 2) * .14); col.set([tmp.r, tmp.g, tmp.b], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); const st = sandTex(); st.repeat.set(620, 620);
  const gm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .97, normalMap: st, normalScale: new THREE.Vector2(.5, .5), envMapIntensity: .45 }); R.SU = { uT: R.uT, uWind: { value: 1 }, uGl: { value: .6 } }; nafudShader(gm, R.SU); const gl = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .97, normalMap: st, normalScale: new THREE.Vector2(.5, .5), envMapIntensity: .45 }); nafudShader(gl, R.SU, true); const ground = mesh(g, Q.lv < 1 ? gl : gm, false); scene.add(ground); R.gnd = lv => { ground.material = lv < 1 ? gl : gm; };
  /* المضمار وطريق السيارات */
  const po = k => ({ polygonOffset: true, polygonOffsetFactor: -k, polygonOffsetUnits: -k });
  const tt = trackTex(), tm = new THREE.MeshStandardMaterial(Object.assign({ map: tt, roughness: 1, envMapIntensity: .4 }, po(2))); const tk = mesh(ribbon(-HW, HW, .01, .01, 18.4, 0, LEN, 520, 4), tm, false); scene.add(tk);
  const rd = mesh(ribbon(11, 17.5, .01, .01, 8), new THREE.MeshStandardMaterial(Object.assign({ map: roadTex(), roughness: 1, transparent: true, depthWrite: false, envMapIntensity: .4 }, po(3))), false); scene.add(rd);
  /* السياج الأبيض من الجهتين، ولوحات السدو على السياج الداخلي */
  const wm = new THREE.MeshStandardMaterial({ color: 0xf5f2ea, roughness: .5 }), IN = -HW - .35, OUT = HW + .35;
  const rails = new THREE.MeshStandardMaterial({ color: 0xf5f2ea, roughness: .5, side: THREE.DoubleSide }); [mesh(bar(IN, 1.18, .045, .045), rails), mesh(bar(OUT, 1.12, .045, .045), rails), mesh(bar(OUT, .62, .035, .035), rails)].forEach(m => scene.add(m));
  const posts = []; for (let s = 0; s < LEN; s += 4) [IN, OUT].forEach(d => { const o = tr(s, d); posts.push({ x: o.x, z: o.z, y: .58, ry: o.yaw }); }); inst(new THREE.BoxGeometry(.09, 1.16, .09), wm, posts);
  const rt = railTex(), bn = ribbon(IN + .06, IN + .06, 1.08, .16, 24, 0, LEN, 520), bu = bn.attributes.uv; for (let i = 0; i < bu.count; i++) bu.setXY(i, -bu.getY(i), 1 - bu.getX(i)); scene.add(mesh(bn, new THREE.MeshStandardMaterial({ map: rt, roughness: .8, side: THREE.BackSide })));
  { const b2 = ribbon(IN - .05, IN - .05, 1.08, .16, 24, 0, LEN, 520), u2 = b2.attributes.uv, I2 = b2.index.array; for (let i = 0; i < u2.count; i++) u2.setXY(i, u2.getY(i), 1 - u2.getX(i)); for (let i = 0; i < I2.length; i += 3) { const q = I2[i]; I2[i] = I2[i + 1]; I2[i + 1] = q; } b2.computeVertexNormals(); scene.add(mesh(b2, new THREE.MeshStandardMaterial({ map: rt, roughness: .8, side: THREE.BackSide }))); }
  /* خط النهاية وبوابته */
  const ck = ctex(cnv(64, 512, (g, w, h) => { for (let y = 0; y < 32; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? '#15151c' : '#fdfaf2'; g.fillRect(x * 16, y * 16, 16, 16); } })), F = tr(FIN, 0), line = mesh(new THREE.PlaneGeometry(1.3, HW * 2).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial(Object.assign({ map: ck, roughness: .9 }, po(5))), false); line.position.set(F.x + .65, .02, F.z); scene.add(line);
  const gate = new THREE.Group(); gate.position.set(F.x, 0, F.z); scene.add(gate); const truss = new THREE.MeshStandardMaterial({ color: 0xdcdfe3, metalness: .6, roughness: .4 });
  [-1, 1].forEach(s => { [[-.25, -.25], [.25, -.25], [-.25, .25], [.25, .25]].forEach(([a, b]) => { const c = mesh(new THREE.CylinderGeometry(.045, .045, 7.6, 6), truss); c.position.set(a, 3.8, s * 10.4 + b); gate.add(c); }); for (let k = 0; k < 9; k++) { const c = mesh(new THREE.CylinderGeometry(.025, .025, .98, 5), truss); c.position.set(k % 2 ? .25 : -.25, .5 + k * .82, s * 10.4); c.rotation.x = k % 2 ? .6 : -.6; gate.add(c); } const w9 = mesh(new THREE.BoxGeometry(1.1, .35, 1.1), new THREE.MeshStandardMaterial({ color: 0x1b1a4b, roughness: .8 })); w9.position.set(0, .17, s * 10.4); gate.add(w9); });
  const gb = new THREE.MeshStandardMaterial({ color: 0xcfcfcf, map: bannerTex('خط النهاية', '#b5331d', 2048, 192, 118), roughness: .8 }), bx = mesh(new THREE.BoxGeometry(.3, 1.7, 21.6), [gb, gb, truss, truss, truss, truss]); bx.position.y = 6.7; gate.add(bx); R.gate = gate;
  /* رايات */
  const cols = [0xc8432b, 0x1b1a4b, 0xf2a93b, 0x1f7a6d, 0x7a2a8c, 0xf4e6cf], pl = [], fl = [], add = (s, d, k, h) => { const o = tr(s, d), y = hgt(o.x, o.z); pl.push({ x: o.x, z: o.z, y: y + h / 2, sy: h }); fl.push({ x: o.x, z: o.z, y: y + h - 1.75, ry: -Math.atan2(WIND[1], WIND[0]) + .2, c: cols[k % 6] }); };
  let k = 0; for (let s = 8; s < LEN; s += 13) { add(s, -14.5, k++, 6.2); if (s < LS && Math.abs(s - FIN) > 50 || s > LS + LA && s < LS * 2 + LA) add(s + 6, 22, k + 2, 6.2); }
  const pm = inst(new THREE.CylinderGeometry(.035, .05, 1, 6), wm, pl); const fg = new THREE.PlaneGeometry(1.15, 3.4, 10, 6); fg.translate(.6, 0, 0); const fm = inst(fg, waveMat({}), fl); R.flags = { m: [pm, fm], p: pl.map(o => [o.x, o.z]), k: [pm, fm].map(m => m.instanceMatrix.array.slice()), h: pl.map(() => 0) };
  /* المدرّج: درج أبيض ومظلات سدو، بدون ناس */
  { const G = new THREE.Group(); G.position.set(F.x, 0, RC + 27); scene.add(G); const conc = new THREE.MeshStandardMaterial({ color: 0xe9dfcc, roughness: .9 }), seat = [0xc8432b, 0xf4e6cf, 0x1b1a4b].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: .85 })), W = 78;
    for (let i = 0; i < 7; i++) { const b = mesh(new THREE.BoxGeometry(W, .55 * (i + 1) + .4, 1.5), conc); b.position.set(0, (.55 * (i + 1) + .4) / 2, i * 1.5); G.add(b); for (let j = 0; j < 6; j++) { const q = mesh(new THREE.BoxGeometry(W / 6 - 1.3, .12, .55), seat[(i + j) % 3]); q.position.set(-W / 2 + (j + .5) * W / 6, .55 * (i + 1) + .47, i * 1.5 + .2); G.add(q); } }
    const cg = new THREE.PlaneGeometry(W + 3, 13, 78, 12), cp = cg.attributes.position; for (let i = 0; i < cp.count; i++) { const x = cp.getX(i), y = cp.getY(i); cp.setZ(i, 7.6 + Math.pow(Math.abs(Math.cos(x / (W + 3) * Math.PI * 6)), 3) * 2.2 * (1 - Math.pow(Math.abs(y) / 6.5, 2)) - Math.abs(y) * .05); } cg.computeVertexNormals(); cg.rotateX(-Math.PI / 2); const cn = mesh(cg, new THREE.MeshStandardMaterial({ color: 0xfaf6ec, roughness: .9, side: THREE.DoubleSide })); cn.position.z = 4.6; G.add(cn);
    const vt = ctex(cnv(1024, 64, (g, w, h) => saduBand(g, 0, 0, w, h)), 1); vt.repeat.set(6, 1); const va = mesh(new THREE.PlaneGeometry(W + 3, .8), new THREE.MeshStandardMaterial({ map: vt, roughness: .9, side: THREE.DoubleSide })); va.position.set(0, 7.2, -1.9); G.add(va);
    for (let i = 0; i <= 6; i++) [-1.8, 11].forEach(z => { const c = mesh(new THREE.CylinderGeometry(.09, .11, 7.6, 8), truss); c.position.set(-W / 2 + i * W / 6, 3.8, z); G.add(c); }); }
  /* نخل */
  { const pa = []; for (let s = 4; s < LEN; s += 15) { if (hash(s, 5) < .2) continue; const o = tr(s + hash(s, 1) * 6, -21 - hash(s, 2) * 8); pa.push(o); } for (let s = LS; s < LEN; s += 21) { if (hash(s, 7) < .35) continue; pa.push(tr(s, 30 + hash(s, 3) * 12)); } [[-60, 0], [-52, 8], [-70, 6], [40, -5], [52, 6], [120, 2], [-130, -8], [-138, 6]].forEach(q => pa.push({ x: q[0], z: q[1] }));
    [0, 1].forEach(v => { const h = 6.4 + v * 1.7, lean = v ? .9 : -.5, L = pa.filter((_, i) => i % 2 === v).map((o, i) => ({ x: o.x, z: o.z, y: hgt(o.x, o.z) - .15, ry: hash(i, 9 + v) * 6.28, s: .85 + hash(i, 4 + v) * .4 }));
      const cv = new THREE.CatmullRomCurve3([[0, 0], [lean * .3, h * .35], [lean * .7, h * .7], [lean, h]].map(a => new THREE.Vector3(a[0], a[1], 0))), tg = new THREE.TubeGeometry(cv, 10, 1, 8), tp = tg.attributes.position, c = new THREE.Vector3(), q = new THREE.Vector3(); for (let i = 0; i < tp.count; i++) { const u = Math.floor(i / 9) / 10; cv.getPointAt(u, c); q.fromBufferAttribute(tp, i).sub(c).multiplyScalar(.3 - .13 * u).add(c); tp.setXYZ(i, q.x, q.y, q.z); } tg.computeVertexNormals();
      const bt = bark(); bt.repeat.set(8, 1); bt.rotation = Math.PI / 2; inst(tg, new THREE.MeshStandardMaterial({ map: bt, roughness: .95 }), L);
      const fr = []; for (let i = 0; i < 20; i++) { const l = 3.2 + hash(i, v) * .9, pg = new THREE.PlaneGeometry(l, .95, 7, 2); pg.translate(l / 2, 0, 0); pg.rotateX(-Math.PI / 2); const a = pg.attributes.position; for (let j = 0; j < a.count; j++) { const xx = a.getX(j); a.setY(j, -xx * xx * (.085 + hash(i, 9) * .05) - Math.abs(a.getZ(j)) * .45); } pg.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler((hash(i, 40) - .5) * .9, i * 2.4, (i < 7 ? .95 : i < 14 ? .5 : 0) + hash(i, 30) * .3, 'YXZ'))); pg.translate(lean, h, 0); fr.push(pg); }
      const fg2 = mergeGeometries(fr); fg2.computeVertexNormals(); inst(fg2, new THREE.MeshStandardMaterial({ map: R.leaf = R.leaf || leafTex(), alphaTest: .42, side: THREE.DoubleSide, roughness: .85 }), L); }); }
  /* مخيم بيوت شعر وسط الميدان */
  { const wool = new THREE.MeshStandardMaterial({ color: 0x2a2320, roughness: 1, side: THREE.DoubleSide }), wall = new THREE.MeshStandardMaterial({ map: woolTex(2), roughness: 1, side: THREE.DoubleSide }), wood = new THREE.MeshStandardMaterial({ color: 0x6b4a2a, roughness: .9 });
    [[-20, 12, .2], [4, 16, -.1], [26, 10, .1], [-96, 14, .3], [84, 14, -.2], [-10, -16, 3.2], [60, -14, 3]].forEach(([x, z, r]) => { const q = new THREE.Group(); q.position.set(x, hgt(x, z) - .1, z); q.rotation.y = r; q.scale.setScalar(1.25); scene.add(q); const W = 9, tg = new THREE.PlaneGeometry(W + .6, 5.4, 30, 10), a = tg.attributes.position; for (let i = 0; i < a.count; i++) { const v = Math.abs(a.getY(i) / 2.7); a.setZ(i, 1.9 + (1 - Math.pow(v, 1.4)) * (.8 + Math.abs(Math.cos(a.getX(i) / W * Math.PI * 3)) * .5)); } tg.computeVertexNormals(); tg.rotateX(-Math.PI / 2); q.add(mesh(tg, wool)); const b = mesh(new THREE.PlaneGeometry(W, 1.95), wall); b.position.set(0, .97, -2.5); q.add(b); [-1, 1].forEach(d => { const c = mesh(new THREE.PlaneGeometry(5, 1.95).rotateY(Math.PI / 2), wall); c.position.set(d * W / 2, .97, 0); q.add(c); }); for (let i = 0; i <= 3; i++) { const c = mesh(new THREE.CylinderGeometry(.05, .06, 1.95, 6), wood); c.position.set(-W / 2 + i * W / 3, .97, 2.6); q.add(c); } }); }
  /* شجيرات وجبال */
  { const L = []; for (let i = 0; L.length < 260 && i < 3000; i++) { const x = (hash(i, 41) - .5) * 700, z = (hash(i, 42) - .5) * 460, d = sd(x, z); if (d > -17 && d < 25) continue; L.push({ x, z, y: hgt(x, z) - .05, s: .6 + hash(i, 43) * 1.3, ry: hash(i, 44) * 6 }); } inst(tuft(16, .7, 1), new THREE.MeshStandardMaterial({ color: 0x9a8f4c, roughness: 1 }), L, false);
    const rm = new THREE.MeshStandardMaterial({ color: 0xb5794a, roughness: 1, envMapIntensity: .25 }); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + hash(i, 31) * .3, rr = 740 + hash(i, 37) * 90, s = 40 + hash(i, 39) * 80, geo = smoothIco(12), q = geo.attributes.position; for (let j = 0; j < q.count; j++) { const x = q.getX(j), y = q.getY(j), z = q.getZ(j), n = .75 + fbm(x * 2 + i, z * 2, 4) * .6; q.setXYZ(j, x * n, Math.max(-.2, y) * n * (.55 + hash(i, 1) * .5), z * n); } geo.computeVertexNormals(); const m = new THREE.Mesh(geo, rm); m.scale.set(s * (1.4 + hash(i, 4)), s, s); m.position.set(Math.cos(a) * rr, -8, Math.sin(a) * rr); scene.add(m); } }
}
/* ========== الغبار ========== سحب ناعمة تكبر وتخف مع الريح */
function dustFx(scene, N) {
  const g = new THREE.BufferGeometry(), p = new Float32Array(N * 3), a = new Float32Array(N * 2); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('sa', new THREE.BufferAttribute(a, 2));
  const tx = new THREE.CanvasTexture(cnv(128, 128, c => { for (let i = 0; i < 26; i++) { const x = 64 + (Math.random() - .5) * 58, y = 64 + (Math.random() - .5) * 58, r = 16 + Math.random() * 22, q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, 'rgba(255,255,255,.2)'); q.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = q; c.fillRect(0, 0, 128, 128); } }));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { map: { value: tx }, mx: { value: 420 }, k: { value: 900 }, c0: { value: new THREE.Color(0xe3cba6) } }, vertexShader: 'attribute vec2 sa;varying float va;varying float vr;uniform float k,mx;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);va=sa.y*smoothstep(1.2,5.,-mv.z);vr=position.x*3.1+position.z;gl_PointSize=min(mx,sa.x*k/-mv.z);gl_Position=projectionMatrix*mv;vec4 q=projectionMatrix*vec4(mv.xyz*(1.-min(.45,sa.x*.6/-mv.z)),1.);gl_Position.z=q.z/q.w*gl_Position.w;}', fragmentShader: 'uniform sampler2D map;uniform vec3 c0;varying float va;varying float vr;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(c0*(1.05-.22*gl_PointCoord.y),t.a*va);\n#include <colorspace_fragment>\n}' });
  const o = new THREE.Points(g, m); o.frustumCulled = false; o.renderOrder = 5; scene.add(o); const Q = Array.from({ length: N }, () => ({ l: 0, m: 1, x: 0, y: -99, z: 0, vx: 0, vy: 0, vz: 0, s: 1, a: 0 })); let i = 0;
  return { m, emit(x, y, z, vx, vy, vz, s, al, life) { const q = Q[i = (i + 1) % N]; Object.assign(q, { x, y, z, vx: vx + (Math.random() - .5) * .8, vy, vz: vz + (Math.random() - .5) * .8, s: s * (.7 + Math.random() * .6), a: al, l: life, m: life }); },
    step(dt) { const dr = Math.exp(-dt * 1.7); for (let j = 0; j < N; j++) { const q = Q[j]; if (q.l > 0) { q.l -= dt; q.vx = q.vx * dr + WIND[0] * .9 * dt; q.vz = q.vz * dr + WIND[1] * .9 * dt; q.vy *= dr; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; const f = 1 - q.l / q.m; a[j * 2] = q.s * (.5 + f * 2.1); a[j * 2 + 1] = q.a * Math.min(1, f * 9) * (1 - f) * (1 - f * .4); } else a[j * 2 + 1] = 0; p[j * 3] = q.x; p[j * 3 + 1] = q.y; p[j * 3 + 2] = q.z; } g.attributes.position.needsUpdate = g.attributes.sa.needsUpdate = true; } };
}

/* ========== المحرك ========== */
const lite = () => Math.min(innerWidth, innerHeight) < 560;
function mount(host) {
  if (R) { if (R.host !== host) { host.appendChild(R.renderer.domElement); host.appendChild(R.labels); R.host = host; } R.paused = false; return R; }
  Q.gpu(); const renderer = new THREE.WebGLRenderer({ antialias: Q.lv > 0 || (window.devicePixelRatio || 1) < 1.5, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .57; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; host.appendChild(renderer.domElement);
  const labels = el('div', 'nj3l', host), scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(40, 1, .3, 5000);
  R = { host, renderer, labels, scene, camera, uT: { value: 0 }, cs: [], cars: [], state: null, t: 0, last: performance.now(), paused: false, X: 0, v: 9, ts: 1, order: [], topT: 0, topY: 0, brd: 0, shot: null, cam: new THREE.Vector3(), look: new THREE.Vector3(), fin: null, stormT: 0, lite: lite() };
  const sky = new Sky(); sky.scale.setScalar(4500); sky.renderOrder = 900; /* آخر شي ينرسم، فما نحسب سما ورا الأرض */ scene.add(sky); const su = sky.material.uniforms; su.turbidity.value = 1.8; su.rayleigh.value = 1.9; su.mieCoefficient.value = .003; su.mieDirectionalG.value = .86;
  const sp = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - 27), THREE.MathUtils.degToRad(318)); su.sunPosition.value.copy(sp);
  scene.add(new THREE.HemisphereLight(0xa9ccf3, 0xb87c4c, 1.5)); const sun = new THREE.DirectionalLight(0xffdfb4, 6.2); sun.castShadow = true;  Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 260 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .03; scene.add(sun, sun.target); R.sun = sun; R.sunDir = sp;
  scene.fog = new THREE.FogExp2(0xe3c49c, .0017); R.fogC = scene.fog.color.clone();
  const pm = new THREE.PMREMGenerator(renderer), es = new THREE.Scene(), s2 = new Sky(); s2.scale.setScalar(1000); Object.keys(su).forEach(k => { if (s2.material.uniforms[k]) s2.material.uniforms[k].value = su[k].value; }); es.add(s2); scene.environment = pm.fromScene(es, 0).texture; scene.environmentIntensity = .13;
  buildField(scene); R.dust = dustFx(scene, [450, 800, 1200][Q.lv]); R.conf = [0xff4d4d, 0xffd34d, 0x43e3dc, 0x7bd35a, 0xff8a2a].map(c => particles(scene, 120, 240, c, 1)); R.spark = particles(scene, 240, 300, 0xffd34d, 1);
  /* خط صورة النهاية */ const pl = new THREE.Mesh(new THREE.PlaneGeometry(.05, 4.2), new THREE.MeshBasicMaterial({ color: 0xff2a1a, transparent: true, opacity: .85, depthTest: false })); { const F = tr(FIN, HW); pl.position.set(F.x, 2.1, F.z); } pl.renderOrder = 9; pl.visible = false; scene.add(pl); R.pl = pl;
  R.photo = el('div', 'hjph', labels); R.wipe = el('div', 'hjw', labels); R.hud = makeHud('.rhh', labels); R.skip = el('div', 'hjsk', labels); R.skip.textContent = 'اضغط الشاشة للتخطي';
  const ro = new ResizeObserver(() => resize()); ro.observe(host); resize();
  host.addEventListener('pointerdown', () => { try { audioInit(); } catch (e) { } if (R.fin && !R.fin.done && R.fin.t > .8) endFinale(); });
  /* المطايا تركض فالظل يتجدد كل لقطة، والأشياء البعيدة ما ترمي ظل في المستوى الخفيف */
  const far = []; scene.traverse(o => { if (o.isInstancedMesh && o.castShadow) far.push(o); });
  R.tune = tuner(renderer, sun, [1024, 1536, 2048], [0, 0, 0], lv => { R.gnd(lv); R.dust.m.uniforms.mx.value = [110, 190, 320][lv]; far.forEach(o => { o.castShadow = lv > 0; }); }); R.tune(0); prep(R, 'نجهّز الميدان…');
  const loop = () => { requestAnimationFrame(loop); if (R.paused || document.hidden) { R.last = performance.now(); return; } const now = performance.now(), dt = Math.min(.1, (now - R.last) / 1000); R.last = now; if (R.hold) return; frame(dt);
    R.tune(dt); };
  loop(); return R;
}
function resize() { if (!R) return; const w = R.host.clientWidth || innerWidth, h = R.host.clientHeight || innerHeight; R.renderer.setSize(w, h, false); R.renderer.domElement.style.width = R.renderer.domElement.style.height = '100%'; R.camera.aspect = w / h; R.camera.updateProjectionMatrix(); }

/* ========== الأسر ========== */
const SP = 2.7; /* كل كيلو في اللعبة = ٢٫٧ متر أسر على المضمار */
const laneOf = (i, n) => (i - (n - 1) / 2) * Math.min(1.95, 15 / Math.max(1, n - 1));
function syncTeams() {
  const S = R.state, T = S.teams, n = T.length, race = S.mode === 'race';
  while (R.cs.length > n) { const c = R.cs.pop(); R.scene.remove(c.obj); c.lab.remove(); if (c.pop) c.pop.d.remove(); }
  T.forEach((tm, i) => {
    let c = R.cs[i];
    if (!c || c.col !== tm.col) { if (c) { R.scene.remove(c.obj); c.lab.remove(); if (c.pop) c.pop.d.remove(); } const obj = makeRacer(tm.col, i + 1, i, R.lite); R.scene.add(obj); c = R.cs[i] = { obj, col: tm.col, off: tm.pos * SP, tf: tm.pos, rel: 0, lane: laneOf(i, n), lab: el('div', 'nj3lab hjl', R.labels), sd: hash(i, 77) * 9, s: 0, v: 9, fxn: tm.fx ? tm.fx.n : 0, push: 0 }; }
    if (race && tm.pos > c.tf + 1e-6) { c.push = 1; R.surge = i; try { sfx('ok'); setTimeout(() => cry(Math.random() < .5 ? 'grunt' : 'camel', .4, 0, .1), 500); } catch (e) { } cut(tm.pos - c.tf > 2 ? 'cars' : 'side', i, 4.6); if (S.sp && S.sp[tm.pos] === 'boost') R.spk = i; }
    if (race && tm.pos < c.tf - 1.01 || S.mode === 'title') c.off = tm.pos * SP; /* سباق جديد */
    if (tm.fx && tm.fx.n !== c.fxn) { c.fxn = tm.fx.n; c.fxq = tm.fx; }
    c.tf = tm.pos; c.gold = !!tm.gold; c.inT = tm.cut ? 1 : 0; c.g = tm.g || 0; c.l = tm.l || 0;
    c.lab.innerHTML = '<b style="--c:' + tm.col + '"><u></u>' + ESC(tm.name) + (tm.gold ? ' ⭐' : '') + '</b>'; c.labU = c.lab.querySelector('u'); c.lw = 0; c.lab.classList.toggle('cur', race && S.focus === i); c.rk = -1;
  });
}
/* الترتيب المباشر: يتبدل لما مطية تعدّي مطية فعلًا (ما يتبدل على أسر شعرة) */
function ranks() {
  const n = R.cs.length; const T = R.state && R.state.mode === 'race' && !(R.fin && !R.fin.done) ? R.state.teams : null, ps = i => T && T[i] ? T[i].pos || 0 : 0; if (R.order.length !== n) R.order = R.cs.map((_, i) => i).sort((a, b) => T ? ps(b) - ps(a) || a - b : R.cs[b].off - R.cs[a].off);
  let ch = false; for (let p = 0; p < n; p++) for (let i = 1; i < n; i++) { const a = R.order[i - 1], b = R.order[i]; if (R.cs[b].s > R.cs[a].s + .3 && (!T || ps(b) > ps(a))) { R.order[i - 1] = b; R.order[i] = a; ch = true; R.cs[b].up = R.t; } }
  R.order.forEach((t, i) => { const c = R.cs[t]; if (c.rk !== i) { c.rk = i; if (c.labU) c.labU.textContent = AR(i + 1); } }); return ch;
}
/* لوحة الترتيب والشريط في الصفحة: كيلوات أثناء السباق، وأمتار في آخر الشوط */
const FACTS = [['الراكب الآلي', 'وزنه خفيف', 'والمضمّر يتحكم فيه من السيارة'], ['المضمّر', 'مدرّب المطية', 'يدرّبها ويجهّزها للسباق'], ['الشوط', 'اسم كل سباق', 'وفي المهرجان أشواط كثيرة'], ['المسافة', 'على قد العمر', 'الصغار شوطهم أقصر'], ['سيارات المضمّرين', 'تمشي جنب المضمار', 'عشان يوجّهون الراكب الآلي'], ['الاندفاع', 'كيلو زيادة', 'والخطأ يرجّعكم كيلو']];
function board(ch) { R.hud.order(R.order, ch, t => R.t - (R.cs[t].up || -9) < 2.2); }
function liveHud() {
  const S = R.state, F = R.fin && !R.fin.done ? R.fin : null, o = R.order; if (!o.length || S.mode === 'title') return; const a = R.cs[o[0]];
  if (F) { const D = F.ph ? 0 : Math.max(0, F.D); R.hud.live({ fin: 1, order: o, gap: t => { const g = Math.max(0, a.s - R.cs[t].s); return '+' + AR(g.toFixed(1)) + ' م'; }, rem: Math.ceil(D), unit: 'متر', x: R.cs.map(c => clamp(1 - (D + Math.max(0, a.s - c.s)) / 104, 0, 1)), sp: F.ph ? 0 : Math.round(a.v * 3.6) }); return; }
  const P = R.cs.map((c, i) => S.mode === 'end' ? S.teams[i].pos : clamp(Math.round(c.off / SP * 20) / 20, 0, S.len)), f = R.cs[S.focus] || a;
  R.hud.live({ st: P[o[0]] < .5 && S.mode === 'race', order: o, gap: t => { const g = Math.round(P[o[0]] - P[t]); return g > 0 ? '+' + AR(g) + ' كيلو' : 'بالتساوي'; }, rem: Math.max(0, Math.round(S.len - P[o[0]])), unit: 'كيلو', x: P.map(p => p / S.len), sp: Math.round(f.v * 3.6) });
}
function news() { /* خبر عاجل: الصدارة تغيّرت، أو قرب خط النهاية */
  const S = R.state, l = R.order[0]; if (S.mode !== 'race' || l == null || !(S.teams[l].pos > 0)) return; const rem = S.len - S.teams[l].pos, k = l + '|' + (rem <= 3 && rem > 0 ? 'x' : '');
  if (R.nk != null && R.nk !== k) { const n = S.teams[l].name, c = S.teams[l].col; if (rem <= 3 && rem > 0) R.hud.say('قرّب خط النهاية', n, 'باقي ' + (rem === 1 ? 'كيلو واحد' : rem === 2 ? 'كيلوين' : AR(rem) + ' كيلو'), c); else if (R.nk.split('|')[0] !== String(l)) R.hud.say('الصدارة الحين', n, R.order[1] != null ? 'قدّام ' + S.teams[R.order[1]].name : '', c); } R.nk = k;
}
/* سيارات تمشي جنب المضمار: غمارة الأسرة اللي عليه الدور ومعها بضاعته، وسيارات المتابعة */
function carsInit() {
  if (R.cars.length || R.noCars) return; const L = R.lite ? [[19, '#e2d8c0'], [2, '#f2f2ee']] : [[19, '#e2d8c0'], [2, '#f2f2ee'], [0, '#c9b18a']];
  try { L.forEach(([m, p], i) => { const o = makeCar(m, p, i); R.scene.add(o); R.cars.push({ o, s: null, d: 13.2 + (i % 2) * 1.7, v: 9, i }); }); } catch (e) { R.noCars = true; }
  const P = R.cars[0]; if (P) { P.cargo = new THREE.Group(); P.o.add(P.cargo); const pole = mesh(new THREE.CylinderGeometry(.02, .025, 2.4, 6), new THREE.MeshStandardMaterial({ color: 0xf5f2ea })); pole.position.set(-2.15, 1.9, .72); P.o.add(pole); const g = new THREE.PlaneGeometry(1.3, .8, 12, 4); g.translate(.65, 0, 0); P.pole = pole; P.flag = mesh(g, waveMat({ color: 0xffffff })); P.flag.position.set(-2.15, 2.7, .72); P.flag.rotation.y = Math.PI; P.o.add(P.flag); }
  /* الجوال: ظل السيارات من بقعة الظل اللي تحتها بس */ if (R.lite) addEventListener('njmodels', () => R.cars.forEach(c => c.o.traverse(o => { o.castShadow = false; })));
}
const GM = {};
function goods(k, seed) {
  if (!GM.jute) { const M = (c, r) => new THREE.MeshStandardMaterial({ color: c, roughness: r || .95 }); Object.assign(GM, { jute: M(0xb98d55), date: M(0x5a2a14, .45), rim: M(0x8f6432), spice: [M(0xc23a1a), M(0xe5a21c), M(0x9a4f1c)], cloth: [M(0x1b1a4b), M(0xc8432b), M(0xf2a93b), M(0x1f7a6d)] }); }
  const g = new THREE.Group();
  if (k === 0) { g.add(mesh(new THREE.CylinderGeometry(.3, .22, .42, 16), GM.jute)); const r = mesh(new THREE.TorusGeometry(.3, .035, 8, 20).rotateX(Math.PI / 2), GM.rim); r.position.y = .21; g.add(r); for (let i = 0; i < 14; i++) { const a = i * 2.4, q = Math.sqrt(i / 14) * .24, d = mesh(new THREE.SphereGeometry(.06, 8, 6), GM.date); d.scale.set(1.2, .75, .75); d.position.set(Math.cos(a) * q, .24 + (.24 - q) * .35, Math.sin(a) * q); g.add(d); } }
  else if (k === 1) { const b = mesh(new THREE.SphereGeometry(.28, 16, 10), GM.jute); g.add(b); const c = mesh(new THREE.CylinderGeometry(.24, .2, .16, 16), GM.jute); c.position.y = .2; g.add(c); const n = mesh(new THREE.ConeGeometry(.21, .24, 18), GM.spice[seed % 3]); n.position.y = .37; g.add(n); }
  else for (let i = 0; i < 3; i++) { const r = mesh(new THREE.CylinderGeometry(.13, .13, .72, 14).rotateX(Math.PI / 2), GM.cloth[(i + seed) % 4]); r.position.set(i === 2 ? 0 : i ? .14 : -.14, i === 2 ? .12 : -.1, 0); g.add(r); }
  return g;
}
function setState(s) {
  if (!R) return; const prev = R.state; R.state = s; const pm = prev && prev.mode; carsInit();
  if (pm !== s.mode) { R.order = []; if (s.mode !== 'end') stopFinale(); }
  const pf = prev && prev.focus; syncTeams();
  if (s.mode === 'race' && pm !== 'race') { R.X = 40; R.v = 6; R.cs.forEach(c => { c.off = c.tf * SP; }); snapCars(); cut('heli', s.focus, 5); if (pm) wipe(); }
  else if (s.mode === 'race' && pf !== s.focus && R.surge == null) cut('side', s.focus, 6);
  if (s.mode === 'race' && s.mkt && !(prev && prev.mkt)) cut('truck', s.focus, 60); else if (s.mode === 'race' && prev && prev.mkt && !s.mkt) R.shot = null;
  if (s.mode === 'end' && pm !== 'end') { if (pm === 'race' && s.win >= 0) startFinale(s.win); else { R.fin = { t: 99, done: 1, win: s.win }; R.X = FIN + 30; R.v = 1.7; R.cs.forEach((c, i) => { c.off = i === s.win ? 0 : -4 - i * 2.2; }); snapCars(); R.shot = null; } }
  if (s.mode === 'title' && pm !== 'title') { R.X = 60; R.cs.forEach((c, i) => { c.off = -((i * 7) % R.cs.length) * 1.7; }); snapCars(); R.shot = null; }
  board(false); liveHud(); if (s.mode !== 'race') R.nk = null;
}
/* ========== النهاية ========== آخر الأمتار، وصورة خط النهاية، ثم الفائز */
const GAPN = g => g <= .5 ? 'راس' : g <= 1.2 ? 'رقبة' : g <= 2.2 ? 'نص طول' : g <= 3.6 ? 'طول مطية' : AR(Math.round(g / 3)) + ' أطوال';
function startFinale(win) {
  const T = R.state.teams, ord = T.map((_, i) => i).sort((a, b) => (b === win) - (a === win) || T[b].pos - T[a].pos), n = ord.length; let g = 0; const F = R.fin = { t: 0, win, D: 104, gap: [], st: [], ord, ph: 0, done: 0 };
  ord.forEach((t, k) => { if (k) { const d = T[ord[k - 1]].pos - T[t].pos; g += d < 1 ? .2 : Math.min(.42 + (d - 1) * .6, 4.6); } F.gap[t] = g; F.st[t] = k === 0 ? -1.1 : k === 1 ? 1.2 : .5 - k * .75; R.cs[t].lane = laneOf(n - 1 - k, n); });
  F.g2 = n > 1 ? F.gap[ord[1]] : 0; R.order = ord.slice().sort((a, b) => F.st[b] - F.st[a]); R.surge = null; document.documentElement.classList.add('hjfin'); clearTimeout(R.fto); R.fto = setTimeout(() => { if (R) endFinale(); }, 60000);
  R.X = FIN - 2.17 - F.D; R.v = 12.8; placeFin(); snapCars(); wipe(); cut('fheli', win, 99); try { sfx('horn'); } catch (e) { }
}
function placeFin() { const F = R.fin, e = sstep(0, 1, 1 - F.D / 104); R.cs.forEach((c, i) => { const want = lerp(F.st[i], -F.gap[i], sstep(.25, .97, 1 - F.D / 104)); c.off = want + Math.sin(R.t * 1.1 + c.sd) * .35 * (1 - e); }); }
function endFinale() { const F = R.fin; if (!F || F.done) return; F.done = 1; clearTimeout(R.fto); R.ts = 1; R.photo.classList.remove('on'); R.skip.classList.remove('on'); R.pl.visible = false; document.documentElement.classList.remove('hjfin'); if (F.ph < 2) { R.X = FIN + 14; F.D = 0; placeFin(); R.v = 6; F.ph = 2; R.order = F.ord.slice(); } R.shot = null; }
function stopFinale() { if (R.fin) { R.fin.done = 1; R.fin = null; } clearTimeout(R.fto); R.ts = 1; R.photo.classList.remove('on'); R.skip.classList.remove('on'); R.pl.visible = false; document.documentElement.classList.remove('hjfin'); R.cs.forEach((c, i) => { c.lane = laneOf(i, R.cs.length); }); }
function wipe() { R.wipe.classList.remove('on'); void R.wipe.offsetWidth; R.wipe.classList.add('on'); }
function stepFinale(dt) {
  const F = R.fin; F.t += dt; const w = R.cs[F.win]; if (!w) return endFinale();
  if (F.ph === 0) {
    R.skip.classList.toggle('on', F.t > 1); const D = F.D; R.ts = D < 4.5 ? .24 : 1; F.D = Math.max(0, D - R.v * dt * R.ts); R.X = FIN - 2.17 - F.D; placeFin();
    const sh = D > 76 ? 'fheli' : D > 44 ? 'fside' : D > 15 ? 'ftele' : 'fline'; if (R.shot.k !== sh) cut(sh, F.win, 99);
    if (F.D <= 0) { F.ph = 1; F.pt = 0; R.ts = 0; R.pl.visible = true; const n2 = F.ord[1]; R.photo.innerHTML = '<small>📸 صورة خط النهاية</small><b style="--c:' + w.col + '">' + ESC(R.state.teams[F.win].name) + '</b>' + (n2 != null ? '<span>الفرق عن ' + ESC(R.state.teams[n2].name) + ': <u>' + GAPN(F.g2) + '</u></span>' : ''); R.photo.classList.add('on'); try { sfx('camera'); } catch (e) { } }
  } else if (F.ph === 1) { F.pt += dt; if (F.pt > 3) { F.ph = 2; F.pt = 0; R.ts = 1; R.pl.visible = false; R.photo.classList.remove('on'); wipe(); cut('hero', F.win, 99); try { sfx('win'); } catch (e) { } } }
  else { F.pt = (F.pt || 0) + dt; if (F.pt > 1.6) endFinale(); }
}
/* ========== المخرج ========== */
function cut(k, i, dur) { R.shot = { k, i, t: 0, dur, sd: Math.random() }; R.snap = 1; }
const CYC = ['side', 'cars', 'front', 'heli', 'pan', 'lead', 'rear', 'rail'], CYQ = ['side', 'heli', 'cars', 'rail'], CYT = ['side', 'lead', 'heli', 'cars', 'front', 'pan'];
/* لقطة الوجه تحتاج ما يكون فيه مطية قدامه تغطيه */
const clear = i => !R.cs.some((c, j) => j !== i && c.s > R.cs[i].s + .5 && c.s < R.cs[i].s + 11.5);
function director(dt) {
  const S = R.state, sh = R.shot; if (sh) sh.t += dt;
  if (R.fin && !R.fin.done) return;
  if (S.mode === 'end') { if (!sh || sh.k !== 'hero') cut('hero', S.win >= 0 ? S.win : 0, 1e9); return; }
  if (sh && sh.t < sh.dur && !(sh.k === 'pan' && sh.over)) return;
  if (R.surge != null) R.surge = null;
  const L = S.mode === 'title' ? CYT : S.q ? CYQ : CYC; R.ci = ((R.ci == null ? -1 : R.ci) + 1) % L.length; let k = L[R.ci]; if (sh && sh.k === k) { R.ci = (R.ci + 1) % L.length; k = L[R.ci]; }
  const lead = R.order[0] || 0, who = S.mode === 'title' ? lead : k === 'rail' || k === 'front' ? (k === 'front' && !clear(S.focus) || Math.random() < .5 ? lead : S.focus) : S.focus; cut(k, who, S.q ? 11 : k === 'pan' ? 9 : 6.8);
}
const A = {}, V = new THREE.Vector3(), Cp = new THREE.Vector3(), Lk = new THREE.Vector3();
function camera(dt) {
  const S = R.state, sh = R.shot, c = R.cs[sh && sh.i] || R.cs[0]; if (!c || !sh) return; const w = R.host.clientWidth, h = R.host.clientHeight, po = w / h < .8, t = R.t, q = sh.t, land = sideView(w, h);
  const s = c.s, d = c.dn; let fov = 36, cs = s, cd = 14, cy = 2, ls = s, ld = d, ly = 1.45, k = 9, u = q / Math.min(sh.dur, 12), wob = .02;
  const lead = R.cs[R.order[0]] || c;
  switch (sh.k) {
    case 'side': cs = s + 3.4 - u * 5; cd = 26.5; cy = 3.4; ls = s + .4; fov = 21.5; ly = 1.3; break;
    case 'cars': cs = s - 12.5 + u * 2; cd = 18.6; cy = 3.3; ls = s + (po ? 1 : 4); ld = po ? 3.5 : 6; ly = 1; fov = 42; break;
    case 'lead': cs = Math.max(R.hi, s) + 15 - u * 2; cd = 10.4; cy = 2.5 + u; ls = s - 2; ld = po ? 3.2 : 6; ly = 1; fov = 38; break;
    case 'front': cs = s + 9.6 - u * 1.4; cd = Math.max(d + 3.4, R.dmax + 2.2); cy = 1.7 + u * .5; ls = s + .4; fov = 36; ly = 1.35; break;
    case 'rear': cs = s - 7.6 + u * 1.4; cd = d + 2.6; cy = 3.3; ls = s + 6; ld = d - .6; ly = 1.2; fov = 46; break;
    case 'heli': { const mid = (R.lo + R.hi) / 2, sp = R.hi - R.lo, f = clamp((sp - 8) / 40, 0, 1); const m6 = lerp(s, mid, po ? .25 : .6); cs = m6 - 15 - f * 9; cd = 25 + f * 10; cy = 15 + f * 14 + u * 2; ls = m6 + (po ? .6 : 2); ld = 0; ly = 0; fov = 34; } break;
    case 'pan': if (sh.cs == null) { sh.cs = lead.s + 40; sh.cd = 12.2; } cs = sh.cs; cd = sh.cd; cy = 1.75; ls = s + .8; fov = clamp(Math.atan(4.1 / Math.max(6, Math.abs(s - sh.cs))) * 2 * 57.3, 15, 52); sh.over = s - sh.cs > 22; k = 14; break;
    case 'rail': cs = s + 5.4 - u * 3; cd = -14.5; cy = 2.7; ls = s + .6; fov = 33; ly = 1.5; break;
    case 'truck': { const p = R.cars[0]; cs = (p && p.s != null ? p.s : s) + 3.4; cd = 20.5; cy = 2.5; ls = (p && p.s != null ? p.s : s) + 1.2; ld = 10; ly = 1.25; fov = 40; } break;
    case 'fheli': cs = s + 26; cd = 30; cy = 17 - u * 3; ls = s + 1; ld = 0; ly = .5; fov = 30; break;
    case 'fside': cs = s + 1.4; cd = 20; cy = 2.4; ls = s + .4; ld = 0; fov = 24; break;
    case 'ftele': cs = FIN + 17; cd = 5.6; cy = 1.7; ls = s + 1; ld = d * .55; ly = 1.5; fov = clamp(Math.atan((po ? 3.4 : 4.6) / Math.max(8, FIN + 17 - s)) * 2 * 57.3, 10, 40); break;
    case 'fline': cs = FIN; cd = 21; cy = 4.4; ls = FIN; ld = 1; ly = 1.1; fov = 22; wob = 0; break;
    case 'hero': { const a = R.fin && !R.fin.done ? .5 - q * .12 : .55 + Math.sin(t * .16) * .9; const rr = po ? 12.5 : 7.4; cs = s + Math.cos(a) * rr + .4; cd = d + Math.sin(a) * rr; cy = 2.1; ls = s + .5; ly = po ? .9 : 1.35; fov = 38; } break;
  }
  if (po) { fov *= sh.k === 'heli' || sh.k === 'fheli' ? 1.5 : 1.62; } else if (land) fov *= 1.12;
  if (S.dbg) { const g = S.dbg; cs = s + g.s; cd = d + g.d; cy = g.h; ls = s + (g.ls || 0); ld = d; ly = g.ly || 1.3; fov = g.f || 36; }
  /* الكاميرا تمشي مع القوس بدون ما تقطع من وسطه */
  tr(cs, cd, A); Cp.set(A.x, 0, A.z); Cp.y = cy + Math.max(0, hgt(A.x, A.z)); tr(ls, ld, A); Lk.set(A.x, ly, A.z);
  Cp.y += Math.sin(t * 7.3) * wob * (sh.k === 'heli' ? .5 : 1); Lk.y += Math.sin(t * 5.1 + 1) * wob; Lk.x += Math.sin(t * 3.7) * wob;
  if (R.snap || R.cam.distanceTo(Cp) > 30) { R.cam.copy(Cp); R.look.copy(Lk); R.fovv = fov; R.snap = 0; } else { /* نتبع بسرعة المطية ثم ننعّم الباقي */ const f = 1 - Math.exp(-dt * k); V.copy(c.dp || V.set(0, 0, 0)); if (sh.k !== 'pan' && sh.k !== 'ftele' && sh.k !== 'fline') R.cam.add(V); R.look.add(V); R.cam.lerp(Cp, f); R.look.lerp(Lk, f); R.fovv += (fov - R.fovv) * f; }
  const cam = R.camera; cam.position.copy(R.cam); cam.lookAt(R.look); cam.fov = R.fovv; cam.updateProjectionMatrix();
  const fin = R.fin && !R.fin.done, ox = sh.k === 'fline' ? (po || land ? .2 : .2 + clamp(R.brd / w * .7, 0, .17)) : land ? (fin ? 0 : S.mode === 'title' ? .27 : .22) : po ? 0 : fin ? clamp(R.brd / w * .5, 0, .13) : S.mode === 'title' ? .2 : S.mode === 'end' ? .0 : sh.k === 'lead' ? .03 : clamp(R.brd / w * .5 + .03, .04, .16), oy = fin ? (po ? 0 : .03) : land ? 0 : po ? (S.mode === 'end' ? .06 : S.q ? .1 : .04) : S.mode === 'title' ? 0 : S.mode === 'end' ? 0 : S.q ? .16 : .12;
  if (ox || oy) cam.setViewOffset(w, h, w * (S.mode === 'end' && !land && !po ? -.12 : ox), h * oy, w, h); else if (cam.view && cam.view.enabled) cam.clearViewOffset();
  see(sh);
  /* لو البوابة قريبة وتغطي نخفيها */ R.gate.visible = Math.abs(R.cam.x - R.gate.position.x) > 1.2 || Math.abs(R.cam.z - RC) > 13; if (sh.k === 'fline') R.gate.visible = false;
  R.dust.m.uniforms.k.value = h * R.renderer.getPixelRatio() / (2 * Math.tan(cam.fov * .00873));
}
/* أي علم أو سيارة يصير بين الكاميرا والمطايا يختفي لين يعدّي */
function see(sh) {
  const cx = R.cam.x, cz = R.cam.z, lx = R.look.x - cx, lz = R.look.z - cz, D = Math.hypot(lx, lz) || 1, ux = lx / D, uz = lz / D;
  const blk = (x, z, r, near, m) => { const px = x - cx, pz = z - cz, f = px * ux + pz * uz, a = Math.abs(px * uz - pz * ux); return f > -r && f < D - 2.5 && (f < near ? a < f * (m ? .5 : .75) + (m || r) : a < (m || r + 2.4)); };
  const F = R.flags; if (F && F.m[0]) { let ch = 0; F.p.forEach((p, i) => { const h = blk(p[0], p[1], 1.4, 9) ? 1 : 0; if (F.h[i] === h) return; F.h[i] = h; ch = 1; F.m.forEach((m, j) => { const a = m.instanceMatrix.array, b = F.k[j]; for (let q = 0; q < 12; q++) a[i * 16 + q] = h ? 0 : b[i * 16 + q]; }); }); if (ch) F.m.forEach(m => { m.instanceMatrix.needsUpdate = true; }); }
  const own = sh.k === 'truck' || sh.k === 'cars';
  R.cars.forEach((c, i) => { const p = c.o.position, b = !own && blk(p.x, p.z, 2.6, 4, 2.6); c.o.visible = !b; });
}
/* ========== كل إطار ========== */
function foot(o, fx, i) { const c = o.userData.c; if (!c) return; const v = c.v; tr(c.s + fx, c.dn + (i % 2 ? -.18 : .18), A); if (v > 4) { const n = R.fq > 1 ? 1 : 3; for (let k = 0; k < n; k++) R.dust.emit(A.x, .12, A.z, A.tx * v * .28, .5 + Math.random() * .7, A.tz * v * .28, .85 + v * .04, .72, 1.1 + Math.random() * 1.2); }
  const D = R.camera.position.distanceTo(o.position); if (D < 34) try { hoof(clamp(1.15 - D / 34, .06, 1) * (R.state.q ? .45 : 1) * clamp(v / 9, .3, 1)); } catch (e) { } }
function snapCars() { R.cars.forEach(c => { c.s = null; }); }
function frame(rdt) {
  const S = R.state; if (!S || !R.cs.length) return; R.t += rdt; const t = R.t; if (R.fin && !R.fin.done) stepFinale(rdt); const dt = rdt * R.ts, F = R.fin, fin = F && F.ph < 2; R.uT.value += dt;
  const wantV = S.mode === 'title' ? 11 : S.mode === 'end' ? (F && F.t < 99 && !F.done ? 7 : 1.7) : S.mkt ? 7.5 : S.q ? 8.6 : R.surge != null ? 12.4 : 10.4;
  if (!fin) { R.v += (wantV - R.v) * Math.min(1, dt * (S.mode === 'end' ? .7 : .8)); R.X += R.v * dt; }
  const nT = R.cs.length;
  R.cs.forEach((c, i) => {
    const s0 = c.s;
    if (!fin) {
      let want = c.tf * SP; if (S.mode === 'title') want = -((i * 7) % nT) * 1.7; if (S.mode === 'end') { const k = F && F.ord ? F.ord.indexOf(i) : i === S.win ? 0 : i + 1; want = k ? -3.4 - k * 2.3 : 0; }
      const df = want - c.off, mx = df > 0 ? (c.push ? 4.6 : 3) : -2.4; const r = clamp(df * 1.2, Math.min(mx, 0), Math.max(mx, 0)); c.rel += (r - c.rel) * Math.min(1, dt * 3); if (Math.abs(df) < .02 && Math.abs(c.rel) < .1) c.rel = 0; c.off += c.rel * dt; if (df < .3) c.push = 0;
      if (S.mode === 'race' || S.mode === 'title') c.jt = Math.sin(t * .31 + c.sd) * .62 + Math.sin(t * .17 + c.sd * 2.3) * .5; else c.jt = (c.jt || 0) * (1 - Math.min(1, dt));
      c.js = (c.js || 0) + ((c.jt || 0) - (c.js || 0)) * Math.min(1, dt * 1.5);
    } else c.js = 0;
    c.s = R.X + c.off + c.js; c.v = fin ? 12.8 : Math.max(0, R.v + c.rel);
    /* الاندفاع يمشي على السياج الداخلي */
    c.inn = (c.inn || 0) + ((!fin && S.mode === 'race' && c.inT && (c.push || S.focus === i) ? 1 : 0) - (c.inn || 0)) * Math.min(1, dt * .9); c.dn = lerp(c.lane, -HW + 1.05, c.inn * (c.lane < -HW + 2.4 ? 1 : .0) + 0) + Math.sin(t * .4 + c.sd * 3) * .16;
    tr(c.s, c.dn, A); const o = c.obj, px = o.position.x, pz = o.position.z; o.position.set(A.x, .01, A.z); c.dp = c.dp || new THREE.Vector3(); if (Math.abs(c.s - s0) < 4) c.dp.set(A.x - px, 0, A.z - pz); else c.dp.set(0, 0, 0); o.rotation.y = A.yaw - Math.sin(t * .4 + c.sd * 3 + 1.57) * .01;
    o.userData.c = c; o.userData.whip = fin || (S.mode === 'race' && (c.push || c.inn > .5 && c.rel > .4)) || S.mode === 'title' && i === R.order[0]; o.userData.ring.visible = S.mode === 'race' && S.focus === i && !S.dbg;
    animRacer(o, dt, c.v * (1 + (hash(i, 3) - .5) * .06), R.uT.value + i, foot); reins(o);
    { const u = o.userData, on0 = u.saf.value, on = S.mode === 'end' && i === S.win && F && F.ph !== 0 && F.ph !== 1; u.saf.value = on ? Math.min(1, u.saf.value + rdt * .42) : 0; if (on && !on0) try { sfx('saffron'); } catch (e) { } if (on && u.saf.value < .95 && Math.random() < dt * 34) { const cy = Math.cos(o.rotation.y), sy = -Math.sin(o.rotation.y), q = .9 + Math.random() * .8; R.conf[4].emit(o.position.x + cy * q, 1.75 + Math.random() * .4, o.position.z + sy * q, c.dp.x * 20, .2, c.dp.z * 20, .9, 2, 1.1); } }
  });
  R.dmax = Math.max(...R.cs.map(c => c.dn)); R.lo = Math.min(...R.cs.map(c => c.s)); R.hi = Math.max(...R.cs.map(c => c.s));
  /* السيارات */
  const fc = R.cs[S.mode === 'end' ? Math.max(0, S.win) : S.focus] || R.cs[0];
  R.cars.forEach((c, i) => {
    let ws = i === 0 ? fc.s - (S.mkt ? 1 : fin ? 9 : 4.6) : i === 1 ? Math.min(R.hi, fc.s + 9) + (fin ? 7 : 4) : R.lo - 8.5; if (i === 1 && R.cars[0].s != null && Math.abs(ws - R.cars[0].s) < 6.5) ws = R.cars[0].s + 6.5; if (i === 2 && R.cars[0].s != null && ws > R.cars[0].s - 6.5) ws = R.cars[0].s - 6.5;
    if (c.s == null || Math.abs(ws - c.s) > 60) { c.s = ws; c.v = R.v; } const pv = c.v, r = clamp((ws - c.s) * .7, -4.5, 5.5); c.v += (R.v * (fin ? 1 : 1) + r - c.v) * Math.min(1, dt * 1.6); if (fin) c.v = Math.max(9, c.v); c.s += c.v * dt; tr(c.s, c.d + Math.sin(t * .35 + i * 2) * .25, A); const o = c.o; o.position.set(A.x, .01, A.z); o.rotation.y = A.yaw;
    const b = o.userData.body; if (b) { b.position.y = Math.sin(t * 9 + i) * .012 * clamp(c.v / 8, 0, 1) + Math.sin(t * 2.3 + i) * .012; b.rotation.z = clamp((c.v - pv) / Math.max(dt, .004) * .004, -.02, .02); b.rotation.x = Math.sin(t * 1.7 + i) * .006; (b.userData.gw || []).forEach(w => { w.sp.rotation.z -= c.v * dt / .37; }); }
    if (c.v > 3 && dt > 0 && Math.random() < dt * [6, 11, 16][Q.lv]) { const sg = Math.random() < .5 ? -.75 : .75; R.dust.emit(A.x - A.tx * 2 + A.nx * sg, .2, A.z - A.tz * 2 + A.nz * sg, A.tx * c.v * .3, .5, A.tz * c.v * .3, 1.5, .62, 2.2); }
  });
  { const P = R.cars[0]; if (P && P.cargo) { const key = fc.g + ':' + (S.trade ? fc.l : 0); if (P.ck !== key) { P.ck = key; P.cargo.clear(); [[-1.0, .5], [-1.45, -.35], [-1.85, .42]].slice(0, S.trade ? fc.l : 0).forEach((q, i) => { const g = goods(fc.g, i); g.position.set(q[0], 1.0, q[1]); g.scale.setScalar(1.12); P.cargo.add(g); }); } if (P.fc !== fc.col) { P.fc = fc.col; P.flag.material.color.set(fc.col); } } }
  if (S.mode === 'race') { R.vt = (R.vt == null ? 5 : R.vt) - rdt; if (R.vt < 0) { R.vt = 9 + Math.random() * 9; const c = R.cs[Math.floor(Math.random() * R.cs.length)], d = c.obj.position.distanceTo(R.camera.position); try { cry(Math.random() < .6 ? 'grunt' : 'camel', .38 * (S.q ? .4 : 1) * Math.min(1, 14 / d), 0, Math.min(1, d / 70)); } catch (e) { } } }
  const ch = ranks(); board(ch);
  if (ch && S.mode === 'race' && R.surge != null && R.order[0] === R.surge && R.cs[R.surge].up === t) { try { sfx('horn'); } catch (e) { } }
  if (R.spk != null) { const c = R.cs[R.spk], p = c.obj.position; if (Math.random() < dt * 20) R.spark.emit(p.x, 1.2, p.z, c.dp.x * 30, 1.5, c.dp.z * 30, 3, 5, .9); if (!c.push) R.spk = null; }
  /* رموز المفاجآت والبيع فوق المطية */
  R.cs.forEach(c => { if (c.fxq && !c.push) { const f = c.fxq; c.fxq = null; if (c.pop) c.pop.d.remove(); const d = el('div', 'nj3fx', R.labels); d.textContent = f.i; c.pop = { d, t: 0 }; if (f.k === 'storm') R.stormT = 5; if (f.k === 'gold' || f.k === 'sell') R.spark.emit(c.obj.position.x, 3, c.obj.position.z, c.dp.x * 50, 2.5, c.dp.z * 50, 4, 40, 1.2); try { sfx({ storm: 'storm', well: 'well', skin: 'well', gold: 'gold', sell: 'gold' }[f.k] || 'tick'); } catch (e) { } } if (c.pop) c.pop.t += rdt; });
  /* عجّة */
  R.stormT = Math.max(0, R.stormT - rdt); const sk = Math.min(1, R.stormT / 1.5) * Math.min(1, (5 - R.stormT) / .8); R.scene.fog.density = .0017 + .024 * sk; if (sk > .05) for (let k = 0; k < 3; k++) R.dust.emit(R.look.x - WIND[0] * 14 + (Math.random() - .5) * 26, Math.random() * 4, R.look.z - WIND[1] * 14 + (Math.random() - .5) * 26, WIND[0] * 16, .6, WIND[1] * 16, 3.4, .34, 1.4);
  if (S.mode === 'end' && F && F.ph !== 0 && F.ph !== 1 && R.cs[S.win] && Math.random() < dt * 7) { const p = R.cs[S.win].obj.position; R.conf[(Math.random() * 5) | 0].emit(p.x + (Math.random() - .5) * 4, 5, p.z + (Math.random() - .5) * 4, 0, 3, 0, 6, 22, 2.2); }
  R.dust.step(dt); R.conf.forEach(c => c.step(dt)); R.spark.step(dt);
  director(rdt); camera(rdt); try { hejinFrame(rdt, { storm: sk, q: S.q ? 1 : 0, car: R.cars.length ? clamp(1.1 - Math.min(...R.cars.map(c => c.o.position.distanceTo(R.camera.position))) / 40, 0, 1) : 0, v: R.v * (R.ts || .05) }); } catch (e) { }
  const g = R.look; R.sun.target.position.copy(g); R.sun.position.copy(g).addScaledVector(R.sunDir, 110);
  if (!R.nr) R.renderer.render(R.scene, R.camera); overlay();
}
function overlay() {
  const w = R.host.clientWidth || innerWidth, h = R.host.clientHeight || innerHeight, S = R.state, hide = R.fin && !R.fin.done && (R.fin.ph === 1 || R.shot.k === 'ftele');
  const put = [];
  /* المساحة اللي تغطيها لوحة الترتيب والخريطة، عشان المطايا وأسماؤها تبان برا منها */
  if (!(R.t < R.topT)) { R.topT = R.t + 1; const po = w / h < .8, r = q => { const e = document.querySelector(q); return e ? e.getBoundingClientRect() : null; }, m = r('.rhh .njmap'), b = r('.rhh .njh-board'), a = po ? b : m; R.topY = a && a.bottom < h * .5 ? a.bottom + 34 : 92; R.brd = b && b.width < w * .5 ? b.width : 0; }
  const top = R.fin && !R.fin.done ? 0 : R.topY;
  R.cs.forEach(c => { V.copy(c.obj.position); V.y += 3.05; const d = R.camera.position.distanceTo(V); V.project(R.camera); const vis = !hide && V.z < 1 && Math.abs(V.x) < 1.1 && Math.abs(V.y) < 1.1; c.lab.style.opacity = vis && d > 3 ? 1 : 0; const lx = (V.x * .5 + .5) * w; let ty = (-V.y * .5 + .5) * h, dn = 0; if (ty < top && ty > top - 90) { ty = top; dn = 1; }
    /* الأسماء ما تركب فوق بعض */ if (vis) { c.lw = c.lw || c.lab.offsetWidth || 90; for (let g = 0; g < 8; g++) { const q = put.find(p => Math.abs(p[0] - lx) < (p[2] + c.lw) * .46 && Math.abs(p[1] - ty) < 27); if (!q) break; ty = q[1] + (dn ? 28 : -28); if (!dn && ty < top && q[1] >= top) { dn = 1; ty = top; } } put.push([lx, ty, c.lw]); } c.ly = c.ly == null || Math.abs(c.ly - ty) > 160 || R.snap ? ty : c.ly + (ty - c.ly) * .25;
    c.lab.style.transform = 'translate(' + lx.toFixed(1) + 'px,' + c.ly.toFixed(1) + 'px) translate(-50%,-100%) scale(' + clamp(30 / d * 40 / R.camera.fov * .8, .62, 1.05).toFixed(3) + ')';
    if (c.pop) { V.copy(c.obj.position); V.y += 4.2 + c.pop.t * .5; V.project(R.camera); const k = c.pop.t; c.pop.d.style.opacity = V.z < 1 ? clamp(3 - k, 0, 1) : 0; c.pop.d.style.transform = 'translate(' + ((V.x * .5 + .5) * w) + 'px,' + ((-V.y * .5 + .5) * h) + 'px) translate(-50%,-50%) scale(' + Math.min(1.2, .4 + k * 2.4) + ')'; if (k > 3) { c.pop.d.remove(); c.pop = null; } } });
  const f = R.cs[R.shot && R.shot.i] || R.cs[0]; if (Math.abs(R.t - (R.tvT || 0)) > .15) { const d = Math.min(.5, Math.abs(R.t - (R.tvT || 0))); R.tvT = R.t; liveHud(); news(); R.hud.tick(d, S.mode === 'race' && !S.q && !S.mkt, FACTS); }
}
function unmount() { if (!R) return; if (R.fin && !R.fin.done) endFinale(); document.documentElement.classList.remove('hjfin'); R.paused = true; }
window.RH3D = { mount, setState, unmount, sfx: n => { try { sfx(n); } catch (e) { } }, mute: audioMute, muted: audioMuted, order: () => R && R.state && R.state.mode === 'race' ? R.order.slice() : [], _r: () => R, _f: frame };
