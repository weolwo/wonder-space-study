const {
    abs: U,
    sin: V,
    cos: I,
    PI: et,
    min: y,
    max: O,
    pow: E,
    floor: ot,
    hypot: K,
    exp: zt,
  } = Math,
  X = (e, t, p) => e + (t - e) * p,
  f = (e, t, p) => {
    const m = O(0, y(1, (p - e) / (t - e)));
    return m * m * (3 - 2 * m);
  };
function Q(e, t) {
  let p = Math.imul(e | 0, 2217390873) ^ Math.imul(t | 0, 1955402629);
  return ((p = Math.imul(p ^ (p >>> 17), 1794407377)), ((p ^ (p >>> 11)) >>> 0) / 4294967296);
}
function w(e, t) {
  const p = ot(e),
    m = ot(t),
    a = f(0, 1, e - p),
    g = f(0, 1, t - m);
  return X(X(Q(p, m), Q(p + 1, m), a), X(Q(p, m + 1), Q(p + 1, m + 1), a), g);
}
function Y(e, t) {
  return (
    0.5 * w(e, t) +
    0.29 * w(2.2 * e, 2.2 * t) +
    0.135 * w(4.75 * e, 4.75 * t) +
    0.075 * w(9.26 * e, 9.26 * t)
  );
}
const N = (e) => -350 + 70 * V((e + 1630) * 0.005) + 11 * V((e + 1620) * 0.022);
function _(e, t, p = !0) {
  if (t < -966) {
    const r = e - N(t),
      u = U(r),
      l = 19 + 6 * V(t * 0.032) + 4 * I(t * 0.042) + 7 * w(e * 0.076, t * 0.076),
      s = u - l,
      c = Y(e * 0.011, t * 0.011),
      M = Y(e * 0.042, t * 0.042);
    let v =
      (6 + 10 * c) * f(-7, 55, s) +
      f(-4, 11, s) * (1.93 + 1.52 * M) +
      f(4, 63, s) * (c - 0.37) * 19;
    const b = f(39, 65, r + (M - 0.4) * 29) * (1 - f(22, 105, U(t + 1435)));
    v += b * (44 + 31 * c + 12 * (M - 0.5));
    const z = Y(e * 0.0043 - 4, t * 0.0066 + 12),
      x = U(e + 341 - 48 * V((t + 1630) * 0.005));
    let j = (R, D, C) => E(O(0, 1 - K(e - R, (t - D) * 0.82) / C), 1.51),
      W = f(64, 257, u) * (19 + 122 * c + 25 * M) + f(134, 540, x) * (14 + 103 * z + 42 * c);
    ((W += f(100, 280, x) * f(-1330, -1670, t) * (21 + 54 * z)),
      (W += f(-1890, -2290, t) * (23 + 123 * z + 49 * c)),
      (W +=
        j(72, -1530, 315) * 220 +
        j(-821, -1575, 312) * 207 +
        j(207, -1860, 353) * 197 +
        j(-317, -2114, 316) * 146),
      (v += W * (1 - 0.65 * f(-1410, -1040, t))),
      (v += f(0, 21, s) * (0.6 * w(e * 0.36, t * 0.36) + 3.5 * (M - 0.35))));
    let A = f(
      -996,
      -1247,
      t + (z - 0.4) * 164 + (c - 0.45) * 85 + f(155, 600, x) * (36 + 83 * V(0.016 * e))
    );
    const L = f(11, 25, r) * (1 - f(32, 56, U(t + 1435))) * (1 - f(41, 83, e + 258)),
      P = e + 261 + O(0, U(t + 1435) - 15) * 0.34,
      q =
        -3 +
        f(-3, 6, P + (U(t + 1435) > 16 ? (M - 0.5) * 10 : 0)) *
          (54 + y(1, O(0, (U(t + 1435) - 12) / 13)) * (20 + 22 * M));
    return (
      (v = X(v, q, L)),
      p && (A *= 1 - f(640, 822, u)),
      p && (A *= 1 - f(2103, 2264, -t)),
      X(-4, v - 1.56, A)
    );
  }
  const m = U(e),
    a = Y(e * 0.006, t * 0.006),
    g = Y(e * 0.023, t * 0.023),
    F = f(136, 420, m);
  let T = f(-7, -5, t),
    k = f(146, 211, m) * f(-20, 59, t) + f(254, 328, t) * f(215, 150, m);
  const i = f(550, 1130, t) + 0.32 * F,
    h = (35 + a * 138 + g * 48) * (0.19 + 0.81 * F) + i * (32 + 246 * a + 53 * g),
    d = f(-174, 124, t + (a - 0.57) * 260 + 100 * V(e * 0.013));
  let o = h * d * (0.61 + 0.14 * F);
  ((o = O(o, (1 + f(0, 292, t) * 40) * f(-13, 55, t) * 1.14)),
    (o = o * (1 - f(215, 1110, m) * 0.27)));
  let n = f(154, 208, m) * f(-19, 66, t) + f(257, 317, t);
  if (
    ((o *= y(1, n)),
    m < 155 && t < 258 && (o = 0),
    t < 0 && m < 174 && (o = 0),
    t < -80 &&
      (o += O(
        0,
        f(146, 24, K(e - 233, t + 332)) * (24 + 67 * g) +
          f(163, 20, K(e + 584, t + 487)) * (18 + 61 * a) +
          f(203, 33, K(e - 634, t + 758)) * (31 + 77 * g)
      )),
    p && t > 434)
  ) {
    const r = (M, v, b, z, x) => E(O(0, 1 - E(U(e - M) / b, 1.34) - E(U(t - v) / z, 1.75)), x),
      u = f(434, 1073, t),
      l = 0.646 + 0.283 * r(-762, 1140, 658, 543, 0.79) + 0.184 * r(432, 1128, 817, 544, 1.04),
      s = 0.096 * (w(e * 0.008, t * 0.006) - 0.5) + 0.065 * V(e * 0.011 + 0.004 * t),
      c =
        73 * r(-593, 1116, 198, 277, 1.44) +
        47 * r(-438, 1225, 151, 302, 0.93) +
        41 * r(721, 1018, 541, 395, 1.01) +
        66 * r(988, 1182, 366, 285, 0.84) -
        36 * r(9, 962, 272, 499, 1.31);
    o = X(o, o * (l + s) + c, u);
  }
  return (p && (o *= 1 - f(1280, 1474, U(e))), p && (o *= 1 - f(1242, 1468, t)), o - 4);
}
function tt(e, t, p, m, a = !1) {
  const g = [],
    F = [],
    T = [];
  for (let k = 0; k <= p; k++)
    for (let i = 0; i <= t; i++) {
      let h = m(i / t, k / p);
      (g.push(...h), T.push(110, 152, 120, 48));
      let d = k * (t + 1) + i;
      k * i &&
        Math.max(g[3 * d + 2], g[3 * (d - t - 2) + 2], g[3 * d - 1], g[3 * (d - t - 1) + 2]) >
          -0.55 &&
        F.push(d - t - 2, d - t - 1, d, d - t - 2, d, d - 1);
    }
  if ((a || e.tidalShelf.add(g, F, t, p), a))
    for (let k = 0; k < F.length; k++) F[k] % (t + 1) === t && (F[k] -= t);
  return e.add(e.raw(g, T, F, !0), e.matte);
}
function ut(e) {
  const a = new Uint8Array(4194304);
  a.fill(255);
  const g = (i, h, d, o) => {
      ((i = (i + 1536) / 1.5 - 0.5),
        (d = (d + 1536) / 1.5 - 0.5),
        (h = (h + 2432) / 1.5 - 0.5),
        (o = (o + 2432) / 1.5 - 0.5));
      const n = d - i,
        r = o - h,
        u = 1 + Math.floor(Math.hypot(n, r) * 1.5);
      for (let l = 0; l <= u; l++) {
        const s = i + (n * l) / u,
          c = h + (r * l) / u;
        if (s <= 1 || s >= 2046 || c <= 1 || c >= 2046) continue;
        const M = Math.floor(s),
          v = Math.floor(c);
        for (let b = M; b < M + 2; b++)
          for (let z = v; z < v + 2; z++) {
            const x = z * 2048 + b,
              j = Math.round(Math.hypot(s - b, c - z) * 5);
            a[x] > j && (a[x] = j);
          }
      }
    },
    F = [];
  e.forestBed = (i, h) => {
    const d = F[h < -966 ? 0 : 1];
    if (!d) return null;
    let { v: o, nx: n, ny: r } = d;
    const u = 3 * (n + 1);
    if (h < o[1] || h > o[r * u + 1]) return null;
    let l = 0,
      s = r;
    for (; s - l > 1;) {
      const x = (s + l) >> 1;
      o[u * x + 1] <= h ? (l = x) : (s = x);
    }
    const c = l * u,
      M = (h - o[c + 1]) / (o[c + 1 + u] - o[c + 1]),
      v = (x) => o[c + 3 * x] * (1 - M) + o[c + u + 3 * x] * M;
    if (((l = 0), (s = n), i < v(l) || i > v(s))) return null;
    for (; s - l > 1;) {
      const x = (s + l) >> 1;
      v(x) <= i ? (l = x) : (s = x);
    }
    const b = (i - v(l)) / (v(s) - v(l)),
      z = c + 3 * l + 2;
    return b >= M
      ? o[z] * (1 - b) + o[z + 3] * (b - M) + o[z + 3 + u] * M
      : o[z] * (1 - M) + o[z + u] * (M - b) + o[z + 3 + u] * b;
  };
  function T(i, h, d, o) {
    F.push({ v: new Float32Array(i), nx: d, ny: o });
    for (let n = 0; n < h.length; n += 3) {
      let r = 3 * h[n],
        u = 3 * h[n + 1],
        l = 3 * h[n + 2];
      const s = i[r + 2] > 0,
        c = i[u + 2] > 0,
        M = i[l + 2] > 0;
      if (s === c && c === M) continue;
      if (s === c) {
        const x = l;
        ((l = r), (r = x));
      } else if (s === M) {
        const x = u;
        ((u = r), (r = x));
      }
      const v = i[r + 2],
        b = v / (v - i[u + 2]),
        z = v / (v - i[l + 2]);
      g(
        i[r] + b * (i[u] - i[r]),
        i[r + 1] + b * (i[u + 1] - i[r + 1]),
        i[r] + z * (i[l] - i[r]),
        i[r + 1] + z * (i[l + 1] - i[r + 1])
      );
    }
  }
  function k() {
    for (let d = 1; d < 2047; d++)
      for (let o = 1; o < 2047; o++) {
        let n = o + d * 2048;
        a[n] = Math.min(
          a[n],
          a[n - 1] + 5,
          a[n - 2048] + 5,
          a[n - 2048 - 1] + 7,
          a[n - 2048 + 1] + 7
        );
      }
    for (let d = 2046; d > 0; d--)
      for (let o = 2046; o > 0; o--) {
        let n = o + d * 2048;
        a[n] = Math.min(
          a[n],
          a[n + 1] + 5,
          a[n + 2048] + 5,
          a[n + 2048 + 1] + 7,
          a[n + 2048 - 1] + 7
        );
      }
    const i = e.T,
      h = new i.DataTexture(a, 2048, 2048, i.RedFormat, i.UnsignedByteType);
    ((h.magFilter = i.LinearFilter),
      (h.minFilter = i.LinearMipmapLinearFilter),
      (h.generateMipmaps = !0),
      (h.needsUpdate = !0),
      (e.U.shoreMap = { value: h }));
  }
  return { add: T, commit: k };
}
function ht(e) {
  ((e.tidalShelf = ut(e)),
    tt(e, 492, 526, (t, p) => {
      let m = -2270 + 1292 * p,
        a = t * 2 - 1,
        g = N(m) + a * (288 + 540 * a * a);
      return [g, m, _(g, m)];
    }),
    tt(e, 340, 336, (t, p) => {
      let m = 2 * t - 1,
        a = 2 * p - 1,
        g = m * (538 + 940 * m * m),
        F = a * (624 + 724 * a * a) + 122;
      return [g, F, F < -920 ? -5 : _(g, F)];
    }));
  for (let t = 0; t < 3; t++)
    tt(
      e,
      516,
      pt(),
      (p, m) => {
        const a = p * et * 2,
          g = 1890 + t * 910 + m * 1080,
          F = I(a) * g,
          T = V(a) * g - 748;
        let k =
          f(0, 0.54, m) *
          (94 + 96 * t + 491 * Y(F * 0.004, T * 0.004) + 262 * Y(F * 0.014, T * 0.012));
        const i = X(w(p * 27, 3), w((p - 1) * 27, 3), f(0.931, 1, p));
        ((k *= 0.54 + 0.38 * V(a * 5 + t) + 0.34 * i), (k *= 1 - f(0.823, 0.998, m)));
        const h = f(0.364, 0.906, V(a));
        return (
          (k *=
            1 +
            (0.13 * V(12 * a + 0.63 * t) + 0.102 * I(7 * a + 1.132 * t) + 0.095 * V(5 * a + 0.15)) *
              (0.39 + 0.61 * h)),
          (k *= 1 - (0.097 + 0.071 * t) * h),
          (k *= 0.45 + 0.5 * U(V(a * 2))),
          [F, T, k - 12]
        );
      },
      !0
    );
  (e.tidalShelf.commit(), delete e.tidalShelf);
}
function pt() {
  return 87;
}
const mt = `
 attribute vec4 extra;attribute vec2 baseUV;
 uniform float tick;uniform vec3 rightV;
 varying vec3 pos,N;varying vec4 tint;varying vec2 UV;
 void main(){
  UV=baseUV;float u=extra.x;
  pos=position+rightV*(uv.x-.5)*extra.y;

  vec3 gaze=normalize(cameraPosition-position);
  float inclined=smoothstep(.43,.93,abs(gaze.z));
  vec3 away=vec3(-rightV.y,rightV.x,.0);
  float bank=.635*inclined;
  pos+=extra.x*(uv.y-.124)*bank*away;
  pos.z+=extra.x*uv.y*(1.-.175*inclined);
  pos.x+=uv.y*uv.y*.022*extra.x*sin(tick*1.7+position.y*.16+position.x*.24);
  tint=vec4(extra.z,extra.w,uv.y,0.);N=vec3(0.,0.,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
 }`,
  dt = `
 uniform float trailOn; uniform vec3 trailLook;
 void main(){
  if(oversea>.5&&pos.z<0.)discard;
  
       if(trailOn>.5 && oversea<.5){
         vec3 ray=trailLook-cameraPosition;
         vec3 rel=pos-cameraPosition;
         float phase=dot(rel,ray)/max(.025,dot(ray,ray));
         if(phase<1.21){
           float width=length(rel-ray*clamp(phase,0.,1.));
           float a=smoothstep(.81,2.19,length(rel))*max(smoothstep(1.35,2.09,width),smoothstep(1.04,1.21,phase));
           if(a<.003||fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.067111,.005838))))>a)discard;
         }
       }
       vec4 t=texture2D(wood,UV);if(t.a<.43)discard;
  float leave=tint.z;
  float low=clamp(.53+leave*.61,0.,1.);
  vec3 b=t.rgb*mix(vec3(.71,.94,1.02),vec3(1.07,1.06,.88),tint.x);
  b*=.8+.29*tint.y;
  float light=fractal(pos.xy*.024+tick*.012);

  b*=low*(.835+.275*light);
  b*=mix(vec3(.784,.842,.898),vec3(1.041,1.015,.974),smoothstep(.088,.742,leave));
  b+=vec3(.033,.046,.012)*smoothstep(.69,.94,leave)*tint.y;
  gl_FragColor=vec4(atmosphere(lightColor(b,.85,.85),pos),1.);
 }`;
