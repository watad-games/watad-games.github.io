/* الواير: حبل فولاذ يرتخي على الأرض وينشد مع السحب، ومعه قماشة حمرا بالنص (من أصول السلامة)، وسبير مدفون يثبّته لو ما فيه فزعة */
import * as THREE from 'three';
import { MAT } from './cars.js';
export function makeWire(scene, height) {
  const N = 24, K = 6, r = .02, g = new THREE.BufferGeometry(), P = new Float32Array((N + 1) * K * 3), Nn = new Float32Array(P.length), ix = [];
  for (let i = 0; i < N; i++) for (let k = 0; k < K; k++) { const a = i * K + k, b = i * K + (k + 1) % K; ix.push(a, a + K, b, b, a + K, b + K); }
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(Nn, 3)); g.setIndex(ix);
  const G = new THREE.Group(), m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x33363a, roughness: .45, metalness: .7 })), hk = new THREE.TorusGeometry(.09, .03, 6, 12), h1 = new THREE.Mesh(hk, MAT.chrome), h2 = new THREE.Mesh(hk, MAT.chrome);
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(.62, 1, 12, 14).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0xb8322a, side: THREE.DoubleSide })); const tyre = new THREE.Mesh(new THREE.TorusGeometry(.36, .15, 8, 20), MAT.rubber);
  m.frustumCulled = false; [m, cloth, tyre].forEach(o => { o.castShadow = true; }); G.add(m, h1, h2, cloth); G.visible = false; tyre.visible = false; scene.add(G, tyre);
  const p = Array.from({ length: N + 1 }, () => new THREE.Vector3()), t = new THREE.Vector3(), u = new THREE.Vector3(), v = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  /* القماشة متدلية على جنبي الواير، ولو وصلت الأرض تفرش عليها */
  const C0 = cloth.geometry.attributes.position.array.slice(); let cc = -1;
  const drape = c => { c = Math.min(.44, Math.max(0, c)); if (Math.abs(c - cc) < .012) return; cc = c; const A = cloth.geometry.attributes.position; for (let i = 0; i < A.count; i++) { const x = C0[i * 3], w = C0[i * 3 + 2], a = Math.abs(w), d = Math.max(0, a - .035), dn = Math.min(d, c), fl = d - dn, f = Math.sin(x * 21 + w * 3) * .5 + Math.sin(x * 37 - w * 7) * .3; A.setXYZ(i, x * (1 - d * .16) + Math.sin(w * 9) * .012, -dn + .006 + (fl > 0 ? .012 + f * .008 : 0), Math.sign(w) * (Math.min(a, .035) + dn * .07 + fl * .95) + f * .028 * Math.min(1, d * 6)); } A.needsUpdate = true; cloth.geometry.computeVertexNormals(); };
  return {
    G, tyre, loose() { cloth.visible = false; },
    /* a: من وين · b: وين المغرّزة · len: طول الواير · k: كم انمد منه (٠ إلى ١) */
    show(a, b, len, k, anchor, yaw) {
      if (k <= .01) { G.visible = false; tyre.visible = false; return; } G.visible = true; const D = a.distanceTo(b) * k, sag = Math.sqrt(Math.max(0, .375 * D * Math.max(0, len * k - D)));
      for (let i = 0; i <= N; i++) { const f = i / N, q = p[i].lerpVectors(a, b, f * k); q.y = Math.max(q.y - 4 * sag * f * (1 - f), height(q.x, q.z) + r); }
      for (let i = 0; i <= N; i++) { t.subVectors(p[Math.min(N, i + 1)], p[Math.max(0, i - 1)]).normalize(); u.crossVectors(t, up).normalize(); v.crossVectors(u, t); for (let j = 0; j < K; j++) { const c = Math.cos(j / K * 6.2832), s = Math.sin(j / K * 6.2832), o = (i * K + j) * 3; Nn[o] = u.x * c + v.x * s; Nn[o + 1] = u.y * c + v.y * s; Nn[o + 2] = u.z * c + v.z * s; P[o] = p[i].x + Nn[o] * r; P[o + 1] = p[i].y + Nn[o + 1] * r; P[o + 2] = p[i].z + Nn[o + 2] * r; } }
      g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true; h1.position.copy(p[0]); h2.position.copy(p[N]);
      const q = p[N >> 1]; cloth.position.copy(q); cloth.position.y += .022; drape(q.y - height(q.x, q.z)); cloth.rotation.y = Math.atan2(-(p[N].z - p[0].z), p[N].x - p[0].x); cloth.visible = k > .6;
      tyre.visible = !!anchor; if (anchor) { tyre.position.set(anchor.x, anchor.y - .27, anchor.z); tyre.rotation.set(0, (yaw || 0) + Math.PI / 2, 0); }
    }, hide() { G.visible = false; tyre.visible = false; }
  };
}
