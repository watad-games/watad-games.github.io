/* أصوات إنجاد: كلها تتولّد بالكود وقت التشغيل (بدون ملفات، فتشتغل بدون نت وما تثقّل الموقع).
   مبنية على طريقة صدور الصوت في الواقع: المكينة نبضات احتراق تطلع من العادم وتتغيّر مع القير،
   المطر قطرات متفرقة، الرمل حبيبات تضرب الهيكل، الرعد هدير يتدحرج. ما فيها أي موسيقى ولا نغمات متتابعة. */
let ctx = null, master = null, out = null, muted = false, B = {}; /* master: وين تروح الأصوات اللحظية. B: قنوات السيارة والبر والمؤثرات، كل وحدة لها مستوى */
let WN = null, PN = null, BN = null, GR = null, TH = null;
let amb = null, eng = null, tyre = null, wet = null, nite = null, camp = null, horn = null;
let lastEnv = '', thunderT = 6, crT = 0;
const REF = 1000; /* دورات الدقيقة اللي انبنى عليها مقطع المكينة */
const E = { rpm: 780, gear: 0, shift: 0, shiftTo: 0, ev: null, evT: 0 };
try { muted = localStorage.getItem('njMute') === '1'; } catch (e) { }
/* مستوى الصوت على كيف المستخدم (٠ إلى ١٠٠) ومحفوظ بالجهاز: all الكل، car السيارة، env البر، fx المؤثرات */
const VOL = { all: 70, car: 70, env: 70, fx: 70 }; try { const v = JSON.parse(localStorage.getItem('njVol') || '{}'); Object.keys(VOL).forEach(k => { if (v[k] >= 0 && v[k] <= 100) VOL[k] = +v[k]; }); } catch (e) { }
const lev = v => Math.pow(v / 70, 1.6), mast = () => muted ? 0 : .9 * lev(VOL.all);
export function audioVol(k, v) {
  if (k && v != null) { VOL[k] = Math.max(0, Math.min(100, Math.round(v))); if (k === 'all' && VOL.all > 0 && muted) audioMute(false); try { localStorage.setItem('njVol', JSON.stringify(VOL)); } catch (e) { } if (ctx) { if (k === 'all') out.gain.setTargetAtTime(mast(), ctx.currentTime, .03); else B[k].gain.setTargetAtTime(lev(VOL[k]), ctx.currentTime, .03); } }
  return Object.assign({}, VOL);
}
function bus(b, f) { const m = master; master = B[b]; try { return f(); } finally { master = m; } }
const rnd = () => Math.random() * 2 - 1;

