import * as __dep_0 from '@/engine/combat/constellation.js';
import * as __dep_1 from '@/engine/combat/cascade.js';
import * as __dep_2 from '@/engine/combat/curtain.js';

var S = __dep_0,
  N = __dep_1,
  Q = __dep_2;
const { atan2: fe, PI: ve, max: W, min: J, sin: K, cos: O } = Math,
  k = (r, i, d) => {
    const p = W(0, J(1, (d - r) / (i - r)));
    return p * p * (3 - 2 * p);
  },
  V = 0.068;
function me(r, i, d, p) {
  const { T: h, U: c } = r,
    f = r.cam.clone(),
    b = new h.Scene(),
    R = (0, S.skyStage)(r, b),
    _ = (0, S.seals)(h, b),
    $ = (0, N.cascade)(r, b),
    w = (0, Q.aperture)(r),
    M = () => new h.Vector3(),
    Y = M(),
    j = M(),
    z = M(),
    A = M(),
    T = M(),
    U = M();
  let x = null;
  const C = ['tick', 'dark', 'dusk', 'doom', 'flash', 'castOn', 'wetLevel', 'oversea'],
    X = [],
    ee = (e, o, n) => ({
      ...e,
      id: o,
      visible: n,
      x: 0,
      y: 0,
      z: 0,
      ground: null,
      yaw: 0,
      v: 0,
      vx: 0,
      vy: 0,
      wait: 0,
      cycle: 0.19 + o * 0.14,
      lift: 0,
      look: 0,
      nod: 0,
      tilt: 0,
      air: 0,
      bend: 0,
      hold: 0,
      tailSide: o ? 1 : -1,
      resolve: 1,
      breeze: 0.77,
      cutIn: !0,
      showcase: 1,
      combat: !0,
      downed: !1,
      stillWeight: 0,
      salute: 0,
      wave: 0,
      face: null,
      quarry: null,
      action: null,
      feet: null,
      guide: null,
    });
  function te(e, o) {
    if (d.reduced) return !1;
    const n = e.id;
    w.stop();
    const a = i.party.map((g, m) => ee(g, m, m === n)),
      t = (a[n].action = {
        kind: o.kind,
        angle: 0,
        duration: o.duration,
        release: o.release,
        firstCard: o.firstCard || 0,
        progress: 0,
        elapsed: 0,
        sent: !1,
      });
    return (
      (x = { p: e, a: o, id: n, action: t, preview: a, previous: -1 }),
      (p.cinema = { id: n, elapsed: 0, duration: n ? 1.47 : 1.65, progress: 0 }),
      d.curtain(!0),
      d.sound('drawMoon', n),
      !0
    );
  }
  function q() {
    (x && d.curtain(!1), w.stop(), (p.cinema = x = null));
  }
  function oe(e) {
    const o = p.cinema;
    if (!o) return (w.advance(e), !1);
    const { a: n, id: a, p: t } = x;
    if (t.action !== n || p.phase !== 'fight' || p.lead !== a) return (q(), !1);
    o.elapsed += e;
    const g = o.progress;
    if (
      ((o.progress = W(0, J(1, (o.elapsed - V) / (o.duration - V)))),
      o.elapsed < V ? w.hold(a, o.elapsed / V) : w.stop(),
      g < 0.337 && o.progress >= 0.337 && d.sound('openMoon', a),
      g < 0.773 && o.progress >= 0.773 && d.sound('castMoon', a),
      o.progress < 1)
    )
      return !0;
    const m = n.release - 1e-4,
      s = p.heroes[a];
    return (
      (n.elapsed = m),
      (n.progress = m / n.duration),
      n.effect && (n.effect.t = m),
      (s.lock = W(0, s.lock - m)),
      (s.iframes = W(0, s.iframes - m)),
      (t.yaw = n.angle),
      (t.v = t.vx = t.vy = t.look = t.bend = t.coastX = t.coastY = 0),
      (Math.hypot(i.center.x - t.x, i.center.y - t.y) > 1.08 ||
        Math.abs(i.center.z - t.z - 1.1) > 1.22) &&
        i.orbit(0, !0),
      q(),
      w.resume(a),
      d.title(n.kind),
      d.sound(n.kind, n.combo),
      !1
    );
  }
  function ae() {
    if (!p.cinema || p.cinema.elapsed < V) return !1;
    const { id: e, action: o, preview: n } = x,
      a = p.cinema.progress,
      t = r.pair.girls[e],
      g = t.root,
      m = k(0, 0.119, a),
      s = k(0.121, 0.297, a),
      l = k(e ? 0.379 : 0.391, e ? 0.727 : 0.685, a),
      v = k(0.527, 0.81, a),
      u = k(e ? 0.7 : 0.8, 0.986, a),
      Z = e
        ? 0.025 + 0.075 * m + 0.13 * s + 0.042 * l + 0.034 * v + 0.122 * u
        : 0.037 + 0.083 * m + 0.151 * s + 0.051 * l + 0.061 * v + 0.025 * u,
      B = 13.53 + 1.018 * a + 0.39 * v + 0.158 * u;
    ((o.progress = Z),
      (o.elapsed = o.duration * Z),
      x.previous !== a &&
        (i.previewPair(B, n, 1),
        (t.u.blink.value *= 1 - k(0.188, 0.279, a)),
        (t.u.eyeLight.value = k(0.217, 0.298, a) * (1 - k(0.484, 0.71, a)) * 0.77),
        (t.u.strikeLight.value.w = 0),
        (t.u.gaze.value.y += 0.085 * s * (1 - l)),
        e &&
          ((t.head.rotation.z += 0.096 * l - 0.137 * u),
          (t.head.rotation.x += 0.069 * u - 0.042 * s),
          (t.u.neckYaw.value = t.head.rotation.z)),
        g.updateWorldMatrix(!0, !0),
        (x.previous = a)),
      t.head.getWorldPosition(Y));
    const D = W(0, 1 - r.cam.aspect / 1.43),
      E = e
        ? 0.671 - 0.556 * s + 0.617 * l - 0.871 * v - 0.33 * u
        : -0.544 + 0.455 * s + 0.643 * l - 0.987 * v + 0.374 * u,
      F = e
        ? 0.041 - 0.071 * s + 0.156 * l - 0.059 * v - 0.533 * u
        : 0.074 - 0.051 * s + 0.125 * l - 0.413 * v + 0.29 * u,
      G = e
        ? 0.072 - 0.112 * s - 0.105 * l + 0.134 * v + 0.095 * u
        : -0.047 + 0.067 * s + 0.078 * l - 0.155 * v + 0.036 * u,
      L = (e ? 1.59 : 1.77) - 0.399 * s + 2.27 * l - 0.192 * v - 0.617 * u;
    let P = e
      ? 0.864 - 0.388 * s + 2.094 * l + 0.071 * v - 0.616 * u
      : 0.891 - 0.442 * s + 2.174 * l + 0.169 * v - 0.407 * u;
    ((P *= 1 + D * (0.315 + (e ? 0.63 : 1.236) * l)),
      e || (P += 0.98 * l * k(0.97, 0.49, r.cam.aspect)));
    const H = D * s * (1 - l);
    ((P += H * (e ? 0.167 : 0.205)),
      j.set(0, 0, (e ? 1.271 : 1.245) + 0.057 * v - (e ? 0.413 : 0.163) * u),
      z.copy(Y),
      (z.z += (e ? 0.03 : 0.012) - 0.034 * m + 0.05 * s),
      (z.x += (e ? -0.08 : 0.086) * (1 - s) + (e ? 0.065 : 0.122) * H),
      z.lerp(j, l),
      (f.aspect = r.cam.aspect),
      f.position.set(L * K(E) * O(F), -L * O(E) * O(F), -L * K(F)).add(z),
      f.up.set(0, 0, 1),
      f.lookAt(z),
      f.rotateZ(G),
      (f.fov = (360 / ve) * fe(P * 0.5, L)),
      f.updateProjectionMatrix(),
      f.updateMatrixWorld(!0),
      R(e, a, f.aspect, G),
      _(e, a, f, l, u),
      $(t, f, a, o.firstCard, l, u));
    const ne = g.parent,
      se = t.u.occlWeight.value;
    for (let y = 0; y < C.length; y++) X[y] = c[C[y]].value;
    (U.copy(c.campos.value), A.copy(c.rightV.value), T.copy(c.sunVec.value));
    try {
      (b.add(g),
        c.campos.value.copy(f.position),
        c.rightV.value.setFromMatrixColumn(f.matrixWorld, 0),
        c.sunVec.value.set(e ? -0.47 : 0.39, -0.67, 0.73).normalize(),
        (c.tick.value = B),
        (c.dark.value = 0.53),
        (c.dusk.value = 0.31),
        (c.doom.value = c.flash.value = c.castOn.value = c.wetLevel.value = c.oversea.value = 0),
        (t.u.occlWeight.value = 0),
        r.present(b, f));
    } finally {
      (ne.add(g), (t.u.occlWeight.value = se));
      for (let y = 0; y < C.length; y++) c[C[y]].value = X[y];
      (c.campos.value.copy(U), c.rightV.value.copy(A), c.sunVec.value.copy(T));
    }
    return !0;
  }
  function re() {
    d.reduced || r.renderer.compile(b, f);
  }
  return { begin: te, advance: oe, draw: ae, cancel: q, warm: re };
}

export { me as createFinale };
