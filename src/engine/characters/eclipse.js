import * as __dep_0 from 'three';
import * as __dep_1 from '@/engine/characters/loom.js';

var C = __dep_0,
  o = __dep_1;
const { sin: z, cos: G, PI: d, pow: _, max: $ } = Math,
  j = [0.31, 0.164, 0.494],
  B = [[0, 0, 0], [0.11, 0.069, 0.047], [0.219, 0.12, 0.14], [0.299, 0.155, 0.334], j],
  H = [
    [
      [0.264, 0.121, 0.16],
      [0.177, 0.101, -0.008],
      [0.026, 0.005, -0.081],
    ],
    [
      [0.282, 0.142, 0.22],
      [0.294, 0.156, 0.005],
      [0.24, 0.129, -0.182],
    ],
    [
      [0.386, 0.211, 0.176],
      [0.52, 0.245, -0.044],
      [0.556, 0.189, -0.371],
    ],
    [
      [0.553, 0.26, 0.124],
      [0.734, 0.327, -0.134],
      [0.873, 0.298, -0.522],
    ],
    [
      [0.828, 0.275, 0.156],
      [1.211, 0.383, -0.325],
      [1.334, 0.298, -0.893],
    ],
    [
      [1.07, 0.281, 0.212],
      [1.512, 0.364, -0.278],
      [1.635, 0.269, -0.733],
    ],
    [
      [1.112, 0.189, 0.362],
      [1.798, 0.272, -0.095],
      [1.895, 0.19, -0.84],
    ],
  ],
  q = [0.081, 0.154, 0.218, 0.241, 0.268, 0.161];