/* مقطع يتكرر بدون قطع: يولّد زيادة ويدمج آخره في أوله */
function loopBuf(sec, gen) {
  const sr = ctx.sampleRate, n = Math.round(sr * sec), m = Math.round(sr * .06), t = new Float32Array(n + m);
  gen(t, sr);
  const b = ctx.createBuffer(1, n, sr), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = i < m ? t[i] * (i / m) + t[n + i] * (1 - i / m) : t[i];
  return b;
}
/* مقطع من أحداث متفرقة (قطرات، حبيبات، نبضات) تلتف على طوله فيتكرر بدون قطع */
function eventBuf(sec, place) {
  const sr = ctx.sampleRate, n = Math.round(sr * sec), d = new Float32Array(n);
  place((i, v) => { d[((i % n) + n) % n] += v; }, sr, n);
  let pk = 0; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(d[i]));
  const b = ctx.createBuffer(1, n, sr), o = b.getChannelData(0), k = pk > 0 ? .9 / pk : 1;
  for (let i = 0; i < n; i++) o[i] = d[i] * k;
  return b;
}
function noiseBuf(kind) { /* 0 أبيض، 1 وردي، 2 بني (هدير منخفض) */
  return loopBuf(4, (d) => {
    let b0 = 0, b1 = 0, b2 = 0, br = 0;
    for (let i = 0; i < d.length; i++) {
      const w = rnd();
      if (kind === 1) { b0 = .997 * b0 + w * .0555; b1 = .985 * b1 + w * .0507; b2 = .95 * b2 + w * .1; d[i] = (b0 + b1 + b2 + w * .18) * 1.6; }
      else if (kind === 2) { br = (br + w * .02) / 1.02; d[i] = br * 3.5; }
      else d[i] = w;
    }
  });
}
/* المكينة: دورات كاملة لمكينة ثمان سلندر (ثمان نبضات لكل لفتين)، كل نبضة تختلف شوي عن اللي قبلها مثل الواقع */
function engineBuf() {
  const cyl = 8, cycles = 12, cyc = 120 / REF, step = cyc / cyl;
  const bank = [1, .74, 1.12, .68, .97, .8, 1.07, .71];
  return eventBuf(cyc * cycles, (add, sr) => {
    let lp = 0;
    for (let c = 0; c < cycles; c++) for (let k = 0; k < cyl; k++) {
      const t0 = ((c * cyl + k) + rnd() * .035) * step, a = bank[k] * (1 + .13 * rnd()), i0 = Math.round(t0 * sr), L = Math.round(sr * step * .95);
      const t1 = .0009 + Math.random() * .0004, t2 = .0026;
      for (let j = 0; j < L; j++) {
        const t = j / sr, u = t - .0017;
        lp += (rnd() - lp) * .3;
        let v = (t / t1) * Math.exp(1 - t / t1);
        if (u > 0) v -= .55 * (u / t2) * Math.exp(1 - u / t2);
        v += lp * .55 * Math.exp(-t / .0045);
        add(i0 + j, a * v);
      }
    }
  });
}
/* حبيبات رمل: آلاف الضربات الصغيرة، تتكتّل مثل الرمل اللي يطير من الكفر */
function grainBuf() {
  return eventBuf(3, (add, sr, n) => {
    const sec = n / sr; let clump = .5;
    for (let s = 0; s < sec * 60; s++) {
      clump = Math.min(1, Math.max(.15, clump + rnd() * .35));
      const cnt = Math.round(2600 / 60 * clump * 1.6);
      for (let g = 0; g < cnt; g++) {
        const i0 = Math.round((s / 60 + Math.random() / 60) * sr), a = Math.pow(Math.random(), 1.7) * (.4 + clump), L = Math.round(sr * (.0003 + Math.random() * .0013));
        let prev = 0;
        for (let j = 0; j < L; j++) { const w = rnd() * Math.exp(-j / (L * .35)); add(i0 + j, a * (w - prev)); prev = w; }
      }
    }
  });
}
/* مطر: قطرات على الرمل وعلى صاج السيارة، وبعضها يطق على موية */
function rainBuf() {
  return eventBuf(5, (add, sr, n) => {
    const N = Math.round(n / sr * 1150);
    for (let e = 0; e < N; e++) {
      const i0 = Math.floor(Math.random() * n), a = Math.pow(Math.random(), 2.3), r = Math.random();
      if (r < .7) { /* نقرة قطرة */
        const L = Math.round(sr * (.0004 + Math.random() * .0014)), dk = Math.exp(-1 / (L * .3)); let prev = 0, en = a;
        for (let j = 0; j < L; j++) { const w = rnd() * en; add(i0 + j, w - prev); prev = w; en *= dk; }
      } else { /* قطرة على الصاج، أو تطق على موية (فقاعة يرتفع صوتها)، أو قطرة ثقيلة قريبة */
        const kind = r < .93 ? 0 : r < .985 ? 1 : 2;
        const f = kind === 0 ? 1700 + Math.random() * 4300 : kind === 1 ? 1100 + Math.random() * 2300 : 320 + Math.random() * 500;
        const dec = kind === 0 ? .0015 + Math.random() * .005 : kind === 1 ? .005 + Math.random() * .012 : .006 + Math.random() * .01;
        const A = kind === 2 ? .5 + Math.random() * .5 : a * (kind ? .45 : .55), L = Math.round(sr * dec * 5), dk = Math.exp(-1 / (sr * dec)), glide = kind === 1 ? Math.pow(1.12, 1 / (sr * dec)) : 1;
        let w = 6.2832 * f / sr, c = Math.cos(w), sn = Math.sin(w), x = 0, y = 1, en = A, cl = kind === 2 ? 1 : 0, prev = 0;
        for (let j = 0; j < L; j++) {
          let v = x * en;
          if (cl > .01) { const q = rnd() * cl; v = .6 * v + .5 * (q - prev); prev = q; cl *= .97; }
          add(i0 + j, v);
          const nx = x * c + y * sn; y = y * c - x * sn; x = nx; en *= dk;
          if (glide !== 1 && (j & 15) === 0) { w *= Math.pow(glide, 16); c = Math.cos(w); sn = Math.sin(w); }
        }
      }
    }
  });
}
/* صراصير الليل: كل صرصور يصفّر نبضات قصيرة متقطعة بطبقة مختلفة */
function cricketBuf() {
  const bugs = [{ f: 4420, per: .75, np: 3, a: .5 }, { f: 4870, per: .6, np: 4, a: .32 }, { f: 5230, per: 1, np: 3, a: .22 }];
  return eventBuf(6, (add, sr) => {
    bugs.forEach(b => {
      const off = Math.random() * b.per, chirps = Math.round(6 / b.per);
      for (let c = 0; c < chirps; c++) {
        const ca = b.a * (.75 + Math.random() * .25), t0 = off + c * b.per;
        for (let p = 0; p < b.np; p++) {
          const s0 = Math.round((t0 + p * .029) * sr), L = Math.round(sr * .017);
          for (let j = 0; j < L; j++) { const x = j / L, t = j / sr, en = Math.pow(Math.sin(Math.PI * x), 2), f = b.f * (1 - .025 * x); add(s0 + j, ca * en * (Math.sin(6.2832 * f * t) + .14 * Math.sin(12.566 * f * t))); }
        }
      }
    });
  });
}
/* رعد: هدير منخفض من عدة دفعات تتدحرج، والقريب يبدأ بفرقعة */
function thunderBuf(dist) {
  const sr = ctx.sampleRate, dur = 5 + dist * 3, n = Math.round(sr * dur), d = new Float32Array(n), B = 64;
  const lumps = []; let t = .05 + dist * .5; const k = 4 + Math.floor(Math.random() * 4);
  for (let i = 0; i < k; i++) { lumps.push([t, .04 + Math.random() * (i ? .3 : .12), .5 + Math.random() * 1.5, i ? .35 + Math.random() * .75 : 1]); t += .2 + Math.random() * .9 * (1 + dist); }
  const fc = 330 - dist * 200, al = 1 - Math.exp(-6.2832 * fc / sr), crack = dist < .35, cl = Math.round(sr * .5);
  const envAt = s => { let en = 0; for (const [t0, at, dc, A] of lumps) { const u = s - t0; if (u > 0) en += A * (u < at ? u / at : Math.exp(-(u - at) / dc)); } return en * Math.min(1, (dur - s) / 1.2); };
  let br = 0, l1 = 0, l2 = 0, prev = 0, e0 = envAt(0);
  for (let i0 = 0; i0 < n; i0 += B) {
    const e1 = envAt((i0 + B) / sr), de = (e1 - e0) / B; let en = e0;
    for (let i = i0; i < i0 + B && i < n; i++) {
      const w = rnd(); br = (br + w * .02) / 1.02; l1 += (br * 3.5 - l1) * al; l2 += (l1 - l2) * al;
      let v = l2 * en * 2.2; en += de;
      if (crack && i < cl) { const s = i / sr, hw = w - prev; v += hw * .55 * Math.exp(-s / .045) + (s > .09 ? hw * .25 * Math.exp(-(s - .09) / .03) : 0); }
      prev = w; d[i] = v;
    }
    e0 = e1;
  }
  let pk = 0; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(d[i]));
  const b = ctx.createBuffer(1, n, sr), o = b.getChannelData(0); for (let i = 0; i < n; i++) o[i] = d[i] * (.9 / (pk || 1));
  return b;
}
function loopSrc(buf, rate) { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; if (rate) s.playbackRate.value = rate; s.start(0, Math.random() * buf.duration * .9); return s; }
function chain(src, nodes, out) { let p = src; nodes.forEach(n => { p.connect(n); p = n; }); p.connect(out || master); return p; }
function mkGain(v) { const g = ctx.createGain(); g.gain.value = v; return g; }
function filt(type, f, q, gain) { const x = ctx.createBiquadFilter(); x.type = type; x.frequency.value = f; if (q != null) x.Q.value = q; if (gain != null) x.gain.value = gain; return x; }
function lfo(freq, depth, param) { const o = ctx.createOscillator(); o.frequency.value = freq; const g = mkGain(depth); o.connect(g); g.connect(param); o.start(); return o; }
function shaper(k) { const s = ctx.createWaveShaper(), c = new Float32Array(512); for (let i = 0; i < 512; i++) { const x = i / 256 - 1; c[i] = Math.tanh(x * k) / Math.tanh(k); } s.curve = c; return s; }

