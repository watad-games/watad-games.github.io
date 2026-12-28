/* أصوات المدينة: تسجيلات حقيقية من الواقع في ملف واحد (snd.bin)، بدون أي موسيقى ولا أجراس.
   أصوات المكان (ريح وسوق وعصافير وماء وليل) تعلى وتخف حسب مكان الكاميرا والوقت، وأصوات الأحداث تشتغل لحظتها */
let ctx = null, out = null, env = null, fx = null, muted = false, raw = null, LP = null; const B = {}, L = {}, T = {};
try { muted = localStorage.getItem('njMute') === '1'; } catch (e) { }
const vol = () => { let v = {}; try { v = JSON.parse(localStorage.getItem('njVol') || '{}'); } catch (e) { } const f = k => Math.pow((v[k] >= 0 && v[k] <= 100 ? +v[k] : 70) / 70, 1.6); return { all: f('all'), env: f('env'), fx: f('fx') }; };
const LOOPS = ['wind', 'souk', 'birds', 'water', 'night', 'rain', 'storm', 'fire'];
export function loadSnd(dir) {
  return LP || (LP = fetch(dir + 'snd.bin').then(r => { if (!r.ok && r.status) throw new Error('snd ' + r.status); return r.arrayBuffer(); }).then(b => { const n = new DataView(b).getUint32(0, true); raw = { b, o: 4 + n, J: JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))) }; decode(); }).catch(e => { LP = null; console.warn('snd', e); }));
}
/* نفك الأصوات واحد واحد عشان ما تعلّق الصورة */
let busy = false; function decode() {
  if (!ctx || !raw || busy) return; busy = true; const q = Object.keys(raw.J); const next = () => { const k = q.shift(); if (!k) return; if (B[k]) return next(); const m = raw.J[k], a = raw.b.slice(raw.o + m.o, raw.o + m.o + m.n); ctx.decodeAudioData(a, d => { B[k] = d; if (LOOPS.includes(k)) loop(k); setTimeout(next, 12); }, () => setTimeout(next, 12)); }; next(); next();
}
function loop(k) { if (L[k]) return; const s = ctx.createBufferSource(), g = ctx.createGain(), m = raw.J[k]; s.buffer = B[k]; s.loop = true; s.loopStart = m.s; s.loopEnd = m.e; g.gain.value = 0; s.connect(g); g.connect(env); s.start(0, m.s + Math.random() * (m.e - m.s) * .9); L[k] = g; }
export function sndInit() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; } const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  ctx = new AC(); const v = vol(), c = ctx.createDynamicsCompressor(); out = ctx.createGain(); env = ctx.createGain(); fx = ctx.createGain(); out.gain.value = muted ? 0 : .95 * v.all; env.gain.value = v.env; fx.gain.value = v.fx; env.connect(out); fx.connect(out); c.threshold.value = -12; c.ratio.value = 3; out.connect(c); c.connect(ctx.destination);
  if (ctx.state === 'suspended') ctx.resume(); document.addEventListener('visibilitychange', () => { if (document.hidden) ctx.suspend(); else ctx.resume(); }); decode();
}
export function sndMute(v) { muted = v == null ? !muted : !!v; try { localStorage.setItem('njMute', muted ? '1' : '0'); } catch (e) { } if (ctx) out.gain.setTargetAtTime(muted ? 0 : .95 * vol().all, ctx.currentTime, .05); return muted; }
export const sndMuted = () => muted;
const on = () => ctx && !muted && ctx.state === 'running';
/* تشغيل تسجيل: الارتفاع، التأخير، السرعة، الجهة، والبعد (يخفف الحدّة) */
export function play(k, v = 1, when = 0, rate = 1, pan = 0, far = 0) {
  if (!on() || !B[k]) return; const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = B[k]; s.playbackRate.value = rate; g.gain.value = v; let p = s;
  if (far > .05) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 11000 * Math.pow(.12, Math.min(1, far)); p.connect(f); p = f; } p.connect(g); if (pan && ctx.createStereoPanner) { const q = ctx.createStereoPanner(); q.pan.value = Math.max(-1, Math.min(1, pan)); g.connect(q); q.connect(fx); } else g.connect(fx); s.start(ctx.currentTime + when);
}
const R = (a, b) => a + Math.random() * (b - a), pick = (k, n) => k + (1 + Math.floor(Math.random() * n));
export function sfx(n) {
  if (!on()) return;
  switch (n) {
    case 'tick': play('wood2', .28, 0, 1.5); break;
    case 'ok': play('crowd', .75); break;
    case 'bad': play('knock', .5, 0, .62); play('knock', .4, .22, .55); break;
    case 'gold': case 'coin': play(pick('coins', 2), .55, 0, R(.95, 1.08)); break;
    case 'bid': play('knock', .7, 0, R(.95, 1.08)); break;
    case 'sold': play('knock', .95); play('knock', .95, .26, .97); play('coins2', .55, .6); play('crowd', .5, .5); break;
    case 'mud': for (let i = 0; i < 7; i++) play(pick('mud', 3), R(.5, .8), i * .34 + R(0, .08), R(.9, 1.1)); play('dig', .6, .9); play('dig', .5, 2.1, .94); break;
    case 'wood': for (let i = 0; i < 6; i++) play(pick('wood', 3), R(.5, .75), i * .33 + R(0, .06), R(.94, 1.06)); play('cloth', .5, .3); break;
    case 'chisel': for (let i = 0; i < 8; i++) play(pick('chisel', 3), R(.35, .55), i * .3 + R(0, .06), R(.94, 1.06)); for (let i = 0; i < 3; i++) play(pick('mud', 3), .5, .8 + i * .7); break;
    case 'plant': play('dig', .8); play('dig', .7, .85, .94); play('dig', .65, 1.7, 1.05); play(pick('mud', 3), .35, 2.4); break;
    case 'well': play('pulley', .7); play('bucket', .75, 1.5); break;
    case 'gate': play('gate', .7); break;
    case 'crumble': play('rubble', .9); break;
    case 'storm': play('cloth', .8, .4); play('cloth', .6, 2.4, .9); break;
    case 'camels': play('camel1', .75, .3); play('camel3', .6, 3.4); play('camel2', .55, 6.2); break;
    case 'thunder': play(pick('thunder', 2), R(.7, 1), 0, R(.9, 1.05)); break;
    case 'night': break;
    case 'dawn': play('rooster', .5, 1.2, 1, .3, .3); break;
    case 'fireworks': for (let i = 0; i < 7; i++) play(pick('firework', 2), R(.5, .85), i * .8 + R(0, .4), R(.9, 1.1), R(-.6, .6), .15); play('crowd', .7, .6); play('crowd', .6, 3.2, .94); break;
  }
}
const set = (k, v, t) => { const g = L[k]; if (!g) return; if (Math.abs((T[k] == null ? -1 : T[k]) - v) < .004) return; T[k] = v; g.gain.setTargetAtTime(v, ctx.currentTime, t || .6); };
let nx = 9;
/* s: مطر وعاصفة وليل، قرب الواحة، قرب السوق والناس، قرب نار، قرب الإبل، وعدد الناس حول الكاميرا */
export function sndFrame(dt, s) {
  if (!ctx || ctx.state !== 'running') return; if (!s.on) { LOOPS.forEach(k => set(k, 0, .15)); return; }
  const day = 1 - s.night, dry = 1 - Math.max(s.rain, s.storm);
  set('wind', .38 + .3 * s.storm + .12 * s.night); set('souk', 1.15 * s.souk * day * (.25 + .75 * dry)); set('birds', .5 * day * dry * (.25 + .75 * s.oasis)); set('water', .95 * s.oasis); set('night', .6 * s.night * dry); set('rain', 1.25 * s.rain); set('storm', 1.5 * s.storm); set('fire', 1.1 * s.fire * (1 - s.rain));
  nx -= dt; if (nx < 0) { nx = R(9, 22); const c = Math.random(), p = R(-.7, .7); if (s.night > .5) { if (c < .4) play(pick('camel', 3), .28, 0, R(.92, 1.05), p, .7); return; } if (dry < .5) return; if (c < .34) play(pick('goat', 2), .34, 0, R(.92, 1.08), p, .45); else if (c < .6) play(pick('camel', 3), .32 + .3 * s.camel, 0, R(.92, 1.06), p, .5); else if (c < .7) play('rooster', .22, 0, 1, p, .7); else if (c < .85) play('gate', .26, 0, R(.95, 1.1), p, .5); else for (let i = 0; i < 4; i++) play(pick('wood', 3), .22, i * .42, 1, p, .5); }
}
/* خطوات القريبين من الكاميرا */
let sT = 0; export function step(v, pan) { if (!on()) return; const t = ctx.currentTime; if (t - sT < .05) return; sT = t; play(pick('step', 4), v, 0, R(.9, 1.12), pan); }
/* أصوات الشغل القريبة */
export const work = (k, v, pan, far) => play(k === 'dig' ? 'dig' : k === 'mud' ? pick('mud', 3) : k === 'well' ? 'bucket' : k === 'sit' ? 'pour' : pick('coins', 2), v, 0, R(.93, 1.07), pan, far);
