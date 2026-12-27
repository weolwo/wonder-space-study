import * as __dep_0 from 'three';

var f = __dep_0;
const {
    acos: q,
    atan2: C,
    sin: I,
    cos: P,
    min: O,
    max: S,
    hypot: Y,
    ceil: R,
    abs: A,
    PI: U,
    exp: tt,
  } = Math,
  j = (t, n) => S(-n, O(t, n)),
  W = (t) => C(I(t), P(t)),
  u = new f.Quaternion(),
  B = new f.Quaternion(),
  D = new f.Quaternion(),
  E = new f.Vector3(),
  L = new f.Vector3();
function X(t, n, a, l, i, r) {
  const y = i >= 4 && i < 10,
    e = i >= 10,
    s = i === 2,
    o = r ? 14 : y ? (i === 6 || i === 9 ? 15.7 : 17.3) : e ? 16.3 : s ? 11.6 : 9.4,
    w = r ? 176 : y ? 326 : e ? 269 : s ? 235 : 192,
    p = e ? 68 : y ? 62 : 54,
    m = a / l,
    { visible: z, velocity: d, last: Q } = t;
  for (let g = 1; g <= l; g++) {
    (D.slerpQuaternions(Q, n.quaternion, g / l), u.copy(z).invert().premultiply(D));
    const b = Y(u.x, u.y, u.z),
      T = b < 1e-6 ? 2 : (2 * C(b, A(u.w))) / b;
    (E.set(u.x, u.y, u.z).multiplyScalar(u.w < 0 ? -T : T),
      L.copy(E)
        .multiplyScalar(p * p)
        .addScaledVector(d, -p * (2 + p * m)),
      L.multiplyScalar(m / (1 + m * p) ** 2).clampLength(0, w * m),
      d.add(L).clampLength(0, o));
    const x = d.length(),
      V = 0.5 * m * x,
      k = x < 1e-6 ? 0.5 * m : I(V) / x;
    (B.set(d.x * k, d.y * k, d.z * k, P(V)), z.premultiply(B).normalize());
  }
  (Q.copy(n.quaternion), n.quaternion.copy(z));
}
function h(t) {
  return { v: 0, last: t, at: t };
}
function v(t, n, a, l, i, r, y, e = !1) {
  const s = a / l;
  let c = n - t.last;
  if (e) {
    const o = j(t.v * 0.075, 1.55),
      w = t.at + o + W(n - t.at - o);
    ((c = w - t.last), A(c) > U && ((t.last = t.at), (c = w - t.at)));
  }
  for (let o = 1; o <= l; o++) {
    const w = t.last + c * (o / l) - t.at,
      p = (s * (i * i * w - i * (2 + i * s) * t.v)) / (1 + s * i) ** 2;
    ((t.v = j(t.v + j(p, s * y), r)), (t.at += s * t.v));
  }
  return ((t.last += c), t.at);
}
function Z(t, n, a) {
  const l = n.swimming
    ? 'swim'
    : n.combat || n.showcase !== void 0
      ? 'combat'
      : n.flying || t.transition?.airTime > a
        ? 'air'
        : '';
  if (!l) {
    t.transition = null;
    return;
  }
  const i = (n.z || 0) + (n.lift || 0),
    r = t.body.position,
    y = t.root.position;
  let e = t.transition;
  if (
    !e ||
    e.actor !== n ||
    (e.mode === 'swim') != (l === 'swim') ||
    a < e.time ||
    a - e.time > 0.18 ||
    Y(y.x - e.x, y.y - e.y) > S(1.6, (a - e.time) * 41)
  ) {
    const c = [
      t.body,
      t.chest,
      t.head,
      ...t.arms.flatMap((o) => [o.arm, o.fore, o.hand]),
      ...t.legs.flatMap((o) => [o.hip, o.knee, o.ankle]),
    ];
    e = t.transition = {
      mode: l,
      actor: n,
      time: a,
      bones: c,
      parts: c.map((o) => ({
        visible: o.quaternion.clone(),
        last: o.quaternion.clone(),
        velocity: new f.Vector3(),
      })),
      yaw: h(t.yaw.rotation.z),
      height: h(r.z),
      side: h(r.x),
      depth: h(r.y),
      lift: h(y.z - i),
    };
  }
  ((e.x = y.x), (e.y = y.y), (e.mode = l), n.flying && (e.airTime = a + 0.24));
  const s = S(0, a - e.time);
  if (((e.time = a), s > 1e-5)) {
    const c = R(s * 168 - 1e-5);
    for (let o = 0; o < e.bones.length; o++) X(e.parts[o], e.bones[o], s, c, o + 1, l === 'swim');
    ((t.yaw.rotation.z = v(e.yaw, t.yaw.rotation.z, s, c, 62, 15.14, 199, !0)),
      (r.z = v(e.height, r.z, s, c, 79, 2.46, 47)),
      (r.x = v(e.side, r.x, s, c, 64, 1.81, 39)),
      (r.y = v(e.depth, r.y, s, c, 65, 1.79, 38)),
      (y.z = i + v(e.lift, y.z - i, s, c, 78, 4.38, 83)),
      (t.u.neckYaw.value = t.head.rotation.z));
    for (let o = 0; o < 2; o++) t.u.knees.value.setComponent(o, t.legs[o].knee.rotation.x);
  }
}

export { Z as blendMotion };
