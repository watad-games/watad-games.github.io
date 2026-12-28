/* مدينة الأسرة ثلاثية الأبعاد: كل أسرة تبني مدينتها النجدية في البر، طين وشرافات ونخل وواحة وسط الأراضي.
   يُبنى بـ esbuild إلى src/madina3d.js ويتحمّل فقط لما تفتح اللعبة. */
import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { mats, teamMat, Bld, drop, cityMat, groundMat } from './batch.js';
import { loadFolk, folkReady, crowdInit, crowdFrame, builders } from './crowd.js';
import { loadSnd, sndInit, sndFrame, sfx, sndMute, sndMuted } from './snd.js';
import { fbm, sstep, hash, nafud, noiseTex, WIND, saduBand, cnv, rippleTex, pondTex, sideView } from '../enjad3d/sand.js';
import { Q, tuner, prep } from '../enjad3d/quality.js';

const V3 = THREE.Vector3, PI = Math.PI;
function rnd(seed) { let s = (seed * 9301 + 49297) % 233280; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }

/* صندوق قاعدته على الأرض، والخامة تتكرر حسب المقاس */
const GC = {};
function box(w, h, d) {
  const k = 'b' + w + '_' + h + '_' + d; if (GC[k]) return GC[k];
  const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); const uv = g.attributes.uv, s = .55;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) { const j = f * 4 + i; uv.setXY(j, uv.getX(j) * dims[f][0] * s, uv.getY(j) * dims[f][1] * s); }
  return GC[k] = g;
}
function cyl(rt, rb, h, seg = 14, open = false) { const k = 'c' + rt + '_' + rb + '_' + h + '_' + seg + open; if (GC[k]) return GC[k]; const g = new THREE.CylinderGeometry(rt, rb, h, seg, 1, open); g.translate(0, h / 2, 0); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * rb * 3.4 * .55, uv.getY(i) * h * .55); return GC[k] = g; }
function sph(r, w = 10, h = 8) { const k = 's' + r + w; return GC[k] || (GC[k] = new THREE.SphereGeometry(r, w, h)); }
function cone(r, h, seg = 10) { const k = 'k' + r + '_' + h + seg; if (GC[k]) return GC[k]; const g = new THREE.ConeGeometry(r, h, seg); g.translate(0, h / 2, 0); return GC[k] = g; }
/* شُرفة نجدية مدرّجة */
function crenG() {
  if (GC.cren) return GC.cren;
  const s = new THREE.Shape(); const pts = [[-.26, 0], [.26, 0], [.26, .14], [.17, .14], [.17, .27], [.08, .27], [.08, .42], [-.08, .42], [-.08, .27], [-.17, .27], [-.17, .14], [-.26, .14]];
  s.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach(p => s.lineTo(p[0], p[1])); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: .14, bevelEnabled: false }); g.translate(0, 0, -.07); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * .5, uv.getY(i) * .5);
  return GC.cren = g;
}
/* شرافات على حواف مستطيل (w×d) ارتفاعه y */
function crenRect(b, mat, w, d, y, x0 = 0, z0 = 0, ry = 0, step = .66, skipFront = 0) {
  const c = Math.cos(ry), s = Math.sin(ry), P = (lx, lz) => [x0 + lx * c + lz * s, z0 - lx * s + lz * c];
  const nx = Math.max(2, Math.round(w / step)), nz = Math.max(2, Math.round(d / step));
  for (let i = 0; i <= nx; i++) { const lx = -w / 2 + w * i / nx; let p = P(lx, d / 2 - .07); if (!(skipFront && Math.abs(lx) < skipFront)) b.add(crenG(), mat, p[0], y, p[1], ry); p = P(lx, -d / 2 + .07); b.add(crenG(), mat, p[0], y, p[1], ry); }
  for (let i = 1; i < nz; i++) { const lz = -d / 2 + d * i / nz; let p = P(w / 2 - .07, lz); b.add(crenG(), mat, p[0], y, p[1], ry + PI / 2); p = P(-w / 2 + .07, lz); b.add(crenG(), mat, p[0], y, p[1], ry + PI / 2); }
}
function crenRing(b, mat, r, y, n) { for (let i = 0; i < n; i++) { const a = i / n * PI * 2; b.add(crenG(), mat, Math.cos(a) * r, y, Math.sin(a) * r, -a + PI / 2); } }
/* نافذة مثلثية نجدية (ثقوب صغيرة) على وجه مستطيل */
function triWin(b, x, y, z, ry, s = 1) {
  const M = mats(), c = Math.cos(ry), sn = Math.sin(ry), off = (lx) => [x + lx * c, z - lx * sn];
  [[0, .28], [-.11, .14], [.11, .14], [-.22, 0], [0, 0], [.22, 0]].forEach(([lx, ly]) => { const p = off(lx * s); b.add(box(.12 * s, .12 * s, .06), M.win, p[0], y + ly * s, p[1], ry); });
}
function spout(b, x, y, z, ry) { b.add(cyl(.06, .06, .55, 6), mats().wood, x, y, z, ry, 1, PI / 2, 0); }

