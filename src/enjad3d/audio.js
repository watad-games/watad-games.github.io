/* أصوات إنجاد: كلها تتولّد بالكود (بدون ملفات)، محرك ورياح ومطر ورمل وغراز وأصوات واجهة */
let ctx = null, master = null, muted = false, NB = null, PB = null, amb = null, eng = null, sandN = null, fire = null, lastEnv = '', rainTimer = 0, crTimer = 0;
try { muted = localStorage.getItem('njMute') === '1'; } catch (e) { }
function noiseBuf(pink) {
  const n = ctx.sampleRate * 3, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); let b0 = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; if (pink) { b0 = .997 * b0 + w * .0555; b1 = .985 * b1 + w * .0507; b2 = .95 * b2 + w * .1; d[i] = (b0 + b1 + b2 + w * .18) * 1.6; } else d[i] = w; }
  return b;
}
function loopNoise(buf) { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.loopStart = Math.random() * 1.5; s.start(0, s.loopStart); return s; }
function chain(src, nodes, out) { let p = src; nodes.forEach(n => { p.connect(n); p = n; }); p.connect(out || master); return p; }
function mkGain(v) { const g = ctx.createGain(); g.gain.value = v; return g; }
function filt(type, f, q) { const x = ctx.createBiquadFilter(); x.type = type; x.frequency.value = f; if (q != null) x.Q.value = q; return x; }
export function audioInit() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  ctx = new AC(); master = ctx.createGain(); master.gain.value = muted ? 0 : .9;
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; master.connect(comp); comp.connect(ctx.destination);
  NB = noiseBuf(false); PB = noiseBuf(true);
  /* رياح */
  const wg = mkGain(.0), wsrc = loopNoise(PB), wf = filt('bandpass', 420, .5), lfo = ctx.createOscillator(), lg = mkGain(120); lfo.frequency.value = .11; lfo.connect(lg); lg.connect(wf.frequency); lfo.start();
  chain(wsrc, [wf, wg]);
  /* مطر */
  const rg = mkGain(0), rs = loopNoise(NB); chain(rs, [filt('highpass', 1400), filt('lowpass', 9500), rg]);
  const rg2 = mkGain(0), rs2 = loopNoise(PB); chain(rs2, [filt('lowpass', 700), rg2]);
  /* صراصير الليل */
  const cg = mkGain(0); const co = ctx.createOscillator(); co.type = 'sine'; co.frequency.value = 4300; const cm = ctx.createGain(); cm.gain.value = 0; const cl = ctx.createOscillator(); cl.type = 'square'; cl.frequency.value = 9; const clg = mkGain(.5); cl.connect(clg); clg.connect(cm.gain); co.connect(cm); cm.connect(cg); cg.connect(master); co.start(); cl.start();
  /* محرك */
  const eg = mkGain(0), ef = filt('lowpass', 500, 1.2);
  const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), o3 = ctx.createOscillator(); o1.type = 'sawtooth'; o2.type = 'sawtooth'; o3.type = 'sine';
  const sh = ctx.createWaveShaper(); const cv = new Float32Array(256); for (let i = 0; i < 256; i++) { const x = i / 128 - 1; cv[i] = Math.tanh(x * 2.2); } sh.curve = cv;
  const m1 = mkGain(.5), m2 = mkGain(.4), m3 = mkGain(.7); o1.connect(m1); o2.connect(m2); o3.connect(m3); m1.connect(sh); m2.connect(sh); m3.connect(sh); sh.connect(ef); ef.connect(eg); eg.connect(master);
  o1.start(); o2.start(); o3.start();
  /* صفير ناقل الحركة وقت الدوران */
  const wh = ctx.createOscillator(); wh.type = 'sine'; wh.frequency.value = 800; const whg = mkGain(0); wh.connect(whg); whg.connect(master); wh.start();
  /* رمل متطاير */
  const sg = mkGain(0), ss = loopNoise(NB), sf = filt('bandpass', 1500, .7); chain(ss, [sf, sg]);
  /* نار */
  const fg = mkGain(0); fg.connect(master);
  amb = { wg, wf, rg, rg2, cg, cm }; eng = { eg, ef, o1, o2, o3, whg, wh }; sandN = { sg, sf }; fire = { fg };
  if (ctx.state === 'suspended') ctx.resume();
  document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) ctx.suspend(); else ctx.resume(); });
}
export function audioMute(v) { muted = v == null ? !muted : !!v; try { localStorage.setItem('njMute', muted ? '1' : '0'); } catch (e) { } if (ctx) master.gain.setTargetAtTime(muted ? 0 : .9, ctx.currentTime, .05); return muted; }
export function audioMuted() { return muted; }
function tw(p, v, t, k) { p.setTargetAtTime(v, ctx.currentTime, k || .25); }
function tone(freq, dur, type, v, when, slideTo) {
  const t = ctx.currentTime + (when || 0), o = ctx.createOscillator(), g = ctx.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t); if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + .05);
}
function burst(dur, v, fType, fHz, q, when, sweepTo) {
  const t = ctx.currentTime + (when || 0), s = ctx.createBufferSource(); s.buffer = NB; const f = filt(fType, fHz, q), g = ctx.createGain();
  if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + Math.min(.03, dur / 3)); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(f); f.connect(g); g.connect(master); s.start(t, Math.random() * 2); s.stop(t + dur + .05);
}
export function sfx(name) {
  if (!ctx || muted) return;
  switch (name) {
    case 'tick': tone(900, .05, 'triangle', .12); tone(1300, .04, 'triangle', .07, .02); break;
    case 'ok': [523, 659, 784, 1046].forEach((f, i) => tone(f, .35, 'triangle', .18, i * .09)); tone(2093, .5, 'sine', .06, .3); break;
    case 'bad': tone(190, .38, 'sawtooth', .16, 0, 90); tone(140, .42, 'square', .08, .05, 70); break;
    case 'buy': tone(1568, .12, 'square', .08); tone(2093, .3, 'square', .08, .09); burst(.06, .07, 'highpass', 5000, 1, 0); burst(.05, .06, 'highpass', 6000, 1, .1); break;
    case 'deny': tone(260, .12, 'square', .1); tone(200, .2, 'square', .1, .13); break;
    case 'start': { /* تشغيل المحرك */
      const t = ctx.currentTime; for (let i = 0; i < 4; i++) burst(.13, .2, 'lowpass', 600, 1, i * .17); tone(60, 1.1, 'sawtooth', .14, .6, 110); burst(.7, .12, 'lowpass', 300, .7, .6); break; }
    case 'stuck': { /* غراز: ثقل ورمل وأنين */
      burst(1.1, .28, 'lowpass', 900, .7, 0, 150); tone(95, .9, 'sawtooth', .14, 0, 38); tone(52, 1.2, 'sine', .22, .05, 30); burst(.5, .12, 'bandpass', 2500, 1, .1); break; }
    case 'free': burst(.9, .22, 'bandpass', 700, .8, 0, 2600); tone(70, .6, 'sawtooth', .12, 0, 160); burst(.35, .18, 'lowpass', 500, 1, .35); break;
    case 'fuel': for (let i = 0; i < 5; i++) burst(.09, .13, 'bandpass', 700 + i * 80, 2, i * .11); break;
    case 'night': tone(340, .45, 'sine', .08, 0, 300); tone(300, .6, 'sine', .08, .55, 250); break;
    case 'rainstart': burst(1.6, .2, 'bandpass', 800, .5, 0, 3500); break;
    case 'thunder': burst(3.2, .32, 'lowpass', 200, .5, 0, 60); burst(2.2, .2, 'lowpass', 90, .5, .3); break;
    case 'win': [392, 523, 659, 784, 1046].forEach((f, i) => { tone(f, .5, 'triangle', .2, i * .13); tone(f / 2, .6, 'sine', .1, i * .13); }); [523, 659, 784, 1046].forEach(f => tone(f, 1.4, 'triangle', .1, .75)); break;
    case 'horn': tone(392, .5, 'sawtooth', .1); tone(494, .5, 'sawtooth', .08); break;
  }
}
/* كل إطار: يضبط الأصوات الدائمة حسب المشهد */
export function audioFrame(dt, s) {
  if (!ctx || ctx.state !== 'running') return;
  const env = s.env, now = ctx.currentTime;
  if (env !== lastEnv) { if (lastEnv === 'day' && env === 'night') sfx('night'); if (env === 'rain' && lastEnv !== 'rain') sfx('rainstart'); lastEnv = env; }
  const m = muted ? 0 : 1;
  tw(amb.wg.gain, (env === 'night' ? .1 : env === 'rain' ? .14 : .07) * (s.title ? .6 : 1), 0, .6);
  tw(amb.rg.gain, env === 'rain' ? .1 : 0, 0, .8); tw(amb.rg2.gain, env === 'rain' ? .14 : 0, 0, .8);
  tw(amb.cg.gain, env === 'night' ? .012 : 0, 0, 1.2);
  amb.cm.gain.value = 0;
  /* رعد عشوائي مع المطر */
  if (env === 'rain') { rainTimer -= dt; if (rainTimer < 0) { rainTimer = 12 + Math.random() * 16; sfx('thunder'); } }
  /* المحرك */
  const go = s.moving ? 1 : 0, spin = s.spinning ? 1 : 0, idle = (s.mode === 'race' && !s.moving) ? .06 : 0;
  const tt = s.t, gear = .5 + .38 * Math.abs(Math.sin(tt * .42)), rpm = spin ? 1 : go ? gear : .22;
  const base = 34 + rpm * 88;
  [eng.o1, eng.o2].forEach((o, i) => o.frequency.setTargetAtTime(base * (i ? 1.01 : 1), now, .08)); eng.o3.frequency.setTargetAtTime(base * .5, now, .08);
  eng.ef.frequency.setTargetAtTime(260 + rpm * 900, now, .1);
  tw(eng.eg.gain, go || spin ? (spin ? .2 : .15 + .05 * rpm) : idle, 0, .18);
  tw(eng.whg.gain, spin ? .018 : 0, 0, .12); eng.wh.frequency.setTargetAtTime(600 + rpm * 1100, now, .1);
  tw(sandN.sg.gain, spin ? .14 : go ? .035 : 0, 0, .12); sandN.sf.frequency.setTargetAtTime(spin ? 1900 : 1200, now, .1);
  /* طقطقة النار قرب المخيم */
  crTimer -= dt; if (crTimer < 0) { crTimer = .04 + Math.random() * .2; if (s.campNear > 0 && env !== 'rain') { const k = s.campNear; const t = now, src = ctx.createBufferSource(); src.buffer = NB; const f = filt('bandpass', 1800 + Math.random() * 3500, 3), g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.05 * k * Math.random(), t + .004); g.gain.exponentialRampToValueAtTime(.0001, t + .03 + Math.random() * .05); src.connect(f); f.connect(g); g.connect(master); src.start(t, Math.random() * 2); src.stop(t + .12); } }
}
