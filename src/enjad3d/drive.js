/* أصول المشي في النفود: السيارة تتسارع وتهدي على راحتها، توقف في أرض مستوية، تنسّم، وتطلع من الغراز بالواير أو بفزعة سيارة ثانية.
   كل المسافات بالمتر على طول الدرب (s) وعلى جنبه (o) */
import * as THREE from 'three';
import { sstep, WIND } from './sand.js';
import { setAir } from './cars.js';
import { makeWire } from './wire.js';
const cl = (v, a, b) => Math.min(b, Math.max(a, v)), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), D2 = 180 / Math.PI;

/* ===== الأرض والدروب: تنحسب مرة وحدة بعد ما تتجهز التضاريس ===== */
export function makeLanes({ TP, TT, NS, TL, height, midOff, pit }) {
  const at = s => { /* نقطة على خط النص واتجاهه، وتكمل على استقامتها قبل البداية وبعد النهاية */
    if (s <= 0) { const p = TP[0], t = TT[0]; return [p.x + t.x * s, p.z + t.z * s, t.x, t.z]; }
    if (s >= TL) { const p = TP[NS], t = TT[NS], e = s - TL; return [p.x + t.x * e, p.z + t.z * e, t.x, t.z]; }
    const f = s / TL * NS, i = Math.min(NS - 1, Math.floor(f)), k = f - i, a = TP[i], b = TP[i + 1], u = TT[i], v = TT[i + 1]; let tx = u.x + (v.x - u.x) * k, tz = u.z + (v.z - u.z) * k; const l = Math.hypot(tx, tz); return [a.x + (b.x - a.x) * k, a.z + (b.z - a.z) * k, tx / l, tz / l];
  };
  const pos = (s, o) => { const q = at(s); return { x: q[0] - q[3] * o, z: q[1] + q[2] * o, yaw: Math.atan2(-q[3], q[2]) }; };
  const proj = (x, z, s) => { for (let k = 0; k < 4; k++) { const q = at(s); s += (x - q[0]) * q[2] + (z - q[1]) * q[3]; } const q = at(s); return [s, -(x - q[0]) * q[3] + (z - q[1]) * q[2]]; };
  const BASE = [-9, 9, -22, 22, -35, 35, -48, 48], ST = 5, N = Math.ceil(TL / ST), LO = [];
  /* لكل سيارة درب: نختار الأسهل بين الكثبان (أقل ميلان على الجنب وأقل قمم حادة) بدل خط ثابت */
  for (let l = 0; l < 8; l++) {
    const K = 17, C = new Float32Array(N * K + K).fill(1e9), F = new Int8Array(N * K + K), b = i => { const u = i / N, k = sstep(0, .05, u) * sstep(1, .93, u); return BASE[l] * (.3 + .7 * k) + midOff(u) * k; }, off = j => (j - 8) * 1.5;
    const cost = (i, j) => { const o = b(i) + off(j), p = pos(i * ST, o), q = at(i * ST), h = height(p.x, p.z), e = 2.2, sd = Math.abs(height(p.x - q[3] * e, p.z + q[2] * e) - height(p.x + q[3] * e, p.z - q[2] * e)) / (2 * e), f1 = height(p.x + q[2] * 4, p.z + q[3] * 4), f0 = height(p.x - q[2] * 4, p.z - q[3] * 4); return sd * sd * 26 + Math.pow(Math.max(0, h - (f1 + f0) / 2), 2) * 5 + Math.pow(Math.max(0, Math.abs(f1 - f0) / 8 - .18), 2) * 30 + /* وجه الطعس الواقف ما ينطلع: ندور حوله */ Math.pow(Math.max(0, Math.max(Math.abs(f1 - h), Math.abs(h - f0)) / 4 - .36), 2) * 160 + off(j) * off(j) * .004; };
    for (let j = 0; j < K; j++) C[j] = Math.abs(j - 8) * .1;
    for (let i = 1; i <= N; i++) for (let j = 0; j < K; j++) { const c = cost(i, j); for (let m = Math.max(0, j - 2); m <= Math.min(K - 1, j + 2); m++) { const v = C[(i - 1) * K + m] + c + (j - m) * (j - m) * .16; if (v < C[i * K + j]) { C[i * K + j] = v; F[i * K + j] = m; } } }
    let j = 0; for (let m = 1; m < K; m++) if (C[N * K + m] < C[N * K + j]) j = m; const A = new Float32Array(N + 1); for (let i = N; i >= 0; i--) { A[i] = off(j) * sstep(0, 6, i) * sstep(N, N - 8, i); j = F[i * K + j]; }
    for (let r = 0; r < 4; r++) { const B = A.slice(); for (let i = 1; i < N; i++) A[i] = (B[i - 1] + 2 * B[i] + B[i + 1]) / 4; } for (let i = 0; i <= N; i++) A[i] += b(i); LO.push(A);
  }
  const lane = (l, s) => { const A = LO[l % 8], f = cl(s / ST, 0, N), i = Math.min(N - 1, Math.floor(f)); return A[i] + (A[i + 1] - A[i]) * (f - i) + (l >= 8 ? 4.5 * (l % 2 ? 1 : -1) : 0); };
  const LG = new Map(); for (let l = 0; l < 8; l++) for (let s = -30; s <= TL + 20; s += 2.5) { const q = pos(s, lane(l, s)), k = Math.floor(q.x / 10) + ',' + Math.floor(q.z / 10); if (!LG.has(k)) LG.set(k, []); LG.get(k).push(q); }
  const far = (x, z) => { const a = Math.floor(x / 10), b = Math.floor(z / 10); let m = 99; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) (LG.get((a + i) + ',' + (b + j)) || []).forEach(q => { m = Math.min(m, Math.hypot(q.x - x, q.z - z)); }); return m; };
  /* كم ميلان الأرض هنا بالدرجات: تحت السيارة وحولها، والحفرة أو القمة تنحسب زيادة */
  const slope = (x, z) => { const h = height(x, z), a = height(x + 2, z), b = height(x - 2, z), c = height(x, z + 2), d = height(x, z - 2), a5 = height(x + 5, z), b5 = height(x - 5, z), c5 = height(x, z + 5), d5 = height(x, z - 5); return Math.atan(Math.hypot(a - b, c - d) / 4) * D2 * .75 + Math.atan(Math.hypot(a5 - b5, c5 - d5) / 10) * D2 * .35 + Math.abs((a + b + c + d) / 4 - h) * 14; };
  const soft = []; /* أشياء تتغير أماكنها: جحور الضبان */
  const OB = new Map(), obs = (x, z, r) => { const k = Math.floor(x / 12) + ',' + Math.floor(z / 12); if (!OB.has(k)) OB.set(k, []); OB.get(k).push([x, z, r]); };
  /* أقرب شجرة أو صخرة: ترجع كم باقي بيننا وبينها */
  const clear = (x, z) => { const a = Math.floor(x / 12), b = Math.floor(z / 12); let m = 99, w = null; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const L = OB.get((a + i) + ',' + (b + j)); if (L) for (const q of L) { const d = Math.hypot(q[0] - x, q[1] - z) - q[2]; if (d < m) { m = d; w = q; } } } soft.forEach(q => { const d = Math.hypot(q[0] - x, q[1] - z) - q[2]; if (d < m) { m = d; w = q; } }); return [m, w]; };
  /* مكان الوقوف: أقرب أرض مستوية حول المكان المطلوب */
  function rest(l, s0, smin, bad) {
    /* ميلان السيارة نفسها على كفراتها الأربع، وما فوق ٤ درجات يتعاقب بقوة */
    const tilt = p => { const f = Math.cos(p.yaw), g = -Math.sin(p.yaw), h = (a, b) => height(p.x + f * a - g * b, p.z + g * a + f * b), t = Math.hypot((h(1.4, 0) - h(-1.4, 0)) / 2.8, (h(1.4, .8) + h(-1.4, .8) - h(1.4, -.8) - h(-1.4, -.8)) / 3.2) * D2; return t + Math.max(0, t - 4) * 4; };
    let B = null; const try1 = (s, o) => { const p = pos(s, o), c = slope(p.x, p.z) * .7 + tilt(p) + Math.abs(s - s0) * .05 + Math.abs(o - lane(l, s)) * .1 + (clear(p.x, p.z)[0] < 3 ? 40 : 0) + (bad ? bad(p.x, p.z) : 0); if (!B || c < B.c) B = { s, o, c }; };
    for (let d = -32; d <= 32; d += 4) { const s = cl(s0 + d, Math.max(4, smin), TL - 8); const m = lane(l, s); for (let k = -5; k <= 5; k++) try1(s, m + k * 3.2); }
    /* ما لقينا مستوي قريب: نكمّل قدام شوي لين نلقى */
    for (let d = 36; d <= 84 && tilt(pos(B.s, B.o)) > 4.5; d += 4) { const s = Math.min(s0 + d, TL - 8); if (s < smin) continue; const m = lane(l, s); for (let k = -4; k <= 4; k++) try1(s, m + k * 3.2); }
    const b0 = B; for (let a = -2; a <= 2; a += 2) for (let b = -1.8; b <= 1.8; b += 1.8) if (b0.s + a >= Math.max(4, smin)) try1(b0.s + a, b0.o + b);
    const p = pos(B.s, B.o); return { s: B.s, o: B.o, x: p.x, z: p.z, yaw: p.yaw, sl: slope(p.x, p.z) };
  }
  /* موقف الغراز في البداية: صف واحد متباعد، وقدام كل سيارة طريق فاضي */
  const start = (l, n) => { const k = l % 8, side = k % 2 ? 1 : -1, r = Math.floor(k / 2) + .5, o = side * r * 8.6 - 4.2, s = -24 - Math.pow(r, 1.5) * 1.5 - (l >= 8 ? 14 : 0), p = pos(s, o); return { s, o, x: p.x, z: p.z, yaw: p.yaw + Math.sin(l * 1.7) * .1 }; };
  return { at, pos, proj, lane, far, slope, rest, start, obs, clear, soft, TL, h: height };
}

