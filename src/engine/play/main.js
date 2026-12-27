import * as __dep_0 from 'three';
import * as __dep_1 from '@/engine/world/waves.js';
import * as __dep_2 from '@/engine/world/stoneSteps.js';
import * as __dep_3 from '@/engine/world/enhanceCity.js';
import * as __dep_4 from '@/engine/world/vault.js';
import * as __dep_5 from '@/engine/world/shop.js';
import * as __dep_6 from '@/engine/characters/sisters.js';
import * as __dep_7 from '@/engine/ui/keepsake.js';
import * as __dep_8 from '@/engine/world/district.js';
import * as __dep_9 from '@/engine/camera/lens.js';
import * as __dep_10 from '@/engine/camera/blueprint.js';
import * as __dep_11 from '@/engine/world/fx.js';
import * as __dep_12 from '@/engine/world/valley.js';
import * as __dep_13 from '@/engine/world/riverside.js';
import * as __dep_14 from '@/engine/ui/ui.js';
import * as __dep_15 from '@/engine/world/shots.js';
import * as __dep_16 from '@/engine/world/paint.js';
import { getAssetUrl, installAssetPack } from '@/config/assets.js';

var w = __dep_1,
  Z = __dep_2,
  J = __dep_3,
  K = __dep_4,
  X = __dep_5,
  $ = __dep_6,
  ee = __dep_7,
  te = __dep_8,
  re = __dep_9,
  ae = __dep_10,
  oe = __dep_11,
  r = __dep_0,
  h = __dep_12,
  ie = __dep_13,
  ne = __dep_14,
  z = __dep_15,
  f = __dep_16;

