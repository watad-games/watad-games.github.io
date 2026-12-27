/* تمثيل مطبخ الكشتة: كل شغلة لها حركة (يشب، يحمس، يدق، يصب…)، والكاميرا تلحق اللي يشتغل، والهوا والحصني والضيف */
import * as THREE from 'three';
import * as P from './kitprops.js';
import { makePerson, stepPerson, reach, rest, hold } from './person.js';
import { makeWolf, animWolf } from './wolf.js';
import { lod } from './cars.js';
import { Q } from './quality.js';
import { sideView, sstep } from './sand.js';

const V3 = THREE.Vector3, PI = Math.PI, lerp = (a, b, t) => a + (b - a) * t, cl = (v, a, b) => Math.min(b, Math.max(a, v)), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), ex = (k, dt) => 1 - Math.exp(-k * dt), FX = .15, FZ = 1.25;
const SMK = [.66, .6, .56], STM = [.92, .92, .95], DRK = [.16, .14, .13], SND = [.86, .66, .44], WTR = [.7, .85, 1], isOn = d => d === 'on' || d === 'done' || d === 'burnt', isAte = d => d === 'ate' || d === 'ateb';

export function makePlay(R, H) {
  const { hgt, setTod, envAt, el, sfx } = H, W = new V3(), T0 = new V3(); let S = null, fox = null, foxT = -1, windK = 0, tod = 1, shotT = 0, tour = 0, shot = { k: 'over', i: 0 }, busyT = 0, cam = null, free = null, box = 0, focus = -1, veh = 0;
  const say = n => { try { sfx(n); } catch (e) { } }, near = c => shot.k === 'over' ? R.camps.length < 5 : focus === c.i, csnd = (c, n) => { if (near(c)) say(n); };
  /* مكان بإحداثيات الجلسة → إحداثيات الشخص */
  const loc = (p, x, y, z) => { const dx = x - p.position.x, dz = z - p.position.z, c = Math.cos(p.rotation.y), s = Math.sin(p.rotation.y); return [c * dx - s * dz, y - p.position.y, s * dx + c * dz]; };
  const wp = (c, x, y, z) => W.set(c.x + x, c.o.position.y + y, c.z + z);
  const puff = (c, x, y, z, vx, vy, vz, s, a, l, g, col, dr) => { wp(c, x, y, z); R.smoke.put(W.x, W.y, W.z, vx, vy, vz, s, a, l, g, col, dr); }, spark = (c, n) => { for (let i = 0; i < n; i++) { wp(c, FX + (Math.random() - .5) * .3, .25, FZ + (Math.random() - .5) * .3); R.spark.put(W.x, W.y, W.z, (Math.random() - .5) * 1.1, 1 + Math.random() * 1.6, (Math.random() - .5) * .9, .024, 1, 1.2, 0, [1, .55, .15], .5); } };

  /* ===== وش يبان في الجلسة ===== */
  function show(c, snap) {
    const v = c.v, has = k => v.x.indexOf(k) >= 0, d = v.d, r = S ? S.r : 0, wn = v.w > 0 ? cl(Math.ceil(v.w / 2) - 1, 0, 2) : -1, o = {
      ruwaq: v.rug && has('ruwaq'), rug: v.rug, cush: v.rug, tray: v.rug, jar: v.rug && has('samn'), mansab: 1, pot: isOn(d.kabsa), skf: isOn(d.shawi), mnd: isOn(d.qurs), pit: isOn(d.mandi), dal: v.cof === 3 || v.cof === 4, sah: isAte(d.kabsa) || isAte(d.mandi), brd: isAte(d.qurs), skr: isAte(d.shawi),
      wood0: wn === 0, wood1: wn === 1, wood2: wn === 2, chest: 1, cool: has('cool'), jug: !c.jugUp, lamp: has('lamp'), naj: 1, mih: v.cof < 2 || c.mihUp, tarp: v.cov, lit: r >= 7 && !v.tr && v.on, bag: v.tr }; for (const k in o) { const q = c.it[k].userData; q.on = o[k] ? 1 : 0; if (snap) q.k = q.on; if (q.k == null) q.k = q.on; }
    const f = c.it.fire.userData; f.want = v.h >= 3 ? 2 : v.h >= 1 ? 1 : 0; if (v.h > 0) c.lit = 1; f.showLogs = !!c.lit; f.ashOn = !!c.lit; if (snap) f.heat = f.want;
    const m = P.MT(), b = c.it.skf.userData.b; b.material = d.shawi === 'burnt' ? m.burnt : d.shawi === 'done' ? m.meat : m.raw; c.it.brd.material = d.qurs === 'ateb' ? m.burnt : m.bread;
  }
  const AX = { rug: 'x', ruwaq: 'y', pit: 'y', mnd: 'y', tarp: 'y' };
  function pops(c, dt) { for (const k in c.it) { const o = c.it[k], u = o.userData; if (u.on == null) continue; const t = u.on; if (u.k !== t) { u.k = t > u.k ? Math.min(1, u.k + dt * 2.6) : Math.max(0, u.k - dt * 5); const q = u.k, e = q >= 1 ? 1 : 1 - Math.pow(1 - q, 3) * (1 - q * .25), a = AX[k]; if (a) o.scale[a] = Math.max(.02, e); else o.scale.setScalar(Math.max(.02, e)); } o.visible = u.k > .01; } }
  const vis = s => ({ on: 1, x: s.pick || s.x || [], h: s.h || 0, out: s.out, rug: s.rug, cof: s.cof || 0, d: Object.assign({}, s.d), cov: s.cov, tr: s.tr, w: s.w == null ? 3 : s.w });

  /* ===== حركات الشغل =====
     go: يمشي لمكان، y: يلف له، d: مدة، p: ٠ واقف ١ مقرفص ٢ متربّع، l: ميلان، L و R: مكان اليدين في الجلسة (اليد ٠ يمين، ١ يسار)، a و b: بإحداثيات الشخص */
  const to = (x, z, px, pz) => Math.atan2(px - x, pz - z), hands = (y, z, w) => ({ a: [-(w || .2), y, z], b: [w || .2, y, z] });
  const lg = () => { const m = P.MT(), o = new THREE.Mesh(P.log(2, .5), [m.wood, m.cut, m.cut]); o.castShadow = true; return o; }, pl = () => { const o = P.bake(P.sahan()); o.scale.setScalar(.8); return o; };
  const act = {
    rug: c => [{ go: [-2.4, -.85], y: PI / 2 }, { d: .5, p: 1, l: .4, ...hands(.2, .5, .3) }, { d: 1.2, p: 1, l: .5, on: () => { ap(c, 'rug'); csnd(c, 'cloth'); }, ...hands(.14, .6, .34) }],
    fire: c => [{ go: [-.62, 1.55], y: 1.95 }, { d: 1.1, p: 1, l: .34, on: () => csnd(c, 'logs'), R: t => [-.06 + .05 * Math.sin(t * 9), .2 + .08 * Math.abs(Math.sin(t * 7)), 1.3], L: [-.1, .16, 1.2] }, { d: .8, p: 1, l: .4, R: [.02, .14, 1.28], L: [-.12, .2, 1.2], off: () => { ap(c, 'fire'); spark(c, 26); csnd(c, 'fireup'); } }, { d: .5, p: 1, l: .15 }],
    wood: c => [{ go: [1.12, 1.78], y: to(1.12, 1.78, 1.62, 1.35) }, { d: .55, p: 1, l: .42, R: [1.5, .22, 1.4], L: [1.45, .2, 1.55], off: () => { hold(c.p, 0, lg(), [.06, -.05, .06], [.2, .3, 1.25]); } }, { go: [.95, 1.72], y: to(.95, 1.72, FX, FZ) }, { d: .8, p: 1, l: .4, R: [.4, .34, 1.38], off: () => { hold(c.p, 0, null); ap(c, 'wood'); spark(c, 18); csnd(c, 'logs'); } }],
    roast: c => { const m = c.it.mih; return [{ go: [-.72, 1.5], y: 1.86 }, { d: 2.8, p: 1, l: .22, n: .12, on: () => { c.mihUp = 1; m.userData.h = m.position.clone(); csnd(c, 'roast'); }, f: t => { m.position.set(FX + Math.sin(t * 9) * .025, .36 + Math.abs(Math.sin(t * 9)) * .02, FZ + Math.cos(t * 7) * .012); m.rotation.y = .326; m.userData.beans.material.color.setHex(0xa98a5a).lerp(BR, cl(t / 2.6, 0, 1)); if (Math.random() < .14) puff(c, FX, .45, FZ, .05, .45, .03, .16, .16, 1.6, 2, STM); }, R: t => [-.37 + Math.sin(t * 9) * .025, .43, 1.43], L: [-.3, .22, 1.3], off: () => { c.mihUp = 0; m.position.copy(m.userData.h); m.rotation.y = .6; ap(c, 'roast'); } }]; },
    pound: c => { const n = c.it.naj.userData.p; let l = 0; return [{ go: [-.72, .12], y: 0 }, { d: 2.9, p: 1, l: .34, n: .15, f: t => { const s = Math.sin(t * 7.4), b = Math.max(0, s) * .12; n.position.y = .07 + b; if (l > 0 && s <= 0) csnd(c, 'najr'); l = s; }, R: t => [-.72, .33 + Math.max(0, Math.sin(t * 7.4)) * .12, .68], L: [-.62, .16, .64], off: () => { n.position.y = .07; ap(c, 'pound'); } }]; },
    dal: c => [{ go: [-.75, 1.25], y: to(-.75, 1.25, -.2, 1.05), on: () => hold(c.p, 0, P.dallah(1.15), [0, -.16, .04], [0, -1.6, 0]) }, { d: 1, p: 1, l: .3, R: [-.28, .24, 1.06], off: () => { hold(c.p, 0, null); ap(c, 'dal'); csnd(c, 'gulp'); } }],
    pour: c => [{ go: [-.62, -.5], y: 1.5 }, { d: 2.1, p: 1, l: .2, n: .14, on: () => { hold(c.p, 1, P.dallah(1.15), [0, -.17, .1], [0, -1.79, -.6]); const f = P.finjal(); f.scale.setScalar(1.35); hold(c.p, 0, f, [.03, .02, .05]); csnd(c, 'pour'); }, f: () => { if (Math.random() < .12) puff(c, -.1, .62, -.55, .02, .25, 0, .09, .14, 1.3, 2, STM); }, b: [.13, .76, .44], a: [-.1, .55, .56] }, { d: 1.2, p: 1, l: .3, b: [.3, .5, .3], a: [-.08, .52, .68], off: () => { hold(c.p, 1, null); hold(c.p, 0, null); ap(c, 'pour'); if (c.g) { const f = P.finjal(); f.scale.setScalar(1.35); hold(c.g, 0, f, [.03, .02, .05]); c.gc = 9; } csnd(c, 'gulp'); } }],
    kabsa: c => [{ go: [1.55, .3], y: to(1.55, .3, 2.15, -.35) }, { d: .5, p: 1, l: .35, R: [1.95, .2, -.2], L: [2.1, .2, 0], off: () => hold(c.p, 0, P.bake(P.pot()), [.2, -.14, .06]) }, { go: [.62, 1.95], y: to(.62, 1.95, FX, FZ), ...hands(.82, .42) }, { d: .8, l: .5, ...hands(.6, .55), off: () => { hold(c.p, 0, null); ap(c, 'kabsa'); csnd(c, 'gulp'); } }, { d: .7, l: .2 }],
    mandi: c => [{ go: [-1.7, 1.35], y: to(-1.7, 1.35, -2.45, 1.7) }, { d: 1.3, p: 1, l: .45, on: () => csnd(c, 'sand'), f: () => { if (Math.random() < .3) puff(c, -2.45 + (Math.random() - .5) * .6, .1, 1.7, 0, .5, .2, .2, .22, .8, 1.6, SND); }, R: t => [-2.1 + .12 * Math.sin(t * 8), .16, 1.65], L: t => [-2.1 - .12 * Math.sin(t * 8), .16, 1.4] }, { d: 1.2, p: 1, l: .45, on: () => { ap(c, 'mandi'); csnd(c, 'sand'); }, f: () => { if (Math.random() < .3) puff(c, -2.45 + (Math.random() - .5) * .8, .15, 1.7, 0, .4, .1, .2, .2, .8, 1.6, SND); }, R: t => [-2.15, .22 + .06 * Math.sin(t * 9), 1.7], L: t => [-2.15, .22 - .06 * Math.sin(t * 9), 1.45] }],
    qurs: c => [{ go: [1.22, 2.02], y: to(1.22, 2.02, .72, 1.62), on: () => hold(c.p, 0, P.bread('raw'), [.1, 0, .1]) }, { d: .9, p: 1, l: .4, R: [.9, .16, 1.68], L: [.78, .16, 1.85], off: () => hold(c.p, 0, null) }, { d: 1.2, p: 1, l: .42, on: () => { ap(c, 'qurs'); csnd(c, 'sand'); }, f: () => { if (Math.random() < .25) puff(c, .72, .1, 1.62, 0, .3, .1, .14, .2, .7, 1.4, SND); }, R: t => [.85 + .08 * Math.sin(t * 8), .14, 1.7], L: t => [.7 - .08 * Math.sin(t * 8), .14, 1.85] }],
    shawi: c => [{ go: [-.62, 1.62], y: to(-.62, 1.62, FX, FZ), on: () => hold(c.p, 0, P.bake(P.skewers('raw')), [.1, 0, .06], [0, .6, 0]) }, { d: .9, p: 1, l: .42, R: [-.05, .4, 1.35], off: () => { hold(c.p, 0, null); ap(c, 'shawi'); csnd(c, 'sizzle'); } }, { d: .8, p: 1, l: .2, f: () => { if (Math.random() < .3) puff(c, FX, .45, FZ, .1, .6, .05, .2, .2, 1.4, 2.4, SMK); } }],
    t_kabsa: c => serve(c, 'kabsa', [.62, 1.95], [FX, FZ]), t_mandi: c => serve(c, 'mandi', [-1.7, 1.35], [-2.45, 1.7]),
    t_qurs: c => [{ go: [1.22, 2.02], y: to(1.22, 2.02, .72, 1.62) }, { d: .7, p: 1, l: .42, R: [.85, .14, 1.68], L: [.75, .14, 1.85], off: () => { c.v.d.qurs = 'lift'; show(c); hold(c.p, 1, P.bread(c.tv && c.tv.d.qurs === 'ateb' ? 'burnt' : 'done'), [-.08, .02, .08], [.5, 0, 0]); const k = new THREE.Mesh(new THREE.CylinderGeometry(.008, .012, .5, 6).translate(0, .2, 0), P.MT().wood); hold(c.p, 0, k, [0, 0, .05], [1.1, 0, -.5]); csnd(c, 'sand'); } }, { d: 1.5, b: [.12, 1.02, .42], a: t => [-.1, 1.12 + .14 * Math.max(0, Math.sin(t * 11)), .44], f: t => { if (Math.random() < .35) { const p = c.p.position; puff(c, p.x - .3, 1, p.z - .3, 0, -.5, 0, .1, .25, .6, 1.5, SND); } }, off: () => hold(c.p, 0, null) }, { go: [1.15, -.75], y: -PI / 2 - .2, b: [.12, .95, .42] }, { d: .7, p: 1, l: .45, b: [.05, .2, .62], off: () => { hold(c.p, 1, null); ap(c, 't_qurs'); csnd(c, 'gulp'); } }],
    t_shawi: c => [{ go: [-.62, 1.62], y: to(-.62, 1.62, FX, FZ) }, { d: .6, p: 1, l: .42, R: [-.05, .4, 1.35], off: () => { c.v.d.shawi = 'lift'; show(c); hold(c.p, 0, P.bake(P.skewers(c.tv && c.tv.d.shawi === 'ateb' ? 'burnt' : 'done')), [.1, 0, .06], [0, .6, 0]); } }, { go: [-1.4, -.5], y: PI / 2 + .1, a: [-.15, .95, .42] }, { d: .7, p: 1, l: .45, a: [-.05, .2, .62], off: () => { hold(c.p, 0, null); ap(c, 't_shawi'); csnd(c, 'gulp'); } }],
    cover: c => [{ go: [1.6, .5], y: to(1.6, .5, 2.3, .02) }, { d: .5, ...hands(1.15, .4, .28) }, { d: .9, l: .5, on: () => { ap(c, 'cover'); csnd(c, 'cloth'); }, ...hands(.45, .6, .3) }],
    gift: c => [{ go: [1.25, -.55], y: -PI / 2 }, { d: .4, p: 1, l: .4, ...hands(.2, .55, .12), off: () => hold(c.p, 0, P.bake(P.dates()), [.14, .02, .05]) }, { go: [4.3, 1.4], ...hands(.95, .42, .14) }, { d: .9, l: .15, n: .1, ...hands(1, .54, .14), off: () => { hold(c.p, 0, null); ap(c, 'gift'); csnd(c, 'gulp'); } }],
    out: c => [{ go: [2.4, .35], y: to(2.4, .35, 2.95, -.2) }, { d: .5, p: 1, l: .4, R: [2.8, .2, -.05], L: [2.9, .2, .1], off: () => { c.jugUp = 1; show(c); hold(c.p, 0, P.jug(), [.2, -.2, .1]); } }, { go: [.9, 1.9], y: to(.9, 1.9, FX, FZ), ...hands(.85, .4, .17) }, { d: 2.1, l: .28, on: () => { csnd(c, 'hiss'); const A = c.p.userData.arms[0].held; if (A) { A.r.set(1.25, 0, 0); A.p.set(.2, -.02, .02); } }, ...hands(.95, .46, .17), f: t => { for (let i = 0; i < 2; i++) puff(c, FX + .35, .85, FZ + .28, -.75, -.6 - Math.random() * .4, -.55, .05, .5, .55, .6, WTR, 0); if (t > .3) for (let i = 0; i < 2; i++) puff(c, FX + (Math.random() - .5) * .4, .2, FZ + (Math.random() - .5) * .4, (Math.random() - .5) * .4, .8 + Math.random() * .6, (Math.random() - .5) * .4, .34, .3, 1.8, 3, STM); if (t > .7 && !c.v.out) ap(c, 'out'); }, off: () => { hold(c.p, 0, null); c.jugUp = 0; ap(c, 'out'); } }],
    trash: c => [{ go: [1.1, 2.45], y: 2.4 }, { d: .5, p: 1, l: .45, R: [1.1, .1, 2.1] }, { go: [-1.4, 2.6], y: 2.8 }, { d: .5, p: 1, l: .45, R: [-1.45, .1, 2.3], off: () => { ap(c, 'trash'); c.it.bag.userData.on = 0; c.it.bag.userData.k = 0; hold(c.p, 0, P.trashbag(), [0, -.5, .02]); csnd(c, 'cloth'); } }, { go: [2.6, 1.75], y: 1, a: [-.3, .75, .2] }, { d: .4, p: 1, l: .3, a: [-.25, .4, .35], off: () => { hold(c.p, 0, null); show(c); csnd(c, 'gulp'); } }]
  };
  const BR = new THREE.Color(0x8a5a2c);
  function serve(c, k, at, pt) { return [{ go: at, y: to(at[0], at[1], pt[0], pt[1]) }, { d: .9, p: k === 'mandi' ? 1 : 0, l: .45, ...(k === 'mandi' ? hands(.3, .5) : hands(.62, .5)), f: () => { if (Math.random() < .5) puff(c, pt[0], .5, pt[1], .1, .8, .05, .3, .26, 1.8, 2.6, STM); }, off: () => { c.v.d[k] = 'lift'; show(c); hold(c.p, 0, pl(), [.24, -.06, .1]); } }, { go: [-1.08, -.6], y: PI / 2 + .1, ...hands(.9, .4, .24) }, { d: .8, p: 1, l: .5, ...hands(.2, .62, .24), off: () => { hold(c.p, 0, null); ap(c, 't_' + k); csnd(c, 'gulp'); } }]; }
  /* أثر الشغلة على المكان */
  function ap(c, j) {
    const v = c.v; if (j === 'rug') v.rug = 1; else if (j === 'fire') { v.h = 4; v.w = Math.max(0, v.w - 1); } else if (j === 'wood') { v.h = Math.min(4, v.h + 2); v.w = Math.max(0, v.w - 1); } else if (j === 'roast') v.cof = 1; else if (j === 'pound') v.cof = 2; else if (j === 'dal') v.cof = 3; else if (j === 'pour') v.cof = 5;
    else if (j.indexOf('t_') === 0) { const k = j.slice(2); v.d[k] = c.tv && isAte(c.tv.d[k]) ? c.tv.d[k] : 'ate'; } else if (j === 'cover') v.cov = 1; else if (j === 'out') { v.h = 0; v.out = 1; } else if (j === 'trash') v.tr = 1; else if (j !== 'gift') v.d[j] = 'on'; show(c);
  }
  function stopAct(c) { c.sc = null; c.q = []; c.txt = ''; hold(c.p, 0, null); hold(c.p, 1, null); c.jugUp = 0; if (c.mihUp) { c.mihUp = 0; if (c.it.mih.userData.h) c.it.mih.position.copy(c.it.mih.userData.h); c.it.mih.rotation.y = .6; } c.it.naj.userData.p.position.y = .07; }

  /* ===== الشخص ===== */
  function walk(c, p, x, z, dt, sp) {
    const U = p.userData, dx = x - p.position.x, dz = z - p.position.z, L = Math.hypot(dx, dz); U.want = 0; if (L < .05) { U.walk = Math.max(0, U.walk - dt * 6); return true; } if (U.pose[0] < .55) { U.walk = 0; return false; }
    const v = Math.min(sp, L * 4 + .3); let nx = p.position.x + dx / L * Math.min(L, v * dt), nz = p.position.z + dz / L * Math.min(L, v * dt); { const fx = nx - FX, fz = nz - FZ, q = Math.hypot(fx, fz); if (q < .76 && L > .3 && fx * dx + fz * dz < 0) { const ux = fx / q, uz = fz / q, s = -uz * dx + ux * dz > 0 ? 1 : -1, w = v * dt; nx = FX + ux * .76 - uz * s * w; nz = FZ + uz * .76 + ux * s * w; } }
    p.position.x = nx; p.position.z = nz; p.rotation.y += wrap(Math.atan2(dx, dz) - p.rotation.y) * ex(11, dt); U.walk += (cl(v / 1.5, 0, 1) - U.walk) * ex(9, dt); U.ph += dt * (3.4 + v * 2.6); return false;
  }
  function footY(c, p, dt) { const x = p.position.x, z = p.position.z, on = c.v.rug && Math.abs(x + .2) < 1.85 && Math.abs(z + 1) < 1.15, y = c.gy(x, z) + (on ? .034 : 0); p.position.y += (y - p.position.y) * (dt > .5 ? 1 : ex(14, dt)); }
  const val = (v, t) => typeof v === 'function' ? v(t) : v;
  function arms(p, s, t) { const L = val(s.L, t), Rr = val(s.R, t), a = val(s.a, t), b = val(s.b, t); if (Rr) reach(p, 0, ...loc(p, ...Rr)); else if (a) reach(p, 0, ...a); else rest(p, 0); if (L) reach(p, 1, ...loc(p, ...L)); else if (b) reach(p, 1, ...b); else rest(p, 1); }
  function runSteps(c, dt) {
    const p = c.p, U = p.userData, s = c.sc[c.si]; if (!s) { c.sc = null; return; } if (!c.on) { c.on = 1; c.tt = 0; if (s.on) s.on(); }
    if (s.go) { arms(p, s, c.tt); U.leanW = 0; U.nodW = 0; U.lookW = 0; if (!c.arr) { c.tt += dt; if (walk(c, p, s.go[0], s.go[1], dt, c.q.length > 1 ? 3 : 2.2) || c.tt > 6) c.arr = 1; return; } const e = s.y == null ? 0 : wrap(s.y - p.rotation.y); p.rotation.y += e * ex(12, dt); U.walk = Math.max(0, U.walk - dt * 6); if (Math.abs(e) > .06) return; if (s.y != null) p.rotation.y = s.y; }
    else { U.want = s.p || 0; U.walk = 0; U.leanW = s.l || 0; U.nodW = s.n || 0; arms(p, s, c.tt); if (U.pose[U.want] > .8 || c.tt) { c.tt += dt * (c.q.length > 1 ? 1.35 : 1); if (s.f) s.f(c.tt); } if (c.tt < s.d) return; }
    if (s.off) s.off(); c.si++; c.on = 0; c.arr = 0; if (c.si >= c.sc.length) { c.sc = null; if (!c.q.length) { c.txT = 1.2; if (c.tv) { const d = c.v.d; c.v = vis(c.ts); show(c); } } }
  }
  function idle(c, dt) {
    const p = c.p, U = p.userData, v = c.v, end = S.mode === 'end', gst = !!c.g, want = S.mode === 'title' && c.i % 2 ? 'rug' : gst || end ? 'rug' : v.h > 0 ? 'fire' : v.rug ? 'rug' : 'stand', at = want === 'fire' ? [-.95, 1.3, 1.62] : want === 'rug' ? [-.62, -.72, gst ? 1.45 : .35] : [-.9, 1.5, .4]; if (c.wt > 0) { c.wt -= dt; }
    if (Math.hypot(p.position.x - at[0], p.position.z - at[1]) > .12) { if (c.wt > 0 && !c.snap) { U.want = 0; U.leanW = 0; rest(p, 0); rest(p, 1); return; } rest(p, 0); rest(p, 1); U.leanW = 0; U.nodW = 0; walk(c, p, at[0], at[1], dt, 1.5); return; }
    U.walk = Math.max(0, U.walk - dt * 6); p.rotation.y += wrap(at[2] - p.rotation.y) * ex(6, dt); const t = R.t + c.i * 1.7; U.lookW = Math.sin(t * .5) * .25;
    if (want === 'fire') { U.want = 1; U.leanW = .2 + .03 * Math.sin(t * .8); reach(p, 0, -.14, .42 + .02 * Math.sin(t * 1.3), .56); reach(p, 1, .16, .4 + .02 * Math.cos(t * 1.1), .54); } else if (want === 'rug') { U.want = 2; U.leanW = .08; rest(p, 0); rest(p, 1); } else { U.want = 0; U.leanW = 0; rest(p, 0); rest(p, 1); }
  }
  function person(c, dt) {
    if (c.sc) runSteps(c, dt); else if (c.q.length) { const j = c.q.shift(); c.sc = act[j[0]] ? act[j[0]](c) : null; c.si = 0; c.on = 0; c.arr = 0; c.txt = j[1] || ''; c.wt = 2.5; busyT = 0; c.last = R.t; } else idle(c, dt);
    if (!c.sc && c.txT > 0 && (c.txT -= dt) <= 0) c.txt = ''; footY(c, c.p, dt); stepPerson(c.p, dt);
    /* الضيف: يجي من جهة السيارات، ويجلس على يمين المجلس */
    const g = c.g; if (g) { const U = g.userData; if (!c.gs) { if (walk(c, g, c.gw ? .52 : 1.9, c.gw ? -.8 : .7, dt, 1.7)) { if (c.gw) c.gs = 1; else c.gw = 1; } rest(g, 0); rest(g, 1); } else { U.walk = Math.max(0, U.walk - dt * 6); g.rotation.y += wrap((c.v.rug ? -1.35 : -.6) - g.rotation.y) * ex(6, dt); U.want = 2; U.leanW = .06; U.lookW = Math.sin(R.t * .6 + c.i) * .15; rest(g, 1); if (c.gc > 0) { c.gc -= dt; reach(g, 0, -.1, .4 + .22 * Math.max(0, Math.sin(c.gc * 1.1)), .4); if (c.gc <= 0) hold(g, 0, null); } else rest(g, 0); } footY(c, g, dt); stepPerson(g, dt); }
  }

  /* ===== الحالة الجاية من اللعبة ===== */
  function set(s, p) {
    S = s; const run = s.run;
    R.camps.forEach((c, i) => {
      if (!c.lab) { c.lab = el('div', 'ksl', R.labels); c.lb = el('b', '', c.lab); c.li = el('i', '', c.lab); c.lab.style.setProperty('--c', s.cols[i]); c.q = []; c.v = vis({}); c.done = []; } const nm = s.names[i] || ''; if (c.nm !== nm) { c.nm = nm; c.lb.textContent = nm; }
      const t = s.camps[i]; if (!t) { /* شاشة البداية: جلسات كاملة */ if (c.tl) return; c.tl = 1; stopAct(c); c.v = vis({ x: ['ruwaq', 'cool', 'lamp', 'wood', 'samn'], rug: 1, h: 4, cof: 3, w: 6, d: i % 2 ? { kabsa: 'on' } : { mandi: 'on' } }); c.done = []; c.run = ''; drop(c); show(c, true); return; }
      const v = vis(t), acts = t.acts || [], tx = t.txt || []; if (c.tl || !p) { c.tl = 0; stopAct(c); c.v = v; c.ts = t; c.tv = v; c.done = acts.slice(); c.run = run; show(c, true); }
      if (c.run !== run) { c.run = run; c.done = []; }
      const cur = c.done, more = acts.length >= cur.length && cur.every((j, k) => acts[k] === j); c.ts = t; c.tv = v;
      if (!more) { stopAct(c); c.done = acts.slice(); c.v = v; show(c); } else { for (let k = cur.length; k < acts.length; k++) c.q.push([acts[k], tx[k] || '']); if (acts.length > cur.length) c.done = acts.slice(); if (!c.sc && !c.q.length) { c.v = v; show(c); } }
      if (s.gu && !c.g) { c.g = makePerson('#444444', { guest: 1 }); c.o.add(c.g); c.gs = p && !p.gu ? 0 : 1; c.gw = c.gs; c.g.position.set(...(c.gs ? [.52, .04, -.8] : [5.2, 0, 3.4])); c.g.rotation.y = -1.35; if (c.gs) { c.g.userData.want = 2; stepPerson(c.g, 1, true); } } else if (!s.gu) drop(c);
    });
    if (p && s.seq !== p.seq) { shotT = 0; tour = 0; if (s.hit === 'fox') { foxT = 0; } if (s.hit === 'wind') say('storm'); }
    if (!p || p.mode !== s.mode || p.fo !== s.fo) { shotT = 0; if (!p || p.mode !== s.mode) tour = 0; } if (!p) { tod = s.tod; setTod(tod); envAt(tod); cam = null; }
  }
  function drop(c) { if (!c.g) return; c.o.remove(c.g); c.g = null; c.gs = c.gw = 0; c.gc = 0; }
  function fresh() { cam = null; shot = { k: 'over', i: 0 }; focus = -1; }

  /* ===== الكاميرا ===== */
  function measure() {
    const w = R.host.clientWidth || innerWidth, h = R.host.clientHeight || innerHeight, f = { l: 0, t: 0, r: w, b: h }, side = sideView(w, h);
    document.querySelectorAll('.ksh .njh-top,.ksh .njh-board,.ksh .njh-bottom,.ksh .njh-title,.ksh .njh-end').forEach(e => { const q = e.getBoundingClientRect(); if (!q.width || !q.height || q.right <= f.l || q.left >= f.r || q.bottom <= f.t || q.top >= f.b) return; if (side && q.height > 44) { if (q.left > w / 2 || q.right > w * .9) f.r = q.left; else f.l = q.right; return; } const o = [[f.l, f.t, q.left, f.b], [q.right, f.t, f.r, f.b], [f.l, f.t, f.r, q.top], [f.l, q.bottom, f.r, f.b]].map(a => ({ a, s: Math.max(0, a[2] - a[0]) * Math.max(0, a[3] - a[1]) })).sort((x, y) => y.s - x.s)[0].a; f.l = o[0]; f.t = o[1]; f.r = o[2]; f.b = o[3]; });
    if (f.b - f.t < h * .3) { const m = (f.t + f.b) / 2; f.t = cl(m - h * .15, 0, h * .7); f.b = f.t + h * .3; } if (f.r - f.l < w * .3) { f.l = 0; f.r = w; } R.freeR = f;
  }
  function pick() {
    const n = R.camps.length, m = S.mode, bz = R.camps.filter(c => c.sc || c.q.length); if (n === 1 && m !== 'title') { const c = R.camps[0]; return { k: c.g && !c.sc ? 'guest' : c.sc ? 'act' : 'camp', i: 0 }; }
    if (m === 'title') return { k: 'over', i: 0 }; if (m === 'end') return { k: 'win', i: S.win >= 0 ? S.win : 0 }; if (m === 'stop') return { k: 'sky', i: 0 }; if (S.fo >= 0) { const c = R.camps[S.fo]; return { k: c && c.sc ? 'act' : 'camp', i: S.fo }; }
    if (m === 'job' || (m === 'res' && bz.length && !S.hit)) { if (bz.length) { const c = R.camps[shot.i]; if (shot.k === 'act' && c && (c.sc || c.q.length || c.txt) && (shotT < 4.5 || bz.length === 1)) return shot; if (shot.k === 'act' && shotT < 1.6) return shot; const o = bz.slice().sort((a, b) => (a.seen || 0) - (b.seen || 0))[0]; o.seen = R.t; return { k: 'act', i: o.i }; } if (shot.k === 'act' && shotT < 1.4) return shot; if (m === 'job') return { k: 'over', i: 0 }; }
    if (m === 'pack') return { k: 'over', i: 0 }; const len = m === 'res' ? 3.6 : 8, st = m === 'res' ? (S.hit === 'guest' ? 0 : S.hit ? 3.2 : 0) : 5, t = shotT0() - st; if (t < 0) return { k: 'over', i: 0 }; const j = Math.floor(t / len) % (n + 1); return j === n ? { k: 'over', i: 0 } : { k: S.gu ? 'guest' : 'camp', i: j };
  }
  let modeT = 0; const shotT0 = () => modeT;
  const SH = { over: [0, 0, .1, .02], camp: [2.9, 1.5, .24, .22], act: [1.75, 1.15, .22, .3], guest: [1.7, 1.02, .24, -.12], win: [2.8, 1.5, .2, 0], sky: [17, 7, .03, .1] };
  function goal(w, h) {
    const n = R.camps.length, F = R.freeR, fw = cl((F.r - F.l) / w, .3, 1), fh = cl((F.b - F.t) / h, .3, 1), K = SH[shot.k], c = R.camps[shot.i] || R.camps[0], tn = Math.tan(R.camera.fov * PI / 360), as = R.camera.aspect; let hw = K[0], hh = K[1], e = K[2], az = K[3], x = c.x, y = c.o.position.y, z = c.z;
    if (shot.k === 'over') { const a = R.camps[0], b = R.camps[n - 1]; x = 0; z = n > 4 ? 2.5 : (a.z + b.z) / 2 * .5; y = c.o.position.y + (as < .8 ? 1.6 : 1.5 + n * .24); hw = (b.x - a.x) / 2 + 3.7 + (n > 4 ? 2.9 : 0); hh = n > 1 ? 2.6 : 2; if (n > 4) e = .2; if (as < .9 && n > 2) hw = Math.min(hw, 12); az = Math.sin(R.t * .07) * .16; if (as < .9 && n > 2) x = Math.sin(R.t * .16) * ((b.x - a.x) / 2 - 7); }
    else if (shot.k === 'camp') { y += .62; z += .25; az += Math.sin(R.t * .12 + c.i) * .1; } else if (shot.k === 'act') { const p = c.p.position, s = c.sc && c.sc[c.si], j = s && s.go ? 1 : .6; x += lerp(FX, p.x, .55) + (Math.abs(p.x - FX) < .3 ? .2 : 0); z += lerp(FZ, p.z, .55); y += .58 + .34 * c.p.userData.pose[0]; hh += .3 * c.p.userData.pose[0]; az = cl(-(p.x - FX) * .16 + .16, -.4, .5); hw += Math.min(1.2, Math.abs(p.x - FX) * .3); }
    else if (shot.k === 'guest') { x += -.05; z += -.7; y += .56; az += Math.sin(R.t * .15) * .1; } else if (shot.k === 'win') { y += .7; az = Math.sin(R.t * .13) * .5; } else { x = -6; z = -14; y += 7.5; }
    const D = Math.max(hw / (tn * as * fw), hh / (tn * fh)), ce = Math.cos(e); return [x + Math.sin(az) * ce * D, y + Math.sin(e) * D, z + Math.cos(az) * ce * D, x, y, z, (F.l + F.r) / 2 / w - .5, (F.t + F.b) / 2 / h - .5];
  }
  function camera(dt) {
    const w = R.host.clientWidth || innerWidth, h = R.host.clientHeight || innerHeight, C = R.camera; if ((R.freeT -= dt) <= 0 || !R.freeR) { R.freeT = .8; measure(); }
    shotT += dt; modeT = S._t === S.mode + S.seq + S.r ? modeT + dt : 0; if (!modeT) mk = S.mode + S.seq + S.r; const nx = pick(); if (nx.k !== shot.k || nx.i !== shot.i) { shot = { k: nx.k, i: nx.i }; shotT = 0; }
    if (free) { const F = free; C.position.set(F.t.x + Math.sin(F.yaw) * Math.cos(F.pit) * F.dist, F.t.y + Math.sin(F.pit) * F.dist, F.t.z + Math.cos(F.yaw) * Math.cos(F.pit) * F.dist); C.position.y = Math.max(C.position.y, hgt(C.position.x, C.position.z) + .4); C.lookAt(F.t); C.clearViewOffset(); cam = null; focus = -1; return; }
    const g = goal(w, h); if (!cam) cam = g; else { const far = Math.hypot(g[3] - cam[3], g[5] - cam[5]), k = ex(far > 9 ? 1.7 : 2.3, dt); for (let i = 0; i < 8; i++) cam[i] += (g[i] - cam[i]) * k; }
    C.position.set(cam[0], Math.max(cam[1], hgt(cam[0], cam[2]) + .55), cam[2]); C.lookAt(cam[3], cam[4], cam[5]); C.setViewOffset(w, h, -cam[6] * w, -cam[7] * h, w, h); focus = shot.k === 'over' || shot.k === 'sky' ? -1 : shot.i;
  }
  let mk = '';
  /* ===== كل إطار ===== */
  function step(dt) {
    if (!S) return; S._t = mk; const t = R.t; if (Math.abs(S.tod - tod) > .001) { const k = Math.max(.12, Math.abs(S.tod - tod)) * dt * .5; tod = S.tod > tod ? Math.min(S.tod, tod + k) : Math.max(S.tod, tod - k * 6); setTod(tod); envAt(tod); }
    windK += ((S.hit === 'wind' && modeT < 7 ? 1 : S.hint === 'wind' ? .32 : .06) - windK) * ex(.9, dt); const nt = R.night;
    camera(dt); R.camera.updateMatrixWorld();
    { const far = focus < 0 && R.camps.length > 4; R.ev[0] = far ? .5 : .25; R.ev[1] = far ? .25 : .08; }
    R.camps.forEach(c => {
      const F = c.it.fire.userData; person(c, dt); pops(c, dt); F.wx = windK * 1.3 + .12 * Math.sin(t * .8 + c.i); F.step(dt, t + c.i * 3, nt * .8 + .2); const v = c.v, near = focus === c.i || (focus < 0 && R.camps.length < 6), r = Q.lv < 1 && !near ? .35 : 1, wx = .15 + windK * 2.2; c.sm.visible = focus === c.i || R.camps.length < 3 || free; /* سيارة الجيران ما توقف قدام الكاميرا */ const cd = Math.hypot(c.x + c.it.car.position.x - R.camera.position.x, c.z + c.it.car.position.z - R.camera.position.z); c.it.car.visible = focus < 0 || focus === c.i || cd > 6.4; if (R.camps.length > 4 && !near && Math.random() < .5) return;
      if (F.heat > 1.2) { if (Math.random() < dt * 9 * r) puff(c, FX + (Math.random() - .5) * .2, .85, FZ, wx, .5 + Math.random() * .3, .12, .34, .13 - nt * .05, 4, 4, SMK, .2); if (Math.random() < dt * 7 * r) { wp(c, FX + (Math.random() - .5) * .3, .4, FZ); R.spark.put(W.x, W.y, W.z, (Math.random() - .3) * .6 + windK * 2, 1 + Math.random(), (Math.random() - .5) * .5, .02, 1, 1.1, 0, [1, .55, .15], .5); } }
      else if (F.heat > .4 && Math.random() < dt * 2.4 * r) puff(c, FX, .3, FZ, wx, .35, .05, .22, .08, 3, 3.4, SMK, .2);
      if (isOn(v.d.kabsa) && v.h > 0 && Math.random() < dt * 6 * r) puff(c, FX + (Math.random() - .5) * .2, .56, FZ, wx * .6, .5, .05, .14, v.d.kabsa === 'burnt' ? .4 : .2, 1.8, 3.4, v.d.kabsa === 'burnt' ? DRK : STM, .3); if (isOn(v.d.shawi) && v.h > 0 && Math.random() < dt * 6 * r) puff(c, FX, .4, FZ, wx * .6, .55, .05, .16, v.d.shawi === 'burnt' ? .42 : .2, 1.7, 3, v.d.shawi === 'burnt' ? DRK : SMK, .3); if (v.d.qurs === 'burnt' && Math.random() < dt * 5) puff(c, .72, .15, 1.62, wx * .5, .5, 0, .12, .4, 1.6, 3, DRK, .3);
      if (isOn(v.d.mandi) && Math.random() < dt * 2.6 * r) puff(c, -2.45 + (Math.random() - .5) * .5, .28, 1.7, wx * .5, .3, .03, .12, .13, 2.6, 3.4, STM, .3); if ((v.cof === 3 || v.cof === 4) && v.h > 0 && Math.random() < dt * 3 * r) puff(c, -.1, .36, 1.05, wx * .4, .3, .02, .06, .18, 1.4, 3, STM, .3); if (c.it.sah.userData.k > .9 && t - (c.last || 0) < 25 && Math.random() < dt * 3) puff(c, -.15, .2, -.72, wx * .3, .3, 0, .12, .16, 1.6, 3, STM, .3);
      if (c.it.car.userData.body) lod(c.it.car, focus === c.i || cd < 11.5 || (near && Q.lv > 0 && R.camps.length < 4));
    });
    /* الهوا: رمل يزحف قدام الكاميرا */
    if (windK > .2) for (let i = 0; i < Math.min(5, windK * dt * 170); i++) { const x = (cam ? cam[3] : 0) + (Math.random() - .6) * 26, z = (cam ? cam[5] : 0) + (Math.random() - .35) * 16; R.smoke.put(x, hgt(x, z) + Math.pow(Math.random(), 2) * 1.7 + .1, z, 7 + Math.random() * 5, .1, 2.2, .7 + Math.random() * .7, .2 * windK, 1.7, 1.6, nt > .5 ? [.3, .29, .36] : SND, .05); }
    foxRun(dt, t); lights(); R.smoke.step(dt); R.spark.step(dt); labels();
    /* الشمس تلحق اللقطة عشان الظل يبقى واضح */
    const fc = focus >= 0 ? R.camps[focus] : null, b = fc ? 8.5 : Math.min(28, (R.camps.length - 1) * (R.camps.length > 4 ? 2.5 : 4) + 8); if (b !== box) { box = b; const s = R.sun.shadow.camera; s.left = s.bottom = -b; s.right = s.top = b; s.updateProjectionMatrix(); R.sun.shadow.normalBias = .02 + b * .0012; R.sun.shadow.needsUpdate = true; }
    T0.set(fc ? fc.x : 0, fc ? fc.o.position.y : 1, fc ? fc.z : 1); if (T0.distanceToSquared(R.sun.target.position) > .01 || S.tod !== tod) { R.sun.target.position.copy(T0); R.sun.target.updateMatrixWorld(); R.sun.shadow.needsUpdate = true; } R.sun.position.copy(T0).addScaledVector(R.sunDir, 60);
  }
  function lights() { const fc = focus >= 0 ? R.camps[focus] : null, L = R.camps.filter(c => c.it.fire.userData.heat > .1).sort((a, b) => Math.abs(a.x - (cam ? cam[3] : 0)) - Math.abs(b.x - (cam ? cam[3] : 0))); R.fl.forEach((l, i) => { if (i && fc) { l.position.set(fc.x - .5, fc.o.position.y + 1.7, fc.z + .1); l.intensity = R.night * (fc.v.x.indexOf('lamp') >= 0 ? 4.6 : 3); return; } const c = fc && !i && fc.it.fire.userData.heat > .1 ? fc : L[i]; if (!c) { l.intensity = 0; return; } const h = c.it.fire.userData.heat, f = Math.max(0, h - 1); l.position.set(c.x + FX, c.o.position.y + .55 + f * .25, c.z + FZ + .1); l.intensity = (f * 7 + Math.min(1, h) * 1.8) * (.3 + R.night * .75) * (1 + .08 * Math.sin(R.t * 13 + i) + .05 * Math.sin(R.t * 7.1)); }); const lit = fc ? [fc] : L.slice(0, 2); R.camps.forEach(c => { const h = c.it.fire.userData.heat, o = lit.indexOf(c) < 0 ? R.night * Math.min(1, h / 2.4) * .75 : 0; if (c.glow.visible = o > .02) c.glow.material.opacity = o * (1 + .06 * Math.sin(R.t * 11 + c.i * 2)); }); }
  /* الحصني يمر على العزب */
  function foxRun(dt, t) {
    if (foxT < 0) { if (fox) fox.visible = false; return; } if (!fox) { fox = makeWolf(.52, 0xffb27a); R.scene.add(fox); } const n = R.camps.length, a = R.camps[0].x - 11, b = R.camps[n - 1].x + 13, v = Math.max(5, (b - a) / 9); foxT += dt; const x = a + foxT * v; if (x > b) { foxT = -1; return; } const z = 2.75 + Math.sin(x * .3) * .5, i = R.camps.reduce((m, c) => Math.abs(c.x + 2 - x) < Math.abs(m.x + 2 - x) ? c : m, R.camps[0]), zz = i.z + z; fox.visible = true; fox.position.set(x, hgt(x, zz), zz); fox.rotation.y = -Math.cos(x * .3) * .15; animWolf(fox, dt, v * .7, -.25, .5 * Math.sin(t * 2), 0, R.night > .5, t); if (Math.random() < dt * 9) R.smoke.put(x - .3, hgt(x, zz) + .06, zz, -.5, .5, 0, .22, .25, .8, 2, SND, 1);
  }
  function labels() { const w = R.host.clientWidth || innerWidth, h = R.host.clientHeight || innerHeight, F = R.freeR; R.camps.forEach(c => { const p = c.p.position; W.set(c.x + p.x, c.o.position.y + p.y + (c.p.userData.pose[0] > .5 ? 1.98 : c.p.userData.pose[1] > .5 ? 1.5 : 1.28), c.z + p.z).project(R.camera); const x = (W.x * .5 + .5) * w, y = (-W.y * .5 + .5) * h, v = W.z < 1 && F && x > F.l + 24 && x < F.r - 24 && y > F.t + 26 && y < F.b + 10 && !(focus >= 0 && focus !== c.i) && S.mode !== 'stop'; if (c.lv !== v) { c.lv = v; c.lab.style.opacity = v ? 1 : 0; } if (c.lt !== c.txt) { c.lt = c.txt; c.li.textContent = c.txt || ''; c.li.style.display = c.txt ? '' : 'none'; c.lw = 0; } if (v && !c.lw) c.lw = c.lab.offsetWidth || 0; if (v) c.lab.style.transform = 'translate(' + (c.lw && F.r - F.l > c.lw + 8 ? cl(x, F.l + c.lw / 2 + 4, F.r - c.lw / 2 - 4) : x).toFixed(1) + 'px,' + y.toFixed(1) + 'px) translate(-50%,-100%)'; }); }

  /* ===== الكاميرا الحرة ===== */
  function setFree(on) {
    on = !!on; if (on === !!free) return on; const cv = R.renderer.domElement; if (on) { const c = R.camera.position, l = cam ? new V3(cam[3], cam[4], cam[5]) : new V3(0, 1, 0), d = c.clone().sub(l), L = Math.max(3, d.length()); free = { t: l, yaw: Math.atan2(d.x, d.z), pit: Math.asin(cl(d.y / L, .04, .97)), dist: L, p: new Map(), pd: 0 }; cv.style.touchAction = 'none'; if (!R.fb) { R.fb = 1; bind(cv); } } else { free = null; cv.style.touchAction = ''; } return on;
  }
  function pan(dx, dy) { const F = free, s = F.dist * .0014, a = Math.sin(F.yaw), b = Math.cos(F.yaw); F.t.x = cl(F.t.x + (-b * dx - a * dy) * s, -90, 90); F.t.z = cl(F.t.z + (a * dx - b * dy) * s, -60, 60); F.t.y = Math.max(F.t.y, hgt(F.t.x, F.t.z) + .3); }
  function bind(cv) {
    cv.addEventListener('pointerdown', e => { if (!free) return; free.p.set(e.pointerId, [e.clientX, e.clientY, e.button]); free.pd = 0; try { cv.setPointerCapture(e.pointerId); } catch (x) { } }); ['pointerup', 'pointercancel'].forEach(n => cv.addEventListener(n, e => { if (free) { free.p.delete(e.pointerId); free.pd = 0; } })); cv.addEventListener('contextmenu', e => { if (free) e.preventDefault(); });
    cv.addEventListener('pointermove', e => { const F = free; if (!F || !F.p.has(e.pointerId)) return; const q = F.p.get(e.pointerId), dx = e.clientX - q[0], dy = e.clientY - q[1]; q[0] = e.clientX; q[1] = e.clientY; if (F.p.size > 1) { const [a, b] = [...F.p.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (F.pd) F.dist = cl(F.dist * F.pd / d, 2, 70); F.pd = d; pan(dx / 2, dy / 2); } else if (q[2] === 2) pan(dx, dy); else { F.yaw -= dx * .005; F.pit = cl(F.pit + dy * .004, .02, 1.45); } });
    cv.addEventListener('wheel', e => { if (!free) return; e.preventDefault(); free.dist = cl(free.dist * Math.exp(e.deltaY * .001), 2, 70); }, { passive: false });
  }
  return { set, step, fresh, free: setFree, isFree: () => !!free, level: lv => { R.camps.forEach(c => { if (c.it.car) c.it.car.traverse(o => { if (o.userData.cs == null) o.userData.cs = o.castShadow; o.castShadow = lv > 0 && o.userData.cs; }); }); }, snd: () => { const f = R.camps.reduce((m, c) => Math.max(m, c.it.fire.userData.heat * (focus === c.i ? 1 : .5)), 0); return { wind: windK > .5 ? windK : windK * .4, night: R.night, fire: cl(f * .6, 0, 1) }; }, _: () => ({ shot, focus, cam, tod, windK, modeT }), force: s => { shot = s; } };
}