/* ========== المباني ========== */
const BLD = {};
BLD.tent = (col) => {
  const M = mats(), b = new Bld();
  const roofL = new THREE.BoxGeometry(4.4, .06, 1.75), roofR = roofL;
  b.add(roofL, M.hair, 0, 1.75, -.78, 0, 1, .32); b.add(roofR, M.hair, 0, 1.75, .78, 0, 1, -.32);
  b.add(box(4.4, 1.45, .05), M.hair, 0, 0, -1.55); b.add(box(.05, 1.6, 3.1), M.hair, -2.2, 0, 0); b.add(box(.05, 1.6, 3.1), M.hair, 2.2, 0, 0);
  [-1.6, 0, 1.6].forEach(x => b.add(cyl(.05, .05, 2.05, 6), M.wood, x, 0, 0));
  [-1.9, 1.9].forEach(x => b.add(cyl(.04, .04, 1.4, 6), M.wood, x, 0, 1.55));
  b.add(new THREE.PlaneGeometry(4.2, .55), teamMat('sadu', col), 0, 1.33, 1.6);
  b.add(new THREE.PlaneGeometry(2.6, 1.6).rotateX(-PI / 2), teamMat('sadu', col), 0, .02, .1);
  b.add(cyl(.32, .36, .12, 10), M.stone, .9, 0, 2.3); b.add(cone(.12, .35, 6), M.glow, .9, .1, 2.3);
  [-.6, .1].forEach(x => b.add(box(.7, .22, .35), teamMat('cloth', col), x, 0, -1.1));
  return { g: b.mesh(), h: 2.2 };
};
BLD.house = (col, slot, id, lv = 1) => {
  const M = mats(), b = new Bld(), r = rnd(slot * 7 + 3), h1 = 3 + r() * .5, two = lv > 1 || slot % 3 !== 2, h2 = 2.4;
  b.add(box(3.6, h1, 3.6), M.mud); b.add(box(3.66, .45, 3.66), M.mudDark); b.add(box(3.7, .14, 3.7), M.plaster, 0, h1 - .14, 0);
  crenRect(b, M.plaster, 3.6, 3.6, h1, 0, 0, 0, .6);
  b.add(box(.95, 1.7, .12), teamMat('door', col), .5, 0, 1.79); b.add(box(1.15, .16, .16), M.plaster, .5, 1.7, 1.82);
  triWin(b, -.9, h1 - .75, 1.81, 0); triWin(b, 1.81, h1 - .75, -.5, PI / 2); triWin(b, -1.81, h1 - .75, .4, -PI / 2);
  b.add(box(.45, .5, .08), M.wood, -.9, 1.1, 1.82);
  spout(b, -1.2, h1 - .3, 1.95, 0); spout(b, 1.95, h1 - .3, 1, PI / 2);
  if (two) {
    const ox = r() < .5 ? -.75 : .75; b.add(box(2, h2, 2), M.mud, ox, h1, -.75); b.add(box(2.06, .14, 2.06), M.plaster, ox, h1 + h2 - .14, -.75); crenRect(b, M.plaster, 2, 2, h1 + h2, ox, -.75, 0, .5);
    triWin(b, ox, h1 + h2 - .75, .26, 0); spout(b, ox + .6, h1 + h2 - .3, .4, 0);
    b.add(new THREE.PlaneGeometry(1.4, .7), teamMat('sadu', col), ox, h1 + .9, .27);
    /* المرحلة الثانية: ملحق ومظلة سدو. الثالثة: روشن فوق وشرفة أعلى */
    if (lv > 1) { b.add(box(1.5, 2.1, 2.4), M.mud, -ox * 2.05, h1, .3); b.add(box(1.56, .12, 2.46), M.plaster, -ox * 2.05, h1 + 1.98, .3); crenRect(b, M.plaster, 1.5, 2.4, h1 + 2.1, -ox * 2.05, .3, 0, .5); triWin(b, -ox * 2.05, h1 + 1.2, 1.51, 0, .9); b.add(new THREE.PlaneGeometry(1.7, 1.1), teamMat('sadu', col), .5, 2.25, 2.25, 0, 1, -.9); [-.25, 1.25].forEach(x => b.add(cyl(.04, .04, 1.95, 5), M.wood, x, 0, 2.65)); }
    if (lv > 2) { const y = h1 + h2; b.add(box(1.5, 1.9, 1.5), M.plaster, ox, y, -.85); crenRect(b, M.plaster, 1.5, 1.5, y + 1.9, ox, -.85, 0, .45); triWin(b, ox, y + 1.05, -.09, 0, .8); b.add(box(.9, 1, .4), M.woodL, -1, 1.15, 1.95); b.add(box(.7, .75, .05), M.win, -1, 1.28, 2.16); b.add(box(1.05, .1, .5), M.wood, -1, 2.15, 1.95); b.add(cyl(.03, .03, 1.5, 5), M.wood, ox, y + 1.9, -.85); b.add(new THREE.PlaneGeometry(.8, .45), teamMat('cloth', col), ox + .4, y + 3.1, -.85); }
  } else { b.add(box(.9, .9, .06), teamMat('cloth', col), 1, h1, -1); b.add(cyl(.03, .03, 1.2, 5), M.wood, 1.5, h1, -1.2); }
  return { g: b.mesh(), h: h1 + (two ? h2 : 0) + (lv > 2 ? 2 : 0) };
};
BLD.well = () => {
  const M = mats(), b = new Bld();
  b.add(cyl(1, 1.05, .85, 16, true), M.stone); b.add(cyl(.82, .82, .85, 16, true), M.stone); b.add(new THREE.RingGeometry(.82, 1, 16).rotateX(-PI / 2), M.stone, 0, .85, 0);
  b.add(new THREE.CircleGeometry(.82, 16).rotateX(-PI / 2), M.water, 0, .5, 0);
  [-.95, .95].forEach(x => b.add(box(.14, 2.4, .14), M.wood, x, 0, 0)); b.add(box(2.1, .12, .12), M.wood, 0, 2.3, 0);
  b.add(new THREE.TorusGeometry(.2, .05, 6, 14), M.woodL, 0, 2.1, 0); b.add(cyl(.01, .01, 1.3, 4), M.rope, 0, .8, 0); b.add(cyl(.16, .12, .25, 8), M.wood, 0, .7, 0);
  b.add(box(1.6, .35, .55), M.stone, 0, 0, 1.6); b.add(box(1.4, .02, .4), M.water, 0, .3, 1.6);
  return { g: b.mesh(), h: 2.5 };
};
BLD.farm = (col, slot, id, lv = 1) => {
  const M = mats(), b = new Bld(), r = rnd(slot * 13 + 5), W = 5.2, D = 4;
  b.add(box(W, .12, D), M.field);
  [[W, .45, .25, 0, -D / 2], [W, .45, .25, 0, D / 2], [.25, .45, D, -W / 2, 0], [.25, .45, D, W / 2, 0]].forEach(([w, h, d, x, z]) => b.add(box(w, h, d), M.mud, x, 0, z));
  for (let i = 0; i < 7; i++) { const x = -W / 2 + .55 + i * .68; for (let j = 0; j < 6; j++) { const z = -D / 2 + .45 + j * .6, s = (.7 + r() * .5) * (1 + lv * .22); if (lv > 1 && i > 4) { if (j % 2) continue; b.add(cyl(.05, .06, .8, 5), M.wood, x, .12, z); b.add(new THREE.DodecahedronGeometry(.5, 1), M.crop, x, 1.15, z, r() * 3); for (let k = 0; k < 4; k++) b.add(sph(.09, 6, 5), M.dates, x + Math.cos(k * 1.7) * .46, 1 + (k % 2) * .3, z + Math.sin(k * 1.7) * .46); continue; } b.add(cone(.17, .42, 5), (i + j) % 3 ? M.crop : M.crop2, x, .12, z, 0, s); if (lv > 2 && (i + j) % 2) b.add(sph(.1, 6, 5), M.sack1, x + .14, .22, z); } }
  b.add(box(.25, .05, D - .2), M.water, -W / 2 - .3, .12, 0);
  /* المرحلة الثالثة: دولاب ماء ومعرّش */
  if (lv > 2) { const X = -W / 2 - .35; b.add(new THREE.TorusGeometry(1, .07, 6, 22), M.wood, X, 1.15, 0, PI / 2); for (let k = 0; k < 8; k++) { const a = k * PI / 4; b.add(box(.05, .95, .05), M.wood, X, 1.15, 0, 0, 1, a); b.add(box(.3, .22, .2), M.woodL, X, 1.05 + Math.cos(a), Math.sin(a)); } [-.3, .3].forEach(dx => b.add(box(.1, 1.3, .1), M.wood, X + dx, 0, 0)); [[-1.9, -1.6], [.3, -1.6], [-1.9, 1.6], [.3, 1.6]].forEach(([x, z]) => b.add(cyl(.05, .05, 2, 5), M.wood, x, 0, z)); for (let k = 0; k < 7; k++) b.add(box(2.4, .05, .08), M.woodL, -.8, 2, -1.6 + k * .53); for (let k = 0; k < 9; k++) b.add(new THREE.DodecahedronGeometry(.26 + r() * .16, 0), M.crop2, -1.9 + r() * 2.2, 2.08, -1.6 + r() * 3.2); }
  b.add(cyl(.05, .05, 1.5, 5), M.wood, W / 2 - .5, 0, D / 2 - .4); b.add(box(.7, .05, .05), M.wood, W / 2 - .5, 1.15, D / 2 - .4); b.add(sph(.13), M.shm, W / 2 - .5, 1.5, D / 2 - .4); b.add(box(.36, .5, .14), teamMat('cloth', col), W / 2 - .5, .75, D / 2 - .4);
  return { g: b.mesh(), h: lv > 2 ? 2.6 : 1.6 };
};
BLD.lamp = () => {
  const M = mats(), b = new Bld();
  [11, 6, 1, -3.5].forEach(z => [-1.75, 1.75].forEach(x => {
    b.add(cyl(.07, .09, 2.3, 6), M.wood, x, 0, z); b.add(box(.36, .44, .36), M.dark, x, 2.3, z); b.add(box(.27, .36, .38), M.glow, x, 2.34, z); b.add(box(.38, .27, .27), M.glow, x, 2.38, z); b.add(cone(.28, .25, 4), M.dark, x, 2.74, z, PI / 4);
  }));
  return { g: b.mesh(), h: 2.8, lamp: true };
};
BLD.tower = (col) => {
  const M = mats(), b = new Bld(), H = 8.2;
  b.add(cyl(1.05, 1.55, H, 18), M.mud); b.add(cyl(1.58, 1.6, .5, 18), M.mudDark); b.add(cyl(1.12, 1.12, .2, 18), M.plaster, 0, H - .2, 0); b.add(cyl(1.0, 1.24, .14, 18), M.plaster, 0, H * .55, 0);
  crenRing(b, M.plaster, .98, H, 9);
  for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .4, y = 2 + i * 1.4, rr = 1.5 - (y / H) * .45; triWin(b, Math.sin(a) * rr, y, Math.cos(a) * rr, a, .9); }
  b.add(box(.75, 1.4, .2), M.wood, 0, 0, 1.5); b.add(cyl(.04, .04, 2.2, 5), M.wood, 0, H, 0); b.add(new THREE.PlaneGeometry(1.1, .65), teamMat('cloth', col), .58, H + 1.75, 0);
  return { g: b.mesh(), h: H + 2, flag: [0, H + 1.75, 0] };
};
BLD.wall = (col) => {
  const M = mats(), b = new Bld(), E = 14.3, H = 2.3, T = .55;
  const seg = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(x1 - x0, z1 - z0) + PI / 2, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; b.add(box(L, H, T), M.mud, cx, 0, cz, a); b.add(box(L + .02, .35, T + .06), M.mudDark, cx, 0, cz, a); b.add(box(L, .1, T + .08), M.plaster, cx, H - .1, cz, a); const n = Math.round(L / .66); for (let i = 0; i <= n; i++) { const t = i / n; b.add(crenG(), M.plaster, x0 + (x1 - x0) * t, H, z0 + (z1 - z0) * t, a); } };
  seg(-E, -E, E, -E); seg(-E, -E, -E, E); seg(E, -E, E, E); seg(-E, E, -2.3, E); seg(2.3, E, E, E);
  [[-E, -E], [E, -E], [-E, E], [E, E]].forEach(([x, z]) => { b.add(cyl(.8, 1.05, 3.4, 14), M.mud, x, 0, z); b.add(cyl(.86, .86, .12, 14), M.plaster, x, 3.28, z); crenRing(b, M.plaster, .78, 3.4, 7); });
  [-2.3, 2.3].forEach(x => { b.add(box(1.3, 4, 1.3), M.mud, x, 0, E); b.add(box(1.36, .14, 1.36), M.plaster, x, 3.86, E); crenRect(b, M.plaster, 1.3, 1.3, 4, x, E, 0, .44); triWin(b, x, 2.7, E + .66, 0, .8); });
  b.add(box(3.4, .5, .7), M.plaster, 0, 3.2, E); b.add(new THREE.PlaneGeometry(3.3, .42), teamMat('sadu', col), 0, 3.45, E + .37); b.add(box(3.2, .12, .8), M.mudDark, 0, 3.1, E);
  b.add(box(1.5, 2.9, .12), M.wood, -1.45, 0, E + .9, -.9); b.add(box(1.5, 2.9, .12), M.wood, 1.45, 0, E + .9, .9);
  return { g: b.mesh(), h: 4, wall: true };
};
BLD.market = (col, slot, id, lv = 1) => {
  const M = mats(), b = new Bld(), L = 8, D = 3.4, H = 3.2;
  b.add(box(L, H, D), M.mud, 0, 0, -.2); b.add(box(L + .06, .4, D + .06), M.mudDark, 0, 0, -.2); b.add(box(L + .1, .14, D + .1), M.plaster, 0, H - .14, -.2); crenRect(b, M.plaster, L, D, H, 0, -.2, 0, .62);
  const sacks = [M.sack1, M.sack2, M.sack3, M.sack4];
  for (let i = 0; i < 4; i++) {
    const x = -L / 2 + 1 + i * 2; b.add(box(1.5, 2.1, .4), M.dark, x, .2, D / 2 - .37);
    b.add(new THREE.PlaneGeometry(1.8, 1.2), i % 2 ? teamMat('sadu', col) : teamMat('cloth', col), x, 2.55, D / 2 + .3, 0, 1, -.55);
    [-.35, .35].forEach(dx => b.add(cyl(.04, .04, 2.2, 5), M.wood, x + dx * 2.4, 0, D / 2 + .75));
    for (let k = 0; k < 3; k++) { b.add(cyl(.2, .24, .45, 8), sacks[(i + k) % 4], x - .45 + k * .45, 0, D / 2 + .2); b.add(sph(.19, 8, 5), sacks[(i + k) % 4], x - .45 + k * .45, .42, D / 2 + .2, 0, new V3(1, .45, 1)); }
    b.add(box(.5, .35, .4), M.woodL, x + .55, 0, D / 2 - .2);
  }
  b.add(box(.7, .6, .12), M.plaster, 0, H - .9, D / 2 - .14);
  /* المرحلة الثانية: دور ثاني بأقواس. الثالثة: برجين وفوانيس وشريط سدو كبير */
  if (lv > 1) { const h2 = 2.4, w2 = L * .72; b.add(box(w2, h2, D * .7), M.mud, 0, H, -.6); b.add(box(w2 + .08, .14, D * .7 + .08), M.plaster, 0, H + h2 - .14, -.6); crenRect(b, M.plaster, w2, D * .7, H + h2, 0, -.6, 0, .6); for (let i = 0; i < 4; i++) { const x = -w2 / 2 + .75 + i * (w2 - 1.5) / 3; b.add(box(.75, 1.2, .08), M.dark, x, H + .35, .6); b.add(cone(.42, .45, 4), M.dark, x, H + 1.55, .6, PI / 4, new V3(1, 1, .14)); } b.add(new THREE.PlaneGeometry(w2, .4), teamMat('sadu', col), 0, H + .1, .64); }
  if (lv > 2) { [-L / 2 + .1, L / 2 - .1].forEach(x => { b.add(cyl(.62, .85, 6.4, 14), M.mud, x, 0, -.9); b.add(cyl(.68, .68, .14, 14), M.plaster, x, 6.26, -.9); for (let k = 0; k < 6; k++) { const a = k / 6 * PI * 2; b.add(crenG(), M.plaster, x + Math.cos(a) * .58, 6.4, -.9 + Math.sin(a) * .58, -a + PI / 2, .85); } b.add(cyl(.03, .03, 1.5, 5), M.wood, x, 6.4, -.9); b.add(new THREE.PlaneGeometry(.9, .5), teamMat('cloth', col), x + .45, 7.6, -.9); }); for (let i = 0; i < 5; i++) { const x = -3.2 + i * 1.6; b.add(cyl(.01, .01, .3, 4), M.rope, x, 2.35, D / 2 + .82); b.add(box(.2, .28, .2), M.glow, x, 2.08, D / 2 + .82); } b.add(new THREE.PlaneGeometry(L + 1, 2).rotateX(-PI / 2), teamMat('sadu', col), 0, .06, D / 2 + 1.9); }
  return { g: b.mesh(), h: H + .4 + (lv > 1 ? 2.4 : 0) + (lv > 2 ? 1.6 : 0) };
};
BLD.school = (col) => {
  const M = mats(), b = new Bld(), H = 3.1;
  b.add(box(5, H, 1.3), M.mud, 0, 0, -1.35); b.add(box(1.3, H, 2.7), M.mud, -1.85, 0, .65); b.add(box(1.3, H, 2.7), M.mud, 1.85, 0, .65);
  [[5, 1.3, 0, -1.35], [1.3, 2.7, -1.85, .65], [1.3, 2.7, 1.85, .65]].forEach(([w, d, x, z]) => { b.add(box(w + .06, .4, d + .06), M.mudDark, x, 0, z); b.add(box(w + .08, .14, d + .08), M.plaster, x, H - .14, z); crenRect(b, M.plaster, w, d, H, x, z, 0, .6); });
  b.add(box(2.4, .02, 2.5), M.grass, 0, 0, .6); b.add(box(1.6, .38, .3), M.woodL, 0, 0, .1); b.add(box(1.4, .9, .06), M.dark, 0, .5, -.66); b.add(box(1.5, 1, .02), M.woodL, 0, .45, -.68);
  triWin(b, -1.85, H - .8, 2, 0); triWin(b, 1.85, H - .8, 2, 0); triWin(b, 0, H - .8, -2.01, PI);
  b.add(box(1.1, .5, .05), teamMat('cloth', col), 0, H - .7, -.68);
  { const pm = BLD.palm(col, 30, 7); b.put(pm.g, 0, .02, 1.3, 0, .7); } return { g: b, h: H + .4 };
};
BLD.mosque = (col) => {
  const M = mats(), b = new Bld(), W = 7, H = 3.6;
  b.add(box(W, H, 4.2), M.mud, 0, 0, -1.4); b.add(box(W + .06, .45, 4.26), M.mudDark, 0, 0, -1.4); b.add(box(W + .1, .16, 4.3), M.plaster, 0, H - .16, -1.4); crenRect(b, M.plaster, W, 4.2, H, 0, -1.4, 0, .62);
  for (let i = 0; i < 5; i++) { const x = -2.6 + i * 1.3; b.add(box(.8, 1.9, .1), M.dark, x, 0, .71); b.add(cone(.42, .45, 4), M.dark, x, 1.9, .71, 0, new V3(1, 1, .14)); }
  b.add(box(W, 1.3, .3), M.mud, 0, 0, 3.35); b.add(box(.3, 1.3, 2.7), M.mud, -3.35, 0, 2.05); b.add(box(.3, 1.3, 2.7), M.mud, 3.35, 0, 2.05);
  b.add(box(1.4, .2, .5), M.plaster, 0, 1.3, 3.35); b.add(box(W - .3, .02, 2.6), M.plaster, 0, .01, 2);
  for (let i = 0; i < 6; i++) b.add(crenG(), M.plaster, -3.2 + i * 1.28, 1.3, 3.35);
  /* المنارة المربعة المتدرجة */
  const mx = 2.7, mz = -2.7, MH = 9.5;
  b.add(cyl(.8, 1.05, MH, 4), M.mud, mx, 0, mz, PI / 4); b.add(cyl(.84, .84, .16, 4), M.plaster, mx, MH * .5, mz, PI / 4); b.add(cyl(.95, .78, .3, 4), M.plaster, mx, MH, mz, PI / 4);
  crenRect(b, M.plaster, 1.3, 1.3, MH + .3, mx, mz, 0, .42); b.add(cyl(.45, .55, 1.4, 4), M.mud, mx, MH + .3, mz, PI / 4); b.add(cone(.42, .7, 4), M.plaster, mx, MH + 1.7, mz, PI / 4);
  for (let i = 0; i < 3; i++) triWin(b, mx, 3 + i * 2.2, mz + .77 - i * .07, 0, .9);
  b.add(box(1.2, .9, .3), M.plaster, 0, H, -3.4);
  triWin(b, -2.4, 2.7, -3.52, PI); triWin(b, 0, 2.7, -3.52, PI); triWin(b, 2.4, 2.7, -3.52, PI);
  b.add(new THREE.PlaneGeometry(1.2, .14).rotateX(-PI / 2), teamMat('cloth', col), 0, .03, 2);
  return { g: b.mesh(), h: MH + 2.5 };
};
BLD.fort = (col) => {
  const M = mats(), b = new Bld(), E = 3.2, H = 4.4, T = .6;
  [[2 * E, T, 0, -E], [2 * E, T, 0, E], [T, 2 * E, -E, 0], [T, 2 * E, E, 0]].forEach(([w, d, x, z]) => { b.add(box(w, H, d), M.mud, x, 0, z); b.add(box(w + .06, .5, d + .06), M.mudDark, x, 0, z); b.add(box(w + .08, .14, d + .08), M.plaster, x, H - .14, z); });
  for (let i = 0; i <= 9; i++) { const t = -E + i * (2 * E / 9); b.add(crenG(), M.plaster, t, H, -E); b.add(crenG(), M.plaster, -E, H, t, PI / 2); b.add(crenG(), M.plaster, E, H, t, PI / 2); if (Math.abs(t) > 1.1) b.add(crenG(), M.plaster, t, H, E); }
  [[-E, -E], [E, -E], [-E, E], [E, E]].forEach(([x, z], i) => {
    const TH = 6.8; b.add(cyl(.9, 1.3, TH, 16), M.mud, x, 0, z); b.add(cyl(1.34, 1.36, .55, 16), M.mudDark, x, 0, z); b.add(cyl(.96, .96, .18, 16), M.plaster, x, TH - .18, z); b.add(cyl(1.05, 1.17, .14, 16), M.plaster, x, TH * .58, z);
    for (let k = 0; k < 8; k++) { const a = k / 8 * PI * 2; b.add(crenG(), M.plaster, x + Math.cos(a) * .86, TH, z + Math.sin(a) * .86, -a + PI / 2); }
    const a = Math.atan2(x, z); triWin(b, x + Math.sin(a) * 1.15, 3.2, z + Math.cos(a) * 1.15, a, .9); triWin(b, x + Math.sin(a) * 1.0, 5.2, z + Math.cos(a) * 1.0, a, .8);
  });
  b.add(box(3, 6.2, 2.6), M.mud, 0, 0, -.6); b.add(box(3.06, .16, 2.66), M.plaster, 0, 6.04, -.6); crenRect(b, M.plaster, 3, 2.6, 6.2, 0, -.6, 0, .55); triWin(b, 0, 5.1, .71, 0); triWin(b, -.9, 3.6, .71, 0, .8); triWin(b, .9, 3.6, .71, 0, .8);
  b.add(box(1.9, 2.7, .25), teamMat('door', col), 0, 0, E + .2); b.add(box(2.5, 3.3, .3), M.plaster, 0, 0, E + .05); b.add(box(2.2, .3, .5), M.mudDark, 0, 3.4, E + .1);
  spout(b, -1.8, H - .3, E + .4, 0); spout(b, 1.8, H - .3, E + .4, 0);
  [[-E, -E], [E, E]].forEach(([x, z]) => b.add(cyl(.04, .04, 2.6, 5), M.wood, x, 6.8, z));
  return { g: b.mesh(), h: 9, flags: [[-E, 9, -E], [E, 9, E]] };
};
/* ========== المباني النادرة (تجي من المزاد) ========== */
BLD.rkhan = (col) => {
  const M = mats(), b = new Bld(), W = 5, H = 2.9;
  [[W, .9, 0, -2.05], [.9, 3.2, -2.05, 0], [.9, 3.2, 2.05, 0], [1.6, .9, -1.7, 2.05], [1.6, .9, 1.7, 2.05]].forEach(([w, d, x, z]) => { b.add(box(w, H, d), M.mud, x, 0, z); b.add(box(w + .06, .35, d + .06), M.mudDark, x, 0, z); b.add(box(w + .06, .12, d + .06), M.plaster, x, H - .12, z); crenRect(b, M.plaster, w, d, H, x, z, 0, .55); });
  b.add(box(2, .9, .9), M.plaster, 0, H - .3, 2.05); crenRect(b, M.plaster, 2, .9, H + .6, 0, 2.05, 0, .5); b.add(new THREE.PlaneGeometry(1.9, .5), teamMat('sadu', col), 0, H + .15, 2.52);
  for (let i = 0; i < 3; i++) { b.add(box(.7, 1.3, .06), M.dark, -1.2 + i * 1.2, .1, -1.58); b.add(cone(.38, .4, 4), M.dark, -1.2 + i * 1.2, 1.4, -1.58, 0, new V3(1, 1, .12)); }
  [[-1, .3, M.sack1], [-.6, -.5, M.sack4], [.9, .4, M.sack2], [1, -.6, M.woodL]].forEach(([x, z, m]) => b.add(cyl(.28, .34, .55, 9), m, x, 0, z));
  b.add(box(.75, .5, .5), M.woodL, 0, 0, -.9); triWin(b, -1.7, 2, 2.51, 0, .8); triWin(b, 1.7, 2, 2.51, 0, .8);
  return { g: b.mesh(), h: 4 };
};
BLD.rlib = (col) => {
  const M = mats(), b = new Bld(), H = 3.4;
  b.add(box(4.6, .3, 4), M.stone); b.add(box(4, H, 3.2), M.plaster, 0, .3, -.2); b.add(box(4.1, .16, 3.3), M.mudDark, 0, H + .1, -.2); crenRect(b, M.plaster, 4, 3.2, H + .3, 0, -.2, 0, .5);
  b.add(cyl(1.15, 1.25, .7, 20), M.mud, 0, H + .3, -.2); b.add(new THREE.SphereGeometry(1.15, 22, 11, 0, PI * 2, 0, PI / 2), M.gold, 0, H + 1, -.2); b.add(cyl(.03, .03, .7, 5), M.gold, 0, H + 2.1, -.2);
  b.add(box(1.1, 2, .12), teamMat('door', col), 0, .3, 1.42); b.add(new THREE.PlaneGeometry(3.6, .45), teamMat('sadu', col), 0, 3.05, 1.43); triWin(b, -1.35, 1.9, 1.41, 0); triWin(b, 1.35, 1.9, 1.41, 0);
  /* مخطوطة مفتوحة على كرسي خشب */
  [[-.35, .35], [.35, -.35]].forEach(([x, a]) => b.add(box(.06, .8, .7), M.wood, 1.75 + x * .3, .3, 1.75, 0, 1, 0, a)); [-.27, .27].forEach(x => b.add(new THREE.BoxGeometry(.55, .07, .72), M.white, 1.75 + x, 1.12, 1.75, 0, 1, 0, x > 0 ? .3 : -.3));
  return { g: b.mesh(), h: 5.6 };
};
BLD.rpool = (col) => {
  const M = mats(), b = new Bld(), S = 4.6;
  [[S, .5, 0, -S / 2], [S, .5, 0, S / 2], [.5, S, -S / 2, 0], [.5, S, S / 2, 0]].forEach(([w, d, x, z]) => { b.add(box(w + (d < 1 ? .5 : 0), .7, d), M.stone, x, 0, z); b.add(box(w + (d < 1 ? .6 : .1), .1, d + .1), M.plaster, x, .7, z); });
  b.add(new THREE.PlaneGeometry(S - .4, S - .4).rotateX(-PI / 2), M.water, 0, .52, 0);
  b.add(cyl(.5, .65, 1, 12), M.stone, 0, 0, 0); b.add(cyl(.95, .4, .3, 14), M.plaster, 0, 1, 0); b.add(cyl(.82, .82, .03, 14), M.water, 0, 1.28, 0); b.add(cyl(.12, .16, .7, 8), M.plaster, 0, 1.3, 0); b.add(cyl(.4, .16, .18, 10), M.plaster, 0, 1.95, 0);
  for (let k = 0; k < 6; k++) { const a = k * PI / 3; b.add(cyl(.025, .035, 1, 4), M.foam, Math.cos(a) * .92, .5, Math.sin(a) * .92); }
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => { b.add(box(.6, 1.2, .6), M.mud, x * S / 2, 0, z * S / 2); b.add(cone(.46, .4, 4), M.plaster, x * S / 2, 1.2, z * S / 2, PI / 4); });
  return { g: b.mesh(), h: 2.4 };
};
BLD.rtent = (col) => {
  const M = mats(), b = new Bld(), X = [-3, -1.5, 0, 1.5, 3], Y = [2, 2.75, 2.35, 2.75, 2], D = 1.7;
  for (let i = 0; i < 4; i++) [-1, 1].forEach(sd => { const g = new THREE.BufferGeometry(), v = [X[i], Y[i], 0, X[i + 1], Y[i + 1], 0, X[i], 1.35, sd * D, X[i + 1], 1.35, sd * D], q = sd > 0 ? [0, 2, 1, 1, 2, 3] : [0, 1, 2, 1, 3, 2]; g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 1, 1, 0], 2)); g.setIndex(q); g.computeVertexNormals(); b.add(g, M.hair2, 0, 0, 0); });
  b.add(new THREE.PlaneGeometry(6, 1.35), M.hair2, 0, .68, -D); [[-3, PI / 2], [3, PI / 2]].forEach(([x, a]) => b.add(new THREE.PlaneGeometry(3.4, 1.5), M.hair2, x, .72, 0, a));
  X.forEach((x, i) => { b.add(cyl(.05, .06, Y[i] + .15, 6), M.wood, x, 0, 0); b.add(cyl(.04, .04, 1.4, 5), M.wood, x, 0, D); b.add(cyl(.012, .012, 1.9, 4), M.rope, x, 0, D + 1.3, 0, 1, -.76); });
  b.add(new THREE.PlaneGeometry(6, .42), teamMat('sadu', col), 0, 1.18, D + .03); b.add(new THREE.PlaneGeometry(5.4, 2.6).rotateX(-PI / 2), teamMat('sadu', col), 0, .05, .1);
  for (let i = 0; i < 4; i++) b.add(box(1.1, .3, .4), teamMat('cloth', col), -2 + i * 1.35, .05, -1.2);
  b.add(cyl(.5, .55, .14, 12), M.stone, 0, 0, 2.7); b.add(cone(.2, .5, 6), M.glow, 0, .1, 2.7); b.add(cyl(.12, .16, .3, 8), M.gold, .55, .1, 2.5); b.add(cone(.09, .2, 7), M.gold, .55, .4, 2.5);
  return { g: b.mesh(), h: 3 };
};
BLD.rgate = (col) => {
  const M = mats(), b = new Bld(), H = 5.4;
  [-1.9, 1.9].forEach(x => { b.add(cyl(.72, 1, H, 4), M.mud, x, 0, 0, PI / 4); b.add(cyl(1.03, 1.05, .5, 4), M.mudDark, x, 0, 0, PI / 4); b.add(cyl(.76, .76, .16, 4), M.plaster, x, H, 0, PI / 4); crenRect(b, M.plaster, 1.05, 1.05, H + .16, x, 0, 0, .35); triWin(b, x, 3.5, .62, 0, .9); triWin(b, x, 2.2, .68, 0, .9); b.add(cyl(.03, .03, 1.7, 5), M.wood, x, H, 0); b.add(new THREE.PlaneGeometry(.95, .55), teamMat('cloth', col), x + .48, H + 1.35, 0); });
  b.add(box(2.9, 1.3, .8), M.mud, 0, 3.5, 0); b.add(box(2.9, .14, .9), M.plaster, 0, 4.8, 0); for (let i = 0; i < 4; i++) b.add(crenG(), M.plaster, -.95 + i * .63, 4.94, 0);
  [.42, -.42].forEach((z, i) => b.add(new THREE.PlaneGeometry(2.7, .85), teamMat('sadu', col), 0, 4.2, z, i ? PI : 0));
  [-1, 1].forEach(sd => b.add(box(1.05, 2.9, .12), teamMat('door', col), sd * 1.15, 0, .5, -sd * .75)); b.add(box(2.4, .05, 4), M.plaster, 0, 0, 0);
  return { g: b.mesh(), h: 7 };
};
BLD.rsun = (col) => {
  const M = mats(), b = new Bld();
  b.add(cyl(2.5, 2.6, .25, 28), M.stone); b.add(cyl(2.15, 2.15, .12, 28), M.plaster, 0, .25, 0); b.add(cyl(1.05, 1.25, .8, 16), M.mud, 0, .37, 0); b.add(cyl(1.4, 1.1, .16, 24), M.plaster, 0, 1.17, 0); b.add(new THREE.RingGeometry(1.12, 1.3, 32).rotateX(-PI / 2), M.gold, 0, 1.345, 0);
  const sh = new THREE.Shape(); sh.moveTo(-.95, 0); sh.lineTo(.95, 0); sh.lineTo(.95, 1.75); sh.closePath(); const g = new THREE.ExtrudeGeometry(sh, { depth: .09, bevelEnabled: false }); g.translate(0, 0, -.045); b.add(g, M.gold, 0, 1.33, 0);
  for (let k = 0; k < 12; k++) { const a = k * PI / 6; b.add(box(k % 3 ? .1 : .2, k % 3 ? .3 : .6, .1), k % 3 ? M.mudDark : teamMat('cloth', col), Math.cos(a) * 1.85, .37, Math.sin(a) * 1.85, -a); }
  return { g: b.mesh(), h: 3.1 };
};
/* النخلة: جذع وتاج يتمايل */
function frondG() {
  if (GC.frond) return GC.frond;
  const g = new THREE.PlaneGeometry(.9, 3.2, 2, 6); g.rotateX(-PI / 2); g.translate(0, 0, 1.6);
  const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i), t = z / 3.2; p.setX(i, p.getX(i) * (1 - t * .7)); p.setY(i, -t * t * 1.5 + t * .5 + Math.abs(p.getX(i)) * -.25); }
  g.computeVertexNormals(); return GC.frond = g;
}
BLD.palm = (col, slot, seed) => {
  const M = mats(), r = rnd((seed || slot) * 17 + 11), H = 4.2 + r() * 2.2, lean = (r() - .5) * .25, b = new Bld(), X = Math.sin(1.4) * lean * H * .6;
  const n = 9; for (let i = 0; i < n; i++) { const t = i / n, y = H * t, x = Math.sin(t * 1.4) * lean * H * .6; b.add(cyl(.17 - t * .05, .2 - t * .05, H / n + .03, 7), M.trunk, x, y, 0, r() * 6); }
  b.add(cyl(.27, .2, .35, 7), M.trunk, 0, 0, 0); const nf = 12 + Math.floor(r() * 4), sw = (x, y, z) => Math.hypot(x - X, y - H, z) / 3.4;
  for (let i = 0; i < nf; i++) { const a = i / nf * PI * 2 + r() * .3, up = (i % 2 ? .35 : -.05) + r() * .2; b.add(frondG(), M.leaf, X, H, 0, a, .85 + r() * .3, -up, 0, sw); }
  b.add(sph(.24, 7, 5), M.leafD, X, H, 0); for (let i = 0; i < 3; i++) { const a = r() * PI * 2; b.add(sph(.2, 6, 5), M.dates, X + Math.cos(a) * .28, H - .32, Math.sin(a) * .28, 0, new V3(1, 1.3, 1)); }
  return { g: b, h: H + 1 };
};
/* أماكن كل نوع داخل الأرض (محلياً، الوجه الأمامي +z يطالع الواحة) */
const SLOTS = {
  tent: [[-9.6, 2.6, 0]],
  house: [[-4.2, -1.5, PI / 2], [4.2, -1.5, -PI / 2], [-4.2, 3.2, PI / 2], [4.2, 3.2, -PI / 2], [-9.6, -1.2, PI / 2], [9.6, -1.0, -PI / 2]],
  palm: [[-2.8, 12.6], [2.8, 12.6], [-13, 13], [13, 13], [-13, -4.5], [13, -4.5], [-6, 12.6], [6, 12.6]],
  well: [[4, 8.2, PI]], farm: [[8.8, 9.6, 0], [8.8, 3.6, 0]], lamp: [[0, 0, 0]], tower: [[10.5, -10.5, PI * .75]], wall: [[0, 0, 0]],
  market: [[-8.6, 9.2, PI / 2]], school: [[8, -5.6, 0]], mosque: [[0, -7.6, 0]], fort: [[-9.5, -9.5, 0]],
};
/* النوادر خارج السور على الجنبين، بترتيب ما كسبتها الأسرة */
const RSLOT = [[-18.6, 2, 0], [18.6, 2, 0], [-18.6, -6, 0], [18.6, -6, 0], [-18.6, -14, 0], [18.6, -14, 0]];
const isRare = k => k.charAt(0) === 'r';
/* نقاط مشي الناس داخل الأرض */
const WALK = [[0, 15], [0, 11], [0, 6], [0, 1], [0, -3.5], [-2.2, -1.5], [2.2, -1.5], [-2.2, 3.2], [2.2, 3.2], [-6.5, 9.2], [-6.5, 7], [3.2, 7.8], [-7.4, 2.6], [-7.6, -1.2], [7.5, -1], [6, 7], [0, -4.2], [-5, -6], [6, -3.2]];

