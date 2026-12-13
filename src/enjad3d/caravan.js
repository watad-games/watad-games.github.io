/* رحلة القافلة ثلاثية الأبعاد: جمال الفرق تمشي على طريق القوافل في صحراء إنجاد لين توصل الواحة.
   ينبني مع إنجاد في نفس الملف (src/enjad3d.js) عشان يشاركون three والصحراء، ويشتغل بـ window.RH3D */
import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { duneH, fbm, hash, sstep, cnv, sandTex, dotTex, signTex, particles } from './main.js';
import { audioInit, sfx, audioMute, audioMuted } from './audio.js';

const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const ESC = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const FONT = '"Readex Pro",Tahoma,sans-serif';

/* ========== الطريق ========== */
const OX = 1200, OZ = -700; /* إزاحة عشان نطلع بكثبان غير اللي في إنجاد */
const RCTRL = [[0, 40], [0, 0], [-16, -30], [-8, -62], [16, -86], [30, -120], [14, -152], [-16, -170], [-30, -204], [-14, -236], [12, -256], [24, -290], [16, -322]].map(p => [p[0] * .62, p[1] * .62]);
const rcurve = new THREE.CatmullRomCurve3(RCTRL.map(p => new THREE.Vector3(p[0], 0, p[1])), false, 'centripetal');
/* المسافة من البداية (0) للواحة: من النقطة الثانية للأخيرة */
const RN = 900, RP = [], RT = [], RY = [];
for (let i = 0; i <= RN; i++) { const u = i / RN; RP.push(rcurve.getPointAt(u)); RT.push(rcurve.getTangentAt(u)); }
const LEN_ALL = rcurve.getLength();
const U0 = (() => { let best = 0, bd = 1e9; RP.forEach((p, i) => { const d = Math.hypot(p.x, p.z); if (d < bd) { bd = d; best = i; } }); return best / RN; })();
const U1 = 1 - 14 / LEN_ALL; /* الواحة قبل آخر الطريق بشوي */
const dh = (x, z) => duneH(x + OX, z + OZ) * .85;
/* يتحسب وقت أول تشغيل، لأن دوال الكثبان من main.js ما تكون جاهزة وقت تحميل الملف */
function initRoad() { if (RY.length) return; const raw = RP.map(p => dh(p.x, p.z)); for (let i = 0; i <= RN; i++) { let s = 0, n = 0; for (let k = -70; k <= 70; k++) { const j = Math.min(RN, Math.max(0, i + k)); s += raw[j]; n++; } RY.push(s / n * .55 + .1); } OY = RY[Math.round(U1 * RN)]; }
const GC = 16, RGRID = new Map();
RP.forEach((p, i) => { const k = Math.floor(p.x / GC) + ',' + Math.floor(p.z / GC); if (!RGRID.has(k)) RGRID.set(k, []); RGRID.get(k).push(i); });
function nearRoad(x, z) {
  const cx = Math.floor(x / GC), cz = Math.floor(z / GC); let bd = 1e9, bi = -1;
  for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) { const l = RGRID.get((cx + a) + ',' + (cz + b)); if (!l) continue; for (const i of l) { const d = (RP[i].x - x) ** 2 + (RP[i].z - z) ** 2; if (d < bd) { bd = d; bi = i; } } }
  return [Math.sqrt(bd), bi];
}
const OASIS = (() => { const p = rcurve.getPointAt(U1), t = rcurve.getTangentAt(U1); return new THREE.Vector3(p.x + t.x * 12, 0, p.z + t.z * 12); })();
let OY = 0;
const POND = new THREE.Vector3(OASIS.x + 9, 0, OASIS.z + 4);
function hgt(x, z) {
  let h = dh(x, z);
  const [d, i] = nearRoad(x, z);
  if (i >= 0) { const w = sstep(20, 6, d); h = h * (1 - w) + (RY[i] - d * d * .0015) * w; }
  const dO = Math.hypot(x - OASIS.x, z - OASIS.z), ow = sstep(46, 18, dO); h = h * (1 - ow) + OY * ow;
  const dp = Math.hypot(x - POND.x, z - POND.z); h -= 1.6 * sstep(9.5, 4, dp);
  return h;
}