function gt(e, t, p) {
  const g = new Uint8Array(1572864),
    F = 0.7424,
    T = 0.6699;
  for (let h = 0, d = 0; h < t.length; h += 12, d += 16) {
    if (t[h + 1] < -1018 || t[h + 1] > 1018) continue;
    const o = t[h] * 0.5 + 767.5,
      n = t[h + 1] * 0.5 + 511.5,
      r = p[d] * 0.5,
      u = p[d + 1] * 0.277 + 0.28,
      l = 0.31 * r + 0.29 * u,
      s = 1.1 + u * 0.34,
      c = 1.5 + u + 0.89 * r,
      M = Math.max(0, Math.floor(o - c)),
      v = Math.min(1535, Math.ceil(o + c)),
      b = Math.max(0, Math.floor(n - c)),
      z = Math.min(1023, Math.ceil(n + c));
    for (let x = b; x <= z; x++)
      for (let j = M; j <= v; j++) {
        const W = j - o,
          A = x - n,
          L = (F * W + T * A - 0.503 * r) / l,
          P = (T * W - F * A) / u,
          q = Math.max(0, 1 - (W * W + A * A) / (s * s)),
          R = Math.min(1, Math.max(0, 1.38 - L * L - P * P)),
          D = Math.max(0.903 * q, 0.76 * R),
          C = x * 1536 + j;
        g[C] += (255 - g[C]) * D;
      }
  }
  const k = e.T,
    i = new k.DataTexture(g, 1536, 1024, k.RedFormat, k.UnsignedByteType);
  ((i.minFilter = k.LinearMipmapLinearFilter),
    (i.magFilter = k.LinearFilter),
    (i.generateMipmaps = !0),
    (i.needsUpdate = !0),
    (e.U.groveShade = { value: i }));
}
function vt(e) {
  let { rnd: t, T: p } = e,
    m = [],
    a = [],
    g = [],
    F = [],
    T = [];
  const k = [
    [0.004, 0.201],
    [0.207, 0.456],
    [0.468, 0.795],
    [0.808, 0.994],
  ];
  function i(o, n, r, u, l = !1) {
    let s = _(o, n, !1);
    if (
      s < 1.14 ||
      s > 200 ||
      (U(o - N(n)) < 73 && n < -1690 && n > -1840) ||
      (n > -1470 && n < -1402 && o > N(n) && o < N(n) + 51)
    )
      return;
    let c = U(s - _(o + 0.84, n, !1)) + U(s - _(o, n + 1.2, !1));
    if (l ? c > 4.7 : c > 2.4 || (c > 1.15 && t() < 0.39)) return;
    const M = e.forestBed?.(o, n);
    Number.isFinite(M) && (s = M);
    let v = u == 0 || u == 3 ? 0.49 : 0.83,
      b = m.length / 3,
      z = t(),
      x = t(),
      j = r * v * (0.84 + 0.39 * t());
    if (!(s < 0.35 || (o > -258 && o < -208 && U(n + 1435) < 14.3))) {
      if (n > -925 && U(o) > 569 && U(o) < 834) {
        const W = f(629, 832, U(o) + 86 * (w(o * 0.013, n * 0.019) - 0.5));
        if (z < W * 0.86) return;
      }
      for (let W = 0; W < 4; W++) {
        let A = W % 2,
          L = W >> 1;
        (m.push(o, n, s - r * 0.097),
          a.push(r, j, z, x),
          g.push(A, L),
          F.push(k[u][A], 0.002 + 0.995 * L));
      }
      T.push(b, b + 1, b + 2, b + 2, b + 1, b + 3);
    }
  }
  for (let o = 0; o < 19530; o++) {
    let n = -2092 + 1038 * t(),
      r = 22 + E(t(), 1.37) * 350,
      u = N(n) + (t() > 0.5 ? 1 : -1) * r;
    w(u * 0.026, n * 0.026) < 0.31 ||
      i(u, n, 5 + t() * 15, r > 175 || t() < 0.45 ? (t() > 0.5 ? 0 : 3) : t() > 0.5 ? 1 : 2);
  }
  for (let o = 0; o < 12350; o++) {
    let n = (t() - 0.5) * 1580,
      r = t() * 850 - 156;
    (U(n) < 185 && r < 300) || i(n, r, 7 + t() * 15, Math.floor(t() * 4));
  }
  for (let o = 0; o < 380; o++) {
    let n = 233 + (t() - 0.5) * 209,
      r = -332 + (t() - 0.5) * 201;
    i(n, r, 5 + t() * 15, Math.floor(t() * 4));
  }
  {
    let o = 7182724,
      n = t;
    t = () => ((o = (Math.imul(1664525, o) + 1013904223) >>> 0), o / 4294967296);
    for (const [r, u, l, s] of [
      [-584, -487, 134, 1020],
      [634, -758, 164, 1160],
    ])
      for (let c = 0; c < s; c++) {
        const M = t() * 6.283185307,
          v = l * Math.sqrt(t()),
          b = r + v * Math.sin(M),
          z = u + v * Math.cos(M);
        w(0.034 * b, 0.034 * z) < 0.27 ||
          i(b, z, 5.9 + (1 - 0.42 * f(0.71, 1, v / l)) * 14.3 * t(), Math.floor(4 * t()));
      }
    for (let r = 0; r < 9700; r++) {
      const u = t() < 0.53 ? -1 : 1,
        l = u * (203 + 571 * t()),
        s = -187 + 386 * t();
      w(l * 0.016, s * 0.018) < 0.26 || i(l, s, 6 + t() * 12.55, Math.floor(4 * t()), !0);
    }
    t = n;
  }
  {
    let o = 26117702,
      n = t;
    t = () => ((o = (Math.imul(1664525, o) + 1013904223) >>> 0), o / 4294967296);
    for (let r = 0; r < 12700; r++) {
      const u = t() < 0.52 ? -1 : 1,
        l = u * (724 + 656 * t()),
        s = -166 + 756 * t(),
        c = f(794, 1384, U(l) + 132 * (w(0.007 * l, 0.007 * s) - 0.5));
      t() < c ||
        w(0.014 * l, s * 0.021) < 0.226 + 0.298 * c ||
        i(l, s, 9.7 + t() * 14.4, Math.floor(4 * t()), !0);
    }
    t = n;
  }
  (delete e.forestBed, gt(e, m, a));
  let h = e.raw(m, null, T);
  (h.setAttribute('extra', new p.Float32BufferAttribute(a, 4)),
    h.setAttribute('baseUV', new p.Float32BufferAttribute(F, 2)),
    h.setAttribute('uv', new p.Float32BufferAttribute(g, 2)));
  const d = e.add(h, e.mat(dt, mt));
  ((d.renderOrder = -1), (d.name = 'canopy'));
}
function Mt(e) {
  const { rnd: t, T: p } = e,
    m = [],
    a = [],
    g = [],
    F = [];
  let T = 0,
    k = 0,
    i = 0;
  function h(u, l, s, c, M, v, b) {
    (m.push(u, l, s), a.push(c, M, v, b), F.push(T, k, i));
  }
  const d = 2 * et;
  for (let u = 0; u < 61930; u++) {
    const l = u > 22500 ? -1797 + t() * 27 : -1824 + t() * 94,
      s = u > 22500 ? -444 + 30 * t() : N(l) - 19 - t() * 84,
      c = _(s, l);
    if (c < 0.22 || c > 24) continue;
    ((T = s), (k = l), (i = c));
    let M = f(0.21, 0.72, w(s * 0.12, l * 0.09)),
      v = t(),
      b = (0.17 + t() * 0.45) * (0.91 + M * 0.42);
    const z = t() < 0.087 + 0.085 * f(0.5, 0.81, w(s * 0.35, l * 0.35));
    for (let H = 0; H < 3; H++) {
      let B = m.length / 3,
        S = s + t() * 0.27,
        G = l + t() * 0.22,
        J = 0.009 + 0.015 * t(),
        Z = b * (0.51 + 0.58 * t()),
        nt = t() * 0.31 - 0.155,
        it = t() * 0.31 - 0.155;
      (h(S - J, G - 0.018, c - 0.18, 59, 119, 33, 0),
        h(S + J, G + 0.025, c - 0.18, 43, 96, 51, 0),
        h(
          S + nt,
          G + it,
          c + Z,
          104 + 90 * M + 45 * v,
          173 + 67 * v,
          53 + 51 * v,
          Math.min(255, 221 * Z)
        ),
        g.push(B, B + 1, B + 2));
    }
    if (!z) continue;
    const x = b * 1.39,
      j = c + x,
      W = 0.046 + 0.065 * t(),
      A = t(),
      L = Math.min(255, 221 * x);
    let P = m.length / 3;
    (h(s - 0.014, l, c - 0.08, 76, 117, 33, 0),
      h(s + 0.014, l, c - 0.08, 77, 116, 32, 0),
      h(s, l, j, 102, 144, 31, L),
      g.push(P, P + 1, P + 2));
    const q = 0.15 + 0.75 * t(),
      R = I(q),
      D = V(q);
    for (let H = 0; H < 7; H++) {
      let B = m.length / 3,
        S = (d * H) / 7;
      for (let [G, J] of [
        [S, 0.16],
        [S - 0.41, 0.78],
        [S, 1.1],
        [S + 0.41, 0.78],
      ]) {
        let Z = W * J * V(G);
        h(
          s + W * J * I(G),
          l + Z * R,
          j + Z * D,
          A < 0.12 ? 202 : 255,
          A < 0.12 ? 187 : A < 0.34 ? 221 : 253,
          A < 0.12 ? 249 : A < 0.34 ? 44 : 238,
          L
        );
      }
      g.push(B, B + 1, B + 2, B, B + 2, B + 3);
    }
    let C = m.length / 3;
    for (let H = 0; H < 7; H++) {
      let B = (d * H) / 7;
      h(
        s + 0.36 * W * I(B),
        l + 0.36 * W * V(B) * R - 0.006,
        j + 0.36 * W * V(B) * D + 0.007,
        255,
        164,
        20,
        L
      );
    }
    for (let H = 1; H <= 5; H++) g.push(C, C + H, C + H + 1);
  }
  const o = e.mat(
    'void main(){gl_FragColor=vec4(atmosphere(lightColor(tint.rgb,.974,.926),pos),1.);}',
    `
 attribute vec4 pig;attribute vec3 stems;uniform float tick,trailOn;varying vec3 pos,N;varying vec4 tint;varying vec2 UV;
 void main(){pos=position;tint=pig;
 if(trailOn>.5){
    float d=length(cameraPosition.xy-stems.xy);
    float span=.652*smoothstep(.65,2.827,d)+.348*smoothstep(6.45,15.,d);
    float w=mix(.456,1.,span);
    pos.xy=stems.xy+(position.xy-stems.xy)*w;
    pos.z=stems.z+(position.z-stems.z)*span-.216*(1.-smoothstep(.646,1.56,d));
    tint.rgb*=.941+.068*span;
 }
 float bend=.15*sin(pos.x*.46+pos.y*.66+tick*2.)+.04*cos(pos.x*1.32+tick*2.8)+.06;
 pos.x+=pig.a*bend;pos.z-=pig.a*bend*bend;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`
  );
  let n = e.raw(m, a, g);
  n.setAttribute('stems', new e.T.Float32BufferAttribute(F, 3));
  let r = e.add(n, o);
  r.name = '花谷 · 雏菊与草地';
}
function bt(e) {
  (vt(e), Mt(e));
}

export { ht as makeLand, bt as makePlants, N as river, _ as terrain };