export async function bootEngine({ canvas, onError } = {}) {
  installAssetPack();
  const G = new URLSearchParams(location.search),
    d = G.has('render'),
    O = +G.get('w') || 1600,
    we = Math.round((O * 9) / 16),
    P = canvas || document.querySelector('canvas'),
    u = new r.WebGLRenderer({
      canvas: P,
      antialias: !1,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: d,
      alpha: !1,
    });
  u.userData = {};
  const x = window.guijieGraphics;
  x.detect(u);
  const c = new r.Scene(),
    s = new r.PerspectiveCamera(52, 16 / 9, 0.097, 13e3),
    p = s.clone(),
    I = new r.Vector3(0, 0, 1),
    m = (...t) => new r.Vector3(...t);
  (r.Object3D.DEFAULT_UP.set(0, 0, 1), s.up.copy(I), p.up.set(0, 0, -1));
  const N = new r.WebGLRenderTarget(d ? 1064 : 650, d ? 600 : 366, { depthBuffer: !0 }),
    V = new r.WebGLRenderTarget(960, 540, { depthBuffer: !0 }),
    i = Object.fromEntries(
      Object.entries({
        keel: new r.Vector4(1e4, 0, 0, 0),
        keelSpeed: 0,
        ...(0, w.uniformData)(r),
        swimmerA: new r.Vector4(1e4, 0, 0, 0),
        swimmerB: new r.Vector4(1e4, 0, 0, 0),
        trailOn: 0,
        trailLook: m(),
        wetMap: null,
        wetMat: new r.Matrix4(),
        wetLevel: 0,
        castMat: new r.Matrix4(),
        castMap: null,
        castOn: 0,
        steps: [m(), m(), m(), m()],
        tick: 0,
        dusk: 0,
        dark: 0,
        doom: 0,
        breakage: 0,
        baseSky: null,
        warmSky: null,
        badSky: null,
        stoneTex: null,
        wood: null,
        mirTex: V.texture,
        noiseTex: null,
        sunVec: m(-0.51, -0.46, 0.73).normalize(),
        mirrorMat: new r.Matrix4(),
        lightMat: new r.Matrix4(),
        depthTex: null,
        valleyDepth: null,
        valleyMat: new r.Matrix4(),
        campos: m(0, 0, 0),
        rightV: m(1, 0, 0),
        flash: 0,
        oversea: 0,
      }).map(([t, e]) => [t, { value: e }])
    ),
    q = (0, oe.develop)(r, u, d, i),
    he = new r.TextureLoader();
  async function ve(t) {
    let e = t + '.png',
      a = getAssetUrl(e),
      o = await he.loadAsync(a);
    if (((o.anisotropy = 4), t === 'rock')) {
      ((o.wrapS = o.wrapT = r.MirroredRepeatWrapping), (i.stoneTex.value = o));
      return;
    }
    i[
      t === 'sky' ? 'baseSky' : t === 'gold' ? 'warmSky' : t === 'trees' ? 'wood' : 'badSky'
    ].value = o;
  }
  let D = 831273;
  function _() {
    return ((D = (Math.imul(D, 1664525) + 1013904223) >>> 0), D / 4294967296);
  }
  function ge() {
    let t = 256,
      e = new Uint8Array(t * t * 4);
    for (let o = 0; o < e.length; o++) e[o] = _() * 256;
    let a = new r.DataTexture(e, t, t, r.RGBAFormat);
    ((a.magFilter = r.LinearFilter),
      (a.minFilter = r.LinearMipmapLinearFilter),
      (a.wrapS = a.wrapT = r.RepeatWrapping),
      (a.generateMipmaps = !0),
      (a.needsUpdate = !0),
      (i.noiseTex.value = a));
  }
  function b(t, e = f.commonV, a = {}) {
    return new r.ShaderMaterial({
      vertexShader: e,
      fragmentShader: f.common + t,
      uniforms: i,
      side: r.DoubleSide,
      ...a,
    });
  }
  function k(t, e) {
    const a = new r.Mesh(t, e);
    return (c.add(a), a);
  }
  function E(t, e, a, o = !1) {
    let n = new r.BufferGeometry();
    return (
      n.setAttribute('position', new r.Float32BufferAttribute(t, 3)),
      e && n.setAttribute('pig', new r.Uint8BufferAttribute(e, 4, !0)),
      a && n.setIndex(a),
      o && n.computeVertexNormals(),
      n
    );
  }
  const H = b(f.surface);
  async function ye() {
    const t = await fetch(getAssetUrl('port.gz'));
    const __buf = await t.arrayBuffer();
    const __u8 = new Uint8Array(__buf);
    const e =
        __u8[0] === 0x1f && __u8[1] === 0x8b
          ? await new Response(
              new Blob([__buf]).stream().pipeThrough(new DecompressionStream('gzip'))
            ).arrayBuffer()
          : __buf,
      a = new Uint32Array(e, 0, 1)[0],
      o = new Int16Array(e, 4, a * 3),
      n = new Uint8Array(e, 4 + a * 6),
      l = Float32Array.from(o, (T) => T / 96),
      g = k(E(l, n, null, !0), H);
    g.name = '海港城';
  }
  let Q, Me;
  function xe() {
    const t = !d && x.light ? 2048 : 4096,
      e = new r.OrthographicCamera(-337, 337, 337, -337, 100, 2600);
    (e.position
      .copy(i.sunVec.value)
      .multiplyScalar(1400)
      .add(m(0, 115, 0)),
      e.lookAt(0, 115, 0),
      e.updateMatrixWorld(),
      (Me = e));
    const a = new r.DepthTexture(t, t);
    ((Q = new r.WebGLRenderTarget(t, t, { depthTexture: a, depthBuffer: !0 })),
      (i.depthTex.value = a),
      i.lightMat.value.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse));
    const o = new r.MeshDepthMaterial({ side: r.DoubleSide });
    c.overrideMaterial = o;
    const n = c.getObjectByName('canopy');
    n.visible = !1;
    const l = c.getObjectByName('海港榆树林');
    if (
      (l && (l.visible = !1),
      u.setRenderTarget(Q),
      u.render(c, e),
      (c.overrideMaterial = null),
      o.dispose(),
      l)
    ) {
      const F = l.material,
        U = new r.ShaderMaterial({
          side: r.DoubleSide,
          vertexShader: F.vertexShader,
          fragmentShader:
            'uniform sampler2D wood;varying vec2 UV;void main(){if(texture2D(wood,UV).a<.44)discard;gl_FragColor=vec4(1.);}',
          uniforms: i,
        });
      ((u.autoClear = !1),
        (l.material = U),
        (l.visible = !0),
        i.rightV.value.set(0.675, -0.736, 0),
        e.layers.set(4),
        u.render(c, e),
        e.layers.set(0),
        (l.visible = !1),
        (l.material = F),
        U.dispose(),
        (u.autoClear = !0));
    }
    (u.setRenderTarget(null), (n.visible = !0), l && (l.visible = !0));
    const g = new r.DepthTexture(t, t),
      T = new r.WebGLRenderTarget(t, t, { depthTexture: g, depthBuffer: !0 }),
      y = new r.OrthographicCamera(-488, 488, 488, -488, 120, 2660);
    (y.position
      .copy(i.sunVec.value)
      .multiplyScalar(1400)
      .add(m(-329, -1540, 0)),
      y.lookAt(-329, -1540, 0),
      y.updateMatrixWorld());
    const B = n.material,
      se = new r.ShaderMaterial({
        side: r.DoubleSide,
        vertexShader: B.vertexShader,
        fragmentShader:
          'uniform sampler2D wood;varying vec2 UV;void main(){if(texture2D(wood,UV).a<.45)discard;gl_FragColor=vec4(1.);}',
        uniforms: i,
      });
    ((n.material = se),
      i.rightV.value.set(0.75, -0.68, 0),
      u.setRenderTarget(T),
      u.render(c, y),
      u.setRenderTarget(null),
      (n.material = B),
      (i.valleyDepth.value = g),
      i.valleyMat.value.multiplyMatrices(y.projectionMatrix, y.matrixWorldInverse));
  }
  let S,
    v,
    W,
    De = !0,
    We = 0,
    Re = !1;
  function Y(t, e) {
    (u.setSize(t, e, !1),
      (s.aspect = t / e),
      s.updateProjectionMatrix(),
      V.setSize(
        Math.round(t * (d ? 0.82 : x.light ? 0.264 : 0.5)),
        Math.round(e * (d ? 0.82 : x.light ? 0.264 : 0.5))
      ));
  }
  const M = (t, e, a) => {
      let o = r.MathUtils.clamp((a - t) / (e - t), 0, 1);
      return o * o * (3 - 2 * o);
    },
    R = (t) => Math.exp(-t * t);
  function be(t, e = t, a = 0) {
    ((i.tick.value = t),
      (i.dusk.value = M(19.7, 26.35, e)),
      (i.dark.value = M(28, 33.6, e)),
      (i.doom.value = M(34.03, 36.3, e)),
      (i.breakage.value = M(37.5, 39.7, e)),
      (i.flash.value =
        0.8 * R((e - 38.01) * 15) + 0.43 * R((e - 38.28) * 20) + 0.5 * R((e - 39.12) * 14)));
  }
  let A = null;
  function L(t, e = t, a = 0) {
    (be(t, e, a),
      s.updateMatrixWorld(),
      A && A(t, e),
      i.campos.value.copy(s.position),
      i.rightV.value.setFromMatrixColumn(s.matrixWorld, 0),
      (i.rightV.value.z = 0),
      i.rightV.value.normalize(),
      W && W(a === 4 ? t - 2.16 * M(7, 16, t) * (1 - M(19, 26, t)) : t));
    const o = m(0, 0, -1).applyQuaternion(s.quaternion),
      n = m(0, 1, 0).applyQuaternion(s.quaternion);
    if (
      (p.position.copy(s.position),
      (p.position.z *= -1),
      (n.z *= -1),
      (o.z *= -1),
      p.up.copy(n),
      p.lookAt(o.add(p.position)),
      p.projectionMatrix.copy(s.projectionMatrix),
      p.updateMatrixWorld(),
      i.mirrorMat.value.multiplyMatrices(p.projectionMatrix, p.matrixWorldInverse),
      (i.oversea.value = 1),
      (S.visible = !1),
      u.setRenderTarget(V),
      u.render(c, p),
      (i.wetLevel.value = 0),
      (d || !x.light) &&
        i.dark.value > 0.015 &&
        v &&
        s.position.y > -73 &&
        s.position.y < 94 &&
        Math.abs(s.position.x) < 97 &&
        s.position.z > 2.41 &&
        s.position.z < 43)
    ) {
      let l =
        s.position.z > 8.28 && Math.abs(s.position.y - 16) < 10 && Math.abs(s.position.x) < 24.1
          ? 8.17708
          : 2.36458;
      ((i.wetLevel.value = -l),
        (i.wetMap.value = null),
        (p.position.z += l * 2),
        p.updateMatrixWorld(),
        i.wetMat.value.multiplyMatrices(p.projectionMatrix, p.matrixWorldInverse),
        u.setRenderTarget(N),
        u.render(c, p),
        (i.wetLevel.value = l),
        (i.wetMap.value = N.texture));
    }
    ((i.oversea.value = 0), (S.visible = !0), q(c, s));
  }
  function j(t, e = 0) {
    const { p: a, a: o, fov: n, tilt: l = 0, climate: g = t } = (0, z.route)(t, e);
    (s.position.set(...a),
      s.up.copy(I),
      s.lookAt(...o),
      s.rotateZ(l),
      (s.fov = n),
      s.updateProjectionMatrix(),
      L(t, g, e));
  }
  async function ke() {
    (Y(d ? O : innerWidth, d ? we : innerHeight), ge());
    const t = Promise.all(['sky', 'gold', 'storm', 'trees', 'rock'].map(ve));
    await ye();
    const e = {
      present: q,
      T: r,
      sc: c,
      add: k,
      mat: b,
      U: i,
      raw: E,
      matte: H,
      rnd: _,
      cam: s,
      paint: j,
      show: L,
      targets: Y,
      renderer: u,
      terrain: h.terrain,
      river: h.river,
      view: P,
      route: z.route,
      capture: d,
    };
    ((0, h.makeLand)(e),
      await t,
      (0, h.makePlants)(e),
      (e.district = await (0, te.dressCity)(e)),
      (e.detail = (0, J.enhanceCity)(e)),
      (0, Z.stoneSteps)(e),
      xe(),
      (v = k(new r.SphereGeometry(7500, 64, 36), b(f.skyShader, f.commonV, { depthWrite: !1 }))),
      (v.frustumCulled = !1),
      (v.renderOrder = -100),
      (v.onBeforeRender = (o, n, l) => {
        (v.position.copy(l.position), v.updateMatrixWorld());
      }),
      (S = k((0, w.seaMesh)(r), b((0, w.oceanFragment)(f.ocean), (0, w.oceanVertex)(f.commonV)))),
      (S.renderOrder = 1),
      (W = (0, ie.setDress)(e)),
      (e.pair = await (0, $.createPair)(e)),
      (e.keepsake = await (0, ee.keepsake)(e)));
    const a = L;
    let __disposeUI = null;
    if (
      ((e.show = (o, n = o, l = 0) => {
        (e.district?.update?.(o, n), e.keepsake.update(o), e.pair.shadow(o), a(o, n, l));
      }),
      !d)
    ) {
      ((0, K.vault)(e), (A = (0, X.pane)(e)), (__disposeUI = await (0, ne.attachUI)(e)));
    } else {
      ((window.stage = e), (e.shot = (0, re.showcase)(e)));
      let o;
      ((window.drawFrame = (n, l) => (l === 3 ? (o ??= (0, ae.blueprint)(e))(n) : j(n, l))),
        j(0, 0));
    }
    window.filmReady = !0;
    return {
      stage: e,
      dispose() {
        __disposeUI?.();
        u.dispose();
      },
    };
  }
  try {
    return await ke();
  } catch (t) {
    console.error(t?.stack || t);
    const msg = '加载失败，请重新加载或检查浏览器图形加速。';
    if (onError) onError(msg, t);
    else window.reportGameFailure?.(msg);
    throw t;
  }
}
