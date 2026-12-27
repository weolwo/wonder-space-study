const { abs: jt, cos: I, sin: P, hypot: J, PI: K, max: lt, min: ft, sqrt: vt, floor: At } = Math,
  S = 2 * K,
  L = new Map(),
  U = (s) => (
    L.has(s) || L.set(s, [(s >> 16) & 255, (s >> 8) & 255, s & 255, (s >> 24) & 255]),
    L.get(s)
  ),
  ct = (s, g) =>
    U(s).reduce((x, q, h) => x | (ft(255, h < 3 ? q * g : q) << (((2 - h) & 3) * 8)), 0),
  ut = 13009212,
  st = 16765306,
  it = 3682880,
  at = 2631736,
  gt = 33544836,
  ht = 50326208,
  dt = 10389358,
  mt = 16769468;
function pt(s, g) {
  let x = [],
    q = [],
    h = 0,
    D = 0,
    E = 0,
    M = 1,
    b = 0;
  function N(t = 0, e = 0, n = 0, o = 0) {
    ((h = t), (D = e), (E = n), (M = I(o)), (b = P(o)));
  }
  const V = (t, e, n) => [h + M * t - b * e, D + b * t + M * e, E + n];
  function v(t, e) {
    (q.push(h + M * t[0] - b * t[1], D + b * t[0] + M * t[1], E + t[2]),
      x.push(e[0], e[1], e[2], e[3]));
  }
  function A(t, e, n, o, c = null) {
    let f = U(t);
    (v(e, f), v(n, f), v(o, f), c && (v(o, f), v(c, f), v(e, f)));
  }
  function C(t, e, n) {
    for (let o = 0; o < t.length; o++) {
      let c = (o + 1) % t.length;
      A(n, t[o], t[c], e[c], e[o]);
    }
  }
  function y(t, e) {
    for (let n = 1; n + 1 < t.length; n++) A(e, t[0], t[n], t[n + 1]);
  }
  function W(t, e, n, o, c, f, u, l = !0) {
    const r = t - o * 0.5,
      i = t + o * 0.5,
      d = e - c * 0.5,
      a = e + c * 0.5,
      m = (j) => [
        [r, d, j],
        [i, d, j],
        [i, a, j],
        [r, a, j],
      ];
    let p = m(n),
      _ = m(n + f);
    (l && y(p, u), C(p, _, u), y(_, u));
  }
  function X(t, e, n, o, c, f) {
    A(
      f,
      [t - o * 0.5, e, n],
      [t + o * 0.5, e, n],
      [t + o * 0.5, e, n + c],
      [t - o * 0.5, e, n + c]
    );
  }
  function Y(t, e, n, o, c, f, u, l = 8, r = 0, i = 0) {
    let d = (p, _) =>
        Array.from({ length: l }, (j, B) => [
          t + p * I((S * B) / l + r),
          e + p * P((S * B) / l + r),
          _,
        ]),
      a = d(o, n),
      m = d(c, n + f);
    (C(a, m, u), i > 0 && y(m, u), i > 1 && y(a, u));
  }
  function Z(t, e, n, o, c = 4) {
    let f = e[0] - t[0],
      u = e[1] - t[1],
      l = e[2] - t[2],
      r = J(f, u, l);
    if (r < 1e-5) return;
    let i = J(f, l);
    const d = i < 1e-5 ? 1 : l / i,
      a = i < 1e-5 ? 0 : -f / i;
    let m = (u * a) / r,
      p = (l * d - f * a) / r,
      _ = (-u * d) / r,
      j = (F, Q) =>
        Array.from({ length: c }, (qt, R) => {
          let T = Q * I(((R + 0.5) * S) / c),
            G = Q * P(((R + 0.5) * S) / c);
          return [F[0] + T * d + G * m, F[1] + G * p, F[2] + T * a + G * _];
        }),
      B = c === 4 ? 0.707 : 0.5;
    C(j(t, B * n), j(e, B * n), o);
  }
  function O(t, e, n, o, c, f, u = !1) {
    const l = (r, i) => {
      const [d, a] = o[r],
        m = o[r > 0 ? r - 1 : u ? o.length - 1 : 0],
        p = o[r + 1 < o.length ? r + 1 : u ? 0 : r];
      let _ = (c * 0.5 * i) / lt(1e-4, J(p[1] - m[1], m[0] - p[0]));
      return [t + d + (p[1] - m[1]) * _, e, n + a + (m[0] - p[0]) * _];
    };
    for (let r = 1; r < o.length + (u ? 1 : 0); r++) {
      let i = r % o.length;
      A(f, l(r - 1, 1), l(r - 1, -1), l(i, -1), l(i, 1));
    }
  }
  function $(t, e, n, o, c, f, u, l = 0, r = S, i = 16) {
    O(
      t,
      e,
      n,
      Array.from({ length: i + 1 }, (d, a) => [I(l + (r * a) / i) * o, P(l + (r * a) / i) * c]),
      f,
      u
    );
  }
  function w(t, e, n, o, c, f = 8) {
    function u(l, r) {
      return [t + o * r * P((l * K) / f), e, n + o * r * I((l * K) / f)];
    }
    for (let l = 0; l < f; l++)
      A(c, u(0, 0), u(l * 2 - 1, 0.26), u(l * 2, l % 2 ? 0.595 : 1), u(l * 2 + 1, 0.26));
  }
  function z(t, e = 128) {
    if (!q.length) return;
    let n = s.add(s.raw(q, x, null, !0), s.matte);
    return ((n.name = t), n.geometry.computeBoundingSphere(), (q = []), (x = []), N(), n);
  }
  return {
    pt: V,
    local: N,
    one: v,
    face: A,
    board: W,
    link: C,
    cap: y,
    sign: X,
    pillar: Y,
    rod: Z,
    strip: O,
    arc: $,
    star: w,
    flush: z,
    rng: g,
  };
}

export {
  ut as brass,
  mt as cream,
  dt as cut,
  st as gilt,
  gt as glass,
  it as gun,
  ht as lit,
  pt as masonry,
  at as night,
  ct as tint,
};
