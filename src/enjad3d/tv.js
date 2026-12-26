/* إنجاد: سيارات ضايعة في البر وتدوّر طريق العودة. طيارة بحث تتبعها، لاسلكي، خريطة، ونور من المخيم يدلّها. ما فيها أي شي من جو السباقات */
import * as THREE from 'three';
import { makeHud, AR } from './tvhud.js';
const TIPS = [['نصيحة نجاة', 'نسّم الكفرات', 'الهواء الأقل يخفف الغراز'], ['نصيحة نجاة', 'لا تزيد الدعسة', 'إذا غرّزت، كل ما دعست نزلت أكثر'], ['نصيحة نجاة', 'خلّك عند السيارة', 'أسهل لهم يلقونك'], ['نصيحة نجاة', 'وفّر الماء', 'يكفيكم يوم واحد بس'], ['القارمن', 'يختصر الطريق', '٤٠ كلم أقل عليكم'], ['الفزعة', 'اسحبوا المغرّز', 'ولكم ٣٠ ريال زيادة']];
const CALLS = [['ما نشوف إلا طعوس', 'كل الدروب نفس الشكل'], ['لقينا أثر كفرات', 'وطلع أثرنا حنا!'], ['وين الشمال؟', 'البوصلة تلف وتدور'], ['نسمع هواء بس', 'ما حولنا أحد']], WOLF = ['نسمع ذيب يعوي', 'ومقفلين القزاز'];
const cl = (v, a, b) => Math.min(b, Math.max(a, v)), V = () => new THREE.Vector3();
export function makeTV(R, api) {
  const { height, TP, TT, TY, NS, TL, sfx, ar, esc, el, sideView } = api;
  const T = { sh: null, ci: 0, ii: 0, fin: null, fov: 48, kmT: 0, fto: 0, tk: Math.floor(Math.random() * 6), ck: Math.floor(Math.random() * 4), pk: Math.floor(Math.random() * 6) };
  R.ts = 1;
  const box = el('div', 'nj3l', R.host), photo = el('div', 'hjph', box), hud = makeHud('.nji', box, c => { if (c.a.indexOf('📻') === 0) try { sfx('radio'); } catch (e) { } }), skip = el('div', 'hjsk', box);
  const eye = el('div', 'bce', box); eye.textContent = '🚁 طيارة البحث'; box.classList.add('njbx'); skip.textContent = 'اضغط الشاشة للتخطي';
  R.host.addEventListener('pointerdown', () => { if (T.fin && !T.fin.done && T.fin.t > .8) endFin(); });
  const cls = on => document.documentElement.classList.toggle('hjfin', on);

  /* ===== الخريطة واللاسلكي ===== */
  const left = (tm, c, G) => Math.max(0, Math.round((1 - Math.min(1, c.df)) * G)), $ = q => document.querySelector('.nji ' + q), put = (e, x) => { if (e && e.textContent !== x) e.textContent = x; };
  function map(dt) {
    T.kmT -= dt; if (T.kmT > 0) return; T.kmT = .12; const S = R.state, G = S.goal, wt = R.t < R.moveUntil && R.moving >= 0 && S.teams[R.moving] ? R.moving : S.mode === 'end' && S.win >= 0 ? S.win : S.focus, me = R.cars[wt]; if (!me || !$('.njmap')) return;
    R.cars.forEach((c, i) => { const tm = S.teams[i], r = $('.njr[data-t="' + i + '"]'), km = left(tm, c, G); if (r && !tm.out) { put(r.querySelector('.bcg'), km ? 'باقي ' + AR(km) + ' كلم' : 'وصلت ⛺'); put(r.querySelector('.njr-k b'), AR(km)); const e = r.querySelector('.sig'); if (e) e.dataset.s = Math.min(4, 1 + Math.floor(c.df * 4)); } if (!tm.out && !tm.stuck) put(c.lab.querySelector('span'), km ? 'باقي ' + AR(km) + ' كم' : 'وصلت ⛺'); });
    const m = $('.njmap'); m.style.setProperty('--fc', S.teams[wt].col); put(m.querySelector('.bcw'), S.teams[wt].name); put(m.querySelector('.bcr b'), AR(left(S.teams[wt], me, G))); m.querySelectorAll('.njmap-l>i').forEach((k, i) => { if (R.cars[i]) k.style.setProperty('--x', (Math.min(1, R.cars[i].df) * 100).toFixed(2) + '%'); }); const s = m.querySelector('.njmap-l s'); if (s) s.style.width = (Math.min(1, me.df) * 100).toFixed(2) + '%';
    const n = m.querySelector('.ndl'); if (n) { const t = CAMP(), p = me.obj.position; const a = Math.atan2(t.x - R.camera.position.x, t.z - R.camera.position.z) - Math.atan2(R.camLook.x - R.camera.position.x, R.camLook.z - R.camera.position.z); n.style.transform = 'rotate(' + (-a * 57.3 + Math.sin(R.t * 3.1) * 5).toFixed(1) + 'deg)'; }
  }
  const CAMP = () => TP[NS];
  /* نداءات اللاسلكي: المغرّز يطلب فزعة، واللي مشى يقول وش شاف، واللي قرّب يبشّر */
  function radio() {
    const S = R.state; if (S.mode !== 'race') return; T.seen = T.seen || [];
    if (T.fc !== S.focus) { T.fc = S.focus; const m = S.teams[S.focus]; if (m && m.stuck && !m.out) hud.say('📻 نداء من ' + m.name, 'مغرّزين!', m.stuck === 'sand' ? 'نحتاج واير أو فزعة' : 'معنا الواير، باقي البنزين', m.col); }
    R.cars.forEach((c, i) => { const m = S.teams[i], k = Math.floor(c.df * S.goal / 50 + 1e-6), near = (1 - c.df) * S.goal <= 45; const o = T.seen[i]; T.seen[i] = [k, near]; if (!o || m.out || c.v < 1) return; const rem = left(m, c, S.goal);
      if (near && !o[1] && rem) hud.say('📻 ' + m.name, 'شفنا نور المخيم!', 'باقي لنا ' + AR(rem) + ' كلم', m.col); else if (k > o[0] && !near) hud.say('📻 ' + m.name, 'لقينا لوحة ' + AR(k * 50), 'باقي لنا ' + AR(rem) + ' كلم', m.col); });
  }
  const talk = () => { const S = R.state, L = S.teams.filter(m => !m.out); if (T.tk++ % 2 && L.length) { const m = L[Math.floor(Math.random() * L.length)], c = S.night && T.ck % 2 ? (T.ck++, WOLF) : CALLS[T.ck++ % CALLS.length]; return ['📻 ' + m.name, c[0], c[1]]; } return TIPS[T.pk++ % TIPS.length]; };

  /* ===== الكاميرا ===== كل لقطة ترجّع مكان الكاميرا ووين تطالع */
  const gate = (a, l, up) => { const p = TP[NS], t = TT[NS], x = p.x + t.x * a - t.z * l, z = p.z + t.z * a + t.x * l; return new THREE.Vector3(x, Math.max(height(x, z), TY[NS]) + up, z); };
  const off = (p, yaw, f, s, up) => { const cx = Math.cos(yaw), cz = -Math.sin(yaw); return new THREE.Vector3(p.x + cx * f - cz * s, p.y + up, p.z + cz * f + cx * s); };
  /* كم يغطي الكثيب من النظر بين الكاميرا والسيارة */
  function hid(w, l) { let m = -9; for (let q = .12; q < .96; q += .1) m = Math.max(m, height(l.x + (w.x - l.x) * q, l.z + (w.z - l.z) * q) + .35 - (l.y + (w.y - l.y) * q)); return Math.max(m, height(w.x, w.z) + 1 - w.y); }
  function shotAt(k, c, p, yaw, u, po) {
    const sd = T.sh ? T.sh.sd : 1; let l = new THREE.Vector3(p.x, p.y + 1.2, p.z); let w, fov = 48;
    switch (k) {
      case 'front': w = off(p, yaw, 13 - u * 2, 4.4 * sd, 2.3); fov = 40; break;
      case 'heli': w = off(p, yaw, -34 + u * 9, 20 * sd, 25); l.copy(off(p, yaw, 5, 0, 0)); fov = 38; break;
      case 'wheel': w = off(p, yaw, -4.2 + u * 5, (po ? 8 : 6.6) * sd, 1.35); l.copy(off(p, yaw, .9, 0, .95)); fov = 50; break;
      case 'side': w = off(p, yaw, 3 - u * 4, 15 * sd, 3.2); fov = 32; break;
      case 'pass': if (!T.sh.p) { T.sh.p = off(p, yaw, 46, 8 * sd, 0); T.sh.p.y = height(T.sh.p.x, T.sh.p.z) + 2.4; } w = T.sh.p.clone(); fov = cl(Math.atan(5.2 / Math.max(6, w.distanceTo(l))) * 2 * 57.3, 15, 50); break;
      case 'tele': w = gate(-4, 4.5, 3); fov = cl(Math.atan(5 / Math.max(8, w.distanceTo(l))) * 2 * 57.3, 11, 42); break;
      case 'line': w = gate(31.5, 4.2, 1.9); l.y += 2.2; fov = 35; break;
      case 'home': { const c = R.beam.position, d = Math.max(1, Math.hypot(c.x - p.x, c.z - p.z)), x = (c.x - p.x) / d, z = (c.z - p.z) / d; w = new THREE.Vector3(p.x - x * 15 - z * 5 * sd, p.y + 4.4 + u, p.z - z * 15 + x * 5 * sd); l = new THREE.Vector3(p.x + x * 26, p.y - 1.5, p.z + z * 26); fov = 46; } break;
      case 'herd': { const L = R.life.L, h = L.herd[0], hx = L.hx, hz = L.hz, hy = height(hx, hz), a = Math.atan2(p.z - hz, p.x - hx) + 3.14 + (.75 - u * .3) * sd, r = po ? 19 : 17, x = hx + Math.cos(a) * r, z = hz + Math.sin(a) * r; w = new THREE.Vector3(x, Math.max(height(x, z), hy) + 2.4, z); const e = po ? 0 : 4.5; l = new THREE.Vector3(hx + Math.sin(a) * e, hy + 1.5, hz - Math.cos(a) * e); fov = 44; } break;
      case 'bird': { const f = R.life.L.f.position, d = Math.max(1, Math.hypot(f.x - p.x, f.z - p.z)); const e = (po ? 2 : 3.6) * sd, X = (f.x - p.x) / d, Z = (f.z - p.z) / d; w = new THREE.Vector3(f.x + X * 8.5 - Z * e, f.y + 3.6, f.z + Z * 8.5 + X * e); l = new THREE.Vector3(f.x + (p.x - f.x) * .3, f.y + (p.y - f.y) * .3, f.z + (p.z - f.z) * .3); fov = 50; } break;
      case 'jar': case 'dab': case 'wolf': { const q = R.life.L.fa.focus(k) || { x: p.x, z: p.z, h: 1, r: 9 }, S0 = T.sh; if (S0.a0 == null) S0.a0 = q.a != null ? -q.a + 1.05 * sd : Math.atan2(p.z - q.z, p.x - q.x) + 3.14 + .5 * sd; const a = S0.a0 - u * .3 * sd; if (S0.q0 == null || k !== 'dab') S0.q0 = S0.q0 ? { x: S0.q0.x + (q.x - S0.q0.x) * .1, z: S0.q0.z + (q.z - S0.q0.z) * .1, h: q.h, r: q.r, up: q.up, top: q.top } : q; const o = S0.q0, r = o.r * (po ? 1.25 : 1), x = o.x + Math.cos(a) * r, z = o.z + Math.sin(a) * r, hy = height(o.x, o.z); w = new THREE.Vector3(x, Math.max(height(x, z) + .4, hy + (o.up || (k === 'dab' ? .95 : .75))), z); const e = po ? 0 : .75; l = new THREE.Vector3(o.x + Math.sin(a) * e, hy + (o.top || 0) + (po ? -.1 : .12), o.z - Math.cos(a) * e); fov = 42; } break;
      case 'low': w = off(p, yaw, 7.4 + Math.sin(R.t * .13) * .8, 5.2 * sd, 1.6); fov = 40; break;
      case 'high': { const a = R.t * .05 + (sd > 0 ? 0 : 3.1); w = new THREE.Vector3(p.x + Math.cos(a) * 34, p.y + 19, p.z + Math.sin(a) * 34); fov = 36; } break;
    }
    if (po) fov = Math.min(74, fov * (k === 'tele' || k === 'pass' ? 1.5 : 1.38)); return { want: w, look: l, fov };
  }
  const GO = ['heli', 'side', 'home', 'chase', 'pass', 'wheel'], IDLE = ['orbit', 'dab', 'herd', 'jar', 'high', 'wolf', 'bird', 'home', 'low'];
  function pick(list, key, c, p, yaw, po, dur) {
    for (let n = 0; n < list.length; n++) { const k = list[T[key] = (T[key] + 1) % list.length]; if ((k === 'dab' || k === 'jar' || k === 'wolf') && !(R.life && R.life.L.fa.focus(k))) continue; if ((k === 'herd' || k === 'bird') && !(R.life && R.life.L.f && (k === 'herd' ? R.life.L.herd.length : R.life.L.f.visible))) continue; if (k === 'chase' || k === 'orbit') { T.sh = { k, t: 0, dur, i: c, sd: 1 }; return; }
      for (const sd of [1, -1]) { T.sh = { k, t: 0, dur, i: c, sd: sd * (T.ci % 2 ? 1 : -1) }; const o = shotAt(k, c, p, yaw, 0, po); if (hid(o.want, k === 'home' || k === 'bird' ? new THREE.Vector3(p.x, p.y + 1.6, p.z) : o.look) < .3 && (k !== 'home' || hid(o.want, new THREE.Vector3(R.beam.position.x, R.beam.position.y + 14, R.beam.position.z)) < 0)) return; } }
    T.sh = { k: list === IDLE ? 'orbit' : 'chase', t: 0, dur, i: c, sd: 1 };
  }
  /* go: السيارة تمشي · special: لقطات الغراز والفزعة لها كاميرتها · ترجع null يعني الكاميرا الأصلية */
  function camera(fi, p, go, special, dt) {
    const S = R.state, c = R.cars[fi], po = R.camera.aspect < .8, yaw = c.obj.rotation.y, F = T.fin && !T.fin.done; let cut = false;
    if (special) { cut = !!T.sh && T.sh.k !== 'sp'; T.sh = { k: 'sp', t: 0, dur: 1e9, i: fi, sd: 1 }; T.fw = 48; return { cut }; }
    const s0 = T.sh; if (s0) s0.t += dt; const mode = go ? 'go' : 'idle';
    if (F && T.fin.k) { if (!s0 || s0.k !== T.fin.k) { T.sh = { k: T.fin.k, t: 0, dur: 99, i: fi, sd: 1 }; } }
    else if (!s0 || s0.i !== fi || s0.m !== mode || s0.t > s0.dur) {
      if (go) pick(GO, 'ci', fi, p, yaw, po, 4); else if (!s0 || s0.i !== fi || s0.m !== mode) { T.ii = 0; T.sh = { k: 'orbit', t: 0, dur: 9, i: fi, sd: 1 }; } else pick(IDLE, 'ii', fi, p, yaw, po, 11);
      T.sh.m = mode;
    } else if (s0.k !== 'orbit' && s0.k !== 'chase') { /* طلع كثيب بالنص: نبدّل على طول */ const o = shotAt(s0.k, c, p, yaw, s0.t / s0.dur, po); s0.b = hid(o.want, s0.k === 'home' || s0.k === 'bird' ? new THREE.Vector3(p.x, p.y + 1.6, p.z) : o.look) > .9 ? (s0.b || 0) + dt : 0; if (s0.b > .35 || (s0.k === 'pass' && s0.t > .5 && o.want.distanceTo(p) > 40)) { pick(go ? GO : IDLE, go ? 'ci' : 'ii', fi, p, yaw, po, go ? 3.6 : 11); T.sh.m = mode; } }
    cut = T.sh !== s0 && !!s0; const k = T.sh.k; if (k === 'chase' || k === 'orbit') { T.fw = 48; return { cut }; }
    const o = shotAt(k, c, p, yaw, Math.min(1, T.sh.t / Math.min(T.sh.dur, 12)), po); T.fw = o.fov; o.cut = cut; o.fix = k === 'pass' || k === 'tele' || k === 'line' || k === 'bird'; return o;
  }
  function lens(dt, cut) { eye.classList.toggle('on', !!T.sh && (T.sh.k === 'heli' || T.sh.k === 'high') && R.state.mode === 'race'); T.fov = cut ? T.fw : T.fov + ((T.fw || 48) - T.fov) * (1 - Math.exp(-dt * 5)); if (Math.abs(R.camera.fov - T.fov) > .01) { R.camera.fov = T.fov; R.camera.updateProjectionMatrix(); } }

  /* ===== الوصول ===== */
  function startFin(win) {
    T.fin = { win, t: 0, ph: 0, pt: 0, k: '', done: 0 }; cls(true); T.sh = null; T.ci = GO.length - 1; clearTimeout(T.fto); T.fto = setTimeout(() => endFin(), 60000); try { sfx('horn'); } catch (e) { }
  }
  function endFin() { const F = T.fin; if (!F || F.done) return; F.done = 1; clearTimeout(T.fto); R.ts = 1; photo.classList.remove('on'); skip.classList.remove('on'); cls(false); T.sh = null; const c = R.cars[F.win]; if (c && F.ph < 2) { c.df = c.tf; c.fin = Math.max(c.fin || 0, .5); R.snap = 1; if (!F.ph) try { sfx('win'); } catch (e) { } } }
  function reset() { if (T.fin && !T.fin.done) { T.fin.done = 1; clearTimeout(T.fto); photo.classList.remove('on'); skip.classList.remove('on'); cls(false); } T.fin = null; T.sh = null; R.ts = 1; }
  function stepFin(dt) {
    const F = T.fin; if (!F || F.done) return; F.t += dt; const c = R.cars[F.win], S = R.state; if (!c) return endFin();
    if (F.ph === 0) {
      const rem = (c.tf - c.df) * TL; skip.classList.toggle('on', F.t > 1); F.k = rem < 58 ? 'line' : rem < 190 ? 'tele' : '';
      if (F.k === 'tele') { const p = c.obj.position, w = gate(-4, 4.5, 3); if (hid(w, new THREE.Vector3(p.x, p.y + 1.6, p.z)) > 1) F.k = ''; }
      R.ts = rem < 1 && c.fin > .02 ? .34 : 1;
      if (c.fin >= .2) {
        F.ph = 1; F.pt = 0; R.ts = .3; const w = S.teams[F.win], d = S.day || 1; photo.innerHTML = '<small>⛺ وصلوا المخيم</small><b style="--c:' + w.col + '">' + esc(w.name) + '</b><span>رجعوا سالمين بعد <u>' + (d === 1 ? 'يوم' : d === 2 ? 'يومين' : ar(d) + (d < 11 ? ' أيام' : ' يوم')) + '</u> في البر</span>'; photo.classList.add('on'); try { sfx('win'); } catch (e) { }
      }
    } else if (F.ph === 1) { F.pt += dt; if (F.pt > 3.4) { F.ph = 2; F.pt = 0; R.ts = 1; photo.classList.remove('on'); F.k = ''; T.sh = null; R.snap = 1; } }
    else { F.pt += dt; if (F.pt > 1.4) endFin(); }
  }
  return {
    T, startFin, endFin, reset, camera, lens, live: () => !!(T.fin && !T.fin.done), photo: () => !!(T.fin && !T.fin.done && T.fin.ph < 2),
    fresh: () => { T.kmT = 0; map(0); }, clear: () => { T.seen = null; T.fc = -1; hud.reset(); },
    step(dt) { stepFin(dt); const S = R.state; if (S && S.teams.length && S.teams.length === R.cars.length && S.mode !== 'title' && S.mode !== 'garage') { map(dt); radio(); hud.tick(dt, S.mode === 'race' && !S.q, talk); } }
  };
}
