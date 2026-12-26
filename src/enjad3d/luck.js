/* أنت وحظك ثلاثية الأبعاد: مجلس ليلي، وطاولة عليها الأوراق (٣٠ إلى ٦٠)، والورقة المختارة تطير وتنقلب قدام الكاميرا */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { particles, buildGarage } from './main.js';
import { Q, tuner, prep } from './quality.js';
import { cnv, dotTex, saduBand, sideView, sstep } from './sand.js';
import { audioInit, majlisFrame, sfx, audioMute, audioMuted } from './audio.js';

const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const el = (tag, cls, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; };
const V = new THREE.Vector3(), W = new THREE.Vector3(), Q1 = new THREE.Quaternion(), Q2 = new THREE.Quaternion();
const AX = new THREE.Vector3(1, 0, 0), AY = new THREE.Vector3(0, 1, 0), FLAT = new THREE.Quaternion().setFromAxisAngle(AX, -Math.PI / 2);
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const CW = .46, CH = .64, CT = .014, GX = .54, GZ = .72, TY = .62, AZ = .62;
const seat = new THREE.Vector3();
let R = null;

/* ========== رسم الأوراق ========== */
const KIND = {
  g: { a: '#2fae74', b: '#0e5a3c', ink: '#fff', glow: 0x4ade80, cap: 'لكم' },
  r: { a: '#d8502f', b: '#7a1d14', ink: '#fff', glow: 0xff6a4a, cap: 'على خصم' },
  b: { a: '#34336f', b: '#0d0c26', ink: '#f2c46a', glow: 0xf2a93b, cap: '' },
  d: { a: '#f7c566', b: '#c9780f', ink: '#2a1204', glow: 0xffd36a, cap: 'الورقة الجاية' },
  s: { a: '#8a3f7d', b: '#3f1540', ink: '#ffe6f6', glow: 0xe08ad6, cap: 'تاخذونها من خصم' },
  h: { a: '#3f8fb0', b: '#123f58', ink: '#f1fbff', glow: 0x7fd4ff, cap: 'يحميكم مرة' }
};
const big = c => c.k === 'd' ? '×٢' : c.k === 's' ? AR(c.v) : c.k === 'h' ? 'درع' : c.k === 'r' ? '−' + AR(c.v) : c.v > 0 ? '+' + AR(c.v) : '−' + AR(-c.v);
const cap = c => c.k === 'b' ? (c.v > 0 ? 'حظ حلو' : 'حظ عاثر') : KIND[c.k].cap;
const ttl = c => ({ g: 'خضراء', r: 'حمراء', b: 'سوداء', d: 'دبل', s: 'سرقة نقاط', h: 'حماية' })[c.k];
const font = px => '400 ' + px + 'px Lalezar,"Readex Pro",Tahoma,sans-serif';
function star(g, x, y, r, n, k) { g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, q = i % 2 ? r * k : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); }
function shieldPath(g, x, y, s) { g.beginPath(); g.moveTo(x, y - s); g.quadraticCurveTo(x + s * .5, y - s * .72, x + s * .85, y - s * .7); g.quadraticCurveTo(x + s * .9, y + s * .45, x, y + s); g.quadraticCurveTo(x - s * .9, y + s * .45, x - s * .85, y - s * .7); g.quadraticCurveTo(x - s * .5, y - s * .72, x, y - s); g.closePath(); }
/* علامة كل نوع فوق الرقم */
function mark(g, c, x, y, s) {
  g.save(); g.fillStyle = g.strokeStyle = KIND[c.k].ink; g.lineWidth = s * .16; g.lineJoin = g.lineCap = 'round';
  if (c.k === 'g') { star(g, x, y, s, 8, .55); g.fill(); }
  else if (c.k === 'r') { g.beginPath(); g.moveTo(x, y - s * .8); g.lineTo(x, y + s * .7); g.moveTo(x - s * .6, y + s * .1); g.lineTo(x, y + s * .75); g.lineTo(x + s * .6, y + s * .1); g.stroke(); }
  else if (c.k === 'b') { g.beginPath(); g.arc(x, y, s * .85, .55, Math.PI * 2 - .55); g.arc(x + s * .42, y, s * .66, Math.PI * 2 - .75, .75, true); g.closePath(); g.fill(); star(g, x + s * .6, y, s * .32, 5, .45); g.fill(); }
  else if (c.k === 'd') { [[-.32, -.1, -.2], [.32, .1, .16]].forEach(p => { g.save(); g.translate(x + p[0] * s, y + p[1] * s); g.rotate(p[2]); g.fillStyle = p[0] < 0 ? '#7a4207' : '#2a1204'; g.beginPath(); g.roundRect(-s * .42, -s * .62, s * .84, s * 1.24, s * .14); g.fill(); g.restore(); }); }
  else if (c.k === 's') { [[-1, -.36], [1, .36]].forEach(p => { const yy = y + p[1] * s; g.beginPath(); g.moveTo(x - p[0] * s * .8, yy); g.lineTo(x + p[0] * s * .8, yy); g.moveTo(x + p[0] * s * .42, yy - s * .32); g.lineTo(x + p[0] * s * .82, yy); g.lineTo(x + p[0] * s * .42, yy + s * .32); g.stroke(); }); }
  else if (c.k === 'h') { shieldPath(g, x, y, s); g.fill(); g.fillStyle = KIND.h.b; star(g, x, y - s * .08, s * .42, 8, .55); g.fill(); }
  g.restore();
}
function drawFace(g, w, h, c) {
  const K = KIND[c.k], b = 40;
  g.fillStyle = '#f4e6cf'; g.fillRect(0, 0, w, h);
  g.save(); g.beginPath(); g.roundRect(14, 14, w - 28, h - 28, 26); g.clip();
  const r = g.createRadialGradient(w / 2, h * .42, 20, w / 2, h * .5, h * .62); r.addColorStop(0, K.a); r.addColorStop(1, K.b); g.fillStyle = r; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(255,255,255,.055)'; g.lineWidth = 6; for (let k = -h; k < w + h; k += 34) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + h, h); g.moveTo(k + h, 0); g.lineTo(k, h); g.stroke(); }
  saduBand(g, 14, 14, w - 28, b); saduBand(g, 14, h - 14 - b, w - 28, b);
  g.fillStyle = '#f2a93b'; g.fillRect(14, 14 + b, w - 28, 5); g.fillRect(14, h - 19 - b, w - 28, 5); g.restore();
  mark(g, c, w / 2, h * .255, 38);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowOffsetY = c.k === 'd' ? 0 : 6;
  g.fillStyle = K.ink; g.font = font(c.k === 'h' ? 128 : 176); g.fillText(big(c), w / 2, h * .53);
  g.shadowOffsetY = 0; g.font = font(50); g.fillText(ttl(c), w / 2, h * .725); g.globalAlpha = .9; g.font = font(33); g.fillText(cap(c), w / 2, h * .815); g.globalAlpha = 1;
}
const FT = {};
function faceTex(c) { const k = c.k + c.v; if (!FT[k]) { const t = FT[k] = new THREE.CanvasTexture(cnv(384, 534, (g, w, h) => drawFace(g, w, h, c))); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; } return FT[k]; }
/* ظهر الأوراق: نقشة سدو على نيلي ورقم الورقة، كلها في صورة وحدة ١٠×٦ */
function backAtlas() {
  const w = 220, h = 306, t = new THREE.CanvasTexture(cnv(w * 10, h * 6, g => {
    for (let i = 0; i < 60; i++) {
      g.save(); g.translate(i % 10 * w, (i / 10 | 0) * h); g.beginPath(); g.rect(0, 0, w, h); g.clip();
      g.fillStyle = '#f4e6cf'; g.fillRect(0, 0, w, h); g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 15); g.clip();
      const r = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, h * .6); r.addColorStop(0, '#3a389a'); r.addColorStop(1, '#1a1950'); g.fillStyle = r; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(242,169,59,.3)'; g.lineWidth = 2.5; for (let y = 50; y < h - 40; y += 26) for (let x = 8 + (y / 26 & 1) * 13; x < w; x += 26) { g.beginPath(); g.moveTo(x, y - 9); g.lineTo(x + 9, y); g.lineTo(x, y + 9); g.lineTo(x - 9, y); g.closePath(); g.stroke(); }
      saduBand(g, 8, 8, w - 16, 26); saduBand(g, 8, h - 34, w - 16, 26); g.fillStyle = '#f2a93b'; g.fillRect(8, 34, w - 16, 3); g.fillRect(8, h - 37, w - 16, 3);
      star(g, w / 2, h / 2, 78, 8, .78); g.fillStyle = '#c8432b'; g.fill(); star(g, w / 2, h / 2, 68, 8, .8); g.fillStyle = '#f2a93b'; g.fill(); g.beginPath(); g.arc(w / 2, h / 2, 50, 0, 7); g.fillStyle = '#fff3d9'; g.fill();
      g.fillStyle = '#1b1a4b'; g.font = font(i > 8 ? 72 : 82); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(AR(i + 1), w / 2, h / 2 + 5); g.restore();
    }
  })); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
