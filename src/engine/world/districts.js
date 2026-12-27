import * as __dep_0 from '@/engine/world/neighborhoods.js';
import * as __dep_1 from '@/engine/world/layout.js';
import * as __dep_2 from '@/engine/world/valley.js';

var h = __dep_0,
  D = __dep_1,
  v = __dep_2;
const { floor: x, abs: s, round: X, max: H, min: j, cos: F, sin: Y, PI: M } = Math,
  _ = new Float32Array(112),
  q = Array.from({ length: 224 }, () => []),
  B = Array.from({ length: 224 }, () => []);
for (const [n, t, r] of h.default.courts) _[X((s(n) - 30.5) / 23) + 7 * X((t + 49) / 22)] = r;
for (const n of h.default.stairs) {
  const [t, r, o, e, f] = n,
    u = x((s(t + o * 0.5 * f) - 19) / 23),
    a = x((r + e * 0.5 * f + 60) / 22);
  q[u + a * 7 + (t < 0 ? 112 : 0)].push(n);
  for (const c of [0, 1])
    u + o * o * c < 7 &&
      a + e * c < 16 &&
      B[u + o * o * c + 7 * (a + e * c) + (t < 0 ? 112 : 0)].push(n);
}
function $(n, t, r) {
  const o = s(n);
  if (o < 19 || o >= 180 || t < -60 || t >= 292) return;
  const e = B[x((o - 19) / 23) + 7 * x((t + 60) / 22) + (n < 0 ? 112 : 0)];
  for (const [f, u, a, c, m, p, k, w, g] of e) {
    const l = (n - f) * a + (t - u) * c;
    if (l >= -1.1 && l <= m + 1.1 && s((n - f) * c - (t - u) * a) < p + 0.025) {
      const i = m / g,
        z = r(a, c, l, -i * 0.5, i * 2, g * 0.5 + 0.5, 1.09);
      return ((z.district = !0), z);
    }
  }
}
const G = new Map();
function C(n, t, r) {
  let o = n / t;
  for (let e = 0; e < 5; e++) o -= (o * (t + r * o * o) - n) / (t + 3 * r * o * o);
  return o;
}
function L(n, t) {
  if (t < -922 || t > 1470 || s(n) > 1478 || (s(n) < 146 && t < 250 && t > -190)) return -4;
  const r = j(339, H(0, x((1 + C(n, 538, 940)) * 170))),
    o = j(335, H(0, x((1 + C(t - 122, 624, 724)) * 168)));
  function e(l) {
    const i = l / 170 - 1;
    return i * (538 + 940 * i * i);
  }
  function f(l) {
    const i = l / 168 - 1;
    return i * (624 + 724 * i * i) + 122;
  }
  const u = e(r),
    a = e(r + 1),
    c = f(o),
    m = f(o + 1),
    p = (n - u) / (a - u),
    k = (t - c) / (m - c),
    w = (l, i, z) => (G.has(l) || G.set(l, z < -920 ? -5 : (0, v.terrain)(i, z)), G.get(l)),
    g = r + o * 341;
  return (
    (1 - H(p, k)) * w(g, u, c) +
    j(p, k) * w(g + 342, a, m) +
    (p > k ? (p - k) * w(g + 1, a, c) : (k - p) * w(g + 341, u, m))
  );
}
function b(n, t, r) {
  return t < -2270 || t > -978 || s(n - (0, v.river)(t)) > 827.7 ? -4 : r(n, t);
}
const E = (n, t) => n * n + (t + 400) * (t + 400) < 2475 * 2475;
function T(n, t, r = !0) {
  const o = s(n);
  if (o < 19 || o >= 180 || t < -60 || t >= 292) return null;
  const e = x((o - 19) / 23) + 7 * x((t + 60) / 22),
    f = _[e];
  if (!f) return null;
  for (const [u, a, c, m, p, k, w, g, l] of q[e + (n < 0 ? 112 : 0)]) {
    const i = (n - u) * c + (t - a) * m;
    if (!(i < 0 || i > p || s((n - u) * m - (t - a) * c) > k))
      return w + (g - w) * (r ? j(1, i / p + 0.47 / l) : j(l, 1 + x((l * i) / p)) / l);
  }
  return f;
}
function J(n, t, r = !0) {
  const o = s(n);
  if (t >= -38.3 && t < -38 && o >= 19 && o < 42) return 2.365;
  if (t >= 42.5 && t <= 61.5 && s(n + 29) <= 9.5) return 7;
  if (o <= 19.5 && t >= 220 && t <= 300) return t >= 234 && t <= 298 ? 36.802 : 34;
  if (o <= 19.26 && t >= 113 && t <= 118) return 15.24;
  if (o <= 19.26 && t >= 190 && t <= 195) return 27.64;
  if (o >= 18.64 && o < 19.56 && t >= -36 && t <= 96) return T(19.56, t, !0) ?? 0;
  if (s(o - 116.5) < 2.246 && t < -38 && t >= -52.41) return 1.26;
  if (s(o - 116.5) < 6.19 && t <= -52.19 && t >= -54.32) return 1.29;
  if (o >= 12.3 && o < 19 && s(t - 63) <= 1.24) return 1.25;
  const e = T(n, t, r);
  return e === null ? L(n, t) : o > 145 || t > 250 ? H(e, L(n, t)) : e;
}
function y(n, t, r, o) {
  if (!E(n, t)) return !1;
  const e = s(n),
    f = s(t - 16);
  if (t < -950) return o(n, t) > 0.018;
  if (e < 30.93 && f < 4.14) return f < (e < 20.96 ? 3.907 : 3.63) - r;
  if (s(n + 29) < 7.54 && t > 36.85 && t < 42.5) return s(n + 29) <= 7.14 - r;
  if (t > -38.12 && t < 50 && e >= 19.135 + r && e < 65) return !0;
  if (t <= -38.12 && e < 42)
    return t < -54.315 + r
      ? !1
      : t < -52.21 - r
        ? s(e - 24.5) <= 6.193 - r
        : s(e - 24.5) < (t > -41.17 ? 1.89 : 2.17) - r;
  if (s(e - 116.5) < 6.195 && t <= -38 && t >= -54.32 + r)
    return s(e - 116.5) < (t < -52.21 - r ? 6.18 : 2.21) - r;
  if (e < 19.135 + r && t < 220) {
    if (e >= 12.288 + r) {
      for (const u of [-26, -3, 34, 63]) if (s(t - u) < 1.121 - r) return !0;
    }
    return e <= 19.26 && ((t > 113 + r && t < 118 - r) || (t > 190 + r && t < 195 - r));
  }
  return J(n, t) > 0.02;
}
const d = { x: 66, y: 197, r: 43, n: 13, bottom: 17, top: 34 },
  I = Array.from({ length: d.n }, (n, t) => {
    const r = ((t + 0.5) * 2 * M) / d.n;
    return [F(r), Y(r)];
  }),
  tt = d.r * F(M / d.n);
