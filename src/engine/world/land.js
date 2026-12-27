const { abs: z, sin: V, cos: J, PI: Q, min: E, max: G, pow: R, floor: S, hypot: O, exp: ht } = Math,
  L = (e, t, o) => e + (t - e) * o,
  r = (e, t, o) => {
    const n = G(0, E(1, (o - e) / (t - e)));
    return n * n * (3 - 2 * n);
  };
function X(e, t) {
  let o = Math.imul(e | 0, 2217390873) ^ Math.imul(t | 0, 1955402629);
  return ((o = Math.imul(o ^ (o >>> 17), 1794407377)), ((o ^ (o >>> 11)) >>> 0) / 4294967296);
}
function C(e, t) {
  const o = S(e),
    n = S(t),
    i = r(0, 1, e - o),
    c = r(0, 1, t - n);
  return L(L(X(o, n), X(o + 1, n), i), L(X(o, n + 1), X(o + 1, n + 1), i), c);
}
function q(e, t) {
  return (
    0.5 * C(e, t) +
    0.29 * C(2.2 * e, 2.2 * t) +
    0.135 * C(4.75 * e, 4.75 * t) +
    0.075 * C(9.26 * e, 9.26 * t)
  );
}
const N = (e) => -350 + 70 * V((e + 1630) * 0.005) + 11 * V((e + 1620) * 0.022);
function D(e, t) {
  if (t < -966) {
    const a = e - N(t),
      p = z(a),
      k = 19 + 6 * V(t * 0.032) + 4 * J(t * 0.042) + 7 * C(e * 0.076, t * 0.076),
      j = p - k,
      x = q(e * 0.011, t * 0.011),
      M = q(e * 0.042, t * 0.042);
    let v =
      (6 + 10 * x) * r(-7, 55, j) +
      r(-4, 11, j) * (1.93 + 1.52 * M) +
      r(4, 63, j) * (x - 0.37) * 19;
    const P = r(39, 65, a + (M - 0.4) * 29) * (1 - r(22, 105, z(t + 1435)));
    v += P * (44 + 31 * x + 12 * (M - 0.5));
    const A = q(e * 0.0043 - 4, t * 0.0066 + 12),
      _ = z(e + 341 - 48 * V((t + 1630) * 0.005));
    let U = (F, B, Y) => R(G(0, 1 - O(e - F, (t - B) * 0.82) / Y), 1.51),
      w = r(64, 257, p) * (19 + 122 * x + 25 * M) + r(134, 540, _) * (14 + 103 * A + 42 * x);
    ((w += r(100, 280, _) * r(-1330, -1670, t) * (21 + 54 * A)),
      (w += r(-1890, -2290, t) * (23 + 123 * A + 49 * x)),
      (w +=
        U(72, -1530, 315) * 220 +
        U(-821, -1575, 312) * 207 +
        U(207, -1860, 353) * 197 +
        U(-317, -2114, 316) * 146),
      (v += w * (1 - 0.65 * r(-1410, -1040, t))),
      (v += r(0, 21, j) * (0.6 * C(e * 0.36, t * 0.36) + 3.5 * (M - 0.35))));
    let T = r(
      -996,
      -1247,
      t + (A - 0.4) * 164 + (x - 0.45) * 85 + r(155, 600, _) * (36 + 83 * V(0.016 * e))
    );
    const H = r(11, 25, a) * (1 - r(32, 56, z(t + 1435))) * (1 - r(41, 83, e + 258)),
      h = e + 261 + G(0, z(t + 1435) - 15) * 0.34,
      g =
        -3 +
        r(-3, 6, h + (z(t + 1435) > 16 ? (M - 0.5) * 10 : 0)) *
          (54 + E(1, G(0, (z(t + 1435) - 12) / 13)) * (20 + 22 * M));
    return ((v = L(v, g, H)), L(-4, v - 1.56, T));
  }
  const o = z(e),
    n = q(e * 0.006, t * 0.006),
    i = q(e * 0.023, t * 0.023),
    c = r(136, 420, o);
  let f = r(-7, -5, t),
    d = r(146, 211, o) * r(-20, 59, t) + r(254, 328, t) * r(215, 150, o);
  const m = r(550, 1130, t) + 0.32 * c,
    b = (35 + n * 138 + i * 48) * (0.19 + 0.81 * c) + m * (32 + 246 * n + 53 * i),
    s = r(-174, 124, t + (n - 0.57) * 260 + 100 * V(e * 0.013));
  let u = b * s * (0.61 + 0.14 * c);
  ((u = G(u, (1 + r(0, 292, t) * 40) * r(-13, 55, t) * 1.14)),
    (u = u * (1 - r(215, 1110, o) * 0.27)));
  let l = r(154, 208, o) * r(-19, 66, t) + r(257, 317, t);
  return (
    (u *= E(1, l)),
    o < 155 && t < 258 && (u = 0),
    t < 0 && o < 174 && (u = 0),
    t < -80 &&
      (u += G(
        0,
        r(146, 24, O(e - 233, t + 332)) * (24 + 67 * i) +
          r(163, 20, O(e + 584, t + 487)) * (18 + 61 * n) +
          r(203, 33, O(e - 634, t + 758)) * (31 + 77 * i)
      )),
    u - 4
  );
}
function K(e, t, o, n) {
  const i = [],
    c = [],
    f = [];
  for (let d = 0; d <= o; d++)
    for (let m = 0; m <= t; m++) {
      let b = n(m / t, d / o);
      (i.push(...b), f.push(110, 152, 120, 48));
      let s = d * (t + 1) + m;
      d * m &&
        Math.max(i[3 * s + 2], i[3 * (s - t - 2) + 2], i[3 * s - 1], i[3 * (s - t - 1) + 2]) >
          -0.55 &&
        c.push(s - t - 2, s - t - 1, s, s - t - 2, s, s - 1);
    }
  return e.add(e.raw(i, f, c, !0), e.matte);
}
function it(e) {
  (K(e, 492, 526, (t, o) => {
    let n = -2270 + 1292 * o,
      i = t * 2 - 1,
      c = N(n) + i * (288 + 540 * i * i);
    return [c, n, D(c, n)];
  }),
    K(e, 340, 336, (t, o) => {
      let n = 2 * t - 1,
        i = 2 * o - 1,
        c = n * (538 + 940 * n * n),
        f = i * (624 + 724 * i * i) + 122;
      return [c, f, f < -920 ? -5 : D(c, f)];
    }));
  for (let t = 0; t < 3; t++)
    K(e, 516, st(), (o, n) => {
      const i = o * Q * 2,
        c = 1890 + t * 910 + n * 1080,
        f = J(i) * c,
        d = V(i) * c - 748;
      let m =
        r(0, 0.54, n) *
        (94 + 96 * t + 491 * q(f * 0.004, d * 0.004) + 262 * q(f * 0.014, d * 0.012));
      return (
        (m *= 0.54 + 0.38 * V(i * 5 + t) + 0.34 * C(o * 27, 3)),
        (m *= 0.45 + 0.5 * z(V(i * 2))),
        [f, d, m - 12]
      );
    });
}
function st() {
  return 87;
}
const lt = `
 attribute vec4 extra;attribute vec2 baseUV;
 uniform float tick;uniform vec3 rightV;
 varying vec3 pos,N;varying vec4 tint;varying vec2 UV;
 void main(){
  UV=baseUV;float u=extra.x;
  pos=position+rightV*(uv.x-.5)*extra.y;
  pos.z+=extra.x*uv.y;
  pos.x+=uv.y*uv.y*.022*extra.x*sin(tick*1.7+position.y*.16+position.x*.24);
  tint=vec4(extra.z,extra.w,uv.y,0.);N=vec3(0.,0.,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
 }`,
  at = `
 void main(){
  if(oversea>.5&&pos.z<0.)discard;
  vec4 t=texture2D(wood,UV);if(t.a<.43)discard;
  float leave=tint.z;
  float low=clamp(.53+leave*.61,0.,1.);
  vec3 b=t.rgb*mix(vec3(.71,.94,1.02),vec3(1.07,1.06,.88),tint.x);
  b*=.8+.29*tint.y;
  float light=fractal(pos.xy*.024+tick*.012);
  b*=low*(.84+.25*light);
  gl_FragColor=vec4(atmosphere(lightColor(b,.85,.85),pos),1.);
 }`;
