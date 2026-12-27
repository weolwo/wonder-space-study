import * as __dep_0 from '@/engine/world/neighborhoods.js';
import * as __dep_1 from '@/engine/world/districts.js';

var N = __dep_0,
  q = __dep_1;
function $(a) {
  const l = new Map();
  for (const [b, v, g, P, d, A, y, H, S] of N.default.stairs) {
    let z = function (c, o, s, e, i) {
      C.push(...c, ...o, ...s, ...c, ...s, ...e);
      for (let j = 0; j < 6; j++) D.push(i >> 16, (i >> 8) & 255, i & 255, 0);
    };
    const T = Math.floor(b / 68) + Math.floor(v / 69) * 16;
    l.has(T) || l.set(T, { v: [], c: [] });
    const { v: C, c: D } = l.get(T),
      t = (c, o, s) => [b + g * c - P * o, v + P * c + g * o, s],
      f = (H - y) / S,
      r = d / S,
      n = A - 0.126;
    for (let c = 0; c < S; c++) {
      const o = c * r,
        s = o + r,
        e = y + f * (c + 1),
        i = [14006166, 15059362, 14598048, 14336422][c % 4];
      (z(t(o, -n, e - f), t(o, -n, e), t(o, n, e), t(o, n, e - f), 10583145),
        z(t(o, -n, e), t(o + 0.057, -n, e), t(o + 0.057, n, e), t(o, n, e), 16770230));
      const j = n * ((c % 3) - 1) * 0.32;
      for (const [k, _] of [
        [-n, j - 0.009],
        [j + 0.009, n],
        [j - 0.009, j + 0.009],
      ])
        z(
          t(o + 0.057, k, e),
          t(s, k, e),
          t(s, _, e),
          t(o + 0.057, _, e),
          k === j - 0.009 ? 11570295 : i
        );
    }
    for (const c of [-1, 1]) {
      const o = c * n,
        s = c * A,
        e = y + f + 0.041,
        i = H + f + 0.041;
      (z(t(0, s, y), t(d, s, y), t(d, s, i), t(0, s, e), 11177083),
        z(t(0, o, y), t(0, o, e), t(d, o, i), t(d, o, y), 11702649),
        z(t(0, o, y), t(0, o, e), t(0, s, e), t(0, s, y), 12819581),
        z(t(d, o, H), t(d, s, H), t(d, s, i), t(d, o, i), 12819581),
        z(t(0, o, e), t(d, o, i), t(d, s, i), t(0, s, e), 16507308));
    }
  }
  for (const [b, { v, c: g }] of l) {
    const P = a.add(a.raw(v, g, null, !0), a.matte);
    P.name = '山城石阶 · ' + b;
  }
  o0(a);
}
function o0(a) {
  const l = [],
    b = [],
    { sin: v, cos: g, PI: P } = Math,
    d = (f, r, n, c, o) => {
      l.push(...f, ...r, ...n, ...f, ...n, ...c);
      for (let s = 0; s < 6; s++) b.push(o >> 16, (o >> 8) & 255, o & 255, 0);
    };
  function A(f, r, n, c) {
    return Array.from({ length: c }, (o, s) => [
      f + n * g((s * 2 * P) / c),
      r + n * v((s * 2 * P) / c),
    ]);
  }
  function y(f, r, n, c, o = !1) {
    for (let s = 0; s < f.length; s++) {
      const [e, i] = f[s],
        j = f[(s + 1) % f.length],
        k = Math.hypot(j[0] - e, j[1] - i),
        _ = (j[0] - e) / k,
        E = (j[1] - i) / k,
        w = (p, u, h = 0) => [e + _ * p + E * h, i + E * p - _ * h, u],
        I = (p, u, h, m, x, M) => d(w(p, h, x), w(u, h, x), w(u, m, x), w(p, m, x), M);
      if ((I(0, k, r, n, 0, c), !!o)) {
        for (let p = 0; p < 3; p++) {
          const u = (k * (p + 0.5)) / 3,
            h = n - 4.5,
            m = k * 0.109;
          I(u - m, u + m, r, h, 0.038, 4868179);
          for (const x of [-1, 1]) {
            const M = u + x * m;
            (I(M - 0.19, M + 0.19, r, h, 0.084, 11705223),
              I(M - 0.33, M + 0.33, h - 0.4, h, 0.121, 13677459));
          }
          for (let x = 0; x < 13; x++) {
            const M = (J, K, O) => w(u + g((J * P) / 13) * K, h + v((J * P) / 13) * K, O),
              F = w(u, h - 0.001, 0.038);
            d(M(x, m, 0.038), M(x + 1, m, 0.038), F, F, 4868179);
            const G = x === 6 ? 0.39 : 0.206;
            d(
              M(x, m + G, 0.084),
              M(x + 1, m + G, 0.084),
              M(x + 1, m - 0.19, 0.084),
              M(x, m - 0.19, 0.084),
              x % 2 ? 12231824 : 13283738
            );
          }
          for (let x = r; x < h - 0.6; x += 0.86)
            I(u - m + 0.2, u + m - 0.2, x, x + 0.032, 0.063, 6576225);
        }
        for (const [p, u, h] of [
          [n - 0.55, 0.55, 9074801],
          [n - 0.18, 0.18, 14730149],
          [n - 8, 0.28, 8810860],
          [n - 8, 0.07, 12690569],
        ])
          (I(0, k, p, p + u, 0.118, h),
            d(w(0, p + u, 0), w(0, p + u, 0.118), w(k, p + u, 0.118), w(k, p + u, 0), 14927271));
      }
    }
  }
  const { x: H, y: S, r: T, n: C, bottom: D, top: t } = q.keep;
  y(A(H, S, T, C), D, t, 8812142, !0);
  for (const [f, r, n, c] of q.westHall)
    y(
      [
        [f - n, r - c],
        [f + n, r - c],
        [f + n, r + c],
        [f - n, r + c],
      ],
      24,
      34,
      9930881
    );
  for (const [f, r, n, c] of q.pillars) y(A(f, r, c, 10), 24, n, 11573903);
  for (const [f, r, n, c, o] of q.highTrees) y(A(f, r, 0.044 * c, 5), o - 0.22, n, 7160112);
  const z = a.add(a.raw(l, b, null, !0), a.matte);
  z.name = '星冠城堡 · 拱券与台基';
}

export { $ as stoneSteps };