/* noEng: مدينة الأسرة ما فيها سيارات، فما نجهّز المكينة والكفرات */
export function audioInit(noEng) {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  ctx = new AC(); out = ctx.createGain(); out.gain.value = mast(); ['car', 'env', 'fx'].forEach(k => { B[k] = mkGain(lev(VOL[k])); B[k].connect(out); }); master = B.fx;
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; out.connect(comp); comp.connect(ctx.destination);
  WN = noiseBuf(0); PN = noiseBuf(1); BN = noiseBuf(2); GR = grainBuf(); master = B.env;
  /* رياح البر: هبّات تزيد وتخف */
  const wg = mkGain(0), gust = mkGain(1), wf = filt('bandpass', 380, .6);
  lfo(.07, 160, wf.frequency); lfo(.093, .3, gust.gain); lfo(.21, .18, gust.gain);
  chain(loopSrc(PN), [wf, gust, wg]);
  const whs = filt('bandpass', 1650, 7), whg = mkGain(.06); lfo(.05, 260, whs.frequency); chain(loopSrc(WN), [whs, whg], gust);
  /* فحيح الرمل وهو يزحف مع الريح، ودويّ العاصفة الرملية */
  const hs = filt('bandpass', 5200, .6), hg = mkGain(0), hm = mkGain(.6); lfo(.11, .4, hm.gain); lfo(.29, .2, hm.gain); lfo(.06, 900, hs.frequency); chain(loopSrc(WN), [hs, hm, hg]);
  const sf = filt('bandpass', 520, .9), sg = mkGain(0), sm = mkGain(1); lfo(.43, 190, sf.frequency); lfo(.31, .35, sm.gain); chain(loopSrc(PN), [sf, sm, sg]);
  const sgr = mkGain(0); chain(loopSrc(GR, .9), [filt('bandpass', 3800, .5), sgr]);
  amb = { wg, hg, sg, sgr };
  if (!noEng) { bus('car', initCar); prep(); } master = B.fx;
  if (ctx.state === 'suspended') ctx.resume();
  document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) ctx.suspend(); else ctx.resume(); });
}
/* نجهّز أصوات المطر والليل والدواب واحد واحد والجهاز فاضي، عشان ما تعلّق اللعبة لحظة طلوعها */
const PRE = {};
function prep() {
  const J = [() => { PRE.r = PRE.r || rainBuf(); }, () => { PRE.c = PRE.c || cricketBuf(); }, ...['c0', 'c1', 'f0', 'w0', 'c2', 'w1', 'q0', 'w2', 'f1'].map(k => () => { CB[k] = CB[k] || (k[0] === 'w' ? howlBuf(+k[1]) : k[0] === 'q' ? qataBuf() : k[0] === 'f' ? falconBuf(+k[1]) : camelBuf(+k[1])); })];
  const go = () => { const j = J.shift(); if (!j) return; try { j(); } catch (e) { } setTimeout(idle, 900); }, idle = () => window.requestIdleCallback ? requestIdleCallback(go, { timeout: 4000 }) : go(); setTimeout(idle, 2500);
}
function initCar() {
  /* المكينة: نبضات احتراق ← تشويه خفيف ← رنين العادم ← تنعيم حسب الدعسة */
  const es = loopSrc(engineBuf(), .78), drive = mkGain(1), sh = shaper(2.4), hp = filt('highpass', 32, .7), p1 = filt('peaking', 105, 1.1, 8), p2 = filt('peaking', 330, 2, 4), p3 = filt('peaking', 760, 1.4, 3), elp = filt('lowpass', 600, .8), eg = mkGain(0);
  chain(es, [drive, sh, hp, p1, p2, p3, elp, eg]);
  const roar = filt('bandpass', 650, .8), rg = mkGain(0); chain(loopSrc(PN), [roar, rg]);
  eng = { es, drive, elp, eg, rg, roar };
  /* الكفرات على الرمل: دحرجة منخفضة وقرقشة، وعند الغراز رمل يتطاير */
  const rollG = mkGain(0); chain(loopSrc(BN), [filt('lowpass', 240, .7), rollG]);
  const crG = mkGain(0); chain(loopSrc(GR, .8), [filt('highpass', 1500), filt('lowpass', 6500), crG]);
  const sprG = mkGain(0); chain(loopSrc(GR), [filt('bandpass', 2400, .5), sprG]);
  const digG = mkGain(0), dig = mkGain(1); lfo(6.5, .45, dig.gain); chain(loopSrc(BN), [filt('lowpass', 190, .9), dig, digG]);
  tyre = { rollG, crG, sprG, digG };
  /* نار المخيم: هدير هادي */
  const fg = mkGain(0); chain(loopSrc(BN), [filt('lowpass', 420, .7), fg], B.env);
  camp = { fg };
  /* بوري السيارة */
  const hin = mkGain(1); chain(hin, [shaper(3), filt('bandpass', 1500, .7), filt('peaking', 2900, 2, 5)]);
  horn = { hin };
}
/* المطر وصوت الليل يتجهّزون أول ما يحتاجهم المشهد عشان ما يثقّلون بداية اللعبة */
function ensureRain() {
  if (wet) return wet; return bus('env', mkRain);
}
function mkRain() {
  const rg = mkGain(0); chain(loopSrc(PRE.r || rainBuf()), [filt('highpass', 380), filt('lowpass', 9000), rg]);
  const rg2 = mkGain(0); chain(loopSrc(PN), [filt('highpass', 110), filt('lowpass', 1000, .6), rg2]);
  const rg3 = mkGain(0); chain(loopSrc(WN), [filt('highpass', 2500), filt('lowpass', 7000), rg3]);
  TH = []; [.15, .5, .85].forEach((x, i) => setTimeout(() => { TH[i] = thunderBuf(x); }, 400 + i * 900));
  return wet = { rg, rg2, rg3 };
}
function ensureNight() {
  if (nite) return nite; return bus('env', mkNight);
}
function mkNight() {
  const cg = mkGain(0); chain(loopSrc(PRE.c || cricketBuf()), [filt('highpass', 3000), cg]);
  return nite = { cg };
}
export function audioMute(v) { muted = v == null ? !muted : !!v; try { localStorage.setItem('njMute', muted ? '1' : '0'); } catch (e) { } if (!muted && !VOL.all) audioVol('all', 40); if (ctx) out.gain.setTargetAtTime(mast(), ctx.currentTime, .05); return muted; }
export function audioMuted() { return muted; }
function tw(p, v, k) { p.setTargetAtTime(v, ctx.currentTime, k || .25); }
function envG(g, t, v, a, dur, r) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.setValueAtTime(v, t + Math.max(a, dur - r)); g.gain.linearRampToValueAtTime(0, t + dur); }
function tone(freq, dur, type, v, when, slideTo) {
  const t = ctx.currentTime + (when || 0), o = ctx.createOscillator(), g = ctx.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t); if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + .05);
}
function burst(dur, v, fType, fHz, q, when, sweepTo, buf) {
  const t = ctx.currentTime + (when || 0), s = ctx.createBufferSource(); s.buffer = buf || WN; const f = filt(fType, fHz, q), g = ctx.createGain();
  if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + Math.min(.03, dur / 3)); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(f); f.connect(g); g.connect(master); s.start(t, Math.random() * 2); s.stop(t + dur + .05);
}
/* ضربة على معدن أو زجاج: ترددات غير متناسقة تخفت بسرعة (مثل ضربة ملعقة على كاسة) */
function strike(fs, decs, amps, v, when) {
  const t = ctx.currentTime + (when || 0);
  fs.forEach((f, i) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * amps[i], t + .002); g.gain.exponentialRampToValueAtTime(.0001, t + decs[i]); o.connect(g); g.connect(master); o.start(t); o.stop(t + decs[i] + .05); });
}
function honk(when, dur, lo, hi, v) {
  const t = ctx.currentTime + when, g = ctx.createGain(); envG(g, t, v, .012, dur, .04); g.connect(horn.hin);
  [lo, hi].forEach(f => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * .97, t); o.frequency.linearRampToValueAtTime(f, t + .03); o.connect(g); o.start(t); o.stop(t + dur + .05); });
}
function playBuf(buf, v, rate, fType, fHz) {
  const s = ctx.createBufferSource(), g = mkGain(v); s.buffer = buf; s.playbackRate.value = rate || 1;
  if (fType) { const f = filt(fType, fHz, .7); s.connect(f); f.connect(g); } else s.connect(g);
  g.connect(master); s.start();
}
/* أحداث المكينة: ترجع الدورات والدعسة لكل لحظة، وتنتهي لما ترجع null */
const EV = {
  start: t => t < .95 ? { rpm: 190 + 25 * Math.sin(t * 40), thr: .3, vol: .13, k: 12 } : t < 1.3 ? { rpm: 1750, thr: .9, vol: .2, k: 9 } : t < 2.6 ? { rpm: 860, thr: .1, vol: .1, k: 2.2 } : null,
  stuck: t => t < 1.5 ? { rpm: 3300 + 900 * Math.abs(Math.sin(t * 4.2)), thr: 1, vol: .2, spray: 1, k: 5 } : t < 2.3 ? { rpm: 950, thr: .15, vol: .1, spray: .25, k: 3 } : null,
  /* الهزّ قدّام وورا (دعسة وترك)، ثم الدعسة القوية لين تطلع */
  free: t => t < 3.1 ? { rpm: 1500 + 2300 * Math.pow(Math.abs(Math.sin(t * 3.42)), 1.5), thr: .25 + .75 * Math.abs(Math.sin(t * 3.42)), vol: .19, spray: .15 + .75 * Math.abs(Math.sin(t * 3.42)), k: 9 } : t < 4 ? { rpm: 4400, thr: 1, vol: .22, spray: 1, k: 7 } : t < 5.6 ? { rpm: 2300, thr: .5, vol: .15, roll: 1, k: 4 } : null,
  dig: t => t < 1.2 ? { rpm: 800, thr: .08, vol: .08, k: 4 } : t < 3 ? { rpm: 1300 + 1500 * Math.abs(Math.sin(t * 5.2)), thr: .7, vol: .17, spray: .5 * Math.abs(Math.sin(t * 5.2)), k: 8 } : null,
  tow: t => t < 3.1 ? { rpm: 1700 + 520 * t, thr: .95, vol: .21, spray: .45, k: 3 } : t < 4 ? { rpm: 3500, thr: .8, vol: .2, spray: .5, k: 6 } : t < 5.6 ? { rpm: 2000, thr: .4, vol: .14, roll: 1, k: 4 } : null,
  win: t => { const b = [[.3, 3300, 1], [.6, 1100, 0], [.9, 3700, 1], [1.25, 1000, 0], [1.6, 4000, 1], [2.6, 880, .05]]; for (const [e, r, th] of b) if (t < e) return { rpm: r, thr: th, vol: th > .5 ? .2 : .1, k: th > .5 ? 7 : 4 }; return null; }
};
function startEv(n) { E.ev = EV[n]; E.evT = 0; }
/* غرفة رمل بالكريك: احتكاك الحديد بالرمل ثم الرمل ينكب */
function scoop(w, v) { v *= 4; burst(.3, v, 'bandpass', 2600, .8, w, 1300, GR); burst(.09, v * .5, 'bandpass', 3400, 3, w); burst(.55, v * .55, 'highpass', 2600, .6, w + .42, 1500, GR); burst(.12, v * .5, 'lowpass', 260, .8, w + .45, 120, BN); }
/* الحبل وهو يشتد: أنين من احتكاك الخيوط، طقّات متقاربة تتسارع مع الشد */
function creak(w, dur, v, f0) {
  const n = Math.round(dur * 34); let t = w; v *= 6;
  for (let k = 0; k < n; k++) { const u = k / n, f = f0 * (1 + u * .7) * (1 + rnd() * .06); burst(.028, v * (.35 + .65 * Math.random()) * Math.sin(Math.PI * Math.min(1, u * 1.1 + .08)), 'bandpass', f, 9, t); t += dur / n * (1.35 - u * .7) * (1 + rnd() * .3); }
}
/* صرير المقصات والبودي مع المطبات */
function squeak(v) { v *= 3; const f = 520 + Math.random() * 500, d = .07 + Math.random() * .1; burst(d, v, 'bandpass', f, 14, 0, f * (1.15 + Math.random() * .3)); burst(.1, v * 1.4, 'lowpass', 150, .8, .02, 80, BN); }
/* قطرة موية: فقاعة يرتفع صوتها */
function drip(w, v) { v *= 2; const f = 700 + Math.random() * 900; tone(f, .06, 'sine', v, w, f * 1.7); }
/* ===== أصوات الحيوانات ===== تتولّد بالكود مثل باقي الأصوات.
   رغاء الجمل: حبال صوتية غليظة ما هي منتظمة، تطلع من حلق طويل يفتح ويسكر، ومعها قرقرة ونَفَس */
