/* كاميرا إنجاد: لقطة وحدة هادية لكل موقف. ثابتة والسيارة واقفة، تلحقها بنعومة وهي تمشي، وثابتة من الجنب بالفزعة.
   ما فيه قفزات: القريب نروح له بهدوء، والبعيد يفصل بينهم ستار رمل خفيف فيه اسم الفريق */
import * as THREE from 'three';
import { Q } from './quality.js';
const cl = (v, a, b) => Math.min(b, Math.max(a, v)), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), ex = (k, dt) => 1 - Math.exp(-k * dt);
export function makeCam(R, { height, LN, TL, TT, TY, NS, CTR, el, esc, sideView }) {
  const C = { i: -1, k: '', a: 0, d: 10, h: 3, fov: 46, up: 0, P: new THREE.Vector3(), L: new THREE.Vector3(), y: null, ph: 0, t: 0, side: 1, ys: 0, na: '', nt: 0, nn: -1 }, tmp = new THREE.Vector3();
  const veil = el('div', 'nj3cut', R.host), nm = el('b', '', veil);
  const po = () => R.camera.aspect < .8, W = new THREE.Vector3(), LK = new THREE.Vector3();
  /* كم يغطي الرمل أو الشجر أو سيارة ثانية بين الكاميرا والهدف */
  function hidden(px, py, pz, x, y, z, me) {
    let c = 0; for (let q = .14; q < 1; q += .12) { const X = px + (x - px) * q, Z = pz + (z - pz) * q, v = height(X, Z) + .45 - (py + (y - py) * q); if (v > 0) c += v * 2.5 + .6; const o = LN.clear(X, Z); if (o[0] < .7) c += 1.6; }
    (R.signP || []).forEach(k => { const dx = x - px, dz = z - pz, t = cl(((k[0] - px) * dx + (k[1] - pz) * dz) / (dx * dx + dz * dz), -.1, 1.15); if (Math.hypot(px + dx * t - k[0], pz + dz * t - k[1]) < 3) c += 5; });
    R.cars.forEach((k, i) => { if (i === me) return; const dx = x - px, dz = z - pz, t = cl(((k.x - px) * dx + (k.z - pz) * dz) / (dx * dx + dz * dz), 0, 1); if (Math.hypot(px + dx * t - k.x, pz + dz * t - k.z) < 2.9) c += 2.6; }); return c;
  }
  function pickA(c, i, L, d, h, keep) {
    let B = 1e9, r = 0; const s = R.sunDir; L.forEach((o, n) => { const a = c.yaw + o, x = c.x + Math.cos(a) * d, z = c.z - Math.sin(a) * d, gy = height(c.x, c.z), y = Math.max(gy + h, height(x, z) + 1.5); let v = n * .06 + hidden(c.x, gy + 1.1, c.z, x, y, z, i) + Math.max(0, y - gy - h) * .8 + Math.max(0, gy - 2 - height(x, z)) * .15; if (s) v -= (Math.cos(a) * s.x - Math.sin(a) * s.z) * .35; if (keep) v += Math.abs(wrap(a - C.a)) * 1.1; if (v < B) { B = v; r = a; } }); return r;
  }
  /* الشنطة لازم تبان: من ورا على جنب، ومن الجهة اللي ما يسدها باب ينفتح على جنب */
  const bk = (c, L) => { const T = c.obj.userData.M && c.obj.userData.M.tg, g = T && T.t === 'side' ? T.sh : 0; return g ? L.map(o => o * g) : L.flatMap(o => [o, -o]); };
  const tools = c => { const K = R.crew && R.crew.of(c); return K && K.on && K.men ? K.S.TL.map(o => o.userData.st) : null; };
  /* وش اللقطة المناسبة الحين */
  function want() {
    const S = R.state, st = R.star(), end = S.mode === 'end' && S.win >= 0, i = end ? S.win : st >= 0 ? st : S.focus, c = R.cars[i], sc = R.drive.scene(); if (!c) return null;
    if (end && (c.fin > 0 || c.df > .97 || (c.pt && c.pt.L - c.pt.d < 80))) return { i, k: 'gate' };
    if (sc && sc.i === i) return { i, k: sc.k === 'tow' ? 'tow' : sc.k === 'air' ? 'air' : sc.k === 'self' && sc.a.st ? 'pack' : sc.k === 'self' || sc.k === 'dig' ? 'pull' : 'spin' };
    const go = c.pt && c.todo[0] && c.todo[0].k === 'go'; if (go || S.q || S.mode !== 'race' || st >= 0) { C.na = ''; C.nt = Math.min(C.nt, 14); } return { i, k: go ? 'chase' : C.na ? 'nat' : 'rest' };
  }
  /* والكل واقف والمقدم ما طلع سؤال: كل فترة لقطة ثابتة لدواب البر القريبة ثم نرجع للسيارة */
  const NAT = { dab: '🦎 ضب عند جحره', jar: 'جربوع ينقز', herd: '🐪 إبل ترعى', wolf: '🐺 ذيب من بعيد' };
  function natPick(S) { const L = R.life.L, can = k => k === 'herd' ? L.herd && L.herd.length : L.fa && L.fa.focus(k); for (let n = 0; n < 3; n++) { C.nn = (C.nn + 1) % 3; const k = [S.night ? 'jar' : 'dab', 'herd', 'wolf'][C.nn]; if (can(k)) return k; } return ''; }
  function natAt(k, cut) {
    if (k === 'herd') { const L = R.life.L, c = R.cars[C.i], hy = height(L.hx, L.hz), a = Math.atan2(c.z - L.hz, c.x - L.hx) + 3.14 + .7, r = po() ? 20 : 17, x = L.hx + Math.cos(a) * r, z = L.hz + Math.sin(a) * r; if (cut) W.set(x, Math.max(height(x, z), hy) + 2.4, z); LK.set(L.hx, hy + 1.5, L.hz); return 42; }
    const q = R.life.L.fa.focus(k); if (!q) return 42; if (cut) { let B = 1e9, X = 0, Z = 0; const r = q.r * (po() ? 1.35 : 1.15), h0 = height(q.x, q.z), a0 = q.a != null ? -q.a + 1.05 : Math.atan2(R.cars[C.i].z - q.z, R.cars[C.i].x - q.x) + 3.6; for (let o = -5; o < 6; o++) { const a = a0 + o * .28, x = q.x + Math.cos(a) * r, z = q.z + Math.sin(a) * r, v = Math.abs(height(x, z) - h0) + Math.abs(o) * .03 + Math.max(0, height((x + q.x) / 2, (z + q.z) / 2) - h0) * 2; if (v < B) { B = v; X = x; Z = z; } } W.set(X, Math.max(height(X, Z) + .45, h0 + (q.up || .85)), Z); }
    LK.set(q.x, height(q.x, q.z) + (q.top || .14), q.z); return 42;
  }
  const near = () => { const L = R.signs && R.signs.children; if (!L) return; const c = R.cars[C.i], on = c && /air|pull|spin|tow|pack/.test(C.k); L.forEach(o => { const q = o.position, d = Math.hypot(q.x - R.camera.position.x, q.z - R.camera.position.z), e = c ? Math.hypot(q.x - c.x, q.z - c.z) : 99; const h9 = d < 8.5 || (e < 9 && d < 16); if (on) { if (h9) o.visible = false; } else if (!(C.k === 'rest' && !o.visible && h9)) o.visible = true; }); };
  function enter(w, cut) {
    const c = R.cars[w.i], same = !cut && C.i === w.i, p = po(); const k0 = C.k; C.i = w.i; C.k = w.k; C.t = 0; C.slow = 0; C.bw = 0; if (k0 === 'nat') { R.tv.T.sh = null; C.nt = -22; } if (w.k === 'nat') R.tv.T.sh = { k: C.na }; const K = Q.camK() * (p ? 1.34 : 1);
    if (w.k === 'rest') { C.ta = pickA(c, w.i, [.6, -.6, .85, -.85, 1.15, -1.15, 2.3, -2.3, 1.6, -1.6, .3, -.3], 9.6 * K, 2.7, same); C.rx = c.x; C.rz = c.z; }
    if (w.k === 'chase') { const a = pickA(c, w.i, [2.72, -2.72], 9.5 * K, 3.2, same); C.side = wrap(a - c.yaw) > 0 ? 1 : -1; C.ys = c.yaw; }
    C.bk = 0; if (w.k === 'air') { const T = tools(c); if (T && (T[0] === 't' || T[1] === 't')) { C.bk = 1; C.ta = pickA(c, w.i, bk(c, [2.4, 2.55, 2.2]), 7.6 * K, 2.7, same); } else C.ta = pickA(c, w.i, [-.72, -.95, -.5, -1.15, .72, .95], 7.4 * K, 2.1, same); }
    if (w.k === 'pull') C.ta = pickA(c, w.i, p ? [.62, -.62, .85, -.85, .4, -.4] : [1.05, -1.05, 1.3, -1.3, .8, -.8, .55, -.55, 1.6, -1.6], 9.6 * K, 2.6, false);
    if (w.k === 'pack') C.ta = C.a;
    if (w.k === 'spin') C.ta = pickA(c, w.i, bk(c, [2.4, 2.55, 2.2]), 8 * K, 2.5, same);
    if (w.k === 'tow') { const f = 6; C.ax = c.x + Math.cos(c.yaw) * f; C.az = c.z - Math.sin(c.yaw) * f; const m = { x: C.ax, z: C.az, yaw: c.yaw }; C.ta = pickA(m, w.i, p ? [.5, -.5, .7, -.7, .35, -.35] : [1.45, -1.45, 1.7, -1.7, 1.2, -1.2, .95, -.95], (p ? 16 : 12.4) * Q.camK(), 3.2, false); C.my = c.yaw; C.mf = 0; }
    if (cut) { C.a = C.ta == null ? c.yaw + 2.7 * C.side : C.ta; if (w.k === 'chase') C.a = c.yaw + Math.PI - .42 * C.side; C.snap = 1; C.up = 0; C.y = null; }
  }
  /* نحسب المكان: زاوية وبعد وارتفاع حول هدف */
  function aim(dt) {
    const c = R.cars[C.i], K = Q.camK() * (po() ? 1.34 : 1), fx = Math.cos(c.yaw), fz = -Math.sin(c.yaw); let P = tmp.set(c.x, 0, c.z), a = C.ta, d, h, l, fov = 46, gy = height(c.x, c.z);
    switch (C.k) {
      case 'rest': d = 9.6 * K; h = 2.7; l = [0, 1.05, 0]; break;
      case 'chase': C.ys += wrap(c.yaw - C.ys) * ex(1.5, dt); { const P0 = po(), ld = P0 ? 1.6 : 4.2; a = C.ys + Math.PI - (P0 ? .3 : .42) * C.side; d = (9.2 + c.v * .09) * K; h = 3.3; l = [Math.cos(C.ys) * ld, 1.35, -Math.sin(C.ys) * ld]; } fov = 50; break;
      case 'air': if (C.bk) { const T = tools(c); if (T && T[0] !== 't' && T[1] !== 't') { /* طلع الصاج: نلف بهدوء لقدام ونشوفه ينحط */ C.bw = (C.bw || 0) + dt; if (C.bw > .5) { const g = Math.sign(wrap(C.ta - c.yaw)) || 1; C.bk = 0; C.ta = pickA(c, C.i, [.85 * g, .7 * g, 1.05 * g], 7.4 * K, 2.1, false); C.slow = 1; } } else C.bw = 0; if (C.bk) { d = 7.6 * K; h = 2.7; l = [-fx * .9, .8, -fz * .9]; fov = 46; break; } } a = C.ta; d = 7.4 * K; h = 2.1; l = [fx * .7, .72, fz * .7]; fov = 44; break;
      case 'pull': d = 9.6 * K; h = 2.6; l = [fx * 2.1, .85, fz * 2.1]; fov = 46; break;
      case 'pack': if (!C.bk) { const T = tools(c); if (T && T.some(q => q[0] === 'h')) { C.bk = 1; const s0 = Math.sign(wrap(C.a - c.yaw)) || 1, L = bk(c, [2.4, 2.55, 2.2]); C.ta = pickA(c, C.i, L.some(o => o * s0 > 0) ? L.filter(o => o * s0 > 0) : L, 10 * K, 2.9, false); C.slow = 1; } } a = C.ta; d = (C.bk ? 7.8 : 10.4) * K; h = 2.9; l = [-fx * 1.6, .9, -fz * 1.6]; fov = 48; break;
      case 'spin': d = 8 * K; h = 2.5; l = [-fx * .6, .8, -fz * .6]; fov = 46; break;
      case 'tow': { const sc = R.drive.scene(), H = sc && sc.by != null && sc.by >= 0 ? R.cars[sc.by] : null, bx = Math.cos(C.my), bz = -Math.sin(C.my), f = q => (q.x - C.ax) * bx + (q.z - C.az) * bz; if (sc && sc.a.x != null) { const m = H && sc.a.ph > 0 && !sc.a.out ? (f(H) + f(c)) / 2 : H && !sc.a.out ? cl(f(H) * .5 + f(c) * .5, -4, 8) : f(c) + 1; C.mf += (m - C.mf) * ex(1.1, dt); } P.set(C.ax + bx * C.mf, 0, C.az + bz * C.mf); gy = height(P.x, P.z); d = (po() ? 16 : 12.4) * Q.camK(); h = 3.2; l = [0, .9, 0]; fov = po() ? 54 : 46; } break;
    }
    return { P, gy, a, d, h, l, fov };
  }
  function gate(dt) { /* من داخل المخيم والبوابة قدامنا: كاميرا وحدة ثابتة لين يدخل الفايز */
    const c = R.cars[C.i], p = LN.pos(TL + (po() ? 34 : 31), 6.5), y = Math.max(height(p.x, p.z), TY[NS]) + 2.5; W.set(p.x, y, p.z); LK.set(c.x, height(c.x, c.z) + 1.7 + (c.fin > 0 ? .4 : 1.2), c.z); const D = W.distanceTo(LK); return cl(Math.atan((po() ? 9 : 7) / Math.max(8, D)) * 2 * 57.3, 17, po() ? 62 : 48);
  }
  function step(dt) {
    const S = R.state, cam = R.camera; R.camCut = 0; if (S.mode === 'title') { C.i = -1; veil.classList.remove('on'); C.ph = 0; return title(dt); }
    if (C.k === 'rest' && C.ph === 0 && !C.na) { C.nt += dt; if (C.nt > 18) C.na = natPick(S); if (C.nt > 18 && !C.na) C.nt = 6; } else if (C.k === 'nat' && C.t > 8.5) C.na = '';
    const w = want(); if (!w) return; let cut = false;
    if (C.i < 0 || R.snap || C.i >= R.cars.length) { enter(w, true); cut = true; R.snap = 0; C.ph = 0; if (!veil.classList.contains('st')) veil.classList.remove('on'); }
    else if (C.ph === 1) { C.ft += dt; if (C.ft > .3) { enter(w, true); cut = true; C.ph = 2; C.ft = 0; } }
    else if (w.i !== C.i || w.k !== C.k) {
      const c = R.cars[w.i], far = w.i !== C.i ? Math.hypot(c.x - R.cars[C.i].x, c.z - R.cars[C.i].z) : 0; C.hold = (C.hold || 0) + dt;
      if (w.k === 'gate' && S.mode === 'end' && R.cars[w.i].fin >= 1 && C.k === 'gate') { /* خلاص */ } else if (w.k === 'tow' || w.k === 'gate' || C.k === 'gate' || w.k === 'nat' || C.k === 'nat' || far > 13 || (C.k === 'tow' && w.i !== C.i)) { C.ph = 1; C.ft = 0; nm.textContent = w.k === 'nat' ? NAT[C.na] : w.i !== C.i || C.k === 'nat' ? (S.teams[w.i] || {}).name || '' : ''; nm.style.setProperty('--c', w.k === 'nat' ? '#5a3d22' : (S.teams[w.i] || {}).col || '#fff'); veil.classList.add('on'); }
      else enter(w, false);
    }
    if (C.ph === 2) { C.ft += dt; if (C.ft > .12) { veil.classList.remove('on'); C.ph = 0; } }
    R.camCut = cut; const c = R.cars[C.i]; C.t += dt; if (C.k === 'rest' && Math.hypot(c.x - C.rx, c.z - C.rz) > 2.5) enter(w, false);
    if (C.k === 'nat' && C.na) { const f = natAt(C.na, cut); if (cut) { C.gl = LK.clone(); C.fov = f; } C.gl.lerp(LK, ex(1.6, dt)); R.camPos.copy(W); R.camLook.copy(C.gl); }
    else if (C.k === 'nat') { /* نرجع للسيارة بعد الستار */ }
    else if (C.k === 'gate') { const f = gate(dt); if (cut) { C.gl = LK.clone(); C.fov = f; } C.gl = C.gl || LK.clone(); C.gl.lerp(LK, ex(5, dt)); C.fov += (f - C.fov) * ex(1.6, dt); R.camPos.copy(W); R.camLook.copy(C.gl); }
    else if (C.fr && C.ph === 1) { /* السيارة انتقلت لمكان بعيد: الصورة تثبت لين يغطيها الستار */ }
    else {
      C.fr = 0; const o = aim(dt); if (!C.snap && C.y != null && C.P.distanceTo(o.P) > (C.sw ? 24 : 13)) { C.fr = 1; if (C.ph !== 1) { C.ph = 1; C.ft = 0; nm.textContent = ''; veil.classList.add('on'); } cam.position.copy(R.camPos); cam.lookAt(R.camLook); lens(); return; }
      const s = C.snap ? 1 : 0, soft = Math.min(1, C.t / .9), k = s || ex(C.k === 'chase' ? 2.6 : 2, dt) * soft, da = wrap(o.a - C.a), m = (C.slow ? .3 : .66) * dt * soft; if (C.slow && Math.abs(da) < .02) C.slow = 0; C.a += s ? da : cl(da * ex(2.2, dt), -m, m); C.d += (o.d - C.d) * k; C.h += (o.h - C.h) * k; C.fov += (o.fov - C.fov) * k;
      if (s) C.L.set(...o.l); else { C.L.x += (o.l[0] - C.L.x) * k; C.L.y += (o.l[1] - C.L.y) * k; C.L.z += (o.l[2] - C.L.z) * k; }
      /* الهدف: مكان السيارة نفسه بدون تأخير، وارتفاعه منعّم عشان المطبات ما تهز الصورة */
      if (C.y == null || s) { C.y = o.gy; C.P.copy(o.P); } else { C.y += (o.gy - C.y) * ex(3.2, dt); const j = C.P.distanceTo(o.P) > 3 ? ex(2.4, dt) : 1; C.sw = C.sw || j < 1; if (C.sw) { C.P.lerp(o.P, ex(3, dt) + .02); if (C.P.distanceTo(o.P) < .35) C.sw = false; } else C.P.copy(o.P); }
      const px = C.P.x, pz = C.P.z; W.set(px + Math.cos(C.a) * C.d, C.y + C.h, pz - Math.sin(C.a) * C.d);
      /* ما ندخل في السيارة أبداً لو مرّت من تحت الكاميرا */
      { const dx = W.x - c.x, dz = W.z - c.z, D = Math.hypot(dx, dz) || .01, M = Math.min(C.d * .8, 6.2); if (D < M) { W.x = c.x + dx / D * M; W.z = c.z + dz / D * M; } }
      /* لو فيه كثيب بالنص نرتفع فوقه شوي شوي */
      let need = Math.max(0, height(W.x, W.z) + 1.5 - W.y); for (let q = .25; q < .95; q += .14) { const v = height(px + (W.x - px) * q, pz + (W.z - pz) * q) + .55 - (C.y + 1 + (W.y - C.y - 1) * q); if (v > 0) need = Math.max(need, v / q); } need = Math.min(need, 9); C.up = s ? need : C.up + (need - C.up) * ex(need > C.up ? 3.4 : 1.1, dt); W.y += C.up; const g = height(W.x, W.z) + .9; if (W.y < g) W.y = g;
      LK.set(px + C.L.x, C.y + C.L.y, pz + C.L.z); R.camPos.copy(W); R.camLook.copy(LK); C.snap = 0;
    }
    cam.position.copy(R.camPos); cam.lookAt(R.camLook); lens(); near();
  }
  function lens() { const w = R.W, h = R.H, cam = R.camera; if (Math.abs(cam.fov - C.fov) > .02) { cam.fov = C.fov; cam.updateProjectionMatrix(); } if (C.k === 'gate') { if (w > 860 && w / h > 1) cam.setViewOffset(w, h, w * .08, h * .03, w, h); else if (cam.view && cam.view.enabled) cam.clearViewOffset(); } else if (sideView(w, h)) cam.setViewOffset(w, h, w * .22, 0, w, h); else cam.setViewOffset(w, h, w > 860 ? w * .08 : 0, h * (w > 860 ? .1 : .07), w, h); }
  function title(dt) {
    const cam = R.camera; if (cam.fov !== 48) { cam.fov = 48; cam.updateProjectionMatrix(); } C.fov = 48;
    const t9 = TT[NS], a = Math.sin(R.t * .05) * .3 + .35, d = cam.aspect < .8 ? 62 : 44; LK.set(CTR.x, TY[NS] + 3.5, CTR.z); W.set(CTR.x + (-t9.x * Math.cos(a) - t9.z * Math.sin(a)) * d, LK.y + 7, CTR.z + (-t9.z * Math.cos(a) + t9.x * Math.sin(a)) * d);
    const gy = height(W.x, W.z) + 3; if (W.y < gy) W.y = gy; const w = R.W, h = R.H; if (sideView(w, h)) cam.setViewOffset(w, h, w * .27, 0, w, h); else if (w > 860) cam.setViewOffset(w, h, w * .2, 0, w, h); else cam.clearViewOffset();
    const k = R.snap || !C.ti ? 1 : ex(.6, dt); C.ti = 1; R.snap = 0; R.camPos.lerp(W, k); R.camLook.lerp(LK, k); cam.position.copy(R.camPos); cam.lookAt(R.camLook);
  }
  return {
    C, step, storm: v => { veil.classList.toggle('st', v); if (v) nm.textContent = ''; if (v || C.ph !== 1) veil.classList.toggle('on', v); }, on: i => !!R.free || (C.i === i && C.ph !== 1 && (!(R.drive.scene() && R.drive.scene().k === 'tow') || C.k === 'tow')), leave: () => { C.i = -1; }, hide: () => { veil.classList.remove('on'); C.ph = 0; C.i = -1; },
    inView: (x, z) => { tmp.set(x, height(x, z) + 1, z).project(R.camera); return tmp.z < 1 && Math.abs(tmp.x) < 1.25 && Math.abs(tmp.y) < 1.3; }
  };
}
