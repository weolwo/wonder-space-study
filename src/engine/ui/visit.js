import * as __dep_0 from '@/engine/ui/keepsake.js';
import * as __dep_1 from '@/engine/characters/loom.js';

var c = __dep_0,
  l = __dep_1;
const { sin: z, cos: I, PI: E, atan2: A, hypot: L, max: F, min: H } = Math,
  h = (e, t) => A(z(t - e), I(t - e));
function B(e, t, r) {
  const { cam: s } = e,
    a = e.keepsake.state;
  let o = -1,
    u = -1,
    f = !1,
    m = !1;
  const p = r.querySelector('[data-cmd=hello]');
  function y() {
    (r.removeAttribute('data-postcard'),
      r.removeAttribute('data-cat'),
      (a.greet = 0),
      (a.center = null),
      (a.pose = 0),
      (a.gaze = 0),
      (o = -1),
      (f = !1),
      (u = -1));
  }
  function x() {
    if (k()) {
      ((o = 0), (u = -1), r.removeAttribute('data-cat'));
      for (let n of t.party) ((n.to = A(c.POS.x - n.x, -(c.POS.y - n.y))), (n.from = n.yaw));
    }
  }
  function k() {
    let n = t.party[t.state.leader];
    return n.x > -25.58 && L(n.x - c.POS.x, n.y - c.POS.y) < 3.526 && n.v < 0.82;
  }
  function O(n) {
    let d = t.party[t.state.leader],
      b = k();
    if (o < 0) {
      let i = b && Math.abs(h(t.camera.angle, A(c.POS.x - d.x, -(c.POS.y - d.y)))) < 1.26;
      return (
        f !== i &&
          ((f = i),
          r.toggleAttribute('data-cat', i),
          p.setAttribute('aria-label', i ? '向暗灵挥手（G）' : '挥手（G）'),
          (p.title = p.getAttribute('aria-label'))),
        (a.center = b ? d : null),
        i && u < 0 && (u = 0),
        i || (u = -1),
        u >= 0 && (u += n),
        u > 0.66 && !m && t.state.place === '暗灵猫舍' ? ((m = !0), 'hint') : void 0
      );
    }
    if (((o += n), o >= 6.041 || !b)) {
      y();
      return;
    }
    let v = (0, l.smooth)(0, 0.544, o);
    for (let i of t.party)
      ((i.yaw = i.from + h(i.from, i.to) * v), (i.look = (0, l.mix)(i.look, -0.024, v)));
    ((a.center = d),
      (a.greet = (0, l.smooth)(0.787, 1.355, o) * (0, l.smooth)(2.943, 2.412, o)),
      (a.gaze = (0, l.smooth)(2.272, 3.253, o) * (0, l.smooth)(5.985, 5.354, o)),
      o > 0.713 && (r.toggleAttribute('data-postcard', !0), e.pair.hide(), M(e, o)));
  }
  return { tick: O, start: x, stop: y, busy: () => o >= 0 };
}
function M(e, t) {
  const { cam: r } = e,
    s = (0, l.smooth)(2.26, 4.58, t),
    a = (0, l.smooth)(1.26, 0.523, r.aspect),
    o = (0, l.smooth)(0.554, 6.583, t),
    u = c.POS.x + 1.248 + 0.428 * a - 0.227 * o + 1.138 * s,
    f = c.POS.y - 0.327 + 0.28 * o + 0.025 * s,
    m = c.POS.z + 0.549 + 0.029 * z(t * 0.48) + 0.371 * s,
    p = c.POS.x - 0.158 * s,
    y = c.POS.y + 0.035 + (0.626 - 0.087 * a) * s,
    x = c.POS.z + 0.352 + 0.329 * s + 0.01 * o;
  (r.up.set(0, 0, 1),
    r.position.set(u, f, m),
    r.lookAt(p, y, x),
    (r.fov = 38.3 + a * 14.92 + (0.158 + 0.842 * a) * 26.5 * s),
    r.updateProjectionMatrix(),
    e.U.trailLook.value.set(p, y, x),
    (e.U.trailOn.value = 1));
}

export { B as greetings, M as portrait };
