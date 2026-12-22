/* رحلة القافلة ثلاثية الأبعاد: جمال الفرق تمشي على طريق القوافل في صحراء إنجاد لين توصل الواحة.
   ينبني مع إنجاد في نفس الملف (src/enjad3d.js) عشان يشاركون three والصحراء، ويشتغل بـ window.RH3D */
import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { duneH, fbm, hash, sstep, cnv, sandTex, dotTex, signTex, particles, nafud, nafudShader, smoothIco, WIND, saduBand, bannerTex, woolTex } from './main.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { audioInit, caravanFrame, sfx, audioMute, audioMuted } from './audio.js';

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
const dh = (x, z) => nafud(x + OX, z + OZ) * .8;
const CUTL = 9; /* بعد مسار الكثبان عن طريق الآبار */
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
  if (i >= 0) { const w = sstep(20, 6, d); h = h * (1 - w) + (RY[i] - d * d * .0015) * w;
    /* عرق الرمل اللي يمشي عليه طريق الكثبان، يمين طريق الآبار */
    const s = (x - RP[i].x) * -RT[i].z + (z - RP[i].z) * RT[i].x, u = i / RN, e = sstep(U0 + .02, U0 + .07, u) * sstep(U1 - .06, U1 - .12, u); if (s > 3 && e > 0) h += Math.exp(-(((s - CUTL) / 2.9) ** 2)) * (1.1 + Math.sin(i * .045) * .8) * e; }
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
  /* بساط مدوّر: حافة سدو ونص بلون المحطة */
  const c = cnv(512, 512, (g) => {
    const mid = kind === 'gold' ? '#f2a93b' : kind === 'boost' ? '#c8432b' : kind === 'mkt' ? '#8c1f24' : kind === 'sur' ? '#4a3a86' : end ? '#1f7a5d' : '#f0dfc0', ink = kind && kind !== 'gold' || end ? '#fff6e4' : '#2a1a4b';
    g.translate(256, 256); const disc = (R9, col) => { g.fillStyle = col; g.beginPath(); g.arc(0, 0, R9, 0, 7); g.fill(); };
    disc(250, '#1b1a4b'); disc(238, '#f4e6cf');
    const n = 32; for (let k = 0; k < n; k++) { g.save(); g.rotate(k / n * 6.2832); g.fillStyle = k % 2 ? '#c8432b' : '#1b1a4b'; g.beginPath(); g.moveTo(-22, -236); g.lineTo(22, -236); g.lineTo(0, -194); g.fill(); g.fillStyle = '#f2a93b'; g.beginPath(); g.arc(23, -201, 5, 0, 7); g.fill(); g.restore(); }
    disc(188, '#f2a93b'); disc(180, '#1b1a4b'); disc(170, mid);
    g.strokeStyle = 'rgba(255,255,255,.14)'; g.lineWidth = 2; for (let y = -170; y < 170; y += 7) { const w = Math.sqrt(170 * 170 - y * y); g.beginPath(); g.moveTo(-w, y); g.lineTo(w, y); g.stroke(); }
    g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; const T = (t, f, y) => { g.font = '400 ' + f + 'px Lalezar,' + FONT; g.fillText(t, 0, y); };
    if (kind === 'gold') { star2D(g, 0, -26, 92, 40); g.fillStyle = '#fff6cf'; g.fill(); g.lineWidth = 7; g.strokeStyle = '#8a4a00'; g.stroke(); g.fillStyle = '#4a2600'; T('مضاعفة', 56, 106); }
    else if (kind === 'boost') { [-60, 0, 60].forEach(dx => { chev2D(g, 18 + dx, -30, 40); g.fill(); }); T('دفعة +٢', 66, 92); }
    else if (kind === 'mkt') T('سوق', 150, 12); else if (kind === 'sur') T('؟', 230, 16);
    else if (end) T('الواحة', 116, 10); else T(i ? AR(i) : 'البداية', i ? 190 : 96, 14);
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
  /* البضاعة: ثلاث حمول على الجنبين وورا */
  const cargo = new THREE.Group(); saddle.add(cargo);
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
  root.userData = { body, neck, head, tail, legs, flag, fp, f0, gstar, ring, cargo, phase: Math.random() * 6 };
  return root;
}
const GM = {};
function goodUnit(k, seed) {
  if (!GM.jute) { const M = (c, r) => new THREE.MeshStandardMaterial({ color: c, roughness: r || .95 }); Object.assign(GM, { jute: M(0xb98d55), date: M(0x5a2a14, .45), rim: M(0x8f6432), spice: [M(0xc23a1a), M(0xe5a21c), M(0x9a4f1c)], cloth: [M(0x1b1a4b), M(0xc8432b), M(0xf2a93b), M(0x1f7a6d)], white: M(0xf4e6cf) }); }
  const g = new THREE.Group();
  if (k === 0) { g.add(mesh(new THREE.CylinderGeometry(.3, .22, .42, 16), GM.jute)); const rm = mesh(new THREE.TorusGeometry(.3, .035, 8, 20).rotateX(Math.PI / 2), GM.rim); rm.position.y = .21; g.add(rm); [-.1, .04].forEach(y => { const b = mesh(new THREE.TorusGeometry(.262 + y * .1, .016, 6, 20).rotateX(Math.PI / 2), GM.rim); b.position.y = y; g.add(b); }); for (let i = 0; i < 16; i++) { const a = i * 2.4, q = Math.sqrt(i / 16) * .24, d = blob(GM.date, .07, .045, .045, Math.cos(a) * q, .24 + (.24 - q) * .35, Math.sin(a) * q, 8); d.rotation.y = a * 3; g.add(d); } }
  else if (k === 1) { g.add(blob(GM.jute, .28, .27, .25, 0, 0, 0, 16)); const cf = mesh(new THREE.CylinderGeometry(.24, .2, .14, 16, 1, true), GM.jute); cf.material.side = THREE.DoubleSide; cf.position.y = .22; g.add(cf); const cn = mesh(new THREE.ConeGeometry(.21, .24, 18), GM.spice[seed % 3]); cn.position.y = .33; g.add(cn); }
  else { for (let i = 0; i < 3; i++) { const rl = mesh(new THREE.CylinderGeometry(.125, .125, .72, 14).rotateZ(Math.PI / 2), GM.cloth[(i + seed) % 4]); rl.position.set(0, i === 2 ? .12 : -.1, i === 2 ? 0 : i ? .13 : -.13); g.add(rl); [-.2, .2].forEach(x => { const st = mesh(new THREE.CylinderGeometry(.129, .129, .05, 14).rotateZ(Math.PI / 2), GM.white); st.position.copy(rl.position); st.position.x = x; g.add(st); }); } }
  return g;
}
function setCargo(o, k, l) { const u = o.userData, key = k + ':' + l; if (u.ck === key) return; u.ck = key; u.cargo.clear(); [[.02, -.5, .74], [.02, -.5, -.74], [-.72, -.1, 0]].slice(0, l).forEach((p, i) => { const g = goodUnit(k, i); g.position.set(...p); u.cargo.add(g); }); }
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
/* حزمة عشب: شفرات رفيعة مايلة */
function tuft(n, h, sp) { const b = []; for (let k = 0; k < n; k++) { const c = new THREE.ConeGeometry(.04, h * (.8 + hash(k, 1) * .8), 3); c.translate(0, h * .5, 0); c.rotateZ((hash(k, 2) - .5) * 1.4 * sp); c.rotateY(k * 2.4); c.translate((hash(k, 3) - .5) * .4, 0, (hash(k, 4) - .5) * .4); b.push(c); } return mergeGeometries(b); }
function buildTerrain(scene) {
  const SZ = 1500, SEG = 360, g = new THREE.PlaneGeometry(SZ, SZ, SEG, SEG); g.rotateX(-Math.PI / 2);
  { /* نقاط أكثر حول الطريق والواحة، وأقل عند الأفق */ const p = g.attributes.position, u = g.attributes.uv, w = t => t * (.3 + .7 * t * t); for (let i = 0; i < p.count; i++) { const x = w(p.getX(i) / SZ * 2) * SZ / 2, z = w(p.getZ(i) / SZ * 2) * SZ / 2; p.setX(i, x); p.setZ(i, z - 105); u.setXY(i, x / SZ, z / SZ); } }
  const pos = g.attributes.position; for (let i = 0; i < pos.count; i++) pos.setY(i, hgt(pos.getX(i), pos.getZ(i)));
  g.computeVertexNormals();
  const nrm = g.attributes.normal, col = new Float32Array(pos.count * 3), cA = new THREE.Color(0xc4743c), cB = new THREE.Color(0xe39f5c), cC = new THREE.Color(0x9c5429), cT = new THREE.Color(0xa8723f), cG = new THREE.Color(0x6f7d33), cW = new THREE.Color(0x8a6a44), tmp = new THREE.Color();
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
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .97, metalness: 0, normalMap: st, normalScale: new THREE.Vector2(.5, .5), envMapIntensity: .45 }));
  R.SU = { uT: { value: 0 }, uWind: { value: 1 }, uGl: { value: 1 } }; nafudShader(m.material, R.SU);
  m.receiveShadow = true; m.castShadow = true; scene.add(m);
  /* الطريق */
  const rp = [], ruv = [], idx = [], half = 2.3; let acc = 0, n = 0;
  for (let i = Math.max(0, Math.floor(U0 * RN) - 30); i <= RN; i++) {
    const p = RP[i], t = RT[i]; if (n) acc += p.distanceTo(RP[i - 1]);
    [-1, 1].forEach(s => { const x = p.x - t.z * half * s, z = p.z + t.x * half * s; rp.push(x, hgt(x, z) + .06, z); ruv.push(s < 0 ? 0 : 1, acc / 7); });
    if (n) { const a = (n - 1) * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } n++;
  }
  /* طريق الكثبان: أثر أخف على عرق الرمل، وعليه أوتاد براية حمرا */
  { const cp = [], cu = [], ci = []; let a2 = 0, m2 = 0; const i0 = Math.floor((U0 + .02) * RN), i1 = Math.floor((U1 - .05) * RN);
    for (let i = i0; i <= i1; i++) { const p = RP[i], t = RT[i], o = CUTL * sstep(i0, i0 + 45, i) * sstep(i1, i1 - 45, i); if (m2) a2 += p.distanceTo(RP[i - 1]); [-1, 1].forEach(q => { const w = o + q * 1.3, x = p.x - t.z * w, z = p.z + t.x * w; cp.push(x, hgt(x, z) + .07, z); cu.push(q < 0 ? 0 : 1, a2 / 7); }); if (m2) { const a = (m2 - 1) * 2; ci.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } m2++; }
    const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.Float32BufferAttribute(cp, 3)); cg.setAttribute('uv', new THREE.Float32BufferAttribute(cu, 2)); cg.setIndex(ci); cg.computeVertexNormals();
    R.cutG = new THREE.Group(); scene.add(R.cutG); const cr = new THREE.Mesh(cg, new THREE.MeshStandardMaterial({ map: roadTex(), transparent: true, opacity: .75, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 })); cr.receiveShadow = true; R.cutG.add(cr);
    const fm = new THREE.MeshStandardMaterial({ color: 0xc8432b, roughness: .9, side: THREE.DoubleSide }), fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, .34, 0, .52, .17, 0], 3)); fg.computeVertexNormals();
    for (let i = i0 + 50; i < i1 - 40; i += 42) { const p = RP[i], t = RT[i], w = CUTL + 1.9, x = p.x - t.z * w, z = p.z + t.x * w, y = hgt(x, z), po = mesh(new THREE.CylinderGeometry(.03, .04, 1.7, 6), CM.wood); po.position.set(x, y + .8, z); R.cutG.add(po); const f = mesh(fg, fm); f.position.set(x, y + 1.25, z); f.rotation.y = -Math.atan2(WIND[1], WIND[0]); R.cutG.add(f); } }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(rp, 3)); rg.setAttribute('uv', new THREE.Float32BufferAttribute(ruv, 2)); rg.setIndex(idx); rg.computeVertexNormals();
  const road = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ map: roadTex(), transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 })); road.receiveShadow = true; scene.add(road);
  /* حجارة على طرفي الطريق */
  const stG = smoothIco(2).scale(.16, .16, .16), stones = new THREE.InstancedMesh(stG, new THREE.MeshStandardMaterial({ color: 0xa9805a, roughness: 1, envMapIntensity: .3 }), 900), sm4 = new THREE.Matrix4(), sq = new THREE.Quaternion(), ss = new THREE.Vector3();
  let ns = 0;
  for (let i = Math.floor(U0 * RN) - 20; i <= Math.floor(U1 * RN) && ns < 898; i += 3) {
    const p = RP[i], t = RT[i];
    [-1, 1].forEach(s2 => { const off = half + .35 + hash(i, s2 + 5) * .3, x = p.x - t.z * off * s2, z = p.z + t.x * off * s2, k = .6 + hash(i, s2 + 9) * .9; ss.set(k * 1.3, k * .7, k); sq.setFromEuler(new THREE.Euler(hash(i, 2), hash(i, 3) * 6, 0)); sm4.compose(new THREE.Vector3(x, hgt(x, z) + .05, z), sq, ss); stones.setMatrixAt(ns++, sm4); });
  }
  stones.count = ns; stones.castShadow = true; stones.receiveShadow = true; scene.add(stones);
  /* جبال بعيدة */
  const rockMat = new THREE.MeshStandardMaterial({ color: 0xb5794a, roughness: 1, envMapIntensity: .25 });
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * Math.PI * 2 + hash(i, 31) * .3, rr = 620 + hash(i, 37) * 120, s = 35 + hash(i, 39) * 80;
    const geo = smoothIco(12), p = geo.attributes.position;
    for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k), z = p.getZ(k), nn = .75 + fbm(x * 2 + i, z * 2, 4) * .6; p.setXYZ(k, x * nn, Math.max(-.2, y) * nn * (.55 + hash(i, 1) * .5), z * nn); }
    geo.computeVertexNormals();
    const mm = new THREE.Mesh(geo, rockMat); mm.scale.set(s * (1.4 + hash(i, 4)), s, s); mm.position.set(Math.cos(a) * rr, -8, -150 + Math.sin(a) * rr); scene.add(mm);
  }
  /* شجيرات */
  const bush = new THREE.InstancedMesh(tuft(16, .7, 1), new THREE.MeshStandardMaterial({ color: 0x9a8f4c, roughness: 1 }), 360), mm = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3();
  let nb = 0;
  for (let i = 0; nb < 360 && i < 5000; i++) {
    const x = (hash(i, 41) - .5) * (i % 3 ? 130 : 600), z = -105 + (hash(i, 42) - .5) * (i % 3 ? 270 : 700), [d] = nearRoad(x, z);
    if (d < 7 || Math.hypot(x - POND.x, z - POND.z) < 12) continue;
    const s = .45 + hash(i, 43) * 1.2; sc.set(s * 1.3, s * .7, s * 1.1); q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), hash(i, 44) * 6);
    mm.compose(new THREE.Vector3(x, hgt(x, z) - .04, z), q, sc); bush.setMatrixAt(nb++, mm);
  }
  bush.count = nb; bush.castShadow = true; bush.receiveShadow = true; scene.add(bush);
  return m;
}
let _st; function stoneTex() { if (_st) return _st; const c = cnv(256, 128, (g, w, h) => { g.fillStyle = '#6f5a40'; g.fillRect(0, 0, w, h); for (let y = 0; y < 5; y++) for (let x = -1; x < 9; x++) { const q = 150 + Math.random() * 70 | 0; g.fillStyle = 'rgb(' + q + ',' + (q * .87 | 0) + ',' + (q * .7 | 0) + ')'; g.beginPath(); g.roundRect(x * 30 + (y % 2) * 15 + 2, y * 26 + 2, 26, 22, 6); g.fill(); } }); _st = new THREE.CanvasTexture(c); _st.wrapS = _st.wrapT = THREE.RepeatWrapping; _st.repeat.set(2, 1); _st.colorSpace = THREE.SRGBColorSpace; return _st; }
function well(grp) {
  const stone = new THREE.MeshStandardMaterial({ color: 0x9c8466, roughness: 1, map: stoneTex() });
  const wall = mesh(new THREE.LatheGeometry([new THREE.Vector2(.68, 0), new THREE.Vector2(.98, 0), new THREE.Vector2(.95, .78), new THREE.Vector2(.68, .78)], 14), stone); grp.add(wall);
  const w = new THREE.Mesh(new THREE.CircleGeometry(.68, 20).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x15343c, roughness: .1, metalness: .3 })); w.position.y = .5; grp.add(w);
  [-1, 1].forEach(s => { const p = mesh(new THREE.CylinderGeometry(.06, .07, 1.9, 6), CM.wood); p.position.set(0, .95, .85 * s); grp.add(p); });
  const bar = mesh(new THREE.CylinderGeometry(.05, .05, 1.85, 6), CM.wood); bar.rotation.x = Math.PI / 2; bar.position.y = 1.82; grp.add(bar);
  const rope = mesh(new THREE.CylinderGeometry(.012, .012, .9, 4), CM.rope); rope.position.y = 1.37; grp.add(rope);
  const b = mesh(new THREE.CylinderGeometry(.16, .12, .24, 10), CM.wood); b.position.y = .85; grp.add(b);
}
/* بيت شعر بأروقة سدو */
let _tm; function tentMats() { if (_tm) return _tm; const rug = new THREE.CanvasTexture(cnv(512, 256, (g, w, h) => { g.fillStyle = '#8c1f24'; g.fillRect(0, 0, w, h); for (let k = 0; k < 4; k++) saduBand(g, 0, 14 + k * 64, w, 34, k % 2 ? '#8c1f24' : '#f4e6cf'); })); rug.colorSpace = THREE.SRGBColorSpace; rug.anisotropy = 8;
  return _tm = { wool: new THREE.MeshStandardMaterial({ color: 0x2a2320, roughness: 1, side: THREE.DoubleSide }), wall: new THREE.MeshStandardMaterial({ map: woolTex(2), roughness: 1, side: THREE.DoubleSide }), rug: new THREE.MeshStandardMaterial({ map: rug, roughness: 1 }), rope: new THREE.MeshStandardMaterial({ color: 0xd9c9a8, roughness: 1 }), cush: [0x1b1a4b, 0xc8432b].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 1 })) }; }
