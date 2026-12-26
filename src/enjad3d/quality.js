/* مستوى الرسم: 0 خفيف، 1 متوسط، 2 عالي. تلقائي: نبدأ بتقدير من الجهاز، ثم نقيس سلاسة الحركة وننزل لو تقطّعت، ونحفظ النتيجة لهالجهاز */
const g = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, s = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } };
const guess = () => { const n = navigator, c = n.hardwareConcurrency || 4, m = n.deviceMemory || 8, sm = Math.min(screen.width, screen.height) < 600; return c <= 4 || m <= 4 ? 0 : sm ? (c >= 8 ? 1 : 0) : c >= 12 && m >= 8 ? 2 : 1; };
export const Q = { mode: g('njQ') || 'auto', lv: 1, dpr: 1, cam: g('njCam') || 'mid', fa: 0, bad: 0, w: 0, on: null };
const autoLv = () => { const a = g('njQa'); return a == null || a === '' ? guess() : +a; };
Q.lv = Q.mode === 'auto' ? autoLv() : { lo: 0, mid: 1, hi: 2 }[Q.mode] == null ? 1 : { lo: 0, mid: 1, hi: 2 }[Q.mode];
/* دقة الصورة لكل مستوى: ما نرسم نقاط أكثر من اللي يلاحظها أحد */
Q.maxDpr = () => { const d = window.devicePixelRatio || 1, px = (window.innerWidth || 1280) * (window.innerHeight || 720), lim = [1.1e6, 2.1e6, 3.7e6][Q.lv]; return Math.max(.6, Math.min(d, [1, 1.35, 1.6][Q.lv], Math.sqrt(lim / px))); };
/* كرت مدمج مع المعالج (إنتل وما شابهه): ما نبدأ بالعالي حتى لو المعالج قوي */
Q.gpu = () => { if (Q.seen) return; Q.seen = 1; try { const c = document.createElement('canvas'), x = c.getContext('webgl2'), e = x.getExtension('WEBGL_debug_renderer_info'), n = String(x.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : x.RENDERER)); Q.name = n; const l = x.getExtension('WEBGL_lose_context'); if (l) l.loseContext(); if (Q.mode === 'auto' && !g('njQa')) { if (/SwiftShader|Software|Basic Render|llvmpipe/i.test(n)) Q.lv = 0; else if (/HD Graphics|UHD|GMA|Mali-[4T]|Adreno.{0,8}[345]\d\d|PowerVR/i.test(n)) Q.lv = Math.min(Q.lv, /UHD|HD Graphics 6/i.test(n) && Q.lv ? 1 : 0); else if (/Iris|Intel|Vega|Radeon\(TM\) Graphics|Mali|Adreno/i.test(n)) Q.lv = Math.min(Q.lv, 1); } } catch (e) { } };
Q.set = m => { Q.mode = m; s('njQ', m); Q.lv = m === 'auto' ? autoLv() : { lo: 0, mid: 1, hi: 2 }[m]; Q.dpr = 1; Q.bad = 0; Q.fa = 0; Q.w = 0; if (Q.on) Q.on(); };
Q.setCam = c => { Q.cam = c; s('njCam', c); };
Q.camK = () => ({ near: .82, mid: 1, far: 1.38 }[Q.cam] || 1);
/* كل إطار: لو صار أبطى من ٢٦ لقطة بالثانية ثلاث ثواني نخفف الدقة، ثم المستوى */
Q.tune = (dt, cap) => {
  if (Q.mode !== 'auto' || dt > .4) return false; Q.fa = Q.fa ? Q.fa * .96 + dt * .04 : dt; Q.w += dt; if (Q.w < 3) return false;
  if (Q.fa > (cap ? .052 : .036)) { Q.w = 0; Q.fa = 0; if (Q.dpr > .75) Q.dpr *= .8; else if (Q.lv > 0) { Q.lv--; Q.dpr = 1; s('njQa', Q.lv); } else if (Q.dpr > .5) Q.dpr *= .85; else return false; if (Q.lv === 0 || Q.dpr < .8) s('njQa', Q.lv); return true; }
  return false;
};