/* ========== قوامات ========== */
function roadTex() {
  const c = cnv(256, 512, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgba(150,100,55,0)'); gr.addColorStop(.14, 'rgba(140,88,45,.5)'); gr.addColorStop(.86, 'rgba(140,88,45,.5)'); gr.addColorStop(1, 'rgba(150,100,55,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    /* آثار خفاف الجمال */
    for (let k = 0; k < 60; k++) { const x = w * (.28 + Math.random() * .44), y = Math.random() * h; g.fillStyle = 'rgba(95,60,30,' + (.18 + Math.random() * .2) + ')'; g.beginPath(); g.ellipse(x, y, 7, 9, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(95,60,30,.12)'; g.fillRect(x - 1, y - 9, 2, 18); }
  });
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.ClampToEdgeWrapping; t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t;
}
function star2D(g, cx, cy, R, r) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R; g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } g.closePath(); }
function chev2D(g, cx, cy, s) { g.beginPath(); g.moveTo(cx - s, cy - s); g.lineTo(cx, cy); g.lineTo(cx - s, cy + s); g.lineTo(cx - s * .55, cy + s); g.lineTo(cx + s * .45, cy); g.lineTo(cx - s * .55, cy - s); g.closePath(); }
function discTex(i, kind, end) {
  const c = cnv(256, 256, (g, w) => {
    const col = kind === 'gold' ? ['#ffd34d', '#b77d0c'] : kind === 'boost' ? ['#43e3dc', '#0d7f86'] : end ? ['#3fc28d', '#146a48'] : ['#efd7ac', '#a5794a'];
    const r = g.createRadialGradient(128, 110, 10, 128, 128, 128); r.addColorStop(0, col[0]); r.addColorStop(1, col[1]);
    g.fillStyle = r; g.beginPath(); g.arc(128, 128, 122, 0, 7); g.fill();
    g.lineWidth = 10; g.strokeStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.stroke();
    g.lineWidth = 3; g.strokeStyle = 'rgba(60,35,10,.5)'; g.setLineDash([10, 9]); g.beginPath(); g.arc(128, 128, 98, 0, 7); g.stroke(); g.setLineDash([]);
    g.fillStyle = kind ? '#fff' : '#4a2c12'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl';
    if (kind === 'gold') { star2D(g, 128, 112, 62, 27); g.fillStyle = '#fff6cf'; g.fill(); g.lineWidth = 5; g.strokeStyle = '#8a5a00'; g.stroke(); g.fillStyle = '#5a3a00'; g.font = '900 30px ' + FONT; g.fillText('مضاعفة', 128, 198); }
    else if (kind === 'boost') { g.fillStyle = '#fff'; [-38, 0, 38].forEach(dx => { chev2D(g, 140 + dx, 112, 26); g.fill(); }); g.font = '900 34px ' + FONT; g.fillText('دفعة +٢', 128, 192); }
    else if (end) { g.font = '900 58px ' + FONT; g.fillText('الواحة', 128, 132); }
    else { g.font = '900 ' + (i ? 112 : 50) + 'px ' + FONT; g.fillText(i ? AR(i) : 'البداية', 128, 136); }
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function flagTex(n, col) {
  const c = cnv(128, 96, (g, w, h) => { g.fillStyle = col; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(0, h - 12, w, 5); g.fillStyle = '#fff'; g.font = '900 54px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 6; g.strokeStyle = 'rgba(0,0,0,.35)'; g.strokeText(AR(n), w * .4, h * .46); g.fillText(AR(n), w * .4, h * .46); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function chevStripTex() {
  const c = cnv(128, 512, (g, w, h) => { g.clearRect(0, 0, w, h); g.save(); g.translate(w / 2, 0); g.rotate(0); for (let y = 40; y < h; y += 128) { g.save(); g.translate(0, y); g.rotate(-Math.PI / 2); g.fillStyle = 'rgba(255,255,255,1)'; chev2D(g, 0, 0, 46); g.fill(); g.restore(); } g.restore(); });
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function leafTex() {
  const c = cnv(256, 64, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.strokeStyle = '#4f6b22'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
    for (let x = 6; x < w - 6; x += 5) { const L = (h / 2 - 2) * Math.sin(Math.PI * Math.min(1, x / w * 1.15)); const gg = 90 + Math.random() * 50 | 0; g.strokeStyle = 'rgb(' + (50 + Math.random() * 30 | 0) + ',' + gg + ',' + (25 + Math.random() * 15 | 0) + ')'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(x, h / 2); g.lineTo(x + 9, h / 2 - L); g.moveTo(x, h / 2); g.lineTo(x + 9, h / 2 + L); g.stroke(); }
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function barkTex() {
  const c = cnv(64, 128, (g, w, h) => { g.fillStyle = '#7a5a36'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 10) { g.fillStyle = 'rgba(50,32,15,.55)'; g.fillRect(0, y, w, 3); g.fillStyle = 'rgba(160,120,70,.35)'; g.fillRect(0, y + 4, w, 2); } });
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
}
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

/* ========== أدوات أشكال ========== */
/* أنبوب يدق من r0 إلى r1 */
function taper(pts, r0, r1, ts, rs) {
  const cv = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], p[1], p[2] || 0)));
  ts = ts || 12; rs = rs || 10;
  const g = new THREE.TubeGeometry(cv, ts, 1, rs, false), p = g.attributes.position, c = new THREE.Vector3(), v = new THREE.Vector3();
  for (let k = 0; k < p.count; k++) { const i = Math.floor(k / (rs + 1)), u = i / ts; cv.getPointAt(u, c); v.fromBufferAttribute(p, k).sub(c).multiplyScalar(r0 + (r1 - r0) * u).add(c); p.setXYZ(k, v.x, v.y, v.z); }
  g.computeVertexNormals(); return g;
}
function blob(mat, sx, sy, sz, x, y, z, seg) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, seg || 20, Math.max(8, (seg || 20) * .7 | 0)), mat); m.scale.set(sx, sy, sz); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m; }
function mesh(g, mat, cast) { const m = new THREE.Mesh(g, mat); m.castShadow = cast !== false; m.receiveShadow = true; return m; }

