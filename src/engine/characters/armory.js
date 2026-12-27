import * as __dep_0 from '@/engine/characters/loom.js';
import * as __dep_1 from 'three';
import * as __dep_2 from '@/engine/combat/playingCards.js';

var l = __dep_0,
  r = __dep_1,
  o = __dep_2;
const { sin: Y, max: U, exp: $, atan2: j } = Math;
function B({ hand: e, s: a }) {
  return {
    grip: e,
    side: a,
    tip: new r.Vector3(-0.006 * a, -0.018, -0.101),
    base: new r.Vector3(0, 0.012, -0.012),
  };
}
function E(e, a) {
  const w = [0, -1, 1][a],
    s = (0, l.family)(e.arms[1].hand, -0.012 - a * 0.0025, -0.032, -0.102),
    c = o.cardHeight,
    h = 0.015,
    b = new r.PlaneGeometry(o.cardWidth, c);
  b.translate(0, c * 0.5 - h, 0);
  const u = new r.ShaderMaterial({
      side: r.DoubleSide,
      uniforms: {
        playingCards: { value: (0, o.cards)() },
        cardId: { value: o.backId },
        faceId: { value: o.backId },
      },
      vertexShader: `varying vec2 coord;
     void main(){
       coord=uv;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
     }`,
      fragmentShader: `varying vec2 coord;
     uniform float cardId,faceId;
     ${o.paperGLSL}
     void main(){
       // The local -normal becomes the upward side under the wrist.
       vec4 c=paper(coord,gl_FrontFacing?cardId:faceId);
       if(c.a<.37)discard;
       gl_FragColor=vec4(c.rgb,1.);
     }`,
    }),
    m = new r.Mesh(b, u);
  return (
    (m.name = '流光飞牌'),
    m.quaternion.set(0.5, 0.5, -0.5, -0.5),
    s.add(m),
    (s.visible = !1),
    {
      grip: s,
      side: w,
      tip: new r.Vector3(0, 0, -c + h),
      base: new r.Vector3(0, 0, -0.006),
      release() {
        const i = s.localToWorld(new r.Vector3(0, 0, h - c * 0.5)),
          t = new r.Vector3(0, 0, -1).transformDirection(s.matrixWorld);
        return { x: i.x, y: i.y, z: i.z, yaw: j(t.y, t.x) };
      },
      cover() {
        u.uniforms.faceId.value = o.backId;
      },
      show(i) {
        ((u.uniforms.faceId.value = i),
          s.userData.id !== i && ((s.userData.id = i), (s.userData.face = (0, o.label)(i))));
      },
    }
  );
}
function J(e) {
  const a = e.id ? [] : [0, 1, 2].map((t) => E(e, t));
  ((e.weapons = a), e.id && (e.fists = e.arms.map(B)));
  const w = new r.Vector3(1, 0, 0),
    s = new r.Vector3(),
    c = new r.Quaternion(),
    h = new r.Quaternion();
  let b = -10,
    u = 0,
    m = 0,
    i = 0;
  e.equip = (t, x) => {
    const y = t.combat && !t.aboard && !t.swimming && !t.downed && (!t.flying || t.plunging),
      g = t.action,
      n = g?.kind,
      I = g?.progress || 0,
      S = x - b;
    b = x;
    const k = S <= 0 || S > 0.18 ? 1 : 1 - $(-S * 29),
      _ =
        y && (n === 'cut' || n === 'card' || n === 'rush')
          ? (0, l.smooth)(0, 0.132, I) * (0, l.smooth)(0.86, 0.562, I)
          : n === 'moon' || n === 'crown'
            ? 0.92
            : 0;
    e.u.weapon.value.set(y ? _ : 0, y && g?.counter ? 1 : 0, t.swimming ? 1 : 0);
    const D = t.showcase ?? 1;
    if (((e.u.spirit.value = y ? D : 0), e.id)) return;
    if (!y) {
      const p = (!t.combat && !t.swimming && !t.flying && !t.aboard && e.aceWeight) || 0;
      for (const [f, { grip: d, cover: C }] of a.entries())
        (C(),
          (d.visible = !f && p > 0.03),
          d.visible &&
            (d.position.set(-0.016, -0.024, -0.118),
            d.rotation.set(-0.2, 0.03, -0.13, 'ZYX'),
            d.scale.setScalar(0.24 + 0.76 * p)));
      u = m = i = 0;
      return;
    }
    const M = n === 'card' || n === 'deck' || n === 'crown',
      W = M ? g.elapsed - g.release : -1,
      V = (n === 'card' && g.combo === 2) || n === 'deck' || n === 'crown',
      z = V ? 1 : n === 'card' && !g.sent ? 0 : 0.92 + 0.035 * Y(2.46 * x);
    ((u += k * (z - u)),
      M && g.sent && W < 0.065
        ? (m = 0)
        : (m += k * ((n === 'dodge' || n === 'hurt' ? 0.36 : 1) - m)));
    const v = n === 'card' ? (0, l.smooth)(-0.117, -0.034, W) * (0, l.smooth)(0.177, 0.036, W) : 0;
    v > 0 &&
      (e.arms[1].hand.getWorldQuaternion(c),
      s.set(0, 0, 1).applyQuaternion(c.invert()),
      h.identity().slerp(c.setFromUnitVectors(w, s), v));
    const G = M ? (0, l.smooth)(0.015, 0.191, I) * (0, l.smooth)(0.901, 0.463, I) : 0;
    i += k * ((1 - G) * u - i);
    const F = u * (n === 'card' && !V ? 1 - v : 1);
    for (let p = 0; p < a.length; p++) {
      const { grip: f, side: d, show: C } = a[p],
        X = (d ? (0, l.smooth)(0.04, 0.43, F) : 1) * m;
      ((f.visible = X * D > 0.059),
        C((0, o.cardAt)((t.cardCursor || 0) + p)),
        f.rotation.set(
          (-0.143 + 0.354 * i) * (1 - v) + d * 0.548 * F,
          (0.031 - 0.391 * i + 0.014 * Y(x * 2.89 + d)) * (1 - v),
          (-0.115 - 1.66 * i) * (1 - v),
          'ZYX'
        ),
        v > 0 && f.quaternion.premultiply(h),
        f.position.set(-0.016, -0.024, -0.118),
        f.translateX(-0.00135 * (1 - p)),
        f.translateY(d * 0.0045 * F),
        f.scale.setScalar(U(0.025, X * D)));
    }
  };
}

export { J as armory };
