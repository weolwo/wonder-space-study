import * as __dep_0 from '@/engine/combat/playingCards.js';

var a = __dep_0;
const { sin: u, cos: L, PI: f, max: N, min: O } = Math,
  M = (t) => O(1, N(0, t)),
  w = (t, n, o) => {
    const c = M((o - t) / (n - t));
    return c * c * (3 - 2 * c);
  };
function b({ t, a: n, b: o, angle: c, combo: r, launch: Q, firstCard: R = 0 }, l, S, U, q, A) {
  const h = N(0, (t - 0.05) / a.flightTime),
    d = M(h),
    p = M(h - 0.346),
    C = r === 2 ? 1 : 0,
    I = 1 - w(0.958, 1.138, h);
  for (let s = -C; s <= C; s++) {
    let j = function (y) {
      const x = u(y * f),
        e = w(0.19, 1, y);
      return [
        i.x + (o.x - i.x) * y - g * T * x,
        i.y + (o.y - i.y) * y + W * T * x,
        i.z + (o.z + 0.99 - i.z) * e + (0.027 + s * 0.11) * u(e * f),
      ];
    };
    const P = s === 0 ? 0 : s < 0 ? 1 : 2,
      i = Q?.[P] || n,
      T = s * O(1.05, 0.225 * Math.hypot(o.x - i.x, o.y - i.y)) + (r === 1 ? -0.156 : 0.126),
      W = L(c),
      g = u(c),
      B = s ? A : q;
    l.strip(14, B, (s ? 0.46 : 0.596) * (1 - p), (y) => {
      const x = p + (d - p) * y,
        e = (s ? 0.044 : 0.058) * y * (0.57 + 0.43 * u(f * y)) * w(0, 0.185, x);
      return [...j(x), -g * e, W * e, e * (0.09 + w(0.26, 0.65, x)), y];
    });
    const [D, E, F] = j(d),
      V = r === 1 ? -1 : 1,
      X = r === 1 ? 0.99 : s === 0 ? 1.09 : 1.09 + 0.073 * s,
      G = (i.yaw ?? c) - 0.5 * f + V * 2 * f * X * (1.095 * d - 0.095 * d * d),
      z = a.cardWidth * 0.5 * (1 + (s ? 0.42 : 0.54) * w(0.14, 0.62, d)),
      H = z / 0.7,
      J = L(G),
      K = u(G);
    (S(D, E, F, 0.148, B, 0.375 * I, 3.8 * h),
      l.quad(
        D,
        E,
        F,
        z * J,
        z * K,
        0,
        -H * K,
        H * J,
        0,
        3 + (0, a.cardAt)(R + P) / 16,
        [1, 0, 0],
        I
      ));
  }
  h >= 1 && U(o, (t - 0.05 - a.flightTime) / 0.19, 9, 0.75, 0.4, q, A);
}

export { b as throwCards };
