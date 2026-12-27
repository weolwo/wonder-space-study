import * as __dep_0 from '@/engine/world/rooflines.js';
import * as __dep_1 from '@/engine/world/layout.js';
import * as __dep_2 from '@/engine/world/stoneworks.js';

var J = __dep_0,
  nt = __dep_1,
  p = __dep_2;
const { PI: G, sin: W, cos: T, abs: B, round: R, floor: Y, max: I, min: Q, hypot: _ } = Math,
  $ = 15784110,
  S = 2513272,
  tt = 2646867,
  H = 12405040,
  wt = 10039086,
  F = 10709561,
  kt = 7618611,
  ft = [tt, S, H, 9259316, 3691622, 4482130, 10105390, 7684181],
  lt = new Set([16771778, 15193010, 12731440, 3302514]);
function ot(w, l) {
  const a = w.sc.getObjectByName('海港城'),
    u = a?.geometry;
  if (!u || u.index || u.groups?.length) return !1;
  const { position: b, pig: r, normal: C } = u.attributes;
  if (b?.itemSize !== 3 || !r || r.itemSize !== 4 || !C) return !1;
  const N = b.array,
    o = r.array,
    z = b.count,
    y = [],
    d = (t) => o[t * 4] * 65536 + o[t * 4 + 1] * 256 + o[t * 4 + 2];
  function k(t, s, c) {
    const e = t * 3,
      i = N[e + 2],
      f = N[e + 5],
      n = N[e + 8];
    return B(Q(i, f, n) - s) < 0.009 && B(I(i, f, n) - c) < 0.009;
  }
  for (let t = 0; t <= z - 192; t += 3) {
    if (B(N[t * 3]) > 67 || N[t * 3 + 1] > 52 || !k(t, 4.51, 5.17) || d(t) !== 16771778) continue;
    let s = !0;
    for (let c = 0; c < 10; c++) {
      const e = t + 12 * c;
      if (
        !lt.has(d(e)) ||
        !k(e, 4.51, 5.17) ||
        !k(e + 3, 4.51, 5.17) ||
        !k(e + 6, 4.25, 4.51) ||
        !k(e + 9, 4.25, 4.51)
      ) {
        s = !1;
        break;
      }
    }
    if (s) {
      for (let c = 0; c < 2 && s; c++) {
        const e = t + 120 + 36 * c;
        for (let i = e; i < e + 36; i++)
          (d(i) !== 7160112 ||
            !(B(N[i * 3 + 2] - 2.34) < 0.009 || B(N[i * 3 + 2] - 4.61) < 0.009)) &&
            (s = !1);
      }
      s && (y.push([t, t + 192]), (t += 189));
    }
  }
  if (y.length !== 36) return !1;
  let x = 0,
    O = 0;
  function g(t) {
    const s = t - x;
    if (x !== O && s)
      for (const c of Object.values(u.attributes)) {
        let e = c.itemSize;
        c.array.copyWithin(O * e, x * e, t * e);
      }
    ((x = t), (O += s));
  }
  for (let [t, s] of y) (g(t), (x = s));
  g(z);
  for (const t of Object.values(u.attributes)) t.needsUpdate = !0;
  return (u.setDrawRange(0, O), (l.removedAwnings = y.length), !0);
}
function ut(w, l, a) {
  const {
    span: u,
    hh: b,
    clearance: r,
    k: C,
    shop: N,
    glaze: o,
    s: z,
    id: y,
    cols: d,
    bw: k,
    balcony: x,
  } = l;
  if (!N || !o || x || [3, 57, 65, 72].includes(y)) return;
  const { rod: O, sign: g, face: t, board: s } = w,
    c = z === 0 || B(l.X) !== 32.6 ? Y(d * 0.5) : -1,
    e =
      c < 0
        ? [[0, d]]
        : [
            [0, c],
            [c + 1, d],
          ];
  for (let [i, f] of e) {
    if (f <= i) continue;
    const n = k * ((i + f - d) * 0.5),
      j = (f - i) * k - 0.37;
    if (Q(r(n - j * 0.42), r(n), r(n + j * 0.42)) < 3.42 || (j < 2.27 && z !== 0)) continue;
    const Z = 2.76,
      h = 2.436,
      v = -1.282,
      L = ft[(C + 5) % 8],
      q = 2 * R(j / 0.936) + 1,
      X = j / q;
    for (let P = 0; P < q; P++) {
      const m = n - j * 0.5 + X * P,
        M = P % 2 ? $ : L;
      (t(M, [m, -0.087, Z], [m + X, -0.087, Z], [m + X, v, h], [m, v, h]),
        g(m + 0.5 * X, v, h - 0.089, X, 0.09, M));
      for (let A = 0; A < 5; A++) {
        let D = (U) => [m + 0.5 * X * (1 + T((G * U) / 5)), v, h - 0.088 - 0.077 * W((G * U) / 5)];
        t(M, [m + 0.5 * X, v, h - 0.088], D(A), D(A + 1));
      }
      g(m + 0.5 * X, v - 0.008, h - 0.046, X, 0.017, (0, p.tint)(M, 0.716));
    }
    for (let P of [-1, 1]) {
      const m = n + P * (j * 0.5 - 0.103);
      (O([m, -0.07, Z - 0.04], [m, v + 0.046, h - 0.031], 0.054, p.gun),
        O([m, -0.112, 2.316], [m, -1.021, h + 0.019], 0.046, p.gun),
        s(m, -0.139, 2.31, 0.087, 0.214, 0.49, F));
    }
    (s(n, v + 0.046, h - 0.064, j + 0.02, 0.073, 0.054, F), a.awnings++);
  }
}
function dt(w, l, a) {
  const { cols: u, bw: b, s: r, span: C, shop: N, glaze: o, X: z, hh: y, balcony: d } = l;
  if (!N || !o || (r !== 0 && B(z) === 32.6)) return;
  const { rod: k, pillar: x, board: O, sign: g } = w,
    t = (Y(u * 0.5) + 0.5 - u * 0.5) * b;
  for (let e of [-1, 1]) {
    const i = t + e * 0.69;
    if (
      (O(i, -1.464, 2.64, 0.062, 0.05, 0.685, p.gun),
      d ||
        (k([i, -0.2, 3.22], [i, -1.424, 3.229], 0.049, p.gun),
        k([i, -0.212, 3.358], [i, -1.419, 3.2], 0.041, p.gun)),
      e > 0 && B(t + 1.175) >= C * 0.41)
    )
      continue;
    const f = t + e * 1;
    (O(f, -0.218, 2.158, 0.172, 0.084, 0.186, F),
      k([f, -0.224, 2.123], [f, -0.361, 2.267], 0.038, p.gun),
      x(f, -0.407, 1.511, 0.024, 0.047, 0.073, p.brass, 6, 0, 1));
  }
  const s = y + 1.18,
    c = 0.396 * C;
  (x(c, -1.763, s - 0.051, 0.044, 0.078, 0.094, p.brass, 5, 0, 2),
    O(c, -0.204, s - 0.554, 0.124, 0.075, 0.626, F),
    a.brackets++);
}
function gt(w, l, a) {
  const { local: u, rod: b, pillar: r, face: C, board: N, arc: o, star: z } = l,
    y = w.sc.getObjectByName('庆典前夕 · 三角旗');
  if (!y) return;
  (y.removeFromParent(), y.geometry.dispose(), u());
  function d(g, t, s, c) {
    const [e, i, f, n, j, Z, h, v, L] = nt.houses[g],
      q = v % 2 ? j : n,
      X = v % 2 ? n : j;
    let P = 0,
      m = 0;
    t === null
      ? ((P = -Math.sign(e)), (t = e + P * q * 0.5))
      : ((m = s === 1 ? 1 : -1), (s = i + m * X * 0.5));
    const M = (D, U) => {
      const V = I(2, R(U / 2.86)),
        K = U / V;
      return K * (Q(V - 1, I(1, R(D / K + V * 0.5))) - V * 0.5);
    };
    P
      ? (s = i + M(s - i, X))
      : (t = e + (B(t - e) > q * 0.333 ? Math.sign(t - e) * (q * 0.5 - 0.287) : M(t - e, q)));
    const A = [t + P * 0.372, s + m * 0.372, c];
    return (
      N(t + P * 0.11, s + m * 0.11, c - 0.181, P ? 0.341 : 0.226, m ? 0.341 : 0.226, 0.389, F),
      b([t, s, c], A, 0.107, p.gun),
      b([t, s, c - 0.34], A, 0.067, p.gun),
      r(A[0], A[1], c - 0.073, 0.055, 0.085, 0.164, p.brass, 6, 0, 2),
      A
    );
  }
  let k = 0,
    x = 100;
  function O(g, t, s, c, e) {
    const i = I(6, R(_(g[0] - t[0], g[1] - t[1]) / c)),
      f = (n, j = 0, Z = 0) => {
        let h = n / i;
        return [
          g[0] * (1 - h) + t[0] * h + Z,
          g[1] * (1 - h) + t[1] * h,
          g[2] * (1 - h) + t[2] * h - 4 * s * h * (1 - h) - j,
        ];
      };
    for (let n = 0; n < i; n++) {
      if ((b(f(n), f(n + 1), 0.032, p.gun), n === 0 || n === i - 1)) continue;
      if ((n + e) % 4 === 0) {
        let m = n + 0.5,
          [M, A, D] = f(m, 0.271);
        (b(f(m), [M, A, D], 0.026, p.gun),
          r(M, A, D - 0.234, 0.078, 0.156, 0.269, p.glass, 6, 0, 2),
          r(M, A, D + 0.029, 0.18, 0.029, 0.134, F, 6, 0, 2),
          r(M, A, D - 0.315, 0.038, 0.103, 0.089, F, 5, 0, 2));
        continue;
      }
      let j = [H, $, S, 15181384, tt, H][(n + e) % 6],
        Z = n + 0.435 + 0.07 * W(n * 4),
        h = 0.142 * W(n * 3.77);
      const v = 0.588 + 0.086 * W(n * 3.335);
      let L = f(n + 0.126),
        q = f(n + 0.897),
        X = f(Z, v, h),
        P = f(n + 0.5, 0.016, 0.006);
      (C(j, L, P, X), C((0, p.tint)(j, 0.853), X, P, q));
    }
    for (let n = 0; n <= i * 6; n++) {
      const [j, Z, h] = f(n / 6, 0.71),
        v = B(j);
      if (v >= 19.467 && v < 30.89 && B(Z - 16) < 4.29) {
        const L = v <= 20.68 ? 8.178 : 8.191 - 0.336 * Q(17, I(0, Y((v - 20.718) / 0.56)));
        x = Q(x, h - L);
      }
    }
    k += 2;
  }
  for (let g of [-1, 1]) {
    const t = g > 0,
      s = t ? 56 : 3,
      c = [g * 19.8, 28, 9.032],
      e = [g * 20.25, -17, 9.054];
    O(d(s, g * 37.81, 1, 10.09), c, 0.74, 1.248, 1);
    const i = t ? d(57, 36.89, -1, 10.54) : d(14, null, 23.512, 7.482);
    (O(d(s, g * 28.571, 1, t ? 10.52 : 12.27), i, 0.926, 1.452, 3),
      O(e, d(t ? 55 : 2, null, -7.818, 8.793), 0.722, 1.191, 1),
      O([g * 20.25, -17, 8.609], d(t ? 54 : 1, null, -24.641, 7.88), 0.716, 1.241, 3));
    for (let [f, n] of [
      [g * 19.8, 28],
      [g * 20.25, -17],
    ]) {
      (r(f, n, 2.345, 0.166, 0.153, 0.369, p.gun, 7, 0, 2),
        r(f, n, 2.711, 0.168, 0.116, 0.096, p.brass, 7, 0, 2),
        r(f, n, 9.158, 0.119, 0.04, 0.258, p.brass, 6, 0, 2));
      for (let j of [-1, 1]) r(f + j * 1.466, n, 8.929, 0.086, 0.109, 0.192, F, 5, 0, 2);
      (u(f, n + 0.022, 0, G),
        l.sign(0, 0, 6.123, 2.103, 2.78, 14391111),
        l.sign(0, -0.015, 6.179, 1.986, 2.671, 10433835),
        z(0, -0.036, 7.467, 0.592, p.gilt),
        u());
    }
  }
  ((a.anchors = k), (a.flagClearance = +x.toFixed(3)));
}
function pt(w, l) {
  const a = w.sc.getObjectByName('临河街 · 双扇木门 橱窗 花箱 吊牌与壁灯')?.geometry;
  if (!a || a.index) return;
  const u = a.attributes.position.array,
    b = a.attributes.pig.array,
    r = [];
  (0, J.localRows)((o) => {
    if (!o.shop || !o.glaze || (o.s !== 0 && B(o.X) === 32.6)) return;
    const z = (Y(o.cols * 0.5) + 0.5 - o.cols * 0.5) * o.bw,
      y = R(T(o.angle)),
      d = R(W(o.angle));
    for (let k of [-1, 1]) {
      if (k > 0 && B(z + 1.175) >= o.span * 0.41) continue;
      const x = z + k + 0.002;
      r.push([o.x + x * y + 0.588 * d, o.y + x * d - 0.588 * y, y, d]);
    }
  });
  let C = 0;
  const N = [];
  for (let o = 96; o < a.attributes.position.count - 216; o += 3) {
    if (
      b[4 * o + 3] !== 2 ||
      b[4 * o - 1] === 2 ||
      b[4 * (o + 47) + 3] !== 2 ||
      b[4 * (o + 48) + 3] === 2
    )
      continue;
    const z = r.find(([y, d]) => _(y - u[3 * o], d - u[3 * o + 1]) < 0.19);
    z && N.push([o, z]);
  }
  if (N.length === r.length) {
    for (const [o, [z, y, d, k]] of N) {
      for (let x = (o - 96) * 3; x < (o + 216) * 3; x += 3) {
        const O = u[x],
          g = u[x + 1];
        (O - z) * k - (g - y) * d < -0.282 ||
          ((u[x] = z + 0.774 * (O - z) - 0.181 * k), (u[x + 1] = y + 0.774 * (g - y) + 0.181 * d));
      }
      C++;
    }
    ((a.attributes.position.needsUpdate = !0), a.computeVertexNormals(), (l.insetLights = C));
  }
}
function bt(w, l, a, u) {
  (pt(w, a), Object.assign(a, { awnings: 0, brackets: 0 }));
  const b = ot(w, a);
  ((0, J.localRows)((r) => {
    (l.local(r.x, r.y, r.Z, r.angle), b && ut(l, r, a), dt(l, r, a));
  }),
    gt(w, l, a),
    u('临河街 · 悬挑布篷 双面旗 轴灯'));
}

export { bt as market, ot as unpickAwnings };