/* ===== الحركة والمشاهد ===== */
export function makeDrive(R, { LN, height, TL, sfx, say }) {
  const WB = 2.8, G = { busy: null, lead: -1, batch: 0 }, wire = makeWire(R.scene, (x, z) => { const b = G.busy, S = b ? R.crew.of(b.c).S : R.cars[R.state.focus] && R.crew.of(R.cars[R.state.focus]).S; return S ? S.h(x, z) : height(x, z); }), D = {};
  const fwd = c => [Math.cos(c.yaw), -Math.sin(c.yaw)];
  /* --- درب من نقاط: السرعة عند كل نقطة حسب اللفة والطلعة والباقي --- */
  function path(P, vm, vend) {
    const n = P.length, S = new Float32Array(n), V = new Float32Array(n), H = P.map(p => height(p[0], p[1]));
    for (let i = 1; i < n; i++) S[i] = S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
    for (let i = 0; i < n; i++) {
      const a = P[Math.max(0, i - 2)], b = P[i], c = P[Math.min(n - 1, i + 2)], t = Math.abs(wrap(Math.atan2(c[1] - b[1], c[0] - b[0]) - Math.atan2(b[1] - a[1], b[0] - a[0]))), ds = Math.max(1, Math.hypot(c[0] - a[0], c[1] - a[1]) / 2);
      const j = Math.min(n - 1, i + 3), g = (H[j] - H[i]) / Math.max(1, S[j] - S[i]), k = Math.max(0, i - 3), g0 = (H[i] - H[k]) / Math.max(1, S[i] - S[k]);
      /* الطلعة تاخذ من السرعة، وعند القمة نهدي قبل ما نشوف وش وراها، والنزلة على الهادي */
      V[i] = Math.min(vm * (1 - .55 * cl(g, 0, .55)) * (1 - .35 * cl(-g, 0, .6)), Math.sqrt(2.4 * ds / Math.max(.004, t)), g0 - g > .3 ? 6.5 : 99, vm);
    }
    V[n - 1] = vend || 0; for (let i = n - 2; i >= 0; i--) V[i] = Math.min(V[i], Math.sqrt(V[i + 1] * V[i + 1] + 2 * 1.25 * (S[i + 1] - S[i])));
    return { P, S, V, L: S[n - 1], i: 0, d: 0, end: vend || 0 };
  }
  const EX = 14; /* متر زيادة بعد الموقف عشان الدركسون يعرف وين يعدّل */
  function lanePath(c, i, T, cut) {
    const P = [], D0 = T.s - c.s, a = Math.min(30, D0 * .45), b = Math.min(34, D0 * .45), n = Math.max(2, Math.ceil(D0 / 2.5)), l0 = LN.lane(i, c.s), l1 = LN.lane(i, T.s), O = [];
    for (let k = 0; k <= n; k++) { const s = c.s + D0 * k / n; let o = LN.lane(i, s) + (c.o - l0) * (1 - sstep(0, a, s - c.s)) + (T.o - l1) * sstep(T.s - b, T.s, s); if (cut && D0 > 50) o += Math.sin(Math.PI * k / n) * 11 * (i % 2 ? 1 : -1); O.push([s, o]); }
    /* نبعد عن الشجر والصخور */
    const near = (x, z) => { const q = LN.clear(x, z); R.cars.forEach((d, j) => { if (j === i) return; const E = d.pt && d.pt.P.length > 9 ? d.pt.P[d.pt.P.length - 1 - Math.round(EX / 2.5)] : null; [[d.hx, d.hz], [d.x, d.z], E].forEach(e => { if (!e) return; const m = Math.hypot(e[0] - x, e[1] - z) - 2.5; if (m < q[0]) { q[0] = m; q[1] = e; } }); }); return q; };
    for (let r = 0; r < 15; r++) { for (let k = 2; k < n - 1; k++) { const p = LN.pos(O[k][0], O[k][1]), q = near(p.x, p.z); if (q[0] < 1.9) { const w = LN.proj(q[1][0], q[1][1], O[k][0]); O[k][1] += (O[k][1] >= w[1] ? 1 : -1) * (2 - q[0]) * .8; } } const w = r < 7 ? .25 : r < 10 ? .1 : .04; for (let k = 2; k < n - 1; k++) O[k][1] = O[k][1] * (1 - 2 * w) + (O[k - 1][1] + O[k + 1][1]) * w; }
    O.forEach(q => { const p = LN.pos(q[0], q[1]); P.push([p.x, p.z]); });
    /* جحر على الدرب بالضبط: ننحرف عنه انحراف ناعم */
    LN.soft.forEach(q => { let m = 9, w = -1, sg = 1; for (let k = 0; k < n; k++) { const a = P[k], dx = P[k + 1][0] - a[0], dz = P[k + 1][1] - a[1], L = Math.hypot(dx, dz) || 1, t = cl(((q[0] - a[0]) * dx + (q[1] - a[1]) * dz) / (L * L), 0, 1), d = Math.hypot(a[0] + dx * t - q[0], a[1] + dz * t - q[1]); if (d < m) { m = d; w = k + t; sg = dx * (q[1] - a[1]) - dz * (q[0] - a[0]) > 0 ? -1 : 1; } }
      if (w < 0 || m > 2.6) return; const N = P.map((a, k) => { const b = P[Math.min(n, k + 1)], z = P[Math.max(0, k - 1)], dx = b[0] - z[0], dz = b[1] - z[1], L = Math.hypot(dx, dz) || 1, u = (1 - sstep(1, 6, Math.abs(k - w))) * sstep(0, 3, k) * sstep(0, 3, n - k) * (2.7 - m) * sg; return [a[0] - dz / L * u, a[1] + dx / L * u]; }); N.forEach((a, k) => { P[k] = a; }); });
    return P;
  }
  function follow(c, h) { /* خطوة قيادة وحدة: ترجع true إذا وصلت ووقفت */
    const p = c.pt, n = p.P.length; let i = p.i; const x = c.x, z = c.z;
    while (i < n - 2) { const a = p.P[i], b = p.P[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], t = ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1); if (t < 1) break; i++; }
    p.i = i; const a = p.P[i], b = p.P[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], q = dx * dx + dz * dz || 1, t = cl(((x - a[0]) * dx + (z - a[1]) * dz) / q, 0, i === n - 2 ? 1.5 : 1), d = p.S[i] + (p.S[i + 1] - p.S[i]) * t, rem = p.L - d; p.d = Math.max(p.d, d);
    /* سيارة تمشي قدامنا: نخلي بيننا مسافة أمان */
    let lim = c.slow || 99; { const f = Math.cos(c.yaw), g = -Math.sin(c.yaw); R.cars.forEach(d => { if (d === c || d.v < .3) return; const X = d.x - c.x, Z = d.z - c.z, a = X * f + Z * g, b = Math.abs(-X * g + Z * f); if (a > 0 && a < 9 + c.v * 1.3 && b < 3.4 && (Math.cos(d.yaw - c.yaw) > 0)) lim = Math.min(lim, Math.max(0, d.v * .9 + (a - 8.5) * .6)); }); /* جمل قدامنا: نهدي لين يبعد */ (R.herd || []).forEach(d => { const X = d.x - c.x, Z = d.z - c.z, a = X * f + Z * g, b = Math.abs(-X * g + Z * f); if (a > 1 && a < 8 + c.v * 1.5 && b < 3) lim = Math.min(lim, Math.max(.6, (a - 5.5) * .7)); }); c.lim = lim; }
    const vt = Math.min(lim, Math.max(p.end ? p.end : rem > .12 ? .5 : 0, p.V[i] + (p.V[i + 1] - p.V[i]) * Math.min(1, t))), ac = cl((vt - c.v) * 2.4, -2.1, 2.3 * (1 - .4 * cl(Math.sin(c.rz || 0) * 2.4, 0, 1)));
    c.acc += (ac - c.acc) * Math.min(1, h * 6); c.v = Math.max(0, c.v + c.acc * h);
    const Ld = cl(2.6 + c.v * .55, 3.4, 11), tg = d + Ld; let j = i; while (j < n - 2 && p.S[j + 1] < tg) j++; const e = p.P[j], f = p.P[j + 1], u = (tg - p.S[j]) / Math.max(.01, p.S[j + 1] - p.S[j]), gx = e[0] + (f[0] - e[0]) * u, gz = e[1] + (f[1] - e[1]) * u;
    /* سيارة واقفة على طرف دربنا: نميل عنها بهدوء بدل ما نمر من جنبها ملاصقين */
    let ox = 0, oz = 0, slow = 99; if (c.todo[0] && c.todo[0].k === 'go' && rem > 5) { const cf = Math.cos(c.yaw), sf = -Math.sin(c.yaw), tl0 = -(gx - c.x) * sf + (gz - c.z) * cf; let tl = tl0; R.cars.forEach(d => { if (d === c || d.v > 1.2) return; const X = d.x - c.x, Z = d.z - c.z, A = X * cf + Z * sf, B = -X * sf + Z * cf; if (A < -3 || A > 20 || Math.abs(B) > 7) return; const sd = Math.abs(B) < .8 ? (tl0 > B ? 1 : -1) : B > 0 ? -1 : 1, lm = B + sd * 3.7; if (sd > 0 ? tl < lm : tl > lm) tl = lm; if (A > 1 && Math.abs(B) < 2.7) slow = Math.min(slow, 2.2 + A * .22); }); ox = -sf * (tl - tl0); oz = cf * (tl - tl0); }
    c.slow = slow < 99 ? slow : 0; const rx = c.x - Math.cos(c.yaw) * 1.35, rz = c.z + Math.sin(c.yaw) * 1.35, al = wrap(Math.atan2(-(gz + oz - rz), gx + ox - rx) - c.yaw), st = cl(Math.atan(2 * WB * Math.sin(al) / Math.max(3, Math.hypot(gx - rx, gz - rz))), -.55, .55);
    c.st += cl(st - c.st, -1.5 * h, 1.5 * h); roll(c, c.v * h); c.lat = c.v * c.v * Math.tan(c.st) / WB;
    if (p.end) return rem < .3 || i >= n - 2 && t >= 1; if (rem < .1 || (rem < .6 && c.v < .12) || t >= 1.4) { c.v = 0; c.acc = 0; return true; } return false;
  }
  function roll(c, ds) { const y0 = c.yaw; c.x -= Math.cos(y0) * 1.35; c.z += Math.sin(y0) * 1.35; c.yaw += ds * Math.tan(c.st) / WB; c.x += Math.cos(y0) * ds; c.z -= Math.sin(y0) * ds; c.x += Math.cos(c.yaw) * 1.35; c.z -= Math.sin(c.yaw) * 1.35; }
  /* كم بعد هالمكان عن أقرب سيارة أو عن دربها الجاي، ومن وين. عشان الدواب والجحور تبعد عن طريقها */
  D.road = (x, z, look) => { let m = 99, nx = 0, nz = 0; const t = (a, b) => { const d = Math.hypot(a - x, b - z); if (d < m) { m = d; nx = a; nz = b; } }; R.cars.forEach(c => { const f = Math.cos(c.yaw), g = -Math.sin(c.yaw), a = cl((x - c.x) * f + (z - c.z) * g, -1.6, 1.6); t(c.x + f * a, c.z + g * a); if (c.pt) { const P = c.pt.P, S = c.pt.S, d0 = c.pt.d; for (let k = Math.max(0, c.pt.i); k < P.length && S[k] < d0 + look; k++) t(P[k][0], P[k][1]); } else if (c.stk && look > 30) for (let k = -20; k < 26; k += 3) t(c.x + f * k, c.z + g * k); }); return [m, nx, nz]; };
  const sync = c => { const q = LN.proj(c.x, c.z, c.s); c.s = q[0]; c.o = q[1]; };
  const other = (i, r) => (x, z) => { let k = 0; R.cars.forEach((c, j) => { if (j !== i && Math.hypot(c.hx - x, c.hz - z) < (r || 10)) k = Math.max(k, Math.hypot(c.hx - x, c.hz - z) < 6 ? 400 : 60); }); return k + (R.signP || []).reduce((m, p) => m + (Math.hypot(p[0] - x, p[1] - z) < 5.5 ? 40 : 0), 0); };
  const home = c => { c.hx = c.x; c.hz = c.z; c.hyaw = c.yaw; };
  const put = (c, p) => { c.x = p.x; c.z = p.z; c.yaw = p.yaw; c.s = p.s; c.o = p.o; c.v = c.acc = c.st = c.lat = 0; c.y = null; c.rz = null; home(c); if (c.tr) c.tr.lift(); };
  /* أول ما يفتح المشهد أو بعد العاصفة: كل سيارة بمكانها على طول */
  function place(c, i, tm) {
    if (tm.frac <= .0005) put(c, LN.start(i, R.cars.length)); else if (R.state.mode === 'end' && R.state.win === i) { const p = LN.pos(TL + 15, 0); put(c, { ...p, s: TL + 15, o: 0 }); } else { const q = LN.rest(i, tm.frac * TL, 0, other(i)); if (tm.stuck) { const b = bogAt(i, q, 0), p = LN.pos(b.s, b.o); put(c, { ...p, s: b.s, o: b.o }); } else put(c, q); }
    c.df = c.tf = tm.frac; c.todo = []; c.pt = null; c.sink = c.sinkT = tm.stuck ? sinkOf(tm) : 0; psi(c, tm.stuck === 'sand' ? 35 : 15); R.crew.of(c).aIn = false; R.crew.site(c, tm.stuck); R.crew.settle(c, tm.stuck || 'in');
  }
  /* بعد التنسيم وتبعيد الرمل ترتفع شوي، وكل شدّة بالواير ترفعها زيادة */
  const sinkOf = tm => tm.stuck === 'rope' ? .12 - (tm.ex || 0) / 5 * .04 : Math.min(.24, .16 + (tm.lost || 0) * .02);
  /* وين تغرّز: قبل الموقف بشوي، برمل مو واقف مرة */
  const bogAt = (i, T, s0) => { let B = null; for (let d = 7; d < 27; d += 2) for (const e of [0, 2, -2]) { const s = T.s - d; if (s < s0) continue; const o = T.o + e, p = LN.pos(s, o), v = LN.slope(p.x, p.z) + Math.abs(d - 12) * .15 + (LN.clear(p.x, p.z)[0] < 2.6 ? 40 : 0) + other(i, 9)(p.x, p.z) + (R.signP || []).reduce((m, k) => m + Math.max(0, 13 - Math.hypot(k[0] - p.x, k[1] - p.z)) * 1.2, 0); if (!B || v < B.v) B = { s, o, v }; } return B || { s: s0, o: T.o }; };
  function psi(c, p) { c.psi = p; c.drop = setAir(c.obj, p); }
  /* لكل حدث رقم بترتيب وقوعه، والحدث ما ينتظر إلا اللي قبله: كذا مستحيل سيارتين تنتظر بعض للأبد */
  const add = (c, a) => { a.n = G.seq = (G.seq || 0) + 1; c.todo.push(a); return a; };
  const owes = (i, n) => R.cars.some(d => d.todo.some(q => q.k === 'tow' && q.by === i && q.n < n));
  const ready = (c, i, a) => { if (owes(i, a.n)) return false; if (a.k !== 'tow') return true; const H = R.cars[a.by]; return !H || (!H.help && H.v < .05 && !H.todo.some(q => q.k !== 'fx' && q.n < a.n)); };

  /* ===== المشاهد: كل وحدة ترجع true إذا خلصت ===== */
  const ST = ['تنسيم الكفرات', 'تبعيد الرمل', 'ربط الواير', 'السحب بهدوء'], sm = (a, b, t) => sstep(a, b, t);
  const spray = (c, k, n) => { const [fx, fz] = fwd(c), rx = c.obj.userData.M.wx[0]; for (let s = -1; s <= 1; s += 2) { const x = c.x + fx * rx + fz * s * .9, z = c.z + fz * rx - fx * s * .9, y = c.obj.position.y + .25; R.parts.emit(x, y, z, -fx * 6.5 * k, 4.2 * k, -fz * 6.5 * k, 3, n, 1.1); if (Math.random() < .4 * k) R.dust.emit(x - fx, y + .3, z - fz, -fx * 1.5, .9, -fz * 1.5, 1.2, 1, 2.2); } };
  const hook = (c, f) => { const u = c.obj.userData; return (f ? u.front + .1 : u.rear - .1); };
  const hookP = (c, f, o) => { const u = c.obj.userData, q = o || new THREE.Vector3(); c.obj.updateWorldMatrix(false, false); q.set(hook(c, f), .55, 0).applyMatrix4(c.obj.matrixWorld); return q; };
  const A = new THREE.Vector3(), B = new THREE.Vector3();
  const CR = R.crew, SC = {
    /* وصلهم الواير: الأول ينسّم الكفرات ويحط صاجه، والثاني يحفر قدام الكفرات وتحت السيارة، ثم السواق يركب */
    air(c, a, dt) {
      const K = CR.of(c), S = K.S; if (a.t === 0) { a.p0 = c.psi; a.on = K.on; if (!S.on) { S.place(c); S.fill = 1; } CR.play(c, 'air'); sfx('air'); } a.t += dt; const L = a.on ? 6.4 : 3.2, k = sm(1.6, L, a.t); if (Math.abs(c.psi - 15) > .1) psi(c, a.p0 + (15 - a.p0) * k); say({ st: ST, n: a.t < L * .55 ? 0 : 1, psi: k < 1 ? c.psi : null });
      const u = a.on ? sm(3.5, 11, a.t) : sm(.5, 3, a.t); if (!K.on) { for (let w = 0; w < 4; w++) S.dig[w] = S.pl[w] = Math.max(S.dig[w], u * (w > 1 ? 1 : .5)); if (a.t > 2.4) K.wr = 2; }
      cable(c); c.sinkT = SK + (sinkOf(ROPE) - SK) * u; c.sink += (c.sinkT - c.sink) * Math.min(1, dt * 1.4);
      const set = K.on && S.TL.every(o => o.userData.st === 'g'); if (a.t > 3 && (K.done || set || a.t > 44)) { K.st = 'rope'; if (K.on && !set) { CR.site(c, 'rope'); CR.settle(c, 'rope'); } if (!K.on) { [0, 1].forEach(q => S.seatBoard(q, 1)); S.plant(); S.setPeg(); } if (!K.on) CR.settle(c, 'rope'); return true; } return false;
    },
    /* دعس على الفاضي: الكفرات تحفر وتنزل. السواق يركب أول، ورفيقه يبعد */
    spin(c, a, dt) {
      const K = CR.of(c); if (a.t === 0) { a.s = 0; if (K.on && !K.men[0].inn) CR.play(c, 'back'); K.aIn = true; } a.t += dt; if (!a.s) { if (K.done || (K.men && K.men[0].inn && K.rdy) || a.t > 11) { a.s = a.t; sfx('dig'); } say({ t: 'السواق يركب ويجرب يطلع' }); return false; }
      const t = a.t - a.s; c.slip = 24 * sm(0, .5, t) * sm(2.7, 2.1, t); if (c.slip > 6) spray(c, .9, 3); c.rock = Math.sin(t * 9) * .05 * (c.slip / 24); K.S.dig = K.S.dig.map(v => Math.max(0, v - dt * .15)); say({ t: 'الدعس الزايد يغرّزها أكثر' }); return t > 3;
    },
    /* لترات ما تكفي للطلعة: شدّة خفيفة بالواير، ورفيقه يأشّر له من الجنب */
    dig(c, a, dt) { const K = CR.of(c); if (a.t === 0) { K.aIn = true; K.sig = 1; CR.play(c, 'sig'); a.s = 0; } a.t += dt; if (!a.s) { if (!K.on || (K.men[0].inn && K.rdy) || a.t > 11) { a.s = a.t; sfx('dig'); } cable(c, .3); say({ st: ST, n: 2 }); return false; } const t = a.t - a.s, e = sm(.4, 1, t) * sm(3.6, 3, t); c.slip = 5 * e; c.rock = Math.sin(t * 3.4) * .16 * e; if (e > .5 && Math.random() < dt * 14) spray(c, .5, 1); cable(c, .3 * (1 - e)); say({ st: ST, n: 3 }); if (t > 3.4) K.sig = 0; return t > 4.2; },
    /* الطلعة بواير السيارة نفسها: مربوط بسبير مدفون قدام، والسيارة تسحب نفسها على الهادي فوق الصاج. وبعدها يلمّون العدّة ويركبون */
    self(c, a, dt) {
      const K = CR.of(c), S = K.S; if (a.t === 0) { a.x = c.x; a.z = c.z; a.s0 = c.sink; a.d = 0; a.go = 0; if (!S.on) { CR.site(c, 'rope'); K.wr = 2; } a.w = S.ring(new THREE.Vector3()); K.aIn = true; K.sig = 1; CR.play(c, 'sig'); } a.t += dt;
      if (!a.go) { cable(c, .5); say({ st: ST, n: 2 }); if (a.t > 1.2 && (!K.on || (K.men[0].inn && K.rdy)) || a.t > 14) { a.go = a.t; sfx('free'); } return false; }
      const t = a.t - a.go, up = t > .9;
      if (!a.st) { say({ st: ST, n: 3 }); if (up) { const vt = a.d > 8.6 ? 0 : .55 + 1.5 * sm(1.5, 6, a.d); c.acc += (cl((vt - c.v) * 2, -1.2, .9) - c.acc) * Math.min(1, dt * 5); c.v = Math.max(0, c.v + c.acc * dt); c.st *= Math.exp(-dt * 3); roll(c, c.v * dt); a.d += c.v * dt; c.slip = 3.2 * sm(4, 0, a.d); c.sink = a.s0 * (1 - sm(.4, 3.4, a.d)); S.rut = sm(.6, 4.5, a.d); if (a.d < 4 && Math.random() < dt * 22) spray(c, .45, 1); }
        cable(c, up ? .02 : .5 * (1 - sm(0, .8, t))); if (a.d > 7.4) wire.loose(); if (a.d > 8.4 && c.v < .05 || t > 16) { c.v = c.acc = 0; c.sink = 0; sync(c); home(c); a.st = a.t; K.sig = 0; K.wr = 2; CR.play(c, 'done'); } return false; }
      cable(c, .7);
      say({ t: 'يلمّون العدّة ويركبون' }); if (K.done || a.t - a.st > 42) { wire.hide(); K.wr = 0; S.stow(); K.st = 'in'; CR.settle(c, 'in'); return true; } return false;
    },
    /* الفزعة: سيارة ثانية تجي من ورا، تعدّي وتوقف قدام على نفس الخط، يمتد الواير وفيه رخاوة، ثم تسحب بهدوء لين الأرض المستوية */
    tow(c, a, dt) {
      const H = R.cars[a.by], K = CR.of(c), S = K.S; if (!H) { c.sink = 0; K.st = 'in'; CR.site(c, ''); CR.settle(c, 'in'); return true; } const [fx, fz] = [Math.cos(a.yaw == null ? c.yaw : a.yaw), -Math.sin(a.yaw == null ? c.yaw : a.yaw)], L = (f, r) => [a.x + fx * f - fz * r, a.z + fz * f + fx * r];
      if (a.t === 0) {
        a.yaw = c.yaw; a.x = c.x; a.z = c.z; a.s0 = c.sink; a.ph = 0; a.p0 = c.psi; a.back = { x: H.x, z: H.z, yaw: H.yaw, s: H.s, o: H.o }; H.help = a; if (H.tr) H.tr.lift(); CR.settle(H, 'in'); if (!S.on) CR.site(c, 'sand');
        const sc = sd => { let k = 0; for (let f = -20; f < 18; f += 4) { const p = L(f, sd * 4.7); k += LN.slope(p[0], p[1]) * .1 + (LN.clear(p[0], p[1])[0] < 1.6 ? 9 : 0); R.cars.forEach(q => { if (q !== c && q !== H && Math.hypot(q.x - p[0], q.z - p[1]) < 3.4) k += 20; }); } return k; }; a.sd = sc(1) <= sc(-1) ? 1 : -1;
        const w = new THREE.CatmullRomCurve3([[-17, 5.4], [-9, 4.9], [0, 4.8], [4.6, 3.9], [9, 1.3], [12.6, .12], [14.8, 0]].map(q => { const p = L(q[0], q[1] * a.sd); return new THREE.Vector3(p[0], 0, p[1]); })).getSpacedPoints(26).map(q => [q.x, q.z]);
        H.x = w[0][0]; H.z = w[0][1]; H.yaw = Math.atan2(-(w[1][1] - w[0][1]), w[1][0] - w[0][0]); H.v = 6; H.acc = 0; H.st = 0; H.y = null; H.rz = null; H.pt = path(w, 7); a.gap = c.obj.userData.front - H.obj.userData.rear + 4.6; a.len = 10.5; for (let d = 5; d <= 10.5; d += 1) { const p = L(a.gap + 2 + d, 0), q = L(d, 0); if (LN.slope(p[0], p[1]) > 15 || LN.slope(q[0], q[1]) > 13) { a.len = Math.max(5.5, d - 1); break; } } sfx('horn'); K.aIn = true; CR.play(c, 'tow', towWait(c, a.sd));
      }
      a.t += dt; H.fz = 1;
      /* وهي جاية ينسّمون المغرّزة ويبعّدون الرمل */
      { const u = sm(1, 7, a.t); if (!K.on) for (let w = 0; w < 4; w++) S.dig[w] = S.pl[w] = Math.max(S.dig[w], u * (w > 1 ? 1 : .5)); if (a.ph < 3) c.sink = a.s0 + (Math.min(a.s0, .12) - a.s0) * u; }
      if (a.ph < 3) { const k = sm(.6, 4.5, a.t); if (c.psi > 15.1) { if (!a.air) { a.air = 1; sfx('air'); } psi(c, a.p0 + (15 - a.p0) * k); } }
      if (a.ph === 0) { say({ st: ST, n: a.t < 3 ? 0 : 1, psi: a.p0 > 16 && a.t < 4.6 ? c.psi : null }); if (follow(H, dt)) { a.ph = 1; a.f = (H.x - a.x) * fx + (H.z - a.z) * fz; } }
      else if (a.ph === 1) { /* ترجع على مهلها لين تقرب */ say({ st: ST, n: 1 }); H.f = (H.x - a.x) * fx + (H.z - a.z) * fz; const rem = H.f - a.gap, vt = -Math.min(3, Math.sqrt(Math.max(0, rem) * 2) + .15); H.acc = cl((vt - H.v) * 3, -1.6, 2); H.v += H.acc * dt; H.st = 0; H.x += fx * H.v * dt; H.z += fz * H.v * dt; H.yaw += wrap(a.yaw - H.yaw) * Math.min(1, dt * 2); const lt = -(H.x - a.x) * fz + (H.z - a.z) * fx; H.x += fz * lt * dt; H.z -= fx * lt * dt; if (rem < .08) { H.v = H.acc = 0; a.ph = 2; a.h = 0; a.hk = 0; CR.play(c, 'hook', hookUp(c, H, a)); } }
      else if (a.ph === 2) { /* ربط الواير: واحد يربطه في الثنتين ثم يبعد على الجنب */ a.h += dt; say({ st: ST, n: 2 }); if (!K.on) a.hk = Math.min(2, a.h / .75); if (a.hk > 0) hang(H, c, a, K); if (a.hk >= 2 && (K.done || a.h > 22)) { a.ph = 3; a.d = 0; K.sig = 1; if (K.on) CR.play(c, 'sig', [null, CK.signal]); sfx('tow'); } }
      else if (a.ph === 3) { /* السحب: السيارة اللي قدام تمشي قدام على الهادي، والواير يشد ثم الثنتين سوا */
        say({ st: ST, n: 3 }); const g = hookP(H, 0, A).distanceTo(hookP(c, 1, B)), taut = g >= 6.3, vt = a.d > a.len ? 0 : taut ? 1 + 1.9 * sm(1, 5, a.d) : 1.4;
        H.acc += (cl((vt - H.v) * 2, -1, .9) - H.acc) * Math.min(1, dt * 5); H.v = Math.max(0, H.v + H.acc * dt); H.x += fx * H.v * dt; H.z += fz * H.v * dt; H.slip = taut ? 3 * sm(5, 0, a.d) : .4; if (taut && a.d < 5 && Math.random() < dt * 26) spray(H, .55, 1);
        if (taut) { const v = Math.max(0, H.v + (g - 6.3) * 2.2); c.acc = (v - c.v) / Math.max(dt, .01) * .2; c.v = v; c.x += fx * v * dt; c.z += fz * v * dt; a.d += v * dt; c.sink = Math.min(a.s0, .12) * (1 - sm(.2, 3.6, a.d)); S.rut = sm(.6, 4.5, a.d); c.slip = 2.2 * sm(4, 0, a.d); if (a.d < 4 && Math.random() < dt * 16) spray(c, .4, 1); } else { c.v *= Math.exp(-dt * 2.4); if (a.d > 2) { c.x += fx * c.v * dt; c.z += fz * c.v * dt; } }
        wire.show(hookP(H, 0, A), hookP(c, 1, B), taut ? g * 1.001 : 6.35, 1); if (a.d > a.len && H.v < .06) { H.v = c.v = H.acc = c.acc = 0; H.slip = c.slip = 0; a.ph = 4; a.h = 0; c.sink = 0; K.sig = 0; a.hk = 2; sync(c); home(c); CR.play(c, 'done', unhook(c, H, a)); } }
      else { a.h += dt; say({ t: 'يفكّون الواير ويركبون' }); if (!K.on) a.hk = 2 - Math.min(2, a.h / .6); if (a.hk > 0) hang(H, c, a, K); else { wire.hide(); if (!a.out) { a.out = 1; a.h0 = a.h; const p = L(50, 0); H.pt = path(Array.from({ length: 20 }, (_, k) => [H.x + (p[0] - H.x) * k / 19, H.z + (p[1] - H.z) * k / 19]), 9, 6); try { sfx('horn'); } catch (e) { } } follow(H, dt); }
        if (a.out && a.h - a.h0 > 2 && (K.done || a.h > 34)) { S.stow(); K.st = 'in'; CR.settle(c, 'in'); return true; } }
      return a.t > 110;
    },
    /* تغرّز بالدرب: تطيح سرعتها في رمل ناعم وتحفر، وينزلون يشوفون وش صار */
    bog(c, a, dt) { const K = CR.of(c), tm = R.state.teams[c.slot] || {}; if (a.t === 0) { a.s = SK; sfx('stuck'); K.S.place(c); K.S.fill = 0; } a.t += dt; const q = sm(0, 1.8, a.t); c.slip = 20 * sm(0, .4, a.t) * sm(2.4, 1.7, a.t); c.sinkT = a.s * q; c.sink = Math.max(c.sink, c.sinkT * .9); K.S.fill = q; if (c.slip > 5) spray(c, .8, 2); if (a.t > 2.5 && !a.o) { a.o = 1; K.aIn = false; K.st = 'sand'; CR.play(c, 'out'); } return a.t > 2.7 && (a.t > 5.6 || !K.on); }
  };
  const SK = .16, ROPE = { stuck: 'rope' };
  /* خطوات الرجال مع الواير */
  const CK = CR.K, PIh = Math.PI / 2;
  const front = (c, d, r) => () => CK.carW(c, c.obj.userData.front + d, r || 0);
  /* الواير بين السيارتين: طرفه الثاني إما بالحلقة وإلا باللفة اللي بيد الرجال، واللفة تصغر وهو يمده */
  function hang(H, c, a, K) { hookP(H, 0, A); const o = K.S.coil; if (a.hk < 2 && K.on) { B.copy(o.position); const D = A.distanceTo(B); o.scale.setScalar(cl(1 - D / 6.4 * .72, .28, 1)); wire.show(A, B, D * 1.05 + .1, 1); } else { hookP(c, 1, B); wire.show(A, B, 6.4, 1); } }
  /* وهم ينتظرون الفزعة: يبعد الرمل، ويطلّع لفة الواير من العدّة ويوقف على جنب */
  function towWait(c, sd) { return [function* (m) { yield* CK.inn(m, 2.2); }, function* (m) { const S = m.K.S, r = -sd * (S.tw + 2.4); if (S.dig[3] < .95) yield* CK.dig(m, 3, 1, 1); yield* CK.plant(m); yield* CK.takeT(m, S.coil, -1); if (m.K.gw) yield* CK.gate(m, 0); yield* CK.go(m, CK.at(m.K, S.wx[1] + 1.6, r), 2.1); yield* CK.turn(m, CK.face(m.K, sd * -.6)); }]; }
  function hookUp(c, H, a) { return [null, function* (m) { const S = m.K.S; if (CK.held(m, S.sv)) yield* CK.plant(m); if (!CK.held(m, S.coil)) yield* CK.takeT(m, S.coil, -1); if (m.K.gw) yield* CK.gate(m, 0); yield* CK.go(m, () => CK.carW(H, H.obj.userData.rear - .62, -a.sd * .1), 2.7); yield* CK.turn(m, () => H.yaw); yield* CK.hook(m, CK.hkc(H, 0), () => { a.hk = 1; }); yield* CK.walk(m, front(c, .62, -a.sd * .1), 2.4); yield* CK.turn(m, () => c.yaw + Math.PI); yield* CK.hook(m, CK.hkc(c, 1), () => { a.hk = 2; S.coil.visible = false; }); S.coil.visible = false; yield* CK.walk(m, CK.at(m.K, S.wx[1] + 3.2, -a.sd * 5), 2.4); yield* CK.turn(m, CK.faceC(m)); }]; }
  /* بعد الطلعة: يفك الواير من المغرّزة ثم من الفزعة وهو يلفه، ويرجّع العدّة مكانها */
  function unhook(c, H, a) { return [function* (m) { const K = m.K; yield* CK.out(m); yield* CK.gate(m, 1); for (let t = 0; t < 26 && !K.stw; t += 1 / 60) { yield* CK.wait(m, .2, CK.STAND); t += .2; } yield* CK.gate(m, 0); yield* CK.inn(m, 2.4); }, function* (m) { const S = m.K.S; m.K.stw = 0; S.coil.visible = false; yield* CK.go(m, front(c, .62, -a.sd * .1), 2.5); yield* CK.turn(m, () => c.yaw + Math.PI); yield* CK.hook(m, CK.hkc(c, 1), () => { a.hk = 1; S.coil.visible = true; }); yield* CK.go(m, () => CK.carW(H, H.obj.userData.rear - .62, -a.sd * .1), 2.2); yield* CK.turn(m, () => H.yaw); yield* CK.hook(m, CK.hkc(H, 0), () => { a.hk = 0; S.coil.scale.setScalar(1); }); yield* CK.go(m, front(c, .7, -a.sd * 2.2), 2.4); yield* CK.turn(m, () => c.yaw); yield* CK.wait(m, .8, CK.THANKS); yield* CK.takeSv(m); yield* CK.stow(m); m.K.stw = 1; yield* CK.inn(m, 2.4); }]; }
  const endTow = a => { const H = R.cars[a.by]; if (G.busy) { const K = CR.of(G.busy.c); K.sig = 0; } if (H && H.help === a) { H.help = null; H.fz = 0; put(H, a.back); H.slip = 0; } wire.hide(); };
  /* الواير مع السبير المدفون قدام السيارة */
  function cable(c, slack) { const K = CR.of(c), S = K.S, o = S.coil; if (!K.wr) return wire.hide(); hookP(c, 1, B); if (K.wr === 1) { A.copy(o.position); const D = A.distanceTo(B); if (o.userData.st !== 't') o.scale.setScalar(cl(1 - D / 11.6 * .4, .6, 1)); wire.show(A, B, D * 1.04 + .1, 1); } else { S.ring(A); wire.show(A, B, A.distanceTo(B) * (1 + (slack == null ? .5 : slack) * .1), 1); } }

  /* ===== كل تغيّر بحالة اللعبة يتحوّل لمشاهد بالترتيب ===== */
  const scene = k => k !== 'go' && k !== 'fx' && k !== 'warp';
  /* مشية ما انتهت وما بعدها شي: نمدّها بدل ما نضيف وحدة ثانية */
  const pend = (c, i) => { const L = c.todo.filter(q => q.k !== 'fx'), a = L[L.length - 1]; return a && a.k === 'go' && !a.bog && !owes(i, 1e9) ? a : null; };
  D.sync = (S, first) => {
    const T = S.teams; G.batch++; let led = false;
    /* الفزعة أول، ثم كل واحد يكمّل طريقه */
    const fz = i => { const c = R.cars[i], m = T[i]; return c && c.stk && !m.stuck && m.fx && m.fx.n !== c.fxn && m.fx.k === 'free' ? 0 : 1; }, ord = T.map((_, i) => i).sort((p, q) => fz(p) - fz(q) || p - q);
    ord.forEach(i => { const tm = T[i];
      const c = R.cars[i]; if (first || c.fresh) { c.fresh = 0; place(c, i, tm); c.stk = tm.stuck; c.lost = tm.lost || 0; c.ex = tm.ex || 0; c.fxn = (tm.fx && tm.fx.n) || 0; return; }
      const fx = tm.fx && tm.fx.n !== c.fxn ? tm.fx : null, was = c.stk; c.fxn = (tm.fx && tm.fx.n) || 0;
      if (was === 'sand' && tm.stuck === 'rope') { add(c, { k: 'air' }); sfx('rope'); }
      if (was && tm.stuck && (tm.ex || 0) > c.ex) add(c, { k: 'dig' }); else if (was === 'sand' && tm.stuck && (tm.lost || 0) > c.lost) add(c, { k: 'spin' });
      if (was && !tm.stuck) { const by = fx && fx.k === 'free' && fx.by !== i && R.cars[fx.by] ? fx.by : -1; add(c, by >= 0 ? { k: 'tow', by } : { k: 'self' }); /* طلعت من الغراز: تكمّل لأقرب أرض مستوية وتوقف فيها */ if (tm.frac > .0005 && tm.frac <= c.tf + 1e-6) add(c, { k: 'go', f0: tm.frac, f: tm.frac, b: G.batch }); }
      c.lost = tm.lost || 0; c.ex = tm.ex || 0;
      const win = S.mode === 'end' && S.win === i && tm.frac >= .999;
      if (tm.frac > c.tf + 1e-6 || (win && !c.fin && c.tf >= .999 && !c.todo.some(a => a.k === 'go'))) { const a = pend(c, i) || add(c, { k: 'go' }); a.f0 = a.on ? c.df : a.f0 == null ? c.tf : a.f0; a.f = tm.frac; a.win = win; a.cut = tm.cut && S.fork; a.bog = !was && !!tm.stuck; a.b = G.batch; a.on = false; if (S.last === i || !led) { G.next = i; led = true; } }
      else if (tm.frac < c.tf - 1e-6) add(c, { k: 'warp', f: tm.frac, st: fx && fx.k === 'storm' });
      else if (!was && tm.stuck) add(c, { k: 'bog' });
      if (fx) add(c, { k: 'fx', fx }); c.tf = tm.frac; c.stk = tm.stuck;
      if (tm.fx === undefined && tm.frac === 0 && c.df > .01) { place(c, i, tm); }
    });
    /* لو تراكمت المشاهد لأن المقدم سابقها: نختصر القديم */
    const n = R.cars.reduce((m, c) => m + c.todo.filter(a => scene(a.k)).length, 0); if (n > 3) R.cars.forEach((c, i) => { if ((G.busy && G.busy.c === c) || c.help) return; if (G.lead === i) G.lead = -1; if (c.todo.some(a => scene(a.k))) { const f = c.todo.filter(a => a.k === 'fx'); place(c, i, T[i]); f.forEach(a => add(c, a)); } });
  };
  D.reset = () => { if (G.busy && G.busy.a.k === 'tow') endTow(G.busy.a); say(null); G.busy = null; G.lead = -1; wire.hide(); R.cars.forEach(c => { c.todo = []; c.pt = null; c.help = null; c.v = c.slip = 0; }); };
  D.finish = i => { const c = R.cars[i], tm = R.state.teams[i]; if (c && tm) { place(c, i, tm); c.fin = Math.max(c.fin || 0, .5); } };
  function go(c, i, a, dt) {
    if (!a.on) {
      a.on = true; sync(c); let T; if (a.win) T = { s: TL + 15, o: 0 }; else { const F = n => { T = LN.rest(i, a.f * TL, n, other(i)); if (a.bog) T = bogAt(i, T, n); }; F(c.s + 5); /* موقف قريب ومايل بالعرض ما ينلحق بدركسون: نطلب أبعد */ const w = Math.abs(T.o - c.o); if (w > (T.s - c.s) * .4) { F(c.s + w / .4 + 4); if (a.bog && Math.abs(T.o - c.o) > (T.s - c.s) * .5) T.o = c.o + cl(T.o - c.o, -1, 1) * (T.s - c.s) * .4; } } if (T.s < c.s + 3) T.s = c.s + 3;
      const m = T.s - c.s, P = lanePath(c, i, T, a.cut); c.pt = path(P, cl(m / 7.5, 6.5, 19), a.bog ? 4.5 : 0); if (a.win) for (let k = 0; k < c.pt.V.length; k++) c.pt.V[k] = Math.min(c.pt.V[k], c.pt.S[k] > c.pt.L - 40 ? 6.5 : 99); a.T = T; { const e = LN.pos(T.s, T.o); c.hx = e.x; c.hz = e.z; } psi(c, 15); if (c.v < .5) sfx('go'); a.el = 0;
    }
    if (!(c.lim < 6)) a.el += dt; let done = follow(c, dt); if (!done && a.el > 14 + c.pt.L / 3) { /* احتياط: لو ضيّعت الدرب توقف مكانها بهدوء */ c.pt.end = 0; c.pt.V.fill(0); done = c.v < .1 || a.el > 22 + c.pt.L / 3; }
    const k = cl(c.pt.d / c.pt.L, 0, 1); c.df = a.f0 + (a.f - a.f0) * (a.win ? Math.min(1, c.pt.d / Math.max(1, c.pt.L - 15)) : k); if (a.win) c.fin = cl((c.pt.d - c.pt.L + 14) / 14, 0, 1);
    if (done) { c.df = a.f; c.s = a.T.s; sync(c); home(c); c.pt = null; if (a.bog) c.todo.splice(1, 0, { k: 'bog', n: a.n }); return true; } return false;
  }
  D.step = dt => {
    const S = R.state, T = S.teams, pk = R.cars.some(c => c.todo.some(a => a.k === 'tow' || a.k === 'self' || a.k === 'air')); if (pk !== G.pk) { G.pk = pk; document.documentElement.classList.toggle('njcap', pk); }
    R.cars.forEach((c, i) => {
      const tm = T[i]; if (!tm) return; c.slip = (c.slip || 0) * Math.exp(-dt * 5); c.rock = (c.rock || 0) * Math.exp(-dt * 6); if (c.help) return;
      const a = c.todo[0]; if (a && a.t == null) a.t = 0;
      if (!a) { const K = CR.of(c), w = tm.stuck || 'in'; if (K.st !== w && !(w === 'rope' && K.run === 'air' && !K.done)) { if (!!tm.stuck !== K.S.on || w === 'rope') { if (tm.stuck) CR.site(c, w); } K.aIn = false; CR.settle(c, w); } c.v = 0; c.acc *= Math.exp(-dt * 6); c.lat = 0; c.st *= Math.exp(-dt * .5); c.sinkT = tm.stuck ? sinkOf(tm) : 0; c.sink += (c.sinkT - c.sink) * Math.min(1, dt * 1.4); if (tm.stuck === 'rope' && (!G.busy) && R.star() === i && R.camOn(i)) cable(c, .5); return; }
      if (scene(a.k)) {
        if (G.busy && G.busy.a !== a) return; if (!G.busy) { if (!ready(c, i, a)) return; G.busy = { a, c, i, w: 0 }; }
        if (a.t === 0) { G.busy.w += dt; if (!R.camOn(i) && G.busy.w < 2.5) return; } if (a.k !== 'tow' && a.k !== 'self' && a.k !== 'air' && a.k !== 'bog') { c.sinkT = tm.stuck ? sinkOf(tm) : 0; c.sink += (c.sinkT - c.sink) * Math.min(1, dt * 1.1); }
        if (SC[a.k](c, a, dt)) { if (a.k === 'tow') { G.ret = a; } else if (a.k !== 'air') wire.hide(); c.todo.shift(); G.busy = null; G.hold = R.t + .5; say(null); }
      } else if (a.k === 'go') { if (!a.on && !c.pt && !ready(c, i, a)) return; if (G.next === i) { G.lead = i; G.next = -1; } if (go(c, i, a, dt)) { c.todo.shift(); if (G.lead === i && !c.todo.length) { G.lead = -1; G.last = i; G.hold = R.t + (S.mode === 'end' ? 4 : 1.8); } } }
      else if (a.k === 'warp') { if (a.t === 0 && !ready(c, i, a)) return; /* العاصفة تغطي كل شي، ونلقى السيارة رجعت ورا */ if (a.t === 0 && a.st) R.stormT = Math.max(R.stormT, 6); a.t += dt; const me = a.st && !R.free && (i === S.focus || i === R.star()); if (me && a.t > .7) R.cam.storm(true); if (a.t > (a.st ? 2 : 0)) { if (me) { R.cam.storm(false); R.snap = 1; } const q = LN.rest(i, a.f * TL, 0, other(i)); if (a.f <= .0005) put(c, LN.start(i)); else put(c, q); c.df = a.f; c.sink = tm.stuck ? sinkOf(tm) : 0; c.todo.shift(); } }
      else { c.todo.shift(); c.fxq = a.fx; }
    });
    /* السيارة اللي فزعت ترجع مكانها بعد ما تطلع من الصورة */
    if (G.ret) { const a = G.ret, H = R.cars[a.by]; a.r = (a.r || 0) + dt; if (H && H.help === a) { if (a.r < 3.5) follow(H, dt); if (a.r > 1.2 && (!R.inView(H.x, H.z) || a.r > 4) || R.camCut) { endTow(a); G.ret = null; } } else G.ret = null; }
  };
  /* مين نتابعه الحين: مشهد شغال، أو السيارة اللي تمشي، وإلا صاحب الدور (-1) */
  D.star = () => { if (G.busy) return G.busy.i; if (G.lead >= 0 && R.cars[G.lead]) return G.lead; if (R.t < (G.hold || 0) && G.last != null && R.cars[G.last]) return G.last; return -1; };
  D.scene = () => G.busy && G.busy.a.t > 0 || G.busy ? { k: G.busy.a.k, i: G.busy.i, by: G.busy.a.by, a: G.busy.a } : null;
  D.G = G; D.LN = LN; D.put = put; D.wire = wire; return D;
}