const CB = {};
function reson(sr) { let y1 = 0, y2 = 0, a = 0, b = 0, g = 0; return { set(f, bw) { const r = Math.exp(-Math.PI * bw / sr); a = 2 * r * Math.cos(6.2832 * f / sr); b = -r * r; g = (1 - r) * Math.sqrt(1 - 2 * r * Math.cos(12.566 * f / sr) + r * r); }, run(x) { const y = g * x + a * y1 + b * y2; y2 = y1; y1 = y; return y; } }; }
function norm(d, sr) { let pk = 0; for (let i = 0; i < d.length; i++) pk = Math.max(pk, Math.abs(d[i])); const b = ctx.createBuffer(1, d.length, sr), o = b.getChannelData(0); for (let i = 0; i < d.length; i++) o[i] = d[i] * .9 / (pk || 1); return b; }
function camelBuf(k) {
  const P = [{ f: 74, d: 2.1, gur: .8, m: 1 }, { f: 92, d: 1.5, gur: .35, m: 1.06 }, { f: 138, d: 1.05, gur: .15, m: 1.32 }, { f: 82, d: .7, gur: .5, m: 1 }][k], sr = 22050, n = Math.round(sr * P.d), d = new Float32Array(n), F = [0, 1, 2, 3].map(() => reson(sr));
  let ph = 0, cyc = 0, amp = 1, slow = 0, st = 0, gp = 0, gr = 19, lp = 0, hp = 0;
  for (let i = 0; i < n; i++) {
    const u = i / n, open = Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.08)), .7);
    if (!(i & 63)) { st = rnd(); slow += (st - slow) * .08; gr += (15 + Math.random() * 12 - gr) * .05; F[0].set((330 + 300 * open) * P.m, 95); F[1].set((840 + 330 * open) * P.m, 140); F[2].set(1950 * P.m + slow * 260, 230); F[3].set(2900 * P.m, 340); }
    const f = P.f * (.84 + .34 * Math.sin(Math.PI * Math.pow(u, .75)) + slow * .35); ph += f / sr; if (ph >= 1) { ph -= 1; cyc++; amp = (cyc & 1 ? .58 : 1) * (.72 + .5 * Math.random()); }
    /* نبضة الحبال: فتحة ثم قفلة حادة */ const g = ph < .62 ? Math.sin(Math.PI * ph / .62) * .5 : -1.5 * Math.exp(-(ph - .62) * 17), w = rnd(); lp += (w - lp) * .45;
    gp += gr / sr; const gg = 1 - P.gur * Math.pow(.5 + .5 * Math.sin(6.2832 * gp), 2) * Math.min(1, u * 5) * (u < .8 ? 1 : (1 - u) * 5);
    const x = (g * amp + lp * (.16 + .3 * (1 - open)) * (ph < .6 ? 1 : .3)) * gg; let y = F[0].run(x) * 1.15 + F[1].run(x) * .85 + F[2].run(x) * .42 + F[3].run(x) * .22; y += x * .02;
    const e = Math.min(1, u * P.d / .11) * Math.min(1, (1 - u) * P.d / .34); hp += (y - hp) * .012; d[i] = Math.tanh((y - hp) * 3.2) * e * e;
  }
  return norm(d, sr);
}
/* الصقر: صيحات حادة متقطعة «كَك كَك»، أو صيحة طويلة تنزل، ومعها صدى البر */
function falconBuf(k) {
  const sr = 32000, L = k ? [[0, .62, 1]] : [0, 1, 2, 3, 4, 5, 6].map(i => [i * .185 + Math.random() * .02, .12, .65 + .35 * Math.sin(Math.PI * (i + 1) / 8)]), len = (k ? .62 : 1.45) + 1, n = Math.round(sr * len), d = new Float32Array(n);
  L.forEach(([t0, dur, A]) => {
    const i0 = Math.round(t0 * sr), m = Math.round(dur * sr), base = k ? 1 : .96 + Math.random() * .08; let ph = 0, j = 0, r = 0;
    for (let i = 0; i < m; i++) { const u = i / m; if (!(i & 15)) j += (rnd() - j) * .25; r += 6.2832 * (k ? 78 : 125) / sr; const f = (k ? 1320 - 330 * u + 120 * Math.sin(Math.PI * Math.min(1, u * 5)) : 960 + 420 * Math.sin(Math.PI * Math.pow(u, .7)) ) * base * (1 + j * .05); ph += 6.2832 * f / sr;
      const rough = .62 + .38 * Math.sin(r + j * 2), e = Math.min(1, u * dur / .012) * Math.pow(Math.min(1, (1 - u) * dur / (k ? .22 : .05)), 1.3); d[i0 + i] += A * e * rough * (.38 * Math.sin(ph) + .85 * Math.sin(2 * ph + .6) + .6 * Math.sin(3 * ph + 1.1) + .32 * Math.sin(4 * ph) + .16 * Math.sin(5 * ph) + rnd() * .12); }
  });
  let l = 0; const src = d.slice(); [[.09, .2], [.21, .14], [.37, .09], [.58, .055]].forEach(([t, g]) => { const o = Math.round(t * sr); l = 0; for (let i = o; i < n; i++) { l += (src[i - o] - l) * .3; d[i] += l * g; } });
  return norm(d, sr);
}
/* القطا: نداءه «قطا قطا» من السرب كله */
function qataBuf() {
  const sr = 32000, n = Math.round(sr * 3.4), d = new Float32Array(n);
  for (let c = 0; c < 9; c++) { const t0 = .1 + c * .32 + Math.random() * .12, A = .4 + .6 * Math.random(), b = .92 + Math.random() * .2; [[0, .07, 1150, 1500], [.12, .16, 1500, 1050]].forEach(([o, du, f0, f1]) => { let ph = 0; const i0 = Math.round((t0 + o) * sr), m = Math.round(du * sr); for (let i = 0; i < m && i0 + i < n; i++) { const u = i / m, f = (f0 + (f1 - f0) * u) * b; ph += 6.2832 * f / sr; const e = Math.min(1, u * 9) * Math.pow(1 - u, .8), am = .6 + .4 * Math.sin(6.2832 * 62 * i / sr); d[i0 + i] += A * e * am * (Math.sin(ph) + .5 * Math.sin(2 * ph + .5) + .25 * Math.sin(3 * ph) + rnd() * .1); } }); }
  return norm(d, sr);
}
/* عواء الذيب: يطلع، يطوّل، ثم ينزل بهدوء */
function howlBuf(k) {
  const P = [{ d: 3.6, a: 330, b: 610, e: 390 }, { d: 2.9, a: 390, b: 720, e: 470 }, { d: 4.1, a: 290, b: 540, e: 320 }][k], sr = 22050, n = Math.round(sr * (P.d + 1.1)), d = new Float32Array(n), m = Math.round(sr * P.d); let ph = 0, lp = 0, wob = 0, sl = 0;
  for (let i = 0; i < m; i++) { const u = i / m, up = Math.min(1, u / .17), dn = Math.max(0, (u - .62) / .38); if (!(i & 127)) sl += (rnd() - sl) * .05; wob += (sl - wob) * .002;
    const f = (P.a + (P.b - P.a) * (up * up * (3 - 2 * up)) - (P.b - P.e) * dn * dn) * (1 + .006 * Math.sin(6.2832 * 4.7 * i / sr) * Math.min(1, u * 3) + wob * .1) * (k === 1 && u > .4 && u < .46 ? 1.09 : 1); ph += 6.2832 * f / sr;
    const e = Math.min(1, u * 7) * Math.pow(1 - u, .55), br = .35 + .65 * Math.sin(Math.PI * Math.min(1, u * 1.2)); lp += (rnd() - lp) * .25;
    d[i] = e * (Math.sin(ph) + .42 * br * Math.sin(2 * ph + .4) + .2 * br * Math.sin(3 * ph + 1) + .07 * br * Math.sin(4 * ph) + lp * .1); }
  /* صدى البر */ [[.19, .24], [.37, .17], [.61, .11], [.93, .07]].forEach(([t, g]) => { const o = Math.round(t * sr); for (let i = n - 1; i >= o; i--) d[i] += d[i - o] * g; });
  return norm(d, sr);
}
/* v: القوة، pan: يمين ويسار، far: كل ما بعد خفّت الحدّة */
export function cry(kind, v, pan, far) {
  if (!ctx || muted || ctx.state !== 'running' || v < .004) return;
  const key = kind === 'howl' ? 'w' + Math.floor(Math.random() * 3) : kind === 'qata' ? 'q0' : kind === 'falcon' ? 'f' + (Math.random() < .35 ? 1 : 0) : 'c' + (kind === 'grunt' ? 3 : kind === 'calf' ? 2 : Math.random() < .5 ? 0 : 1), b = CB[key] || (CB[key] = key[0] === 'w' ? howlBuf(+key[1]) : key[0] === 'q' ? qataBuf() : key[0] === 'f' ? falconBuf(+key[1]) : camelBuf(+key[1]));
  const s = ctx.createBufferSource(), g = mkGain(v), f = filt('lowpass', (key[0] === 'c' ? 5200 : 9000) * (1 - .72 * Math.min(1, far || 0)), .5); s.buffer = b; s.playbackRate.value = .94 + Math.random() * .12; s.connect(f); f.connect(g);
  if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = Math.max(-.8, Math.min(.8, pan || 0)); g.connect(p); p.connect(master); } else g.connect(master); s.start();
}
export function sfx(name) {
  if (!ctx || muted) return;
  switch (name) {
    case 'tick': burst(.025, .16, 'bandpass', 3200, 1.4); tone(1900, .03, 'sine', .05); break;
    case 'ok': strike([1580, 4361, 8532], [.9, .45, .2], [1, .35, .12], .13); burst(.05, .05, 'highpass', 6000, .7); break;
    case 'bad': tone(150, .34, 'sawtooth', .13, 0, 85); burst(.3, .08, 'lowpass', 400, .7); break;
    case 'buy': strike([2870, 4410, 6080], [.28, .2, .12], [1, .55, .3], .08); strike([3260, 5020, 6930], [.24, .17, .1], [1, .5, .3], .07, .075); burst(.04, .06, 'highpass', 5000, 1, .07); break;
    case 'deny': tone(170, .14, 'sine', .28, 0, 110); burst(.08, .12, 'lowpass', 700, .8); tone(160, .14, 'sine', .22, .14, 105); burst(.08, .1, 'lowpass', 650, .8, .14); break;
    case 'start': { /* دينمو التشغيل يدوّر ثم تشتغل المكينة */
      const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(), f = filt('bandpass', 1100, 1.2); o.type = 'sawtooth'; o.frequency.setValueAtTime(120, t); o.frequency.linearRampToValueAtTime(175, t + .3); o.frequency.setValueAtTime(175, t + .85);
      envG(g, t, .05, .05, .95, .08); o.connect(f); f.connect(g); g.connect(master); o.start(t); o.stop(t + 1);
      burst(.04, .2, 'bandpass', 2200, 1.5); startEv('start'); break; }
    case 'stuck': /* السيارة تغوص: خبطة ثقيلة ورمل ينهال والمكينة تتعب، وبعدها الرمل يستقر حولها */
      burst(.45, .35, 'lowpass', 160, .9, 0, 70, BN); burst(1.2, .14, 'bandpass', 1800, .6, .05, 700, GR); burst(.3, .2, 'lowpass', 130, .9, 1.55, 60, BN); burst(1.6, .07, 'highpass', 2400, .6, 1.7, 1200, GR); break;
    case 'dig': scoop(0, .15); scoop(.85, .13); break;
    case 'rope': /* الحبل ينربط: طقّة الحلقة الحديد ثم يشتد */
      strike([1240, 2710, 4630], [.16, .1, .06], [1, .6, .35], .16, .05); strike([1410, 3050, 5210], [.2, .12, .07], [1, .6, .3], .15, .32); creak(.6, .8, .1, 420); break;
    case 'free': scoop(0, .1); creak(1.2, 1.6, .1, 360); break;
    case 'tow': /* الواير ينشد ثم يسحب */ strike([1240, 2710, 4630], [.16, .1, .06], [1, .6, .35], .12); creak(.3, 1.9, .12, 330); break;
    case 'air': /* تنسيم: حسّ الهوا يطلع من البلف ويخف مع نقص الضغط */
      burst(3.3, .13, 'highpass', 4200, .7, .5, 2300, WN); burst(3.3, .07, 'bandpass', 6800, 1.4, .5, 3600, WN); strike([3100, 5200], [.05, .04], [1, .5], .06, .4); strike([2700, 4800], [.05, .04], [1, .5], .06, 3.9); break;
    case 'go': burst(.5, .1, 'bandpass', 1500, .6, .1, 800, GR); break;
    case 'storm': burst(3.4, .2, 'bandpass', 350, .7, 0, 900, PN); burst(3, .09, 'highpass', 2800, .6, .3, 4200, GR); break;
    case 'well': { /* دلو ينزل بالبير ويطلع موية */
      creak(0, .7, .07, 620); burst(.35, .22, 'bandpass', 700, .8, .8, 1500, PN); burst(.5, .1, 'highpass', 2200, .7, .85); for (let i = 0; i < 9; i++) drip(.95 + i * .11 + Math.random() * .09, .09 * (1 - i / 12)); break; }
    case 'gold': /* عملات تنكب وتتصادم */
      for (let i = 0; i < 9; i++) { const f = 2600 + Math.random() * 1500; strike([f, f * 1.54, f * 2.13], [.22, .15, .09], [1, .55, .3], .09 + Math.random() * .05, i * .06 + Math.random() * .05); } break;
    case 'barrel': strike([210, 487, 913, 1610], [.4, .3, .18, .1], [1, .7, .5, .3], .3); burst(.12, .5, 'lowpass', 400, .8, 0, 160, BN); sfx('fuel'); break;
    case 'fuel': { /* سكب بنزين من جالون: قرقرة متقطعة */
      burst(1.5, .07, 'bandpass', 900, .7, .05); let t = .05;
      for (let i = 0; i < 8; i++) { const f0 = 160 + Math.random() * 120; tone(f0, .07, 'sine', .16, t, f0 * 2.3); burst(.04, .05, 'lowpass', 1400, .8, t); t += .12 + Math.random() * .1; }
      break; }
    case 'night': /* بومة تكوكي من بعيد */
      [[0, .42], [.75, .3], [1.12, .55]].forEach(([w, d]) => { tone(318, d, 'sine', .07, w + .5, 292); burst(d, .025, 'bandpass', 320, 5, w + .5); }); break;
    case 'rainstart': burst(2.2, .12, 'bandpass', 500, .6, 0, 1200, PN); break;
    case 'thunder': { ensureRain(); let i = Math.floor(Math.random() * 3); if (!TH[i]) i = TH.findIndex(x => x); if (i < 0) { i = 1; TH[1] = thunderBuf(.5); } playBuf(TH[i], .75 - i * .15, .88 + Math.random() * .22, 'lowpass', i ? 900 : 6000); break; }
    case 'win': honk(0, .16, 415, 498, .07); honk(.24, .16, 415, 498, .07); honk(.48, .7, 415, 498, .07); honk(.35, .5, 372, 447, .05); break;
    case 'pad': /* خف الجمل على الرمل، ومعه أنين خفيف من جلد الشداد */
      burst(.1, .5, 'lowpass', 240, .8, 0, 110, BN); burst(.13, .6, 'bandpass', 1900 + Math.random() * 700, .7, .015, 1100, GR); if (Math.random() < .3) burst(.09, .12, 'bandpass', 430 + Math.random() * 160, 12, .05, 520); break;
    /* مدينة الأسرة */
    case 'mud': for (let i = 0; i < 5; i++) { const w = i * .24 + Math.random() * .04; burst(.16, .95 - i * .05, 'lowpass', 210, .9, w, 90, BN); burst(.1, .418, 'bandpass', 900 + Math.random() * 400, .8, w, 420, PN); } scoop(.5, .095); break;
    case 'wood': for (let i = 0; i < 4; i++) { const w = i * .26 + Math.random() * .05; burst(.045, 1.3, 'bandpass', 780 + Math.random() * 160, 5, w); burst(.05, .78, 'lowpass', 300, .8, w, 140, BN); } break;
    case 'chisel': for (let i = 0; i < 6; i++) { const w = i * .17 + Math.random() * .04, f = 2300 + Math.random() * 500; strike([f, f * 1.63, f * 2.41], [.07, .05, .03], [1, .5, .3], .16, w); burst(.05, .308, 'bandpass', 1700, 1.5, w, 900, GR); } burst(.7, .352, 'bandpass', 1500, .6, .9, 600, GR); break;
    case 'plant': scoop(0, .168); burst(1.1, .72, 'highpass', 2600, .6, .35, 4200, GR); burst(.8, .528, 'bandpass', 3400, .7, .9, 2400, GR); break;
    case 'crumble': burst(1.5, .35, 'lowpass', 420, .7, 0, 90, BN); burst(1.7, .21, 'bandpass', 1500, .6, .05, 500, GR); for (let i = 0; i < 9; i++) burst(.09, .21, 'lowpass', 500 + Math.random() * 500, .8, .1 + Math.random() * 1.1, 160, PN); break;
    case 'bid': burst(.05, 1, 'bandpass', 640, 4); burst(.06, .6, 'lowpass', 260, .8, 0, 120, BN); break;
    case 'sold': [0, .22].forEach(w => { burst(.06, 1.35, 'bandpass', 560, 4, w); burst(.09, .9, 'lowpass', 240, .8, w, 100, BN); }); setTimeout(() => sfx('gold'), 420); break;
    case 'camels': for (let i = 0; i < 9; i++) setTimeout(() => sfx('pad'), i * 380 + Math.random() * 90); break;
    case 'fireworks': for (let i = 0; i < 6; i++) { const w = i * .55 + Math.random() * .2; burst(.4, .06, 'bandpass', 1300, 5, w, 2600); burst(.5, .85, 'lowpass', 260, .8, w + .4, 70, BN); for (let k = 0; k < 14; k++) burst(.03, .119 * Math.random(), 'highpass', 3000, .7, w + .5 + Math.random() * .7); } break;
    /* أنت وحظك: ورقة تنسحب، تنقلب، وتنحط على الطاولة */
    case 'card': burst(.09, .3, 'highpass', 2600, .7, 0, 5200); burst(.05, .22, 'bandpass', 1500, 1.4, .05); break;
    case 'flip': burst(.42, .26, 'bandpass', 700, .8, 0, 2600, PN); burst(.05, .5, 'bandpass', 1900, 1.6, .38); break;
    case 'land': burst(.05, .5, 'bandpass', 900, 1.6); burst(.08, .4, 'lowpass', 260, .8, 0, 120, BN); break;
    case 'dbl': strike([1580, 4361, 8532], [.7, .4, .2], [1, .35, .12], .12); strike([2100, 5790, 9100], [.9, .45, .2], [1, .35, .12], .12, .2); break;
    case 'swipe': burst(.3, .5, 'bandpass', 600, .7, 0, 3400, PN); burst(.26, .4, 'bandpass', 3000, .8, .22, 700, PN); break;
    case 'shield': strike([410, 1130, 2210, 3650], [1.1, .7, .4, .2], [1, .7, .45, .3], .2); burst(.05, .4, 'bandpass', 2400, 1.5); break;
    case 'camera': burst(.03, .5, 'highpass', 2600, .8); burst(.05, .4, 'bandpass', 1400, 1.2, .07); break;
    /* لاسلكي: فتحة الخط وخشخشة ثم قفلته */
    case 'radio': burst(.03, .5, 'bandpass', 1500, 1.6); burst(.3, .16, 'bandpass', 2100, .9, .04, 1700); for (let i = 0; i < 5; i++) burst(.02, .22 * Math.random(), 'bandpass', 2600, 2, .06 + Math.random() * .25); burst(.035, .4, 'bandpass', 1100, 1.8, .36); break;
    /* الضب يشرد: رمل يتطاير من مخالبه */
    case 'scurry': for (let i = 0; i < 11; i++) burst(.05, 6 * (.5 + Math.random() * .5), 'bandpass', 2600 + Math.random() * 1400, .8, i * .075 + Math.random() * .02, 1500, GR); burst(.5, 3, 'bandpass', 1500, .6, .85, 600, GR); break;
    /* جناح الصقر */
    case 'wing': burst(.17, .3, 'bandpass', 620, .8, 0, 240, PN); burst(.09, .1, 'highpass', 2200, .7, .03, 1500, PN); break;
    /* مسح الزعفران على الرقبة */
    case 'saffron': for (let i = 0; i < 5; i++) { const w = 1.35 + i * .4 + Math.random() * .05; burst(.27, 5, 'bandpass', 1500 + Math.random() * 500, .6, w, 850, GR); burst(.14, .5, 'lowpass', 300, .8, w, 130, BN); } setTimeout(() => cry('grunt', .6, .1, .1), 1900); setTimeout(() => cry('camel', .5, .1, .1), 3300); break;
    case 'horn': honk(0, .45, 415, 498, .07); break;
    /* مطبخ الكشتة: ضربة النجر، صبة القهوة، موية على الجمر، حطب يطيح على النار، حبات البن في المحماسة */
    case 'najr': { const f = 1180 + Math.random() * 90; strike([f, f * 2.32, f * 3.71, f * 5.2], [.5, .3, .16, .08], [1, .5, .3, .14], .1); burst(.04, .3, 'bandpass', 1500, 2, 0, 700, GR); break; }
    case 'pour': for (let i = 0; i < 11; i++) drip(i * .1 + Math.random() * .05, .03 + .01 * Math.random()); burst(1.1, .05, 'bandpass', 1500, .8, 0, 2600, PN); break;
    case 'hiss': burst(2.2, .28, 'highpass', 2600, .6, 0, 6500, WN); burst(1.4, .2, 'bandpass', 900, .7, .05, 500, PN); break;
    case 'logs': for (let i = 0; i < 3; i++) { const w = i * .16 + Math.random() * .05; burst(.05, .9, 'bandpass', 620 + Math.random() * 200, 5, w); burst(.07, .6, 'lowpass', 260, .8, w, 120, BN); } burst(.9, .12, 'bandpass', 1800, .7, .3, 3200, GR); break;
    case 'fireup': burst(1.6, .3, 'lowpass', 300, .7, 0, 900, BN); for (let i = 0; i < 12; i++) burst(.02, .25 * Math.random(), 'bandpass', 2200 + Math.random() * 2600, 3, .1 + Math.random() * 1.3); break;
    case 'roast': for (let i = 0; i < 16; i++) burst(.03, .22 * (.4 + Math.random()), 'bandpass', 2300 + Math.random() * 1500, 2.5, i * .11 + Math.random() * .05, 1500, GR); break;
    case 'sizzle': burst(2.4, .12, 'highpass', 3800, .6, 0, 5200, WN); for (let i = 0; i < 14; i++) burst(.02, .14 * Math.random(), 'highpass', 4200, 1, Math.random() * 2); break;
    case 'cloth': burst(.4, .35, 'bandpass', 700, .7, 0, 1600, PN); burst(.25, .25, 'lowpass', 420, .8, .25, 160, BN); break;
    case 'sand': scoop(0, .13); break;
    case 'gulp': burst(.05, .4, 'bandpass', 900, 1.6); strike([2350, 5100], [.16, .08], [1, .4], .05); break;
  }
}
/* حساب دورات المكينة: قيرات تطلع وتنزل وقت المشي، تفحيط وقت الغراز، وسلانسيه وقت الوقوف */
/* المكينة تتبع السيارة نفسها: الدورات من سرعتها وغيارها، والدعسة من تسارعها وميلان الأرض. توقف السيارة يوقف صوت المشي على طول، وبعد ثواني تنطفي المكينة */
const GS = [0, 4.2, 8, 12.5, 18, 30];
function engineTarget(dt, s) {
  if (E.ev) { E.evT += dt; const r = E.ev(E.evT); if (r) return r; E.ev = null; }
  const c = s.car; if (!c) { E.gear = 0; E.off = 9; return { rpm: 780, thr: 0, vol: 0, k: 3 }; }
  if (c.on) E.off = 0; else E.off = (E.off || 0) + dt; const idle = 780 + 20 * Math.sin(s.t * 1.7);
  if (c.slip > 8) { E.gear = 1; const q = Math.min(1, c.slip / 22), w = Math.sin(s.t * 2.3) * .5 + Math.sin(s.t * 5.3 + 1) * .3; return { rpm: 1500 + 2200 * q + 350 * w, thr: .45 + .45 * q, vol: .17 * c.k, spray: q * c.k, k: 5 }; }
  if (c.v > .15 || c.slip > .8) {
    let g = Math.max(1, E.gear); if (E.shift > 0) E.shift -= dt; else { if (g < 5 && c.v > GS[g]) { g++; E.shift = .28; } else if (g > 1 && c.v < GS[g - 1] * .72) { g--; E.shift = .15; } } E.gear = g;
    const rpm = Math.max(idle + 120, 900 + (c.v + c.slip * .35) / GS[g] * 1750), thr = E.shift > 0 ? .1 : Math.max(.06, Math.min(1, .28 + c.acc * .3 + Math.max(0, c.up) * 1.6 + (c.slip > .8 ? .25 : 0)));
    return { rpm: rpm + thr * 260, thr, vol: (.075 + .085 * thr) * c.k, roll: Math.min(1, c.v / 9) * c.k, spray: Math.min(.25, c.slip * .05) * c.k, k: 6 };
  }
  E.gear = 0; return { rpm: idle, thr: .06, vol: .055 * c.k * Math.max(0, Math.min(1, 1 - (E.off - 2.2) / 1.2)), k: 3.5 };
}
/* أصوات القافلة: ريح ورمل، وماء ونخيل قريب الواحة، بدون مكينة */
let oas = null;
export function caravanFrame(dt, s) {
  if (!ctx || ctx.state !== 'running') return;
  E.ev = null; if (eng) [eng.eg, eng.rg, tyre.rollG, tyre.crG, tyre.sprG, tyre.digG, camp.fg].forEach(g => tw(g.gain, 0, .1));
  if (wet) [wet.rg, wet.rg2, wet.rg3].forEach(g => tw(g.gain, 0, .3)); if (nite) tw(nite.cg.gain, 0, .3);
  const sto = s.storm || 0, o = s.oasis || 0;
  tw(amb.wg.gain, .075 * (1 - o * .5) + sto * .1, .8); tw(amb.hg.gain, .016 * (1 - o) + sto * .03, .6); tw(amb.sg.gain, sto * .26, .4); tw(amb.sgr.gain, sto * .06, .4);
  if (o > 0 && !oas) bus('env', () => {
    const lap = mkGain(0), m1 = mkGain(.6), f1 = filt('bandpass', 620, .8); lfo(.37, .35, m1.gain); lfo(.23, .25, m1.gain); lfo(.31, 180, f1.frequency); chain(loopSrc(PN), [f1, m1, lap]);
    const lf = mkGain(0), m2 = mkGain(.55); lfo(.17, .3, m2.gain); lfo(.41, .2, m2.gain); chain(loopSrc(GR, .7), [filt('highpass', 2600), filt('lowpass', 8000), m2, lf]);
    oas = { lap, lf, t: 0 };
  });
  if (oas) { tw(oas.lap.gain, o * .16, .6); tw(oas.lf.gain, o * .09, .6); oas.t -= dt; if (oas.t < 0) { oas.t = .3 + Math.random() * 1.6; if (o > .2) drip(0, .02 * o); } }
}
/* سباق الهجن: ريح الميدان، ومكاين السيارات من بعيد، ودقة خفاف المطايا على المضمار */
let hfN = 0;
export function hejinFrame(dt, s) {
  if (!ctx || ctx.state !== 'running') return;
  caravanFrame(dt, { storm: s.storm, oasis: 0 }); hfN = Math.max(0, hfN - dt * 26);
  const q = s.q ? .4 : 1, r = Math.min(1, s.v / 11); tw(amb.wg.gain, .05 * q + s.storm * .1 + r * .025 * q, .6);
  if (eng) { eng.es.playbackRate.setTargetAtTime(1.5 + r * .7, ctx.currentTime, .3); eng.drive.gain.setTargetAtTime(.9, ctx.currentTime, .2); eng.elp.frequency.setTargetAtTime(950, ctx.currentTime, .2); tw(eng.eg.gain, .05 * s.car * r * q, .4); tw(tyre.rollG.gain, .045 * s.car * r * q, .4); tw(tyre.crG.gain, .02 * s.car * r * q, .4); }
}
export function hoof(k) {
  if (!ctx || muted || ctx.state !== 'running' || hfN > 9) return; hfN++;
  burst(.09, .34 * k, 'lowpass', 190 + Math.random() * 70, .8, 0, 85, BN); burst(.07, .2 * k, 'bandpass', 1500 + Math.random() * 900, .7, .008, 900, GR);
}
/* أصوات مدينة الأسرة: ريح البر، والواحة وسط المدن، والمطر والعاصفة، وصراصير الليل وفتايل الفوانيس */
export function madinaFrame(dt, s) {
  if (!ctx || ctx.state !== 'running') return;
  if (!s.on) { [amb.wg, amb.hg, amb.sg, amb.sgr].forEach(g => tw(g.gain, 0, .2)); if (oas) { tw(oas.lap.gain, 0, .2); tw(oas.lf.gain, 0, .2); } if (wet) [wet.rg, wet.rg2, wet.rg3].forEach(g => tw(g.gain, 0, .2)); if (nite) tw(nite.cg.gain, 0, .2); return; }
  caravanFrame(dt, { storm: s.storm, oasis: s.oasis });
  if (s.rain > .05 || wet) { const w = ensureRain(); tw(w.rg.gain, .22 * s.rain, 1); tw(w.rg2.gain, .09 * s.rain, 1.2); tw(w.rg3.gain, .015 * s.rain, 1); }
  if (s.night > .3 || nite) tw(ensureNight().cg.gain, .045 * s.night * (1 - s.rain), 1.5);
}
/* طقطقة الحطب */
function crackle(dt, k) {
  crT -= dt; if (crT < 0) { crT = .04 + Math.random() * .2; if (k > 0) { const t = ctx.currentTime, src = ctx.createBufferSource(); src.buffer = WN; const f = filt('bandpass', 1800 + Math.random() * 3500, 3), gg = ctx.createGain(); gg.gain.setValueAtTime(0, t); gg.gain.linearRampToValueAtTime(.05 * k * Math.random(), t + .004); gg.gain.exponentialRampToValueAtTime(.0001, t + .03 + Math.random() * .05); src.connect(f); f.connect(gg); gg.connect(master); src.start(t, Math.random() * 2); src.stop(t + .12); } }
}
/* أصوات مجلس «أنت وحظك»: نار هادية وصراصير الليل ونسمة خفيفة */
export function majlisFrame(dt) {
  if (!ctx || ctx.state !== 'running') return;
  caravanFrame(dt, { storm: 0, oasis: 0 }); tw(amb.wg.gain, .03, .8); tw(amb.hg.gain, 0, .6);
  if (camp) tw(camp.fg.gain, .03, .5); tw(ensureNight().cg.gain, .03, 1.5); crackle(dt, .9);
}
/* أصوات النفود في مطبخ الكشتة: هوا، ونار تطقطق على قد لهبها، وصراصير الليل */
export function kashtaFrame(dt, s) {
  if (!ctx || ctx.state !== 'running') return;
  caravanFrame(dt, { storm: s.wind, oasis: 0 }); tw(amb.wg.gain, .035 + s.wind * .14, .8); tw(amb.hg.gain, .006 + s.wind * .03, .6); if (camp) tw(camp.fg.gain, .035 * s.fire, .5);
  if (s.night > .3 || nite) tw(ensureNight().cg.gain, .035 * s.night * (1 - s.wind * .7), 1.5); if (s.fire > .05) crackle(dt, s.fire);
}
/* كل إطار: يضبط الأصوات الدائمة حسب المشهد */
export function audioFrame(dt, s) {
  if (!ctx || ctx.state !== 'running') return;
  dt = Math.min(dt, .1);
  const env = s.env, now = ctx.currentTime;
  if (env !== lastEnv) { if (lastEnv === 'day' && env === 'night') sfx('night'); if (env === 'rain' && lastEnv !== 'rain') sfx('rainstart'); lastEnv = env; }
  /* رياح */
  tw(amb.wg.gain, (env === 'night' ? .07 : env === 'rain' ? .12 : .06) * (s.title ? .7 : 1), .8);
  const sto = s.storm || 0; tw(amb.hg.gain, (env === 'rain' ? 0 : .012) + sto * .03, .6); tw(amb.sg.gain, sto * .26, .4); tw(amb.sgr.gain, sto * .06, .4);
  /* مطر */
  if (env === 'rain' || wet) { const w = ensureRain(), on = env === 'rain' ? 1 : 0; tw(w.rg.gain, .22 * on, 1); tw(w.rg2.gain, .09 * on, 1.2); tw(w.rg3.gain, .015 * on, 1); }
  /* صراصير الليل */
  if (env === 'night' || nite) { const n = ensureNight(); tw(n.cg.gain, env === 'night' ? .045 : 0, 1.5); }
  /* رعد عشوائي مع المطر */
  if (env === 'rain') { thunderT -= dt; if (thunderT < 0) { thunderT = 10 + Math.random() * 18; sfx('thunder'); } } else thunderT = 3 + Math.random() * 4;
  /* المكينة */
  const g = engineTarget(dt, s);
  if (g.lin) E.rpm = Math.min(g.rpm, E.rpm + g.lin * dt); else E.rpm += (g.rpm - E.rpm) * (1 - Math.exp(-dt * (g.k || 3)));
  /* لكل سيارة نبرة مكينة تخصها */
  const EC = [1, .86, 1.14, .93, 1.07, .8, 1.2, .98][((s.car && s.car.id) || 0) % 8], rpm = E.rpm, thr = g.thr;
  eng.es.playbackRate.setTargetAtTime(Math.max(.15, rpm / REF * EC), now, .04);
  eng.drive.gain.setTargetAtTime(.7 + thr * 1.6, now, .08);
  eng.elp.frequency.setTargetAtTime(Math.min(5500, 850 + thr * 1500 + Math.max(0, rpm - 750) * .5), now, .08);
  tw(eng.eg.gain, g.vol, .12);
  tw(eng.rg.gain, g.vol ? thr * Math.min(1, rpm / 4000) * .05 : 0, .12); eng.roar.frequency.setTargetAtTime(500 + rpm * .12, now, .1);
  /* الكفرات والرمل */
  const spray = g.spray || 0, roll = g.roll || 0;
  tw(tyre.sprG.gain, spray * .17, .1); tw(tyre.digG.gain, spray * .14, .12);
  tw(tyre.rollG.gain, roll * .08, .12); tw(tyre.crG.gain, roll * .03, .12);
  if (roll > .3 && Math.random() < dt * .6) squeak(.02 + Math.random() * .025);
  /* نار المخيم: هدير وطقطقة */
  tw(camp.fg.gain, s.campNear > 0 && env !== 'rain' ? .035 * s.campNear : 0, .5);
  crackle(dt, env !== 'rain' ? s.campNear : 0);
}
