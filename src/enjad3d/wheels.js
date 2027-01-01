/* جنوط الوكالة وكفراتها: كل سيارة لها جنط مرسوم على شكل جنطها الأصلي ومقاس كفرها.
   المقاسات داخل الجنط من ٠ (المركز) إلى ١ (الحافة)، ثم تنضرب في نسبة الجنط من الكفر.
   الوجه الظاهر نحو +z ونصف قطر الكفر ١، والتكبير على مقاس السيارة يصير وقت التركيب */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Q } from './quality.js';
const T = Math.PI * 2, D = Math.PI / 180, V2 = THREE.Vector2;
const flat = g => { const q = g.index ? g.toNonIndexed() : g; Object.keys(q.attributes).forEach(k => { if (k !== 'position' && k !== 'normal') q.deleteAttribute(k); }); return q; };
const lathe = (pr, n) => flat(new THREE.LatheGeometry(pr.map(p => new V2(p[0], p[1])), n).rotateX(Math.PI / 2));
const pol = (r, a) => [Math.cos(a) * r, Math.sin(a) * r];
/* الفتحة بين ذراعين: r0/r1 حدودها، h0/h1 نصف عرض الذراع عند السرّة وعند الحافة، sw لفّة الذراع بالدرجات */
const gap = (n, r0, h0, r1, h1, sw = 0, h2 = h1) => { const AN = 3, s = T / n, A = (r, h) => Math.asin(Math.min(.98, h / r)), a0 = A(r0, h0), a1 = A(r1, h1), b0 = s - A(r0, h0), b1 = s - A(r1, h2), k = sw * D, o = []; if (b0 - a0 > .02) o.push(pol(r0, a0)); for (let i = 0; i <= AN; i++) o.push(pol(r1, a1 + (b1 - a1) * i / AN + k)); o.push(b0 - a0 > .02 ? pol(r0, b0) : pol(r0, (a0 + b0) / 2)); return o; };
/* الشق داخل الذراع المزدوج */
const slot = (r0, h0, r1, h1, sw = 0) => [pol(r0, -h0 / r0), pol(r1, -h1 / r1 + sw * D), pol(r1, h1 / r1 + sw * D), pol(r0, h0 / r0)];
const oval = (r, a, x, y, n = 12) => Array.from({ length: n }, (_, i) => { const t = i * T / n, X = r + Math.cos(t) * x, Y = Math.sin(t) * y; return [X * Math.cos(a) - Y * Math.sin(a), X * Math.sin(a) + Y * Math.cos(a)]; });
const rot = (p, a) => p.map(([x, y]) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]);
/* مضلع بزوايا مدوّرة */
function path(P, q, hole) {
  const s = hole ? new THREE.Path() : new THREE.Shape(), n = P.length, N = Q.lv > 1 ? 3 : 1, pt = [];
  for (let i = 0; i < n; i++) { const a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], la = Math.hypot(a[0] - b[0], a[1] - b[1]), lc = Math.hypot(c[0] - b[0], c[1] - b[1]), turn = Math.abs(((Math.atan2(c[1] - b[1], c[0] - b[0]) - Math.atan2(b[1] - a[1], b[0] - a[0]) + T * 1.5) % T) - Math.PI); if (!q || turn < .5) { pt.push(b); continue; } const u = Math.min(q, la * .45, lc * .45), A = [b[0] + (a[0] - b[0]) * u / la, b[1] + (a[1] - b[1]) * u / la], C = [b[0] + (c[0] - b[0]) * u / lc, b[1] + (c[1] - b[1]) * u / lc]; for (let k = 0; k <= N; k++) { const t = k / N, m = 1 - t; pt.push([m * m * A[0] + 2 * m * t * b[0] + t * t * C[0], m * m * A[1] + 2 * m * t * b[1] + t * t * C[1]]); } }
  s.setFromPoints(pt.map(p => new V2(p[0], p[1]))); return s;
}
const lerp = (pr, r) => { if (r <= pr[0][0]) return pr[0][1]; for (let i = 1; i < pr.length; i++) if (r <= pr[i][0]) { const a = pr[i - 1], b = pr[i]; return a[1] + (b[1] - a[1]) * (r - a[0]) / (b[0] - a[0]); } return pr[pr.length - 1][1]; };

