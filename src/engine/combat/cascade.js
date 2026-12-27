import * as __dep_0 from '@/engine/combat/playingCards.js';

var U = __dep_0;
const { PI: G, sin: p, cos: w, max: Y, min: $, exp: te, pow: oe } = Math,
  H = 2 * G,
  _ = (o, i, r) => {
    const g = Y(0, $(1, (r - o) / (i - o)));
    return g * g * (3 - 2 * g);
  },
  q = { transparent: !0, blending: 2, depthWrite: !1, forceSinglePass: !0 },
  I = `varying vec2 v;
 void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
function J(o, i) {
  const n = new o.BufferGeometry(),
    m = 400 * 2,
    x = new Float32Array(m * 3),
    A = new Float32Array(m * 4),
    y = [],
    b = [];
  for (let s = 0; s < 16; s++)
    for (let t = 0; t <= 24; t++) {
      const l = y.length / 2;
      (y.push(-1, t / 24, 1, t / 24), t > 0 && b.push(l - 2, l - 1, l, l, l - 1, l + 1));
    }
  const P = (s, t, l) =>
    n.setAttribute(s, new o.BufferAttribute(t, l).setUsage(o.DynamicDrawUsage));
  (P('position', x, 3),
    P('ink', A, 4),
    n.setAttribute('tip', new o.Float32BufferAttribute(y, 2)),
    n.setIndex(b));
  const V = new o.ShaderMaterial({
      ...q,
      side: o.DoubleSide,
      vertexShader: `attribute vec4 ink;attribute vec2 tip;varying vec4 light;varying vec2 dir;
    void main(){light=ink;dir=tip;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec4 light;varying vec2 dir;
    void main(){
      float x=dir.x*dir.x, t=dir.y;
      float shell=exp(-x*4.8),thread=exp(-x*175.);
      gl_FragColor=vec4(light.rgb+thread*.38,light.a*(.41*shell+1.07*thread)*t*t);
    }`,
    }),
    S = new o.Mesh(n, V);
  ((S.frustumCulled = !1), (S.renderOrder = 28), i.add(S));
  const B = new o.Vector3(),
    O = new o.Vector3(),
    E = new o.Vector3(),
    z = new o.Vector3();
  let h = 0;
  function a(s, t, l, f, d) {
    if (!(d < 0.005)) {
      t(-1 / 24, E);
      for (let c = 0; c <= 24; c++) {
        let e = c / 24;
        (t(e, z),
          B.subVectors(z, E)
            .cross(O.subVectors(s.position, z))
            .normalize()
            .multiplyScalar(l * (0.21 + 0.79 * e)));
        for (const v of [-1, 1])
          ((x[h * 3] = z.x + B.x * v),
            (x[h * 3 + 1] = z.y + B.y * v),
            (x[h * 3 + 2] = z.z + B.z * v),
            A.set(f, h * 4),
            (A[h * 4 + 3] = d),
            h++);
        E.copy(z);
      }
    }
  }
  return {
    brush: a,
    flush() {
      (n.setDrawRange(0, (h / 25) * 3 * 24),
        (n.attributes.position.needsUpdate = n.attributes.ink.needsUpdate = !0),
        (h = 0));
    },
  };
}
function K(o, i) {
  const r = new o.BufferGeometry(),
    g = [];
  let n = 24131;
  function m() {
    return ((n = (n * 16807) % 2147483647), n / 2147483647);
  }
  for (let b = 0; b < 466; b++) g.push(m(), m(), m());
  r.setAttribute('position', new o.Float32BufferAttribute(g, 3));
  const x = { now: { value: 0 }, ice: { value: 0 }, pix: { value: 1 } },
    A = new o.ShaderMaterial({
      ...q,
      uniforms: x,
      vertexShader: `
  uniform float now,ice,pix;varying vec4 star;
  void main(){
    float a=position.x*6.283+now*(1.4+position.z);
    float p=fract(position.y+now*(.43+.41*position.x));
    float f=smoothstep(.74,1.,now);
    float r=(.59+position.z*2.91)*(1.+f*.53);
    vec3 v=vec3(r*cos(a),r*sin(a)*.68+.27,p*4.-.76-ice*1.31*f);
    vec4 w=modelViewMatrix*vec4(v,1.);
    vec4 clip=projectionMatrix*w;
    float sz=pix*mix(.0054,.041,pow(position.x,6.));
    gl_Position=clip;
    gl_PointSize=clamp(sz*(2.1+position.y)/max(.45,-w.z),1.,pix*.058);
    vec3 col=mix(vec3(1.,.54,.162),vec3(.319,.81,1.),ice);
    star=vec4(mix(col,vec3(1.),position.z*.62),
     smoothstep(.06,.41,length(clip.xy/max(.01,clip.w)))*sin(3.14159*p)*smoothstep(.23,1.3,-w.z));
  }`,
      fragmentShader: `varying vec4 star;
   void main(){vec2 d=abs(gl_PointCoord-.5);float k=length(d);
     float ray=exp(-min(d.x,d.y)*71.-k*5.);
     gl_FragColor=vec4(star.rgb,star.a*(1.73*exp(-k*k*128.)+.24*exp(-k*k*18.)+ray));}`,
    }),
    y = new o.Points(r, A);
  return (
    (y.frustumCulled = !1),
    (y.renderOrder = 31),
    i.add(y),
    (b, P, V) => {
      ((x.ice.value = b), (x.now.value = P), (x.pix.value = V));
    }
  );
}
function N(o, i) {
  const { T: r } = o,
    g = new r.PlaneGeometry(1, 1),
    n = () => new r.Vector3(),
    m = J(r, i),
    x = K(r, i),
    A = [0.226, 0.973, 0.791],
    y = [1, 0.643, 0.201],
    b = [0.176, 0.691, 1],
    P = [0.758, 0.69, 1],
    V = Array.from({ length: 12 }, n),
    S = [n(), n()],
    B = V.map((a, s) => {
      const t = new r.ShaderMaterial({
          side: r.DoubleSide,
          vertexShader: I,
          uniforms: {
            playingCards: { value: (0, U.cards)() },
            value: { value: s },
            age: { value: 0 },
          },
          fragmentShader: `varying vec2 v; uniform float value,age;
    ${U.paperGLSL}
    void main(){
      vec4 c=paper(v,gl_FrontFacing?value:52.);
      if(c.a<.45)discard;
      float k=abs(.77*v.x+.29*v.y-fract(age)*1.75+.31);
      gl_FragColor=vec4(c.rgb+vec3(1.,.92,.66)*.57*exp(-k*k*91.),1.);
    }`,
        }),
        l = new r.Mesh(g, t);
      return ((l.name = '星牌 ' + s), i.add(l), l);
    }),
    O = S.map(() => {
      const a = new r.Mesh(
        g,
        new r.ShaderMaterial({
          ...q,
          vertexShader: I,
          uniforms: { age: { value: 0 }, gain: { value: 0 } },
          fragmentShader: `varying vec2 v;uniform float age,gain;
     void main(){
       vec2 uv=(v-.5)*2.;float d=length(uv);float a=atan(uv.y,uv.x)+age*11.;
       float b=abs(d-.48-.029*sin(a*6.)),k=exp(-b*b*2063.);
       float j=abs(d-.414*.5-.11*abs(sin(3.*a)));
       float node=pow(abs(cos(a*3.)),25.)*exp(-d*2.);
       float fire=.36*exp(-d*d*4.11)+.89*k+.87*exp(-j*j*3791.)+1.2*node;
       gl_FragColor=vec4(.256+.41*k,.738+.16*k,1.,fire*gain);
     }`,
        })
      );
      return ((a.renderOrder = 32), i.add(a), a);
    }),
    E = new r.Quaternion(),
    z = new r.Euler();
  function h(a, s, t) {
    const l = _(0.771 + (a % 4) * 0.018, 0.99, s),
      f = _(0.411 + 0.012 * (a % 3), 0.644 + 0.021 * (a % 4), s),
      d = (a * H) / 12 + 6.18 * s + 0.56 * f,
      c = 1.72 + 0.14 * p(a * 5) + 0.12 * w(3 * d + 0.17) + 1.44 * l;
    (t.set(
      c * w(d),
      -c * 0.57 * p(d) + 0.17 * w(a) - 0.86 * l,
      1.31 + 0.37 * w(d) - 0.74 * p(d) + 0.146 * w(2 * d + a) + l * 1.82 * p(a + 1.6)
    ),
      t.lerp(V[a], 1 - f),
      (t.z += p(G * f) * (0.735 + 0.115 * p(3 * a))),
      (t.x += p(G * f) * _(0.51, 0.68, s) * 0.456 * w(d)),
      (t.x += w(d) * p(G * f) * 0.56));
  }
  return (a, s, t, l, f, d) => {
    const c = a.id;
    if ((x(c, t, o.renderer.domElement.height), !c && t < 0.51))
      for (let e = 0; e < 12; e++)
        (t < 0.411 + 0.012 * (e % 3) || V[e].lengthSq() === 0) &&
          V[e].copy(a.weapons[e % 3].release());
    for (let e = 0; e < 12; e++) {
      const v = B[e],
        u = _(0.411 + 0.012 * (e % 3), 0.644 + 0.021 * (e % 4), t);
      if (((v.visible = !c && u > 0.002), !v.visible)) continue;
      (h(e, t, v.position),
        (v.material.uniforms.value.value = (0, U.cardAt)(l + e)),
        (v.material.uniforms.age.value = 3.721 * t + e * 0.27));
      const C = e % 4 === 0 ? 0.313 * p(14 * t + 0.71 * e) : e * 1.151 + t * (5.1 + (e % 3) * 2);
      v.quaternion
        .copy(s.quaternion)
        .multiply(
          E.setFromEuler(z.set(0.247 * w(t * 11 + e), C, 0.469 * p(t * 8 + 3 * e) - 0.14, 'ZXY'))
        );
      const M = (0.071 + 0.203 * u + 0.038 * w(e * 1.93 + t * 11)) * _(0, 0.113, u);
      (v.scale.set(0.7 * M, M, M),
        m.brush(
          s,
          (k, F) => h(e, t - (1 - k) * 0.142, F),
          0.071 + 0.027 * d,
          e % 2 ? A : y,
          0.947 * _(0.045, 0.71, u)
        ));
    }
    if (!c && t > 0.452) for (const e of a.weapons) e.grip.visible = !1;
    for (let e = 0; e < 2; e++) {
      const v = O[e];
      if (((v.visible = !!c), c)) {
        const u = a.fists[e];
        (S[e].copy(u.tip).multiplyScalar(0.67),
          u.grip.localToWorld(S[e]),
          v.position.copy(S[e]),
          v.quaternion.copy(s.quaternion),
          v.translateZ(0.081),
          v.scale.setScalar(0.272 + 0.312 * f + 0.173 * d),
          (v.material.uniforms.age.value = t),
          (v.material.uniforms.gain.value = 0.579 * _(0.075, 0.503, t)));
        const C = e === 0 ? -1 : 1;
        m.brush(
          s,
          (M, k) => {
            const F = 1 - M,
              D = p(F * G * 0.92);
            (k.copy(S[e]),
              (k.x += C * D * (0.206 + f * 1.054) * (0.86 + 0.187 * w(t * 17 + e))),
              (k.y += 0.51 * F - 0.21 * D),
              (k.z += F * (2.32 * d - 0.57 * f) + 0.742 * p(F * 4.45) * (0.19 + f)));
          },
          0.038 + 0.132 * f + 0.088 * d,
          e ? b : P,
          0.706 * _(0.05, 0.404, t)
        );
      }
      for (let u = 0; u < 2; u++)
        m.brush(
          s,
          (C, M) => {
            const k = C * (c ? 4.62 : 3.56) + t * (c ? 6.13 : 4.271) + G * e + 0.074 * u,
              F = (0.68 + C * 1.37 + f * 0.29) * (1 + 0.46 * d),
              D = -p(k) * F * 0.776;
            (M.set(
              w(k) * F,
              D,
              (c ? 0.17 : 0.08) + C * (c ? 1.58 : 0.73) + 0.22 * p(2 * k + 0.51 * e) + u * 0.068
            ),
              c && ((M.z += e ? -0.43 * D : 0.56 * D), (M.z -= 0.56 * d)));
          },
          (u ? 0.021 : c ? 0.142 : 0.081) * (1 + 0.29 * d),
          c ? (u ? P : b) : u ? A : y,
          0.86 * f
        );
    }
    m.flush();
  };
}

export { N as cascade };
