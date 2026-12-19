/* أصوات مدينة الأسرة: كلها تتولّد بالكود (بدون ملفات ولا موسيقى): رياح ومطر وعاصفة وبناء وريالات */
let ctx = null, master = null, muted = false, NB = null, PB = null, amb = null;
try { muted = localStorage.getItem('mdMute') === '1'; } catch (e) { }
function noiseBuf(pink) {
  const n = ctx.sampleRate * 3, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); let b0 = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; if (pink) { b0 = .997 * b0 + w * .0555; b1 = .985 * b1 + w * .0507; b2 = .95 * b2 + w * .1; d[i] = (b0 + b1 + b2 + w * .18) * 1.6; } else d[i] = w; }
  return b;
}
function loopNoise(buf) { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.start(0, Math.random() * 1.5); return s; }
function mkGain(v) { const g = ctx.createGain(); g.gain.value = v; return g; }
function filt(type, f, q) { const x = ctx.createBiquadFilter(); x.type = type; x.frequency.value = f; if (q != null) x.Q.value = q; return x; }
function chain(src, nodes) { let p = src; nodes.forEach(n => { p.connect(n); p = n; }); p.connect(master); }
export function audioInit() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  ctx = new AC(); master = ctx.createGain(); master.gain.value = muted ? 0 : .9;
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; master.connect(comp); comp.connect(ctx.destination);
  NB = noiseBuf(false); PB = noiseBuf(true);
  const wg = mkGain(0), wf = filt('bandpass', 380, .5), lfo = ctx.createOscillator(), lg = mkGain(140); lfo.frequency.value = .09; lfo.connect(lg); lg.connect(wf.frequency); lfo.start();
  chain(loopNoise(PB), [wf, wg]);
  const rg = mkGain(0); chain(loopNoise(NB), [filt('highpass', 1300), filt('lowpass', 9000), rg]);
  const sg = mkGain(0), sf = filt('bandpass', 900, .6), l2 = ctx.createOscillator(), l2g = mkGain(500); l2.frequency.value = .23; l2.connect(l2g); l2g.connect(sf.frequency); l2.start();
  chain(loopNoise(NB), [sf, sg]);
  const sg2 = mkGain(0); chain(loopNoise(PB), [filt('lowpass', 260), sg2]);
  amb = { wg, rg, sg, sg2 };
  if (ctx.state === 'suspended') ctx.resume();
  document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) ctx.suspend(); else ctx.resume(); });
}
export function audioMute(v) { muted = v == null ? !muted : !!v; try { localStorage.setItem('mdMute', muted ? '1' : '0'); } catch (e) { } if (ctx) master.gain.setTargetAtTime(muted ? 0 : .9, ctx.currentTime, .1); }
export function audioMuted() { return muted; }
function tw(p, v, k) { p.setTargetAtTime(v, ctx.currentTime, k || .4); }
function tone(freq, dur, type, v, when, slideTo) {
  const t = ctx.currentTime + (when || 0), o = ctx.createOscillator(), g = ctx.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t); if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + .05);
}
function burst(dur, v, fType, fHz, q, when, sweepTo, pink) {
  const t = ctx.currentTime + (when || 0), s = ctx.createBufferSource(); s.buffer = pink ? PB : NB; const f = filt(fType, fHz, q), g = ctx.createGain();
  if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + Math.min(.03, dur / 3)); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(f); f.connect(g); g.connect(master); s.start(t, Math.random() * 2); s.stop(t + dur + .05);
}
function thud(when, v) { tone(95, .22, 'sine', v || .35, when, 45); burst(.09, .22, 'lowpass', 900, .7, when); burst(.05, .12, 'bandpass', 2600, 2, when); }
export function sfx(name) {
  if (!ctx || muted) return;
  switch (name) {
    case 'tick': tone(900, .05, 'triangle', .1); break;
    case 'ok': tone(1580, .9, 'sine', .13); tone(4361, .45, 'sine', .045); tone(8532, .2, 'sine', .016); break;
    case 'bad': tone(180, .35, 'sawtooth', .13, 0, 95); break;
    case 'coin': for (let i = 0; i < 5; i++) { const w = i * .07 + Math.random() * .03; tone(2100 + Math.random() * 900, .16, 'triangle', .07, w); tone(4200 + Math.random() * 600, .08, 'sine', .03, w); } break;
    case 'build': for (let i = 0; i < 4; i++) thud(i * .17, .3 - i * .04); burst(1.1, .16, 'lowpass', 500, .6, .6, 120, true); break;
    case 'crumble': burst(1.4, .3, 'lowpass', 1400, .6, 0, 140, true); for (let i = 0; i < 6; i++) burst(.07, .12, 'bandpass', 1800 + Math.random() * 1500, 3, .1 + Math.random() * .8); break;
    case 'storm': burst(3.5, .3, 'bandpass', 300, .7, 0, 1600, true); break;
    case 'thunder': burst(2.8, .45, 'lowpass', 400, .5, .05, 60, true); thud(0, .5); break;
    case 'caravan': for (let i = 0; i < 8; i++) burst(.12, .08, 'lowpass', 300, .8, i * .32); break;
    case 'night': burst(1.6, .08, 'bandpass', 4200, 6, 0); break;
    case 'win': for (let i = 0; i < 70; i++) burst(.05, .05 + Math.random() * .08, 'bandpass', 1200 + Math.random() * 2600, 1.5, Math.random() * 2.8); burst(3, .12, 'bandpass', 700, .5, 0, 1200, true); break;
  }
}
/* أصوات الجو المستمرة */
export function ambient(k) {
  if (!ctx || !amb) return;
  tw(amb.wg.gain, k.on ? (k.storm ? .05 : .045) : 0);
  tw(amb.rg.gain, k.on && k.rain ? .07 : 0, .8);
  tw(amb.sg.gain, k.on && k.storm ? .1 : 0, .8); tw(amb.sg2.gain, k.on && k.storm ? .22 : 0, .8);
}