/* شكل الورقة: حواف مدورة، ووجهين فوق بعض */
function roundShape(w, h, r) { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s; }
function faceGeo(u0, v0, du, dv) { const g = new THREE.ShapeGeometry(roundShape(CW, CH, .035), 5), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u0 + (p.getX(i) / CW + .5) * du, v0 + (p.getY(i) / CH + .5) * dv); g.translate(0, 0, CT / 2 + .0012); return g; }
function makeCard(i) {
  const K = R.ck, o = new THREE.Group(), body = new THREE.Mesh(K.body, K.edge); body.castShadow = true; body.receiveShadow = true;
  const bk = new THREE.Mesh(faceGeo(i % 10 / 10, 1 - ((i / 10 | 0) + 1) / 6, 1 / 10, 1 / 6).rotateY(Math.PI), K.back), fr = new THREE.Mesh(K.front, new THREE.MeshStandardMaterial({ color: 0x8a7a66, roughness: .55 }));
  bk.receiveShadow = fr.receiveShadow = true; o.add(body, bk, fr); o.userData = { fr, bk }; return o;
}
function setFace(o, c) { const m = o.userData.fr.material; if (o.userData.key === c.k + c.v) return; o.userData.key = c.k + c.v; m.map = m.emissiveMap = faceTex(c); m.color.set(0xb4b4b4); m.emissive.set(0xffffff); m.emissiveIntensity = .03; m.needsUpdate = true; }

