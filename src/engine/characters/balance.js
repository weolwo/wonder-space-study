import * as __dep_0 from '@/engine/world/atlas.js';

var e = __dep_0;
const { sin: v, cos: c, min: J, max: g, abs: Ct, hypot: $, atan2: q, acos: kt, exp: tt } = Math,
  vt = [
    [-0.031, -0.143, -0.076],
    [0.031, -0.143, -0.076],
    [0, -0.099, -0.08],
    [-0.055, -0.075, -0.08],
    [0.055, -0.075, -0.08],
    [-0.049, 0.018, -0.08],
    [0.049, 0.018, -0.08],
    [0, 0.079, -0.077],
  ];
function Mt(o, t, d) {
  if (!t.combat || t.flying || t.lift > 0.001 || t.swimming || t.aboard || t.downed) {
    o.soles = null;
    return;
  }
  const f = o.yaw.scale.x,
    { thigh: s, shin: i } = o.cut,
    M = t.action?.kind,
    R = t.action?.progress || 0,
    ot = M === 'dodge' || M === 'rush',
    nt = M === 'cut' && t.action.combo === 2,
    st =
      (ot
        ? g((0, e.smooth)(0.198, 0, R), (0, e.smooth)(0.596, 0.877, R))
        : nt
          ? (0, e.smooth)(0.84, 1, R)
          : 1) * (0, e.smooth)(1.62, 0.17, t.v || 0),
    r = o.soles,
    W = r ? d - r.t : 0,
    p = !r || r.actor !== t || W < 0 || W > 0.12 || $(t.x - r.x, t.y - r.y) > 1.1,
    x = p ? 0 : W,
    C = (o.soles = { t: d, x: t.x, y: t.y, actor: t, feet: [] }),
    et = o.yaw.rotation.z + o.body.rotation.z;
  let F = 0;
  for (let u = 0; u < 2; u++) {
    const { hip: b, knee: I, ankle: j } = o.legs[u];
    j.updateWorldMatrix(!0, !1);
    const n = j.matrixWorld.elements;
    let m = 1 / 0;
    const at = t.ground;
    for (const [l, z, h] of vt) {
      const k = at
        ? t.ground(
            n[12] + n[0] * l + n[4] * z + n[8] * h,
            n[13] + n[1] * l + n[5] * z + n[9] * h,
            !0
          )
        : t.z;
      m = J(m, n[14] + n[2] * l + n[6] * z + n[10] * h - k);
    }
    const y = p ? null : r.feet[u],
      K = n[12],
      L = n[13],
      N = st * (0, e.smooth)(0.044, 0.007, m),
      it = y ? N * tt(-x * 1.63) : 0,
      O = y ? y.x - K : 0,
      P = y ? y.y - L : 0,
      Q = it * J(1, 0.109 / g(0.001, $(O, P))),
      S = O * Q,
      T = P * Q,
      U = (C.feet[u] = { x: K + S, y: L + T }),
      a = b.rotation.x,
      w = I.rotation.x,
      V = et + b.rotation.z,
      rt = (T * c(V) - S * v(V)) / f,
      lt = (0, e.clamp)(0.002 - m, -0.013 * N, 0.169),
      A = s * c(a) + i * c(a + w) - lt / (f * g(0.57, c(b.rotation.y))),
      B = s * v(a) + i * v(a + w) + rt,
      D = kt((0, e.clamp)((A * A + B * B - s * s - i * i) / (2 * s * i), -0.9999, 0.9997)),
      dt = q(B, A) - q(i * v(D), s + i * c(D)),
      ft = 1 - tt(-x * 36),
      X = (l, z, h) => {
        const k = y?.[l] || 0,
          Z = y?.[l + 'Rate'] || 0,
          ut = (0, e.clamp)(((z - k) * ft) / g(0.001, x), -h, h),
          _ = Z + (0, e.clamp)(ut - Z, -x * 118, x * 118);
        return ((U[l + 'Rate'] = _), (U[l] = k + _ * x));
      },
      E = X('thigh', dt - a, 4.25),
      G = X('bend', D - w, 6.22),
      Y = a + E,
      xt = a + w + E + G,
      yt = (s * (c(a) - c(Y)) + i * (c(a + w) - c(xt))) * c(b.rotation.y) * f;
    ((F = g(F, 3e-4 - m - yt)),
      (b.rotation.x = Y),
      (I.rotation.x += G),
      (j.rotation.x -= E + G),
      o.u.knees.value.setComponent(u, I.rotation.x));
  }
  const ct = J(0.109, F / f);
  ((C.lift = g(ct, p ? 0 : r.lift - x * 1.01)), (o.body.position.z += C.lift));
}

export { Mt as seatFeet };