function rt(n, t, r, o) {
  if (
    ((n -= d.x), (t -= d.y), s(n) > d.r + o || s(t) > d.r + o || r - o > 44 || r < d.bottom - 1.75)
  )
    return !1;
  for (let e = 0; e < I.length; e++) if (n * I[e][0] + t * I[e][1] > tt + o) return !1;
  return !0;
}
const P = [];
for (const n of [-100, -70, -40]) for (const t of [218, 241, 264]) P.push([n, t, 11, 10]);
const nt = h.default.keeps.filter(([n, t, r]) => n < -30 && t === 228 && r === 34),
  S = [];
for (const [n, t, r, o] of D.trees) {
  if (n < 19 || n > 116 || t < 139 || t > 246 || r < 26) continue;
  const e = T(n, t);
  e !== null && r > e + 0.05 && S.push([n, t, r, o, e]);
}
function ot(n, t) {
  for (const [r, o, e, f, u] of h.default.keeps)
    t(r, o, f, r < -30 && o === 228 && e === 34 ? 24 : e, e + u * 1.4);
  for (const [r, o, e, f, u] of S) t(r, o, 0.04 * f, u - 0.12, e + 0.08, !1);
  for (const [r, o, e, f = 1] of h.default.lights) t(r, o, 0.184 * f, e, e + 4.35 * f);
  for (const [r, o, e] of h.default.cargo) n(r, o, 0.423, 0.425, 1.24, e ? 2.23 : 2.11, !!e);
  for (const [r, o, e, f, u] of h.default.rocks)
    t(r + f * 0.06, o + f * 0.05, f * 0.815, -1, e + u);
  for (const [r, o, e] of h.default.boats) t(r, o, 0.135, 0, e + 0.48);
  for (let r of [-1, 1]) {
    (t(r * 35, -52, 2.81, 2.7, 15.9), t(r * 35, -52, 4.63, 0, 2.76));
    for (const [o, e, f] of [
      [122.5, -38, 7.08],
      [145.5, -16, 8.65],
      [168.5, 6, 10.23],
    ])
      for (let u = -2; u <= 2; u++) n(r * (o + u * 5), e - 0.31, 0.494, 0.49, 0, f + 0.47);
    for (let o = 0; o < 7; o++)
      for (const e of [-1, 1]) t(r * (116.5 + 2.17 * e), -38.75 - 2.31 * o, 0.23, 0, 1.95);
    for (let o = 0; o < 3; o++)
      for (let e of [-1, 1]) t(r * [13, 16, 18][o], 63 + e * 1.13, 0.153, 0, 1.92);
    t(-29 + r * 2.115, 43.94, 0.323, 6.99, 10.96);
  }
  for (const [r, o, e, f] of P) n(r, o, e, f, 24, 55);
  (n(0, 265, 12, 20, 35.9, 65),
    t(66, 197, 36.8, 44, 49),
    t(66, 197, 32.6, 49, 52),
    t(66, 197, 30.6, 52, 61));
  for (let r = 0; r < 18; r++) t(66 + 37 * F((r * M) / 9), 197 + 37 * Y((r * M) / 9), 2.68, 31, 50);
}
const et = h.default.houses;
function ft(n, t) {
  const r = s(n);
  return t < -950
    ? t < -1940
      ? '花谷 · 雪岭'
      : t > -1540
        ? '花谷 · 入海口'
        : s(n - (0, v.river)(t)) > 56
          ? '花谷 · 山野'
          : ''
    : t < -105 || r > 191 || t > 300
      ? '海湾山野'
      : t > 211 && r < 21
        ? '北岸礼堂'
        : t > 135
          ? n > 16
            ? '星冠城堡外街'
            : '北岸高街'
          : t >= 61.5
            ? n < 0
              ? '钟楼上街'
              : '白帆上街'
            : r > 65
              ? n < 0
                ? '西港外街'
                : '东港外街'
              : '';
}

export {
  ft as address,
  J as cityHeight,
  L as coastHeight,
  y as extendedLand,
  ot as extraSolids,
  S as highTrees,
  d as keep,
  rt as keepTouch,
  E as openWaters,
  nt as pillars,
  T as platform,
  $ as stairAt,
  et as upperHomes,
  b as valleyGround,
  P as westHall,
};
