import * as __dep_0 from '@/engine/world/paths.js';

var x = __dep_0;
const { min: F, max: tt, hypot: w, abs: et } = Math;
function K(s, e, p, v) {
  const { T: n, cam: m } = s,
    O = new n.Vector3(),
    M = new n.Vector3(),
    h = new n.Vector3(),
    u = new n.Group();
  s.sc.add(u);
  const T = `varying vec2 v;
    void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    G = { value: 1 };
  function H(o, r, t) {
    const a = new n.ShaderMaterial({
        vertexShader: T,
        uniforms: { alpha: G },
        side: n.DoubleSide,
        transparent: !0,
        depthWrite: !1,
        fragmentShader: `varying vec2 v;uniform float alpha;
      void main(){
       ${t}
       if(a<.011)discard;
       gl_FragColor=vec4(mix(vec3(1.,.652,.162),vec3(1.,.986,.762),a*a),min(1.,a)*alpha);
      }`,
      }),
      i = new n.Mesh(r, a);
    return ((i.renderOrder = 30), (i.frustumCulled = !1), o.add(i), i);
  }
  const P = new n.PlaneGeometry(0.652, 0.652, 12, 12),
    N = H(
      u,
      P,
      `
    float d=length(v);
    float a=(1.-smoothstep(.022,.077,abs(d-.806)))*.91+.49*(1.-smoothstep(.011,.054,abs(d-.594)))+.251*(1.-smoothstep(.41,.94,d));
  `
    ),
    q = H(
      u,
      new n.PlaneGeometry(0.296, 0.376),
      `
    vec2 q=abs(v);
    float rad=pow(q.x,.49)+pow(q.y,.49);
    float a=(1.-smoothstep(.85,1.02,rad))*.928+.36*exp(-length(v)*3.9);
  `
    );
  u.visible = !1;
  function U(o) {
    u.position.set(o.x, o.y, o.z);
    let r = P.attributes.position;
    for (let t = 0; t < r.count; t++) {
      let a = o.x + r.getX(t),
        i = o.y + r.getY(t);
      r.setZ(t, (0, x.road)(a, i) + 0.025 - o.z);
    }
    ((r.needsUpdate = !0), (u.visible = !0));
  }
  let f = null,
    c = -1;
  function b() {
    ((u.visible = !1), (c = -1), (f = null));
  }
  function X(o, r, t) {
    h.set(o, r, t).project(m);
    let a = h.x,
      i = h.y;
    return [
      (a + 1) * 0.5 * innerWidth,
      (1 - i) * 0.5 * innerHeight,
      h.z > -1 && h.z < 1 && a >= -1 && a <= 1 && i >= -1 && i <= 1,
    ];
  }
  function Y(o, r) {
    const t = e.party[e.state.leader],
      a = s.keepsake.cat.root.position;
    if (w(t.x - a.x, t.y - a.y) < 3.43 && t.x > -25.58 && t.v < 0.82) {
      let [d, z, g] = X(a.x, a.y, a.z + 0.381);
      if (g && w(o - d, r - z) < F(innerWidth, innerHeight) * 0.082 + 7) {
        (b(), v());
        return;
      }
    }
    const i = m.position;
    if (
      (M.set((2 * o) / innerWidth - 1, 1 - (2 * r) / innerHeight, 0.447)
        .unproject(m)
        .sub(i)
        .normalize(),
      t.y > -1e3 && M.z > 0.072)
    )
      return;
    const S = (d) => O.copy(i).addScaledVector(M, d);
    let Z = t.y < -1e3 ? 48 : 32,
      y = 0.105;
    for (; y < Z; y += 0.089) {
      let { x: d, y: z, z: g } = S(y);
      if (g < (0, x.road)(d, z, !0)) {
        let k = y,
          _ = y - 0.089;
        for (let D = 0; D < 6; D++) {
          const V = (k + _) * 0.5,
            W = S(V);
          W.z < (0, x.road)(W.x, W.y, !0) ? (k = V) : (_ = V);
        }
        const l = S(k);
        if (w(t.x - l.x, t.y - l.y) < 0.28 || !e.nav.free(l.x, l.y, 0.303)) return;
        if (!e.to(l.x, l.y)?.length) {
          b();
          return;
        }
        ((f = { x: l.x, y: l.y, z: (0, x.road)(l.x, l.y) + 0.029 }), U(f), (c = 0), C(0));
        return;
      }
      if (e.nav.touch(d, z, g, 0.023, !0)) return;
    }
  }
  function C(o) {
    if (!f) return;
    c += o;
    let r = e.party[e.state.leader],
      t = w(r.x - f.x, r.y - f.y);
    if (!e.locked() || c > 21) {
      b();
      return;
    }
    ((G.value = F(1, t / 0.765) * (0.812 + 0.137 * Math.sin(9 * c))),
      q.quaternion.copy(m.quaternion),
      (q.position.z = 0.264 + 0.046 * Math.cos(5.1 * c)),
      q.scale.setScalar(0.914 + 0.63 * Math.exp(-c * 4) + 0.131 * Math.sin(6.7 * c)));
  }
  return { start: Y, update: C, forget: b };
}

export { K as shortcuts };
