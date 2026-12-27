import * as __dep_0 from '@/engine/world/layout.js';
import * as __dep_1 from '@/engine/world/stoneworks.js';

var h = __dep_0,
  Y = __dep_1;
const {
    abs: E,
    round: R,
    floor: w0,
    hypot: V,
    sin: A,
    cos: I,
    PI: D,
    min: _,
    max: $,
    pow: c0,
  } = Math,
  T = 2 * D,
  i0 = 150068141,
  s0 = 150991317,
  a0 = 149139817,
  B = 7749930,
  H = 4211542,
  K = 9196600,
  U = 10447163;
function l0(u, f) {
  const t = u.matte;
  t?.fragmentShader?.includes('if(kind==11.&&up>.97)') &&
    ((t.fragmentShader = t.fragmentShader.replace(
      'if(kind==11.&&up>.97)',
      `
 if(kind==8.){
   float stitch=sin(6.83*p.z+0.3*p.y+.4*p.x);
   return b*(.993+noise*.053+.009*stitch);
 }
 if(kind==9.&&vertical){
   float tickmark=abs(fract(p.z*5.13)-.5);
   return b*(.982+.126*noise-.209*stroke(tickmark,.017,fwidth(p.z)*5.13));
 }
 if(kind==10.&&up>.97){
   vec2 g=abs(p.x)>20.?p.xy:p.yx;
   float turn=floor(g.y*1.817);
   float bend=sin(g.x*1.27+turn*1.23)*.477+.41*sin(g.x*.37+turn);
   float grain=n(vec2(g.x*.762+turn*.025,g.y*37.+bend));
   float broad=n(vec2(g.x*.226,g.y*10.+.21*bend));
   float colour=.844+.17*broad+.13*grain;
   return b*mix(colour,1.,smoothstep(8.,22.,dist));
 }
 if(kind==11.&&up>.97)`
    )),
    (t.needsUpdate = !0),
    (f.weave = 1));
}
function u0(u, f) {
  const t = u.sc.getObjectByName('海港城')?.geometry;
  if (!t || t.index || t.groups?.length) return [];
  const { position: o, pig: m, normal: k } = t.attributes;
  if (!o || !m || !k) return [];
  const i = o.array,
    g = m.array,
    a = _(t.drawRange.count, o.count),
    w = [],
    S = [],
    x = (e) => g[e * 4] * 65536 + g[e * 4 + 1] * 256 + g[e * 4 + 2];
  for (let e = 0; e + 3 <= a; e += 3) {
    const r = e * 3,
      b = e * 4,
      v = x(e),
      p = i[r],
      j = i[r + 1],
      M = i[r + 2];
    if (E(p) > 34 || j > 75 || j < -58) continue;
    if (v === 7160112 && E(p - 16.74) < 0.185 && (E(j + 2) < 0.172 || E(j + 26) < 0.172))
      for (let y = r; y < r + 9; y += 3) E(i[y + 2] - 1.6875) < 0.007 && (i[y + 2] = 0.8875);
    if (
      v === 9658179 &&
      E(M - 1.26) < 0.035 &&
      E(M - i[r + 5]) < 0.002 &&
      E(M - i[r + 8]) < 0.002
    ) {
      const y = E(p) > 20 ? 0.958 + 0.122 * A(j * 69.142) : 0.972 + 0.088 * I(p * 8.42);
      for (let z = b; z < b + 12; z += 4)
        ((g[z] = R(158 * y)), (g[z + 1] = R(101 * y)), (g[z + 2] = R(69 * y)), (g[z + 3] = 10));
      f.deck++;
    }
    if (
      v !== 13601092 ||
      e + 537 > a ||
      x(e + 36) !== 16771778 ||
      x(e + 39) !== 15193010 ||
      x(e + 54) !== 12731440 ||
      x(e + 93) !== 16771778 ||
      x(e + 108) !== 16771778 ||
      x(e + 471) !== 15193010 ||
      x(e + 501) !== 3302514
    )
      continue;
    const O = h.boats.find(
      ([y, z, c]) => E(p - y) < 0.28 * c && E(j - z) < 0.16 * c && E(M - 0.163 * c) < 0.063
    );
    if (!O) continue;
    let [P, N, X] = O;
    if ((P > 27 || P === 17) && x(e - 96) === 7160112 && x(e - 12) === 9658179) {
      const y = P === 17 ? -0.462 : 0,
        z = P > 27 ? 0.638 : 0;
      for (let c = (e - 96) * 3; c < (e + 537) * 3; c += 3) ((i[c] += y), (i[c + 1] += z));
      ((P += y), (N += z), f.reberthed++);
    }
    (S.push([P, N, X]), w.push([e, e + 57], [e + 93, e + 111]));
    for (let y = 4 * (e + 471); y < 4 * (e + 501); y += 4)
      ((g[y] = 217), (g[y + 1] = 195), (g[y + 2] = 151), (g[y + 3] = 9));
  }
  let s = 0,
    n = 0;
  const d = (e) => {
    if (s !== n && e > s)
      for (let r of Object.values(t.attributes)) {
        const b = r.itemSize;
        r.array.copyWithin(n * b, s * b, e * b);
      }
    ((n += e - s), (s = e));
  };
  for (const [e, r] of w) (d(e), (s = r));
  (d(a), t.setDrawRange(0, n));
  for (const e of Object.values(t.attributes)) e.needsUpdate = !0;
  return S;
}
function q(u, f, t, o, m, k, i, g, a = !1) {
  const { face: w, rod: S } = u,
    x = o[0] - t[0],
    s = o[1] - t[1],
    n = V(x, s),
    d = (-k * s) / n,
    e = (k * x) / n,
    r = 12,
    b = (v, p) => {
      const j = v / r,
        M = p / r,
        O = 1 - j - M,
        P =
          c0($(0, 27 * j * M * O), 0.852) *
          m *
          (a ? 0.05 : 0.079) *
          (1 + 0.045 * A(6 * D * j + M * 3));
      return [
        f[0] * j + t[0] * M + o[0] * O + P * d,
        f[1] * j + t[1] * M + o[1] * O + P * e,
        f[2] * j + t[2] * M + o[2] * O,
      ];
    };
  for (let v = 0; v < r; v++)
    for (let p = 0; p < r - v; p++) {
      const j = b(v, p),
        M = b(v + 1, p),
        O = b(v, p + 1),
        P = v + p < r - 1 ? b(v + 1, p + 1) : null,
        N = (0, Y.tint)(a ? i0 : s0, 0.982 + 0.022 * I(p * 1.97 + g)),
        X = v === 0 ? i : v === 1 ? a0 : N;
      P ? w(X, j, M, P, O) : w(X, j, M, O);
    }
  for (const [v, p] of [
    [f, t],
    [f, o],
    [t, o],
  ])
    S(v, p, 0.027, 9269579);
  for (let v of [3, 7]) for (let p = 0; p < r - v; p++) S(b(v, p), b(v, p + 1), 0.014, 147700118);
}
function W(u, f, t, o, m = 13407838, k = 0.035, i = 8) {
  function g(a) {
    return [
      f[0] * (1 - a) + t[0] * a,
      f[1] * (1 - a) + t[1] * a,
      f[2] * (1 - a) + t[2] * a - 4 * a * (1 - a) * o,
    ];
  }
  for (let a = 0; a < i; a++) u.rod(g(a / i), g((a + 1) / i), k, m);
}
function d0(u, f, t, o, m) {
  const { local: k, rod: i, pillar: g, face: a, arc: w, board: S, sign: x } = u,
    s = -Math.sign(f),
    n = E(f) > 27;
  k(f, t, 0);
  const d = n ? 0.087 : 0.252,
    e = n ? 0.197 : 0.14,
    r = n ? 0.281 : 0.163,
    b = A(f + t) > 0.11 ? 137978983 : 144983860,
    v = [0, 0, o],
    p = [0, 0, (r + 0.02) * o],
    j = [s * d * o, e * o, (r + 0.008) * o],
    M = [-s * (n ? 0.079 : t === -51 ? 0.093 : 0.175) * o, -0.336 * o, 0.145 * o];
  (i([0, 0, r * o], [s * d * o, e * o, r * o], 0.092, U),
    i([s * d * o, e * o, r * o], j, 0.064, U),
    q(u, v, p, j, o, s, b, t),
    q(u, [0, 0, 0.779 * o], [0, 0, 0.148 * o], M, o, -s, 146048098, f, !0),
    W(u, M, [0, -0.433 * o, 0.112 * o], 0.079, 13143375, 0.024),
    W(
      u,
      j,
      n ? [-s * 0.097 * o, -0.186 * o, 0.124 * o] : [s * 0.097 * o, 0.218 * o, 0.124 * o],
      0.056,
      11699795,
      0.028
    ),
    n && (m.boomEdge = _(m.boomEdge, +(E(f) - d * o - 0.054 - 26.67).toFixed(3))));
  function O(c, l) {
    return [
      0.236 * o * c,
      0.034 * o * A(4.8 * c),
      o * (1.003 - 0.023 * c - l * 0.076 * (1 - 0.941 * c)),
    ];
  }
  for (let c = 0; c < 8; c++) {
    const l = c / 8,
      C = (c + 1) / 8;
    (a(12006956, O(l, 0), O(C, 0), O(C, 0.84), O(l, 0.84)),
      a(15646827, O(l, 0.84), O(C, 0.84), O(C, 1), O(l, 1)));
  }
  g(0, 0, o + 0.215, 0.089, 0.022, 0.234, Y.brass, 7, 0, 2);
  const P = (c, l, C) => [
    [0, -l, C],
    [c, -0.6 * l, C],
    [c, 0.52 * l, C],
    [0, l, C],
    [-c, 0.52 * l, C],
    [-c, -0.6 * l, C],
  ];
  let N = P(0.056 * o, 0.35 * o, -0.38),
    X = P(0.1 * o, 0.44 * o, 0.072 * o);
  const y = P(0.1 * o, 0.44 * o, 0.13 * o),
    z = (c, l) => N[c].map((C, Z) => (C * (1 - l) + X[c][Z] * l) * (Z === 2 ? 1 : 1.009));
  for (let c = 0; c < 6; c++) {
    const l = (c + 1) % 6;
    (a(3753032, z(c, 0.549), z(l, 0.549), z(l, 0.821), z(c, 0.821)),
      a(15317616, z(c, 0.813), z(l, 0.813), z(l, 0.872), z(c, 0.872)),
      i(X[c], X[l], 0.079, B),
      i(y[c], y[l], 0.036, Y.brass));
  }
  (i(X[5], y[5], 0.065, B), i(y[4], y[5], 0.072, B));
  for (let c of [-1, 1]) {
    k(f + c * o * 0.0805, t + 0.18 * o, 0, c * D * 0.5);
    let l = 0.0215 * o;
    for (let C of [-0.036, 0.036]) {
      let Z = C * o,
        F = o * 0.11;
      for (let G = 0; G < 12; G++) {
        const L = (Q) => [Z + l * I((T * Q) / 12), -0.027, F + l * A((T * Q) / 12)];
        a(106787714, [Z, -0.027, F], L(G), L(G + 1));
      }
      (w(Z, -0.046, F, l, l, 0.054, U, 0, T, 12),
        w(Z, -0.051, F, l - 0.03, l - 0.03, 0.019, Y.gilt, 0, T, 12),
        x(Z, -0.061, F - l, 0.029, l * 2, U));
    }
    (S(0, -0.017, 0.071 * o, 0.158 * o, 0.055, 0.052, B),
      S(0, -0.038, 0.146 * o, 0.176 * o, 0.088, 0.047, Y.brass));
    for (let C of [-1, 1]) S(C * 0.079 * o, -0.002, 0.071 * o, 0.062, 0.086, 0.074 * o, B);
  }
  if ((k(), n))
    for (let c of [-1, 1]) {
      const l = c < 0 ? -50.31 : -43.37;
      W(
        u,
        [f + s * o * 0.099, t + o * 0.214 * c, o * 0.129],
        [-s * 26.67, l, 1.75],
        0.226,
        11962968,
        0.042
      );
    }
  else if (E(f) === 15 && (t === -16 || t === 41))
    for (let c of [-1, 1]) {
      const l = c < 0 ? (t < 0 ? -19.11 : 40.07) : t < 0 ? -13.73 : 45.45;
      W(
        u,
        [f - s * o * 0.097, t + o * 0.21 * c, o * 0.129],
        [-s * 18.536, l, 1.67],
        0.326,
        12487768,
        0.038
      );
    }
  m.boats++;
}
function b0(u, f) {
  const { local: t, pillar: o, rod: m, sign: k, board: i, arc: g, face: a } = u,
    w = 244217704,
    S = 247176319;
  for (let x of [-1, 1]) {
    for (const s of [-33.53, -21.8, -10.96, 3.898, 31.03, 42.76]) {
      t(x * 19, s, 0, -x * D * 0.5);
      const n = 0.751,
        d = 0.641,
        e = -0.093;
      k(0, e, -0.064, n * 2, d + 0.09, 2962497);
      for (let r = 0; r < 10; r++) {
        const b = (p, j, M) => [j * I((p * D) / 10), M, d + 0.819 * j * A((p * D) / 10)];
        a(2962497, [0, e, d - 0.01], b(r, n, e), b(r + 1, n, e));
        let v = r % 2 ? S : 245599353;
        (a(
          v,
          b(r, n, -0.151),
          b(r + 1, n, -0.151),
          b(r + 1, n + 0.192, -0.151),
          b(r, n + 0.192, -0.151)
        ),
          a(w, b(r, n, -0.045), b(r + 1, n, -0.045), b(r + 1, n, -0.152), b(r, n, -0.152)));
      }
      for (let r of [-1, 1]) i((n + 0.086) * r, -0.106, -0.04, 0.194, 0.141, 0.689, S);
      for (let r = -3; r <= 3; r++) {
        let b = r * 0.202;
        i(b, -0.129, -0.082, 0.052, 0.053, d + 0.861 * x0(n * n - b * b) + 0.063, H);
      }
      (i(0, -0.159, 0.532, 1.558, 0.069, 0.058, H), f.bays++);
    }
    for (let s of [-35.25, -29.87, -24.49, -19.11, -13.73, -8.35, 2.41, 29.31, 34.69, 40.07, 45.45])
      if (!(E(s + 26) < 1.5 || E(s - 34) < 1.5)) {
        (t(x * 19, s, 0, -x * D * 0.5),
          i(0, -0.403, -0.29, 0.32, 0.263, 2.208, 6832171),
          i(0, -0.405, 1.93, 0.397, 0.301, 0.081, U));
        for (let n of [1.47, 0.262]) {
          i(0, -0.439, n, 0.346, 0.236, 0.141, H);
          for (let d of [-1, 1]) k(d * 0.106, -0.56, n + 0.042, 0.055, 0.047, U);
        }
        g(0, -0.57, 1.711, 0.135, 0.153, 0.052, U, 0, T, 12);
      }
    for (let s of [-29, -2]) {
      t(x * 17.64, s, 0);
      for (let n = 0; n < 18; n++) {
        let d = -3.645 + n * 0.405;
        const e = (0, Y.tint)(176772921, 1.016 + 0.062 * I(s * 5 + n * 13.22));
        i(0, d + 0.196, 0.684, 1.814, 0.382, 0.029, e);
      }
      for (let n of [-1, 1]) i(0.868 * n, 0, 0.41, 0.163, 7.352, 0.323, B);
      for (let n of [-3, 0.1, 3]) {
        i(0, n, 0.331, 1.985, 0.192, 0.182, B);
        for (let d of [-1, 1]) {
          const e = d < 0 ? 1.656 : 0.94;
          if (
            !(d < 0 && n === (s === -29 ? 3 : 0.1) && x === 1) &&
            (d > 0 && o(0.87, n, -0.49, 0.139, 0.129, e + 0.49, K, 6, 0, 1),
            o(d * (d < 0 ? 0.899 : 0.87), n, e - 0.023, 0.167, 0.159, 0.076, U, 6, 0, 2),
            d < 0)
          )
            for (let r = 0; r < 3; r++)
              o(-0.899, n, e - 0.214 + r * 0.049, 0.164, 0.164, 0.034, 13738087, 6);
        }
      }
    }
    for (let s of [-26, -3, 34]) {
      for (let n of [13, 16, 18])
        for (let d of [-1, 1]) {
          (t(x * n, s + d * 1.13, 0), o(0, 0, 1.872, 0.155, 0.166, 0.056, U, 6, 0, 2));
          for (let e = 0; e < 3; e++) o(0, 0, 1.629 + e * 0.058, 0.161, 0.161, 0.041, 13342814, 6);
        }
      for (let n of [-1, 1])
        (t(0, s + n * 1.117, 0),
          i(x * 15.376, 0, 0.886, 6.324, 0.142, 0.148, B),
          m([x * 12.982, 0, 0.245], [x * 14.127, 0, 0.93], 0.118, K),
          m([x * 16.037, 0, 0.229], [x * 14.921, 0, 0.93], 0.121, K));
    }
    for (let s = 0; s < 7; s++)
      for (let n of [-1, 1]) {
        (t(24.5 * x + n * 2.17, -38.75 - s * 2.31, 0),
          o(0, 0, 1.928, 0.239, 0.216, 0.061, U, 6, 0, 2),
          o(0, 0, 1.482, 0.241, 0.24, 0.167, H, 6, 0, 2));
        for (let d = 0; d < 2; d++) o(0, 0, 1.676 + d * 0.063, 0.243, 0.243, 0.047, 14858094, 6);
        s >= 1 && s < 6 && W(u, [0, 0, 1.728], [0, -2.31, 1.728], 0.229, 14066526, 0.047);
      }
  }
  t();
}
const x0 = (u) => Math.sqrt($(0, u));
function g0(u, f, t, o) {
  (Object.assign(t, { deck: 0, boats: 0, bays: 0, boomEdge: 100, reberthed: 0 }), l0(u, t));
  for (const [k, i, g] of u0(u, t)) d0(f, k, i, g, t);
  b0(f, t);
  const m = o('系船巷 · 织帆 铜舷 水门');
  m && p0(m.geometry);
}
function p0(u) {
  const { position: f, normal: t, pig: o } = u.attributes,
    m = new Map();
  for (let k = 0; k < f.count; k++) {
    if (o.array[k * 4 + 3] !== 8) continue;
    const i = f.getX(k),
      g = f.getY(k),
      a = f.getZ(k),
      w = R(i * 1e3) + '/' + R(g * 1e3) + '/' + R(a * 1e3);
    (m.has(w) || m.set(w, []), m.get(w).push(k));
  }
  for (let k of m.values()) {
    if (k.length < 2) continue;
    let i = 0,
      g = 0,
      a = 0;
    for (const S of k) ((i += t.getX(S)), (g += t.getY(S)), (a += t.getZ(S)));
    const w = V(i, g, a);
    if (w > 0.001) for (const S of k) t.setXYZ(S, i / w, g / w, a / w);
  }
  t.needsUpdate = !0;
}

export { g0 as waterfront };