/* ظل ناعم بأربع قراءات بدل خمس، وبدون حساب زوايا لكل وحدة */
THREE.ShaderChunk.shadowmap_pars_fragment = THREE.ShaderChunk.shadowmap_pars_fragment.replace(/vec2 texelSize = vec2\( 1\.0 \) \/ shadowMapSize;[\s\S]*?\) \* 0\.2;/, `float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;vec2 ra = vec2( cos( phi ), sin( phi ) ) * shadowRadius / shadowMapSize, rb = vec2( - ra.y, ra.x );
shadow = ( texture( shadowMap, vec3( shadowCoord.xy + ra * .95, shadowCoord.z ) ) + texture( shadowMap, vec3( shadowCoord.xy - ra * .6, shadowCoord.z ) ) + texture( shadowMap, vec3( shadowCoord.xy + rb * .75, shadowCoord.z ) ) + texture( shadowMap, vec3( shadowCoord.xy - rb * .4, shadowCoord.z ) ) ) * .25;`);
/* ========== الأرض والسماء ========== */
const DX = -300, DZ = 520; /* مكان من النفود فيه عروق واضحة حول المدن */
function groundH(x, z, flatR) {
  const d = Math.hypot(x, z), m = sstep(flatR - 2, flatR + 62, d);
  return (m > 0 ? (Math.max(-4, nafud(x + DX, z + DZ) * .8 + 4) + 3 * sstep(flatR, flatR + 40, d)) * m : 0) + (fbm(x * .07, z * .07, 2) - .4) * .2 * sstep(20, flatR, d) - .06;
}
/* صورة الرمل: الأحمر والأخضر ميلان تموّج الريح، والأزرق تفاوت لون الرمل. تتكرر بدون خط باين */
function duneTex() {
  const N = 512, H = new Float32Array(N * N), hs = (x, y, k) => hash(x * 1.7 + k * 31.3, y * 2.3 + k * 17.1), sm = t => t * t * (3 - 2 * t);
  const vn = (u, v, p, k) => { const x = u * p, y = v * p, i = Math.floor(x), j = Math.floor(y), a = sm(x - i), b = sm(y - j), i1 = (i + 1) % p, j1 = (j + 1) % p; return (hs(i, j, k) * (1 - a) + hs(i1, j, k) * a) * (1 - b) + (hs(i, j1, k) * (1 - a) + hs(i1, j1, k) * a) * b; };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x / N, v = y / N, w = Math.sin((v * 14 + Math.sin(u * 6.283 * 2) * .35 + Math.sin(u * 6.283 * 5 + v * 6.283) * .08) * 6.283); H[y * N + x] = Math.pow((w + 1) / 2, 1.6) + (Math.random() - .5) * .18; }
  const t = new THREE.CanvasTexture(cnv(N, N, g => { const im = g.createImageData(N, N), d = im.data;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const nx = (H[y * N + (x + N - 1) % N] - H[y * N + (x + 1) % N]) * 1.6, ny = (H[((y + N - 1) % N) * N + x] - H[((y + 1) % N) * N + x]) * 1.6, l = Math.hypot(nx, ny, 1), o = (y * N + x) * 4, u = x / N, v = y / N; d[o] = (nx / l * .5 + .5) * 255; d[o + 1] = (ny / l * .5 + .5) * 255; d[o + 2] = (vn(u, v, 3, 1) * .5 + vn(u, v, 7, 2) * .3 + vn(u, v, 24, 3) * .12 + Math.random() * .08) * 255; d[o + 3] = 255; }
    g.putImageData(im, 0, 0); })); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; t.colorSpace = THREE.NoColorSpace; return t;
}
/* رمل النفود لهاللعبة: نفس شكل رمل إنجاد، وبحساب أقل بكثير لكل نقطة. الخيوط الزاحفة وقت العاصفة فقط */
function duneMat(SU) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true }); m.customProgramCacheKey = () => 'dune'; if (!R.sandN) R.sandN = duneTex(); const nz = noiseTex();
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, SU, { uSN: { value: R.sandN }, uNz: { value: nz } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;varying vec3 vWN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP=position;vWN=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vWP;varying vec3 vWN;uniform float uT,uWind,uGl;uniform sampler2D uSN,uNz;
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n21(vec2 p){return texture2D(uNz,p*.015625).r;}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
float sDist=length(vWP-cameraPosition),slip=smoothstep(.93,.85,normalize(vWN).y);vec3 sA=texture2D(uSN,vWP.xz*.37).xyz,sB=texture2D(uSN,vWP.zx*.0507+.31).xyz;
diffuseColor.rgb*=mix(vec3(1.03),vec3(.99,.91,.83),slip)*(.9+.12*sA.z+.08*sB.z);
if(uWind>1.05&&sDist<110.){vec2 wq=vec2(dot(vWP.xz,vec2(${WIND[0]},${WIND[1]})),dot(vWP.xz,vec2(${-WIND[1]},${WIND[0]})));float snake=smoothstep(.6,.88,n21(vec2(wq.x*.16-uT*1.5,wq.y*1.1+n21(wq*.12+uT*.12)*3.)))*n21(vec2(wq.x*.03-uT*.35,wq.y*.05));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.72,.46),snake*.1*uWind*smoothstep(110.,12.,sDist)*(1.-slip));}`)
      .replace('#include <normal_fragment_maps>', `vec2 mn=((sA.xy*2.-1.)*mix(.5,1.1,sB.z)+(sB.xy*2.-1.)*.8)*(1.-slip*.85)*mix(.6,.18,smoothstep(18.,170.,sDist));normal=normalize(normal+(viewMatrix*vec4(mn.x,0.,mn.y,0.)).xyz);`)
      .replace('#include <emissivemap_fragment>', `if(sDist<30.){vec2 gc=floor(vWP.xz*24.);float gh=h21(gc);if(gh>.965){float gp=sin(gh*917.+dot(normalize(cameraPosition-vWP),vec3(h21(gc+7.),h21(gc+13.),h21(gc+19.))-.5)*70.);totalEmissiveRadiance+=vec3(1.,.86,.62)*smoothstep(.93,1.,gp)*.9*uGl*smoothstep(30.,8.,sDist);}}`);
  };
  return m;
}
/* الأرض حلقات حول الواحة: نقاط كثيرة قريب المدن وأقل عند الأفق */
function buildGround(scene, flatR) {
  const NA = 320, rs = [0]; { let rr = 0; while (rr < 760) { const near = rr > flatR - 6 && rr < flatR + 130; rr += near ? 1.9 : rr <= flatR ? 3 : 1.9 + (rr - flatR - 130) * .035; rs.push(rr); } }
  const NR = rs.length, P = new Float32Array(NR * (NA + 1) * 3), U = new Float32Array(NR * (NA + 1) * 2), I = [];
  for (let k = 0, i = 0; k < NR; k++) for (let a = 0; a <= NA; a++, i++) { const t = (a % NA) / NA * PI * 2, x = Math.cos(t) * rs[k], z = Math.sin(t) * rs[k]; P[i * 3] = x; P[i * 3 + 1] = groundH(x, z, flatR); P[i * 3 + 2] = z; U[i * 2] = x / 2.7; U[i * 2 + 1] = z / 2.7; if (k && a < NA) { const q = i, o = i - NA - 1; I.push(o, o + 1, q, o + 1, q + 1, q); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
  const n = NR * (NA + 1), nr = g.attributes.normal, col = new Float32Array(n * 3), cA = new THREE.Color(0xc4743c), cB = new THREE.Color(0xe39f5c), cC = new THREE.Color(0x9c5429), cT = new THREE.Color(0xb98352), cG = new THREE.Color(0x6f7d33), c = new THREE.Color();
  for (let i = 0; i < n; i++) { const x = P[i * 3], z = P[i * 3 + 2], d = Math.hypot(x, z); c.copy(cA).lerp(cB, .35 + sstep(0, 20, P[i * 3 + 1]) * .5).lerp(cC, sstep(.985, .9, nr.getY(i)) * .55).lerp(cT, sstep(flatR + 10, flatR - 12, d) * .5).lerp(cG, sstep(11, 7, d + fbm(x * .5, z * .5, 2) * 3) * .85).multiplyScalar(.93 + fbm(x * .05, z * .05, 2) * .14); col.set([c.r, c.g, c.b], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const gm = new THREE.Mesh(g, duneMat(R.SU)); gm.receiveShadow = true; gm.renderOrder = 6; scene.add(gm);
  /* جبال طويق البعيدة */
  const mg = new THREE.CylinderGeometry(690, 740, 1, 200, 6, true); const mp = mg.attributes.position;
  for (let i = 0; i < mp.count; i++) { const x = mp.getX(i), z = mp.getZ(i), a = Math.atan2(z, x), yv = mp.getY(i) + .5; const top = 30 + fbm(a * 9 + 2, 1, 4) * 70 + (fbm(a * 3, 4, 2) > .55 ? 18 : 0); mp.setY(i, -10 + yv * top); const k = 1 - yv * .05; mp.setX(i, x * k); mp.setZ(i, z * k); }
  mg.computeVertexNormals();
  const mt = new THREE.Mesh(mg, new THREE.MeshLambertMaterial({ color: 0xb57a52, side: THREE.BackSide, flatShading: true })); mt.renderOrder = 7; scene.add(mt);
  return { gm, mt };
}
const blade = (n, h, sp) => { const P = [], N = [], I = []; for (let k = 0; k < n; k++) { const a = k * 2.4, l = h * (.8 + hash(k, 1) * .8), t = (hash(k, 2) - .5) * 1.4 * sp, x = (hash(k, 3) - .5) * .4, z = (hash(k, 4) - .5) * .4, c = Math.cos(a), s = Math.sin(a), o = P.length / 3; P.push(x - c * .04, 0, z - s * .04, x + c * .04, 0, z + s * .04, x + s * t * l, l * Math.cos(t), z - c * t * l); for (let i = 0; i < 3; i++) N.push(s * .4, .9, -c * .4); I.push(o, o + 1, o + 2); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); return g; };
function buildOasis(scene) {
  const M = mats(), g = new THREE.Group();
  const nm = rippleTex(); nm.repeat.set(4, 4);
  const water = new THREE.Mesh(new THREE.CircleGeometry(6, 64).rotateX(-PI / 2), new THREE.MeshStandardMaterial({ map: pondTex(), roughness: .05, envMapIntensity: .9, normalMap: nm, normalScale: new THREE.Vector2(.3, .3), transparent: true })); water.position.y = .1; water.receiveShadow = true; g.add(water);
  const sb = new Bld(), r = rnd(5);
  for (let i = 0; i < 30; i++) { const a = i / 30 * PI * 2 + r() * .25, rr = 5.3 + r() * .7; sb.add(rockG(i % 5), M.rock, Math.cos(a) * rr, .03, Math.sin(a) * rr, r() * 3, new V3(1.3, .7, 1).multiplyScalar(.22 + r() * r() * .6), r(), 0); }
  /* دكّة حجر وسط الماء: عليها ينعرض البناء النادر وقت المزاد */
  sb.add(cyl(1.75, 2, .5, 24), M.stone, 0, 0, 0); sb.add(cyl(1.6, 1.6, .1, 24), M.plaster, 0, .5, 0);
  { const rg = new THREE.CylinderGeometry(1.77, 1.9, .22, 28, 1, true), u = rg.attributes.uv; for (let i = 0; i < u.count; i++) u.setX(i, u.getX(i) * 5); sb.add(rg, teamMat('sadu', '#c8432b'), 0, .42, 0); }
  for (let i = 0; i < 8; i++) { const a = .75 + i / 7 * (PI * 2 - 1.5), rr = 6.5 + r() * 1.3, p = BLD.palm('#000', i, 90 + i); sb.put(p.g, Math.cos(a) * rr, 0, Math.sin(a) * rr, r() * 6); }
  g.add(sb.obj(R.wm));
  const mm = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new V3(), UP = new V3(0, 1, 0), cl = new THREE.Color();
  const field = (geo, n, r0, r1, s0, s1, sd, c1, c2) => { const im = new THREE.InstancedMesh(geo, new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide }), n), A = new THREE.Color(c1), B = new THREE.Color(c2); for (let i = 0; i < n; i++) { const a = hash(i, sd) * 6.283, d = r0 + Math.pow(hash(i, sd + 1), 1.5) * (r1 - r0), k = s0 + hash(i, sd + 2) * (s1 - s0); sc.set(k, k, k); q.setFromAxisAngle(UP, hash(i, sd + 3) * 6); mm.compose(new V3(Math.cos(a) * d, 0, Math.sin(a) * d), q, sc); im.setMatrixAt(i, mm); im.setColorAt(i, cl.copy(A).lerp(B, hash(i, sd + 4))); } im.receiveShadow = true; g.add(im); };
  field(blade(14, .5, 1), 420, 5.7, 9.6, .6, 1.3, 51, 0x4f7a24, 0x9aa03c); field(blade(9, 1.7, .35), 34, 5.0, 5.6, .55, 1, 71, 0x5d8a2e, 0x86a03e);
  scene.add(g); return { g, water };
}
const rockG = i => GC['rk' + i] || (GC['rk' + i] = (() => { const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k), z = p.getZ(k), n = .82 + fbm(x * 1.7 + i * 9 + 20, y * 1.7 + z * 1.3 + 20, 2) * .4; p.setXYZ(k, x * n, y * n, z * n); } g.computeVertexNormals(); return g; })());
function starsFx(scene) {
  const n = 1400, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const u = Math.random(), v = Math.random() * .9 + .08, th = u * PI * 2, ph = Math.acos(v); pos.set([Math.cos(th) * Math.sin(ph) * 2400, Math.cos(ph) * 2400, Math.sin(th) * Math.sin(ph) * 2400], i * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const m = new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false });
  const p = new THREE.Points(g, m); scene.add(p);
  const moon = new THREE.Mesh(new THREE.SphereGeometry(60, 24, 16), new THREE.MeshBasicMaterial({ color: 0xfff5dc, transparent: true, opacity: 0, fog: false })); moon.position.set(-900, 1300, -1200); scene.add(moon);
  return { p, m, moon };
}
/* المطر والعجّة يتحركون في كرت الشاشة نفسه، فما ناخذ من وقت المعالج شي */
function rainFx(scene) {
  const n = 2600, p = new Float32Array(n * 6), e = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const x = (Math.random() - .5) * 140, y = Math.random() * 70, z = (Math.random() - .5) * 140; p.set([x, y, z, x, y, z], i * 6); e[i * 2 + 1] = 1; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aE', new THREE.BufferAttribute(e, 1));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: R.SU.uT, uK: { value: 0 }, uO: { value: new V3() } }, vertexShader: 'attribute float aE;uniform float uT;uniform vec3 uO;varying float vA;void main(){vec3 p=position;p.y=mod(p.y-uT*34.,70.);p.xz+=uO.xz;p+=aE*vec3(.12,-1.1,.05);vec4 q=viewMatrix*vec4(p,1.);vA=(1.-aE*.8)*smoothstep(110.,20.,-q.z);gl_Position=projectionMatrix*q;}', fragmentShader: 'uniform float uK;varying float vA;void main(){gl_FragColor=vec4(.75,.83,.9,.5*uK*vA);}' });
  const l = new THREE.LineSegments(g, m); l.visible = false; l.frustumCulled = false; scene.add(l); return l;
}
function sandFx(scene) {
  const n = 2400, p = new Float32Array(n * 3), a = new Float32Array(n * 2); for (let i = 0; i < n; i++) { p.set([Math.random() * 200, Math.pow(Math.random(), 1.6) * 20, Math.random() * 200], i * 3); a.set([18 + Math.random() * 26, Math.random()], i * 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aS', new THREE.BufferAttribute(a, 2));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: R.SU.uT, uK: { value: 0 }, uO: { value: new V3() }, uH: { value: 700 } }, vertexShader: 'attribute vec2 aS;uniform float uT,uH;uniform vec3 uO;varying float vA;void main(){vec3 p=position;p.x=mod(p.x+uT*aS.x-uO.x,200.)-100.+uO.x;p.z=mod(p.z+uT*aS.x*.4-uO.z,200.)-100.+uO.z;p.y+=sin(uT*2.+aS.y*40.)*.6;vec4 q=viewMatrix*vec4(p,1.);float d=-q.z;vA=smoothstep(1.5,9.,d)*smoothstep(120.,50.,d)*(.35+.65*aS.y);gl_PointSize=min(26.,uH*(.12+.5*aS.y*aS.y)/d);gl_Position=projectionMatrix*q;}', fragmentShader: 'uniform float uK;varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(.86,.66,.42,uK*vA*.7*smoothstep(1.,.1,r));}' });
  const l = new THREE.Points(g, m); l.visible = false; l.frustumCulled = false; scene.add(l); return l;
}
const dot64 = f => { const t = new THREE.CanvasTexture(cnv(64, 64, f)); t.colorSpace = THREE.SRGBColorSpace; return t; };
/* ========== جزيئات (غبار البناء، ريالات، ألعاب نارية) ========== */
function particles(scene, max = 900) {
  const pos = new Float32Array(max * 3), col = new Float32Array(max * 3), g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const tex = dot64((c, w, h) => { const gr = c.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.4, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
  const m = new THREE.PointsMaterial({ size: 1.2, map: tex, vertexColors: true, transparent: true, depthWrite: false, opacity: .9 });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; scene.add(pts);
  const P = [];
  return {
    emit(o, n, cfg) { for (let i = 0; i < n && P.length < max; i++) { const a = Math.random() * PI * 2, s = cfg.sp * (.4 + Math.random() * .8); P.push({ x: o.x + (Math.random() - .5) * (cfg.r || 1), y: o.y + Math.random() * (cfg.ry || .3), z: o.z + (Math.random() - .5) * (cfg.r || 1), vx: Math.cos(a) * s, vy: cfg.up * (.5 + Math.random()), vz: Math.sin(a) * s, life: cfg.life * (.6 + Math.random() * .6), t: 0, c: new THREE.Color(cfg.cols[Math.floor(Math.random() * cfg.cols.length)]), g: cfg.g == null ? 2 : cfg.g, drag: cfg.drag || .97 }); } },
    step(dt) {
      if (!P.length) { pts.visible = false; return; } pts.visible = true;
      for (let i = P.length - 1; i >= 0; i--) { const q = P[i]; q.t += dt; if (q.t > q.life) { P.splice(i, 1); continue; } q.vy -= q.g * dt; q.vx *= q.drag; q.vz *= q.drag; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; if (q.y < 0) { q.y = 0; q.vy = 0; } }
      const n = P.length; for (let i = 0; i < n; i++) { const q = P[i], f = 1 - q.t / q.life, j = i * 3; pos[j] = q.x; pos[j + 1] = q.y; pos[j + 2] = q.z; col[j] = q.c.r * f; col[j + 1] = q.c.g * f; col[j + 2] = q.c.b * f; }
      g.setDrawRange(0, n); g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true;
    }
  };
}
/* ========== المحرك ========== */
let R = null;
const el = (tag, cls, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; };
function layout(n) {
  const R0 = Math.max(24, 21 / Math.sin(PI / Math.max(2, n))), out = [];
  for (let i = 0; i < n; i++) { const a = PI / 2 + i / n * PI * 2 + (n === 2 ? PI / 2 : 0), x = Math.cos(a) * R0, z = Math.sin(a) * R0; out.push({ x, z, ry: Math.atan2(-x, -z), a }); }
  return { R0, plots: out };
}
function plotLocal(pl, lx, lz) { const c = Math.cos(pl.ry), s = Math.sin(pl.ry); return new V3(pl.x + lx * c + lz * s, 0, pl.z - lx * s + lz * c); }
/* أساس الأرض: شريط سدو بلون الأسرة، وأعمدة الزوايا، والسارية والعلم */
const stripG = L => { const k = 'st' + L; if (GC[k]) return GC[k]; const g = new THREE.PlaneGeometry(L, .72).rotateX(-PI / 2), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setX(i, u.getX(i) * L / 2.9); return GC[k] = g; };
function plotBase(col) {
  const M = mats(), b = new Bld(), S = teamMat('sadu', col), E = 14; b.add(stripG(28.9), S, 0, .055, -E); [-E, E].forEach(x => b.add(stripG(28.9), S, x, .055, 0, PI / 2)); [-1, 1].forEach(d => b.add(stripG(12), S, d * 8.36, .055, E));
  [[-14.6, -14.6], [14.6, -14.6], [-14.6, 14.6], [14.6, 14.6]].forEach(([x, z]) => { b.add(cyl(.34, .5, 1, 4), M.mud, x, 0, z, PI / 4); b.add(cyl(.38, .38, .12, 4), teamMat('cloth', col), x, 1, z, PI / 4); b.add(cone(.3, .35, 4), M.plaster, x, 1.12, z, PI / 4); });
  b.add(cyl(.07, .09, 7, 6), M.wood, -11, 0, 13); b.add(sph(.14), M.gold, -11, 7.05, 13);
  const fg = GC.flag || (GC.flag = new THREE.PlaneGeometry(2.4, 1.4, 12, 3).translate(1.2, 0, 0)), sw = () => 1; sw.f = 1; b.add(fg, teamMat('flag', col), -11, 6.2, 13, 0, 1, 0, 0, sw); return b;
}
function buildPlot(i, pl, team) {
  const g = new THREE.Group(); g.position.set(pl.x, 0, pl.z); g.rotation.y = pl.ry;
  const ms = cityMat(R.SU), base = new THREE.Mesh(R.plotG || (R.plotG = new THREE.PlaneGeometry(29.5, 29.5).rotateX(-PI / 2)), groundMat(R.SU, ms.own)); base.position.y = .03; base.receiveShadow = true; base.renderOrder = 5; g.add(base);
  const lab = el('div', 'nj3lab md3lab', R.labels); lab.innerHTML = '<b></b><span></span>'; R.scene.add(g);
  return { i, pl, g, ms, base: plotBase(team.col), city: null, lab, items: new Map(), col: team.col, folk: [], stale: 1 };
}
/* المدينة كلها مجسم واحد، يتجدد إذا اكتمل بناء أو راح */
function pack(P) {
  const b = new Bld(); b.put(P.base); P.items.forEach(it => { if (it.t >= 1) { b.put(it.o); it.in = 1; if (it.m) { drop(it.m); it.m = null; } } }); if (P.city) drop(P.city); P.city = b.obj(P.ms); P.g.add(P.city); P.stale = 0; R.shD = 2;
}
const BC = new Map();
function makeBuilding(P, it) {
  const S = isRare(it.k) ? RSLOT : SLOTS[it.k] || [[0, 0, 0]], sl = S[it.s % S.length], key = [it.k, P.col, it.s, it.k === 'palm' ? it.id : 0, it.l || 1].join('|'); let c = BC.get(key);
  if (!c) { const o = (BLD[it.k] || BLD.house)(P.col, it.s, it.id, it.l || 1); c = { o: new Bld().put(o.g, sl[0], 0, sl[1], sl[2] || 0).trim(), h: o.h }; if (BC.size > 260) BC.delete(BC.keys().next().value); BC.set(key, c); }
  return { it, l: it.l || 1, o: c.o, h: c.h, x: sl[0], z: sl[1], ry: sl[2] || 0, t: 0 };
}

const DIR = 'madina1/';
function mount(host) {
  if (R) { if (R.host !== host) { host.appendChild(R.renderer.domElement); host.appendChild(R.labels); R.host = host; } R.paused = false; return R; }
  Q.gpu(); const renderer = new THREE.WebGLRenderer({ antialias: Q.lv > 0 || (window.devicePixelRatio || 1) < 1.5, powerPreference: 'high-performance', stencil: true });
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .72;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  host.appendChild(renderer.domElement);
  const labels = el('div', 'nj3l', host);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(45, 1, .3, 6000);
  const sky = new Sky(); sky.scale.setScalar(5000); sky.renderOrder = 900; /* آخر شي ينرسم، فما نحسب سما ورا الأرض */ scene.add(sky);
  const su = sky.material.uniforms; su.turbidity.value = 5; su.rayleigh.value = 1.4; su.mieCoefficient.value = .004; su.mieDirectionalG.value = .86;
  const hemi = new THREE.HemisphereLight(0xcfe3ff, 0xc89a62, .8); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d6, 3.2); sun.castShadow = true; sun.shadow.bias = -.0004; sun.shadow.normalBias = .04;
  scene.add(sun); scene.add(sun.target);
  scene.fog = new THREE.Fog(0xe7cfa6, 220, 640);
  R = { host, renderer, labels, scene, camera, sky, su, hemi, sun, plots: [], N: -1, state: null, dayK: 1, wantDay: 1, rainK: 0, stormK: 0, t: 0, last: performance.now(), camPos: new V3(140, 90, 160), camTgt: new V3(), focus: null, focusUntil: 0, snap: 1, camels: [], caravan: null, pops: [], fireT: 0, waveK: 0, flash: 0, shD: 2, lv: Q.lv, cvAt, gh: (x, z) => groundH(x, z, (R.L ? R.L.R0 : 30) + 22), near: { souk: 0, fire: 0, camel: 0 }, sunD: new V3(0, 9, 0) };
  R.SU = { uT: { value: 0 }, uWind: { value: 1 }, uGl: { value: 1 }, uWd: { value: 1 }, uNt: { value: 0 }, uSky: { value: new THREE.Color(.5, .7, .9) }, uSun: { value: new V3(0, 1, 0) }, uSh: { value: .5 } };
  R.SU.lamp = 'if(uNt>.02)totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.58,.24)*uNt*mod(floor(vI.a*.5+.05),32.)*.085;'; R.SU.glsl = 'uniform float uNt;';
  R.wm = cityMat(R.SU);
  R.stars = starsFx(scene); R.rain = rainFx(scene); R.sand = sandFx(scene); R.parts = particles(scene);
  R.oasis = buildOasis(scene);
  { const pm = new THREE.PMREMGenerator(renderer), es = new THREE.Scene(), s2 = new Sky(); s2.scale.setScalar(1000); ['turbidity', 'rayleigh', 'mieCoefficient', 'mieDirectionalG'].forEach(k => { s2.material.uniforms[k].value = su[k].value; }); s2.material.uniforms.sunPosition.value.setFromSphericalCoords(1, 60 * PI / 180, 210 * PI / 180); es.add(s2); R.env = pm.fromScene(es, 0).texture; R.oasis.water.material.envMap = R.env; pm.dispose(); s2.geometry.dispose(); s2.material.dispose(); }
  const ctrl = new OrbitControls(camera, renderer.domElement); ctrl.enabled = false; ctrl.enableDamping = true; ctrl.maxPolarAngle = PI * .47; ctrl.minDistance = 6; ctrl.maxDistance = 420; R.ctrl = ctrl;
  const ro = new ResizeObserver(() => resize()); ro.observe(host); R.ro = ro; resize();
  renderer.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); R.lost = true; });
  renderer.domElement.addEventListener('webglcontextrestored', () => { R.lost = false; R.shD = 2; });
  R.tune = tuner(renderer, sun, [1024, 2048, 2048], [1e9, 1e9, 1e9], lv => { R.lv = lv; R.shD = 2; });
  loadSnd(DIR); warm();
  const loop = () => { R.raf = requestAnimationFrame(loop); if (R.paused || document.hidden || R.lost || R.hold) { R.last = performance.now(); return; } const now = performance.now(), dt = Math.min(.08, (now - R.last) / 1000); R.last = now; frame(dt); R.tune(dt); };
  loop();
  return R;
}
/* ورا شاشة التجهيز: ينزل ملف الناس، ويتجهز كل شي ممكن يطلع بعدين (مطر، عجّة، ليل، ناس، والرسم الخفيف) عشان ما تعلّق اللعبة لحظة طلوعه */
function warm() {
  R.hold = 1; const h = R.host; let ld = h.querySelector('.nj3load'), d = 0; if (!ld) { ld = el('div', 'nj3load', h); } ld.innerHTML = '<div class="njspin"></div><b>نجهّز المدينة…</b>';
  const go = () => { if (d) return; d = 1; R.hold = 0; R.shD = 2; ld.classList.add('off'); setTimeout(() => ld.remove(), 700); };
  const all = () => {
    const L = [R.rain, R.sand], old = L.map(o => o.visible), ext = []; L.forEach(o => { o.visible = true; }); R.parts.emit(new V3(0, -50, 0), 1, { sp: 0, up: 0, life: .1, cols: [0xffffff] }); R.parts.step(.001);
    if (R.FK) Object.values(R.FK.L).forEach(l => [l.o, l.s].forEach(o => { if (o) { ext.push([o, o.visible, l.g, l.g.instanceCount]); o.visible = true; l.g.instanceCount = Math.max(1, l.g.instanceCount); } }));
    
    const fin = () => { try { R.sun.shadow.needsUpdate = true; frame(.016); R.renderer.render(R.scene, R.camera); } catch (e) { console.warn(e); } L.forEach((o, i) => { o.visible = old[i]; }); ext.forEach(([o, v, g, n]) => { o.visible = v; g.instanceCount = n; }); go(); };
    try { R.renderer.compileAsync(R.scene, R.camera).then(fin, fin); } catch (e) { fin(); }
  };
  setTimeout(go, 9000); const t0 = performance.now(), w = () => { if (R.N < 0 && performance.now() - t0 < 3000) return setTimeout(w, 30); all(); };
  loadFolk(DIR).then(F => { if (F && !R.FK) { const sd = new THREE.CanvasTexture(cnv(256, 64, g => { g.fillStyle = '#a8282e'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#1b1a4b'; g.fillRect(0, 9, 256, 3); g.fillRect(0, 52, 256, 3); saduBand(g, 0, 14, 256, 36); })); sd.colorSpace = THREE.SRGBColorSpace; sd.wrapS = sd.wrapT = THREE.RepeatWrapping; R.FK = crowdInit(R.scene, R.SU, sd); } setTimeout(w, 20); });
}
function resize() { if (!R) return; const w = R.host.clientWidth || innerWidth, h = R.host.clientHeight || innerHeight; R.renderer.setSize(w, h, false); R.renderer.domElement.style.width = '100%'; R.renderer.domElement.style.height = '100%'; R.camera.aspect = w / h; R.camera.updateProjectionMatrix(); R.mobile = w < 700; R.vw = w; R.vh = h; R.sand.material.uniforms.uH.value = h * R.renderer.getPixelRatio() * 1.2; }

function rebuildLayout(teams) {
  R.plots.forEach(P => { if (P.city) drop(P.city); P.items.forEach(b => b.m && drop(b.m)); R.scene.remove(P.g); P.lab.remove(); }); R.plots = [];
  if (R.ground) { drop(R.ground.gm); drop(R.ground.mt); }
  const L = layout(teams.length); R.L = L; R.N = teams.length;
  R.ground = buildGround(R.scene, L.R0 + 22);
  const ext = L.R0 + 22; Object.assign(R.sun.shadow.camera, { left: -ext, right: ext, top: ext, bottom: -ext, near: 1, far: 900 }); R.sun.shadow.camera.updateProjectionMatrix(); R.shD = 2;
  R.plots = L.plots.map((pl, i) => buildPlot(i, pl, teams[i]));
  R.camels = []; for (let i = 0; i < 6; i++) { const a = Math.random() * PI * 2, r = L.R0 + 26 + Math.random() * 30; R.camels.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, tx: 0, tz: 0, wait: Math.random() * 9 }); }
}
function syncPlot(P, tm, animate) {
  if (P.col !== tm.col) { P.col = tm.col; P.base = plotBase(tm.col); P.items.forEach(b => b.m && drop(b.m)); P.items.clear(); P.stale = 1; animate = false; }
  const want = new Map(); (tm.bl || []).forEach(it => want.set(it.id, it)); let ch = 0; const wp = b => P.g.localToWorld(new V3(b.x, 0, b.z));
  P.g.updateMatrixWorld();
  P.items.forEach((b, id) => { if (!want.has(id)) { P.items.delete(id); P.stale = 1; ch = 1; if (animate) { b.dying = 0; b.m = b.m || b.o.obj(P.ms); P.g.add(b.m); R.dying = R.dying || []; R.dying.push({ b, P }); R.parts.emit(wp(b).setY(1), 60, { sp: 4, up: 3, life: 1.6, cols: [0xd9b27c, 0xb88b55, 0xe8d0a0], r: 3, g: 1.5 }); sfx('crumble'); } else if (b.m) drop(b.m); } });
  let newest = null;
  want.forEach((it, id) => { const old = P.items.get(id), up = old && old.l !== (it.l || 1); if (old && !up) return; ch = 1; P.stale = 1; if (old && old.m) drop(old.m); const b = makeBuilding(P, it); b.up = up; P.items.set(id, b); if (animate) { b.t = up ? .3 : 0; b.m = b.o.obj(P.ms); b.m.scale.y = .001; P.g.add(b.m); newest = b; } else b.t = 1; });
  if (newest) {
    const p = wp(newest), k = newest.it.k, dir = new V3(Math.sin(newest.ry + P.pl.ry), 0, Math.cos(newest.ry + P.pl.ry)); R.parts.emit(p, 90, { sp: 5, up: 4, life: 1.8, cols: [0xd9b27c, 0xc9a06a, 0xf0dcb4], r: k === 'wall' ? 24 : 4, g: 2 });
    sfx(newest.up ? 'chisel' : k === 'palm' || k === 'farm' ? 'plant' : k === 'well' ? 'well' : k === 'lamp' || k === 'tent' || k === 'rtent' ? 'wood' : k === 'fort' || k === 'wall' || k === 'rgate' ? 'chisel' : 'mud'); if (newest.up) R.parts.emit(p.clone().setY(newest.h), 40, { sp: 2.5, up: 4, life: 1.6, cols: [0xffd54a, 0xfff1a8], r: 3, g: 4 });
    R.focus = { p, h: newest.h, P, until: R.t + 4.2, k, dir };
    if (R.FK && /house|mosque|market|school|tower|rkhan|rlib/.test(k)) builders(P, newest.x, newest.z, { mosque: 5.3, market: 3.6, tower: 2.4, school: 3 }[k] || 2.75, newest.ry);
  }
  if (ch) { P.bl = (tm.bl || []).map(b => ({ k: b.k, s: b.s, l: b.l || 1 })); P.dirty = 1; P.lamp = P.bl.some(b => b.k === 'lamp'); P.mk = P.bl.some(b => b.k === 'market'); P.ms.own.uLk.value = P.lamp ? 1 : 0; }
}
function setState(s) {
  if (!R) return;
  const prev = R.state; R.state = s;
  const teams = s.teams || [];
  if (teams.length && (R.N !== teams.length)) { rebuildLayout(teams); R.snap = 1; }
  if (!teams.length && R.N !== 4) { rebuildLayout([{ col: '#e0892e' }, { col: '#2563eb' }, { col: '#16a34a' }, { col: '#dc2626' }].map((t, i) => Object.assign(t, { bl: demoCity(i) }))); R.demo = 1; R.snap = 1; }
  const list = teams.length ? teams : (R.demo ? R.plots.map((P, i) => ({ col: P.col, bl: demoCity(i), name: '' })) : []);
  if (teams.length) R.demo = 0;
  list.forEach((tm, i) => { const P = R.plots[i]; if (P) syncPlot(P, tm, !R.snap); });
  R.snap = 0;
  R.wantDay = s.night ? 0 : 1;
  if (prev) {
    if (prev.night && !s.night) sfx('dawn');
    if (!prev.storm && s.storm) sfx('storm');
    if ((s.caravan || 0) > (prev.caravan || 0)) { startCaravan(); sfx('camels'); }
    if (prev.mode !== 'end' && s.mode === 'end') { sfx('fireworks'); R.fireT = 14; R.waveK = 14; }
    if (s.snd && (!prev.snd || prev.snd.k !== s.snd.k)) s.snd.s.split(',').forEach((n, i) => setTimeout(() => sfx(n === 'coin' ? 'gold' : n), i * 260));
    if (s.pop && (!prev.pop || prev.pop.k !== s.pop.k)) popText(s.pop.t, s.pop.txt, s.pop.c);
  }
  if (s.mode === 'end' && !prev) R.fireT = 6;
}
function demoCity(i) {
  const sets = [['tent', 'house', 'house', 'palm', 'palm', 'palm', 'well', 'farm', 'mosque', 'lamp', 'market', 'house', 'palm'], ['tent', 'house', 'palm', 'palm', 'fort', 'tower', 'house', 'wall', 'palm'], ['tent', 'house', 'house', 'house', 'school', 'palm', 'palm', 'palm', 'palm', 'well', 'farm', 'farm'], ['tent', 'mosque', 'house', 'house', 'market', 'palm', 'palm', 'tower', 'lamp']][i % 4];
  const cnt = {}; return sets.map((k, j) => { const s = cnt[k] = (cnt[k] == null ? 0 : cnt[k] + 1); return { k, s, id: 1000 * (i + 1) + j }; });
}
function popText(t, txt, c) { const P = R.plots[t]; if (!P) return; const d = el('div', 'md3pop', R.labels); d.textContent = txt; if (c) d.style.setProperty('--c', c); R.pops.push({ d, P, t: 0 }); const wp = P.g.position.clone(); R.parts.emit(new V3(wp.x, 2, wp.z), 50, { sp: 3, up: 9, life: 1.6, cols: [0xffd54a, 0xffc12e, 0xfff1a8], r: 4, g: 9, drag: .985 }); }
function startCaravan() {
  const n = Math.max(2, R.N || 2), R0 = R.L ? R.L.R0 : 30, a0 = PI / 2 + (n === 2 ? PI / 2 : 0) + PI / n + Math.floor(Math.random() * n) * 2 * PI / n, far = R0 + 46, ri = 11;
  const pts = [[Math.cos(a0) * far, Math.sin(a0) * far], [Math.cos(a0) * ri, Math.sin(a0) * ri]];
  for (let i = 1; i <= 10; i++) { const a = a0 + i / 10 * PI; pts.push([Math.cos(a) * ri, Math.sin(a) * ri]); }
  pts.push([Math.cos(a0 + PI) * far, Math.sin(a0 + PI) * far]);
  const acc = [0]; for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  R.caravan = { pts, acc, len: acc[acc.length - 1], t: 2.5, sp: 2.6, n: 6, gap: 4.4, w0: performance.now() };
}
function cvAt(c, d) {
  d = Math.max(0, Math.min(c.len, d)); let i = 1; while (i < c.acc.length - 1 && c.acc[i] < d) i++;
  const a = c.pts[i - 1], b = c.pts[i], k = (d - c.acc[i - 1]) / ((c.acc[i] - c.acc[i - 1]) || 1);
  return { x: a[0] + (b[0] - a[0]) * k, z: a[1] + (b[1] - a[1]) * k, ang: Math.atan2(b[0] - a[0], b[1] - a[1]) };
}
const _c = new THREE.Color(), PV = new V3(), MOON = new V3(-.45, .8, -.55).normalize(), fogDay = new THREE.Color(0xe9c69a), fogNight = new THREE.Color(0x0d1730), fogStorm = new THREE.Color(0xc9925a), fogRain = new THREE.Color(0x9aa3ab);
function frame(dt) {
  const s = R.state || { mode: 'title', teams: [] }; R.t += dt;
  /* الليل والنهار */
  R.dayK += (R.wantDay - R.dayK) * Math.min(1, dt * .7);
  R.rainK += ((s.rain ? 1 : 0) - R.rainK) * Math.min(1, dt * .8); R.stormK += ((s.storm ? 1 : 0) - R.stormK) * Math.min(1, dt * .6);
  const day = R.dayK, elev = -7 + day * 36 - R.rainK * 6, az = 210;
  const phi = THREE.MathUtils.degToRad(90 - elev), th = THREE.MathUtils.degToRad(az), sunDir = new V3().setFromSphericalCoords(1, phi, th);
  R.su.sunPosition.value.copy(sunDir); R.su.turbidity.value = 5 + R.rainK * 8 + R.stormK * 12; R.su.rayleigh.value = 1.4 + R.rainK * 1.5;
  /* الظل ثابت ما يتجدد إلا إذا تحركت الشمس أو تغيّر البناء */
  const ld = day > .25 ? sunDir : MOON; if (ld.distanceToSquared(R.sunD) > 1e-5 || R.shD > 0) { if (ld.distanceToSquared(R.sunD) > 1e-5) R.sunD.copy(ld); R.sun.position.copy(R.sunD).multiplyScalar(300); R.sun.target.position.set(0, 0, 0); R.sun.shadow.needsUpdate = true; if (R.shD > 0) R.shD--; }
  R.sun.intensity = Math.max(0, day - .12) * 3.3 * (1 - R.rainK * .6) * (1 - R.stormK * .55) + (1 - day) * .95;
  R.sun.color.setHSL(day > .4 ? .1 : .6, day > .4 ? .55 : .35, day > .4 ? .9 - (1 - day) * .25 : .82);
  R.hemi.intensity = .3 + day * .75; R.hemi.color.setHSL(.6, .75 - day * .3, .55 + day * .3); R.hemi.groundColor.setHSL(.08, .45, .15 + day * .35);
  R.renderer.toneMappingExposure = (1 + (1 - day) * .1) * (1 - R.rainK * .12);
  R.stars.m.opacity = Math.max(0, 1 - day * 2.2); R.stars.moon.material.opacity = R.stars.m.opacity; R.stars.p.position.copy(R.camera.position); R.stars.moon.position.copy(R.camera.position).add(new V3(-900, 1300, -1200));
  _c.copy(fogNight).lerp(fogDay, day).lerp(fogRain, R.rainK * .6 * day).lerp(fogStorm, R.stormK * (.4 + day * .6)); R.scene.fog.color.copy(_c);
  R.scene.fog.near = Math.max(2, 220 - R.stormK * 216 - R.rainK * 90); R.scene.fog.far = 640 - R.stormK * 570 - R.rainK * 240;
  const night = 1 - day;
  const SU = R.SU; SU.uNt.value = night; SU.uSky.value.setRGB(.10 + day * .42, .14 + day * .55, .22 + day * .62); SU.uSun.value.copy(R.sunD); SU.uSh.value = Math.max(.12, Math.min(.5, R.sun.intensity * .17)) * (1 - R.stormK * .7) * (1 - R.rainK * .5); SU.uWd.value = .5 + R.stormK * 2.5 + R.rainK;
  /* المطر والعاصفة */
  R.rain.visible = R.rainK > .05; if (R.rain.visible) { R.rain.material.uniforms.uK.value = R.rainK; R.rain.material.uniforms.uO.value.copy(R.camTgt); if (dt && Math.random() < dt * .12) { R.flash = 1; setTimeout(() => sfx('thunder'), 700 + Math.random() * 1200); } }
  R.flash = Math.max(0, R.flash - dt * 3); if (R.flash > 0) R.hemi.intensity += R.flash * 2.5 * (Math.random() > .3 ? 1 : 0);
  R.sand.visible = R.stormK > .03; if (R.sand.visible) { R.sand.material.uniforms.uK.value = R.stormK; R.sand.material.uniforms.uO.value.copy(R.camTgt); }
  sndFrame(dt, { on: true, rain: R.rainK, storm: R.stormK, night, oasis: sstep(75, 14, Math.hypot(R.camera.position.x, R.camera.position.z)), souk: R.near.souk, fire: R.near.fire, camel: R.near.camel });
  /* المباني: ينمو البناء الجديد من الأرض، وإذا اكتمل ينضم لمدينته */
  R.plots.forEach(P => {
    P.items.forEach(b => { if (b.t < 1) { b.t = Math.min(1, b.t + dt / 1.5); const k = b.t, e = 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2); if (b.m) b.m.scale.y = Math.max(.001, e); R.shD = Math.max(R.shD, 1); if (k >= 1) P.stale = 1; if (Math.random() < dt * 12 && k < .85) R.parts.emit(P.g.localToWorld(new V3(b.x, 0, b.z)), 3, { sp: 2, up: 2, life: 1, cols: [0xd9b27c, 0xe8d0a0], r: 3, g: 1 }); } });
    if (P.stale && !(P.city && [...P.items.values()].some(b => b.t < 1 && !b.up && b.t > .02 && b.t < .98))) pack(P);
  });
  R.oasis.water.material.color.setScalar(.25 + day * .75); R.oasis.water.material.envMapIntensity = .03 + day * .3; R.oasis.water.material.normalMap.offset.set(R.t * .015, R.t * .01);
  SU.uT.value = R.t; SU.uWind.value = (.7 + R.stormK * 2) * (1 - R.rainK) * (.2 + day * .8); SU.uGl.value = day * (1 - R.rainK);
  /* بناء المزاد على دكّة الواحة */
  if ((s.auc || '') !== (R.lotK || '')) { if (R.lot) { drop(R.lot); R.lot = null; R.shD = 2; } R.lotK = s.auc || ''; if (R.lotK && BLD[R.lotK]) { R.lot = BLD[R.lotK]('#c8432b', 0, 0, 1).g.obj(R.wm, false); R.lot.scale.setScalar(.001); R.scene.add(R.lot); R.lotT = 0; } }
  if (R.lot) { R.lotT = Math.min(1, R.lotT + dt); R.lot.scale.setScalar(.62 * sstep(0, 1, R.lotT) + .001); R.lot.position.y = .62; R.lot.rotation.y = PI / 2 + Math.sin(R.lotT2 = (R.lotT2 || 0) + dt * .5) * .75; }
  if (R.dying && R.dying.length) R.dying = R.dying.filter(d => { d.b.dying += dt / 1.2; const k = d.b.dying; d.b.m.scale.y = Math.max(.001, 1 - k * k); R.shD = Math.max(R.shD, 1); if (k >= 1) { drop(d.b.m); d.b.m = null; return false; } return true; });
  /* ألعاب نارية للفائز */
  if (R.fireT > 0) { R.fireT -= dt; if (Math.random() < dt * 2.4) { const w = s.win >= 0 && R.plots[s.win] ? R.plots[s.win].g.position : new V3(); const cols = [[0xffd54a, 0xffe9a0], [0xff5d73, 0xffc0cb], [0x4cc9f0, 0xbdeeff], [0x3ddc97, 0xb8f5d8]][Math.floor(Math.random() * 4)]; R.parts.emit(new V3(w.x + (Math.random() - .5) * 24, 24 + Math.random() * 14, w.z + (Math.random() - .5) * 24), 80, { sp: 9, up: 2, life: 1.8, cols, r: .5, ry: .1, g: 3, drag: .96 }); } }
  R.parts.step(dt);
  /* الكاميرا */
  camStep(dt, s);
  R.camera.updateMatrixWorld(); crowdFrame(R, dt, s);
  /* الملصقات */
  const w = R.vw, h = R.vh, pv = PV;
  R.plots.forEach((P, i) => {
    const tm = (s.teams || [])[i], C = P.lc || (P.lc = {}), st = P.lab.style, set = (k, v, f) => { if (C[k] !== v) { C[k] = v; f(v); } };
    if (!tm || R.demo) { set('o', 0, v => { st.opacity = v; }); return; }
    pv.set(P.g.position.x, 15, P.g.position.z).project(R.camera);
    const vis = pv.z < 1 && Math.abs(pv.x) < 1.2 && Math.abs(pv.y) < 1.2; set('o', vis ? 1 : 0, v => { st.opacity = v; }); if (vis) set('t', 'translate(' + ((pv.x * .5 + .5) * w).toFixed(1) + 'px,' + ((-pv.y * .5 + .5) * h).toFixed(1) + 'px) translate(-50%,-100%)', v => { st.transform = v; });
    set('c', tm.col, v => st.setProperty('--c', v)); set('u', s.mode === 'play' && s.focus === i, v => P.lab.classList.toggle('cur', v)); set('w', s.mode === 'end' && (s.wins || []).indexOf(i) >= 0, v => P.lab.classList.toggle('win', v));
    set('n', tm.name, v => { P.lab.firstChild.textContent = v; }); set('v', '🏛️ ' + tm.valT, v => { P.lab.lastChild.textContent = v; });
  });
  R.pops = R.pops.filter(p => { p.t += dt; pv.set(p.P.g.position.x, 9 + p.t * 5, p.P.g.position.z).project(R.camera); p.d.style.transform = 'translate(' + ((pv.x * .5 + .5) * w).toFixed(1) + 'px,' + ((-pv.y * .5 + .5) * h).toFixed(1) + 'px) translate(-50%,-50%) scale(' + (1 + Math.min(.3, p.t)).toFixed(2) + ')'; p.d.style.opacity = Math.min(1, 3 - p.t); if (p.t > 3) { p.d.remove(); return false; } return true; });
  R.renderer.render(R.scene, R.camera);
}
function camStep(dt, s) {
  const cam = R.camera;
  if (R.free) { R.ctrl.update(); R.camTgt.copy(R.ctrl.target); return; }
  const L = R.L || { R0: 30 }, pos = new V3(), tg = new V3();
  const mode = s.mode || 'title';
  let k = 1.4;
  const cv = R.caravan;
  if (cv && performance.now() - cv.w0 < 11000 && mode === 'play' && !s.shop) {
    const flatR = (R.L ? R.L.R0 : 30) + 22, p = cvAt(cv, cv.t * cv.sp - 7), fx = Math.sin(p.ang), fz = Math.cos(p.ang), sx = fz, sz = -fx, gy = groundH(p.x, p.z, flatR);
    const pr = Math.max(1, Math.hypot(p.x, p.z)), ux = p.x / pr, uz = p.z / pr; tg.set(p.x - ux * 6, gy + 1.5, p.z - uz * 6); pos.set(p.x + ux * 22 + sx * 9, 0, p.z + uz * 22 + sz * 9); pos.y = Math.max(gy, groundH(pos.x, pos.z, flatR)) + 15; k = 1.3;
  } else if (R.focus && R.t < R.focus.until && mode !== 'end') {
    const f = R.focus, out = new V3(f.P.g.position.x, 0, f.P.g.position.z).normalize().multiplyScalar(.8).sub(f.dir).normalize(), side = new V3(-out.z, 0, out.x), sway = Math.sin(R.t * .35) * .6;
    const dist = f.k === 'wall' ? 32 : 10 + f.h * 1.3;
    tg.set(f.p.x, f.h * .45, f.p.z); pos.copy(tg).addScaledVector(out, -dist * Math.cos(sway)).addScaledVector(side, dist * Math.sin(sway)); pos.y = f.h * .6 + dist * .55; k = 1.8;
  } else if (mode === 'play' && s.auc) {
    const a = Math.sin(R.t * .25) * .22, d = R.mobile ? 15 : 10.5; tg.set(0, 2.1, 0); pos.set(Math.cos(a) * d, 3.9, Math.sin(a) * d); k = 1.6;
  } else if (mode === 'play' && R.plots[s.focus]) {
    const P = R.plots[s.focus], c = P.g.position, out = new V3(c.x, 0, c.z).normalize(), side = new V3(-out.z, 0, out.x), sway = Math.sin(R.t * .12) * .5;
    const d = R.mobile ? 58 : 46; tg.set(c.x, 3, c.z);
    pos.copy(tg).addScaledVector(out, -d * Math.cos(sway)).addScaledVector(side, d * Math.sin(sway)); pos.y = R.mobile ? 30 : 18.5;
  } else if (mode === 'end') {
    const ws = (s.wins || []).filter(i => R.plots[i]); const tour = R.t % 30;
    const P = ws.length ? R.plots[ws[Math.floor(R.t / 8) % ws.length]] : null;
    if (P && tour > 6) { const c = P.g.position, a = R.t * .16; tg.set(c.x, 3, c.z); pos.set(c.x + Math.cos(a) * 30, 20, c.z + Math.sin(a) * 30); }
    else { const a = R.t * .05, r = L.R0 + 46; tg.set(0, 0, 0); pos.set(Math.cos(a) * r, 48 + L.R0 * .4, Math.sin(a) * r); }
  } else {
    const a = R.t * .04 + .6, r = L.R0 + 52; tg.set(0, 2, 0); pos.set(Math.cos(a) * r, 34 + L.R0 * .45, Math.sin(a) * r);
  }
  if (R.storm) { pos.x += (Math.random() - .5) * .2 * R.stormK; }
  const f = 1 - Math.exp(-dt * k);
  if (R.snapCam) { R.camPos.copy(pos); R.camTgt.copy(tg); R.snapCam = 0; }
  R.camPos.lerp(pos, f); R.camTgt.lerp(tg, f);
  if (R.camPos.y < groundH(R.camPos.x, R.camPos.z, L.R0 + 22) + 3) R.camPos.y = groundH(R.camPos.x, R.camPos.z, L.R0 + 22) + 3;
  cam.position.copy(R.camPos); cam.lookAt(R.camTgt);
  const w = R.vw, h = R.vh; if (sideView(w, h) && !R.free) cam.setViewOffset(w, h, w * (mode === 'title' ? .27 : .22), 0, w, h); else if (mode === 'play' && !R.free) cam.setViewOffset(w, h, 0, h * (s.auc ? (R.N > 4 ? .24 : .19) : s.shop ? (R.mobile ? .3 : .25) : (R.mobile ? .16 : .1)), w, h); else cam.clearViewOffset();
}
function freeCam(on) {
  if (!R) return; on = !!on; if (R.free === on) return; R.free = on; R.ctrl.enabled = on;
  if (on) { R.camera.clearViewOffset(); R.ctrl.target.copy(R.camTgt); R.ctrl.update(); } else { R.camPos.copy(R.camera.position); }
}
function unmount() { if (!R) return; R.paused = true; sndFrame(0, { on: false }); }
function snapshot(w, h) { if (!R) return ''; R.renderer.render(R.scene, R.camera); return R.renderer.domElement.toDataURL('image/webp', .9); }
window.addEventListener('pointerdown', () => { try { sndInit(); } catch (e) { } }, { passive: true });
window.addEventListener('keydown', () => { try { sndInit(); } catch (e) { } }, { passive: true });
window.MD3D = { mount, setState, unmount, freeCam, freeOn: () => !!(R && R.free), sfx, mute: sndMute, muted: sndMuted, snapshot, _R: () => R, _f: frame };