/* ========== الطاولة والمجلس ========== */
function feltTex(w, d) {
  const S = 220, t = new THREE.CanvasTexture(cnv(Math.round(w * S), Math.round(d * S), (g, a, b) => {
    g.fillStyle = '#2a1216'; g.fillRect(0, 0, a, b); const n = Math.round(a * b / 60); for (let k = 0; k < n; k++) { g.fillStyle = k % 2 ? 'rgba(255,220,190,.05)' : 'rgba(0,0,0,.08)'; g.fillRect(Math.random() * a, Math.random() * b, 3, 1); }
    const e = 26, m = 8; saduBand(g, m, m, a - m * 2, e); saduBand(g, m, b - m - e, a - m * 2, e);
    g.save(); g.translate(m, b - m); g.rotate(-Math.PI / 2); saduBand(g, 0, 0, b - m * 2, e); g.restore(); g.save(); g.translate(a - m, m); g.rotate(Math.PI / 2); saduBand(g, 0, 0, b - m * 2, e); g.restore();
    g.strokeStyle = '#f2a93b'; g.lineWidth = 4; g.strokeRect(m + e + 3, m + e + 3, a - (m + e + 3) * 2, b - (m + e + 3) * 2);
  })); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function slotPos(i, out) { const c = i % R.cols, r = i / R.cols | 0, k = Math.min(R.cols, R.n - r * R.cols); /* آخر صف ناقص يتوسّط */ return out.set(((k - 1) / 2 - c) * GX, TY + CT / 2 + .004, (r - (R.rows - 1) / 2) * GZ); }
/* ترتيب الأوراق: dir يختاره المقدم (w بالعرض، t بالطول)، وغيره حسب الشاشة */
function layout() {
  const w0 = R.host.clientWidth || innerWidth, h0 = R.host.clientHeight || innerHeight, side = sideView(w0, h0), S = R.state || {}, n = S.n || 30, wd = n > 50 ? 12 : 10;
  const cols = S.dir === 'w' ? wd : S.dir === 't' ? (n > 50 ? 6 : 5) : side ? (n > 40 ? 10 : n > 30 ? 8 : 6) : w0 / h0 > 1.25 ? wd : 6;
  if (R.cols === cols && R.n === n) return; R.cols = cols; R.n = n; R.wide = cols > 9 && !side; R.rows = Math.ceil(n / R.cols);
  const w = R.tw = R.cols * GX + .42, d = R.td = R.rows * GZ + .42;
  R.table.traverse(o => { if (o.isMesh) { o.geometry.dispose(); if (o.material.map && o.material !== R.woodM) { o.material.map.dispose(); o.material.dispose(); } } }); R.table.clear();
  const slab = new THREE.Mesh(new RoundedBoxGeometry(w + .16, .13, d + .16, 3, .05), R.woodM); slab.position.y = TY - .072; slab.castShadow = slab.receiveShadow = true;
  const top = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: feltTex(w, d), roughness: 1 })); top.position.y = TY; top.receiveShadow = true;
  R.table.add(slab, top);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(p => { const l = new THREE.Mesh(new THREE.CylinderGeometry(.1, .065, TY - .2, 12), R.woodM); l.position.set(p[0] * (w / 2 - .12), (TY - .13) / 2 + .1, p[1] * (d / 2 - .12)); l.castShadow = true; R.table.add(l); });
  /* كل ما كبرت الطاولة نصغّر المجلس كله عشان تبقى على الفرشة */
  R.sc = Math.min(1, 6.4 / Math.hypot(w, d)); R.tb.scale.setScalar(R.sc);
  R.cards.forEach((c, i) => { if (i < n) slotPos(i, c.slot); });
  placeSeats();
}
/* الدلة والفناجيل والمبخرة على صينية جنب الطاولة */
function coffee() {
  const g = new THREE.Group(), br = new THREE.MeshStandardMaterial({ color: 0xd9a441, metalness: 1, roughness: .28 }), cup = new THREE.MeshStandardMaterial({ color: 0xfaf3e6, roughness: .35 }), put = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; g.add(o); return o; };
  const lathe = (pts, n) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), n || 28);
  put(lathe([[0, 0], [.52, 0], [.56, .05], [.53, .05], [.5, .02], [0, .02]], 40), br, 0, .14, 0);
  put(lathe([[0, 0], [.17, 0], [.2, .05], [.19, .16], [.11, .29], [.085, .36], [.12, .43], [.125, .45], [.06, .5], [.03, .54], [.025, .6], [0, .64]]), br, -.12, .17, -.08);
  const spout = new THREE.CatmullRomCurve3([[.12, .32, 0], [.22, .4, 0], [.3, .42, 0], [.36, .37, 0]].map(p => new THREE.Vector3(...p))), hand = new THREE.CatmullRomCurve3([[-.1, .42, 0], [-.27, .42, 0], [-.3, .28, 0], [-.18, .12, 0]].map(p => new THREE.Vector3(...p)));
  put(new THREE.TubeGeometry(spout, 14, .024, 8), br, -.12, .17, -.08); put(new THREE.TubeGeometry(hand, 16, .018, 8), br, -.12, .17, -.08);
  [[.26, .1], [.1, .28], [.3, -.16], [-.14, .32]].forEach(p => put(lathe([[0, 0], [.035, 0], [.07, .09], [.064, .09], [.03, .012], [0, .012]], 18), cup, p[0], .17, p[1]));
  return g;
}
function mabkhara() {
  const g = new THREE.Group(), w = new THREE.MeshStandardMaterial({ color: 0x5a3418, roughness: .6 }), b = new THREE.MeshStandardMaterial({ color: 0xd9a441, metalness: 1, roughness: .3 });
  const put = (geo, m, y, ry) => { const o = new THREE.Mesh(geo, m); o.position.y = y; if (ry) o.rotation.y = ry; o.castShadow = true; g.add(o); return o; };
  put(new THREE.CylinderGeometry(.08, .19, .2, 4), w, .22, Math.PI / 4); put(new THREE.CylinderGeometry(.2, .08, .2, 4), w, .42, Math.PI / 4); put(new THREE.CylinderGeometry(.21, .205, .03, 4), b, .53, Math.PI / 4); put(new THREE.CylinderGeometry(.095, .095, .025, 4), b, .32, Math.PI / 4);
  const coal = put(new THREE.SphereGeometry(.07, 10, 8), new THREE.MeshStandardMaterial({ color: 0x3a1206, emissive: 0xff5a1a, emissiveIntensity: 2 }), .52); coal.castShadow = false; return g;
}
/* مركى لكل فريق بلونه حول الطاولة، وقدامه صحن الريالات */
function cushionTex(col) { const t = new THREE.CanvasTexture(cnv(256, 128, (g, w, h) => { g.fillStyle = col; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,.14)'; for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1); saduBand(g, 0, 40, w, 48); g.fillStyle = '#f4e6cf'; g.fillRect(0, 34, w, 5); g.fillRect(0, 89, w, 5); })); t.colorSpace = THREE.SRGBColorSpace; return t; }
function makeSeat(col) {
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ map: cushionTex(col), roughness: 1, emissive: new THREE.Color(col), emissiveIntensity: 0 });
  const a = new THREE.Mesh(new RoundedBoxGeometry(.98, .2, .6, 4, .09), m), b = new THREE.Mesh(new RoundedBoxGeometry(.98, .5, .2, 4, .09), m); a.position.set(0, .22, -.42); b.position.set(0, .46, -.76); b.rotation.x = -.16;
  const dish = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [.13, 0], [.2, .07], [.185, .07], [.12, .015], [0, .015]].map(p => new THREE.Vector2(p[0], p[1])), 24), R.brass); dish.position.set(0, .13, .12);
  [a, b, dish].forEach(o => { o.castShadow = o.receiveShadow = true; }); g.add(a, b, dish); g.userData = { m, col }; return g;
}
function placeSeats() {
  const n = R.seats.length; if (!n) return; const a = R.tw / 2 + .95, b = R.td / 2 + .85;
  R.seats.forEach((s, i) => { const th = Math.PI * (n === 1 ? .5 : .06 + .88 * i / (n - 1)); s.g.position.set(Math.cos(th) * a * 1.02, 0, -Math.sin(th) * b - .1); s.g.rotation.y = Math.atan2(Math.cos(th) * a, -Math.sin(th) * b) + Math.PI; });
}
function syncSeats() {
  const T = R.state.teams;
  while (R.seats.length > T.length) { const s = R.seats.pop(); R.tb.remove(s.g); s.lab.remove(); }
  T.forEach((t, i) => {
    let s = R.seats[i]; if (s && s.col !== t.col) { R.tb.remove(s.g); s.lab.remove(); s = null; }
    if (!s) { s = R.seats[i] = { g: makeSeat(t.col), col: t.col, lab: el('div', 'nj3lab lk3lab', R.labels) }; R.tb.add(s.g); s.lab.style.setProperty('--c', t.col); el('b', '', s.lab); }
    const tx = t.name + (t.sh ? ' 🛡️' : '') + (t.db ? ' ×٢' : ''); if (s.tx !== tx) { s.tx = tx; s.lab.firstChild.textContent = tx; } s.lab.classList.toggle('cur', R.state.turn === i);
  });
  placeSeats();
}
function seatWorld(i, out) { const s = R.seats[i]; if (!s) return out.set(0, TY, 0); return s.g.localToWorld(out.set(0, .22, .12)); }

