import * as __dep_0 from '@/engine/world/stoneworks.js';

var s = __dep_0;
const { sin: P, cos: K, PI: L, floor: Y } = Math,
  N = 2 * L;
function O(a) {
  const { rng: o, face: b, board: h, rod: m, sign: I, strip: R, arc: S, pillar: k } = a,
    q = [16738695, 15225953, 16366898, 15917534, 15370652, 15424316, 9673197, 15445211];
  function w(f, c, e, t, u) {
    let r = 0;
    for (let l = 0; l < 5; l++) {
      const n = l * N * 0.2,
        i = (d, x, g) => [
          f + K(d) * x * t,
          c + P(d) * t * x * 0.57 + t * g * 0.86,
          e + P(d) * t * x * 0.88 - t * g * 0.32,
        ];
      b(
        (0, s.tint)(u, 1.09 + 0.086 * o()),
        i(n, 0, 0),
        i(n - 0.712, 0.61, 0.26),
        i(n, 0.98, 0.096),
        i(n + 0.712, 0.61, 0.27)
      );
    }
    b(
      16768882,
      [f - t * 0.28, c - t * 0.15, e - t * 0.11],
      [f + t * 0.28, c - t * 0.15, e - t * 0.11],
      [f, c - t * 0.21, e + t * 0.23]
    );
  }
  function v(f, c, e, t, u, r = !1) {
    const l = q[u % 8],
      n = Math.max(12, Math.floor(t * (r ? 29 : 15)));
    for (let i = 0; i < n; i++) {
      let d = f + t * (o() - 0.5),
        x = c + o() * 0.26 - 0.19,
        g = 0.314 * (o() - 0.5),
        M = 0.27 * (o() - 0.5),
        p = 0.126 + 0.231 * o(),
        C = (0, s.tint)(o() < 0.5 ? 6719293 : 5276502, 0.76 + 0.56 * o());
      (b(
        C,
        [d, x, e - 0.098],
        [d + g * 0.13 + 0.067, x + M * 0.61, e + 0.385 * p],
        [d + g, x + M - 0.067, e + p],
        [d + g * 0.2 - 0.078, x + M * 0.49, e + p * 0.42]
      ),
        (i % 2 === 0 || r) &&
          w(
            d + g * 0.88,
            x + M - 0.114,
            e + p * 0.81,
            0.043 + 0.036 * o(),
            o() < 0.81 ? l : 16772306
          ));
    }
  }
  function A(f, c, e, t, u = 0, r = !1) {
    let l = u % 2 === 0 ? 7289133 : 4747623;
    (h(f, c, e, t, 0.356, 0.266, l),
      h(f, c, e + 0.221, t + 0.056, 0.409, 0.077, (0, s.tint)(l, 1.24)),
      I(f, c - 0.184, e + 0.074, t, 0.019, s.brass));
    for (let n of [-1, 1]) I(f + n * t * 0.37, c - 0.182, e + 0.013, 0.062, 0.218, s.gun);
    v(f, c, e + 0.29, t, u, r);
  }
  function B(f, c, e, t) {
    for (let [u, r, l, n, i] of [
      [0, 0.25, 0.317, 0.556, 12409916],
      [0.02, 0.268, 0.269, 0.079, 9060402],
      [0.42, 0.318, 0.333, 0.062, s.cream],
      [0.523, 0.364, 0.376, 0.14, 13529929],
      [0.658, 0.351, 0.351, 0.005, 5385763],
    ])
      k(f, c, e + u, r, l, n, i, 9, 0, 2);
    v(f, c, e + 0.658, 0.65, t, !0);
  }
  return { box: A, planter: B, blossom: v };
}

export { O as garden };
