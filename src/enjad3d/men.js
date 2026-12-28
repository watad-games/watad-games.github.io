/* رجال البر: ثوب وشماغ ملفوف ما تبان منه إلا العيون. جسم واحد مشترك، والحركة تنحسب من مكان اليد والرجل، فالرجل ما تزحلق واليد تمسك الشي نفسه.
   محاور الرجال: +س قدامه، +ص فوق، +ع يمينه */
import * as THREE from 'three';
import { DIR } from './cars.js';
const V3 = THREE.Vector3, Qt = THREE.Quaternion, cl = (v, a, b) => Math.min(b, Math.max(a, v)), ss = (a, b, t) => { const q = cl((t - a) / (b - a), 0, 1); return q * q * (3 - 2 * q); };
let RES = null, LP = null;
/* ===== الملف ===== */
export function loadMen() {
  if (LP) return LP;
  return LP = fetch(DIR + '/man.bin').then(r => { if (!r.ok && r.status) throw new Error(r.status); return r.arrayBuffer(); }).then(b => {
    const n0 = new DataView(b).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n0))); let o = 4 + n0; const take = (T, n) => { const a = new T(b.slice(o, o + n * T.BYTES_PER_ELEMENT)); o += n * T.BYTES_PER_ELEMENT; return a; };
    const n = H.v, q = take(Uint16Array, n * 4), nr = take(Int8Array, n * 4), uv = take(Uint16Array, n * 2), si = take(Uint8Array, n * 4), sw = take(Uint8Array, n * 4), rg = take(Uint8Array, n * 4), ix = take(Uint16Array, H.i), P = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) P[i * 3 + k] = H.lo[k] + q[i * 4 + k] / 65535 * (H.hi[k] - H.lo[k]);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nr, 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2, true)); g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4, true)); g.setIndex(new THREE.BufferAttribute(ix, 1));
    g.boundingSphere = new THREE.Sphere(new V3(0, .9, 0), 1.7); const tx = (f, s) => { const t = new THREE.TextureLoader().load(DIR + '/' + f, () => { if (s && RES) RES.ok = 1; }); if (s) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }; /* الرجال ما يطلعون لين تنزل صورهم، عشان ما يبانون سود */
    RES = { g, rg, H, n, map: tx('man.webp', 1), nm: tx('man_n.webp') }; prep(); slim(); return RES;
  }).catch(e => { LP = null; console.warn('men', e); return null; });
}
export const menReady = () => !!(RES && RES.ok);
/* ===== الهيكل العظمي ===== */
const BI = {}, RP = [], RL = {};
const ax = (d, s, q) => { /* دوران يخلي المحور الأول d والثاني قريب من s */ const x = d.clone().normalize(), z = new V3().crossVectors(x, s).normalize(), y = new V3().crossVectors(z, x); return (q || new Qt()).setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); };
function prep() {
  RES.H.b.forEach((b, i) => { BI[b.n] = i; RP[i] = new V3(...b.h); });
  for (const s of ['_l', '_r']) {
    const p = n => RP[BI[n + s]], sh = p('upperarm'), e = p('lowerarm'), h = p('hand'), f = p('fing1'), t = p('thumb'), hp = p('thigh'), k = p('calf'), a = p('foot'), ln = h.clone().sub(sh).normalize(), pe = e.clone().sub(sh); pe.addScaledVector(ln, -pe.dot(ln)).normalize();
    const fd = f.clone().sub(h).normalize(), th = t.clone().sub(h); th.addScaledVector(fd, -th.dot(fd)).normalize(); const pn = new V3().crossVectors(fd, th).normalize().multiplyScalar(s === '_l' ? -1 : 1);
    RL[s] = { ua: sh.distanceTo(e), la: e.distanceTo(h), ul: hp.distanceTo(k), ll: k.distanceTo(a), qu: ax(e.clone().sub(sh), pe).invert(), ql: ax(h.clone().sub(e), pe).invert(), qt: ax(k.clone().sub(hp), new V3(1, 0, 0)).invert(), qc: ax(a.clone().sub(k), new V3(1, 0, 0)).invert(), qh: ax(fd, pn).invert(), fx: new V3().crossVectors(fd, pn).normalize() };
  }
}
/* الساق تحت الثوب أنحف شوي، عشان ما تطلع منه وهو واقف */
function slim() {
  const p = RES.g.attributes.position, L = [-1, 1].map(s => { const z = n => RP[BI[n + '_l']].z * s > 0 ? RP[BI[n + '_l']] : RP[BI[n + '_r']]; return [z('foot'), z('calf'), z('thigh')]; });
  for (let i = 0; i < RES.n; i++) { const y = p.getY(i); if (RES.rg[i * 4] === 0 || y < .16 || y > .95) continue; const B = L[p.getZ(i) > 0 ? 1 : 0], k = y < B[1].y ? 0 : 1, t = Math.min(1, Math.max(0, (y - B[k].y) / (B[k + 1].y - B[k].y))), x0 = B[k].x + (B[k + 1].x - B[k].x) * t, z0 = B[k].z + (B[k + 1].z - B[k].z) * t, f = 1 - .42 * Math.min(1, (y - .16) / .1); if (Math.hypot(p.getX(i) - x0, p.getZ(i) - z0) > .16) continue; p.setX(i, x0 + (p.getX(i) - x0) * f); p.setZ(i, z0 + (p.getZ(i) - z0) * f); }
}
/* وضعية: أرقام بس، فنقدر نمزج أي ثنتين */
export const STAND = { hip: [0, .955, 0], pr: [0, 0, 0], ch: [.03, 0, 0], hd: [0, 0], fl: [0, .092, -.12], fr: [0, .092, .12], ya: [.12, -.12], ta: [0, 0], hl: [.05, .80, -.27], hr: [.05, .80, .27], el: [-.5, -.1, -.5], er: [-.5, -.1, .5], dl: [.12, -1, .05], dr: [.12, -1, -.05], nl: [0, 0, 1], nr: [0, 0, -1], g: [.35, .35] };
const mixA = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
export const mix = (A, B, k) => { if (k <= 0) return A; if (k >= 1) return B; const o = {}; for (const n in A) o[n] = mixA(A[n], B[n], k); return o; };
export const pose = (o, b) => Object.assign({}, b || STAND, o);
/* ===== حل الوضعية على العظام ===== */
const v = () => new V3(), T1 = v(), T2 = v(), T3 = v(), T4 = v(), T5 = v(), E1 = new THREE.Euler(), WQ = [], WP = [], qa = new Qt(), qb = new Qt(), AX = new V3();
function ik(root, tgt, a, b, pole) { /* ترجع مكان الكوع أو الركبة */
  const d = T1.subVectors(tgt, root); let L = d.length(); const M = (a + b) * .998; if (L > M) { d.multiplyScalar(M / L); L = M; tgt.copy(root).add(d); } const mn = Math.abs(a - b) + .02; if (L < mn) L = mn; d.normalize(); const c = (a * a + L * L - b * b) / (2 * a * L), h = a * Math.sqrt(Math.max(0, 1 - c * c)), p = T2.copy(pole); p.addScaledVector(d, -p.dot(d)); if (p.lengthSq() < 1e-6) p.set(0, 1, 0).addScaledVector(d, -d.y); p.normalize(); return { m: v().copy(root).addScaledVector(d, a * c).addScaledVector(p, h), p: p.clone() };
}
function solve(B, P) {
  const set = (n, q) => { const i = BI[n]; WQ[i] = (WQ[i] || new Qt()).copy(q); }, W = n => WQ[BI[n]], pos = (n, pa) => { const i = BI[n], p = BI[pa]; WP[i] = (WP[i] || v()).subVectors(RP[i], RP[p]).applyQuaternion(WQ[p]).add(WP[p]); return WP[i]; };
  const rot = (yaw, pit, rol) => qa.setFromEuler(E1.set(rol, yaw, -pit, 'YZX'));
  set('pelvis', rot(P.pr[0], P.pr[1], P.pr[2])); WP[0] = (WP[0] || v()).set(...P.hip); const c = P.ch, y0 = P.pr[0];
  set('spine_01', rot(y0 + c[1] * .4, P.pr[1] + c[0] * .45, P.pr[2] + c[2] * .5)); pos('spine_01', 'pelvis'); set('spine_03', rot(y0 + c[1], P.pr[1] + c[0], P.pr[2] + c[2])); pos('spine_03', 'spine_01');
  set('neck_01', rot(y0 + c[1] + P.hd[0] * .4, (P.pr[1] + c[0]) * .6 + P.hd[1] * .4, 0)); pos('neck_01', 'spine_03'); set('head', rot(y0 + c[1] + P.hd[0], P.hd[1], 0)); pos('head', 'neck_01');
  for (const s of ['_l', '_r']) {
    const L = s === '_l', R = RL[s], tg = T3.set(...(L ? P.hl : P.hr)); /* الكتف يرتفع شوي مع اليد المرفوعة */ const up = cl((tg.y - WP[BI.spine_03].y - .25) * .9, 0, .55); qb.setFromAxisAngle(AX.set(1, 0, 0), (L ? 1 : -1) * up); set('clavicle' + s, qa.copy(W('spine_03')).multiply(qb)); pos('clavicle' + s, 'spine_03'); const sh = pos('upperarm' + s, 'clavicle' + s), K = ik(sh, tg, R.ua, R.la, T4.set(...(L ? P.el : P.er)));
    ax(T1.subVectors(K.m, sh), K.p, qa).multiply(R.qu); set('upperarm' + s, qa); WP[BI['lowerarm' + s]] = K.m; ax(T1.subVectors(tg, K.m), K.p, qa).multiply(R.ql); set('lowerarm' + s, qa); WP[BI['hand' + s]] = tg.clone();
    ax(T4.set(...(L ? P.dl : P.dr)), T5.set(...(L ? P.nl : P.nr)), qa).multiply(R.qh); set('hand' + s, qa); const g = P.g[L ? 0 : 1];
    qb.setFromAxisAngle(R.fx, g * 1.35); set('fing1' + s, qa.copy(W('hand' + s)).multiply(qb)); set('fing2' + s, qa.multiply(qb)); qb.setFromAxisAngle(R.fx, g * .6); set('thumb' + s, qa.copy(W('hand' + s)).multiply(qb));
    const hp = pos('thigh' + s, 'pelvis'), an = T3.set(...(L ? P.fl : P.fr)), yw = P.ya[L ? 0 : 1] + y0, kn = ik(hp, an, R.ul, R.ll, T4.set(Math.cos(yw), .12, -Math.sin(yw)));
    ax(T1.subVectors(kn.m, hp), kn.p, qa).multiply(R.qt); set('thigh' + s, qa); WP[BI['calf' + s]] = kn.m; ax(T1.subVectors(an, kn.m), kn.p, qa).multiply(R.qc); set('calf' + s, qa); set('foot' + s, rot(yw, -P.ta[L ? 0 : 1], 0));
  }
  B[0].position.copy(WP[0]); RES.H.b.forEach((b, i) => { if (b.p < 0) B[i].quaternion.copy(WQ[i]); else B[i].quaternion.copy(WQ[b.p]).invert().multiply(WQ[i]); });
}
/* لو اليد ما توصل للشي: الظهر ينحني والوسط ينزل ويتقدم لين توصل. on = أي يد مشغولة */
export function reachFit(P, on) {
  if (!RES) return P; const rq = (y, p, r) => qa.setFromEuler(E1.set(r, y, -p, 'YZX')), d = (a, b) => T1.subVectors(RP[BI[a]], RP[BI[b]]); P.ch = P.ch.slice(); P.hip = P.hip.slice(); const c0 = P.ch[0];
  for (let n = 0; n < 7; n++) { let e = 0, low = 0; const y0 = P.pr[0], c = P.ch; ['_l', '_r'].forEach((s, i) => { if (!on[i]) return; const p = T5.set(...P.hip); rq(P.pr[0], P.pr[1], P.pr[2]); p.add(d('spine_01', 'pelvis').applyQuaternion(qa)); rq(y0 + c[1] * .4, P.pr[1] + c[0] * .45, P.pr[2] + c[2] * .5); p.add(d('spine_03', 'spine_01').applyQuaternion(qa)); rq(y0 + c[1], P.pr[1] + c[0], P.pr[2] + c[2]); p.add(d('clavicle' + s, 'spine_03').applyQuaternion(qa)).add(d('upperarm' + s, 'clavicle' + s).applyQuaternion(qa)); const t = i ? P.hr : P.hl; if (t[0] < p.x - .28) return; const L = Math.hypot(t[0] - p.x, t[1] - p.y, t[2] - p.z) - (RL[s].ua + RL[s].la) * .97; if (L > e) { e = L; low = p.y - t[1]; } });
    P.err = e; if (e < .004) break; P.ch[0] = Math.min(c0 + .85, 1.25, P.ch[0] + e * 1.15); if (low > .1) P.hip[1] = Math.max(.40, P.hip[1] - e * .55); P.hip[0] = Math.min(P.hip[0] + e * .3, .16); }
  return P;
}
/* ===== الألوان: الثوب الشتوي والشماغ يختلفون من واحد لثاني ===== */
const TH = [0xf4f1ea, 0xc9b495, 0x7b6a58, 0xe9e4d8, 0x5d6470, 0xa99f8e, 0x46505c, 0xd9cbb0], _m = {}; let GEO = {};
function geo(i) { if (GEO[i]) return GEO[i]; const g = RES.g.clone(), c = new THREE.Color(TH[i % TH.length]), C = new Float32Array(RES.n * 3); for (const k of ['position', 'normal', 'uv', 'skinIndex', 'skinWeight']) g.setAttribute(k, RES.g.attributes[k]); g.setIndex(RES.g.index); for (let k = 0; k < RES.n; k++) { const t = RES.rg[k * 4] === 0; C[k * 3] = t ? c.r : 1; C[k * 3 + 1] = t ? c.g : 1; C[k * 3 + 2] = t ? c.b : 1; } g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.boundingSphere = RES.g.boundingSphere.clone(); return GEO[i] = g; }
const mat = () => _m.a || (_m.a = new THREE.MeshStandardMaterial({ map: RES.map, normalMap: RES.nm, vertexColors: true, roughness: .92, metalness: 0, side: THREE.DoubleSide }));
export function makeMan(i) {
  const root = new THREE.Group(), B = RES.H.b.map(b => { const o = new THREE.Bone(); o.name = b.n; return o; }); RES.H.b.forEach((b, k) => { if (b.p < 0) B[k].position.copy(RP[k]); else { B[k].position.subVectors(RP[k], RP[b.p]); B[b.p].add(B[k]); } });
  const inv = RP.map(p => new THREE.Matrix4().makeTranslation(-p.x, -p.y, -p.z)), m = new THREE.SkinnedMesh(geo(i), mat()); m.add(B[0]); m.bind(new THREE.Skeleton(B, inv), new THREE.Matrix4()); m.castShadow = m.receiveShadow = true; m.frustumCulled = true; m.boundingSphere = new THREE.Sphere(new V3(0, .9, 0), 1.7); root.add(m);
  return { root, m, B, P: STAND, set(P) { this.P = P; solve(B, P); } };
}