function tent(grp, s) {
  const T = tentMats(), W = 7, n = 2, q = new THREE.Group(); q.scale.setScalar(s); grp.add(q);
  const g = new THREE.PlaneGeometry(W + .6, 5, 28, 12), p = g.attributes.position;
  for (let k = 0; k < p.count; k++) { const x = p.getX(k), v = p.getY(k) / 2.5, pk = Math.abs(Math.cos(x / W * Math.PI * n)); p.setZ(k, 1.9 + (1 - Math.pow(Math.abs(v), 1.4)) * (.8 + pk * .5) - .1 * Math.abs(v)); }
  g.computeVertexNormals(); g.rotateX(-Math.PI / 2); q.add(mesh(g, T.wool));
  const back = mesh(new THREE.PlaneGeometry(W, 1.95), T.wall); back.position.set(0, .97, -2.3); q.add(back);
  [-1, 1].forEach(d => { const w2 = mesh(new THREE.PlaneGeometry(4.6, 1.95).rotateY(Math.PI / 2), T.wall); w2.position.set(d * W / 2, .97, 0); q.add(w2); });
  for (let k = 0; k <= n; k++) { const x = -W / 2 + k * W / n, po = mesh(new THREE.CylinderGeometry(.05, .06, 1.95, 6), CM.wood); po.position.set(x, .97, 2.35); q.add(po); const rp = mesh(new THREE.CylinderGeometry(.015, .015, 3.1, 4), T.rope); rp.position.set(x, .95, 3.5); rp.rotation.x = -.92; q.add(rp); }
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(W - .8, 3.8).rotateX(-Math.PI / 2), T.rug); rug.position.y = .07; rug.receiveShadow = true; q.add(rug);
  for (let k = 0; k < 4; k++) { const cu = mesh(new THREE.BoxGeometry(1.2, .36, .55), T.cush[k % 2]); cu.position.set(-W / 2 + (k + .5) * W / 4, .25, -1.8); q.add(cu); }
  const pot = mesh(new THREE.LatheGeometry([[0, 0], [.16, 0], [.2, .1], [.12, .26], [.08, .34], [.13, .42], [0, .44]].map(a => new THREE.Vector2(a[0], a[1])), 16), new THREE.MeshStandardMaterial({ color: 0xc9a227, metalness: .8, roughness: .3 })); pot.position.set(1.2, .08, .6); q.add(pot);
}
/* دكان السوق: مظلة سدو وتحتها بضاعة، بدون باعة */
function stall(grp) {
  const T = tentMats(), aw = new THREE.CanvasTexture(cnv(512, 256, (g, w, h) => { for (let k = 0; k < 8; k++) { g.fillStyle = k % 2 ? '#f4e6cf' : '#c8432b'; g.fillRect(k * w / 8, 0, w / 8 + 1, h); } saduBand(g, 0, h - 52, w, 52); saduBand(g, 0, 0, w, 40); })); aw.colorSpace = THREE.SRGBColorSpace; aw.anisotropy = 8;
  const g = new THREE.PlaneGeometry(5.4, 3.4, 20, 8), p = g.attributes.position; for (let k = 0; k < p.count; k++) p.setZ(k, 2.75 - p.getY(k) * -.16 - Math.abs(Math.sin(p.getX(k) / 5.4 * Math.PI * 3)) * .1); g.computeVertexNormals(); g.rotateX(-Math.PI / 2); grp.add(mesh(g, new THREE.MeshStandardMaterial({ map: aw, roughness: 1, side: THREE.DoubleSide })));
  [[-2.6, 1.6, 2.4], [2.6, 1.6, 2.4], [-2.6, -1.6, 2.95], [2.6, -1.6, 2.95]].forEach(([x, z, h]) => { const po = mesh(new THREE.CylinderGeometry(.06, .07, h, 6), CM.wood); po.position.set(x, h / 2, z); grp.add(po); });
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(5, 3).rotateX(-Math.PI / 2), T.rug); rug.position.y = .06; rug.receiveShadow = true; grp.add(rug);
  const tb = mesh(new THREE.BoxGeometry(4.6, .12, 1.1), CM.wood); tb.position.set(0, .72, .3); grp.add(tb); [-2, 2].forEach(x => { const l = mesh(new THREE.BoxGeometry(.14, .7, .9), CM.wood); l.position.set(x, .35, .3); grp.add(l); });
  for (let k = 0; k < 6; k++) { const u = goodUnit(k % 3, k); u.position.set(-1.95 + k * .78, 1.02, .3); if (k % 3 === 2) u.rotation.y = Math.PI / 2; grp.add(u); }
  for (let k = 0; k < 5; k++) { const u = goodUnit([1, 0, 2, 1, 0][k], k + 1); u.position.set(-1.9 + k * .95, .3, -1); u.scale.setScalar(1.3); grp.add(u); }
  const sm = new THREE.MeshStandardMaterial({ color: 0xb8b8b8, map: bannerTex('سوق القوافل', '#8c1f24', 1024, 200, 100), roughness: .8 }), sg = mesh(new THREE.BoxGeometry(3.4, .68, .08), [CM.wood, CM.wood, CM.wood, CM.wood, sm, sm]); sg.position.set(0, 3.15, 1.5); grp.add(sg); [-1.4, 1.4].forEach(x => { const po = mesh(new THREE.CylinderGeometry(.05, .05, 1, 6), CM.wood); po.position.set(x, 2.8, 1.46); grp.add(po); });
}
/* محطة المفاجأة: صندوق وجرار ولوحة علامة سؤال */
function mystery(grp) {
  const bm = new THREE.MeshStandardMaterial({ map: (() => { const t = new THREE.CanvasTexture(cnv(256, 160, (g, w, h) => { g.fillStyle = '#7a4a22'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(40,20,5,.5)'; g.lineWidth = 3; for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } saduBand(g, 0, 58, w, 44); })); t.colorSpace = THREE.SRGBColorSpace; return t; })(), roughness: .85 });
  const b = mesh(new THREE.BoxGeometry(1.5, .85, .95), bm); b.position.set(-.3, .43, .3); b.rotation.y = .25; grp.add(b);
  const clay = new THREE.MeshStandardMaterial({ color: 0xb5693c, roughness: .9 }); [[1.1, .2, 1], [1.7, -.3, .75], [-1.6, -.2, .85]].forEach(([x, z, k]) => { const j2 = mesh(new THREE.LatheGeometry([[0, 0], [.22, 0], [.4, .35], [.36, .65], [.17, .85], [.22, .98]].map(a => new THREE.Vector2(a[0] * k, a[1] * k)), 18), clay); j2.position.set(x, 0, z); grp.add(j2); });
  const po = mesh(new THREE.CylinderGeometry(.06, .08, 3, 6), CM.wood); po.position.set(0, 1.5, -.8); grp.add(po);
  const sm = new THREE.MeshStandardMaterial({ color: 0xb8b8b8, map: bannerTex('؟', '#4a3a86', 256, 256, 170), roughness: .8 }), sg = mesh(new THREE.BoxGeometry(1.25, 1.25, .1), [CM.wood, CM.wood, CM.wood, CM.wood, sm, sm]); sg.position.set(0, 2.7, -.7); grp.add(sg);
}
function arch(grp, txt, bg, w) {
  w = w || 7.5;
  [-1, 1].forEach(s => { const p = mesh(new THREE.CylinderGeometry(.13, .18, 5.5, 8), CM.wood); p.position.set(0, 2.75, w / 2 * s); grp.add(p); });
  const sm = new THREE.MeshStandardMaterial({ color: 0xb4b4b4, map: bannerTex(txt, bg, 1280, 192, 112), roughness: .8 });
  /* اللوحة تنقرى من قدام ومن ورا */
  R.arches.push(grp);
  const b = mesh(new THREE.BoxGeometry(.12, 1.1, w + .4), [sm, sm, CM.wood, CM.wood, CM.wood, CM.wood]); b.position.y = 5; grp.add(b);
  return b;
}
function palm(scene, x, z, h, lean, seed) {
  const y = hgt(x, z), grp = new THREE.Group(); grp.position.set(x, y - .1, z); grp.rotation.y = hash(seed, 3) * 6.28; scene.add(grp);
  const pts = [[0, 0], [lean * .3, h * .35], [lean * .7, h * .7], [lean, h]];
  const bt = barkTex(); bt.repeat.set(1, h * 1.6);
  const trunk = mesh(taper(pts, .3, .17, 14, 9), new THREE.MeshStandardMaterial({ map: bt, roughness: .95 })); grp.add(trunk);
  const top = new THREE.Group(); top.position.set(lean, h, 0); grp.add(top);
  const lm = new THREE.MeshStandardMaterial({ map: R.leaf, alphaTest: .45, side: THREE.DoubleSide, roughness: .85 });
  const n = 20;
  for (let k = 0; k < n; k++) {
    const L = 3.2 + hash(seed, k) * .9, g = new THREE.PlaneGeometry(L, .95, 10, 2); g.translate(L / 2, 0, 0); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const xx = p.getX(i); p.setY(i, -xx * xx * (.085 + hash(seed, k + 9) * .05) - Math.abs(p.getZ(i)) * .45); }
    g.computeVertexNormals();
    const f = new THREE.Mesh(g, lm); f.castShadow = true; f.rotation.order = 'YXZ'; f.rotation.y = k * 2.4 + hash(seed, k + 20) * .3; f.rotation.z = (k < 7 ? .95 : k < 14 ? .5 : 0) + hash(seed, k + 30) * .3; f.rotation.x = (hash(seed, k + 40) - .5) * .9; top.add(f);
  }
  const dm = new THREE.MeshStandardMaterial({ color: 0xc0601c, roughness: .6 });
  for (let k = 0; k < 3; k++) { const d = mesh(new THREE.SphereGeometry(.28, 8, 6), dm); const a = k * 2.1; d.position.set(Math.cos(a) * .35, -.45, Math.sin(a) * .35); d.scale.set(1, 1.5, 1); top.add(d); }
  return top;
}
function buildStations(len, sp) {
  if (R.stations) { R.scene.remove(R.stations); }
  const grp = new THREE.Group(); R.scene.add(grp); R.stations = grp; R.arches = []; R.stars = []; R.chevs = [];
  for (let i = 0; i <= len; i++) {
    const kind = sp[i] || '', end = i === len, P = pose(frac(i, len), 0);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(end ? 2.6 : 1.9, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: discTex(i, kind, end), roughness: .8, transparent: true, polygonOffset: true, polygonOffsetFactor: -4 }));
    disc.position.set(P.x, P.y + .08, P.z); disc.rotation.y = P.yaw - Math.PI / 2; disc.receiveShadow = true; grp.add(disc);
    const side = -1, so = kind === 'mkt' ? 5.4 : 6.6, sx = P.x - P.t.z * so * side, sz = P.z + P.t.x * so * side;
    const prop = new THREE.Group(); prop.position.set(sx, hgt(sx, sz), sz); prop.rotation.y = P.yaw + (side > 0 ? Math.PI : 0); grp.add(prop); 
    if (i === 0) { const a = new THREE.Group(); a.position.set(P.x, P.y, P.z); a.rotation.y = P.yaw; grp.add(a); arch(a, 'بداية الرحلة', '#b5331d'); continue; }
    if (end) { const a = new THREE.Group(); const Q = pose(frac(i, len) - 4 / LEN_ALL, 0); a.position.set(Q.x, Q.y, Q.z); a.rotation.y = Q.yaw; grp.add(a); arch(a, 'الواحة', '#1f6e55', 9); continue; }
    if (kind === 'mkt') stall(prop);
    else if (kind === 'sur') mystery(prop);
    else if (kind === 'gold') {
      const s = mesh(starGeo(.95, .42, .22), CM.gold, false); s.position.set(P.x, P.y + 3.4, P.z); grp.add(s);
      const beamTex = cnv(4, 64, (g) => { const r = g.createLinearGradient(0, 0, 0, 64); r.addColorStop(0, 'rgba(255,210,80,0)'); r.addColorStop(1, 'rgba(255,210,80,1)'); g.fillStyle = r; g.fillRect(0, 0, 4, 64); });
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(.8, 1.1, 5, 28, 1, true), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(beamTex), transparent: true, opacity: .2, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); beam.position.set(P.x, P.y + 2.5, P.z); grp.add(beam);
      const lt = new THREE.PointLight(0xffc040, 6, 12, 1.6); lt.position.set(P.x, P.y + 3, P.z); grp.add(lt);
      R.stars.push({ m: s, y: P.y + 3.4, ph: i });
      well(prop);
    } else if (kind === 'boost') {
      const a = new THREE.Group(); a.position.set(P.x, P.y, P.z); a.rotation.y = P.yaw; grp.add(a);
      const b = arch(a, 'دفعة +٢', '#1b1a4b', 6.4);
      const ct = chevStripTex(); ct.repeat.set(1, 2);
      const strip = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 9).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: ct, color: 0xffb648, transparent: true, opacity: .6, blending: THREE.AdditiveBlending, depthWrite: false }));
      const Q = pose(frac(i, len) + 5.5 / LEN_ALL, 0); strip.position.set(Q.x, Q.y + .12, Q.z); strip.rotation.y = Q.yaw - Math.PI / 2; grp.add(strip);
      R.chevs.push(ct);
      tent(prop, .9);
    } else if (i % 2) well(prop); else tent(prop, .75);
  }
}
function pondTex() { const t = new THREE.CanvasTexture(cnv(256, 256, (g) => { const r = g.createRadialGradient(128, 128, 20, 128, 128, 128); r.addColorStop(0, 'rgba(10,66,78,.97)'); r.addColorStop(.5, 'rgba(20,104,110,.94)'); r.addColorStop(.7, 'rgba(64,150,140,.8)'); r.addColorStop(.8, 'rgba(130,180,150,.5)'); r.addColorStop(1, 'rgba(150,180,140,.25)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); })); t.colorSpace = THREE.SRGBColorSpace; return t; }
function buildOasis(scene) {
  const water = new THREE.Mesh(new THREE.CircleGeometry(9.5, 64).rotateX(-Math.PI / 2), new THREE.MeshPhysicalMaterial({ map: pondTex(), roughness: .05, metalness: 0, envMapIntensity: .9, normalMap: rippleTex(), normalScale: new THREE.Vector2(.3, .3), transparent: true }));
  water.position.set(POND.x, OY - .55, POND.z); water.receiveShadow = true; scene.add(water);
  water.material.normalMap.repeat.set(7, 7);
  const tops = [];
  for (let k = 0; k < 11; k++) {
    const a = k / 11 * Math.PI * 2 + hash(k, 5) * .4, r = 10.5 + hash(k, 6) * 6, x = POND.x + Math.cos(a) * r, z = POND.z + Math.sin(a) * r;
    if (nearRoad(x, z)[0] < 4) continue;
    tops.push(palm(scene, x, z, 6 + hash(k, 7) * 4, (hash(k, 8) - .5) * 1.8, k));
  }
  [[-14, -10], [-18, 6], [20, -16], [-10, 20]].forEach((o, k) => tops.push(palm(scene, OASIS.x + o[0], OASIS.z + o[1], 7 + k, .6, 40 + k)));
  /* عشب */
  const mm = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), cl = new THREE.Color();
  const field = (geo, max, r0, r1, s0, s1, sd, c1, c2, pw) => { const im = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 }), max), A = new THREE.Color(c1), B2 = new THREE.Color(c2); let n = 0;
    for (let i = 0; n < max && i < max * 4; i++) { const a = hash(i, sd) * 6.283, r = r0 + Math.pow(hash(i, sd + 1), pw) * (r1 - r0), x = POND.x + Math.cos(a) * r, z = POND.z + Math.sin(a) * r; if (nearRoad(x, z)[0] < 2.7) continue; const k = s0 + hash(i, sd + 2) * (s1 - s0); sc.set(k, k, k); q.setFromAxisAngle(UP, hash(i, sd + 3) * 6); mm.compose(new THREE.Vector3(x, hgt(x, z) - .05, z), q, sc); im.setMatrixAt(n, mm); im.setColorAt(n++, cl.copy(A).lerp(B2, hash(i, sd + 4))); }
    im.count = n; im.receiveShadow = true; im.castShadow = true; im.frustumCulled = false; scene.add(im); };
  field(tuft(14, .42, 1), 1300, 7.8, 23, .6, 1.5, 51, 0x4f7a24, 0x9aa03c, 1.5);
  field(tuft(9, 1.5, .35), 90, 7.1, 8.2, .7, 1.25, 71, 0x5d8a2e, 0x86a03e, 1); /* قصب على حافة الماء */
  return { water, tops };
}

/* ========== المحرك ========== */
function mount(host) {
  if (R) { if (R.host !== host) { host.appendChild(R.renderer.domElement); host.appendChild(R.labels); R.host = host; } R.paused = false; return R; }
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .5;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  host.appendChild(renderer.domElement);
  const labels = el('div', 'nj3l', host);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(50, 1, .3, 5000);
  camelMats(); initRoad();
  R = { host, renderer, labels, scene, camera, camels: [], state: null, t: 0, last: performance.now(), paused: false, leaf: leafTex(), camPos: new THREE.Vector3(80, 70, 90), camLook: new THREE.Vector3(0, 0, -140), moving: -1, celebrate: 0, len: 0, spKey: '' };
  const sky = new Sky(); sky.scale.setScalar(4500); scene.add(sky);
  const su = sky.material.uniforms; su.turbidity.value = 1.6; su.rayleigh.value = 2.1; su.mieCoefficient.value = .003; su.mieDirectionalG.value = .86;
  const sp = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - 21), THREE.MathUtils.degToRad(235)); su.sunPosition.value.copy(sp);
  const hemi = new THREE.HemisphereLight(0x9cc3f2, 0x9a5f35, .45); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffd29a, 2.5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -38, right: 38, top: 38, bottom: -38, near: 1, far: 400 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .03;
  scene.add(sun, sun.target); R.sun = sun; R.sunDir = sp;
  scene.fog = new THREE.FogExp2(0xdcb98c, .0019);
  const pm = new THREE.PMREMGenerator(renderer), es = new THREE.Scene(), s2 = new Sky(); s2.scale.setScalar(1000); Object.keys(su).forEach(k => { if (s2.material.uniforms[k]) s2.material.uniforms[k].value = su[k].value; }); es.add(s2);
  scene.environment = pm.fromScene(es, 0).texture;
  buildTerrain(scene); R.oasis = buildOasis(scene);
  R.sand = particles(scene, 700, 1300, 0xe8bd86, .2); R.stormT = 0; R.crests = []; R.near = []; R.nearT = 0; R.fogC = scene.fog.color.clone();
  for (let i = 0; i < RN; i += 14) for (let o = -80; o <= 80; o += 9) { if (Math.abs(o) < 14) continue; const x = RP[i].x - RT[i].z * o, z = RP[i].z + RT[i].x * o, h0 = hgt(x, z); if (h0 - (hgt(x + WIND[0] * 6, z + WIND[1] * 6) + hgt(x - WIND[0] * 6, z - WIND[1] * 6)) / 2 > 1.1) R.crests.push(new THREE.Vector3(x, h0, z)); }
  R.dust = particles(scene, 600, 900, 0xcaa47a, .45); R.conf = [0xff4d4d, 0xffd34d, 0x43e3dc, 0x7bd35a, 0xff8a2a].map(c => particles(scene, 160, 260, c, 1)); R.spark = particles(scene, 300, 320, 0xffd34d, 1);
  const ro = new ResizeObserver(() => resize()); ro.observe(host); R.ro = ro; resize();
  renderer.domElement.addEventListener('pointerdown', () => { try { audioInit(); } catch (e) { } });
  const loop = () => { R.raf = requestAnimationFrame(loop); if (R.paused || document.hidden) { R.last = performance.now(); return; } const now = performance.now(), dt = Math.min(.1, (now - R.last) / 1000); R.last = now; R.t += dt; frame(dt);
    /* جهاز ضعيف: نخفف الدقة ثم الظلال */
    if (R.t > 4) { R.fa = (R.fa || .02) * .97 + dt * .03; R.fw = (R.fw || 0) + dt; if (R.fa > .042 && R.fw > 4 && (R.fq || 0) < 3) { R.fw = 0; R.fq = (R.fq || 0) + 1; if (R.fq === 3) R.sun.castShadow = false; else renderer.setPixelRatio(Math.min(renderer.getPixelRatio(), R.fq === 1 ? 1 : .75)); } } };
  loop();
  return R;
}
function resize() { if (!R) return; const w = R.host.clientWidth || innerWidth, h = R.host.clientHeight || innerHeight; R.renderer.setSize(w, h, false); R.renderer.domElement.style.width = '100%'; R.renderer.domElement.style.height = '100%'; R.camera.aspect = w / h; R.camera.fov = w / h < .8 ? 62 : 50; R.camera.updateProjectionMatrix(); }
function syncCamels() {
  const S = R.state, T = S.teams, len = S.len;
  while (R.camels.length > T.length) { const c = R.camels.pop(); R.scene.remove(c.obj); c.lab.remove(); if (c.pop) c.pop.d.remove(); }
  T.forEach((tm, i) => {
    let c = R.camels[i];
    if (!c || c.col !== tm.col || c.num !== i + 1) {
      if (c) { R.scene.remove(c.obj); c.lab.remove(); if (c.pop) c.pop.d.remove(); }
      const obj = makeCamel(tm.col, i + 1, i % 3 === 2); R.scene.add(obj);
      c = R.camels[i] = { obj, col: tm.col, num: i + 1, df: tm.pos, tf: tm.pos, lane: 0, along: 0, lab: el('div', 'nj3lab', R.labels), gold: !!tm.gold, walkT: 0, s0: tm.pos, cut: 0, fxn: tm.fx ? tm.fx.n : 0 };
    }
    if (tm.pos > c.tf + 1e-6 && S.mode === 'race') { R.moving = i; try { sfx('ok'); } catch (e) { } }
    if (Math.abs(tm.pos - c.tf) > 1e-6) { c.s0 = c.df; c.cut = tm.cut ? 1 : 0; }
    if (tm.pos < c.tf - 1e-6) { if (S.mode === 'race' && c.tf - tm.pos <= 1.01) R.moving = i; else c.df = c.s0 = tm.pos; } /* ترجع محطة، أو رحلة جديدة */
    setCargo(c.obj, tm.g || 0, tm.l || 0);
    if (tm.fx && tm.fx.n !== c.fxn) { c.fxn = tm.fx.n; c.fxq = tm.fx; }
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
  if (R.cutG) R.cutG.visible = !!s.fork;
  if (spKey !== R.spKey) { R.spKey = spKey; R.len = s.len; buildStations(s.len, s.sp || {}); }
  syncCamels();
  if (s.mode === 'end' && (!prev || prev.mode !== 'end')) { R.celebrate = 6; R.endT = R.t; }
  if (s.mode !== 'end') R.celebrate = 0;
  if (s.mode === 'title' && (!prev || prev.mode !== 'title')) R.camels.forEach(c => { c.df = c.tf; });
}
const V = new THREE.Vector3(), L = new THREE.Vector3(), SANDC = new THREE.Color(0xc98f55);
function frame(dt) {
  const S = R.state, t = R.t; if (!S) { R.renderer.render(R.scene, R.camera); return; }
  const len = S.len || 20;
  let mover = -1;
  R.camels.forEach((c, i) => {
    const diff = c.tf - c.df; let sp = 0;
    if (diff > .001) { sp = Math.min(1.5, .55 + diff * .5); const was = Math.floor(c.df + 1e-6); c.df = Math.min(c.tf, c.df + sp * dt); const now = Math.floor(c.df + 1e-6); if (now > was) { try { sfx('tick'); } catch (e) { } if (S.sp && S.sp[now] === 'boost' && now < len) R.spark.emit(c.obj.position.x, c.obj.position.y + 1, c.obj.position.z, 0, 2, 0, 6, 50, 1); } mover = i; if (c.df >= c.tf && c.gold) burstStar(c); }
    if (diff < -.001) { sp = .75; c.df = Math.max(c.tf, c.df - sp * dt); mover = i; }
    /* على طريق الكثبان يطلع يمين ويرجع عند المحطة */
    const full = Math.abs(c.tf - c.s0), pr = full > .01 ? Math.min(1, Math.abs(c.df - c.s0) / full) : 1, cw = c.cut && pr < 1 ? CUTL * Math.min(1, Math.sin(Math.PI * pr) * 1.6) : 0;
    c.cx = (c.cx || 0) + (cw - (c.cx || 0)) * Math.min(1, dt * 3);
    c.lane += ((c.laneT || 0) - c.lane) * Math.min(1, dt * 2.5); c.along += ((c.alongT || 0) - c.along) * Math.min(1, dt * 2.5);
    const u = frac(c.df, len) + c.along / LEN_ALL, ln = c.lane + c.cx, P = pose(u, ln);
    const o = c.obj; o.position.set(P.x, P.y, P.z);
    /* الفائز يكمل من المحطة الأخيرة لين يشرب من البركة */
    const atPond = S.mode === 'end' && i === S.win && c.df >= len - .01;
    c.ox = atPond ? Math.min(1, (c.ox || 0) + dt * .45) : 0;
    if (c.ox > 0) { const e = c.ox * c.ox * (3 - 2 * c.ox), dx = P.x - POND.x, dz = P.z - POND.z, dl = Math.hypot(dx, dz) || 1, tx = POND.x + dx / dl * 10.6, tz = POND.z + dz / dl * 10.6, x = P.x + (tx - P.x) * e, z = P.z + (tz - P.z) * e; o.position.set(x, hgt(x, z), z); if (c.ox < 1) sp = Math.max(sp, .8); }
    const ahead = pose(u + 1.2 / LEN_ALL, ln), back = pose(u - 1.2 / LEN_ALL, ln);
    let yaw = P.yaw + (diff < -.001 ? Math.PI : 0) - (diff > .001 && c.lx != null ? Math.atan2(ln - c.lx, Math.max(.02, sp * dt * LEN_ALL * (U1 - U0) / len)) : 0); c.lx = ln; if (S.mode === 'end' && c.df >= len - .01) yaw = Math.atan2(-(POND.z - P.z), POND.x - P.x);
    const cy = o.rotation.y; let dy = yaw - cy; while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
    o.rotation.set(0, cy + dy * Math.min(1, dt * 4), Math.atan2(ahead.y - back.y, 2.4) * .8 * (diff < -.001 ? -1 : 1), 'YZX');
    if (sp > 0) { const st9 = Math.floor(o.userData.phase / Math.PI); if (st9 !== c.stp) { c.stp = st9; try { sfx('pad'); } catch (e) { } } }
    o.userData.gstar.visible = c.gold; o.userData.ring.visible = S.mode === 'race' && S.focus === i && mover < 0;
    animCamel(o, dt, sp, t + i);
    if (sp > 0 && Math.random() < dt * 14) R.dust.emit(P.x - P.t.x * .8, P.y + .15, P.z - P.t.z * .8, -P.t.x * .5, .5, -P.t.z * .5, 1.2, 3, 1.4);
  });
  if (mover < 0) R.moving = -1;
  /* رموز المفاجآت والبيع فوق الجمل */
  R.camels.forEach((c, i) => { if (c.fxq && mover < 0) { const f = c.fxq; c.fxq = null; if (c.pop) c.pop.d.remove(); const d = el('div', 'nj3fx', R.labels); d.textContent = f.i; c.pop = { d, t: 0 }; if (f.k === 'storm') R.stormT = 5; if (f.k === 'gold' || f.k === 'sell') R.spark.emit(c.obj.position.x, c.obj.position.y + 3, c.obj.position.z, 0, 2.5, 0, 4, 40, 1.2); try { sfx({ storm: 'storm', well: 'well', skin: 'well', gold: 'gold', sell: 'gold' }[f.k] || 'tick'); } catch (e) { } }
    if (c.pop) { c.pop.t += dt; V.copy(c.obj.position); V.y += 4.8 + c.pop.t * .7; V.project(R.camera); const k5 = c.pop.t; c.pop.d.style.opacity = V.z < 1 ? Math.max(0, Math.min(1, 3 - k5)) : 0; c.pop.d.style.transform = 'translate(' + ((V.x * .5 + .5) * (R.host.clientWidth || innerWidth)) + 'px,' + ((-V.y * .5 + .5) * (R.host.clientHeight || innerHeight)) + 'px) translate(-50%,-50%) scale(' + Math.min(1.2, .4 + k5 * 2.4) + ')'; if (k5 > 3) { c.pop.d.remove(); c.pop = null; } } });
  /* ريح وعاصفة */
  R.SU.uT.value = t; R.nearT -= dt; if (R.nearT < 0) { R.nearT = .5; const cp = R.camera.position; R.near = R.crests.filter(p => (p.x - cp.x) ** 2 + (p.z - cp.z) ** 2 < 16000).slice(0, 34); }
  R.near.forEach(p => { if (Math.random() < dt * 4) R.sand.emit(p.x + (Math.random() - .5) * 6, p.y + .2, p.z + (Math.random() - .5) * 6, WIND[0] * 6, 1.5, WIND[1] * 6, 1.4, 1, 2); });
  R.stormT = Math.max(0, R.stormT - dt); const sk = Math.min(1, R.stormT / 1.5) * Math.min(1, (5 - R.stormT) / .8);
  R.scene.fog.density = .0019 + .03 * sk; R.scene.fog.color.copy(R.fogC).lerp(SANDC, sk * .85);
  if (sk > .05) for (let k = 0; k < 5; k++) R.sand.emit(R.camLook.x - WIND[0] * 14 + (Math.random() - .5) * 26, R.camLook.y + Math.random() * 6, R.camLook.z - WIND[1] * 14 + (Math.random() - .5) * 26, WIND[0] * 20, 1.4, WIND[1] * 20, 3, 1, 1.6);
  R.sand.step(dt);
  try { caravanFrame(dt, { storm: sk, oasis: sstep(45, 14, Math.hypot(R.camLook.x - POND.x, R.camLook.z - POND.z)) }); } catch (e) { }
  R.stars && R.stars.forEach(s => { s.m.rotation.y += dt * 1.6; s.m.position.y = s.y + Math.sin(t * 2 + s.ph) * .18; s.m.visible = s.m.position.distanceTo(R.camera.position) > 7.5; });
  /* قوس قريب من الكاميرا يغطي المشهد: نخفيه لين تعدّيه */
  R.arches && R.arches.forEach(a => { a.visible = Math.hypot(a.position.x - R.camera.position.x, a.position.z - R.camera.position.z) > 7; });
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
    const w = R.oasis ? POND : c; pos.set(w.x + Math.cos(a) * 34, OY + 13, w.z + Math.sin(a) * 34); const gy = hgt(pos.x, pos.z) + 4; if (pos.y < gy) pos.y = gy; look.set(w.x, OY + 3, w.z); k = 1.2;
  } else if (S.mode === 'end' && !(R.camels[S.win] && R.camels[S.win].df < R.camels[S.win].tf - .02)) {
    /* الكاميرا من جهة البركة: الماء قدام، والفائز وقوس الواحة وراه */
    const w = R.camels[S.win] ? R.camels[S.win].obj.position : OASIS, a = Math.atan2(POND.z - w.z, POND.x - w.x) + Math.sin(t * .22) * .6;
    const po = R.camera.aspect < .8, rr = po ? 17 : 14, hh = po ? 9.5 : 6;
    pos.set(w.x + Math.cos(a) * rr, w.y + hh, w.z + Math.sin(a) * rr); look.set(w.x, w.y + (po ? -3.2 : 1.2), w.z);
    const gy = hgt(pos.x, pos.z) + 2; if (pos.y < gy) pos.y = gy; k = 1.6;
  } else {
    const i = S.mode === 'end' ? S.win : R.moving >= 0 ? R.moving : S.focus, c = R.camels[i] || R.camels[0]; if (!c) return;
    const u = frac(c.df, len), P = pose(u, c.lane + (c.cx || 0)), fw = P.t, sd = new THREE.Vector3(-fw.z, 0, fw.x), portrait = R.camera.aspect < .8;
    const back = portrait ? 15 : 13.5, up = portrait ? 8.4 : 6;
    if (S.mkt && R.moving < 0) { /* لقطة السوق: الجمل قدام الدكان */ const f9 = portrait ? 1.35 : 1; pos.set(P.x + fw.x * 4.5 + sd.x * 9.5 * f9, P.y + 4.2 * f9, P.z + fw.z * 4.5 + sd.z * 9.5 * f9); look.set(P.x - sd.x * 1.5, P.y + (portrait ? -.4 : .6), P.z - sd.z * 1.5); }
    else { pos.set(P.x - fw.x * back + sd.x * 4, P.y + up, P.z - fw.z * back + sd.z * 4);
      const ah = pose(u + 3.5 / LEN_ALL, c.lane + (c.cx || 0)); look.set(ah.x, ah.y + (portrait ? .2 : 1.5), ah.z); }
    const gy = hgt(pos.x, pos.z) + 2; if (pos.y < gy) pos.y = gy;
    for (let q = .3; q < .95; q += .16) { const hh = hgt(look.x + (pos.x - look.x) * q, look.z + (pos.z - look.z) * q) + .8, ly = look.y + (pos.y - look.y) * q; if (ly < hh) pos.y += (hh - ly) / q; }
    k = R.moving >= 0 ? 2.8 : 2;
  }
  const f = 1 - Math.exp(-dt * k);
  R.camPos.lerp(pos, f); R.camLook.lerp(look, f);
  cam.position.copy(R.camPos); cam.lookAt(R.camLook);
}
function unmount() { if (!R) return; R.paused = true; }
window.RH3D = { mount, setState, unmount, sfx: n => { try { sfx(n); } catch (e) { } }, mute: audioMute, muted: audioMuted };