/* ========== الجمل ========== */
const CM = {};
function camelMats() {
  if (CM.fur) return;
  CM.fur = new THREE.MeshStandardMaterial({ color: 0xa8743f, roughness: .93 });
  CM.fur2 = new THREE.MeshStandardMaterial({ color: 0x8f5f33, roughness: .95 });
  CM.pad = new THREE.MeshStandardMaterial({ color: 0x5e4027, roughness: .95 });
  CM.dark = new THREE.MeshStandardMaterial({ color: 0x2a1d14, roughness: .8 });
  CM.eye = new THREE.MeshStandardMaterial({ color: 0x0b0806, roughness: .2 });
  CM.rope = new THREE.MeshStandardMaterial({ color: 0x5a3e22, roughness: 1 });
  CM.wood = new THREE.MeshStandardMaterial({ color: 0x6b4a2a, roughness: .9 });
  CM.white = new THREE.MeshStandardMaterial({ color: 0xf2eee4, roughness: .8 });
  CM.gold = new THREE.MeshStandardMaterial({ color: 0xffc62b, metalness: .85, roughness: .25, emissive: 0x6b4300, emissiveIntensity: .7 });
}
function teamMat(hex) { const c = new THREE.Color(hex); return new THREE.MeshStandardMaterial({ color: c, roughness: .7, emissive: c, emissiveIntensity: .18 }); }
function starGeo(R, r, d) { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R; i ? s.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : s.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); } s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: d * .35, bevelSize: d * .35, bevelSegments: 2 }); g.center(); return g; }
function makeCamel(col, num, shade) {
  camelMats();
  const fur = shade ? CM.fur2 : CM.fur, tm = teamMat(col);
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  /* الجسم والسنام */
  body.add(blob(fur, 1.0, .54, .46, 0, 1.52, 0, 28), blob(fur, .48, .52, .4, .55, 1.45, 0), blob(fur, .44, .46, .37, -.62, 1.5, 0), blob(fur, .52, .52, .35, -.06, 1.84, 0, 24));
  body.add(blob(fur, .28, .38, .2, -.62, 1.25, .2), blob(fur, .28, .38, .2, -.62, 1.25, -.2), blob(fur, .2, .3, .16, .58, 1.2, .2), blob(fur, .2, .3, .16, .58, 1.2, -.2));
  /* الرقبة والراس */
  const neck = new THREE.Group(); neck.position.set(.78, 1.55, 0); body.add(neck);
  neck.add(mesh(taper([[0, 0], [.38, -.2], [.7, .02], [.86, .5], [.92, .82]], .23, .11, 16, 12), fur));
  const head = new THREE.Group(); head.position.set(.94, .86, 0); neck.add(head);
  head.add(blob(fur, .2, .15, .13, .04, 0, 0), blob(fur, .21, .11, .1, .26, -.06, 0), blob(CM.dark, .05, .04, .07, .44, -.06, 0), blob(fur, .07, .03, .085, .4, -.13, 0));
  [-1, 1].forEach(s => { const e = blob(CM.eye, .028, .028, .028, .1, .05, .11 * s, 10); head.add(e); const ear = mesh(new THREE.ConeGeometry(.04, .12, 8), fur); ear.position.set(-.08, .15, .08 * s); ear.rotation.x = -.5 * s; head.add(ear); });
  /* لجام بلون الفريق */
  const bridle = mesh(new THREE.TorusGeometry(.13, .018, 6, 20), tm); bridle.position.set(.24, -.05, 0); bridle.rotation.y = Math.PI / 2; head.add(bridle);
  const collar = mesh(new THREE.TorusGeometry(.2, .035, 8, 24), tm); collar.position.set(.84, .42, 0); collar.rotation.set(Math.PI / 2, -.35, 0); neck.add(collar);
  [-1, 0, 1].forEach(k => { const tz = mesh(new THREE.ConeGeometry(.03, .14, 6), k ? CM.white : tm); tz.position.set(.9 + k * .02, .26, k * .12); tz.rotation.z = Math.PI; neck.add(tz); });
  /* الذيل */
  const tail = new THREE.Group(); tail.position.set(-1.02, 1.62, 0); body.add(tail);
  tail.add(mesh(taper([[0, 0], [-.1, -.25], [-.06, -.55]], .045, .025, 8, 6), fur), blob(CM.dark, .05, .1, .05, -.06, -.6, 0, 8));
  /* الرجلين: مشي الجمل (الرهوان) كل جنب يمشي مع بعض */
  const legs = [];
  [[.58, 1], [.58, -1], [-.62, 1], [-.62, -1]].forEach(([x, s], k) => {
    const hip = new THREE.Group(); hip.position.set(x, 1.32, .21 * s); body.add(hip);
    hip.add(mesh(taper([[0, 0], [k > 1 ? -.05 : .02, -.35], [0, -.7]], .17, .085, 8, 8), fur));
    const knee = new THREE.Group(); knee.position.set(0, -.7, 0); hip.add(knee);
    knee.add(blob(fur, .095, .1, .095, 0, 0, 0, 10), mesh(taper([[0, 0], [0, -.3], [.01, -.55]], .08, .06, 6, 8), fur), blob(CM.pad, .14, .06, .12, .04, -.57, 0, 12));
    legs.push({ hip, knee, side: s, back: k > 1 });
  });
  /* الشداد: مركى على السنام وخروج بلون الفريق مع شراشيب */
  const saddle = new THREE.Group(); saddle.position.set(-.06, 2.24, 0); body.add(saddle);
  saddle.add(blob(tm, .44, .14, .4, 0, .02, 0, 20), blob(CM.white, .45, .03, .41, 0, -.04, 0, 20));
  const frame = mesh(new THREE.TorusGeometry(.34, .03, 6, 16, Math.PI), CM.wood); frame.position.set(.3, .02, 0); frame.rotation.y = Math.PI / 2; saddle.add(frame);
  const frame2 = frame.clone(); frame2.position.x = -.3; saddle.add(frame2);
  [-1, 1].forEach(s => {
    const bag = mesh(new THREE.BoxGeometry(.62, .5, .14, 2, 2, 1), tm); bag.position.set(0, -.6, .46 * s); bag.rotation.x = -.18 * s; saddle.add(bag);
    const st = mesh(new THREE.BoxGeometry(.64, .07, .15), CM.white); st.position.set(0, -.5, .47 * s); st.rotation.x = -.18 * s; saddle.add(st);
    for (let k = 0; k < 4; k++) { const tz = mesh(new THREE.ConeGeometry(.035, .16, 6), k % 2 ? CM.white : tm); tz.position.set(-.24 + k * .16, -.92, .52 * s); tz.rotation.z = Math.PI; saddle.add(tz); }
  });
  /* راية الفريق */
  const pole = mesh(new THREE.CylinderGeometry(.018, .022, 1.5, 6), CM.wood); pole.position.set(-.38, .72, 0); saddle.add(pole);
  const fg = new THREE.PlaneGeometry(.62, .44, 10, 4); fg.translate(-.31, 0, 0);
  const flag = mesh(fg, new THREE.MeshStandardMaterial({ map: flagTex(num, col), roughness: .8, side: THREE.DoubleSide })); flag.position.set(-.38, 1.25, 0); saddle.add(flag);
  const fp = fg.attributes.position, f0 = Float32Array.from(fp.array);
  /* نجمة المضاعفة فوق الجمل */
  const gstar = mesh(starGeo(.26, .11, .07), CM.gold, false); gstar.position.set(-.06, 3.55, 0); gstar.visible = false; root.add(gstar);
  /* حلقة الدور */
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.25, 1.55, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(col), transparent: true, opacity: .8, depthWrite: false })); ring.position.y = .06; ring.visible = false; root.add(ring);
  /* ظل ناعم تحت الجمل */
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.6).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: shadowTex(), transparent: true, depthWrite: false, opacity: .55 })); sh.position.y = .04; root.add(sh);
  root.userData = { body, neck, head, tail, legs, flag, fp, f0, gstar, ring, phase: Math.random() * 6 };
  return root;
}
let _sht; function shadowTex() { if (_sht) return _sht; const c = cnv(128, 64, (g) => { const r = g.createRadialGradient(64, 32, 4, 64, 32, 62); r.addColorStop(0, 'rgba(40,20,5,.7)'); r.addColorStop(1, 'rgba(40,20,5,0)'); g.fillStyle = r; g.save(); g.scale(1, .5); g.fillRect(0, 0, 128, 128); g.restore(); }); return _sht = new THREE.CanvasTexture(c); }
function animCamel(o, dt, speed, t) {
  const u = o.userData, walking = speed > .05;
  u.phase += dt * (walking ? 5.2 * Math.min(1.4, .6 + speed) : 0);
  const ph = u.phase, amp = walking ? .42 : 0;
  u.walk = (u.walk || 0) + ((walking ? 1 : 0) - (u.walk || 0)) * Math.min(1, dt * 6);
  const w = u.walk;
  u.legs.forEach(L => {
    const p = ph + (L.side > 0 ? 0 : Math.PI);
    L.hip.rotation.z = Math.sin(p) * amp * w;
    L.knee.rotation.z = -Math.max(0, Math.cos(p)) * .85 * w;
  });
  u.body.position.y = Math.abs(Math.sin(ph)) * .06 * w;
  u.body.rotation.x = Math.sin(ph) * .05 * w;
  u.neck.rotation.z = Math.sin(ph * 2) * .06 * w + Math.sin(t * .7 + u.f0[0]) * .05 * (1 - w);
  u.neck.rotation.y = Math.sin(t * .4 + u.phase * .01) * .25 * (1 - w);
  u.head.rotation.z = Math.sin(t * 1.3) * .05;
  u.tail.rotation.x = Math.sin(t * 2.2 + u.f0[1]) * .25;
  /* رفرفة الراية */
  const a = u.fp.array, f = u.f0;
  for (let k = 0; k < a.length; k += 3) { const x = -f[k]; a[k + 2] = f[k + 2] + Math.sin(t * 7 - x * 9) * .05 * x * 2; }
  u.fp.needsUpdate = true;
  if (u.gstar.visible) { u.gstar.rotation.y += dt * 2.2; u.gstar.position.y = 3.55 + Math.sin(t * 2.5) * .1; }
  if (u.ring.visible) { const s = 1 + Math.sin(t * 4) * .06; u.ring.scale.set(s, 1, s); u.ring.material.opacity = .55 + Math.sin(t * 4) * .25; }
}

