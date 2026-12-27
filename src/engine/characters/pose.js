import * as __dep_0 from 'three';
import * as __dep_1 from '@/engine/characters/loom.js';

var S = __dep_0,
  t = __dep_1;
const { cos: Ae, sin: Y, max: _, min: De, sqrt: ke, exp: Me, abs: Pe, PI: qe } = Math,
  u = () => new S.Vector3(),
  j = u(),
  X = u(),
  i = u(),
  C = u(),
  ae = u(),
  A = u(),
  l = u(),
  k = u(),
  M = u(),
  I = u(),
  g = u(),
  re = new S.Quaternion(),
  ie = new S.Quaternion(),
  $ = new S.Quaternion(),
  Be = u(),
  He = u(),
  K = u(),
  se = new S.Matrix4(),
  D = new S.Quaternion(),
  ee = new S.Quaternion(),
  P = new S.Quaternion();
function L(e, n, o) {
  return (
    A.copy(n).normalize().negate(),
    C.copy(o).addScaledVector(A, -A.dot(o)),
    C.lengthSq() < 1e-4 && C.set(0, 1, 0).cross(A),
    C.normalize(),
    ae.crossVectors(A, C),
    se.makeBasis(C, ae, A),
    e.setFromRotationMatrix(se)
  );
}
function N(e, n, o, b, a, c = 0) {
  if (o <= 0.002) return;
  const { s: r, arm: y, fore: h, hand: q } = e.arms[n],
    v = e.cut.arm,
    w = e.cut.forearm,
    V = h.position,
    d = q.position;
  if (
    (j.copy(y.position),
    X.copy(V).applyQuaternion(y.quaternion).add(j),
    D.multiplyQuaternions(y.quaternion, h.quaternion),
    ee.multiplyQuaternions(D, q.quaternion),
    i.copy(d).applyQuaternion(D).add(X),
    re.copy(y.quaternion),
    ie.copy(h.quaternion),
    $.copy(q.quaternion),
    Be.copy(i),
    c)
  ) {
    let x = Y(a * 1.89 + 1.431) * 0.006;
    c === 1
      ? (M.set(0.241 + 0.006 * Y(a * 1.281), -0.184, 0.374 + x),
        I.set(-0.104, -0.33, 0.94).normalize(),
        k.set(0.449, 0.026, -1.41))
      : (M.set(r > 0 ? 0.117 : -0.126, r > 0 ? -0.358 : -0.212, (r > 0 ? 0.396 : 0.447) + x * r),
        I.set(-r * 0.22, r > 0 ? -0.658 : -0.49, r > 0 ? 0.72 : 0.856).normalize(),
        k.set(r * 0.28, 0.072, -1.65));
  } else
    b
      ? (e.head.updateMatrix(),
        M.set(-0.052, -0.1073, 0.0161).applyMatrix4(e.head.matrix),
        I.set(0.375, 0.4, 0.849).applyQuaternion(e.head.quaternion).normalize(),
        g.set(0.824, -0.57, -0.09).applyQuaternion(e.head.quaternion),
        L(P, I, g),
        M.sub(A.set(0.03, -0.0267, -0.138).applyQuaternion(P)),
        k.set(-0.247, 0.135, -1.277))
      : (M.set(r * (0.1 + 0.001 * Y(1.551 * a + r)), -0.041 - 0.006 * r, 0.134 + 0.004 * r),
        I.set(-r * 0.93, 0.327, -0.254).normalize(),
        k.set(r * 0.491, 0.862, -0.563));
  const m = Y(qe * o);
  if (c) (i.lerp(M, (0, t.smooth)(0.013, 0.97, o)), (i.y -= 0.094 * m), (i.x += 0.062 * r * m));
  else if (b) {
    const x = (0, t.smooth)(0.04, 0.973, o);
    (i.lerp(M, x), (i.x -= 0.057 * m), (i.y -= 0.237 * m), (i.z += 0.054 * m));
  } else {
    const x = (0, t.smooth)(0.57, 1, o);
    ((i.x = (0, t.mix)(i.x, r * 0.203, (0, t.smooth)(0, 0.41, o))),
      (i.y = (0, t.mix)(i.y, -0.117 + 0.009 * r, (0, t.smooth)(0, 0.585, o))),
      (i.z = (0, t.mix)(i.z, 0.157 + 0.003 * r, (0, t.smooth)(0.016, 0.683, o))),
      i.lerp(M, x));
  }
  l.subVectors(i, j);
  const B = (0, t.clamp)(l.length(), Pe(v - w) + 2e-4, v + w - 5e-4);
  (l.normalize(), i.copy(j).addScaledVector(l, B));
  const H = (v * v - w * w + B * B) / (2 * B);
  (K.subVectors(X, j),
    K.addScaledVector(l, -K.dot(l)).normalize(),
    k.addScaledVector(l, -k.dot(l)).normalize(),
    k.lerp(K, 1 - (0, t.smooth)(0, 0.304, o)).normalize(),
    X.copy(j)
      .addScaledVector(l, H)
      .addScaledVector(k, ke(_(1e-5, v * v - H * H))),
    g.set(1, 0, 0),
    L(y.quaternion, l.subVectors(X, j), g),
    L(D, l.subVectors(i, X), g),
    P.copy(y.quaternion).invert(),
    h.quaternion.multiplyQuaternions(P, D),
    c
      ? g.set(c === 1 ? 0.046 : 0.74, c === 1 ? 1 : r * 0.34, -0.15)
      : b
        ? g.set(0.824, -0.57, -0.09).applyQuaternion(e.head.quaternion)
        : g.set(0.12, r * 0.93, -0.24 * r),
    L(P, I, g),
    ee
      .copy(D)
      .multiply($)
      .slerp(P, b ? (0, t.smooth)(0.372, 0.861, o) : (0, t.smooth)(0.392, 0.803, o)),
    P.copy(D).invert(),
    q.quaternion.multiplyQuaternions(P, ee));
  const W = 1 - (0, t.smooth)(0, 0.27, o);
  (y.quaternion.slerp(re, W), h.quaternion.slerp(ie, W), q.quaternion.slerp($, W));
}
function le(e) {
  for (let n = 0; n < 2; n++)
    (l.set(0, 0, -1).applyQuaternion(e.arms[n].fore.quaternion),
      (n ? e.u.elbowB : e.u.elbowA).value.set(l.x, l.y, l.z, e.cut.arm));
}
function Fe(e, n, o, b) {
  const { id: a, u: c, body: r, chest: y, head: h } = e;
  let { move: q, run: v, stand: w, air: V } = b;
  const d = o.wave || 0,
    m = (0, t.clamp)(o.resolve || 0),
    B = o.wait || 0,
    H = w * (1 - V) * (1 - (0, t.smooth)(0.01, 0.63, d)) * (1 - m) * (o.aboard ? 0 : 1),
    W = (B + 0.07) % 10.92,
    x = a
      ? H * (0, t.smooth)(1.31, 2.04, W) * (1 - (0, t.smooth)(2.73, 3.41, W))
      : H * (0, t.smooth)(0.22, 1.06, B);
  let F = e.motion || (e.motion = { last: n, weight: x });
  const ce = (0, t.clamp)(n - F.last, 0, 0.18);
  ((F.last = n),
    (F.weight = (0, t.mix)(F.weight, x, 1 - Me(-ce * (x > F.weight ? 14 : 8)))),
    o.aboard && (F.weight = 0));
  const O = (0, t.clamp)(o.stillWeight ?? F.weight),
    s = a ? O : 0,
    z = a ? 0 : O,
    p = w * m * (1 - d) * (1 - V) * (o.aboard ? 0 : 1),
    U = (0, t.smooth)(0.06, 0.995, p) * (1 - O);
  (e.ace && e.ace(U, n),
    (r.rotation.z += p * (a ? 0.146 : -0.163)),
    (y.rotation.z += p * (a ? -0.346 : 0.381) + z * 0.083 - 0.06 * s),
    (y.rotation.x += p * 0.051 + z * 0.029 - 0.01 * s),
    (h.rotation.x += s * (0.026 - 0.029 * Y(n * 3.85)) + 0.009 * z + p * 0.034),
    (h.rotation.z += -0.064 * z - 0.036 * s + 0.176 * p * (a ? 1 : -1)),
    (h.rotation.y -= 0.213 * s + 0.017 * z),
    (c.neckYaw.value = h.rotation.z),
    c.emotion.value.set((0, t.clamp)(_(m, 0.76 * v, 0.44 * V)) * (1 - d), d, s));
  const ue = w * (1 - V) * (1 - d) * (1 - m),
    Z = (n + 1.367 * a) % 7.923,
    pe = ((0, t.smooth)(1.88, 2.03, Z) - (0, t.smooth)(2.74, 2.92, Z)) * (a ? -0.204 : 0.224),
    de = ((0, t.smooth)(5.08, 5.22, Z) - (0, t.smooth)(6.12, 6.29, Z)) * (a ? 0.118 : -0.139),
    te = (0, t.smooth)(0.31, 0.79, s) * (1 - (0, t.smooth)(0.793, 0.983, s)),
    me = (o.look || 0) * 0.51 + ue * (pe + de) - 0.517 * te,
    fe = 0.046 * Y(1.39 * n + a) + 0.162 * s + 0.217 * te - 0.382 * (o.tilt || 0);
  (c.gaze.value.set((0, t.clamp)(me, -0.8, 0.8), (0, t.clamp)(fe, -0.67, 0.71)),
    c.wind.value.set(
      (0, t.clamp)(o.breeze ?? 0.24 + 0.11 * Y(1.53 * n + a) + 0.29 * m),
      o.bend || 0,
      V
    ));
  let oe = (0, t.clamp)(0.16 + q * (0.19 + 0.6 * v) + 0.57 * V + 0.58 * p);
  c.handPose.value.set((0, t.mix)(oe, 0.085, z), (0, t.mix)(oe, 0.067, _(d, z)), s);
  for (let f = 0; f < 2; f++) {
    const { arm: R, fore: T, hand: E, s: Q } = e.arms[f];
    (p > 0.001 &&
      ((R.rotation.x += p * (a ? -0.27 * Q : 0.18 * Q)),
      (R.rotation.y -= p * Q * (a ? 0.082 : 0.125)),
      (T.rotation.x -= p * (a ? (Q > 0 ? 1.08 : 0.39) : Q > 0 ? 0.27 : 0.678)),
      (T.rotation.y += p * Q * 0.223),
      (E.rotation.x += p * 0.223)),
      a &&
        Q > 0 &&
        s > 0 &&
        ((R.rotation.y -= 0.074 * s), (T.rotation.x -= 0.052 * s), (E.rotation.z -= 0.22 * s)));
    let ye = f === 0 ? c.handPose.value.x : c.handPose.value.y;
    const G = a || f === 1 ? U : 0;
    if (
      (e.arms[f].fingers(
        (0, t.mix)(ye, a ? 0.993 : 0.218, G),
        f === 0 ? s : a ? 0 : (0, t.smooth)(0.275, 0.906, G),
        Q > 0 ? (0, t.smooth)(0.32, 0.862, d) : 0
      ),
      G > 0.002 && N(e, f, G, !1, n, a ? 2 : 1),
      !a && z > 0.002)
    )
      if (Q > 0 && d > 0) {
        const he = R.quaternion.clone().multiply(T.quaternion).multiply(E.quaternion);
        N(e, f, z, !1, n);
        const xe = R.quaternion.clone().multiply(T.quaternion).invert().multiply(he);
        E.quaternion.slerp(xe, (0, t.smooth)(0.03, 0.83, d));
      } else N(e, f, z, !1, n);
    a && f === 0 && s > 0.002 && N(e, 0, s, !0, n);
  }
  (e.setSpark && e.setSpark(U, n), le(e));
}

export { le as elbows, Fe as gestures };
