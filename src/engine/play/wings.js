import * as __dep_0 from '@/engine/world/atlas.js';

var z = __dep_0;
const { sin: c, cos: N, PI: d, min: T, max: ee, abs: R, hypot: se } = Math,
  E = d * 2;
function te(i, s, B, w, F) {
  const S = new i.Group();
  s.add(S);
  const C = (...e) => new i.Vector3(...e),
    _ = [],
    A = [],
    D = [],
    l = (e) => new i.Color(e),
    v = l(w ? 3156312 : 1062723),
    X = l(w ? 6839220 : 1412482),
    G = l(w ? 9890559 : 6748108),
    h = l(w ? 14871039 : 16770461),
    p = l(w ? 15458559 : 16762995),
    Y = l(w ? 3352138 : 6898211),
    Z = (e, n, m) => e.clone().lerp(n, (0, z.clamp)(m));
  function t(e, n, m, y, b = !1) {
    const j = _.length / 3;
    for (let k = 0; k <= n; k++)
      for (let g = 0; g <= e; g++) {
        const M = g / e,
          o = k / n,
          x = m(M, o),
          W = y(M, o);
        (_.push(x.x * B, x.y, x.z), A.push(W.r, W.g, W.b));
        const V = j + k * (e + 1) + g;
        g < e && k < n && D.push(V, V + 1, V + e + 2, V, V + e + 2, V + e + 1);
      }
  }
  function a(e, n, m, y = 26) {
    t(
      y,
      6,
      (b, j) => {
        const k = e(b),
          g = e(T(1, b + 0.002))
            .sub(e(ee(0, b - 0.002)))
            .normalize(),
          M = g
            .clone()
            .cross(C(0, 0, 1))
            .normalize(),
          o = g.clone().cross(M),
          x = typeof n == 'function' ? n(b) : n;
        return k.addScaledVector(M, x * N(j * E)).addScaledVector(o, x * c(j * E));
      },
      (b, j) => Z(m, Y, 0.26 * (1 + c(E * j)))
    );
  }
  for (let e = 0; e < 7; e++) {
    const n = e / 6,
      m = 0.17 + (6 - e) * 0.108,
      y = 0.076 + 0.064 * n,
      b = 2.34 - 1.44 * n + 0.058 * c(3 * e + w),
      j = 0.51 + 0.881 * n - 0.11 * n * n,
      k = 0.39 + 0.413 * (1 - n) ** 2 - 0.07 * n + 0.047 * c(5 * e),
      g = (o, x) => {
        const W =
            (0.033 + 0.15 * c(o * d) ** 0.63 + 0.048 * (1 - o)) *
            (1 - 0.92 * (0, z.smooth)(0.84, 1, o)),
          V = (x - 0.5) * 2 * W,
          J = o * o * (3 - 2 * o);
        return C(
          m + (b - m) * o + 0.137 * c(d * o) - V * (0.32 + 0.43 * n),
          y + (j - y) * o - 0.091 * c(d * o) + V,
          0.041 +
            0.092 * (1 - n) +
            0.23 * c(d * o) +
            k * J -
            0.068 * V +
            0.036 * c(x * d) * c(o * d) +
            e * 0.011
        );
      };
    (t(24, 7, g, (o, x) => {
      const W = Z(v, X, 0.18 + 0.8 * (0, z.smooth)(0.05, 0.82, o) + 0.161 * c(6 * e));
      return (
        W.lerp(G, 0.78 * (0, z.smooth)(0.55, 0.96, o) + 0.108 * c(o * d) * c(x * d)),
        W.lerp(h, 0.84 * (0, z.smooth)(0.928, 0.99, o)),
        W.multiplyScalar(0.63 + 0.37 * c(d * x))
      );
    }),
      a(
        (o) => g(o, 0.976),
        (o) => 0.0037 + 0.009 * (1 - o),
        p,
        20
      ),
      a((o) => g(o, 0.02), 0.006, Y, 19),
      a(
        (o) => g(0.12 + o * 0.72, 0.41 + 0.14 * c(d * o)),
        (o) => 0.003 + 0.004 * c(o * d),
        G,
        16
      ),
      t(
        7,
        2,
        (o, x) =>
          g(0.706 + o * 0.19, 0.51 + 0.182 * (x - 0.5) * (1 - R(o * 2 - 1)) * 2).add(
            C(0, 0, 0.009)
          ),
        () => h
      ));
  }
  const r = (e, n) => {
    const m = 0.027 + 2.456 * e,
      y = 0.031 - 0.281 * c(d * e) + e * e * 0.477,
      b = (0.381 + 0.36 * c(d * e)) * (1 - e ** 3) + 0.003,
      j = 0.038 + 0.702 * e + 0.245 * c(d * e) + 0.154 * e ** 7;
    return C(m - 0.24 * n * b, y + n * b, j - 0.17 * n * b + 0.064 * c(n * d));
  };
  (t(48, 10, r, (e, n) =>
    Z(Z(v, X, (0, z.smooth)(0.1, 0.9, e)), G, 0.6 * (0, z.smooth)(0.64, 1, e) + 0.09 * N(n * d))
  ),
    a(
      (e) => r(e, 0),
      (e) => 0.046 * (1 - e) + 0.008,
      Y,
      42
    ),
    a(
      (e) => r(e, 0.066).add(C(0, 0, 0.014)),
      (e) => 0.026 * (1 - e) + 0.005,
      p,
      42
    ),
    a(
      (e) => r(e, 0.79),
      (e) => 0.009 * (1 - e) + 0.003,
      p,
      44
    ),
    a((e) => r(e, 0.911), 0.005, G, 42));
  for (let e = 0; e < 5; e++) {
    const n = e * 0.156 + 0.082;
    (a((m) => r(n + m * 0.15, 0.73 - 0.47 * c(d * m)).add(C(0, 0, 0.007)), 0.0044, p, 20),
      t(
        10,
        3,
        (m, y) => r(n + 0.05 + 0.046 * m, 0.575 + (y - 0.5) * 0.38 * c(d * m)).add(C(0, 0, 0.009)),
        () => h
      ));
  }
  const u = new i.BufferGeometry();
  (u.setAttribute('position', new i.Float32BufferAttribute(_, 3)),
    u.setAttribute('color', new i.Float32BufferAttribute(A, 3)),
    u.setIndex(D),
    u.computeVertexNormals());
  const P = new i.ShaderMaterial({
      uniforms: F,
      side: i.DoubleSide,
      vertexShader: `attribute vec3 color;varying vec3 dye,n;varying vec2 axis;uniform float tick;
   void main(){vec3 p=position;axis=p.xy;float u=abs(p.x)*.406;
     p.z+=u*u*.072*sin(u*4.3-tick*4.1)+p.y*p.y*.038*sin(p.x*3.-tick*6.);
     dye=color;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
      fragmentShader: `uniform float tick,dark;varying vec3 dye,n;varying vec2 axis;
   void main(){
     vec3 c=sqrt(dye);
     float sheen=.18*pow(max(0.,cos(abs(axis.x)*2.82+axis.y*.58-tick*2.88)),18.);
     float face=abs(normalize(n).z);
     c*=.77+.28*face+sheen;
     c+=.119*vec3(.5,.84,1.)*pow(1.-face,3.);
     c*=1.-.125*dark;
     gl_FragColor=vec4(c,1.);
   }`,
    }),
    I = new i.Mesh(u, P);
  ((I.frustumCulled = !1), S.add(I));
  const f = r(1, 0.1);
  return ((f.x *= B), { wing: S, end: f });
}
function H(i, s, B) {
  const F = new Float32Array(102),
    S = new Float32Array(34),
    C = [],
    _ = new i.BufferGeometry(),
    A = new i.BufferAttribute(F, 3);
  for (let h = 0; h < 17; h++) {
    const p = h * 2;
    ((S[p] = S[p + 1] = (1 - h / 16) ** 1.56), h < 16 && C.push(p, p + 1, p + 3, p, p + 3, p + 2));
  }
  (_.setAttribute('position', A),
    _.setAttribute('life', new i.BufferAttribute(S, 1)),
    _.setIndex(C));
  const D = new i.ShaderMaterial({
      depthWrite: !1,
      side: i.DoubleSide,
      transparent: !0,
      blending: i.AdditiveBlending,
      uniforms: { shade: { value: new i.Color(B ? 13294079 : 7798752) }, power: { value: 1 } },
      vertexShader:
        'attribute float life;varying float v;void main(){v=life;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
      fragmentShader:
        'uniform vec3 shade;uniform float power;varying float v;void main(){gl_FragColor=vec4(shade,v*power);}',
    }),
    l = new i.Mesh(_, D);
  ((l.visible = !1), (l.frustumCulled = !1), s.add(l));
  const v = Array.from({ length: 17 }, () => new i.Vector3()),
    X = new i.Vector3();
  let G = 0;
  return (h, p, Y) => {
    if (!h || Y <= 0.028) {
      l.visible = !1;
      return;
    }
    ((!l.visible || v[0].distanceTo(h) > 2.25) && (v.forEach((t) => t.copy(h)), (G = 0)),
      (l.visible = !0),
      X.copy(v[0]));
    const Z = 1 / 58;
    for (G += p; G >= Z;) {
      G -= Z;
      for (let t = 16; t > 1; t--) v[t].copy(v[t - 1]);
      v[1].lerpVectors(X, h, 1 - G / p);
    }
    (v[0].copy(h), (D.uniforms.power.value = 0.54 * Y));
    for (let t = 0; t < 17; t++) {
      const a = v[t],
        r = 0.022 * (1 - t / 17);
      (A.setXYZ(t * 2, a.x, a.y, a.z - r), A.setXYZ(t * 2 + 1, a.x, a.y, a.z + r));
    }
    A.needsUpdate = !0;
  };
}
const oe = [
  [
    [0, -5, 12.26],
    [0, -31, 11.93],
    [0, -58, 11.27],
    [0, -88, 10.67],
    [0, -120, 9.5],
    [0, -151, 8.3],
  ],
  [
    [-397, -1746, 7.68],
    [-391, -1723, 7.53],
    [-384, -1698, 7.11],
    [-377, -1675, 6.8],
    [-369, -1651, 6.4],
    [-356, -1628, 6.11],
  ],
];
function ne(i) {
  const { T: s, U: B, sc: w, pair: F } = i,
    S = new s.Group();
  w.add(S);
  const C = new s.PlaneGeometry(8.1, 8.1),
    _ = new s.ShaderMaterial({
      uniforms: B,
      transparent: !0,
      depthWrite: !1,
      side: s.DoubleSide,
      vertexShader:
        'varying vec2 uv0;void main(){uv0=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 uv0;uniform float tick;
     void main(){
       vec2 p=uv0*2.-1.;
       float r=length(p),a=atan(p.y,p.x)+tick*.43;
       float d=abs(r-.758);
       float rim=1.-smoothstep(.003,.016,d);
       float outer=(1.-smoothstep(.002,.007,abs(r-.844)))*smoothstep(-.7,.61,cos(a*6.));
       float light=1.-smoothstep(.006,.047,abs(r-.69));
       float blade=abs(fract(a*1.9098593)-.5)*.27;
       float diamond=1.-smoothstep(.044,.056,abs(r-.757)+blade);
       float streak=.5+.5*cos(a*6.+r*7.);
       float alpha=rim+outer+light*streak*.58+diamond+.37*exp(-d*13.);
       vec3 color=mix(vec3(.34,.98,.91),vec3(1.,.87,.46),clamp(diamond+outer+.22*rim,0.,1.));
       gl_FragColor=vec4(color,min(1.,alpha));
     }`,
    }),
    A = oe.flatMap((t, a) =>
      t.map(([r, u, P], I) => {
        const f = new s.Mesh(C, _),
          e = t[Math.max(0, I - 1)],
          n = t[Math.min(t.length - 1, I + 1)];
        return (
          f.position.set(r, u, P),
          (f.rotation.order = 'ZXY'),
          (f.rotation.x = d / 2),
          (f.rotation.z = Math.atan2(n[0] - e[0], e[1] - n[1])),
          S.add(f),
          { x: r, y: u, z: P, k: a, i: I, m: f, taken: !1 }
        );
      })
    ),
    D = F.girls.map((t) => {
      const a = new s.Group();
      (t.yaw.add(a), (a.visible = !1));
      const r = [-1, 1].map((P) => ({
          ...te(s, a, P, t.id, B),
          s: P,
          trail: H(s, w, t.id),
          tip: new s.Vector3(),
        })),
        u = [-1, 1].map(() => H(s, w, t.id));
      return { q: t, pack: a, halves: r, rush: u };
    }),
    l = new s.Mesh(
      new s.RingGeometry(0.46, 0.53, 52),
      new s.MeshBasicMaterial({
        color: 10943461,
        side: s.DoubleSide,
        transparent: !0,
        depthWrite: !1,
        blending: s.AdditiveBlending,
      })
    );
  ((l.visible = !1), S.add(l));
  let v = 2,
    X = !1;
  function G(t, a) {
    if (!a) for (const r of A) r.taken = !1;
    (l.position.set(t.x, t.y, t.altitude + 0.06), (v = 0), (X = a));
  }
  function h(t, a) {
    for (const r of A)
      if (!(r.taken || (0, z.dist)(r, t) > 2.78 || R(a + 0.96 - r.z) > 3.12))
        return ((r.taken = !0), r);
  }
  function p(t, a, r, u, P) {
    const I = t[a];
    ((v += P),
      (S.visible = !0),
      (l.visible = v < 0.435),
      l.visible &&
        (l.scale.setScalar((0.71 + v * 4.6) * (X ? 1.36 : 1)),
        (l.material.opacity = (1 - v / 0.435) ** 2 * (X ? 0.93 : 0.53))));
    for (const f of A) {
      const e = (0, z.dist)(f, I);
      ((f.m.visible =
        r.active && !r.plunge && !f.taken && e < 130 && e > 1.64 && (r.jumps === 2 || r.gliding)),
        f.m.visible && f.m.scale.setScalar(0.984 + 0.016 * c(2 * u + f.i)));
    }
    for (const { q: f, pack: e, halves: n, rush: m } of D) {
      const y = t[f.id],
        b = y.glide || 0,
        j = y.bank || 0;
      ((e.visible = b > 0.008 && y.flying),
        e.visible &&
          (e.position.set(0, -0.195, f.body.position.z + 0.426),
          e.rotation.set(0.045 + 0.07 * c(u * 3.35 + f.id), j, 0, 'ZXY'),
          e.scale.setScalar(0.15 + 0.85 * b)));
      for (const { wing: M, s: o, tip: x, end: W, trail: V } of n)
        e.visible
          ? (M.rotation.set(0, -o * (0.061 + 0.032 * c(u * 3.35 + f.id)), o * 1.14 * (1 - b)),
            M.localToWorld(x.copy(W)),
            V(x, P, b))
          : V(null);
      const k = y.action,
        g =
          k && ['rush', 'dodge'].includes(k.kind)
            ? (0, z.smooth)(0.02, 0.22, k.progress) * (0, z.smooth)(0.79, 0.51, k.progress)
            : 0;
      for (let M = 0; M < 2; M++)
        m[M](
          g ? f.arms[M].hand.getWorldPosition(n[M].tip) : null,
          P,
          g * (k?.kind === 'rush' ? 1 : 0.65)
        );
    }
  }
  function Y() {
    S.visible = !1;
    for (const { pack: t, halves: a, rush: r } of D) {
      t.visible = !1;
      for (const u of a) u.trail(null);
      for (const u of r) u(null);
    }
  }
  function Z() {
    for (const t of A) t.m.visible = !1;
    for (const t of D) t.pack.visible = !0;
    ((S.visible = !0), (l.visible = !0), (A[0].m.visible = !0), (A[0].m.frustumCulled = !1));
    for (const t of D) t.halves[0].trail(new s.Vector3(), 0, 1);
  }
  return (Y(), { pass: h, frame: p, hide: Y, prime: Z, jump: G });
}

export { ne as createSky };