/* ========== المعالم ========== */
let R = null;
function el(tag, cls, parent) { const e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; }
function frac(i, len) { return U0 + (U1 - U0) * (i / len); }
function pose(u, lane) { const p = rcurve.getPointAt(Math.min(1, Math.max(0, u))), t = rcurve.getTangentAt(Math.min(1, Math.max(0, u))), x = p.x - t.z * lane, z = p.z + t.x * lane; return { x, z, y: hgt(x, z), t, yaw: Math.atan2(-t.z, t.x) }; }
function buildTerrain(scene) {
  const SZ = 1500, SEG = 260, g = new THREE.PlaneGeometry(SZ, SZ, SEG, SEG); g.rotateX(-Math.PI / 2); g.translate(0, 0, -150);
  const pos = g.attributes.position; for (let i = 0; i < pos.count; i++) pos.setY(i, hgt(pos.getX(i), pos.getZ(i)));
  g.computeVertexNormals();
  const nrm = g.attributes.normal, col = new Float32Array(pos.count * 3), cA = new THREE.Color(0xc4823f), cB = new THREE.Color(0xdba062), cC = new THREE.Color(0xa2622f), cT = new THREE.Color(0xa8723f), cG = new THREE.Color(0x6f7d33), cW = new THREE.Color(0x8a6a44), tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), y = pos.getY(i), ny = nrm.getY(i), [d] = nearRoad(x, z);
    tmp.copy(cA).lerp(cB, sstep(-4, 16, y) * .7).lerp(cC, sstep(.985, .9, ny) * .55);
    if (d < 8) tmp.lerp(cT, sstep(8, 2.5, d) * .45);
    const dO = Math.hypot(x - POND.x, z - POND.z); tmp.lerp(cG, sstep(26, 12, dO + fbm(x * .2, z * .2, 2) * 6) * .85); tmp.lerp(cW, sstep(10.5, 8, dO) * .8);
    tmp.multiplyScalar(.93 + fbm(x * .05, z * .05, 2) * .14);
    col[i * 3] = tmp.r; col[i * 3 + 1] = tmp.g; col[i * 3 + 2] = tmp.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const st = sandTex(); st.repeat.set(560, 560);
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .97, metalness: 0, normalMap: st, normalScale: new THREE.Vector2(.8, .8), envMapIntensity: .45 }));
  m.receiveShadow = true; scene.add(m);
  /* الطريق */
  const rp = [], ruv = [], idx = [], half = 2.3; let acc = 0, n = 0;
  for (let i = Math.max(0, Math.floor(U0 * RN) - 30); i <= RN; i++) {
    const p = RP[i], t = RT[i]; if (n) acc += p.distanceTo(RP[i - 1]);
    [-1, 1].forEach(s => { const x = p.x - t.z * half * s, z = p.z + t.x * half * s; rp.push(x, hgt(x, z) + .06, z); ruv.push(s < 0 ? 0 : 1, acc / 7); });
    if (n) { const a = (n - 1) * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } n++;
  }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(rp, 3)); rg.setAttribute('uv', new THREE.Float32BufferAttribute(ruv, 2)); rg.setIndex(idx); rg.computeVertexNormals();
  const road = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ map: roadTex(), transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 })); road.receiveShadow = true; scene.add(road);
  /* حجارة على طرفي الطريق */
  const stG = new THREE.DodecahedronGeometry(.16, 0), stones = new THREE.InstancedMesh(stG, new THREE.MeshStandardMaterial({ color: 0x9a7650, roughness: 1, flatShading: true }), 900), sm4 = new THREE.Matrix4(), sq = new THREE.Quaternion(), ss = new THREE.Vector3();
  let ns = 0;
  for (let i = Math.floor(U0 * RN) - 20; i <= Math.floor(U1 * RN) && ns < 898; i += 3) {
    const p = RP[i], t = RT[i];
    [-1, 1].forEach(s2 => { const off = half + .35 + hash(i, s2 + 5) * .3, x = p.x - t.z * off * s2, z = p.z + t.x * off * s2, k = .6 + hash(i, s2 + 9) * .9; ss.set(k * 1.3, k * .7, k); sq.setFromEuler(new THREE.Euler(hash(i, 2), hash(i, 3) * 6, 0)); sm4.compose(new THREE.Vector3(x, hgt(x, z) + .05, z), sq, ss); stones.setMatrixAt(ns++, sm4); });
  }
  stones.count = ns; stones.castShadow = true; stones.receiveShadow = true; scene.add(stones);
  /* جبال بعيدة */
  const rockMat = new THREE.MeshStandardMaterial({ color: 0xa36c44, roughness: 1, flatShading: true });
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * Math.PI * 2 + hash(i, 31) * .3, rr = 620 + hash(i, 37) * 120, s = 35 + hash(i, 39) * 80;
    const geo = new THREE.IcosahedronGeometry(1, 2), p = geo.attributes.position;
    for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k), z = p.getZ(k), nn = .75 + fbm(x * 2 + i, z * 2, 3) * .6; p.setXYZ(k, x * nn, Math.max(-.2, y) * nn * (.55 + hash(i, 1) * .5), z * nn); }
    geo.computeVertexNormals();
    const mm = new THREE.Mesh(geo, rockMat); mm.scale.set(s * (1.4 + hash(i, 4)), s, s); mm.position.set(Math.cos(a) * rr, -8, -150 + Math.sin(a) * rr); scene.add(mm);
  }
  /* شجيرات */
  const bush = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.7, 1), new THREE.MeshStandardMaterial({ color: 0x7a7440, roughness: 1, flatShading: true }), 360), mm = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3();
  let nb = 0;
  for (let i = 0; nb < 360 && i < 5000; i++) {
    const x = (hash(i, 41) - .5) * 700, z = -150 + (hash(i, 42) - .5) * 800, [d] = nearRoad(x, z);
    if (d < 7 || Math.hypot(x - POND.x, z - POND.z) < 12) continue;
    const s = .45 + hash(i, 43) * 1.2; sc.set(s * 1.3, s * .7, s * 1.1); q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), hash(i, 44) * 6);
    mm.compose(new THREE.Vector3(x, hgt(x, z) + s * .22, z), q, sc); bush.setMatrixAt(nb++, mm);
  }
  bush.count = nb; bush.castShadow = true; bush.receiveShadow = true; scene.add(bush);
  return m;
}
function well(grp) {
  const stone = new THREE.MeshStandardMaterial({ color: 0x9c8466, roughness: 1, flatShading: true });
  const wall = mesh(new THREE.LatheGeometry([new THREE.Vector2(.68, 0), new THREE.Vector2(.98, 0), new THREE.Vector2(.95, .78), new THREE.Vector2(.68, .78)], 14), stone); grp.add(wall);
  const w = new THREE.Mesh(new THREE.CircleGeometry(.68, 20).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x15343c, roughness: .1, metalness: .3 })); w.position.y = .5; grp.add(w);
  [-1, 1].forEach(s => { const p = mesh(new THREE.CylinderGeometry(.06, .07, 1.9, 6), CM.wood); p.position.set(0, .95, .85 * s); grp.add(p); });
  const bar = mesh(new THREE.CylinderGeometry(.05, .05, 1.85, 6), CM.wood); bar.rotation.x = Math.PI / 2; bar.position.y = 1.82; grp.add(bar);
  const rope = mesh(new THREE.CylinderGeometry(.012, .012, .9, 4), CM.rope); rope.position.y = 1.37; grp.add(rope);
  const b = mesh(new THREE.CylinderGeometry(.16, .12, .24, 10), CM.wood); b.position.y = .85; grp.add(b);
}
function tent(grp, s) {
  const wool = new THREE.MeshStandardMaterial({ color: 0x2b2420, roughness: 1, side: THREE.DoubleSide });
  const g = new THREE.PlaneGeometry(5.2 * s, 2.8 * s, 10, 3), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, -Math.abs(Math.sin(p.getX(i) / (5.2 * s) * Math.PI * 2.5)) * .22);
  g.computeVertexNormals();
  const roof = mesh(g, wool); roof.rotation.x = -Math.PI / 2 + .3; roof.position.set(0, 1.75 * s, 0); grp.add(roof);
  const back = mesh(new THREE.PlaneGeometry(5.2 * s, 1.75 * s), wool); back.position.set(0, .87 * s, -1.3 * s); grp.add(back);
  const strip = new THREE.Mesh(new THREE.PlaneGeometry(5.2 * s, .16 * s), new THREE.MeshStandardMaterial({ color: 0xd9c9a8, roughness: 1, side: THREE.DoubleSide })); strip.position.set(0, 1.2 * s, -1.29 * s); grp.add(strip);
  for (let k = -2; k <= 2; k++) { const pl = mesh(new THREE.CylinderGeometry(.05, .05, 2 * s, 6), CM.wood); pl.position.set(k * 1.2 * s, s, 1.2 * s); grp.add(pl); }
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(4.4 * s, 2.2 * s).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x8c1f24, roughness: 1 })); rug.position.y = .04; rug.receiveShadow = true; grp.add(rug);
  const pot = mesh(new THREE.SphereGeometry(.22, 10, 8), new THREE.MeshStandardMaterial({ color: 0xc9a227, metalness: .8, roughness: .3 })); pot.position.set(1.2 * s, .2, .4 * s); grp.add(pot);
}
function arch(grp, txt, bg, w) {
  w = w || 7.5;
  [-1, 1].forEach(s => { const p = mesh(new THREE.CylinderGeometry(.13, .16, 4.6, 8), CM.wood); p.position.set(0, 2.3, w / 2 * s); grp.add(p); });
  const sm = new THREE.MeshStandardMaterial({ map: signTex(txt, bg, '#fff', 1024, 160, 104), roughness: .7 });
  /* اللوحة تنقرى من قدام ومن ورا */
  const b = mesh(new THREE.BoxGeometry(.12, 1.1, w + .4), [sm, sm, CM.wood, CM.wood, CM.wood, CM.wood]); b.position.y = 4.3; grp.add(b);
  return b;
}
function palm(scene, x, z, h, lean, seed) {
  const y = hgt(x, z), grp = new THREE.Group(); grp.position.set(x, y - .1, z); grp.rotation.y = hash(seed, 3) * 6.28; scene.add(grp);
  const pts = [[0, 0], [lean * .3, h * .35], [lean * .7, h * .7], [lean, h]];
  const bt = barkTex(); bt.repeat.set(1, h * 1.6);
  const trunk = mesh(taper(pts, .3, .17, 14, 9), new THREE.MeshStandardMaterial({ map: bt, roughness: .95 })); grp.add(trunk);
  const top = new THREE.Group(); top.position.set(lean, h, 0); grp.add(top);
  const lm = new THREE.MeshStandardMaterial({ map: R.leaf, alphaTest: .45, side: THREE.DoubleSide, roughness: .85 });
  const n = 11;
  for (let k = 0; k < n; k++) {
    const L = 3.2 + hash(seed, k) * .9, g = new THREE.PlaneGeometry(L, .75, 10, 1); g.translate(L / 2, 0, 0);
    const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const xx = p.getX(i); p.setY(i, -xx * xx * (.07 + hash(seed, k + 9) * .04)); }
    g.rotateX(Math.PI / 2); g.computeVertexNormals();
    const f = new THREE.Mesh(g, lm); f.castShadow = true; f.rotation.y = k / n * Math.PI * 2 + hash(seed, k + 20) * .3; f.rotation.z = .35 + hash(seed, k + 30) * .35; top.add(f);
  }
  const dm = new THREE.MeshStandardMaterial({ color: 0xc0601c, roughness: .6 });
  for (let k = 0; k < 3; k++) { const d = mesh(new THREE.SphereGeometry(.28, 8, 6), dm); const a = k * 2.1; d.position.set(Math.cos(a) * .35, -.45, Math.sin(a) * .35); d.scale.set(1, 1.5, 1); top.add(d); }
  return top;
}
function buildStations(len, sp) {
  if (R.stations) { R.scene.remove(R.stations); }
  const grp = new THREE.Group(); R.scene.add(grp); R.stations = grp; R.stars = []; R.chevs = [];
  for (let i = 0; i <= len; i++) {
    const kind = sp[i] || '', end = i === len, P = pose(frac(i, len), 0);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(end ? 2.6 : 1.9, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: discTex(i, kind, end), roughness: .8, transparent: true, polygonOffset: true, polygonOffsetFactor: -4 }));
    disc.position.set(P.x, P.y + .08, P.z); disc.rotation.y = P.yaw - Math.PI / 2; disc.receiveShadow = true; grp.add(disc);
    const side = i % 2 ? 1 : -1, sx = P.x - P.t.z * 6.2 * side, sz = P.z + P.t.x * 6.2 * side;
    const prop = new THREE.Group(); prop.position.set(sx, hgt(sx, sz), sz); prop.rotation.y = P.yaw + (side > 0 ? Math.PI : 0); grp.add(prop);
    if (i === 0) { const a = new THREE.Group(); a.position.set(P.x, P.y, P.z); a.rotation.y = P.yaw; grp.add(a); arch(a, 'بداية الرحلة', '#8a3b12'); continue; }
    if (end) { const a = new THREE.Group(); const Q = pose(frac(i, len) - 4 / LEN_ALL, 0); a.position.set(Q.x, Q.y, Q.z); a.rotation.y = Q.yaw; grp.add(a); arch(a, 'الواحة', '#146a48', 9); continue; }
    if (kind === 'gold') {
      const s = mesh(starGeo(.95, .42, .22), CM.gold, false); s.position.set(P.x, P.y + 3.4, P.z); grp.add(s);
      const beamTex = cnv(4, 64, (g) => { const r = g.createLinearGradient(0, 0, 0, 64); r.addColorStop(0, 'rgba(255,210,80,0)'); r.addColorStop(1, 'rgba(255,210,80,1)'); g.fillStyle = r; g.fillRect(0, 0, 4, 64); });
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(.8, 1.1, 5, 28, 1, true), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(beamTex), transparent: true, opacity: .2, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); beam.position.set(P.x, P.y + 2.5, P.z); grp.add(beam);
      const lt = new THREE.PointLight(0xffc040, 6, 12, 1.6); lt.position.set(P.x, P.y + 3, P.z); grp.add(lt);
      R.stars.push({ m: s, y: P.y + 3.4, ph: i });
      well(prop);
    } else if (kind === 'boost') {
      const a = new THREE.Group(); a.position.set(P.x, P.y, P.z); a.rotation.y = P.yaw; grp.add(a);
      const b = arch(a, 'دفعة +٢', '#0d7f86', 6.4); b.position.y = 4.1;
      const ct = chevStripTex(); ct.repeat.set(1, 2);
      const strip = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 9).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: ct, color: 0x6ff5ee, transparent: true, opacity: .75, blending: THREE.AdditiveBlending, depthWrite: false }));
      const Q = pose(frac(i, len) + 5.5 / LEN_ALL, 0); strip.position.set(Q.x, Q.y + .12, Q.z); strip.rotation.y = Q.yaw - Math.PI / 2; grp.add(strip);
      R.chevs.push(ct);
      tent(prop, .9);
    } else if (i % 2) well(prop); else tent(prop, .75);
  }
}
function buildOasis(scene) {
  const water = new THREE.Mesh(new THREE.CircleGeometry(8.6, 48).rotateX(-Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: 0x1d7d8c, roughness: .06, metalness: .05, clearcoat: 1, envMapIntensity: 1.3, normalMap: rippleTex(), normalScale: new THREE.Vector2(.35, .35), transparent: true, opacity: .92 }));
  water.position.set(POND.x, OY - .55, POND.z); water.receiveShadow = true; scene.add(water);
  water.material.normalMap.repeat.set(3, 3);
  const tops = [];
  for (let k = 0; k < 11; k++) {
    const a = k / 11 * Math.PI * 2 + hash(k, 5) * .4, r = 10.5 + hash(k, 6) * 6, x = POND.x + Math.cos(a) * r, z = POND.z + Math.sin(a) * r;
    if (nearRoad(x, z)[0] < 4) continue;
    tops.push(palm(scene, x, z, 6 + hash(k, 7) * 4, (hash(k, 8) - .5) * 1.8, k));
  }
  [[-14, -10], [-18, 6], [20, -16], [-10, 20]].forEach((o, k) => tops.push(palm(scene, OASIS.x + o[0], OASIS.z + o[1], 7 + k, .6, 40 + k)));
  /* عشب */
  const grass = new THREE.InstancedMesh(new THREE.ConeGeometry(.12, .7, 4), new THREE.MeshStandardMaterial({ color: 0x5e7a2a, roughness: 1 }), 500), mm = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3();
  let n = 0;
  for (let i = 0; n < 500 && i < 3000; i++) { const a = hash(i, 51) * 6.28, r = 8.8 + hash(i, 52) * 12, x = POND.x + Math.cos(a) * r, z = POND.z + Math.sin(a) * r; if (nearRoad(x, z)[0] < 3) continue; const s = .6 + hash(i, 53) * .9; sc.set(s, s, s); q.setFromEuler(new THREE.Euler((hash(i, 54) - .5) * .4, 0, (hash(i, 55) - .5) * .4)); mm.compose(new THREE.Vector3(x, hgt(x, z) + .3 * s, z), q, sc); grass.setMatrixAt(n++, mm); }
  grass.count = n; scene.add(grass);
  return { water, tops };
}

