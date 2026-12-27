/* إنجاد: سيارات ضايعة في البر وتدوّر طريق العودة. طيارة بحث تتبعها، لاسلكي، خريطة، ونور من المخيم يدلّها. ما فيها أي شي من جو السباقات */
import * as THREE from 'three';
import { makeHud, AR } from './tvhud.js';
const TIPS = [['من أصول البر', 'نسّم الكفرات الأربع', 'من ٣٥ إلى ١٥ رطل، يعرض الكفر ويطفح فوق الرمل'], ['من أصول البر', 'وقّف ووجهك للنزول', 'أو على أرض قوية، عشان تمشي بدون ما تغرّز'], ['من أصول البر', 'شغّل الدبل قبل الرمل', 'مب بعد ما تغرّز'], ['من أصول البر', 'لا تفرمل بقوة', 'خلّها تهدي لحالها، الفرامل تكوّم الرمل قدام الكفر'], ['من أصول البر', 'اطلع الطعس عِدِل', 'لا تقطعه على جنب، تنقلب السيارة'], ['من أصول البر', 'خذ عزمك قبل الطلعة', 'وخفّف قبل القمة، ما تدري وش وراها'], ['من أصول البر', 'خلّ بينكم مسافة', 'لا تطلع الطعس لين ينزل اللي قدامك'], ['إذا غرّزت', 'ارفع رجلك على طول', 'كل ما دعست نزلت أكثر'], ['إذا غرّزت', 'بعّد الرمل قبل السحب', 'من قدام الكفرات وتحت السيارة'], ['الفزعة', 'الواير على خط واحد', 'السحب من الجنب يضر السيارتين'], ['الفزعة', 'اسحب بهدوء', 'وحط قماشة على الواير، وأبعدوا عنه'], ['بعد النفود', 'انفخ كفراتك', 'قبل ما تطلع على الزفلت'], ['نصيحة نجاة', 'خلّك عند السيارة', 'أسهل لهم يلقونك'], ['نصيحة نجاة', 'الماء قبل كل شي', '٤ لتر لكل شخص في اليوم'], ['نصيحة نجاة', 'علّم أهلك وين رايح', 'ومتى ترجع، قبل ما تطلع'], ['نصيحة نجاة', 'نجم الجدي', 'ثابت جهة الشمال طول الليل'], ['نصيحة نجاة', 'وقت العجّة وقّف', 'بعيد عن الدرب، ولا تمشي وأنت ما تشوف'], ['المخيم', 'لا تخيّم في بطن الوادي', 'السيل يجي وأنت ما تدري'], ['المخيم', 'خلّ ظهر البيت للريح', 'والنار بعيدة عنه وتحت الريح'], ['المخيم', 'جيب حطبك معك', 'وخلّ شجر البر للبر'], ['القارمن', 'يختصر الطريق', '٤٠ كلم أقل عليكم'], ['الفزعة', 'اسحبوا المغرّز', 'ولكم ٣٠ ريال زيادة']];
const CALLS = [['ما نشوف إلا طعوس', 'كل الدروب نفس الشكل'], ['لقينا أثر كفرات', 'وطلع أثرنا حنا!'], ['وين الشمال؟', 'البوصلة تلف وتدور'], ['نسمع هواء بس', 'ما حولنا أحد']], WOLF = ['نسمع ذيب يعوي', 'ومقفلين القزاز'];
const cl = (v, a, b) => Math.min(b, Math.max(a, v)), V = () => new THREE.Vector3();
export function makeTV(R, api) {
  const { height, TP, TT, TY, NS, TL, sfx, ar, esc, el, sideView } = api;
  const T = { fin: null, kmT: 0, fto: 0, tk: Math.floor(Math.random() * 6), ck: Math.floor(Math.random() * 4), pk: Math.floor(Math.random() * TIPS.length) };
  R.ts = 1;
  const box = el('div', 'nj3l', R.host), photo = el('div', 'hjph', box), hud = makeHud('.nji', box, c => { if (c.a.indexOf('📻') === 0) try { sfx('radio'); } catch (e) { } }), skip = el('div', 'hjsk', box);
  box.classList.add('njbx'); skip.textContent = 'اضغط الشاشة للتخطي';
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
      if (near && !o[1] && rem) hud.say('📻 ' + m.name, S.night ? 'شفنا نور المخيم!' : 'شفنا دخان المخيم!', 'باقي لنا ' + AR(rem) + ' كلم', m.col); else if (k > o[0] && !near) hud.say('📻 ' + m.name, 'لقينا لوحة ' + AR(k * 50), 'باقي لنا ' + AR(rem) + ' كلم', m.col); });
  }
  const talk = () => { const S = R.state, L = S.teams.filter(m => !m.out); if (T.tk++ % 2 && L.length) { const m = L[Math.floor(Math.random() * L.length)], c = S.night && T.ck % 2 ? (T.ck++, WOLF) : CALLS[T.ck++ % CALLS.length]; return ['📻 ' + m.name, c[0], c[1]]; } return TIPS[T.pk++ % TIPS.length]; };

  /* ===== الوصول ===== */
  function startFin(win) {
    T.fin = { win, t: 0, ph: 0, pt: 0, done: 0 }; cls(true); clearTimeout(T.fto); T.fto = setTimeout(() => endFin(), 60000); try { sfx('horn'); } catch (e) { }
  }
  function endFin() { const F = T.fin; if (!F || F.done) return; F.done = 1; clearTimeout(T.fto); R.ts = 1; photo.classList.remove('on'); skip.classList.remove('on'); cls(false); if (F.ph < 1) { R.drive.finish(F.win); R.snap = 1; try { sfx('win'); } catch (e) { } } }
  function reset() { if (T.fin && !T.fin.done) { T.fin.done = 1; clearTimeout(T.fto); photo.classList.remove('on'); skip.classList.remove('on'); cls(false); } T.fin = null; R.ts = 1; }
  function stepFin(dt) {
    const F = T.fin; if (!F || F.done) return; F.t += dt; const c = R.cars[F.win], S = R.state; if (!c) return endFin();
    if (F.ph === 0) {
      skip.classList.toggle('on', F.t > 1); R.ts = c.fin > .02 && c.fin < .2 ? .5 : 1;
      if (c.fin >= .2) {
        F.ph = 1; F.pt = 0; R.ts = .6; const w = S.teams[F.win], d = S.day || 1; photo.innerHTML = '<small>⛺ وصلوا المخيم</small><b style="--c:' + w.col + '">' + esc(w.name) + '</b><span>رجعوا سالمين بعد <u>' + (d === 1 ? 'يوم' : d === 2 ? 'يومين' : ar(d) + (d < 11 ? ' أيام' : ' يوم')) + '</u> في البر</span>'; photo.classList.add('on'); try { sfx('win'); } catch (e) { }
      }
    } else if (F.ph === 1) { F.pt += dt; if (F.pt > 3.4) { F.ph = 2; F.pt = 0; R.ts = 1; photo.classList.remove('on'); } }
    else { F.pt += dt; if (F.pt > 1.4) endFin(); }
  }
  return {
    T, startFin, endFin, reset, live: () => !!(T.fin && !T.fin.done), photo: () => !!(T.fin && !T.fin.done && T.fin.ph < 2),
    fresh: () => { T.kmT = 0; map(0); }, clear: () => { T.seen = null; T.fc = -1; hud.reset(); },
    step(dt) { stepFin(dt); const S = R.state; if (S && S.teams.length && S.teams.length === R.cars.length && S.mode !== 'title' && S.mode !== 'garage') { map(dt); radio(); hud.tick(dt, S.mode === 'race' && !S.q, talk); } }
  };
}
