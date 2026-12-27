import * as __dep_0 from '@/engine/world/charts.js';
import * as __dep_1 from '@/engine/world/paths.js';
import * as __dep_2 from '@/engine/world/districts.js';

var S = __dep_0,
  D = __dep_1,
  T = __dep_2;
const { floor: O, round: P, abs: q, hypot: Q, min: R, max: ct } = Math,
  V = (t, r = 0, s = 1) => R(s, ct(r, t)),
  ut = (t, r, s, u) => t + (r - t) * (1 - Math.exp(-s * u)),
  ft = (t) => Math.atan2(Math.sin(t), Math.cos(t)),
  E = (t, r) => Q(t.x - r.x, t.y - r.y),
  at = (t, r) => Math.atan2(r.x - t.x, t.y - r.y),
  F = (t) => ({ x: t.x, y: t.y, z: t.z }),
  lt = (t, r, s) => ({ x: t.x + s * Math.sin(r), y: t.y - s * Math.cos(r), z: t.z }),
  xt = (t, r, s) => {
    const u = V((s - t) / (r - t));
    return u * u * (3 - 2 * u);
  };
function ht({ w: t, h: r, x0: s, y0: u, k: c, runs: M }, a) {
  const N = new Uint8Array(t * r);
  let j = 0;
  for (const e of M) {
    const n = j + (e >> 2);
    (N.fill(e & 3, j, n), (j = n));
  }
  if (j !== N.length) throw Error('地图数据不完整');
  const I = (e, n) => {
      const o = P((e - s) * c),
        i = P((n - u) * c);
      return o < 0 || o >= t || i < 0 || i >= r ? -1 : o + i * t;
    },
    B = (e) => ({ x: s + (e % t) / c, y: u + O(e / t) / c }),
    A = a >= 2,
    d = (e) => (A ? N[e] === 0 : N[e] > 0);
  function g(e, n) {
    const o = I(e, n);
    if (o >= 0) return d(o);
    if (!(0, T.openWaters)(e, n)) return !1;
    const i = (0, D.road)(e, n, !0);
    return A ? i < -0.055 : i > 0.018;
  }
  function C(e) {
    const n = I(e.x, e.y);
    if (d(n)) return n;
    if (n < 0) return -1;
    const o = n % t;
    for (let i = 1; i <= 5; i++)
      for (let h = -i; h <= i; h++)
        for (let l = -i; l <= i; l++) {
          if (o + l < 0 || o + l >= t) continue;
          const z = n + h * t + l;
          if ((q(h) === i || q(l) === i) && d(z)) return z;
        }
    return -1;
  }
  function _(e, n) {
    const o = Math.ceil(E(e, n) * c * 1.6);
    for (let i = 1; i <= o; i++)
      if (!g(e.x + ((n.x - e.x) * i) / o, e.y + ((n.y - e.y) * i) / o)) return !1;
    return !0;
  }
  const G = [1, -1, t, -t, 1 + t, 1 - t, -1 + t, -1 - t];
  let x,
    v,
    H = 0,
    U;
  function J(e) {
    return (
      Number.isNaN(U[e]) && (U[e] = (0, D.road)(s + (e % t) / c, u + O(e / t) / c, !0)),
      U[e]
    );
  }
  function $(e, n) {
    const o = C(e),
      i = C(n);
    if (o < 0 || i < 0) return [];
    if (o === i) return [F(n)];
    x ||
      ((x = new Uint8Array(t * r)),
      (v = new Int32Array(R(t * r, 18e3 * 8 + 1))),
      A || (U = new Float32Array(t * r).fill(NaN)));
    for (let f = 0; f < H; f++) x[v[f]] = 0;
    let h = 1,
      l = 0;
    for (v[0] = o, x[o] = 9; l < h && l < 18e3 && !x[i];) {
      const f = v[l++],
        k = A ? 0 : J(f);
      for (let p = 0; p < 8; p++) {
        const y = f + G[p];
        y < 0 ||
          y >= t * r ||
          q((y % t) - (f % t)) > 1 ||
          x[y] ||
          !d(y) ||
          (p >= 4 && (!d(f + (p < 6 ? 1 : -1)) || !d(f + (p % 2 === 0 ? t : -t)))) ||
          (!A && q(J(y) - k) > (a === 0 ? 0.512 : 1.19)) ||
          ((x[y] = p + 1), (v[h++] = y));
      }
    }
    if (((H = h), !x[i])) return [];
    const z = [F(n)];
    let m = i,
      K = 0;
    for (; m !== o;) {
      const f = m - G[x[m] - 1];
      (K !== m - f && z.push(B(m)), (K = m - f), (m = f));
    }
    return (z.push(B(o)), z.reverse());
  }
  function b(e, n, o) {
    if (!g(e.x + n, e.y + o))
      if (g(e.x + n, e.y)) o = 0;
      else if (g(e.x, e.y + o)) n = 0;
      else return 0;
    return ((e.x += n), (e.y += o), Q(n, o));
  }
  return {
    cells: N,
    w: t,
    h: r,
    k: c,
    x0: s,
    y0: u,
    at: I,
    coord: B,
    nearest: C,
    free: g,
    clear: _,
    route: $,
    slide: b,
  };
}
const [X, Y, yt, mt] = S.default.map(ht),
  Z = (t) => (t.y < -950 ? Y : X),
  pt = [
    { name: '摘星桥', x: -1.318, y: 15.61, a: 1.571, r: 3.574, e: 0.169 },
    { name: '临河街', x: -24.12, y: -4.65, a: 0.004, r: 3.32, e: 0.175 },
    { name: '钟楼', x: -29.4, y: 27.31, a: 3.117, r: 3.64, e: 0.112 },
    { name: '绯帆码头', x: 24.91, y: -41.93, a: 0, r: 3.55, e: 0.211 },
    { name: '花谷', x: -426.975, y: -1806.4, a: 2.762, r: 3.912, e: -0.086 },
    { name: '暗灵猫舍', x: -23.12, y: 1.982, a: -1.802, r: 2.886, e: 0.187 },
    { name: '白帆东街', x: 32.8, y: 26.7, a: 1.58, r: 3.7, e: 0.18 },
    { name: '西港集市', x: -48, y: -28, a: 2.76, r: 3.7, e: 0.2 },
  ];
function Mt(t, r, s, u, c = Z(t)) {
  const M = t.guide;
  let a = M?.path;
  if (
    ((!M || M.ttl <= 0 || E(M.end, r) > 2.15) &&
      ((a = c.route(t, r)), (t.guide = { ttl: 0.42, end: F(r), path: a })),
    (t.guide.ttl -= s),
    !a.length)
  )
    return null;
  for (; a.length > 1 && (E(t, a[0]) < 0.24 || u(t, a[1]));) a.shift();
  return a[0];
}

export {
  lt as ahead,
  V as clamp,
  ft as delta,
  at as dir,
  E as dist,
  ut as ease,
  mt as lake,
  Y as meadow,
  F as point,
  Z as region,
  pt as routes,
  xt as smooth,
  X as town,
  yt as water,
  Mt as waypoint,
};
