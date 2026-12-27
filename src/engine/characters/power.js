import * as __dep_0 from 'three';
import * as __dep_1 from '@/engine/characters/signature.js';
import * as __dep_2 from '@/engine/characters/loom.js';
import * as __dep_3 from '@/engine/characters/eclipse.js';

var G = __dep_1,
  z = __dep_0,
  o = __dep_2,
  V = __dep_3;
const { cos: P, sin: k, PI: $, abs: a0, max: l0, min: j, floor: c0 } = Math;
function q(t) {
  const i = (0, o.family)(t.head, 0, -0.021, 0.118);
  let r = new o.Ink();
  for (let e of [-1, 1]) {
    const n = (l, s) =>
        (0, o.paint)(3214625, 13248058, 0.085 + 0.715 * s + 0.13 * P(7.1 * l + 1.01 * s)),
      a = t.id ? 0.138 : 0.147;
    (r.strand(
      [
        [e * 0.084, -0.021, -0.046, 0.022, 0.024, 0],
        [e * 0.092, -0.027, 0.003, 0.018, 0.023, 0],
        [e * 0.098, -0.031, 0.039, 0.014, 0.017, 0],
        [e * 0.095, -0.033, 0.082, 0.0104, 0.011, 0],
        [e * 0.083, -0.032, 0.117, 0.0054, 0.005, 0],
        [e * 0.074, -0.028, a, 13e-5, 15e-5, 0],
      ],
      n,
      0,
      [1, 0, 0],
      23,
      12,
      0,
      0.83
    ),
      r.strand(
        [
          [e * 0.098, -0.049, 0.011, 0.001, 5e-4, 0],
          [e * 0.095, -0.048, 0.05, 0.0017, 0.0011, 0],
          [e * 0.083, -0.039, 0.108, 2e-4, 27e-5, 0],
        ],
        15489378,
        4,
        [1, 0, 0],
        10,
        5,
        0,
        0.01
      ));
  }
  return (r.seal(i, t.ink, t.edge), i);
}
function t0(t) {
  const i = (0, o.family)(t.body, 0, 0.094, 0.07),
    r = (0, o.family)(i);
  r.scale.setScalar(0.614);
  const e = new o.Ink();
  e.surface(
    3,
    1,
    (c, u) => {
      let h = c < 0.25 ? [0, 0, 0.115] : [c < 0.51 ? 0.063 : -0.063, 0, -0.034];
      return u === 0 ? [1e-4, 0.029, 0.034] : h;
    },
    (c, u) => (0, o.paint)(7741760, 15546449, u),
    0,
    0,
    0.73
  );
  for (let c of [-1, 1])
    e.strand(
      [
        [0, 0, 0.114, 0.003, 0.002, 0],
        [c * 0.031, 0, 0.051, 0.011, 0.013, 0],
        [c * 0.065, 0, -0.034, 0.002, 0.001, 0],
      ],
      11675200,
      0,
      [0, 1, 0],
      6,
      6
    );
  e.seal(r, t.ink, t.edge);
  const n = new z.CatmullRomCurve3(Array.from({ length: 7 }, () => (0, o.V)())),
    a = 49,
    l = 8;
  let s = new o.Ink();
  s.surface(
    l,
    a,
    (c, u) => [0.011 * P(c * o.tau), 0.011 * k(c * o.tau), u],
    (c, u) => (0, o.paint)(6561849, 14891846, 0.397 * u + 0.31 + 0.26 * P(o.tau * c)),
    0,
    0,
    0.31
  );
  const g = s.seal(i, t.ink, t.edge).geometry,
    v = g.attributes.position,
    A = g.attributes.normal;
  g.boundingSphere.radius = 1.874;
  const m = (0, o.V)(),
    d = (0, o.V)(),
    b = (0, o.V)(),
    x = (0, o.V)(),
    w = (0, o.V)(),
    C = (0, o.V)(),
    O = (0, o.V)(0, 0, 1);
  function R(c, u, h, T) {
    const M = k(c * 2.096 + t.id * 0.733),
      U = k(c * 1.861),
      W = t.id ? 0.13 : 0.086,
      Z = T * 0.541,
      I = [
        [0, 0, 0],
        [h * 0.047, 0.183, -0.114],
        [h * 0.153, 0.314, -0.248],
        [h * 0.291, 0.436 + u * 0.035, -0.318 + W * 0.37 * M],
        [h * 0.398, 0.5 + u * 0.164, -0.201 + 0.086 * M],
        [h * (0.491 + U * 0.073), 0.527 + u * 0.178, -0.026 + 0.111 * M],
        [h * (0.654 + 0.075 * U), 0.558 + u * 0.204, 0.004 + 0.101 * M + 0.057 * P(c * 3.32)],
      ];
    for (let f = 0; f < I.length; f++) {
      let [S, y, _] = I[f];
      n.points[f].set(S * (1 - 0.55 * Z), y + y * Z, _ + (u * 0.092 * f) / 6);
    }
    for (let f = 0; f <= a; f++) {
      const S = f / a;
      (n.getPoint(S, m),
        n.getPoint(j(1, S + 0.002), d),
        f === a ? (n.getPoint(0.998, d), b.subVectors(m, d)) : b.subVectors(d, m),
        b.normalize(),
        f === 0 && C.set(1, 0, 0),
        x.crossVectors(b, C).normalize(),
        C.crossVectors(x, b).normalize());
      for (let y = 0; y < l; y++) {
        let _ = (y * o.tau) / l;
        w.copy(C).multiplyScalar(P(_)).addScaledVector(x, k(_));
        let F = 0.0086 - 0.0027 * S,
          X = f * l + y;
        (v.setXYZ(X, m.x + w.x * F, m.y + w.y * F, m.z + w.z * F), A.setXYZ(X, w.x, w.y, w.z));
      }
    }
    ((v.needsUpdate = !0),
      (A.needsUpdate = !0),
      r.position.copy(m),
      r.quaternion.setFromUnitVectors(O, b),
      r.rotateZ(h * (0.27 + 0.32 * k(c * 1.47))));
  }
  return { tail: i, swing: R };
}
function e0(t, i) {
  let r = [],
    e = [];
  for (let s = 0; s < 38; s++)
    (r.push(s * 53.444, (s * 0.611) % 1, (s * 0.3724) % 1),
      e.push(s % 4 === 0 ? 0.99 : 0.82, s % 4 === 0 ? 0.64 : 0.124, 0.173));
  const n = new z.BufferGeometry();
  (n.setAttribute('position', new z.Float32BufferAttribute(r, 3)),
    n.setAttribute('color', new z.Float32BufferAttribute(e, 3)));
  const a = new z.ShaderMaterial({
      transparent: !0,
      depthWrite: !1,
      blending: z.AdditiveBlending,
      uniforms: { phase: { value: 0 }, heat: { value: 0 } },
      vertexShader: `attribute vec3 color;varying vec4 light;uniform float phase,heat;
 void main(){
   float h=fract(position.y+phase*(.4+.37*position.z));
   float a=position.x+phase*2.92+h*3.31;
   float d=mix(.23,.81,position.z)*(.51+sin(h*3.14159)*.68);
   vec3 p=vec3(d*sin(a),d*cos(a),h*1.798);
   light=vec4(color,heat*(.58+.42*position.z)*sin(h*3.14159));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   gl_PointSize=clamp(37./gl_Position.w,1.,24.);
 }`,
      fragmentShader: `varying vec4 light;void main(){ float r=length(gl_PointCoord-.5)*2.;
   gl_FragColor=vec4(light.rgb,light.a*(1.-smoothstep(.18,.994,r))*(.38+.74*exp(-r*r*15.))); }`,
    }),
    l = new z.Points(n, a);
  return (
    (l.frustumCulled = !1),
    i.root.add(l),
    (l.visible = !1),
    (s, p) => {
      ((l.visible = p > 0.013), (a.uniforms.heat.value = p), (a.uniforms.phase.value = s));
    }
  );
}
function o0(t) {
  const i = t.pair.girls.map((e) => {
    const n = q(e),
      a = e.id ? [] : [(0, V.wing)(e, -1), (0, V.wing)(e, 1)],
      { tail: l, swing: s } = t0(e),
      p = e0(t, e);
    for (let g of [n, l, ...a])
      (g.traverse((v) => {
        v.renderOrder === 17 && v.layers.enable(2);
      }),
        (g.visible = !1));
    return { horns: n, wings: a, tail: l, swing: s, spark: p, mark: (0, G.mark)(e) };
  });
  function r(e, n, a, l, s = 0) {
    const { horns: p, wings: g, tail: v, swing: A, spark: m } = i[n];
    i[n].mark(e, s > 0 ? 0 : l, a);
    const d = (0, o.smooth)(0.018, 0.933, l);
    p.visible = v.visible = d > 0.006;
    const b = (0, o.clamp)(a.v * 0.269);
    if (p.visible) {
      p.scale.set(0.78 * d, 0.796 * d, 0.528 * d);
      const x = a.tailSide ?? (n === 1 ? 1 : -1);
      (A(e, b, x, a.bend || 0), v.scale.setScalar(d));
    }
    for (const x of g) (0, V.unfurl)(x, a);
    m(e, s > 0 ? 0 : Math.pow(k($ * d), 2) + d * 0.126);
  }
  return r;
}

export { o0 as awaken };
