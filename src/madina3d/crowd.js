/* حياة المدينة: كل واحد له شغل حسب المباني اللي عند أسرته. يمشون في الممرات بين البيوت، ما يمرون من الجدران.
   الأماكن بإحداثيات الأرض نفسها (الواجهة +ع تطالع الواحة) */
import * as THREE from 'three';
import { loadFolk, folkReady, makeFolk, frameOf, THOBE, BISHT, COAT } from './folk.js';
import { lampAt } from './batch.js';
import { step, work } from './snd.js';
const PI = Math.PI, rn = (a, b) => a + Math.random() * (b - a), pk = a => a[Math.floor(Math.random() * a.length)];
const wrap = a => a - 2 * PI * Math.round(a / (2 * PI));
/* الاتجاه اللي يخلي وجهه ناحية (س،ع) */ const yawTo = (dx, dz) => Math.atan2(-dz, dx);
/* ===== الممرات ===== */
const ND = { S0: [0, 17.4], S1: [0, 14.3], S2: [0, 11.2], S3: [0, 8.4], S4: [0, 5.9], S5: [0, .85], S6: [0, -3.7], L1: [-4.7, 8.4], L2: [-4.6, 11], L3: [-4.8, 5.9], L4: [-6.9, .85], L5: [-6.9, -3.75], T: [-6.6, 5], R1: [2.4, 8.7], R2: [5.62, 8.9], R3: [2.2, 6], R4: [5.6, 6.6], R5: [9, 6.6], R6: [6.9, .85], R7: [6.9, -2.9] };
const ED = 'S0S1 S1S2 S2S3 S3S4 S4S5 S5S6 S3L1 L1L2 L1L3 S4L3 L3T S5L4 L4L5 L5S6 S3R1 S4R3 R1R3 R3R4 R4R5 R4R2 S5R6 R6R7'.split(' ').map(s => [s.slice(0, 2).replace(/T.$/, 'T'), s.slice(2)]);
const AD = {}; Object.keys(ND).forEach(k => { AD[k] = []; }); ED.forEach(([a, b]) => { AD[a].push(b); AD[b].push(a); });
function route(a, b) { const q = [[a]], seen = { [a]: 1 }; while (q.length) { const p = q.shift(), l = p[p.length - 1]; if (l === b) return p; for (const n of AD[l]) if (!seen[n]) { seen[n] = 1; q.push(p.concat(n)); } } return [a]; }
const near = (x, z) => { let b = 'S4', d = 1e9; for (const k in ND) { const e = Math.hypot(ND[k][0] - x, ND[k][1] - z); if (e < d) { d = e; b = k; } } return b; };
/* ===== الشغل الثابت ===== [س، ع، يطالع س، يطالع ع، الحركة، العدّة، الارتفاع، الحجم] */
const M = (x, z, tx, tz, clip, prop, y, sz) => ({ x, z, yaw: yawTo(tx - x, tz - z), clip, prop, y: y || 0, sz });
const JOBS = {
  tent: () => [M(-9.9, 5.0, -8.7, 4.9, 'sit', 'sit'), M(-8.5, 6.05, -8.7, 4.9, 'sit2')],
  tentN: () => [M(-8.75, 3.75, -8.7, 4.9, 'sit2'), M(-7.55, 4.75, -8.7, 4.9, 'sit', 'sit')],
  farm: s => [s ? M(8.2, 3.9, 9.6, 3.4, 'dig', 'dig', .1) : M(8.2, 9.9, 9.6, 9.4, 'dig', 'dig', .1)],
  well: () => [M(4, 9.55, 4, 8.2, 'well')],
  market: () => [M(-6.25, 8.75, -5, 8.7, 'sell'), M(-5.15, 8.95, -6.25, 8.8, 'talk'), M(-6.25, 12.65, -5, 12.6, 'sell'), M(-5.1, 12.4, -6.3, 12.6, 'hear')],
  school: () => [M(7.15, -5.6, 8, -4.3, 'talk'), M(7.75, -4.1, 7.15, -5.6, 'sit2', '', 0, .8), M(8.5, -4.0, 7.15, -5.6, 'sit2', '', 0, .76), M(8.85, -4.8, 7.15, -5.6, 'sit2', '', 0, .82)],
  tower: () => [M(10.5, -10.05, 0, 10, 'guard', 'guard', 8.2)],
  wall: () => [M(1.35, 13.1, 0, 30, 'guard', 'guard')],
  fort: () => [M(-8.0, -5.55, -8, 10, 'guard', 'guard'), M(-6.3, -12.7, 20, 0, 'guard', 'guard', 6.8)],
  mosque: () => [M(-1.0, -4.75, .2, -4.75, 'talk'), M(.15, -4.75, -1, -4.75, 'hear')],
  house: s => s % 2 ? [] : [[M(-1.5, 2.05, -1.1, 2.95, 'talk'), M(-1.08, 3.0, -1.5, 2.05, 'hear')], [M(1.5, 3.3, 1.1, 4.2, 'hear'), M(1.08, 4.25, 1.5, 3.3, 'talk')], [M(-7.75, -.5, -7.5, -1.4, 'talk'), M(-7.5, -1.45, -7.75, -.5, 'hear')]][s / 2] || []
};
let sid = 0;
function newMan(job) { const i = sid++, th = pk(THOBE); return { id: i, sz: rn(.93, 1.0), c: [th[0], th[1], th[2], (Math.random() < .3 ? 1 : 0) + 64 * pk([0, 0, 0, 1, 2, 2, 3, 3, 3]) + (Math.random() < .28 ? 256 : 0) /* أبيض أو أحمر، ولبسة الشماغ (٣ متلطم)، والشايب */], b: null, prop: '', x: 0, y: 0, z: 0, yaw: 0, clip: 'idle', ph: Math.random(), pc: 'idle', pf: 0, bk: 1, wait: rn(0, 3), path: [], off: rn(.22, .42), job, v: 0, spd: rn(.92, 1.22), st: 0 }; }
/* كل كم ثانية تعيد الحركة نفسها */
const RATE = (K, c) => 1 / K.clips[c][2];
function setClip(q, c) { if (q.clip === c) return; const K = FK.F.men; q.pf = frameOf(K, q.clip, q.ph)[0]; q.bk = 0; q.clip = c; q.ph = Math.random(); }
let FK = null;
export { loadFolk, folkReady };
export function crowdInit(scene, SU, sadu) { FK = makeFolk(scene, SU, sadu); return FK; }
/* ===== الأسرة: مين يشتغل وين ===== */
export function staff(P, bl, night) {
  const want = [], has = k => bl.some(b => b.k === k), add = (key, L) => L.forEach((j, i) => want.push([key + i, j]));
  bl.forEach(b => { const f = JOBS[b.k]; if (f && !(night && (b.k === 'farm' || b.k === 'school' || b.k === 'market' || b.k === 'well'))) add(b.k + b.s + '_', f(b.s, b)); }); if (night) add('tentN', JOBS.tentN());
  const houses = bl.filter(b => b.k === 'house').length, nw = night ? 1 + Math.min(2, houses) : Math.min(7, 2 + houses + (has('market') ? 1 : 0)), old = new Map(P.folk.map(q => [q.key, q])), out = [];
  want.forEach(([key, j]) => { let q = old.get(key); if (q) old.delete(key); else { q = newMan(j); q.key = key; q.x = j.x; q.z = j.z; q.y = j.y; q.yaw = j.yaw; q.clip = q.pc = j.clip; if (j.sz) { q.sz = j.sz; q.kid = 1; q.c[3] = q.c[3] % 2 + 64 * pk([0, 1, 2]) + 512; /* الطالب بدون لحية */ } else if (/talk|hear|sit/.test(j.clip) && Math.random() < .5) q.b = [...pk(BISHT), 0]; if (/dig|well/.test(j.clip)) { q.c = [...pk(THOBE.slice(3, 7)), q.c[3]]; } } q.prop = j.prop || ''; q.job = j; out.push(q); });
  for (let i = 0; i < nw; i++) { const key = 'w' + i; let q = old.get(key); if (q) old.delete(key); else { q = newMan(null); q.key = key; const k = pk(Object.keys(ND)); q.at = k; q.x = ND[k][0] + rn(-.3, .3); q.z = ND[k][1] + rn(-.3, .3); q.yaw = rn(-PI, PI); if (Math.random() < .28) q.b = [...pk(BISHT), 0]; } out.push(q); }
  old.forEach(q => { if (q.tmp > 0) out.push(q); }); P.folk = out;
}
/* بنّايين يشتغلون عند البناء الجديد شوي ثم يروحون */
export function builders(P, x, z, r, dir) { for (let i = 0; i < 3; i++) { const q = newMan(null), a = dir + (i - 1) * .75; q.key = 'b' + q.id; q.tmp = 11 + i; q.x = x + Math.sin(a) * r; q.z = z + Math.cos(a) * r; q.yaw = yawTo(x - q.x, z - q.z); const j = i === 1 ? 'dig' : 'mud'; q.clip = q.pc = j; q.prop = j; q.job = { clip: j, x: q.x, z: q.z, yaw: q.yaw, y: 0 }; q.c = [...pk(THOBE.slice(3, 7)), q.c[3]]; P.folk.push(q); } }
function wander(q) { const to = pk(Object.keys(ND).filter(k => k !== q.at)); q.path = route(q.at || near(q.x, q.z), to).map(k => ND[k]); if (q.path.length > 1) q.path.shift(); { /* يوقف على جنب، مو بنص الممشى */ const e = ND[to], w = to[0] === 'S' ? .95 : .3; q.path[q.path.length - 1] = [e[0] + rn(-w, w), e[1] + rn(-.7, .7)]; } q.at = to; const c = Math.random(); q.gait = q.b ? 'walk' : c < .2 ? 'sack' : c < .4 ? 'pail' : 'walk'; }
/* خطوة لكل واحد */
function live(q, dt, storm, all) {
  const K = FK.F.men; if (q.bk < 1) q.bk = Math.min(1, q.bk + dt * 4);
  if (q.job && q.tmp == null) { q.ph += dt * RATE(K, q.clip) * (q.kid ? 1.1 : 1); if (q.clip === 'talk' || q.clip === 'hear') { q.sw = (q.sw || rn(4, 11)) - dt; if (q.sw < 0) { q.sw = rn(5, 12); setClip(q, q.clip === 'talk' ? 'hear' : 'talk'); } } return; }
  if (q.tmp != null) { q.tmp -= dt; q.ph += dt * RATE(K, q.clip); if (q.tmp < 0) { q.tmp = q.job ? 9 : -1; if (q.job) { q.job = null; q.at = near(q.x, q.z); q.path = [ND[q.at]]; q.gait = 'walk'; q.wait = 0; q.prop = ''; } } if (q.job || q.tmp < 0) return; }
  /* ما يدخلون في بعض: كل واحد يبعد شوي عن اللي ملاصقه */
  q.ct = (q.ct || 0) + dt; if (q.ct > 1.2) { const m = Math.hypot(q.x - (q.cx || 0), q.z - (q.cz || 0)); if (q.wait <= 0 && m < .3 && q.cx != null) q.gh = 1.6; q.cx = q.x; q.cz = q.z; q.ct = 0; } if (q.gh > 0) q.gh -= dt; /* زحمة ما انفكت: يتجاهلهم شوي ويمر */
  if (!(q.gh > 0)) for (const o of all) if (o !== q) { const ex = q.x - o.x, ez = q.z - o.z; if (ex < .5 && ex > -.5 && ez < .5 && ez > -.5 && Math.abs(o.y - q.y) < 1) { const e = Math.hypot(ex, ez) || .01; if (e < .5) { const k = (.5 - e) / e * Math.min(1, dt * (o.job ? 6 : 3)); q.x += ex * k; q.z += ez * k; } } }
  if (q.wait > 0) { q.wait -= dt; q.v = 0; setClip(q, q.st % 3 ? 'idle' : 'back'); q.prop = ''; q.ph += dt * RATE(K, q.clip); if (q.wait <= 0 && !q.path.length) wander(q); return; }
  if (!q.path.length) { q.wait = rn(1.5, 6); q.st++; return; }
  /* يمشي على يمين الممر عشان ما يدخلون في بعض */
  const t = q.path[0], nx = q.path[1] || t, ax = t[0] - q.x, az = t[1] - q.z, L0 = Math.hypot(ax, az) || 1, ox = -az / L0 * q.off, oz = ax / L0 * q.off, dx = ax + ox, dz = az + oz, d = Math.hypot(dx, dz); void nx;
  if (L0 < (q.path.length > 1 ? .55 : .25) || (q.stk = q.v < .12 ? (q.stk || 0) + dt : 0) > 2.5) { q.stk = 0; q.path.shift(); return; }
  /* قدّامه أحد؟ ياخذ يمينه ويهدّي شوي، واللي يقابله يسوي مثله فيتعدّون */
  let sp = q.spd * (1 - storm * .3) * (q.gait === 'walk' ? 1 : .86), gx = dx / d, gz = dz / d; const ux = gx, uz = gz;
  if (!(q.gh > 0)) for (const o of all) if (o !== q) { const ex = o.x - q.x, ez = o.z - q.z; if (ex > 1.3 || ex < -1.3 || ez > 1.3 || ez < -1.3) continue; const e = Math.hypot(ex, ez) || .01; if (e > 1.3) continue; const f = (ex * ux + ez * uz) / e; if (f < .35) continue; const same = !o.job && Math.cos(o.yaw - q.yaw) > .5 && o.v > .2; if (same) { if (o.v < sp && e < 1) sp = Math.max(.3, o.v * .95); continue; } const sd = o.v > .2 && !o.job ? 1 : ux * ez - uz * ex > .06 * e ? -1 : 1, k = (1.3 - e) * f * 1.3 * sd; gx -= uz * k; gz += ux * k; sp *= .85; }
  const e = wrap(yawTo(gx, gz) - q.yaw); q.yaw += Math.max(-5 * dt, Math.min(5 * dt, e)); q.v += ((Math.abs(e) > .9 ? .35 : 1) * sp - q.v) * Math.min(1, dt * 5); const s = Math.min(d, q.v * dt); q.x += Math.cos(q.yaw) * s; q.z += -Math.sin(q.yaw) * s; setClip(q, q.gait); q.prop = q.gait === 'walk' ? '' : q.gait; q.ph += s / (K.d * q.sz); q.s2 = (q.s2 || 0) + s;
}
const frm = q => { const f = frameOf(FK.F.men, q.clip, q.ph); return q.bk < 1 ? [q.pf, f[0], q.bk] : f; };
const _w = [0, 0, 0, 0];
/* R: المدينة كلها. يرجع كثافة الناس حول الكاميرا عشان صوت السوق */
export function crowdFrame(R, dt, s) {
  if (!FK) return; const cam = R.camera, cp = cam.position, night = R.dayK < .35, V = new THREE.Vector3(); FK.begin(cam, R.lv); let souk = 0, fire = 0, cl = 0, bs = 1e9, bq = null;
  const rx = cam.matrixWorld.elements;
  R.plots.forEach(P => {
    const c = Math.cos(P.pl.ry), sn = Math.sin(P.pl.ry), g = P.g.position, far = Math.hypot(g.x - cp.x, g.z - cp.z), skip = far > 150 ? 3 : far > 95 ? 2 : 1; P.tick = (P.tick || 0) + 1; const run = P.tick % skip === 0;
    V.set(g.x, 2, g.z).project(cam); const vis = far < 34 || (V.z < 1 && Math.abs(V.x) < 1.9 && Math.abs(V.y) < 2.2);
    if (P.night !== night || P.dirty) { P.night = night; P.dirty = 0; staff(P, P.bl || [], night); }
    let nk = 0; P.folk = P.folk.filter(q => !(q.tmp != null && q.tmp < 0 && !q.job));
    P.folk.forEach(q => {
      if (run) live(q, dt * skip, R.stormK, P.folk); if (!vis) return; const wx = g.x + q.x * c + q.z * sn, wz = g.z - q.x * sn + q.z * c; _w[0] = wx; _w[1] = q.y + .03; _w[2] = wz; _w[3] = q.yaw + P.pl.ry;
      if (night !== q.nt || run && !q.job) { q.nt = night; q.w0 = q.w0 == null ? q.c[3] : q.w0; q.c[3] = q.w0 + 2 * Math.floor(30 * lampAt(q.x, q.z, P.lamp && night ? 1 : 0)) ; }
      FK.man(q, _w, frm(q)); const d = Math.hypot(wx - cp.x, wz - cp.z, cp.y - 1); if (d < 42) nk++; if (d < bs) { bs = d; bq = [q, wx, wz, d]; }
      const cy = Math.floor(q.ph * (q.clip === 'walk' || q.clip === 'sack' || q.clip === 'pail' ? 2 : 1)); if (cy !== q.cy) { q.cy = cy; if (d < 26 && dt > 0) { const pan = ((wx - cp.x) * rx[0] + (wz - cp.z) * rx[2]) / Math.max(4, d) * .8, v = Math.max(0, 1 - d / 26); if (q.path && q.v > .3 && !q.job) step(.42 * v, pan); else if (q.clip === 'dig' || q.clip === 'mud') work(q.clip, .5 * v, pan, .15); else if (q.clip === 'well' && cy % 5 === 0) work('well', .4 * v, pan, .2); else if (q.clip === 'sit' && cy % 2 === 0) work('sit', .5 * v, pan); else if (q.clip === 'sell' && cy % 3 === 0) work('coin', .22 * v, pan, .2); } }
    });
    const kk = Math.max(0, 1 - Math.max(0, far - 20) / 60); souk = Math.max(souk, kk * Math.min(1, P.folk.length / 16) * (P.mk ? 1 : .55)); fire = Math.max(fire, Math.max(0, 1 - far / 55) * (night ? 1 : .35)); void nk;
  });
  cl = caravan(R, dt, s); R.near = { souk, fire, camel: cl }; if (R.waveK > 0 && s.win >= 0) { R.waveK -= dt; const P = R.plots[s.win]; if (P) P.folk.forEach(q => { if (!q.wv && Math.random() < dt * 1.5 && (q.wait > 0 || !q.job)) { q.wv = 1; q.job = { clip: 'wave' }; setClip(q, 'wave'); q.prop = ''; q.yaw = rn(1.2, 1.9) + PI; } }); }
  FK.end();
}
/* ===== القافلة والإبل السايبة ===== */
const _a = [0, 0, 0, 0]; let LN = null;
function ropes(scene) { const n = 9, sg = 6, p = new Float32Array(n * sg * 6), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3).setUsage(THREE.DynamicDrawUsage)); const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x4a3624 })); l.frustumCulled = false; l.visible = false; scene.add(l); return LN = { l, p, sg, n: 0, max: n, put(a, b, sag) { if (this.n >= n) return; const o = this.n++ * sg * 6; for (let i = 0; i < sg; i++) for (let j = 0; j < 2; j++) { const t = (i + j) / sg, q = o + i * 6 + j * 3; p[q] = a[0] + (b[0] - a[0]) * t; p[q + 1] = a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t); p[q + 2] = a[2] + (b[2] - a[2]) * t; } } }; }
const camelQ = i => ({ sz: rn(.94, 1.06), c: [...pk(COAT.map(h => new THREE.Color(h).toArray())), 0], ph: Math.random(), id: i });
function caravan(R, dt, s) {
  const K = FK.F.cam, MK = FK.F.men, W = LN || ropes(R.scene), cp = R.camera.position; W.n = 0; let nr = 0;
  const C = R.caravan; if (C) {
    if (!C.q) { C.q = Array.from({ length: C.n }, (_, i) => { const q = camelQ(i); q.load = 1; return q; }); C.m = Array.from({ length: C.n + 2 }, () => { const m = newMan(null); if (Math.random() < .4) m.b = [...pk(BISHT), 0]; return m; }); }
    C.t += dt; const lead = C.t * C.sp; if (lead - C.n * C.gap - 6 > C.len) R.caravan = null; else {
      let pv = null; const at = R.cvAt; const ln = C.m[C.n], ld = lead + 2.6; if (ld < C.len) { const p = at(C, ld), y = R.gh(p.x, p.z), yaw = p.ang - PI / 2; ln.ph += dt * C.sp / (MK.d * ln.sz); FK.man(ln, [p.x, y + .03, p.z, yaw], frameOf(MK, 'lead', ln.ph)); const cx = Math.cos(yaw), sx = Math.sin(yaw); pv = [p.x - .3 * cx + .36 * sx, y + 1.0, p.z + .3 * sx + .36 * cx]; }
      for (let i = 0; i < C.n; i++) {
        const d = lead - i * C.gap; if (d < 0 || d > C.len) { pv = null; continue; } const p = at(C, d), q = C.q[i], y = R.gh(p.x, p.z), a = R.cvAt(C, Math.max(0, d - 1.2)), w = p.ang + wrap(a.ang - p.ang) * .4, yaw = w - PI / 2; q.yaw = q.yaw == null ? yaw : q.yaw + wrap(yaw - q.yaw) * Math.min(1, dt * 3); const cx = Math.cos(q.yaw), sx = Math.sin(q.yaw); q.ph += dt * C.sp / (K.d * q.sz);
        FK.camel(q, [p.x, y, p.z, q.yaw], frameOf(K, 'walk', q.ph)); const hd = [p.x + 1.95 * cx, y + 1.86, p.z - 1.95 * sx]; if (pv) W.put(pv, hd, .22); pv = [p.x - .95 * cx, y + 1.62, p.z + .95 * sx];
        if (i % 2 === 0) { const m = C.m[i]; m.ph += dt * .55; FK.man(m, [p.x, y + 1.50 * q.sz + Math.sin(q.ph * 4 * PI) * .015, p.z, q.yaw], frameOf(MK, 'ride', m.ph)); }
        const dc = Math.hypot(p.x - cp.x, p.z - cp.z); nr = Math.max(nr, 1 - dc / 45); const cy = Math.floor(q.ph * 2); if (cy !== q.cy) { q.cy = cy; if (dc < 30) step(.5 * (1 - dc / 30), 0); if (i % 2 && dc < 60 && Math.random() < .5) R.parts.emit(V0.set(p.x, y + .2, p.z), 1, { sp: .5, up: .5, life: 1.1, cols: [0xd9b27c], r: .8, g: .4 }); }
      }
      const tl = C.m[C.n + 1], td = lead - C.n * C.gap - .4; if (td > 0 && td < C.len) { const p = at(C, td); tl.ph += dt * C.sp / (MK.d * tl.sz); FK.man(tl, [p.x, R.gh(p.x, p.z) + .03, p.z, p.ang - PI / 2], frameOf(MK, 'walk', tl.ph)); }
    }
  }
  R.camels.forEach((cm, i) => {
    if (!cm.q) { cm.q = camelQ(i); cm.yaw = rn(-PI, PI); cm.cl = 'graze'; cm.f = Math.random(); }
    if (cm.wait > 0) { cm.wait -= dt; cm.q.ph += dt / K.clips[cm.cl][2]; } else { const dx = cm.tx - cm.x, dz = cm.tz - cm.z, d = Math.hypot(dx, dz), e = wrap(yawTo(dx, dz) - cm.yaw); if (d < 1.5 || !cm.tx) { const a = Math.random() * PI * 2, r = R.L.R0 + 26 + Math.random() * 40; cm.tx = Math.cos(a) * r; cm.tz = Math.sin(a) * r; cm.wait = rn(6, 22); cm.cl = Math.random() < .6 ? 'graze' : 'idle'; cm.q.ph = 0; } else { cm.yaw += Math.max(-.7 * dt, Math.min(.7 * dt, e)); const v = Math.abs(e) > 1 ? .45 : .95; cm.x += Math.cos(cm.yaw) * v * dt; cm.z -= Math.sin(cm.yaw) * v * dt; cm.q.ph += v * dt / (K.d * cm.q.sz); } }
    FK.camel(cm.q, [cm.x, R.gh(cm.x, cm.z), cm.z, cm.yaw], frameOf(K, cm.wait > 0 ? cm.cl : 'walk', cm.q.ph));
  });
  W.l.visible = W.n > 0; if (W.n) { W.l.geometry.setDrawRange(0, W.n * W.sg * 2); W.l.geometry.attributes.position.needsUpdate = true; } return Math.max(0, nr);
}
const V0 = new THREE.Vector3();
