/* شخص الكشتة: ثوب وشماغ وفروة بلون الأسرة، بدون ملامح وجه.
   نص الجسم التحتي قماش واحد يتشكّل بين وقوف وقرفصاء وتربّع، واليدين تمسك الأغراض بحساب المفاصل. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { cnv, sstep, vnoise } from './sand.js';

const V3 = THREE.Vector3, TAU = Math.PI * 2, lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), gs = (d, w) => Math.exp(-(d * d) / (w * w));
const wrap = a => { while (a > Math.PI) a -= TAU; while (a < -Math.PI) a += TAU; return a; };
/* الزاوية صفر قدام (+z) وتزيد يمين (+x) */
/* شبكة حلقات: f(حلقة، زاوية) ترجع [x,y,z] */
function loft(nr, ns, f, a0, a1) {
  const full = a0 == null, A0 = full ? 0 : a0, A1 = full ? TAU : a1, P = [], U = [], I = [], w = ns + 1;
  for (let i = 0; i < nr; i++) for (let j = 0; j <= ns; j++) { const a = A0 + (A1 - A0) * j / ns; P.push(...f(i / (nr - 1), a)); U.push(j / ns, i / (nr - 1)); }
  for (let i = 0; i < nr - 1; i++) for (let j = 0; j < ns; j++) { const p = i * w + j, q = p + w; I.push(p, p + 1, q, q, p + 1, q + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
  if (full) seam(g, nr, ns); return g;
}
/* نوحّد الإضاءة عند خط الالتقاء عشان ما يبان خياط */
function seam(g, nr, ns) { const n = g.attributes.normal, w = ns + 1; for (let i = 0; i < nr; i++) { const a = i * w, b = a + ns, x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z) || 1; n.setXYZ(a, x / l, y / l, z / l); n.setXYZ(b, x / l, y / l, z / l); } }

/* ===== القماش التحتي: ثلاث جلسات بنفس عدد النقاط ===== */
export const HIP = [.98, .47, .2]; /* ارتفاع الحوض: واقف، مقرفص، متربّع */
const fold = (a, t, k) => 1 + k * (Math.sin(a * 9 + 1.3) * .5 + Math.sin(a * 14 + t * 3) * .5);
const LOW = [
  (t, a, o) => { /* واقف */ const s = Math.sin(a), c = Math.cos(a), y = lerp(.05, .98, t), r = lerp(.215, .158, sstep(0, .75, t)) + o, f = fold(a, t, .035 * (1 - t)); return [s * (r * 1.12) * f, y, c * r * .86 * f]; },
  (t, a, o) => { /* مقرفص: ركبة مرفوعة وركبة على الأرض */ const s = Math.sin(a), c = Math.cos(a), y = lerp(.015, .49, Math.pow(t, .9)), k1 = gs(wrap(a - .46), .42) * gs(t - .78, .42) * .25, k2 = gs(wrap(a + .5), .5) * gs(t - .16, .4) * .25, r = lerp(.3, .165, Math.pow(t, 1.25)) + o, f = fold(a, t, .04 * (1 - t)); return [s * r * 1.12 * f + s * (k1 + k2) * .8, y + k1 * .22, (c * r * f + Math.max(0, c) * (k1 + k2) * 1.12) - .07 * (1 - t) - .02]; },
  (t, a, o) => { /* متربّع */ const s = Math.sin(a), c = Math.cos(a), y = lerp(.012, .24, Math.pow(t, .82)), kn = gs(Math.abs(wrap(a)) - 1.02, .42), fr = gs(wrap(a), .95), r = lerp(.33 + kn * .17 + fr * .06, .165, sstep(.12, 1, t)) + o, f = fold(a, t, .03 * (1 - t)); return [s * r * 1.16 * f, y + kn * .045 * sstep(0, .3, t) * (1 - t), c * r * f + .06 * (1 - t)]; }
];
function lower(o, a0, a1, t0) {
  const NR = 13, NS = a0 == null ? 30 : 26, mk = p => loft(NR, NS, (t, a) => LOW[p](lerp(t0 || 0, 1, t), a, o), a0, a1), g = mk(0), m = [mk(1), mk(2)];
  g.morphAttributes.position = m.map(x => x.attributes.position); g.morphAttributes.normal = m.map(x => x.attributes.normal); return g;
}
/* ===== الصدر والفروة ===== (الصفر عند الحوض) */
const TOR = [[0, .165, .14], [.12, .172, .142], [.26, .19, .142], [.36, .2, .132], [.43, .19, .115], [.475, .135, .092], [.505, .072, .068], [.55, .056, .058]];
function torsoAt(t, a, o) { const y = t * .55; let i = 0; while (i < TOR.length - 2 && TOR[i + 1][0] < y) i++; const A = TOR[i], B = TOR[i + 1], k = clamp((y - A[0]) / (B[0] - A[0]), 0, 1), e = k * k * (3 - 2 * k), s = Math.sin(a), c = Math.cos(a), sq = .86 + .14 * Math.abs(s); return [s * (lerp(A[1], B[1], e) + o), y, c * (lerp(A[2], B[2], e) + o) * sq]; }

/* ===== الخامات ===== */
let K = null;
function shmTex(red) { const t = new THREE.CanvasTexture(cnv(256, 256, (g, w, h) => {
  g.fillStyle = '#f3efe8'; g.fillRect(0, 0, w, h); g.fillStyle = red; const q = 16;
  for (let y = 0; y < h; y += q) for (let x = 0; x < w; x += q) { const e = (x / q + y / q) & 1; if (e) { g.fillRect(x + 1, y + 1, q - 2, q - 2); } else { g.fillRect(x + q * .38, y, q * .24, q); g.fillRect(x, y + q * .38, q, q * .24); } }
})); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 3); t.anisotropy = 4; return t; }
function furTex() { const c = cnv(128, 128, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { const x = Math.random() * w, y = Math.random() * h, v = 60 + Math.random() * 150 | 0; g.strokeStyle = 'rgba(' + v + ',' + v + ',' + v + ',.5)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (Math.random() - .5) * 5, y + 3 + Math.random() * 6); g.stroke(); } }), t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); return t; }
const std = o => new THREE.MeshStandardMaterial(Object.assign({ roughness: .95, envMapIntensity: .5 }, o));
function kit() {
  if (K) return K; const fur = furTex();
  K = { thobe: std({ color: 0xe9e4da, side: THREE.DoubleSide }), shm: std({ map: shmTex('#b3262b'), side: THREE.DoubleSide }), skin: std({ color: 0xb27c54, roughness: .75 }), agal: std({ color: 0x101012, roughness: .7 }), fur: std({ color: 0xd9c7a3, bumpMap: fur, bumpScale: 3, side: THREE.DoubleSide }), shoe: std({ color: 0x4a2f1c, roughness: .7 }), furT: fur, G: {} };
  const G = K.G, GAP = .5;
  G.low = lower(0); G.tor = loft(12, 22, (t, a) => torsoAt(lerp(-.1, 1, t), a, 0));
  /* الفروة: مفتوحة من قدام، وفروها يبان عند الحافة والياقة */
  G.cLow = lower(.045, GAP, TAU - GAP, .2); G.cTor = loft(11, 26, (t, a) => { return torsoAt(lerp(-.15, .86, t), a, .046 - .004 * t); }, GAP * .92, TAU - GAP * .92);
  const edge = sg => loft(10, 6, (t, a) => { const A = sg > 0 ? GAP * .92 : TAU - GAP * .92, p = torsoAt(lerp(-.13, .86, t), A, .05 - .006 * t), r = .026; return [p[0] + Math.sin(a) * r, p[1], p[2] + Math.cos(a) * r]; }); G.e1 = edge(1); G.e2 = edge(-1);
  /* حافة الفرو تحت: تتشكّل مع الجلسة */
  const e2 = sg => { const A = sg > 0 ? GAP : TAU - GAP, mk = q => loft(12, 6, (t, a) => { const p = LOW[q](lerp(.2, 1, t), A, .05), r = .024; return [p[0] + Math.sin(a) * r, p[1] + (t < .05 ? .006 : 0), p[2] + Math.cos(a) * r]; }), g = mk(0), m = [mk(1), mk(2)]; g.morphAttributes.position = m.map(x => x.attributes.position); g.morphAttributes.normal = m.map(x => x.attributes.normal); return g; }; G.l1 = e2(1); G.l2 = e2(-1);
  G.col = new THREE.TorusGeometry(.098, .034, 6, 20).rotateX(Math.PI / 2).translate(0, .485, -.012);
  /* اليدين: كم واسع للفروة وكم الثوب والكف */
  /* الكم: راسه مدوّر عشان الكتف والكوع ما يبان بينهم فراغ */
  const sl = (l, r0, r1, n, cap) => loft(Math.round((n || 9) * .8), 12, (t, a) => { if (cap && t < .34) { const q = t / .34 * Math.PI / 2; return [Math.sin(a) * r0 * Math.sin(q), Math.cos(q) * r0 * .82, Math.cos(a) * r0 * Math.sin(q)]; } const k = cap ? (t - .34) / .66 : t, r = lerp(r0, r1, k) * (1 + .035 * Math.sin(a * 5 + k * 6) * k); return [Math.sin(a) * r, -k * l, Math.cos(a) * r]; });
  G.up = sl(.285, .066, .058, 9, 1); G.upC = sl(.3, .083, .082, 11, 1); G.fo = sl(.235, .056, .046, 9, 1); G.foC = sl(.165, .08, .085, 11, 1); G.cuff = new THREE.TorusGeometry(.076, .019, 6, 14).rotateX(Math.PI / 2).translate(0, -.163, 0);
  { /* الكف: راحة وأربع أصابع وإبهام */ const F = [], cp = (r, l, x, y, z, rx, rz) => { const q = new THREE.CapsuleGeometry(r, l, 2, 6); q.rotateX(rx || 0); q.rotateZ(rz || 0); q.translate(x, y, z); F.push(q); }; const pm = new THREE.SphereGeometry(1, 12, 9).scale(.021, .044, .038); pm.translate(0, -.262, 0); F.push(pm);
    [-.027, -.009, .009, .026].forEach((z, i) => cp(.0098, .034 + (i === 1 || i === 2 ? .008 : 0), -.004, -.315 - (i === 1 || i === 2 ? .004 : 0), z, 0, -.18)); cp(.011, .03, -.004, -.272, .044, -.75, 0); G.hand = mergeGeometries(F); }
  /* الراس: بيضاوي أملس بدون ملامح، وفوقه الشماغ والعقال */
  G.head = new THREE.SphereGeometry(1, 18, 13).scale(.086, .118, .098); G.neck = new THREE.CylinderGeometry(.05, .058, .12, 14).translate(0, -.12, -.008);
  const FA = .74; G.shm = loft(17, 34, (t, a) => {
    /* من قمة الراس لين تحت الكتف، مفتوح عند الوجه */
    const th = t * 1.75, up = t < .5, s = Math.sin(a), c = Math.cos(a), bk = (1 - c) / 2, f = 1 + .05 * Math.sin(a * 11 + 2) * sstep(.45, .9, t) + (vnoise(a * 4 + 9, t * 5) - .5) * .06 * sstep(.4, .8, t);
    let r, y; const k = clamp(t / .52, 0, 1), ph = k * Math.PI * .5; r = Math.sin(ph) * .108; y = .128 * Math.cos(ph) + .018;
    if (t > .52) { const d = (t - .52) / .48; y = .018 - d * (.21 + bk * .1); r = .108 + sstep(.1, 1, d) * lerp(.055, .1, bk) - Math.sin(d * 3.1) * .006; }
    return [s * r * f * 1.02, y, c * r * f * 1.06 - .006 - (t > .52 ? (t - .52) * .05 : 0)];
  }, FA, TAU - FA);
  /* طرف الشماغ من قدام فوق الجبهة */
  G.brow = loft(6, 12, (t, a) => { const ph = t * Math.PI * .5 * .86; return [Math.sin(a) * Math.sin(ph) * .11, .128 * Math.cos(ph) + .018 + (t > .8 ? .004 : 0), Math.cos(a) * Math.sin(ph) * .1145 - .006]; }, -FA - .02, FA + .02);
  G.agal = new THREE.TorusGeometry(.101, .0095, 5, 26).rotateX(Math.PI / 2).scale(1, 1, 1.05); G.shoe = new THREE.SphereGeometry(1, 12, 8).scale(.05, .035, .115);
  return K;
}

const UPL = .285, FOL = .275, q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), D = new V3(), P1 = new V3(), P2 = new V3(), BX = new V3(), BY = new V3(), BZ = new V3(), M4 = new THREE.Matrix4(), S0 = new V3(), T0 = new V3();
/* يوجّه القطعة (تنزل على −y) من نقطة لنقطة */
function aim(o, from, to, pole) { BY.subVectors(from, to).normalize(); BX.copy(pole).addScaledVector(BY, -pole.dot(BY)); if (BX.lengthSq() < 1e-5) BX.set(1, 0, 0); BX.normalize(); BZ.crossVectors(BX, BY); M4.makeBasis(BX, BY, BZ); o.quaternion.setFromRotationMatrix(M4); o.position.copy(from); }

/* ندمج قطع كل عضو في قطعة وحدة ملوّنة، عشان ثمان أشخاص ما يثقّلون الجهاز */
const GEO = {}, tint = (g, c, j) => { g = g.clone(); const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const f = j ? 1 - j / 2 + ((i * 7919) % 97) / 97 * j : 1; a[i * 3] = c.r * f; a[i * 3 + 1] = c.g * f; a[i * 3 + 2] = c.b * f; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
function parts(hex, guest) {
  const id = hex + (guest ? 'g' : ''); if (GEO[id]) return GEO[id]; const k = kit(), G = k.G, C = x => new THREE.Color(x), th = C(0xe9e4da), sk = C(0xb27c54), fu = C(0xd9c7a3), bl = C(0x101012), cm = guest ? C(0x4a3526) : C(hex).lerp(C(0x2a1c12), .38), mg = L => mergeGeometries(L.map(([g, c, j]) => tint(g, c, j))), at = (g, y) => g.clone().rotateX(-.1).translate(0, y, -.006);
  if (!k.vc) k.vc = std({ vertexColors: true, side: THREE.DoubleSide, roughness: .92, bumpMap: k.furT, bumpScale: .35 });
  return GEO[id] = { low: mg([[G.low, th], [G.cLow, cm], [G.l1, fu, .5], [G.l2, fu, .5]]), tor: mg([[G.tor, th], [G.cTor, cm], [G.e1, fu, .5], [G.e2, fu, .5], [G.col, fu, .5]]), head: mg([[G.head, sk], [G.neck, sk], [at(G.agal, .052), bl], [at(G.agal, .07), bl]]), shm: mergeGeometries([G.shm, G.brow]), up: mg([[G.up, th], [G.upC, cm]]), fo: mg([[G.fo, th], [G.foC, cm], [G.cuff, fu, .5], [G.hand, sk]]) };
}
export function makePerson(hex, o) {
  o = o || {}; const g = parts(hex, o.guest), k = kit(), root = new THREE.Group(), body = new THREE.Group(), tor = new THREE.Group(), head = new THREE.Group(), add = (p, q, m) => { const x = new THREE.Mesh(q, m); x.castShadow = x.receiveShadow = true; p.add(x); return x; };
  root.add(body); body.add(tor); const low = add(body, g.low, k.vc), LO = [low]; low.morphTargetInfluences = [0, 0]; add(tor, g.tor, k.vc); tor.add(head); head.position.set(0, .655, .012); add(head, g.head, k.vc); add(head, g.shm, k.shm);
  const arms = [-1, 1].map(sg => { const up = new THREE.Group(), fo = new THREE.Group(); tor.add(up, fo); add(up, g.up, k.vc); add(fo, g.fo, k.vc); return { sg, up, fo, sh: new V3(sg * .19, .415, 0), t: new V3(sg * .3, -.02, .12), cur: new V3(sg * .3, -.02, .12), held: null }; });
  const feet = [-1, 1].map(sg => { const f = add(body, k.G.shoe, k.shoe); f.position.set(sg * .085, .035, .06); return f; });
  const u = { body, tor, head, LO, arms, feet, pose: [1, 0, 0], want: 0, lean: 0, leanW: 0, walk: 0, ph: 0, look: 0, lookW: 0, nod: 0, nodW: 0 }; root.userData = u; return root;
}
/* كل إطار: يقرّب الجلسة واليدين من المطلوب. الأهداف بإحداثيات الشخص نفسه (قدامه +z) */
export function stepPerson(p, dt, snap) {
  const u = p.userData, e = snap ? 1 : 1 - Math.exp(-dt * 7); for (let i = 0; i < 3; i++) u.pose[i] += ((u.want === i ? 1 : 0) - u.pose[i]) * e;
  const [a, b, c] = u.pose; u.LO.forEach(m => { m.morphTargetInfluences[0] = b; m.morphTargetInfluences[1] = c; });
  u.lean += (u.leanW - u.lean) * e; u.look += (u.lookW - u.look) * e; u.nod += (u.nodW - u.nod) * e; const st = Math.sin(u.ph), w = u.walk;
  const hy = HIP[0] * a + HIP[1] * b + HIP[2] * c, bob = Math.abs(Math.cos(u.ph)) * .025 * w; u.tor.position.set(0, hy - .01 + bob, -.03 * b); u.tor.rotation.set(u.lean + .06 * w, st * .06 * w, 0);
  u.body.rotation.z = st * .018 * w; u.LO.forEach(m => { m.rotation.y = st * .1 * w; m.position.y = bob; });
  u.feet.forEach((f, i) => { const s = i ? st : -st, k = w; f.visible = a > .5; f.position.set((i ? 1 : -1) * .085, .035 + Math.max(0, s) * .06 * k, .06 + s * .17 * k); f.rotation.x = -Math.max(0, -s) * .5 * k; });
  u.head.rotation.set(u.nod - u.lean * .55, u.look, 0);
  u.arms.forEach(A => {
    if (w > .05 && !A.held && !A.lock) A.t.set(A.sg * .27, .0, .06 + A.sg * st * .16 * w); A.cur.lerp(A.t, snap ? 1 : 1 - Math.exp(-dt * 10));
    /* الهدف من إحداثيات الجسم إلى الصدر */
    T0.copy(A.cur); if (A.abs) { T0.sub(u.tor.position); T0.applyEuler(E0.set(-u.tor.rotation.x, 0, 0)); }
    S0.copy(A.sh); D.subVectors(T0, S0); const L = clamp(D.length(), .12, UPL + FOL - .004); D.normalize(); T0.copy(S0).addScaledVector(D, L);
    /* الكوع لبرا وتحت وورا */
    const ca = clamp((UPL * UPL + L * L - FOL * FOL) / (2 * UPL * L), -1, 1), h = UPL * Math.sqrt(1 - ca * ca); P1.set(A.sg * .75, -.8, -.45); P1.addScaledVector(D, -P1.dot(D)).normalize(); P2.copy(S0).addScaledVector(D, UPL * ca).addScaledVector(P1, h);
    aim(A.up, S0, P2, P1); aim(A.fo, P2, T0, BXp.set(-A.sg, .1, .25)); if (A.held) { const h = A.held; h.o.position.copy(T0).applyEuler(u.tor.rotation).add(u.tor.position).add(h.p); h.o.rotation.copy(h.r); }
  });
}
const E0 = new THREE.Euler(), BXp = new V3();
/* يمسّك اليد غرض (بإحداثيات الشخص)، وبدون غرض يفلته */
export function hold(p, i, o, off, rot) { const A = p.userData.arms[i]; if (A.held) p.userData.body.remove(A.held.o); A.held = o ? { o, p: new V3(...(off || [0, 0, 0])), r: new THREE.Euler(...(rot || [0, 0, 0])) } : null; if (o) p.userData.body.add(o); }
/* يخلي اليد i (٠ يسار، ١ يمين) تروح لنقطة بإحداثيات الشخص */
export function reach(p, i, x, y, z) { const A = p.userData.arms[i]; A.abs = true; A.lock = true; A.t.set(x, y, z); }
export function rest(p, i) { const A = p.userData.arms[i]; A.abs = false; A.lock = false; const w = p.userData.want; if (w === 2) A.t.set(A.sg * .2, .02, .27); else if (w === 1) A.t.set(A.sg * .2, .1, .3); else A.t.set(A.sg * .27, -.02, .07); }