/* ========== المحرك ========== */
function mount(host, onPick) {
  if (R) { R.onPick = onPick; if (R.host !== host) { host.appendChild(R.renderer.domElement); host.appendChild(R.labels); R.host = host; } R.paused = false; return R; }
  Q.gpu(); const renderer = new THREE.WebGLRenderer({ antialias: Q.lv > 0 || (window.devicePixelRatio || 1) < 1.5, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; host.appendChild(renderer.domElement);
  const labels = el('div', 'nj3l', host), scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(40, 1, .1, 6000), tb = new THREE.Group();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .24;
  R = { host, renderer, labels, scene, camera, tb, onPick, cards: [], seats: [], state: null, t: 0, last: performance.now(), paused: false, table: new THREE.Group(), cam: null, view: [0, 0], hov: -1, coins: [], fl: null, big: null, free: null, freeT: 0, glow: 0, n: 0, sc: 1 };
  R.fire = buildGarage(scene); tb.rotation.y = Math.PI / 2 - AZ; tb.position.y = .12; scene.add(tb); tb.add(R.table);
  R.woodM = new THREE.MeshStandardMaterial({ color: 0x5a3216, roughness: .5 }); R.brass = new THREE.MeshStandardMaterial({ color: 0xd9a441, metalness: 1, roughness: .3 });
  R.ck = { body: new THREE.ExtrudeGeometry(roundShape(CW, CH, .035), { depth: CT, bevelEnabled: false, curveSegments: 5 }).translate(0, 0, -CT / 2), edge: new THREE.MeshStandardMaterial({ color: 0xb8a988, roughness: .8 }), back: new THREE.MeshStandardMaterial({ color: 0xc4c4c4, map: backAtlas(), roughness: .5 }), front: faceGeo(0, 0, 1, 1) };
  R.ck.back.emissive.set(0xffffff); R.ck.back.emissiveMap = R.ck.back.map; R.ck.back.emissiveIntensity = .07;
  for (let i = 0; i < 60; i++) { const o = makeCard(i); tb.add(o); R.cards.push({ o, slot: new THREE.Vector3(), open: 0, up: 0, deal: -1, back: -1, from: new THREE.Vector3(), fq: new THREE.Quaternion() }); }
  /* أوراق العرض في شاشة البداية */
  R.fan = [{ k: 'r', v: 2 }, { k: 'h', v: 0 }, { k: 'd', v: 0 }, { k: 's', v: 2 }, { k: 'g', v: 5 }].map((c, i) => { const o = makeCard(i); setFace(o, c); tb.add(o); return o; });
  /* نور دافي فوق الطاولة، ونور القمر من ورا */
  const key = new THREE.SpotLight(0xffd9a4, 58, 22, .5, .9, 1.5); key.position.set(-1.6, 6.4, 2.6); key.castShadow = true; key.shadow.bias = -.0004; key.shadow.normalBias = .01; key.shadow.camera.near = 1; key.shadow.camera.far = 14; key.shadow.radius = 5; tb.add(key, key.target); R.key = key;
  const rim = new THREE.SpotLight(0x8fa6ff, 26, 30, .7, .8, 1.5); rim.position.set(3, 6, -7); tb.add(rim, rim.target); scene.add(new THREE.HemisphereLight(0x4c58a8, 0x2a1a14, .55));
  R.cl = new THREE.PointLight(0xffffff, 0, 7, 1.6); scene.add(R.cl);
  const cf = coffee(), mb = mabkhara(); tb.add(cf, mb); R.cf = cf; R.mb = mb;
  /* هالة وأشعة ورا الورقة المكشوفة */
  const spr = (tex, r) => { const s = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false })); s.renderOrder = r; scene.add(s); return s; };
  R.halo = spr(dotTex(), 5); R.rays = spr(new THREE.CanvasTexture(cnv(512, 512, g => { g.translate(256, 256); for (let k = 0; k < 16; k++) { g.rotate(Math.PI / 8); const q = g.createLinearGradient(0, 0, 0, -250); q.addColorStop(0, 'rgba(255,255,255,.75)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(-5, 0); g.lineTo(-24, -250); g.lineTo(24, -250); g.lineTo(5, 0); g.fill(); } })), 6);
  R.sp = particles(scene, 420, 46, 0xffffff, 1); R.smoke = particles(scene, 120, 260, 0xb9b4c8, .1); R.dust = particles(scene, 160, 60, 0xffd9a0, .35);
  const cg = new THREE.CylinderGeometry(.062, .062, .016, 20); R.cm = new THREE.InstancedMesh(cg, new THREE.MeshStandardMaterial({ color: 0xffc84a, metalness: 1, roughness: .25, emissive: 0x7a4a00, emissiveIntensity: .5 }), 28); R.cm.frustumCulled = false; R.cm.castShadow = true; R.cm.count = 0; scene.add(R.cm);
  R.dome = new THREE.Mesh(new THREE.SphereGeometry(.8, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { o: { value: 0 } }, vertexShader: 'varying float f;void main(){vec4 m=modelViewMatrix*vec4(position,1.);f=pow(1.-abs(dot(normalize(normalMatrix*normal),normalize(-m.xyz))),2.);gl_Position=projectionMatrix*m;}', fragmentShader: 'varying float f;uniform float o;void main(){gl_FragColor=vec4(vec3(.35,.75,1.)*(.08+f)*o,1.);}' })); scene.add(R.dome); R.domeT = 0;
  new ResizeObserver(() => resize()).observe(host); resize();
  const cv = renderer.domElement, ray = new THREE.Raycaster(), at = e => { const b = cv.getBoundingClientRect(); ray.setFromCamera({ x: (e.clientX - b.left) / b.width * 2 - 1, y: 1 - (e.clientY - b.top) / b.height * 2 }, R.camera); let bi = -1, bd = 1e9; R.cards.forEach((c, i) => { if (c.open || i >= R.n) return; const h = ray.intersectObject(c.o.children[0], false)[0]; if (h && h.distance < bd) { bd = h.distance; bi = i; } }); return bi; };
  const can = () => R.state && R.state.st === 'pick';
  let dn = null;
  cv.addEventListener('pointerdown', e => { try { audioInit(); } catch (x) { } dn = [e.clientX, e.clientY]; });
  cv.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; R.hov = can() ? at(e) : -1; cv.style.cursor = R.hov >= 0 ? 'pointer' : ''; });
  cv.addEventListener('pointerleave', () => { R.hov = -1; });
  cv.addEventListener('pointerup', e => { if (!dn || Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) > 14 || !can()) return; const i = at(e); if (i >= 0 && R.onPick) R.onPick(i); });
  document.addEventListener('pointerdown', () => { if (!R.paused) try { audioInit(); } catch (x) { } });
  /* المستوى الخفيف: نطفي النورين الخلفيين البعيدين بس، والطاولة نورها ما يتغير */
  const bk = [rim].concat(scene.children.filter(o => o.isPointLight && o !== R.cl && o !== R.fire.light).slice(1));
  R.tune = tuner(renderer, key, [1024, 1536, 2048], [.06, .03, 0], lv => { bk.forEach(o => { o.visible = lv > 0; }); }); R.tune(0); prep(R, 'نجهّز المجلس…', 'linear-gradient(#2a1f3a,#120d1e)');
  const loop = () => { R.raf = requestAnimationFrame(loop); if (R.paused || document.hidden || R.hold) { R.last = performance.now(); return; } const now = performance.now(), dt = Math.min(.1, (now - R.last) / 1000); R.last = now; R.t += dt; frame(dt);
    R.tune(dt); };
  loop(); return R;
}
function resize() {
  if (!R) return; const w = R.host.clientWidth || innerWidth, h = R.host.clientHeight || innerHeight; R.renderer.setSize(w, h, false); R.renderer.domElement.style.width = R.renderer.domElement.style.height = '100%'; R.camera.aspect = w / h; R.camera.updateProjectionMatrix(); R.freeT = 0;
  layout(); sideProps();
}
function sideProps() { const s = R.wide ? 1 : .8; R.cf.position.set(-(R.tw / 2 + .85), .02, R.wide ? .75 : .2); R.cf.scale.setScalar(s * 1.15); R.mb.position.set(R.tw / 2 + .7, .02, R.wide ? .7 : .2); R.mb.scale.setScalar(s * 1.3); }
function setState(s) {
  if (!R) return; const p = R.state; R.state = s; layout(); sideProps(); syncSeats();
  if (s.mode === 'play') {
    const deal = p && s.bd && s.bd !== R.bd; R.bd = s.bd;
    s.cards.forEach((c, i) => {
      const q = R.cards[i]; if (!q) return;
      if (c.o) { setFace(q.o, c); if (!q.open) { q.open = 1; q.flip = p && !deal && s.fl && s.fl.i === i ? 0 : 1; } } else if (q.open) { q.open = 0; q.flip = 0; q.o.userData.key = ''; }
      if (deal) q.deal = -i * .045;
    });
    if (deal) { R.big = null; for (let k = 0; k < 7; k++) setTimeout(() => sfx('card'), k * 190); }
    const sh = (s.st === 'res' || s.st === 'tgt') && s.fl ? s.fl.i : -1, nw = s.fl && s.fl.id !== R.fl; R.fl = s.fl ? s.fl.id : null;
    if (sh >= 0 && (!R.big || R.big.i !== sh)) { const c = R.cards[sh]; R.big = { i: sh, t: p && nw ? 0 : 9, c: s.cards[sh] }; c.from.copy(c.o.position); c.fq.copy(c.o.quaternion); if (p && nw) sfx('card'); }
    else if (sh < 0 && R.big) { const c = R.cards[R.big.i]; c.back = 0; c.from.copy(c.o.position); c.fq.copy(c.o.quaternion); R.big = null; sfx('card'); }
    /* النقاط: ريالات تطير بين الورقة وصحون الفرق */
    const ev = s.ev; if (ev && ev.id !== R.ev) { R.ev = ev.id; if (p) R.pend = { t: R.big && R.big.t < 1 ? 1.55 : .15, ev }; }
  } else { R.big = null; R.cards.forEach(c => { c.open = 0; c.flip = 0; c.o.userData.key = ''; }); }
}
/* المساحة الفاضية من الشاشة: نقيس اللوحات ونحط الطاولة في الباقي */
function measure() {
  const w = R.host.clientWidth || innerWidth, h = R.host.clientHeight || innerHeight, f = { l: 0, t: 0, r: w, b: h }, side = sideView(w, h);
  document.querySelectorAll('.lkh .njh-top,.lkh .njh-board,.lkh .njh-bottom,.lkh .njh-title,.lkh .njh-evt').forEach(e => {
    const q = e.getBoundingClientRect(); if (!q.width || !q.height || q.right <= f.l || q.left >= f.r || q.bottom <= f.t || q.top >= f.b) return;
    if (side && q.height > 44) { if (q.left > w / 2 || q.right > w * .9) f.r = q.left; else f.l = q.right; return; }
    const o = [[f.l, f.t, q.left, f.b], [q.right, f.t, f.r, f.b], [f.l, f.t, f.r, q.top], [f.l, q.bottom, f.r, f.b]].map(a => ({ a, s: Math.max(0, a[2] - a[0]) * Math.max(0, a[3] - a[1]) })).sort((x, y) => y.s - x.s)[0].a;
    f.l = o[0]; f.t = o[1]; f.r = o[2]; f.b = o[3];
  });
  if (f.b - f.t < h * .24) f.b = f.t + h * .24; if (f.r - f.l < w * .3) { f.l = 0; f.r = w; } R.free = f;
}
function frame(dt) {
  const S = R.state; if (!S) return; const t = R.t, cam = R.camera, w = R.host.clientWidth || innerWidth, h = R.host.clientHeight || innerHeight;
  if ((R.freeT -= dt) <= 0 || !R.free) { R.freeT = .25; measure(); }
  const F = R.free, fw = (F.r - F.l) / w, fh = (F.b - F.t) / h, title = S.mode === 'title', pick = S.st === 'pick';
  /* الكاميرا: تقرب وتعلى وقت الاختيار، وتنزل وقت السؤال عشان يبان المجلس */
  const e = title ? .5 : pick ? 1.02 : S.st === 'q' || S.st === 'rev' ? .66 : .72, tn = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)), pad = title ? 1.12 : pick ? 1.04 : 1.16;
  const D = clamp(Math.max(R.tw * pad / 2 / (tn * cam.aspect * fw) + R.td / 2 * Math.cos(e), (R.td * Math.sin(e) + (title ? 1.1 : pick ? .1 : .5)) * pad / 2 / (tn * fh)), 3, 34);
  /* النص القريب يبان أكبر، فنزيح الهدف له عشان تتوسّط الطاولة */ const z0 = title ? 0 : R.td * R.td / 4 * Math.cos(e) / D;
  const yaw = Math.sin(t * .16) * (title ? .16 : pick ? .01 : .025), goal = [Math.sin(yaw) * Math.cos(e) * D, TY + Math.sin(e) * D + 0, Math.cos(yaw) * Math.cos(e) * D + z0, title ? .42 : pick ? 0 : .12, (F.l + F.r) / 2 / w - .5, (F.t + F.b) / 2 / h - .5, fw, fh, z0];
  if (!R.cam) R.cam = goal.slice(); const k0 = 1 - Math.exp(-dt * 2.6); R.cam = R.cam.map((v, i) => v + (goal[i] - v) * k0); const C = R.cam;
  cam.position.copy(R.tb.localToWorld(V.set(C[0], C[1], C[2]))); cam.lookAt(R.tb.localToWorld(W.set(0, TY + C[3], C[8]))); cam.setViewOffset(w, h, -C[4] * w, -C[5] * h, w, h); cam.updateMatrixWorld();
  /* مكان الورقة المكشوفة قدام الكاميرا */
  const dist = R.sc * Math.max(CH / (2 * tn * C[7] * .74), CW / (2 * tn * cam.aspect * C[6] * .7), .5), cx = C[4] * 2, cy = -C[5] * 2, hp = new THREE.Vector3(cx, cy, .5).unproject(cam).sub(cam.position).normalize(); const fwd = cam.getWorldDirection(W); hp.multiplyScalar(dist / hp.dot(fwd)).add(cam.position);
  const inv = Q1.copy(R.tb.quaternion).invert().clone(), hq = cam.quaternion.clone().premultiply(inv), hl = R.tb.worldToLocal(hp.clone());
  R.cards.forEach((c, i) => {
    const o = c.o, B = R.big && R.big.i === i ? R.big : null; o.visible = i < R.n; if (!o.visible) return;
    const fl = c.open ? 0 : Math.PI, rest = Q2.setFromAxisAngle(AY, fl).premultiply(FLAT);
    o.userData.fr.material.emissiveIntensity = B ? .28 : .03;
    if (B) {
      B.t += dt; const a = clamp(B.t / 1.15, 0, 1), u = ease(a); o.position.lerpVectors(c.from, hl, u); o.position.y += Math.sin(a * Math.PI) * .35;
      if (a >= 1) o.position.y += Math.sin(t * 1.5) * .008;
      /* تجي لين الكاميرا وهي مقلوبة، وآخر لحظة تنكشف */ o.quaternion.slerpQuaternions(c.fq, Q1.copy(hq).multiply(Q2.setFromAxisAngle(AY, Math.PI)), u).multiply(Q2.setFromAxisAngle(AY, a < 1 ? Math.PI * ease(clamp((a - .5) / .5, 0, 1)) : Math.PI + Math.sin(t * .9) * .1)); if (!B.snd && B.t > .65) { B.snd = 1; if (B.t < 2) sfx('flip'); }
      if (!B.boom && B.t > 1.05) { B.boom = 1; if (B.t < 2) { R.glow = 1.6; const col = KIND[B.c.k].glow; R.sp.mat.uniforms.color.value.set(col); R.sp.emit(hp.x, hp.y, hp.z, 0, .5, 0, 2.6, 110, 1.3); sfx({ g: 'ok', r: 'bad', b: B.c.v > 0 ? 'ok' : 'crumble', d: 'dbl', s: 'swipe', h: 'shield' }[B.c.k]); } }
      return;
    }
    let y = 0;
    if (c.deal > -9 && c.deal < 1) { c.deal += dt * 1.5; if (c.deal < 1) { const u = ease(clamp(c.deal, 0, 1)); o.position.set(0, TY + .1 + i * CT, 0).lerp(c.slot, u); o.position.y += Math.sin(u * Math.PI) * .5; o.quaternion.copy(rest).premultiply(Q1.setFromAxisAngle(AY, (1 - u) * 5)); return; } c.deal = 9; }
    if (c.back >= 0) { c.back += dt * 1.3; const u = ease(clamp(c.back, 0, 1)); o.position.lerpVectors(c.from, c.slot, u); o.position.y += Math.sin(u * Math.PI) * .25; o.quaternion.slerpQuaternions(c.fq, rest, u); if (c.back >= 1) { c.back = -1; sfx('land'); } return; }
    if (pick && !c.open) y = .02 + .02 * Math.sin(t * 2.4 - (i % R.cols) * .5 - (i / R.cols | 0) * .7);
    c.up += (((pick && R.hov === i) ? .16 : y) - c.up) * (1 - Math.exp(-dt * 10)); o.position.copy(c.slot); o.position.y += c.up; o.quaternion.copy(rest); if (c.up > .05) o.quaternion.premultiply(Q1.setFromAxisAngle(AX, c.up * 1.6));
  });
  R.fan.forEach((o, i) => { o.visible = title; if (!title) return; const a = i - 2; o.scale.setScalar(1.7); o.position.set(a * .66, TY + 1.02 - Math.abs(a) * .09 + Math.sin(t * 1.3 + i) * .03, .35 - Math.abs(a) * .12); o.rotation.set(-.12, Math.sin(t * .7 + i * .8) * .32, -a * .13); });
  /* الهالة */
  R.glow = Math.max(0, R.glow - dt * .8); const on = R.big && R.big.t > .9 ? Math.min(1, (R.big.t - .9) * 2.5) : 0, gl = on ? KIND[R.big.c.k].glow : 0xffffff, sz = CH * 2.6 * R.sc;
  [R.halo, R.rays].forEach((s, i) => { s.visible = on > 0; if (!on) return; s.position.copy(hp).addScaledVector(fwd, .16); s.quaternion.copy(cam.quaternion); if (i) s.rotateZ(t * .22); s.scale.setScalar(sz * (i ? 1.05 : 1.3) * (.6 + on * .4)); s.material.color.set(gl); s.material.opacity = on * (i ? .2 : .26) + R.glow * .12; });
  R.cl.position.copy(hp).addScaledVector(fwd, -.35); R.cl.position.y += .3; R.cl.color.set(on ? gl : 0xffffff); R.cl.intensity = on * .4 + R.glow * 1.6; R.key.intensity += ((on ? 24 : title ? 48 : 58) * Math.pow(R.sc, 1.5) - R.key.intensity) * k0;
  /* مركى صاحب الدور ينوّر */
  R.seats.forEach((s, i) => { s.g.userData.m.emissiveIntensity = S.turn === i && !title ? .3 + .14 * Math.sin(t * 3.2) : .03; s.g.localToWorld(V.set(0, .95, -.7)); V.project(cam); const x = (V.x * .5 + .5) * w, y = (-V.y * .5 + .5) * h, vis = !title && !R.big && V.z < 1 && w > 860 && fh > .5 && x > F.l + 50 && x < F.r - 50 && y > F.t + 24 && y < F.b; s.lab.style.opacity = vis ? 1 : 0; s.lab.style.transform = 'translate(' + x + 'px,' + y + 'px) translate(-50%,-100%)'; });
  if (R.pend && (R.pend.t -= dt) <= 0) { const v = R.pend.ev; R.pend = null; fly(v, hp); }
  coins(dt);
  if (R.domeT > 0) { R.domeT -= dt; const q = 1 - R.domeT / 1.8; R.dome.material.uniforms.o.value = .95 * Math.sin(Math.min(1, q * 1.2) * Math.PI); R.dome.scale.setScalar(.8 + q * .5); } R.dome.visible = R.domeT > 0;
  /* النار والبخور والغبار في نور الفانوس */
  R.fire.flames.forEach((f, k) => f.scale.set(1 + Math.sin(t * 9 + k * 2) * .15, 1 + Math.sin(t * 13 + k) * .22, 1)); R.fire.light.intensity = 30 + Math.sin(t * 17) * 4 + Math.sin(t * 7.3) * 3;
  R.mb.localToWorld(V.set(0, .56, 0)); if (Math.random() < dt * 9) R.smoke.emit(V.x, V.y, V.z, .05, .75, .02, .09, 1, 2.6);
  if (Math.random() < dt * 9) R.dust.emit((Math.random() - .5) * 6, TY + .4 + Math.random() * 1.6, (Math.random() - .5) * 6, .1, .25, .05, .1, 1, 2);
  R.sp.step(dt); R.smoke.step(dt); R.dust.step(dt);
  try { majlisFrame(dt); } catch (x) { }
  R.renderer.render(R.scene, cam);
}
/* ev: من وين لوين. k النوع، v النقاط، t صاحب الورقة، tg الخصم، blk صدّها الدرع */
function fly(ev, hp) {
  const A = new THREE.Vector3(), B = new THREE.Vector3(), n = clamp(Math.abs(ev.v) * 2, 4, 26);
  if (ev.blk || ev.k === 'h') { seatWorld(ev.blk ? ev.tg : ev.t, A); R.dome.position.copy(A).y -= .15; R.domeT = 1.8; sfx('shield'); return; }
  if (ev.k === 'd') return;
  if (ev.k === 's') { seatWorld(ev.tg, A); seatWorld(ev.t, B); }
  else if (ev.k === 'r') { seatWorld(ev.tg, A); B.copy(A).add(V.set(0, -.12, 0)); }
  else if (ev.v > 0) { A.copy(hp); seatWorld(ev.t, B); }
  else { seatWorld(ev.t, A); B.copy(A).add(V.set(0, -.12, 0)); }
  const spill = B.y < A.y && A.distanceTo(B) < .2;
  for (let i = 0; i < n; i++) R.coins.push({ a: A.clone(), b: B.clone().add(V.set((Math.random() - .5) * (spill ? 1.7 : .2), spill ? 0 : i * .004, (Math.random() - .5) * (spill ? 1.7 : .2))), t: -i * .045, h: spill ? .7 : 1 + Math.random() * .4, r: Math.random() * 6, spill });
  if (R.coins.length > 28) R.coins.splice(0, R.coins.length - 28);
  setTimeout(() => sfx('gold'), spill ? 350 : 650);
}
const M4 = new THREE.Matrix4(), SC = new THREE.Vector3(), EU = new THREE.Euler();
function coins(dt) {
  R.coins = R.coins.filter(c => (c.t += dt) < 2.4); R.cm.count = R.coins.length;
  R.coins.forEach((c, i) => { const u = clamp(c.t / .85, 0, 1); V.lerpVectors(c.a, c.b, u); V.y += Math.sin(u * Math.PI) * c.h; Q1.setFromEuler(EU.set(u < 1 ? c.r + c.t * 13 : .06, c.r, u < 1 ? c.t * 9 : 0)); SC.setScalar(c.t < 0 ? .0001 : c.t > 1.9 ? Math.max(.0001, 1 - (c.t - 1.9) * 2) : 1); R.cm.setMatrixAt(i, M4.compose(V, Q1, SC)); });
  R.cm.instanceMatrix.needsUpdate = true;
}
function unmount() { if (!R) return; R.paused = true; }
window.LK3D = { mount, setState, unmount, sfx: n => { try { sfx(n); } catch (e) { } }, mute: audioMute, muted: audioMuted, face: c => { const k = cnv(192, 267, g => { g.scale(.5, .5); drawFace(g, 384, 534, c); }); return k.toDataURL(); }, _r: () => R, _f: frame };