function g(e, t) {
  const [c, f, l] = H[e],
    r = 1 - t;
  return j.map((y, p) => y * r * r * r + 3 * r * t * (r * c[p] + t * f[p]) + l[p] * t * t * t);
}
function J(e, t, c) {
  const f = g(e, c),
    l = g(e + 1, c),
    r = z(d * t),
    y = (0.017 + 0.005 * e) * z(c * d * 0.85) * r,
    p = q[e] * _(r, 0.538) * c ** 2.67;
  return [
    (0, o.mix)(f[0], l[0], t) + p * (0.077 - 0.029 * e),
    (0, o.mix)(f[1], l[1], t) + y + 0.005 * c * r * G(t * d * 5),
    (0, o.mix)(f[2], l[2], t) + p,
  ];
}
function K(e, t) {
  const c = z(d * e);
  return (0, o.paint)(2166046, 14033974, 0.063 + t * t * (0.34 + 0.48 * c) + 0.059 * c);
}
function v(e, t) {
  const c = (0, o.family)(e.chest, 0.077 * t, 0.091, 0.368);
  c.name = t < 0 ? '绯翼 · 左' : '绯翼 · 右';
  const f = new o.Ink(),
    l = H.length,
    r = (n, s, i, u, a = 17) => {
      const x = Array.from({ length: a + 1 }, (h, w) => {
        const U = w / a;
        return [...n(U), s(U)];
      });
      f.line(x, 0.004, i, u, 6, a, [0, 1, 0]);
    };
  f.surface(
    8,
    22,
    (n, s) => {
      const i = (0, o.cubic)(B, 1 - s);
      return g(0, s).map((a, x) => (0, o.mix)(a, i[x], n));
    },
    K,
    18,
    0,
    0,
    !1
  );
  for (let n = 0; n < l - 1; n++)
    (f.surface(16, 24, (s, i) => J(n, s, i), K, 18, 0, 0, !1),
      r(
        (s) => J(n, s, 1),
        (s) => 0.0029 + 0.0017 * _(z(d * s), 0.64),
        16737868,
        19,
        20
      ));
  const y = (n, s) => (0, o.paint)(2165019, 9378090, 0.15 + 0.23 * G(4 * d * n) + 0.29 * s);
  for (let n = 0; n < l; n++) {
    const s = n === l - 1,
      i = (a) => (s ? 0.021 : 0.012) * (1 - a ** 0.66) + 0.0012;
    r((a) => g(n, a), i, y, 20, 23);
    const u = g(n, 1);
    if (n > 0) {
      const [a, x, h] = u,
        w = [0, 0.018, 0.047, 0.068, 0.103, 0.069, 0.086][n],
        U = [
          g(n, 0.903),
          g(n, 0.967),
          u,
          [a + 0.008, x - 0.004, h - 0.48 * w],
          [a - 0.005, x - 0.009, h - w],
        ],
        k = (m) => (0, o.cubic)(U, m);
      (r(k, (m) => 2e-4 + 0.0092 * z(d * _(m, 0.72)) * (1 - 0.4 * m), y, 20, 13),
        r(
          (m) => {
            const [b, D, N] = k(0.4 + 0.6 * m);
            return [b + 0.0031 * (1 - m), D + 0.006 * (1 - m), N];
          },
          (m) => 0.0027 * (1 - m) + 2e-4,
          16746068,
          19,
          12
        ));
    }
    (s || n === 0) &&
      r(
        (a) => {
          const [x, h, w] = g(n, a);
          return [x, h + 0.53 * i(a), w + 0.76 * i(a)];
        },
        (a) => 0.0051 * (1 - a) + 0.0018,
        16746591,
        19,
        24
      );
  }
  const p = B.map(([n, s, i], u) => [n, s, i, 0.038 - u * 0.0033, 0.042 - u * 0.0039, 0]);
  (f.strand(p, y, 20, [0, 1, 0], 23, 9, 0, 0.43),
    r(
      (n) => {
        const [s, i, u] = (0, o.cubic)(B, n);
        return [s - 0.024 * z(n * d * 0.83), i + 0.017, u + 0.037 - 0.027 * n];
      },
      (n) => 0.0048 - 0.002 * n,
      15419206,
      19,
      18
    ));
  const E = [
    [0.337, 0.16, 0.459, 0.028, 0.027, 0],
    [0.312, 0.16, 0.49, 0.033, 0.031, 0],
    [0.247, 0.135, 0.515, 0.02, 0.018, 0],
    [0.195, 0.119, 0.505, 0.009, 0.011, 0],
    [0.166, 0.114, 0.475, 1e-4, 1e-4, 0],
  ];
  (f.strand(E, y, 20, [0, 1, 0], 17, 9, 0, 0.52),
    r(
      (n) => {
        const [s, i, u, a] = (0, o.cubic)(E, n);
        return [s, i + 0.48 * a, u + 0.872 * a];
      },
      (n) => 0.0038 * (1 - n) + 25e-5,
      16746588,
      19
    ));
  const M = f.seal(c, e.ink, null).geometry,
    A = M.attributes.position;
  (A.setUsage(C.DynamicDrawUsage), M.attributes.normal.setUsage(C.DynamicDrawUsage));
  const L = A.array.slice();
  return (
    (c.scale.x = t),
    (c.visible = !1),
    (c.spread = (n) => {
      const s = (0, o.smooth)(0.055, 0.262, n),
        i = (0, o.smooth)(0.151, 0.394, n),
        u = (0, o.smooth)(0.638, 0.887, n),
        a = i * (1 - u),
        x = s * (1 - (0, o.smooth)(0.746, 0.977, n)),
        h =
          (0, o.smooth)(0.172, 0.313, n) * (1 - (0, o.smooth)(0.32, 0.51, n)) -
          0.19 * (0, o.smooth)(0.388, 0.509, n) * (1 - (0, o.smooth)(0.511, 0.652, n)) +
          0.218 * (0, o.smooth)(0.495, 0.657, n) * (1 - (0, o.smooth)(0.663, 0.865, n)),
        w = 0.5 - 0.5 * a + 0.136 * z((n - 0.071) * d * 4.55),
        U = t * 0.052 * a * z(14 * n + 0.51),
        k = A.array;
      for (let b = 0; b < L.length; b += 3) {
        const D = L[b],
          N = L[b + 1],
          O = L[b + 2],
          F = $(D - j[0], 0),
          I = D / 1.889,
          P = I * I,
          Q = 0.531 + 0.469 * x,
          R = 0.608 + 0.392 * x;
        ((k[b] = (D - F) * Q + F * (0.114 + 0.886 * a)),
          (k[b + 1] = N * (0.62 + 0.38 * x) + I * w + 0.114 * h * P),
          (k[b + 2] = O * R + I * h * (0.715 + 0.56 * I) + 0.29 * P * (1 - a) + U * P));
      }
      ((A.needsUpdate = !0), M.computeVertexNormals());
      const m = (0, o.smooth)(0.012, 0.186, n) * (1 - (0, o.smooth)(0.767, 0.975, n));
      c.scale.set(t * m, m, m);
    }),
    c
  );
}
function n0(e, t) {
  const c = t.action?.kind === 'crown' ? t.action.progress : 0;
  ((e.visible = !!t.combat && c > 0.012 && c < 0.975 && !t.downed && !t.swimming),
    e.visible && e.spread(c));
}

export { n0 as unfurl, v as wing };
