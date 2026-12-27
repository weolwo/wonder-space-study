import * as __dep_0 from '@/engine/world/districts.js';
import * as __dep_1 from '@/engine/world/layout.js';
import * as __dep_2 from '@/engine/world/harbour.js';
import * as __dep_3 from '@/engine/world/valley.js';

var D = __dep_0,
  X = __dep_1,
  fe = __dep_2,
  W = __dep_3;
const {
    abs: a,
    floor: H,
    round: ke,
    ceil: ne,
    min: T,
    max: S,
    hypot: K,
    sin: oe,
    cos: re,
    sqrt: xe,
    PI: V,
    exp: ze,
  } = Math,
  I = (y, i = 0, b = 1) => T(S(y, i), b),
  U = (y, i, b) => y + (i - y) * b,
  ee = 2.365,
  de = 8.178,
  te = new Map();
function ye(y, i) {
  let b = ((i + 2270) * 526) / 1292,
    h = H(b),
    p = b - h,
    M = -2270 + (h * 1292) / 526,
    B = M + 1292 / 526,
    N = (0, W.river)(M),
    P = (0, W.river)(B),
    Y = y - U(N, P, p),
    E = Y / 288;
  for (let n = 0; n < 4; n++) E -= (E * (288 + 540 * E * E) - Y) / (288 + 1620 * E * E);
  let G = H((E + 1) * 246);
  function O(n) {
    let o = n / 246 - 1;
    return o * (288 + 540 * o * o);
  }
  let F = (Y - O(G)) / (O(G + 1) - O(G));
  function Q(n, o, l, f) {
    const u = n + 512 * o;
    return (te.has(u) || te.set(u, (0, W.terrain)(l + O(n), f)), te.get(u));
  }
  let e = Q(G, h, N, M),
    t = Q(G + 1, h + 1, P, B);
  return F > p
    ? e * (1 - F) + p * t + (F - p) * Q(G + 1, h, N, M)
    : e * (1 - p) + F * t + (p - F) * Q(G, h + 1, P, B);
}
const he = [
  { name: '摘星桥', x: -1.318, y: 15.61, a: 1.571, r: 3.574, e: 0.169 },
  { name: '临河街', x: -24.12, y: -4.65, a: 0.004, r: 3.32, e: 0.175 },
  { name: '钟楼', x: -29.4, y: 27.31, a: 3.117, r: 3.64, e: 0.112 },
  { name: '绯帆码头', x: 24.91, y: -41.93, a: 0, r: 3.55, e: 0.211 },
  { name: '花谷', x: -426.975, y: -1806.4, a: 2.762, r: 3.912, e: -0.086 },
  { name: '暗灵猫舍', x: -23.12, y: 1.982, a: -1.802, r: 2.886, e: 0.187 },
];
function pe(y, i) {
  const b = (0, D.address)(y, i);
  return (
    b ||
    (i < -1300
      ? '花谷'
      : y > -26.34 && y < -21.87 && i > -3.894 && i < 4.113
        ? '暗灵猫舍'
        : a(y) < 30.84 && a(i - 16) < 4
          ? '摘星桥'
          : i < -37.8 && a(y) < 41.67
            ? '绯帆码头'
            : i > 27.88 && y < -20 && y > -39.72
              ? '钟楼'
              : a(y) < 19.51
                ? '水巷'
                : a(y) < 27
                  ? '临河街'
                  : y < 0
                    ? '钟楼西街'
                    : '白帆东街')
  );
}
function C(y, i, b = !1) {
  if (i < -950) return (0, D.valleyGround)(y, i, ye);
  let h = a(y),
    p = a(i - 16);
  if (h < 30.82 && p <= 4.09) {
    if (h <= 20.68) return de;
    let M = (h - 20.718) / 0.56;
    return b ? U(8.19, 2.365, I((h - 21.01) / 9.812)) : 8.191 - 0.336 * I(H(M), 0, 17);
  }
  if (a(y + 29) < 7.52 && i > 36.82 && i < 42.5)
    return i >= 41.56
      ? 7.009
      : b
        ? U(ee, 7.01, I((i - 36.7) / 5.06))
        : T(7.01, 2.744 + 0.355 * H(S(0, (i - 36.87) / 0.39)));
  if (h > 17.94 && h < 31.064 && i < -52.19 && i > -54.74) {
    let M = 1.2916666666666667;
    return b ? U(1.26, M, I((-52.19 - i) / 0.231)) : M;
  }
  if (a(h - 24.5) < 2.28 && i < -38.1 && i > -54.36) {
    let M = -i - 38;
    return b ? U(2.414, 1.26, I(M / 2.99)) : S(1.26, 2.431 - 0.197 * H((M + 0.026) / 0.494));
  }
  if (h < 19.56) {
    for (let M of [-26, -3, 34])
      if (a(i - M) < 1.26)
        return b
          ? U(1.25, ee, I((h - 17.43) / 2.18))
          : h > 19.598
            ? ee
            : S(1.253, 2.192 - 0.194 * S(0, H((19.595 - h) / 0.392)));
  }
  return (0, D.cityHeight)(y, i, b);
}
function ge() {
  const y = [],
    i = new Map(),
    b = (e, t) => H((e + 76) / 5) + 100 * H((t + 72) / 5);
  function h(e, t, n, o, l, f, u = !1, r = !0, s = !0) {
    const g = { x: e, y: t, a: n, b: o, bot: l, z: f, round: u, camera: r, body: s };
    y.push(g);
    for (let d = H((e + 76 - n - 0.95) / 5); d <= H((e + 76 + n + 0.95) / 5); d++)
      for (let c = H((t + 72 - o - 0.95) / 5); c <= H((t + 72 + o + 0.95) / 5); c++) {
        let j = d + 100 * c;
        (i.has(j) || i.set(j, []), i.get(j).push(g));
      }
  }
  function p(e, t, n, o, l, f = !0) {
    h(e, t, n, n, o, l, !0, f);
  }
  for (const [e, t, n, o, l, f, u, r, s, g] of X.houses.concat(D.upperHomes)) {
    const d = r % 2 === 0 ? o * 0.5 : l * 0.5,
      c = r % 2 === 0 ? l * 0.5 : o * 0.5,
      j = a(e) < 63 && t < 51,
      z = j ? 0.257 : 0.124;
    if ((h(e, t, d + z, c + z, n - 0.21, n + s * f + g), j)) {
      h(e, t, d + 0.453, c + 0.453, n + 2.31, n + s * f + 0.16, !1, !0, !1);
      const A = (R, m, x) => {
        const q = re(R),
          v = oe(R);
        for (const k of [-1, 1]) {
          const w = k * 0.388 * m,
            L = -x * 0.5 - 0.479;
          p(e + q * w - v * L, t + v * w + q * L, 0.365, n, n + 0.93);
        }
        h(
          e + v * (x * 0.5 + 0.807),
          t - q * (x * 0.5 + 0.807),
          a(q) * m * 0.488 + a(v) * 0.756,
          a(v) * m * 0.488 + a(q) * 0.756,
          n + 2.23,
          n + 3.05,
          !1,
          !0,
          !1
        );
      };
      (A(r * V * 0.5, o, l),
        a(e) !== 32.6 && a(e) < 51 && t > -47 && A(e > 0 ? -V * 0.5 : V * 0.5, l, o));
    }
  }
  (0, D.extraSolids)(h, p);
  for (const [e, t, n, o] of X.trees)
    (a(e) < 23.5 && t <= 48 && t >= -36 && p(e, t, 0.764, 2.31, 2.72, !1),
      p(e, t, T(0.276, 0.033 * o), n - 0.13, n + o * 0.626, !1));
  for (const [e, t, n, o = 1] of X.lamps) p(e, t, o * 0.196, n - 0.023, n + 4.32 * o);
  for (let [e, t, n, o] of X.tents) h(e, t, o, o, n, n + 3.28);
  h(-25.415, 1.762, 0.398, 0.72, 2.31, 3.96);
  for (let [e, t, n] of fe.seats)
    (h(e, t, n % 2 ? 0.306 : 1.088, n % 2 ? 1.088 : 0.306, 2.36, 3.43),
      p(e + re(-n * V * 0.5) * 1.51, t + oe(-n * V * 0.5) * 1.51, 0.396, 2.36, 3.325));
  for (let e of [-1, 1]) {
    for (let t of [-19.6, -8.1, 8.1, 19.6]) p(t, 16 + e * 4, 0.694, 7.48, 9.54);
    for (let t of [-19.6, 19.6]) p(t, 16 + e * 4, 1.47, 0, 7.44);
    (p(e * 20.25, -17, 0.17, 2.35, 9.16), p(e * 19.8, 28, 0.17, 2.35, 9.16));
    for (let t of [-29 - 2.51, -29 + 2.51]) p(t, 43.893, 0.35, 7, 8.11);
    for (let t of [-1, 1])
      for (let n = 0; n < 7; n++) p(e * (24.5 + t * 2.17), -38.75 - 2.31 * n, 0.23, 1, 1.983);
    for (let t of [-1, 1]) p(e * (24.5 + t * 5.731), -53.39, 0.224, 1, 3.1);
    for (let t of [-26, -3, 34])
      for (let n of [13, 16, 18]) for (let o of [-1, 1]) p(n * e, t + 1.13 * o, 0.153, 0.7, 1.92);
  }
  for (let e of [-1, 1]) {
    for (let t of [20.5, 25.5, 30.5]) h(e * t, -38.3229, 0.504, 0.504, 1.44, 2.806, !1, !1, !0);
    for (let t of [-1, 1])
      (p(e * (24.5 + 1.92 * t), -38.19, 0.132, 1.18, 3.218, !1),
        p(e * (24.5 + 1.92 * t), -41.141, 0.132, 1.18, 2.052, !1));
  }
  (h(-29, 52, 7.47, 7.5, 3, 73), h(-29, 52, 9.5, 9.5, 2.2, 7, !1, !0, !1));
  function M(e, t, n) {
    return (0, D.extendedLand)(e, t, n, C);
  }
  function B(e, t, n, o, l = !1) {
    if ((0, D.keepTouch)(e, t, n, o)) return !0;
    let f = i.get(b(e, t));
    if (!f) return !1;
    for (let u = 0; u < f.length; u++) {
      let r = f[u];
      if (l ? !r.camera : !r.body) continue;
      let s = a(e - r.x),
        g = a(t - r.y);
      if (
        !(s >= r.a + o || g >= r.b + o || n - o > r.z || n + (l ? o : 1.622) < r.bot) &&
        !(r.round
          ? s * s + g * g > (r.a + o) ** 2
          : S(0, s - r.a) ** 2 + S(0, g - r.b) ** 2 > o * o)
      )
        return !0;
    }
    return !1;
  }
  function N(e, t, n = 0.284) {
    return M(e, t, n) && !B(e, t, C(e, t), n);
  }
  function P(e, t, n, o, l) {
    return N(n, o, l) ? a(C(n, o, !0) - C(e, t, !0)) < 0.475 : !1;
  }
  function Y(e, t, n = 0.308) {
    let o = t.x - e.x,
      l = t.y - e.y,
      f = ne(K(o, l) / 0.155);
    if (f > 1)
      for (let u of [0.018, 0.067, 0.113]) {
        let r = u / (0.155 * f);
        if (!N(e.x + o * r, e.y + l * r, T(0.2889, n))) return !1;
      }
    for (let u = 1; u <= f; u++)
      if (
        !P(
          e.x + (o * (u - 1)) / f,
          e.y + (l * (u - 1)) / f,
          e.x + (o * u) / f,
          e.y + (l * u) / f,
          n
        )
      )
        return !1;
    return !0;
  }
  function E(e, t, n, o = 0.289) {
    let l = e.x,
      f = e.y,
      u = S(1, ne(K(t, n) / 0.078)),
      r = t / u,
      s = n / u;
    for (let g = 0; g < u; g++) {
      if (s && a(a(e.x) - 24.5) < 1.946 && e.y > -42.75 && e.y < -35.36) {
        const m = Math.sign(s) * (-38.3229 - e.y) - (0.504 + o),
          x = a(e.x) < 23.18,
          q = x ? 22.89 + o - a(e.x) : a(e.x) - 24.4 + o;
        if (m >= 0 && m < (s > 0 ? 3.12 : 1.84) && q > 0 && a(r) < 0.71 * a(s)) {
          const v = I(q / S(0.083, m - (x ? 2.34 : 0)), 0, 1.56),
            k = Math.sign(e.x) * (x ? -1 : 1),
            w = K(r, s),
            L = T(-v, (r * k) / a(s));
          ((s = (Math.sign(s) * w) / xe(1 + L * L)), (r = k * a(s) * L));
        }
      }
      const d = e.x,
        c = e.y;
      if (P(d, c, d + r, c + s, o)) {
        ((e.x += r), (e.y += s));
        continue;
      }
      const j = i.get(b(d, c));
      let z = !1;
      if (j) {
        const m = C(d, c, !0);
        for (const x of j) {
          if (!x.body || m > x.z + o || m + 1.62 < x.bot) continue;
          const q = d - x.x,
            v = c - x.y;
          let k = x.round ? q : q - I(q, -x.a, x.a),
            w = x.round ? v : v - I(v, -x.b, x.b);
          const L = K(k, w);
          if (L < 0.001 || L > (x.round ? x.a : 0) + o + 0.084) continue;
          ((k /= L), (w /= L));
          const J = k * r + w * s;
          if (J >= 0) continue;
          const Z = r - k * J,
            _ = s - w * J;
          if (!(Z * Z + _ * _ < (r * r + s * s) * 0.008) && P(d, c, d + Z, c + _, o)) {
            ((e.x += Z), (e.y += _), (z = !0));
            break;
          }
        }
      }
      if (z) continue;
      const A = r && P(d, c, d + r, c, o),
        R = s && P(d, c, d, c + s, o);
      A && (!R || a(r) > a(s)) ? (e.x += r) : R && (e.y += s);
    }
    return K(e.x - l, e.y - f);
  }
  function G(e, t) {
    if (Y(e, t, 0.289)) return [t];
    const n = K(e.x - t.x, e.y - t.y) > 33 ? 0.476 : 0.301,
      o = [1, 512, -1, -512, 513, -513, 511, -511],
      l = 256 + 256 * 512,
      f = new Map([[l, 0]]),
      u = new Map(),
      r = [[0, l]],
      s = (m) => ({ x: e.x + ((m % 512) - 256) * n, y: e.y + (H(m / 512) - 256) * n }),
      g = (m) => {
        let x = s(m);
        return K(x.x - t.x, x.y - t.y);
      },
      d = new Set();
    let c = l,
      j = g(l);
    for (; r.length && d.size < 4200;) {
      let m = 0;
      for (let k = 1; k < r.length; k++) r[k][0] < r[m][0] && (m = k);
      let x = r[m][1];
      if (((r[m] = r[r.length - 1]), r.pop(), d.has(x))) continue;
      d.add(x);
      const q = s(x),
        v = g(x);
      if ((v < j && ((j = v), (c = x)), v < 0.51 && Y(q, t, 0.29))) {
        c = x;
        break;
      }
      for (let k = 0; k < 8; k++) {
        const w = x + o[k],
          L = f.get(x) + (k < 4 ? n : n * 1.41421356);
        if (d.has(w) || L >= (f.get(w) ?? 1 / 0)) continue;
        const J = s(w);
        !N(J.x, J.y, 0.307) ||
          !Y(q, J, 0.289) ||
          (f.set(w, L), u.set(w, x), r.push([L + g(w) * 1.071, w]));
      }
    }
    let z = [];
    for (let m = c; m !== l; m = u.get(m)) z.unshift(s(m));
    Y(s(c), t, 0.289) && z.push(t);
    let A = [],
      R = e;
    for (let m = 0; m < z.length;) {
      let x = z.length - 1;
      for (; x > m && !Y(R, z[x], 0.29);) x--;
      (A.push(z[x]), (R = z[x]), (m = x + 1));
    }
    return A;
  }
  function O(e, t = 0.702) {
    for (let n = 0; n < 2; n++) {
      let o = i.get(b(e.x, e.y));
      if (!o) break;
      for (let l = 0; l < o.length; l++) {
        let f = o[l];
        if (!f.camera || !f.body || e.z - 0.189 > f.z || e.z + 0.224 < f.bot) continue;
        let u = e.x - f.x,
          r = e.y - f.y;
        if (a(u) > f.a + t || a(r) > f.b + t) continue;
        let s = u - I(u, -f.a, f.a),
          g = r - I(r, -f.b, f.b);
        f.round && ((s = u), (g = r));
        let d = K(s, g),
          c = t + (f.round ? f.a : 0) - d;
        c <= 0 ||
          (d < 1e-5
            ? a(u) - f.a > a(r) - f.b
              ? (e.x = f.x + Math.sign(u || 1) * (f.a + t))
              : (e.y = f.y + Math.sign(r || 1) * (f.b + t))
            : ((e.x += (s / d) * c), (e.y += (g / d) * c)));
      }
    }
    return e;
  }
  function F(e, t, n) {
    if (e.y < -995) return n;
    let o = n;
    for (let l = 0.292; l < o + 0.126; l += 0.161) {
      let f = e.x + t.x * l,
        u = e.y + t.y * l,
        r = e.z + t.z * l,
        s = i.get(b(f, u));
      if (!s) continue;
      let g = 0.182 + T(0.739, 0.033 + l * 0.282);
      for (let d = 0; d < s.length; d++) {
        let c = s[d];
        if (
          !c.camera ||
          a(f - c.x) > c.a + g ||
          a(u - c.y) > c.b + g ||
          r <= c.bot - g ||
          r >= c.z + g
        )
          continue;
        let j = c.round ? K(f - c.x, u - c.y) - c.a : S(a(f - c.x) - c.a, a(u - c.y) - c.b);
        j = S(j, r - c.z, c.bot - r) - 0.181;
        let z = I(j / (g - 0.181)),
          A = S(1.298, l - 0.191);
        o = T(o, A + (n - A) * z * z * (2.794 - 1.794 * z));
      }
    }
    return S(1.495, o);
  }
  function Q(e, t, n, o = 0.182) {
    let l = 0.19;
    for (; l < n + 0.12; l += 0.086) {
      let f = e.x + t.x * l,
        u = e.y + t.y * l,
        r = e.z + t.z * l;
      if (B(f, u, r, o, !0)) break;
      let s = a(f),
        g = a(u - 16);
      if (u < -950) {
        if (r < C(f, u, !0) + 0.185) break;
      } else if ((s <= 31 && g <= 4.33) || (a(f + 29) < 7.55 && u >= 36.82 && u < 44.6)) {
        let d = C(f, u, !0);
        if ((g > 3.58 && s < 30.83 && g < 4.31 && (d = C(f, 16, !0) + 1.196), r < d + 0.226)) break;
      } else if (r < C(f, u, !0) + 0.194) break;
    }
    return T(n, S(0.047, l - 0.136));
  }
  return {
    free: N,
    clear: Y,
    canStep: P,
    move: E,
    boxes: y,
    reroute: G,
    limitLens: Q,
    softLimit: F,
    wallPush: O,
    touch: B,
  };
}

export { ge as createNav, C as road, he as scenes, pe as where };
