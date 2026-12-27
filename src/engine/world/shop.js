import * as __dep_0 from '@/engine/characters/loom.js';
import * as __dep_1 from '@/engine/world/stoneworks.js';

var X = __dep_0,
  y = __dep_1;
const { sin: ye, cos: be, PI: z, hypot: Me } = Math;
function ce(n) {
  const { T: t, U: l, cam: c, sc: m, renderer: b } = n,
    Y = (0, y.masonry)(n, () => 0.578),
    Z = 5715008,
    U = 14921313,
    { local: _, board: g, rod: q, sign: d, star: D, arc: G, strip: xe, flush: H } = Y,
    M = -25.911,
    T = 2.67132,
    A = 2.853;
  (_(M, T, A, z / 2), g(0, -0.046, 0.111, 2.178, 0.123, 0.414, Z));
  for (let e = 0; e < 2; e++) {
    let r = -0.1 + e * 0.397;
    (g(0, -0.051, 0.18 + r, 2.178, 0.182, 0.045, 7226179),
      d(0, -0.146, 0.193 + r, 2.177, 0.012, y.brass),
      g(0, -0.025, 0.225 + r, 2.179, 0.051, 0.395, 4795705));
    let s = [
      3303793, 11561784, 9974818, 4346229, 9451845, 4748393, 10839104, 5845322, 6370371, 12162896,
    ];
    for (let a = 0; a < 20; a++) {
      let i = a + 3 * e,
        h = a * 0.105 - 0.9975,
        k = 0.281 + 0.0475 * Math.sin(14.77 * i + 6.5),
        ee = s[(a * 37 + e * 12 + Math.round(13.3 * Math.sin(i * 3.43)) + 23) % 10],
        S = -0.095 + 0.023 * Math.sin(32 * a + 0.05 * i);
      g(h, S + 0.022, r + 0.225, 0.099, 0.092, k, ee);
      for (let [te, ae] of [
        [0.016, 0.01],
        [0.047, 0.004],
        [k - 0.04, 0.009],
        [k - 0.026, 0.003],
      ])
        d(h, S - 0.027, r + 0.225 + te, 0.092, ae, U);
      (d(h, S - 0.027, r + 0.225 + k * 0.49, 0.064, 0.044, y.cream),
        d(h, S - 0.028, r + 0.225 + k * 0.494, 0.059, 0.039, 11764292));
    }
  }
  const J = -25.815,
    K = 2.819,
    N = 4.143,
    v = (0.835 * 0.5 * 4) / 3,
    p = 0.835 * 0.5;
  _(J, K, N, z * 0.5);
  for (let e of [-1, 1]) {
    (g(0, -0.005, e * (p + 0.09) - 0.023, (v + 0.114) * 2, 0.074, 0.046, 5320758),
      g(e * (v + 0.09), -0.005, -p - 0.097, 0.046, 0.074, 2 * p + 0.194, 5320758),
      d(0, -0.047, e * (p + 0.067) - 0.005, (v + 0.068) * 2, 0.008, 16372362),
      d(e * (v + 0.064), -0.047, -p - 0.067, 0.008, 2 * p + 0.134, 15840360),
      d(0, -0.0445, e * (p + 0.006) - 0.004, (v + 0.013) * 2, 0.008, 12091979),
      d(e * (v + 0.006), -0.0445, -p - 0.015, 0.009, 2 * p + 0.03, 12091979));
    for (let r of [-1, 1]) {
      let s = e * (v + 0.085),
        a = r * (p + 0.085);
      (D(s, -0.051, a, 0.037, U, 8), G(s, -0.05, a, 0.026, 0.026, 0.004, 8873285, 0, 2 * z, 18));
    }
  }
  for (let [e, r, s] of [
    [-0.923, 0.079, 0.106],
    [-0.798, 0.256, 0.051],
    [0.831, -0.103, 0.073],
  ]) {
    let a = -0.026;
    (q([e, a, 0.633], [e, a, r + s], 0.0036, 11372119, 6),
      G(e, a, r, s, s, 0.007, 16766607),
      D(e, a - 0.003, r, s * 0.91, 15905378, 8),
      q([e, a, r - s], [e, a, r - 1.75 * s], 0.0023, 14192462),
      D(e, a - 0.005, r - 1.877 * s, 0.021, 16764520, 4));
  }
  H('橱窗 · 藏书与星徽');
  const o = new t.PerspectiveCamera(),
    W = new t.Vector3(),
    P = new t.Vector3(),
    C = new t.Vector4(),
    x = new t.Vector4(),
    u = new t.Plane(),
    $ = new t.Vector3(1, 0, 0),
    F = matchMedia('(pointer:coarse)').matches,
    B = new t.WebGLRenderTarget(F ? 320 : 600, F ? 224 : 344, { depthBuffer: !0 }),
    E = new t.Vector3(M, T, 4),
    V = new t.Vector3(),
    j = { value: 0 };
  let L = -10;
  const O = new t.Matrix4(),
    R = {
      dusk: l.dusk,
      dark: l.dark,
      lit: j,
      pane: { value: B.texture },
      m: { value: O },
      beat: { value: 0 },
    },
    Q = new t.ShaderMaterial({
      uniforms: R,
      transparent: !1,
      side: t.DoubleSide,
      vertexShader:
        'varying vec2 st;varying vec4 refl;uniform mat4 m;void main(){st=uv;refl=m*modelMatrix*vec4(position,1.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `
    varying vec4 refl;uniform sampler2D pane;varying vec2 st;uniform float beat,dark,dusk,lit;
    float tr(float v){return 1.-smoothstep(.0,.041,abs(v));}
    void main(){
        vec2 p=refl.xy/refl.w*.5+.5;
        vec3 reflected=texture2D(pane,clamp(p,.001,.999)).rgb;
        vec2 e=st;
        float g=e.x*5.+e.y*.41;
        float h=.44+.5*sin(7.*g)+.5*tr(fract(e.x*7.)-.5);
        vec3 gold=mix(vec3(.612,.238,.157),vec3(1.,.783,.417),.287+.371*h+e.y*.306);
        gold=mix(gold,vec3(.476,.598,.687)+.191*h,1.-dusk);
        gold*=1.-.293*dark;
        vec3 glass=mix(gold,reflected,lit*(.271+.424*smoothstep(.14,.66,e.y)));
        glass+=vec3(.136,.089,.061)*sin(st.x*3.14159);
        glass+=vec3(.121,.074,.051)*smoothstep(.11,.88,st.y)*cos(st.x*10.);
        glass*=.775+.217*smoothstep(.19,.54,e.y);
        gl_FragColor=vec4(glass,1.);
    }
   `,
    }),
    w = new t.Mesh(new t.PlaneGeometry(2.067, 1.824), Q);
  (w.position.set(M, T, A + 1.016), w.rotation.set(z / 2, 0, z / 2, 'ZXY'), m.add(w));
  const f = m.children.find((e) => e.material?.uniforms?.page);
  if (!f) throw Error('Family painting missing');
  return (
    Object.assign(f.material.uniforms, R),
    (f.material.vertexShader = Q.vertexShader.replace(
      'void main(){',
      'varying vec2 p;void main(){p=uv;'
    )),
    (f.material.fragmentShader = `
    varying vec2 st;varying vec4 refl;uniform sampler2D pane,page;uniform float beat,dark,dusk,lit;
    void main(){
      vec2 u=refl.xy/refl.w*.5+.5;
      vec3 img=texture2D(page,st).rgb;
      vec3 sheen=texture2D(pane,clamp(u,.001,.999)).rgb;
      vec2 vignette=pow(abs(st-.5)*2.,vec2(19.));
      float edge=(vignette.x+vignette.y);
      float ray=smoothstep(.09,.23,st.x-.46*st.y)*(1.-smoothstep(.33,.61,st.x-.46*st.y));
      img*=vec3(1.036,.963,.871)*(.971+.029*st.y-.163*edge);
      vec3 base=mix(img,sheen,lit*(.061+.063*(1.-smoothstep(0.,1.,beat))));
      base*=1.-.125*dark;
      base+=vec3(.053,.035,.021)*ray;
      gl_FragColor=vec4(base,1.);
    }
 `.replace('smoothstep(.61,.33,st.x-.46*st.y)', '(1.-smoothstep(.33,.61,st.x-.46*st.y))')),
    (f.material.needsUpdate = !0),
    (e, r) => {
      (c.updateMatrixWorld(), (R.beat.value = n.keepsake.state.gaze || 0));
      const s = c.position.distanceTo(E);
      if (
        (V.copy(E).project(c),
        (j.value = 0),
        s > 12.4 ||
          c.position.x < M + 0.21 ||
          V.z > 1.01 ||
          Math.abs(V.x) > 1.8 ||
          Math.abs(V.y) > 1.8 ||
          b.userData.pane ||
          ((j.value = (0, X.smooth)(12.4, 6.2, s)), Math.abs(e - L) < (F ? 0.051 : 0.027)))
      )
        return;
      L = e;
      const a = M;
      (o.position.copy(c.position),
        (o.position.x = 2 * a - o.position.x),
        c.getWorldDirection(W),
        (W.x *= -1),
        P.set(0, 1, 0).applyQuaternion(c.quaternion),
        (P.x *= -1),
        o.up.copy(P),
        o.lookAt(W.add(o.position)),
        o.updateMatrixWorld(),
        o.projectionMatrix.copy(c.projectionMatrix),
        u.set($, -a - 0.042),
        u.applyMatrix4(o.matrixWorldInverse),
        x.set(u.normal.x, u.normal.y, u.normal.z, u.constant));
      let i = o.projectionMatrix.elements;
      if (
        (C.set(
          (Math.sign(x.x) + i[8]) / i[0],
          (Math.sign(x.y) + i[9]) / i[5],
          -1,
          (1 + i[10]) / i[14]
        ),
        Math.abs(x.dot(C)) < 2e-4)
      ) {
        j.value = 0;
        return;
      }
      (x.multiplyScalar(2 / x.dot(C)),
        (i[2] = x.x),
        (i[6] = x.y),
        (i[10] = x.z + 1),
        (i[14] = x.w),
        O.multiplyMatrices(o.projectionMatrix, o.matrixWorldInverse),
        l.campos.value.copy(o.position),
        l.rightV.value.setFromMatrixColumn(o.matrixWorld, 0),
        (l.rightV.value.z = 0),
        l.rightV.value.normalize(),
        (w.visible = !1),
        (f.visible = !1));
      const h = b.getRenderTarget();
      (b.setRenderTarget(B),
        b.render(m, o),
        b.setRenderTarget(h),
        (w.visible = !0),
        (f.visible = !0));
    }
  );
}

export { ce as pane };