function ct(e) {
  let { rnd: t, T: o } = e,
    n = [],
    i = [],
    c = [],
    f = [],
    d = [];
  const m = [
    [0.004, 0.201],
    [0.207, 0.456],
    [0.468, 0.795],
    [0.808, 0.994],
  ];
  function b(l, a, p, k) {
    let j = D(l, a);
    if (
      j < 1.14 ||
      j > 200 ||
      (z(l - N(a)) < 73 && a < -1690 && a > -1840) ||
      (a > -1470 && a < -1402 && l > N(a) && l < N(a) + 51)
    )
      return;
    let x = z(j - D(l + 0.84, a)) + z(j - D(l, a + 1.2));
    if (x > 2.4 || (x > 1.15 && t() < 0.39)) return;
    let M = k == 0 || k == 3 ? 0.49 : 0.83,
      v = n.length / 3,
      P = t(),
      A = t(),
      _ = p * M * (0.84 + 0.39 * t());
    for (let U = 0; U < 4; U++) {
      let w = U % 2,
        T = U >> 1;
      (n.push(l, a, j - p * 0.098),
        i.push(p, _, P, A),
        c.push(w, T),
        f.push(m[k][w], 0.002 + 0.995 * T));
    }
    d.push(v, v + 1, v + 2, v + 2, v + 1, v + 3);
  }
  for (let l = 0; l < 19530; l++) {
    let a = -2092 + 1038 * t(),
      p = 22 + R(t(), 1.37) * 350,
      k = N(a) + (t() > 0.5 ? 1 : -1) * p;
    C(k * 0.026, a * 0.026) < 0.31 ||
      b(k, a, 5 + t() * 15, p > 175 || t() < 0.45 ? (t() > 0.5 ? 0 : 3) : t() > 0.5 ? 1 : 2);
  }
  for (let l = 0; l < 12350; l++) {
    let a = (t() - 0.5) * 1580,
      p = t() * 850 - 156;
    (z(a) < 185 && p < 300) || b(a, p, 7 + t() * 15, Math.floor(t() * 4));
  }
  for (let l = 0; l < 380; l++) {
    let a = 233 + (t() - 0.5) * 209,
      p = -332 + (t() - 0.5) * 201;
    b(a, p, 5 + t() * 15, Math.floor(t() * 4));
  }
  let s = e.raw(n, null, d);
  (s.setAttribute('extra', new o.Float32BufferAttribute(i, 4)),
    s.setAttribute('baseUV', new o.Float32BufferAttribute(f, 2)),
    s.setAttribute('uv', new o.Float32BufferAttribute(c, 2)));
  const u = e.add(s, e.mat(at, lt));
  ((u.renderOrder = -1), (u.name = 'canopy'));
}
function ut(e) {
  const { rnd: t, T: o } = e,
    n = [],
    i = [],
    c = [];
  function f(b, s, u, l, a, p, k) {
    (n.push(b, s, u), i.push(l, a, p, k));
  }
  const d = 2 * Q;
  for (let b = 0; b < 61930; b++) {
    const s = b > 22500 ? -1797 + t() * 27 : -1824 + t() * 94,
      u = b > 22500 ? -444 + 30 * t() : N(s) - 19 - t() * 84,
      l = D(u, s);
    if (l < 0.22 || l > 24) continue;
    let a = r(0.21, 0.72, C(u * 0.12, s * 0.09)),
      p = t(),
      k = (0.17 + t() * 0.45) * (0.91 + a * 0.42);
    const j = t() < 0.087 + 0.085 * r(0.5, 0.81, C(u * 0.35, s * 0.35));
    for (let h = 0; h < 3; h++) {
      let g = n.length / 3,
        F = u + t() * 0.27,
        B = s + t() * 0.22,
        Y = 0.009 + 0.015 * t(),
        I = k * (0.51 + 0.58 * t()),
        W = t() * 0.31 - 0.155,
        $ = t() * 0.31 - 0.155;
      (f(F - Y, B - 0.018, l - 0.18, 59, 119, 33, 0),
        f(F + Y, B + 0.025, l - 0.18, 43, 96, 51, 0),
        f(
          F + W,
          B + $,
          l + I,
          104 + 90 * a + 45 * p,
          173 + 67 * p,
          53 + 51 * p,
          Math.min(255, 221 * I)
        ),
        c.push(g, g + 1, g + 2));
    }
    if (!j) continue;
    const x = k * 1.39,
      M = l + x,
      v = 0.046 + 0.065 * t(),
      P = t(),
      A = Math.min(255, 221 * x);
    let _ = n.length / 3;
    (f(u - 0.014, s, l - 0.08, 76, 117, 33, 0),
      f(u + 0.014, s, l - 0.08, 77, 116, 32, 0),
      f(u, s, M, 102, 144, 31, A),
      c.push(_, _ + 1, _ + 2));
    const U = 0.15 + 0.75 * t(),
      w = J(U),
      T = V(U);
    for (let h = 0; h < 7; h++) {
      let g = n.length / 3,
        F = (d * h) / 7;
      for (let [B, Y] of [
        [F, 0.16],
        [F - 0.41, 0.78],
        [F, 1.1],
        [F + 0.41, 0.78],
      ]) {
        let I = v * Y * V(B);
        f(
          u + v * Y * J(B),
          s + I * w,
          M + I * T,
          P < 0.12 ? 202 : 255,
          P < 0.12 ? 187 : P < 0.34 ? 221 : 253,
          P < 0.12 ? 249 : P < 0.34 ? 44 : 238,
          A
        );
      }
      c.push(g, g + 1, g + 2, g, g + 2, g + 3);
    }
    let H = n.length / 3;
    for (let h = 0; h < 7; h++) {
      let g = (d * h) / 7;
      f(
        u + 0.36 * v * J(g),
        s + 0.36 * v * V(g) * w - 0.006,
        M + 0.36 * v * V(g) * T + 0.007,
        255,
        164,
        20,
        A
      );
    }
    for (let h = 1; h <= 5; h++) c.push(H, H + h, H + h + 1);
  }
  const m = e.mat(
    'void main(){gl_FragColor=vec4(atmosphere(lightColor(tint.rgb,.974,.926),pos),1.);}',
    `
 attribute vec4 pig;uniform float tick;varying vec3 pos,N;varying vec4 tint;varying vec2 UV;
 void main(){pos=position;tint=pig;float bend=.15*sin(pos.x*.46+pos.y*.66+tick*2.)+.04*cos(pos.x*1.32+tick*2.8)+.06;
 pos.x+=pig.a*bend;pos.z-=pig.a*bend*bend;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`
  );
  e.add(e.raw(n, i, c), m);
}
function ft(e) {
  (ct(e), ut(e));
}

export { it as makeLand, ft as makePlants, N as river, D as terrain };
