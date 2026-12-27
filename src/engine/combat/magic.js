import * as __dep_0 from '@/engine/combat/playingCards.js';
import * as __dep_1 from '@/engine/combat/paperFlight.js';
import * as __dep_2 from '@/engine/combat/kinetics.js';

var W = __dep_0,
  ut = __dep_1,
  Y = __dep_2;
const { sin: p, cos: S, PI: M, min: wt, max: kt, atan2: zt, sqrt: ct } = Math,
  K = M * 2,
  B = (h) => wt(1, kt(0, h)),
  L = (h, z, w) => h + (z - h) * w,
  C = (h) => 1 - (1 - B(h)) ** 3,
  I = (h, z, w) => {
    let x = B((h - z) / (w - z));
    return x * x * (3 - 2 * x);
  },
  $ = [0.16, 1, 0.59],
  G = [1, 0.69, 0.16],
  Q = [1, 0.94, 0.63],
  R = [0.31, 0.88, 1],
  it = [0.12, 0.41, 1],
  H = [0.69, 0.52, 1],
  qt = [1, 0.16, 0.26],
  X = {
    fall: 1.072,
    card: 0.43,
    deck: 1.19,
    crown: 2.07,
    cut: 0.46,
    rush: 0.74,
    moon: 1.72,
    link: 0.77,
    spark: 0.38,
    dodge: 0.481,
  };
