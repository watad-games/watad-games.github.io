/* لوحات النقل المباشر المشتركة بين سباق الهجن وإنجاد: الترتيب والفرق، شريط «باقي كم»، وبطاقات المعلومات */
export const AR = n => String(n).replace('.', '٫').replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const put = (e, x) => { if (e && e.textContent !== x) e.textContent = x; };
export function makeHud(root, host, shown) {
  let first = null, rows = {}, el = {}, card = null, q = [], ct = 0, ft = 9, fi = Math.floor(Math.random() * 9), kids = [];
  const box = document.createElement('div'); box.className = 'bck'; host.appendChild(box);
  function grab() {
    const b = document.querySelector(root + ' .njh-board'); if (!b) { first = null; return null; } const r = [...b.querySelectorAll('.njr')]; if (!r.length) return null;
    if (first !== r[0]) { first = r[0]; rows = {}; r.forEach(e => { rows[e.dataset.t] = e; }); const m = document.querySelector(root + ' .njmap'); el = m ? { m, b: m.querySelector('.bcr b'), u: m.querySelector('.bcr span'), sp: m.querySelector('.bcsp'), s: m.querySelector('.njmap-l s') } : {}; kids = m ? [...m.querySelectorAll('.njmap-l>i')] : []; return { fresh: true, r }; }
    return { fresh: false, r };
  }
  /* الصفوف تتبدل أماكنها لما أحد يعدّي أحد */
  function order(o, ch, up) {
    const g = grab(); if (!g || g.r.length !== o.length) return; if (!g.fresh && !ch) return;
    const top = g.fresh ? null : g.r.map(r => { const k = r.getBoundingClientRect(); return [k.left, k.top]; });
    o.forEach((t, i) => { const r = rows[t]; if (!r) return; r.style.order = i + 1; put(r.querySelector('em'), AR(i + 1)); r.classList.toggle('ld', i === 0); r.classList.toggle('hjup', up(t)); });
    if (top) g.r.forEach((r, i) => { const k = r.getBoundingClientRect(), dx = top[i][0] - k.left, dy = top[i][1] - k.top; if ((dx || dy) && r.animate) r.animate([{ translate: dx + 'px ' + dy + 'px' }, { translate: '0 0' }], { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)' }); });
  }
  /* v: {order, gap(t), rem, unit, x[t] من ٠ إلى ١, sp, fin} */
  function live(v) {
    if (!grab()) return; v.order.forEach((t, i) => { const r = rows[t]; if (r) put(r.querySelector('.bcg'), v.st ? 'خط البداية' : i ? v.gap(t) : 'الصدارة'); });
    v.order.forEach((t, i) => { if (kids[t]) kids[t].style.zIndex = 20 - i; }); put(el.b, AR(v.rem)); put(el.u, v.unit); if (v.sp != null) put(el.sp, AR(v.sp)); if (el.m) el.m.classList.toggle('fin', !!v.fin);
    kids.forEach((k, t) => { if (v.x[t] != null) k.style.setProperty('--x', (v.x[t] * 100).toFixed(2) + '%'); }); if (el.s) el.s.style.width = ((v.x[v.order[0]] || 0) * 100).toFixed(2) + '%';
  }
  /* بطاقة تطلع تحت على اليسار: سطر صغير، كلمة كبيرة، وتوضيح */
  function show(c) { card = c; if (shown) shown(c); ct = c.d || 5; box.innerHTML = ''; const a = document.createElement('small'), b = document.createElement('b'), s = document.createElement('span'); a.textContent = c.a; b.textContent = c.b; s.textContent = c.s || ''; box.append(a, b, s); box.style.setProperty('--c', c.c || '#f2a93b'); box.classList.add('on'); }
  function say(a, b, s, c) { if (q.length < 2) q.push({ a, b, s, c, d: 4.2 }); if (card && card.fact) ct = Math.min(ct, .2); }
  function tick(dt, ok, facts) {
    if (card) { ct -= dt; if (!ok) ct = 0; if (ct <= 0) { card = null; box.classList.remove('on'); ft = 13; } return; }
    if (!ok) { ft = Math.max(ft, 4); q.length = 0; return; } if (q.length) return show(q.shift());
    if (facts && (ft -= dt) <= 0) { const f = typeof facts === 'function' ? facts() : facts[fi++ % facts.length]; show({ a: f[0], b: f[1], s: f[2], d: 7, fact: 1 }); }
  }
  return { order, live, say, tick, reset() { first = null; q.length = 0; } };
}
