import * as __dep_0 from '@/engine/characters/guardian.js';
import * as __dep_1 from '@/engine/world/stoneworks.js';
import * as __dep_2 from '@/engine/characters/loom.js';
import { getAssetUrl } from '@/config/assets.js';

var _ = __dep_0,
  a = __dep_1,
  R = __dep_2;
const { PI: h, sin: oo, cos: eo, atan2: B, hypot: E } = Math,
  D = { x: -25.413, y: 1.763, z: 3.179 };
async function H(i) {
  const { T: o, sc: s, U: d, cam: r } = i,
    { x: p, y: l, z: u } = D,
    C = (0, a.masonry)(i, () => 0.57),
    { board: t, local: M, sign: y, rod: F, star: G, flush: O } = C;
  M(p, l, 2.365, h * 0.5);
  const T = 9126710,
    V = 4203320;
  for (let e of [-1, 1])
    for (let x of [-1, 1])
      (t(0.565 * e, 0.243 * x, 0, 0.153, 0.141, 0.14, 5450792),
        t(0.568 * e, 0.243 * x, 0.029, 0.154, 0.143, 0.024, a.brass));
  (t(0, 0, 0.101, 1.278, 0.655, 0.55, T), t(0, 0, 0.096, 1.335, 0.697, 0.078, 5776433));
  for (let e = 0; e < 4; e++)
    t(0, -0.336, 0.194 + e * 0.103, 1.272, 0.036, 0.095, e % 2 ? 9521460 : 8404785);
  t(0, 0, 0.594, 1.339, 0.729, 0.061, 12088137);
  for (let e of [-1, 1]) {
    t(e * 0.519, -0.004, 0.124, 0.081, 0.746, 0.553, 5845027);
    for (let x of [0, 1, 2]) y(e * 0.519, -0.38, 0.164 + x * 0.213, 0.054, 0.036, a.gilt);
    t(e * 0.506, -0.011, 0.642, 0.102, 0.735, 0.042, a.brass);
  }
  (t(0, -0.385, 0.452, 0.207, 0.041, 0.183, 3481385),
    G(0, -0.409, 0.546, 0.077, 16764534, 4),
    t(0, 0, 0.67, 1.211, 0.682, 0.13, V),
    t(0, 0, 0.739, 1.212, 0.684, 0.022, 14062686),
    t(0, 0, 0.782, 1.178, 0.657, 0.032, 7419445));
  const v = await new o.TextureLoader().loadAsync(getAssetUrl('drawing.jpg'));
  v.anisotropy = 8;
  const n = 0.835,
    g = (n * v.image.width) / v.image.height;
  let S = -25.855,
    z = 2.819,
    j = 4.143;
  (M(S, z, j, h * 0.5),
    t(0, 0, -n * 0.5 - 0.095, g + 0.194, 0.054, n + 0.19, 6435118),
    y(0, -0.033, -n * 0.5 - 0.076, g + 0.152, n + 0.152, a.gilt),
    y(0, -0.037, -n * 0.5 - 0.057, g + 0.114, n + 0.114, a.cream));
  for (let e of [-1, 1])
    (F([e * 0.362, 0.006, 0.407], [0, 0, 0.633], 0.012, 12290660, 6),
      t(e * (g * 0.5 + 0.06), -0.046, -n * 0.5 - 0.061, 0.049, 0.022, 0.052, a.brass));
  O('暗灵的窗台 · 你画的第一张原稿');
  const b = new o.Mesh(
    new o.PlaneGeometry(g, n),
    new o.ShaderMaterial({
      side: o.DoubleSide,
      uniforms: { page: { value: v }, dark: d.dark, dusk: d.dusk, doom: d.doom },
      vertexShader:
        'varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:
        'uniform sampler2D page;uniform float dark,dusk,doom;varying vec2 p;void main(){vec3 b=texture2D(page,p).rgb;b*=mix(vec3(.98,.989,1.),vec3(1.,.904,.794),dusk);b*=1.-.111*dark-.119*doom;gl_FragColor=vec4(b,1.);}',
    })
  );
  (b.position.set(S + 0.04, z, j), b.rotation.set(h / 2, 0, h / 2, 'ZXY'), s.add(b));
  const c = (0, _.guardian)(i, s);
  (c.root.position.set(p, l, u), c.root.scale.setScalar(1.34), (c.root.rotation.z = 1.289));
  const f = new o.Mesh(
    new o.PlaneGeometry(0.676, 0.744),
    new o.ShaderMaterial({
      transparent: !0,
      depthWrite: !1,
      vertexShader:
        'varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:
        'varying vec2 p;void main(){gl_FragColor=vec4(.061,.016,.081,.718*(1.-smoothstep(.142,.435,length(p))));}',
    })
  );
  (s.add(f), f.position.set(p - 0.03, l, u + 0.003), (f.renderOrder = 19));
  const m = { hello: 0, greet: 0, look: 0 };
  function A(e) {
    const w = E(r.position.x - p, r.position.y - l, r.position.z - u) < 35 && r.position.x > -29;
    if (((c.root.visible = w), (f.visible = w), !w)) return;
    let P = m.center || r.position,
      I = B(P.x - p, -(P.y - l)) - 1.289,
      L = m.greet;
    c.action(e, I + 1.192 * (m.gaze || 0), L, -2.199 * (m.gaze || 0));
  }
  return { state: m, cat: c, update: A };
}

export { D as POS, H as keepsake };