function At(h, z) {
  const w = new h.BufferGeometry(),
    x = 24576,
    j = new h.InterleavedBuffer(new Float32Array(x * 12), 12);
  j.setUsage(h.DynamicDrawUsage);
  for (const [k, o, t] of [
    ['position', 3, 0],
    ['shape', 3, 3],
    ['pigment', 4, 6],
    ['billow', 2, 10],
  ])
    w.setAttribute(k, new h.InterleavedBufferAttribute(j, o, t));
  const E = new h.BufferAttribute(new Uint16Array(x * 4), 1).setUsage(h.DynamicDrawUsage);
  w.setIndex(E);
  const N = new h.ShaderMaterial({
      uniforms: { playingCards: { value: (0, W.cards)() } },
      depthWrite: !1,
      transparent: !0,
      side: h.DoubleSide,
      forceSinglePass: !0,
      blending: h.CustomBlending,
      blendSrc: h.OneFactor,
      blendDst: h.OneMinusSrcAlphaFactor,
      vertexShader: `
      attribute vec3 shape; attribute vec4 pigment; attribute vec2 billow;
      varying vec3 st; varying vec4 ink;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        p.xy+=billow;
        ink=pigment; ink.a*=smoothstep(.4,1.65,-p.z);
        st=shape;
        gl_Position=projectionMatrix*p;
      }`,
      fragmentShader: `
      varying vec3 st;
      varying vec4 ink;
      float fill(float d){
        float w=max(.0007,.68*fwidth(d));
        return 1.-smoothstep(-w,w,d);
      }
      float stroke(float d,float w){return fill(abs(d)-w);}
      ${W.paperGLSL}
      void main(){
        vec2 p=st.xy; vec3 c=ink.rgb;
        float light=1.,cover=.47;
        if(st.z<.5){
          float d=abs(p.y), core=1.-smoothstep(.023,.19,d);
          light=pow(max(0.,1.-d),1.72)*.86+.32*core;
          c=mix(c,vec3(1.),core*.68);
          cover=.74;
        }else if(st.z<1.5){
          // A sharp, four-pointed glint with a much softer penumbra.
          vec2 q=sqrt(abs(p));
          light=1.-smoothstep(.24,1.,q.x+q.y)+.44*pow(max(0.,1.-length(p)),4.);
          c=mix(c,vec3(1.),.48*light);
        }else if(st.z<2.5||st.z>7.5){
          float r=length(p), a=atan(p.y,p.x), tooth=abs(sin(6.*a));
          float outer=stroke(r-.956,.004)+stroke(r-.989,.0016);
          float gauge=stroke(r-.917,.018)*stroke(sin(48.*a),.12);
          float knot,petal,axis;
          if(st.z>7.5){
            // Six successive lunar phases, each facing the centre.
            float phase=mod(a+3.66519,1.047198)-.523599;
            vec2 q=r*vec2(cos(phase),sin(phase));
            axis=fill(max(length(q-vec2(.783,0.))-.104,.096-length(q-vec2(.745,0.))));
            petal=stroke(r-.66+.23*tooth,.0032);
            knot=stroke(abs(r-.824)+.13*abs(cos(3.*a))-.107,.0039);
          }else{
            float kite=abs(r-.83)+.164*tooth;
            knot=stroke(kite-.129,.0038)+stroke(kite-.091,.0023);
            petal=stroke(r-.552-.223*cos(6.*a),.0037);
            axis=fill(kite-.048);
          }
          light=.63*outer+.72*knot+.37*petal+.78*gauge+.11*pow(max(0.,1.-abs(r-.87)*6.),2.)+axis;
          c=mix(c,vec3(1.,.97,.84),axis*.7);
          cover=.59;
        }else if(st.z<6.5){
          float id=floor((st.z-3.)*16.+.5);
          vec2 uv=.5+.5*p;
         // A flying card has ink on its top and a green back below.
         // Area spells keep their original two-sided presentation.
         float showFace=gl_FrontFacing?ink.r:ink.g;
         vec4 card=mix(paper(uv,${W.backId}.),paper(uv,id),showFace);
          gl_FragColor=vec4(card.rgb,1.)*(card.a*min(1.,ink.a));
          return;
        }else{
          float d=max(length(p)-.89,.812-length(p-vec2(.265,.155)));
          light=.72*fill(d)+.34*exp(-abs(d)*20.);
          c=mix(c,vec3(.87,.99,1.),.6*fill(d));
          cover=.81;
        }
        float energy=max(0.,ink.a*light);
        gl_FragColor=vec4(c*energy,min(1.,energy*cover));
      }`,
    }),
    _ = new h.Mesh(w, N);
  ((_.name = '飞牌与月痕'),
    (_.frustumCulled = !1),
    (_.visible = !1),
    (_.renderOrder = 36),
    z.add(_));
  let F = 0,
    q = 0,
    V = 1;
  function O(k, o, t, d, r, c, s, i, f = 0, a = 0) {
    let n = F++ * 12;
    const e = j.array;
    ((e[n++] = k),
      (e[n++] = o),
      (e[n++] = t),
      (e[n++] = d),
      (e[n++] = r),
      (e[n++] = c),
      (e[n++] = s[0]),
      (e[n++] = s[1]),
      (e[n++] = s[2]),
      (e[n++] = i * V),
      (e[n++] = f),
      (e[n] = a));
  }
  function J(k, o) {
    const t = E.array;
    ((t[q++] = k),
      (t[q++] = k + 1),
      (t[q++] = k + o),
      (t[q++] = k + o),
      (t[q++] = k + 1),
      (t[q++] = k + o + 1));
  }
  function Z(k, o, t, d, r, c, s, i, f, a, n, e, l = !1) {
    if (!(e < 0.005 || F + 4 > x)) {
      for (let g = -1; g <= 1; g += 2)
        for (let y = -1; y <= 1; y += 2) {
          const v = d * y + s * g,
            u = r * y + i * g;
          l ? O(k, o, t, y, g, a, n, e, v, u) : O(k + v, o + u, t + c * y + f * g, y, g, a, n, e);
        }
      J(F - 4, 2);
    }
  }
  function T(k, o, t, d) {
    if (!(t < 0.005 || F + 3 * (k + 1) > x))
      for (let r = 0; r <= k; r++) {
        const c = r / k,
          [s, i, f, a, n, e, l = 1] = d(c);
        (O(s - a, i - n, f - e, c, -1, 0, o, t * l),
          O(s, i, f, c, 0, 0, o, t * l),
          O(s + a, i + n, f + e, c, 1, 0, o, t * l),
          r && (J(F - 6, 3), J(F - 5, 3)));
      }
  }
  function tt() {
    ((_.visible = !!F),
      w.setDrawRange(0, q),
      F &&
        (j.clearUpdateRanges(),
        j.addUpdateRange(0, F * 12),
        (j.needsUpdate = !0),
        E.clearUpdateRanges(),
        E.addUpdateRange(0, q),
        (E.needsUpdate = !0)),
      (F = q = 0));
  }
  function et() {
    (z.remove(_), w.dispose(), N.dispose());
  }
  return {
    strip: T,
    quad: Z,
    flush: tt,
    dispose: et,
    energy(k) {
      V = k;
    },
  };
}
function Mt(h, z) {
  const w = [];
  let x = null;
  function j(o, t, d, r = 0) {
    if (!Object.hasOwn(X, o)) return;
    const c = { x: t.x, y: t.y, z: t.z },
      s = { x: d.x, y: d.y, z: d.z },
      i = zt(s.y - c.y, s.x - c.x),
      f = { kind: o, a: c, b: s, angle: i, combo: r, t: 0 };
    return (w.push(f), f);
  }
  function E(o, t) {
    if (!(!x && !w.length && !t)) {
      x ??= At(h, z);
      for (let d = w.length - 1; d >= 0; d--) {
        const r = w[d];
        if (
          ((r.t += o),
          r.fade != null && (r.fade -= o),
          x.energy(r.fade == null ? 1 : Math.max(0, r.fade / 0.095)),
          !(r.t < 0))
        ) {
          if (r.fade <= 0 || r.t >= X[r.kind]) {
            w.splice(d, 1);
            continue;
          }
          switch (r.kind) {
            case 'card':
              J(r);
              break;
            case 'deck':
            case 'crown':
              Z(r);
              break;
            case 'rush':
            case 'dodge':
              T(r);
              break;
            case 'moon':
              et(r);
              break;
            case 'fall':
              tt(r);
              break;
            case 'link':
            case 'spark':
              k(r);
              break;
          }
        }
      }
      (x.energy(1), t && t(x), x.flush());
    }
  }
  function N() {
    ((w.length = 0), x?.dispose(), (x = null));
  }
  return { cast: j, update: E, clear: N };
  function _(o, t, d, r, c, s, i, f) {
    const a = S(c),
      n = p(c),
      e = r / 0.7;
    x.quad(
      o,
      t,
      d,
      r * a,
      r * n,
      0,
      -n * e * p(s),
      a * e * p(s),
      e * S(s),
      3 + i / 16,
      [1, 1, 0],
      f
    );
  }
  function F(o, t, d, r, c, s = 2) {
    const i = S(d) * t,
      f = p(d) * t;
    x.quad(o.x, o.y, o.z + 0.064, i, f, 0, -f, i, 0, s, r, c);
  }
  function q(o, t, d, r, c, s, i = 0, f = 1) {
    const a = r * S(i),
      n = r * p(i);
    x.quad(o, t, d, a, n, 0, -n * f, a * f, 0, 1, c, s, !0);
  }
  function V(o, t, d, r, c, s, i, f, a, n = 0.45) {
    x.strip(Math.ceil(13 * Math.abs(c)), f, a, (e) => {
      const l = r + c * e,
        g = S(l),
        y = p(l),
        v = p(M * e),
        u = i * ct(v);
      return [
        o.x + g * d,
        o.y + y * d,
        o.z + t + s * p(c * (e - 0.5)),
        g * u,
        y * u,
        u * n,
        1.2 * ct(v),
      ];
    });
  }
  function O(o, t, d, r, c, s, i, f = 0.91) {
    if (!(t < 0 || t >= 1))
      for (let a = 0; a < d; a++) {
        const n = (a * 0.618 + 0.24) % 1,
          e = B(t * (1.34 - 0.33 * n)),
          l = 2.39996 * a + 0.45 * e,
          g = r * C(e) * (0.31 + 0.69 * n),
          y = (1 - e) ** 2,
          v = o.x + g * S(l),
          u = o.y + g * p(l),
          m = o.z + f + c * (C(e) * (0.84 + p(17 * a)) - 0.52 * e * e);
        q(
          v,
          u,
          m,
          (0.087 + 0.108 * n) * y,
          a % 3 ? s : i,
          y * 1.6 * (0.83 + 0.27 * S(e * 21 + a)),
          l,
          1.8
        );
      }
  }
  function J(o) {
    (0, ut.throwCards)(o, x, q, O, $, G);
  }
  function Z({ t: o, b: t, kind: d, angle: r, firstCard: c = 0 }) {
    const s = d === 'crown',
      i = s ? 6 : 3.5,
      f = s ? 0.55 : 0.35,
      a = B(o / f),
      n = B((o - f) / (X[d] - f)),
      e = I(a, 0, 0.46) * (1 - I(n, 0.34, 1)),
      l = r + 1.21 * a + 2.8 * n;
    (F(t, i * (0.71 + 0.29 * C(a)), l * 0.28, $, e * 0.95),
      s && F(t, i * 0.675, -l * 0.54, G, e * 0.79));
    const g = s ? 12 : 7;
    for (let u = 0; u < g; u++) {
      const m = l + (K * u) / g,
        U = S(m),
        D = p(m),
        A = i * (0.42 + 0.19 * C(a) + 0.19 * n + 0.09 * S(n * 9 + u)),
        b = t.x + A * U,
        P = t.y + A * D,
        dt =
          (s ? 3.9 : 2.32) * (1 - a * a) +
          0.5 +
          (s ? 1.72 : 0.76) * p(n * M) * (0.63 + 0.37 * S(u * 17 + n * 7)),
        nt = t.z + dt,
        ot = s ? 0.079 : 0.068,
        lt = u % 2 ? G : $;
      ((a < 1 || n < 0.19) &&
        x.strip(7, lt, e * (1 - n / 0.19), (rt) => {
          const st = rt * (s ? 2.65 : 1.52) * a,
            ft = ot * (1 - rt);
          return [b + D * st * 0.45, P - U * st * 0.45, nt + st, ft * U, ft * D, 0, 1 - rt];
        }),
        q(b, P, nt, ot * 2.6, lt, e * 0.78, l + u));
      const pt = u < 3 ? (s ? I(o, 0.514, 0.611) : I(o, 0.34, 0.398)) : 1;
      _(
        b,
        P,
        nt,
        ot,
        r + M * 0.5 + 0.706 * p(m + n * 2),
        0.271 + 0.388 * p(n * 7 + u),
        (0, W.cardAt)(c + u),
        e * pt
      );
    }
    if (o < f) return;
    for (let u = 0; u < (s ? 4 : 2); u++) {
      const m = (n * (s ? 2 : 1) + u * 0.5) % 1,
        U = i * (0.16 + 0.84 * C(m));
      V(
        t,
        0.24 + 0.57 * m,
        U,
        l + u * M * 0.5 + m * 4,
        4.5,
        (u % 2 ? 1 : -1) * m * 0.67,
        s ? 0.47 : 0.31,
        u % 2 ? $ : G,
        1.23 * (1 - m) * e
      );
    }
    const y = o - f,
      v = s ? (y < 0.735 ? (y / 0.245) % 1 : (y - 0.735) / 0.785) : n;
    (q(t.x, t.y, t.z + 0.98, 1.2 * (1 - v), Q, e * (1 - v), l, 1.42),
      O(t, v, 32, i, 1.32, $, G, 0.68));
  }
  function T({ t: o, a: t, b: d, kind: r, angle: c, combo: s }) {
    const i = r === 'rush',
      f = Y.beats[r],
      a =
        B((o - f.delay) / f.duration) + Math.max(0, o - f.duration - f.delay) / (i ? 0.235 : 0.166),
      n = S(c),
      e = p(c),
      l = (0, Y.drive)(B(a)),
      g = B(i ? (a - 0.49) / 1.81 : (a - 0.36) / 1.14),
      y = 1 - I(a, 1, i ? 2.34 : 1.5),
      v = i || s === 1 ? R : $;
    for (let u = -1; u <= 1; u += 2)
      for (let m = 0; m < (i ? 3 : 1); m++)
        x.strip(22, m === 0 ? v : m === 1 ? it : H, y, (U) => {
          const D = L(g, l, U),
            A = p(U * M),
            b = u * (0.31 + 0.132 * m + 0.36 * p(M * D)),
            P = (m === 0 ? 0.31 : 0.146) * ct(A);
          return [
            L(t.x, d.x, D) - b * e,
            L(t.y, d.y, D) + b * n,
            L(t.z, d.z, D) + 0.88 - 0.16 * m + 0.38 * u * p(M * D),
            -e * P,
            n * P,
            u * P * 0.78,
            A,
          ];
        });
    (O(t, o / 0.38, 11, 0.74, 0.6, v, Q, 0.46),
      i && O(d, (o - f.contact) / 0.376, 17, 2.03, 0.76, R, H));
  }
  function tt({ a: o, b: t, t: d, angle: r, combo: c }) {
    const s = c === 1,
      i = s ? R : $,
      f = s ? H : G,
      a = B(d / 0.371),
      n = B((d - 0.371) / 0.69),
      e = I(a, 0, 0.32) * (1 - I(n, 0.08, 0.7)),
      l = r + a * 3.4 + n * 1.54,
      g = L(o.z + 0.68, t.z + 0.12, a * a) + 0.37 * p(a * M);
    for (let v = 0; v < 4; v++) {
      const u = l + v * M * 0.5,
        m = 0.41 + 0.53 * a + 2.62 * C(n),
        U = L(o.x, t.x, a) + m * S(u),
        D = L(o.y, t.y, a) + m * p(u);
      (s || _(U, D, g + 0.29 * p(M * n), 0.134 * e, u, 1.15 + n, v, e),
        x.strip(18, v % 2 ? i : f, e, (A) => {
          const b = u - A * 1.91,
            P = m * (1 - 0.69 * A);
          return [
            L(o.x, t.x, a) + P * S(b),
            L(o.y, t.y, a) + P * p(b),
            g + 0.07 * A + 1.42 * A * (1 - I(n, 0, 0.61)),
            0.093 * p(M * A) * S(b),
            0.093 * p(M * A) * p(b),
            0.13 * p(M * A),
            1 - A * 0.72,
          ];
        }));
    }
    if (d < 0.371) return;
    const y = 1 - I(n, 0.18, 1);
    (V(t, 0.13, 3.33 * C(n * 1.28), r, K, 0.067, 0.42 * (1 - n), i, y),
      F(t, 3.25 * C(n * 2.51), -0.47 * l, f, 0.64 * y, s ? 8 : 2),
      q(t.x, t.y, t.z + 0.26, 1.38 * y, i, 1.35 * (1 - I(n, 0, 0.48)), 1.44, 1.34),
      O(t, n, 34, 3.47, 1.07, i, Q, 0.16));
  }
  function et({ t: o, b: t, angle: d }) {
    const r = B(o / 0.45),
      c = B((o - 0.45) / 1.27),
      s = I(r, 0, 0.48) * (1 - I(c, 0.42, 1)),
      i = d + r * 1.3 + c * 3.5,
      f = 5.5 * (0.42 + 0.58 * C(r));
    F(t, f, -0.45 * i, R, 0.93 * s, 8);
    const a = (0.17 + 0.596 * C(r)) * (1 - I(c, 0.04, 0.53)),
      n = t.z + 1.76 + 0.67 * C(r) + 0.2 * p(r * M) + 0.8 * c;
    (x.quad(t.x, t.y, n, a, 0, 0, 0, a, 0, 7, R, s, !0), q(t.x, t.y, n, a * 1.39, it, s * 0.45, i));
    for (let e = 0; e < 3; e++) {
      const l = i + (K * e) / 3,
        g = (1 - r * 0.81) * f + 4.36 * C(c * 2);
      V(t, 1.05 + 0.22 * e, g, l, 3.18, e === 1 ? -0.97 : 0.91, 0.36, e === 0 ? H : R, s, 0.83);
    }
    if (!(o < 0.45)) {
      for (let e = 0; e < 2; e++) {
        const l = B((c - 0.091 * e) * 2.33);
        l > 0 &&
          l < 1 &&
          V(
            t,
            0.16 + 0.4 * l,
            5.5 * C(l),
            i + e * M,
            K,
            0.12,
            e ? 0.17 : 0.59,
            e ? H : R,
            1.28 * (1 - l)
          );
      }
      for (let e = 0; e < 6; e++) {
        const l = d + (K * e) / 6,
          g = S(l),
          y = p(l),
          v = C(2.1 * c);
        x.strip(23, e % 2 ? R : it, 1.3 * s * (1 - c), (u) => {
          const m = (0.41 + 4.84 * u) * v,
            U = 0.37 * p(u * M);
          return [
            t.x + g * m,
            t.y + y * m,
            t.z + 0.11 + u ** 4 * (1.61 + 0.46 * p(e * 7)) * v,
            -y * U,
            g * U,
            U,
            0.33 + 0.67 * u,
          ];
        });
      }
      (q(t.x, t.y, t.z + 0.82, 1.42, R, 1.5 * (1 - I(c, 0.02, 0.28)), i, 1.57),
        O(t, c, 62, 5.44, 1.82, R, H, 0.46));
    }
  }
  function k({ t: o, b: t, kind: d, combo: r }) {
    const c = d === 'link',
      s = o / X[d],
      i = C(s),
      f = (1 - s) ** 2,
      a = c ? $ : [G, R, qt][r] || R,
      n = t.z + 0.91;
    q(t.x, t.y, n, (c ? 1.35 : 0.93) * f, a, 1.78 * f, 0.56 + i, 1.41);
    const e = c ? 13 : 9;
    for (let l = 0; l < e; l++) {
      const g = l * 2.399,
        y = 0.69 + 0.42 * p(l * 13),
        v = S(g),
        u = p(g),
        m = p(16 * l + 0.71);
      x.strip(5, l % 2 ? a : c ? G : Q, 1.6 * f, (U) => {
        const D = y * (c ? 2.58 : 1.61) * i * (0.39 + 0.61 * U),
          A = (c ? 0.161 : 0.118) * p(M * U);
        return [t.x + v * D, t.y + u * D, n + m * D * 0.77, -u * A, v * A, A];
      });
    }
    if (c) {
      for (let l = -1; l <= 1; l += 2)
        V(t, 0.92, 1.46 * i, l * 5 * s, 4.9, 0.9 * l, 0.244, l === 1 ? R : G, f * 1.33);
      O(t, s, 27, 2.57, 0.96, $, G);
    }
  }
}

export { Mt as createMagic };
