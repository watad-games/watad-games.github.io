/* الذيب العربي: جسم نحيف، أذان كبار، ذيل كثيف طرفه أسود. مجسم واحد بعظام عشان يكون خفيف */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { cnv, hash, fbm, dotTex } from './sand.js';
const PI = Math.PI, cl = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, sm = (a, b, x) => { const t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
/* العظام: [الأب، x، y، z] */
const B = [[-1, 0, .58, 0], [0, .3, .6, 0], [1, .5, .8, 0], [2, .55, .775, 0], [0, -.42, .6, 0], [4, -.545, .42, 0]];
[1, -1].forEach(s => { const f = B.length; B.push([0, .25, .5, s * .07], [f, .215, .345, s * .078], [f + 1, .245, .15, s * .078]); }); [1, -1].forEach(s => { const f = B.length; B.push([0, -.29, .55, s * .06], [f, -.235, .36, s * .078], [f + 1, -.385, .2, s * .078]); });
const FL = [6, 9], HL = [12, 15];
const TOP = 0x4c3c2b, SIDE = 0x8f6c43, PALE = 0xb8965f, DARK = 0x221a13;
let WG = null;
function wolfGeo() {
  if (WG) return WG; const parts = [], cA = new THREE.Color(), cT = new THREE.Color(TOP), cS = new THREE.Color(SIDE), cP = new THREE.Color(PALE), cD = new THREE.Color(DARK), cR = new THREE.Color(0x8a5a33);
  /* P: [x, y, z, نص الارتفاع, نص العرض]؛ ch: [[عظمة, من أي نقطة]]؛ لون حسب المكان */
  const loft = (P, ch, NR, ST, tint, fuzz, hair) => {
    const v = [], c = [], u = [], ix = [], si = [], sw = [], hr = [], n = P.length - 1, cr = new THREE.CatmullRomCurve3(P.map(p => new THREE.Vector3(p[0], p[1], p[2])), false, 'centripetal'), D = 1e-3, pt = new THREE.Vector3(), t1 = new THREE.Vector3(), t0 = new THREE.Vector3();
    for (let j = 0; j <= ST; j++) {
      const q = j / ST * n, k = Math.min(n - 1, Math.floor(q)), f = q - k, e = f * f * (3 - 2 * f), h = lerp(P[k][3], P[k + 1][3], e), w = lerp(P[k][4], P[k + 1][4], e), at = x => cr.getPoint(cl(x / n, 0, 1), new THREE.Vector3()); pt.copy(at(q)); t1.copy(at(q + D * 40)); t0.copy(at(q - D * 40)); t1.sub(t0).normalize(); const L = Math.hypot(t1.x, t1.y) || 1, nx = -t1.y / L, ny = t1.x / L;
      let b0 = ch[0][0], b1 = b0, wt = 0; for (let m = 0; m < ch.length; m++) if (q >= ch[m][1]) { b0 = ch[m][0]; b1 = b0; wt = 0; const nx2 = ch[m + 1], R = .42; if (nx2 && q > nx2[1] - R) { b1 = nx2[0]; wt = .5 * (q - nx2[1] + R) / R; } else if (m && q < ch[m][1] + R) { b1 = ch[m - 1][0]; wt = .5 * (1 - (q - ch[m][1]) / R); } }
      for (let i = 0; i <= NR; i++) { const a = i / NR * PI * 2, ca = Math.cos(a), sa = Math.sin(a), z = 1 + (fuzz || 0) * (fbm(j * .9 + 7, i % NR * 1.3 + P[0][0] * 9, 2) - .5); v.push(pt.x + nx * ca * h * z, pt.y + ny * ca * h * z, pt.z + sa * w * z); u.push(q * 1.1, i / NR * 3); tint(cA, q, ca, sa, hash(j * 3 + k, i * 7)); c.push(cA.r, cA.g, cA.b); si.push(b0, b1, 0, 0); sw.push(1 - wt, wt, 0, 0); }
    }
    /* خصل وبر طالعة عشان ما يبان أملس */
    for (let m = 0; m < (hair || 0); m++) { const j = 2 + Math.floor(hash(m, 81) * (ST - 6)), i = Math.floor(hash(m, 82) * NR), a = j * (NR + 1) + i, a2 = (j + 1) * (NR + 1) + i, g = k => v[a * 3 + k], qj = j / ST * n; if (hair > 200 && qj > 9.6) continue; const T = [0, 1, 2].map(k => g(k) - v[a2 * 3 + k]), tl = Math.hypot(...T) || 1, o = (j * (NR + 1) + (i + NR / 2) % NR) * 3, N = [0, 1, 2].map(k => g(k) - v[o + k]), nl = Math.hypot(...N) || 1, len = .035 + hash(m, 83) * .04, S = [T[1] * N[2] - T[2] * N[1], T[2] * N[0] - T[0] * N[2], T[0] * N[1] - T[1] * N[0]], sl = Math.hypot(...S) || 1, q = v.length / 3, wd = .006 + hash(m, 84) * .005, tn = .9 + hash(m, 85) * .2; hr.push(q, a);
      [[-1, 0], [1, 0], [0, 1]].forEach(([sx, tp]) => { for (let k = 0; k < 3; k++) v.push(g(k) - N[k] / nl * .006 + S[k] / sl * wd * sx + tp * (T[k] / tl * len + N[k] / nl * len * .3)); u.push(u[a * 2], u[a * 2 + 1]); for (let k = 0; k < 3; k++) c.push(c[a * 3 + k] * tn); for (let k = 0; k < 4; k++) { si.push(si[a * 4 + k]); sw.push(sw[a * 4 + k]); } }); ix.push(q, q + 1, q + 2); }
    for (let j = 0; j < ST; j++) for (let i = 0; i < NR; i++) { const a = j * (NR + 1) + i, b = a + NR + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4)); g.setIndex(ix); g.computeVertexNormals(); { const N = g.attributes.normal; for (let m = 0; m < hr.length; m += 2) for (let k = 0; k < 3; k++) N.setXYZ(hr[m] + k, N.getX(hr[m + 1]), N.getY(hr[m + 1]), N.getZ(hr[m + 1])); } parts.push(g);
  };
  /* الجسم والرقبة والراس */
  loft([[-.445, .585, 0, .01, .01], [-.42, .585, 0, .075, .055], [-.33, .575, 0, .118, .092], [-.17, .583, 0, .112, .088], [.02, .56, 0, .142, .1], [.19, .555, 0, .165, .108], [.31, .59, 0, .165, .108], [.41, .69, 0, .13, .095], [.475, .775, 0, .1, .085], [.53, .828, 0, .08, .086], [.58, .832, 0, .07, .076], [.622, .806, 0, .05, .051], [.675, .788, 0, .039, .038], [.728, .78, 0, .034, .031], [.75, .777, 0, .01, .01]], [[0, 0], [1, 6.1], [2, 8.5]], 20, 84, (o, q, ca, sa, r) => {
    o.copy(cS).lerp(cT, sm(.25, .85, ca) * (q > 11 ? .45 : .85)).lerp(cP, sm(-.25, -.8, ca) * .9); if (q > 5 && q < 9) o.lerp(cP, sm(.1, -.6, ca) * .5); if (q > 10.4) o.lerp(cP, sm(.35, -.35, ca) * .75); if (q > 13.4) o.lerp(cD, .8); if (q > 8.6 && q < 10.6) o.lerp(cR, .25 * sm(-.2, .5, ca)); o.multiplyScalar(.82 + r * .36);
  }, .11, 1000);
  /* الفك */ loft([[.545, .772, 0, .012, .03], [.6, .765, 0, .017, .034], [.66, .753, 0, .015, .03], [.708, .749, 0, .011, .023], [.72, .749, 0, .003, .006]], [[3, 0]], 10, 12, (o, q, ca, sa, r) => { o.copy(cP).lerp(cD, ca > .3 ? .75 : 0).multiplyScalar(.85 + r * .2); });
  /* الذيل */ loft([[-.4, .615, 0, .04, .035], [-.475, .57, 0, .05, .045], [-.53, .47, 0, .062, .056], [-.555, .35, 0, .064, .058], [-.56, .24, 0, .045, .042], [-.555, .175, 0, .006, .006]], [[4, 0], [5, 2.2]], 12, 26, (o, q, ca, sa, r) => { o.copy(cS).lerp(cT, sm(-.5, .5, -ca) * .3 + .25).lerp(cD, sm(3, 4, q) * .85).multiplyScalar(.75 + r * .5); }, .28, 190);
  const leg = (o, q, ca, sa, r) => { o.copy(cS).lerp(cP, sm(.4, 1.6, q) * .55).multiplyScalar(.85 + r * .26); if (q > 3.9) o.multiplyScalar(.75); };
  [1, -1].forEach((s, k) => {
    loft([[.235, .575, s * .055, .055, .03], [.25, .49, s * .075, .068, .042], [.215, .345, s * .08, .037, .032], [.24, .155, s * .078, .022, .021], [.232, .055, s * .078, .021, .021], [.258, .03, s * .078, .028, .034], [.31, .024, s * .079, .025, .038], [.338, .02, s * .079, .012, .026], [.344, .018, s * .079, .003, .008]], [[FL[k], 0], [FL[k] + 1, 2], [FL[k] + 2, 3]], 10, 34, leg, .05);
    loft([[-.3, .62, s * .05, .07, .03], [-.29, .52, s * .068, .098, .052], [-.235, .36, s * .08, .058, .038], [-.385, .2, s * .078, .025, .022], [-.36, .06, s * .078, .022, .021], [-.333, .03, s * .078, .028, .034], [-.28, .024, s * .079, .024, .037], [-.252, .02, s * .079, .012, .025], [-.246, .018, s * .079, .003, .008]], [[HL[k], 0], [HL[k] + 1, 2], [HL[k] + 2, 3]], 10, 36, leg, .05);
    /* الأذن: مخروط مفتوح */ const e = new THREE.ConeGeometry(.056, .122, 14, 5, true), p = e.attributes.position, cc = [], m = p.count; for (let i = 0; i < m; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), fr = x > 0; const t = (y + .0625) / .125; p.setXYZ(i, fr ? x * .25 - .012 * (1 - t) : x * .85, y, z * (1 + .25 * t * (1 - t))); cA.copy(fr ? cP : cR).multiplyScalar(fr ? .75 : .9 - t * .35); cc.push(cA.r, cA.g, cA.b); } e.computeVertexNormals(); e.rotateX(s * .2); e.rotateZ(-.1); e.rotateY(-s * .55); e.translate(.508, .935, s * .056); e.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3)); e.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(new Array(m * 4).fill(0).map((_, i) => i % 4 ? 0 : 2), 4)); e.setAttribute('skinWeight', new THREE.Float32BufferAttribute(new Array(m * 4).fill(0).map((_, i) => i % 4 ? 0 : 1), 4)); parts.push(e);
  });
  return WG = mergeGeometries(parts);
}
let FT = null;
function furTex() { /* وبر قصير على امتداد الجسم */ if (FT) return FT; FT = new THREE.CanvasTexture(cnv(256, 256, g => { g.fillStyle = '#cfcfcf'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 5200; i++) { const x = hash(i, 1) * 256, y = hash(i, 2) * 256, l = 8 + hash(i, 3) * 16, q = Math.floor(120 + hash(i, 4) * 135); g.strokeStyle = `rgba(${q},${q},${q},.5)`; g.lineWidth = .8 + hash(i, 5); g.beginPath(); g.moveTo(x, y); g.lineTo(x - l, y + (hash(i, 6) - .5) * 5); g.stroke(); } })); FT.wrapS = FT.wrapT = THREE.RepeatWrapping; FT.anisotropy = 4; return FT; }
export function makeWolf(s, tone) {
  const root = new THREE.Group(), bones = B.map(([p, x, y, z]) => { const b = new THREE.Bone(); const P = p < 0 ? [0, 0, 0, 0] : B[p]; b.position.set(x - (p < 0 ? 0 : P[1]), y - (p < 0 ? 0 : P[2]), z - (p < 0 ? 0 : P[3])); return b; }); B.forEach(([p], i) => { if (p >= 0) bones[p].add(bones[i]); }); root.add(bones[0]); root.updateMatrixWorld(true);
  const tx = furTex(), m = new THREE.SkinnedMesh(wolfGeo(), new THREE.MeshStandardMaterial({ vertexColors: true, color: tone || 0xffffff, map: tx, bumpMap: tx, bumpScale: 1.6, roughness: 1, envMapIntensity: .45, side: THREE.DoubleSide, emissive: 0x23222c, emissiveIntensity: 0 })); m.bind(new THREE.Skeleton(bones), new THREE.Matrix4()); m.castShadow = true; m.frustumCulled = false; root.add(m);
  const eye = new THREE.MeshStandardMaterial({ color: 0xb8842c, roughness: .15, emissive: 0xffc45a, emissiveIntensity: 0 }), pup = new THREE.MeshBasicMaterial({ color: 0x080503 }), H = bones[2], add = (g, mt, x, y, z) => { const o = new THREE.Mesh(g, mt); o.position.set(x - B[2][1], y - B[2][2], z); H.add(o); return o; }, sp = new THREE.SphereGeometry(1, 12, 9);
  [1, -1].forEach(k => { const e = add(sp, eye, .6, .848, k * .059); e.scale.set(.0125, .0115, .008); const q = add(sp, pup, .6045, .8485, k * .0645); q.scale.set(.006, .007, .005); }); const ns = add(sp, pup, .75, .792, 0); ns.scale.set(.014, .013, .018);
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(1.35, .55).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ map: dotTex(), color: 0x1a0d04, transparent: true, depthWrite: false, opacity: .5, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 })); sh.position.set(-.02, .035, 0); root.add(sh);
  root.scale.setScalar(s); root.userData = { b: bones, eye, m: m.material, ph: Math.random() * 6, nk: 0, hd: 0, yw: 0, jw: 0, s }; return root;
}
/* v: السرعة، nk: الرقبة (سالب نازلة)، howl: من 0 إلى 1، look: يلف راسه */
export function animWolf(o, dt, v, nk, look, howl, night, t) {
  const u = o.userData, b = u.b, w = cl(v / 1.1, 0, 1), run = cl((v - 1.6) / 2.4, 0, 1), A = lerp(.36, .62, run) * w, e = Math.min(1, dt * 5); u.ph += v * dt * lerp(5.6, 4.1, run) / u.s; const p = u.ph;
  u.nk += (nk - u.nk) * e; u.yw += (look - u.yw) * e; u.hw = (u.hw || 0) + (howl - (u.hw || 0)) * Math.min(1, dt * 3.2); const h = u.hw, br = Math.sin(t * 1.9 + o.id) * .012;
  b[0].position.y = B[0][2] + Math.abs(Math.sin(p)) * .022 * w - run * .02; b[0].rotation.z = Math.sin(p * 2) * .015 * w; b[0].rotation.x = Math.sin(p) * .02 * w;
  b[1].rotation.set(0, u.yw * .45, u.nk + h * .32 + Math.sin(p * 2 + .6) * .03 * w + br); b[2].rotation.set(0, u.yw * .55, -u.nk * .8 + h * .78 + br); b[3].rotation.z = -h * .34;
  b[4].rotation.set(0, Math.sin(p) * .1 * w + Math.sin(t * .7 + o.id) * .07, .1 - run * .75 - w * .16 - h * .1); b[5].rotation.set(0, Math.sin(p - .7) * .14 * w, -run * .25 + Math.sin(t * 1.1 + o.id) * .05);
  [0, 1].forEach(k => { const f = p + k * PI, r = p + (1 - k) * PI, sf = Math.max(0, Math.cos(f)) * w, sr = Math.max(0, Math.cos(r)) * w, i = FL[k], j = HL[k];
    b[i].rotation.z = A * Math.sin(f) * .9 + .06 * sf; b[i + 1].rotation.z = -sf * (.55 + run * .5); b[i + 2].rotation.z = -sf * .75 + A * .18 * Math.sin(f);
    b[j].rotation.z = A * Math.sin(r) * .8; b[j + 1].rotation.z = -sr * (.35 + run * .35); b[j + 2].rotation.z = sr * (.5 + run * .3) - A * .12 * Math.sin(r); });
  u.eye.emissiveIntensity = night ? 1.1 : 0; u.m.emissiveIntensity = night ? 1 : 0;
}
