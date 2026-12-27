import * as __dep_0 from '@/engine/world/layout.js';
import * as __dep_1 from '@/engine/world/stoneworks.js';

var Q = __dep_0,
  u = __dep_1;
const { PI: G, round: L, floor: z1, abs: H, min: c1, max: f1, cos: V, sin: $, hypot: k1 } = Math,
  S = 2 * G,
  X = 7815726,
  N = 9134919,
  W = 14796959,
  j1 = 9517873,
  i1 = 16573633,
  l1 = [3495507, 3557211, 8864817, 5456212, 3753565, 3626056, 7356475, 6636106],
  a1 = new Set([1, 3, 9, 10, 11, 12, 13, 14, 53, 54, 57, 58, 64, 65, 67, 68, 69, 71]),
  x1 = [1, 5, 7, 3, 2, 0, 4, 6];
function Y(p) {
  let r = 0;
  Q.houses.forEach(([e, o, t, y, j, h, c, f, s, i, z], R) => {
    if (o > 77 || H(e) > 63) return;
    const w = x1[r++ % 8];
    if (!(o > 51))
      for (let k = 0; k < 4; k++) {
        let v = function (m) {
          const F = J + l * m,
            O = P + a * m;
          let B = 120;
          for (let [x, I, , g, _, , , K] of Q.houses) {
            if (e === x && o === I) continue;
            let U = (x - F) * l + (I - O) * a,
              C = (x - F) * a - (I - O) * l;
            ((K + M) % 2 && ([g, _] = [_, g]),
              H(U) < g * 0.5 + 0.1 && C > 0 && C - _ * 0.5 < B && (B = C - _ * 0.5));
          }
          return B;
        };
        const M = (f + k) % 4,
          q = M * G * 0.5,
          A = k % 2 ? j : y,
          E = k % 2 ? y : j,
          J = e + L($(q)) * 0.5 * E,
          P = o - L(V(q)) * 0.5 * E;
        let T = w,
          d = !1,
          Z = !1;
        k === 0
          ? (d = Z = !0)
          : H(e) === 32.6
            ? ((o > 24 && o < 39) || (o > -12 && o < 3) || o < -30) &&
              M === (o < -3 || o > 24 ? 0 : 2) &&
              ((Z = !0), (d = o > 24 || o > -3), (T = (w + 1) % 8))
            : H(e) < 51 &&
              o > -47 &&
              o < 51 &&
              M === (e > 0 ? 3 : 1) &&
              ((Z = d = !0), (T = (w + 4) % 8));
        const b = f1(2, L(A / 2.86)),
          n = A / b,
          l = L(V(q)),
          a = L($(q));
        p({
          X: e,
          Y: o,
          Z: t,
          W: y,
          D: j,
          F: h,
          L: c,
          A: f,
          hh: s,
          rh: i,
          style: z,
          id: R,
          s: k,
          x: J,
          y: P,
          span: A,
          depth: E,
          angle: q,
          turn: M,
          k: T,
          glaze: d,
          shop: Z,
          cols: b,
          bw: n,
          clearance: v,
          ink: l1[T],
          balcony: !k && a1.has(R),
        });
      }
  });
}
function u1(p, r) {
  const { span: e, hh: o } = r,
    { board: t, rod: y, pillar: j } = p,
    h = 0.36 * e,
    c = o + 0.035;
  for (let f of [-1, 1]) {
    (t(h * f, -0.818, c + 1.025, 0.084, 1.278, 0.104, u.gun),
      t(h * f, -0.818, c + 1.126, 0.095, 1.305, 0.034, N),
      t(h * f, -0.816, c + 0.18, 0.059, 1.278, 0.054, u.gun));
    for (let i = 0; i < 5; i++) {
      const z = -0.234 - i * 0.239;
      t(h * f, z, c - 0.01, 0.051, 0.052, 1.08, u.gun);
    }
    (j(f * h, -1.44, c + 1.132, 0.104, 0.065, 0.128, u.brass, 5, 0, 1),
      j(f * h, -1.44, c + 1.257, 0.065, 0.0015, 0.119, u.gilt, 5, 0, 1));
    const s = (h - 0.225) * f;
    (y([s, -0.19, c - 0.728], [s, -1.018, c - 0.212], 0.13, N),
      t(s, -0.461, c - 0.295, 0.206, 0.68, 0.115, X),
      t(s, -0.173, c - 0.747, 0.172, 0.184, 0.555, X));
  }
  (t(0, -1.44, c + 1.15, 2 * h + 0.086, 0.138, 0.039, N),
    t(0, -1.43, c + 0.18, 2 * h + 0.04, 0.051, 0.045, u.gun),
    t(0, -1.523, c - 0.164, 2 * h + 0.05, 0.043, 0.076, 9859164));
}
function p1(p, r, e) {
  const { sign: o, board: t, arc: y, strip: j, face: h, rod: c } = p,
    {
      span: f,
      cols: s,
      bw: i,
      ink: z,
      k: R,
      shop: w,
      glaze: k,
      hh: M,
      F: q,
      id: A,
      s: E,
      clearance: J,
    } = r;
  if (k) return;
  const P = (0, u.tint)(z, 1.13),
    T = (0, u.tint)(z, 0.729),
    d = 12756102,
    Z = Array.from({ length: s }, (b, n) => J((n + 0.5 - s * 0.5) * i));
  if (!(Math.max(...Z) < 1.25)) {
    for (let b = 0; b < s; b++) {
      if (Z[b] < 1.25) continue;
      let n = (b + 0.5 - s * 0.5) * i;
      for (let l = w ? 1 : 0; l < q; l++) {
        let a = l ? 1.209 : 1.48,
          v = l ? 1.8 : 1.94,
          m = 0.61 + l * M,
          F = a * 0.5,
          O = m + v;
        (e.windows++,
          E === 2 &&
            ((l * 3 + b + R) % 4 !== 1 && o(n, -0.047, m + 0.114, a * 0.807, v - 0.235, 106330508),
            o(n, -0.076, m + 0.078, 0.061, v - 0.145, T),
            o(n, -0.083, m + v * 0.61, a - 0.077, 0.062, T)),
          t(n, -0.069, m - 0.088, a + 0.246, 0.219, 0.117, d),
          o(n, -0.181, m - 0.071, a + 0.225, 0.024, i1));
        let B = E === 2 && (l === 0 || (l === q - 1 && q >= 3 && (R % 2 || A % 2)));
        if (B) {
          const x = O - 0.5,
            I = F - 0.113;
          for (let g of [-1, 1]) {
            const _ = (K) => [n + g * I * V((K * G) / 12), -0.094, x + 0.382 * $((K * G) / 12)];
            for (let K = 0; K < 6; K++) {
              const U = _(K),
                C = _(K + 1);
              h(d, U, C, [C[0], -0.094, O + 0.029], [U[0], -0.094, O + 0.029]);
            }
            (c([n, -0.123, x], [n + g * I * 0.72, -0.123, x + 0.275], 0.037, N),
              o(n + g * (F - 0.053), -0.096, x, 0.133, 0.529, d),
              t(n + g * (F + 0.013), -0.098, x - 0.089, 0.211, 0.165, 0.121, d));
          }
          (o(n, -0.121, O - 0.012, a + 0.078, 0.06, W),
            o(n, -0.126, x - 0.029, a, 0.051, P),
            o(n, -0.131, x - 0.019, a, 0.016, u.brass),
            y(n, -0.116, x, F - 0.039, 0.465, 0.137, d, 0, G, 12),
            y(n, -0.119, x, I, 0.382, 0.036, N, 0, G, 12),
            t(n, -0.109, O - 0.139, 0.143, 0.141, 0.218, W));
        } else
          (o(n, -0.104, O - 0.072, a + 0.077, 0.082, P),
            t(n, -0.066, O - 0.024, a + 0.245, 0.196, 0.082, d));
        if (!l || E === 2)
          for (let x of [-1, 1]) o(n + x * (F - 0.04), -0.107, m, 0.067, v - (B ? 0.46 : 0.035), P);
        if (E === 2 && l === 1 && (A + b) % 3 === 1 && i > 2.44)
          for (let x of [-1, 1]) {
            const I = n + x * (F + 0.225);
            o(I, -0.105, m + 0.034, 0.345, v - 0.106, P);
            for (let g = 0; g < 6; g++)
              o(I, -0.115, m + 0.16 + g * 0.237, 0.296, 0.086, (0, u.tint)(P, 1.206));
            for (let g of [0.196, v - 0.248]) o(I, -0.131, m + g, 0.342, 0.051, u.gun);
          }
      }
    }
    if (!w && E === 2) {
      t(0, -0.103, 0.405, f - 0.105, 0.084, 0.104, (0, u.tint)(d, 0.845));
      for (let b of [-1, 1]) {
        const n = b * (f * 0.5 - 0.074);
        if (!(J(n) < 1.25)) {
          t(n, -0.109, 0.197, 0.223, 0.175, q * M - 0.44, (0, u.tint)(d, 0.967));
          for (let l = 0; l < q; l++) {
            const a = M * l;
            for (let v of [0.343, 1.069, 1.786])
              t(n - b * 0.058, -0.155, a + v, 0.333, 0.115, 0.282, W);
            t(n - b * 0.025, -0.151, a + M - 0.415, 0.298, 0.147, 0.248, d);
          }
        }
      }
    }
  }
}
function h1(p, r) {
  const { local: e, pillar: o, face: t } = p;
  for (let [y, j, h, c] of Q.trees) {
    if (H(y) <= 23.5 || H(y) > 65 || j > 49 || j < -59) continue;
    e(y, j, 2.365);
    let f = c1(0.743, 0.42 + c * 0.027);
    (o(0, 0, -0.017, f, f, 0.029, 5194051, 16, 0, 1),
      o(0, 0, 0.011, 0.293, 0.258, 0.053, 5783852, 8, 0, 1));
    for (let s = 0; s < 16; s++) {
      const i = (z, R, w) => [R * f * V((z * S) / 16), R * f * $((z * S) / 16), w];
      for (let [z, R, w, k] of [
        [0.947, 1, 0.018, 8743253],
        [0.636, 0.696, 0.019, 8414807],
        [0.413, 0.464, 0.021, 8414807],
      ])
        t(k, i(s, z, w), i(s + 1, z, w), i(s + 1, R, w), i(s, R, w));
      t(
        9336677,
        i(s - 0.088, 0.454, 0.024),
        i(s + 0.088, 0.454, 0.024),
        i(s + 0.061, 0.977, 0.024),
        i(s - 0.061, 0.977, 0.024)
      );
    }
    r.grates++;
  }
}
function d1(p, r, e, o) {
  (Object.assign(e, { balconies: 0, windows: 0, grates: 0 }),
    Y((t) => {
      (r.local(t.x, t.y, t.Z, t.angle), t.balcony && (u1(r, t), e.balconies++), p1(r, t, e));
    }),
    h1(r, e),
    o('旧街背巷 · 拱窗 阳台 铁篦'));
}

export { Y as localRows, d1 as stitch };