/* ========== المحرك ========== */
function mount(host) {
  if (R) { if (R.host !== host) { host.appendChild(R.renderer.domElement); host.appendChild(R.labels); R.host = host; } R.paused = false; return R; }
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .54;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  host.appendChild(renderer.domElement);
  const labels = el('div', 'nj3l', host);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(50, 1, .3, 5000);
  camelMats(); initRoad();
  R = { host, renderer, labels, scene, camera, camels: [], state: null, t: 0, last: performance.now(), paused: false, leaf: leafTex(), camPos: new THREE.Vector3(80, 70, 90), camLook: new THREE.Vector3(0, 0, -140), moving: -1, celebrate: 0, len: 0, spKey: '' };
  const sky = new Sky(); sky.scale.setScalar(4500); scene.add(sky);
  const su = sky.material.uniforms; su.turbidity.value = 5; su.rayleigh.value = 1.4; su.mieCoefficient.value = .005; su.mieDirectionalG.value = .86;
  const sp = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - 21), THREE.MathUtils.degToRad(235)); su.sunPosition.value.copy(sp);
  const hemi = new THREE.HemisphereLight(0xa9c8ef, 0x9a6a40, .5); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffd9a8, 2.3); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -38, right: 38, top: 38, bottom: -38, near: 1, far: 400 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .03;
  scene.add(sun, sun.target); R.sun = sun; R.sunDir = sp;
  scene.fog = new THREE.FogExp2(0xd6b98f, .0021);
  const pm = new THREE.PMREMGenerator(renderer), es = new THREE.Scene(), s2 = new Sky(); s2.scale.setScalar(1000); Object.keys(su).forEach(k => { if (s2.material.uniforms[k]) s2.material.uniforms[k].value = su[k].value; }); es.add(s2);
  scene.environment = pm.fromScene(es, 0).texture;
  buildTerrain(scene); R.oasis = buildOasis(scene);
  R.dust = particles(scene, 600, 900, 0xcaa47a, .45); R.conf = [0xff4d4d, 0xffd34d, 0x43e3dc, 0x7bd35a, 0xff8a2a].map(c => particles(scene, 160, 260, c, 1)); R.spark = particles(scene, 300, 320, 0xffd34d, 1);
  const ro = new ResizeObserver(() => resize()); ro.observe(host); R.ro = ro; resize();
  renderer.domElement.addEventListener('pointerdown', () => { try { audioInit(); } catch (e) { } });
  const loop = () => { R.raf = requestAnimationFrame(loop); if (R.paused || document.hidden) { R.last = performance.now(); return; } const now = performance.now(), dt = Math.min(.1, (now - R.last) / 1000); R.last = now; R.t += dt; frame(dt); };
  loop();
  return R;
}
function resize() { if (!R) return; const w = R.host.clientWidth || innerWidth, h = R.host.clientHeight || innerHeight; R.renderer.setSize(w, h, false); R.renderer.domElement.style.width = '100%'; R.renderer.domElement.style.height = '100%'; R.camera.aspect = w / h; R.camera.fov = w / h < .8 ? 62 : 50; R.camera.updateProjectionMatrix(); }
function syncCamels() {
  const S = R.state, T = S.teams, len = S.len;
  while (R.camels.length > T.length) { const c = R.camels.pop(); R.scene.remove(c.obj); c.lab.remove(); }
  T.forEach((tm, i) => {
    let c = R.camels[i];
    if (!c || c.col !== tm.col || c.num !== i + 1) {
      if (c) { R.scene.remove(c.obj); c.lab.remove(); }
      const obj = makeCamel(tm.col, i + 1, i % 3 === 2); R.scene.add(obj);
      c = R.camels[i] = { obj, col: tm.col, num: i + 1, df: tm.pos, tf: tm.pos, lane: 0, along: 0, lab: el('div', 'nj3lab', R.labels), gold: !!tm.gold, walkT: 0 };
    }
    if (tm.pos > c.tf + 1e-6 && S.mode === 'race') { R.moving = i; try { sfx('ok'); } catch (e) { } }
    if (tm.pos < c.tf - 1e-6) c.df = tm.pos; /* رحلة جديدة */
    c.tf = tm.pos;
    if (tm.gold && !c.gold && c.df >= c.tf - .01) { burstStar(c); }
    c.gold = !!tm.gold;
    c.lab.innerHTML = '<b style="--c:' + tm.col + '">' + ESC(tm.name) + '</b><span>' + (tm.pos >= len ? '🏁 في الواحة' : tm.pos ? 'المحطة ' + AR(tm.pos) : 'البداية') + (tm.gold ? ' · ⭐' : '') + '</span>';
    c.lab.classList.toggle('cur', S.mode === 'race' && S.focus === i);
  });
  /* توزيع الجمال اللي في نفس المحطة على عرض الطريق */
  const at = {};
  T.forEach((tm, i) => { (at[tm.pos] = at[tm.pos] || []).push(i); });
  Object.keys(at).forEach(k => { const l = at[k], n = l.length; l.forEach((i, j) => { const c = R.camels[i]; c.laneT = n > 1 ? (j - (n - 1) / 2) * 1.9 : 0; c.alongT = n > 2 ? (j % 2 ? -1.4 : .6) : 0; }); });
}
function burstStar(c) { const p = c.obj.position; R.spark.emit(p.x, p.y + 3, p.z, 0, 2.5, 0, 5, 60, 1.4); try { sfx('buy'); } catch (e) { } }
function setState(s) {
  if (!R) return;
  const prev = R.state; R.state = s;
  const spKey = s.len + JSON.stringify(s.sp || {});
  if (spKey !== R.spKey) { R.spKey = spKey; R.len = s.len; buildStations(s.len, s.sp || {}); }
  syncCamels();
  if (s.mode === 'end' && (!prev || prev.mode !== 'end')) { R.celebrate = 6; R.endT = R.t; }
  if (s.mode !== 'end') R.celebrate = 0;
  if (s.mode === 'title' && (!prev || prev.mode !== 'title')) R.camels.forEach(c => { c.df = c.tf; });
}
const V = new THREE.Vector3(), L = new THREE.Vector3();
function frame(dt) {
  const S = R.state, t = R.t; if (!S) { R.renderer.render(R.scene, R.camera); return; }
  const len = S.len || 20;
  let mover = -1;
  R.camels.forEach((c, i) => {
    const diff = c.tf - c.df; let sp = 0;
    if (diff > .001) { sp = Math.min(1.5, .55 + diff * .5); const was = Math.floor(c.df + 1e-6); c.df = Math.min(c.tf, c.df + sp * dt); const now = Math.floor(c.df + 1e-6); if (now > was) { try { sfx('tick'); } catch (e) { } if (S.sp && S.sp[now] === 'boost' && now < len) R.spark.emit(c.obj.position.x, c.obj.position.y + 1, c.obj.position.z, 0, 2, 0, 6, 50, 1); } mover = i; if (c.df >= c.tf && c.gold) burstStar(c); }
    c.lane += ((c.laneT || 0) - c.lane) * Math.min(1, dt * 2.5); c.along += ((c.alongT || 0) - c.along) * Math.min(1, dt * 2.5);
    const u = frac(c.df, len) + c.along / LEN_ALL, P = pose(u, c.lane);
    const o = c.obj; o.position.set(P.x, P.y, P.z);
    /* الفائز يكمل من المحطة الأخيرة لين يشرب من البركة */
    const atPond = S.mode === 'end' && i === S.win && c.df >= len - .01;
    c.ox = atPond ? Math.min(1, (c.ox || 0) + dt * .45) : 0;
    if (c.ox > 0) { const e = c.ox * c.ox * (3 - 2 * c.ox), dx = P.x - POND.x, dz = P.z - POND.z, dl = Math.hypot(dx, dz) || 1, tx = POND.x + dx / dl * 10.6, tz = POND.z + dz / dl * 10.6, x = P.x + (tx - P.x) * e, z = P.z + (tz - P.z) * e; o.position.set(x, hgt(x, z), z); if (c.ox < 1) sp = Math.max(sp, .8); }
    const ahead = pose(u + 1.2 / LEN_ALL, c.lane), back = pose(u - 1.2 / LEN_ALL, c.lane);
    let yaw = P.yaw; if (S.mode === 'end' && c.df >= len - .01) yaw = Math.atan2(-(POND.z - P.z), POND.x - P.x);
    const cy = o.rotation.y; let dy = yaw - cy; while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
    o.rotation.set(0, cy + dy * Math.min(1, dt * 4), Math.atan2(ahead.y - back.y, 2.4) * .8, 'YZX');
    o.userData.gstar.visible = c.gold; o.userData.ring.visible = S.mode === 'race' && S.focus === i && mover < 0;
    animCamel(o, dt, sp, t + i);
    if (sp > 0 && Math.random() < dt * 14) R.dust.emit(P.x - P.t.x * .8, P.y + .15, P.z - P.t.z * .8, -P.t.x * .5, .5, -P.t.z * .5, 1.2, 3, 1.4);
  });
  if (mover < 0) R.moving = -1;
  R.stars && R.stars.forEach(s => { s.m.rotation.y += dt * 1.6; s.m.position.y = s.y + Math.sin(t * 2 + s.ph) * .18; });
  R.chevs && R.chevs.forEach(c => { c.offset.y -= dt * .9; });
  if (R.oasis) { R.oasis.water.material.normalMap.offset.set(t * .015, t * .01); R.oasis.tops.forEach((p, k) => { p.rotation.z = Math.sin(t * .8 + k) * .03; p.rotation.x = Math.sin(t * .6 + k * 2) * .02; }); }
  /* احتفال */
  if (S.mode === 'end' && S.win >= 0 && R.camels[S.win]) { const p = R.camels[S.win].obj.position; if (Math.random() < dt * 6) { R.conf[(Math.random() * R.conf.length) | 0].emit(p.x + (Math.random() - .5) * 4, p.y + 5, p.z + (Math.random() - .5) * 4, 0, 3, 0, 6, 25, 2.2); } }
  R.dust.step(dt); R.conf.forEach(c => c.step(dt)); R.spark.step(dt);
  camFrame(dt, len);
  const tg = R.camLook; R.sun.position.set(tg.x + R.sunDir.x * 150, tg.y + R.sunDir.y * 150, tg.z + R.sunDir.z * 150); R.sun.target.position.copy(tg);
  R.renderer.render(R.scene, R.camera);
  /* الأسماء فوق الجمال */
  const w = R.host.clientWidth || innerWidth, h = R.host.clientHeight || innerHeight;
  R.camels.forEach(c => {
    V.copy(c.obj.position); V.y += 4.2; V.project(R.camera);
    const vis = V.z < 1 && Math.abs(V.x) < 1.15 && Math.abs(V.y) < 1.15, d = R.camera.position.distanceTo(c.obj.position);
    c.lab.style.opacity = vis ? (d > 120 ? 0 : d > 60 ? .7 : 1) : 0;
    c.lab.style.transform = 'translate(' + ((V.x * .5 + .5) * w) + 'px,' + ((-V.y * .5 + .5) * h) + 'px) translate(-50%,-100%) scale(' + Math.max(.7, Math.min(1.1, 30 / d)) + ')';
  });
}
function camFrame(dt, len) {
  const S = R.state, cam = R.camera, t = R.t;
  let pos = V, look = L, k = 2.2;
  if (S.dbg && R.camels[S.dbg.i]) { const o = R.camels[S.dbg.i].obj.position, a = S.dbg.a; pos.set(o.x + Math.cos(a) * S.dbg.d, o.y + S.dbg.h, o.z + Math.sin(a) * S.dbg.d); look.set(o.x, o.y + 1.4, o.z); R.camPos.copy(pos); R.camLook.copy(look); }
  else if (S.mode === 'title') {
    const a = t * .06, c = pose(frac(len * .35, len), 0);
    pos.set(c.x + Math.cos(a) * 120, c.y + 70, c.z + Math.sin(a) * 120); look.set(c.x, c.y, c.z - 20); k = 1.2;
  } else if (S.mode === 'end' && !(R.camels[S.win] && R.camels[S.win].df < R.camels[S.win].tf - .02)) {
    /* الكاميرا من جهة البركة: الماء قدام، والفائز وقوس الواحة وراه */
    const w = R.camels[S.win] ? R.camels[S.win].obj.position : OASIS, a = Math.atan2(POND.z - w.z, POND.x - w.x) + Math.sin(t * .22) * .6;
    const po = R.camera.aspect < .8, rr = po ? 17 : 14, hh = po ? 9.5 : 6;
    pos.set(w.x + Math.cos(a) * rr, w.y + hh, w.z + Math.sin(a) * rr); look.set(w.x, w.y + (po ? -3.2 : 1.2), w.z);
    const gy = hgt(pos.x, pos.z) + 2; if (pos.y < gy) pos.y = gy; k = 1.6;
  } else {
    const i = S.mode === 'end' ? S.win : R.moving >= 0 ? R.moving : S.focus, c = R.camels[i] || R.camels[0]; if (!c) return;
    const u = frac(c.df, len), P = pose(u, c.lane), fw = P.t, sd = new THREE.Vector3(-fw.z, 0, fw.x), portrait = R.camera.aspect < .8;
    const back = portrait ? 18 : 15, up = portrait ? 11 : 8.5;
    pos.set(P.x - fw.x * back + sd.x * 5, P.y + up, P.z - fw.z * back + sd.z * 5);
    const ah = pose(u + 3 / LEN_ALL, c.lane); look.set(ah.x, ah.y + 1, ah.z);
    const gy = hgt(pos.x, pos.z) + 2.5; if (pos.y < gy) pos.y = gy;
    k = R.moving >= 0 ? 2.8 : 2;
  }
  const f = 1 - Math.exp(-dt * k);
  R.camPos.lerp(pos, f); R.camLook.lerp(look, f);
  cam.position.copy(R.camPos); cam.lookAt(R.camLook);
}
function unmount() { if (!R) return; R.paused = true; }
window.RH3D = { mount, setState, unmount, sfx: n => { try { sfx(n); } catch (e) { } }, mute: audioMute, muted: audioMuted };