/* كل جنط: w الفتحات [عدد، دوران، شكل، تدوير]، b قطع فوق الوجه [عدد، دوران، شكل، ارتفاع، لون، تدوير]،
   f ميلان الوجه من السرّة للحافة، nut [عدد، بعدها، لونها]، cap [نصف قطر، ارتفاع، لون] */
const st6 = T / 12;
const RIMS = {
  patrol: { c: 'sil', w: [[5, 0, gap(5, .5, .23, .9, .29), .07]], b: [[5, 0, [[.52, -.2], [.93, -.265], [.93, -.09], [.72, -.075], [.72, .075], [.93, .09], [.93, .265], [.52, .2]], .02, 'rim', .02]], f: [[0, .02], [.45, .02], [1, -.01]], nut: [6, .33, 'blk'], cap: [.17, .06, 'dark'], ring: [.47, .03] },
  pajero: { c: 'sil', w: [[7, 0, gap(7, .38, .085, .89, .2, 4, .16), .1]], f: [[0, 0], [.4, .035], [1, -.04]], nut: [6, .28, 'blk'], cap: [.17, .06, 'rim'] },
  lc: { c: 'sil', w: [[5, 0, gap(5, .34, .165, .9, .19), .06]], b: [-.112, 0, .112].map(y => [5, 0, [[.4, y - .034], [.93, y - .038], [.93, y + .038], [.4, y + .034]], .022, 'rim', .012]), f: [[0, -.02], [.35, .02], [1, -.01]], nut: [5, .27, 'blk'], cap: [.16, .05, 'rim'] },
  fortuner: { c: 'blk', lip: 'mac', hn: 1, w: [[6, 0, gap(6, .36, .135, .92, .21), .06], [6, 0, slot(.46, .016, .92, .075), .03]], b: [1, -1].map(g => [6, 0, [[.16, 0], [.4, g * .01], [.5, g * .036], [.95, g * .085], [.95, g * .195], [.5, g * .145], [.36, g * .12], [.16, g * .07]], .024, 'mac', .015]), f: [[0, .01], [.4, .02], [1, 0]], nut: [6, .27, 'blk'], cap: [.19, .075, 'mac'] },
  hilux: { c: 'gun', lip: 'mac', hn: 1, w: [[6, 0, gap(6, .33, .115, .92, .2), .05], [6, 0, slot(.36, .014, .92, .05), .015]], b: [1, -1].map(g => [6, 0, [[.24, g * .028], [.95, g * .066], [.95, g * .178], [.24, g * .092]], .022, 'mac', .012]), f: [[0, -.04], [.35, .01], [1, .005]], nut: [6, .28, 'blk'], cap: [.17, .05, 'gun'] },
  fj: { c: 'gry', lip: 'mac', w: [[8, T / 16, oval(.65, 0, .15, .125), 0]], f: [[0, .02], [.42, .035], [.8, 0], [1, -.05]], nut: [6, .28, 'blk'], cap: [.2, .1, 'rim'], ring: [.41, .025] },
  tacoma: { c: 'blk', at: 1, hn: 1, w: [[6, 0, gap(6, .4, .165, .92, .27), .05], [6, 0, [[.44, 0], [.6, -.09], [.92, -.15], [.92, .15], [.6, .09]], .04]], b: [1, -1].map(g => [6, 0, [[.3, g * .02], [.6, g * .115], [.95, g * .175], [.95, g * .24], [.58, g * .17], [.3, g * .085]], .02, 'gun', .01]), f: [[0, -.02], [.4, .02], [1, 0]], nut: [6, .28, 'gun'], cap: [.19, .06, 'dark'], red: 1 },
  gclass: { c: 'mat', lip: 'mac', cal: 1, w: [[5, 0, gap(5, .36, .175, .92, .165), .1]], b: [1, -1].map(g => [5, 0, [[.24, g * .045], [.96, g * .035], [.96, g * .16], [.26, g * .165]], .03, 'rim', .02]), f: [[0, -.03], [.35, .02], [1, 0]], nut: [5, .23, 'chr'], cap: [.14, .04, 'gry'] },
  prado: { c: 'sil', w: [[6, 0, gap(6, .36, .115, .9, .235, 6, .19), .09]], b: [[6, 0, [[.4, .0], [.92, .06], [.92, .2], [.62, .105], [.4, .07]], .008, 'rim', .02]], f: [[0, -.01], [.35, .035], [1, -.04]], nut: [6, .285, 'blk'], cap: [.18, .055, 'rim'] },
  tahoe: { c: 'sil', w: [[5, 0, gap(5, .52, .24, .88, .33), .05]], b: [[5, 0, [[.82, -.26], [.95, -.26], [.95, .26], [.82, .26]], -.015, 'rim', .015], [5, T / 10, [[.33, 0], [.5, -.1], [.5, .1]], .01, 'mac', .01]], f: [[0, .01], [.45, .03], [1, -.01]], nut: [6, .27, 'back', .055], cap: [.1, .012, 'rim'] },
  raptor: { c: 'gun', at: 1, w: [[6, 0, gap(6, .4, .1, .8, .255), .05], [6, 0, [[.6, 0], [.8, -.115], [.8, .115]], .03]], b: [[12, T / 24, [[.83, -.2], [.97, -.232], [.97, .232], [.83, .2]], .03, 'rim', .01], [6, 0, [[.28, -.05], [.55, -.045], [.55, .045], [.28, .05]], .02, 'rim', .01]], bolts: [24, .9], f: [[0, -.06], [.4, -.03], [.82, 0], [1, 0]], nut: [6, .27, 'blk'], cap: [.17, .05, 'dark'] },
  yukon: { c: 'sil', w: [[6, T / 12, gap(6, .6, .235, .88, .27), .07]], f: [[0, .02], [.5, .02], [1, -.02]], nut: [0, 0, 'dark'], cap: [.46, .07, 'rim'] },
  suburban: { c: 'stl', st: 'dish', lip: 'mac', nut: [8, .32, 'dark'], ns: 1.35, cap: [.21, .1, 'dark'] },
  sierra: { c: 'sil', w: [[6, 0, gap(6, .36, .145, .9, .175), .06]], b: [[6, 0, [[.38, -.115], [.74, -.128], [.74, .128], [.38, .115]], .024, 'rim', .015], [6, 0, [[.79, -.08], [.94, -.08], [.94, .08], [.79, .08]], .02, 'rim', .015]], f: [[0, -.01], [.35, .015], [1, 0]], nut: [6, .28, 'blk'], cap: [.17, .05, 'rim'] },
  silverado: { c: 'sil', hn: 1, w: [[6, 0, gap(6, .4, .145, .92, .215, 3), .07], [6, 0, [[.48, 0], [.7, -.03], [.92, -.03], [.92, .1], [.7, .045]], .03]], b: [[6, 0, [[.33, .03], [.62, .06], [.95, .12], [.95, .25], [.62, .15], [.33, .12]], .02, 'rim', .015], [6, 0, [[.33, -.03], [.62, -.05], [.95, -.045], [.95, -.17], [.62, -.14], [.33, -.12]], .02, 'rim', .015]], f: [[0, -.02], [.4, .025], [1, -.01]], nut: [6, .28, 'blk'], cap: [.17, .05, 'rim'] },
  pathfinder: { c: 'sil', w: [[6, 0, gap(6, .46, .2, .84, .24), .06]], b: [[6, 0, [[.44, -.165], [.93, -.2], [.93, .2], [.44, .165]], .02, 'rim', .02]], f: [[0, -.02], [.4, .01], [1, 0]], nut: [6, .22, 'chr'], cap: [.12, .04, 'gry'], ring: [.36, .012] },
  hiluxth: { c: 'stl', st: 'steel', m: 16, hr: .056, nut: [5, .27, 'chr'], cap: [.19, .1, 'dark', 5] },
  hiluxjp: { c: 'stl', st: 'steel', m: 14, hr: .066, nut: [5, .25, 'chr'], cap: [.13, .09, 'dark'] },
  corolla: { c: 'sil', w: [[5, 0, gap(10, .38, .05, .91, .115, 0, .06), .02], [5, T / 10, gap(10, .38, .05, .91, .06, 0, .115), .02]], b: [[5, 0, [[.2, -.04], [.95, -.1], [.95, .1], [.2, .04]], .012, 'rim', .015], [5, T / 10, [[.3, -.02], [.95, -.045], [.95, .045], [.3, .02]], .006, 'rim', .01]], f: [[0, -.02], [.35, .02], [1, -.02]], nut: [5, .25, 'blk'], hn: 1, cap: [.16, .06, 'gry'] }
};
/* لون ولمعة كل جزء */
const COL = { sil: [128, 132, 137, .72, .38], gry: [104, 108, 113, .75, .4], stl: [112, 115, 118, .6, .45], gun: [52, 55, 60, .7, .4], blk: [24, 25, 28, .55, .3], mat: [30, 31, 34, .4, .55], mac: [186, 190, 195, .9, .22], dark: [30, 31, 33, .4, .55], back: [15, 16, 17, .2, .85], chr: [215, 219, 224, 1, .16], disc: [46, 48, 51, .7, .5], red: [176, 24, 22, .15, .4] };
export function paintGeo(g, c) { const n = g.attributes.position.count, cc = new Uint8Array(n * 4), mr = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { cc.set([c[0], c[1], c[2], 255], i * 4); mr.set([c[3] * 255, c[4] * 255, 0, 0], i * 4); } g.setAttribute('cc', new THREE.BufferAttribute(cc, 4, true)); g.setAttribute('mr', new THREE.BufferAttribute(mr, 4, true)); return g; }
const RC = {}, TC = {};
export function factoryRim(w) {
  const key = w.s + w.ri + w.hw + Q.lv; if (RC[key]) return RC[key];
  const S = RIMS[w.s], ri = w.ri, hw = w.hw, hi = Q.lv > 1, z0 = hw * .66, out = [], add = (g, c) => out.push(paintGeo(flat(g), COL[c === 'rim' ? S.c : c]));
  const F = S.f || [[0, 0], [1, 0]], bend = g => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const r = Math.hypot(p.getX(i), p.getY(i)); p.setZ(i, p.getZ(i) + lerp(F, r / ri)); } g.computeVertexNormals(); return g; };
  const slab = (sh, d, bv, z) => { const g = flat(new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelOffset: -bv, bevelSegments: hi ? 2 : 1, steps: 1, curveSegments: 6 })); g.scale(ri, ri, ri); g.translate(0, 0, z); return bend(g); };
  /* الحافة والبرميل والفحمات */
  add(lathe([[ri - .05, hw * .62], [ri - .028, hw * .76], [ri - .018, hw * .9], [ri + .008, hw * .94], [ri + .014, hw * .85], [ri - .01, hw * .8]].reverse(), hi ? 56 : 28), 'rim'); if (S.lip) add(lathe([[ri - .024, hw * .86], [ri - .014, hw * .945], [ri + .004, hw * .955], [ri + .012, hw * .9]].reverse(), hi ? 56 : 28), S.lip);
  add(lathe([[ri - .01, hw * .85], [ri - .045, hw * .55], [ri - .06, -hw * .1], [ri - .04, -hw * .85]], hi ? 40 : 24), 'back');
  add(new THREE.CircleGeometry(ri - .045, 24).translate(0, 0, -hw * .35), 'back');
  const zf = r => z0 + lerp(F, r);
  let cz = zf(0);
  if (S.st === 'steel') {
    /* حديد: صحن غاطس وحافة مرفوعة وحولها فتحات صغيرة مدوّرة */
    const A = hw * .5, B = hw * .78, rb = .74, za = r => B + (A - B) * (r - .63) / (.86 - .63);
    add(lathe([[0, hw * .5], [.3, hw * .5], [.36, hw * .42], [.46, hw * .44], [.53, hw * .74], [.58, B + .004], [.63, B - .006], [.86, A], [.93, A + .004], [.96, hw * .7]].map(([r, z]) => [r * ri, z]).reverse(), hi ? 64 : 32), 'rim');
    for (let k = 0; k < S.m; k++) add(new THREE.CircleGeometry(S.hr * ri, hi ? 16 : 10).rotateY(Math.atan2(B - A, .23 * ri)).translate(rb * ri, 0, za(rb) + .004).rotateZ((k + .5) * T / S.m), 'back');
    cz = hw * .5;
  } else if (S.st === 'dish') {
    /* صحن حديد أملس: حلقة مرفوعة وشقوق رفيعة حولها ولوح المسامير لامع */
    add(lathe([[0, hw * .6], [.4, hw * .6], [.43, hw * .52], [.55, hw * .46], [.66, hw * .7], [.72, hw * .72], [.78, hw * .64], [.82, hw * .46], [.93, hw * .5], [.96, hw * .7]].map(([r, z]) => [r * ri, z]).reverse(), hi ? 64 : 32), 'rim');
    add(new THREE.RingGeometry(.19 * ri, .41 * ri, 40).translate(0, 0, hw * .6 + .003), 'mac');
    for (let k = 0; k < 4; k++) add(new THREE.RingGeometry(.815 * ri, .865 * ri, 10, 1, k * T / 4 + .35, .85).translate(0, 0, hw * .47 + .006), 'back');
    cz = hw * .6;
  } else {
    const sh = new THREE.Shape(); sh.absarc(0, 0, .965, 0, T, false); sh.curveSegments = hi ? 24 : 16;
    S.w.forEach(([n, o, P, q]) => { for (let k = 0; k < n; k++) sh.holes.push(path(rot(P, o + k * T / n + T / 4), q, true)); });
    const g = flat(new THREE.ExtrudeGeometry(sh, { depth: .09, bevelEnabled: true, bevelThickness: .03, bevelSize: .022, bevelOffset: -.022, bevelSegments: hi ? 2 : 1, steps: 1, curveSegments: hi ? 28 : 14 })); g.scale(ri, ri, ri); g.translate(0, 0, z0 - .12 * ri); add(bend(g), 'rim');
    (S.b || []).forEach(([n, o, P, z, c, q]) => { for (let k = 0; k < n; k++) add(slab(path(rot(P, o + k * T / n + T / 4), q), .02, Math.min(.018, .02), z0 + (z - .038) * ri), c); });
    if (S.ring) add(lathe([[0, S.ring[1] * ri + .004], [S.ring[0] - .03, S.ring[1] * ri + .004], [S.ring[0], -.01]].map(([r, z]) => [r * ri, zf(.2) + z]).reverse(), 40), 'rim');
    if (S.bolts) for (let k = 0; k < S.bolts[0]; k++) { const [x, y] = pol(S.bolts[1] * ri, (k + .5) * T / S.bolts[0]); add(new THREE.CylinderGeometry(.013, .013, .014, 6).rotateX(Math.PI / 2).translate(x, y, z0 + .03 * ri), 'dark'); }
    if (S.ring) cz += S.ring[1] * ri;
  }
  { const [n, r, c, s] = S.nut, R = (s || .042 * (S.ns || 1)) * ri; for (let k = 0; k < n; k++) { const [x, y] = pol(r * ri, k * T / n + T / 4 + (S.hn ? T / n / 2 : 0)); if (s) add(new THREE.CircleGeometry(R, 12).translate(x, y, cz + .006 + lerp(F, r) - F[0][1]), c); else { if (!S.st) add(new THREE.CircleGeometry(R * 1.75, hi ? 12 : 8).translate(x, y, zf(r) + .003 + (S.ring ? S.ring[1] * ri + .004 : 0)), 'dark'); add(new THREE.CylinderGeometry(R * .85, R, .05 * ri, 6).rotateX(Math.PI / 2).translate(x, y, Math.max(cz, zf(r)) + .015), c === 'blk' ? 'dark' : c); } } }
  { const [r, h, c, sides] = S.cap; if (sides) add(new THREE.CylinderGeometry(r * .82 * ri, r * ri, h * ri + .03, sides).rotateX(Math.PI / 2).translate(0, 0, cz + (h * ri) / 2 - .01), c); else add(lathe([[0, h * 1.05], [r * .72, h], [r * .92, h * .75], [r, h * .2], [r, -.08]].map(([a, z]) => [a * ri, cz + z * ri]).reverse(), hi ? 28 : 16), c);
    if (S.st === 'dish') add(new THREE.TorusGeometry(r * ri, .008, 5, 28).translate(0, 0, cz + .02), 'chr');
    if (S.red) add(new THREE.RingGeometry(r * .55 * ri, r * .68 * ri, 24).translate(0, 0, cz + h * ri * 1.06 + .002), 'red'); }
  add(new THREE.CylinderGeometry(ri * .62, ri * .62, .03, hi ? 30 : 18).rotateX(Math.PI / 2).translate(0, 0, hw * .02), 'disc');
  if (S.cal) add(new THREE.RingGeometry(ri * .5, ri * .8, 10, 1, 2.3, .9).translate(0, 0, hw * .2), 'red');
  return RC[key] = mergeGeometries(out);
}
/* كفر الوكالة: جدار أملس، كتف مدوّر، ومداس طرق خفيف. at = كفر بر من الوكالة (رابتر وتاكوما) بمكعبات أوضح */
export function factoryTyre(w) {
  const at = !!(RIMS[w.s] || {}).at, key = w.ri + '/' + w.hw + at + (w.own || '') + Q.lv; if (TC[key]) return TC[key]; const { ri, hw } = w, hi = Q.lv > 1, S = 1 - ri;
  const pr = [[ri - .015, -hw * .78], [ri + .02, -hw * .88], [ri + S * .2, -hw * .97], [ri + S * .5, -hw], [ri + S * .74, -hw * .965], [.955, -hw * .88], [.985, -hw * .76], [.994, -hw * .6]];
  (hi ? [-.42, -.14, .14, .42] : Q.lv ? [-.3, 0, .3] : [-.2, .2]).forEach(z => pr.push([.996, z * hw - .016], [.974, z * hw - .012], [.974, z * hw + .012], [.996, z * hw + .016]));
  pr.push([.994, hw * .6], [.985, hw * .76], [.955, hw * .88], [ri + S * .74, hw * .965], [ri + S * .5, hw], [ri + S * .24, hw * .985], [ri + S * .22, hw * 1.0], [ri + S * .19, hw * .97], [ri + .02, hw * .88], [ri - .015, hw * .78]);
  const o = [lathe(pr, hi ? 56 : Q.lv ? 36 : 28)], n = at ? (hi ? 50 : 30) : (hi ? 54 : 26), p = T / n;
  for (let k = 0; k < n; k++) [1, -1].forEach(sg => { const b = new THREE.BoxGeometry(at ? .06 : .034, p * (at ? .68 : .74), hw * (at ? .36 : .2)); b.translate(at ? .957 : .966, 0, sg * hw * (at ? .77 : .67)); if (!at) b.rotateY(0); b.rotateZ((k + (sg > 0 ? 0 : .5)) * p); o.push(flat(b)); });
  if (w.own) o.push(lathe([[ri - .02, hw * .7], [ri - .05, 0], [ri - .05, -hw * .8]], 36), flat(new THREE.CircleGeometry(ri - .05, 36).translate(0, 0, -hw * .4)));
  return TC[key] = mergeGeometries(o);
}
/* لون الجنط ونسبته للنسخة البعيدة */
export const farRim = w => w.own ? [w.ri, w.c || [140, 144, 149, .75, .35]] : [w.ri, COL[RIMS[w.s].c === 'blk' && RIMS[w.s].lip ? 'gry' : RIMS[w.s].c]];
