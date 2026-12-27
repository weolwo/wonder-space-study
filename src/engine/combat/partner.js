import * as __dep_0 from '@/engine/world/atlas.js';
import * as __dep_1 from '@/engine/world/paths.js';

var r = __dep_0,
  z = __dep_1;
const { sin: F, cos: G, PI: M, max: H, min: J } = Math,
  w = { x: 0, y: 0 };
function K(y, u, m, q) {
  const { party: x, nav: b } = y,
    k = (n, t) => b.clear(n, t, 0.289);
  function g(n, t, s, a, o = 0.08) {
    let i = t;
    if (!k(n, i) && ((i = (0, r.waypoint)(n, i, a, k)), !i)) return w;
    const e = (0, r.dist)(n, i);
    if (e <= 0.001) return w;
    const l = J(s, H(0, (e - (i === t ? o : 0)) * 6.8));
    return { x: ((i.x - n.x) * l) / e, y: ((i.y - n.y) * l) / e };
  }
  function A(n, t) {
    let s = null,
      a = 1 / 0;
    for (const o of u.mobs) {
      if (!o.hp || o.spawn > 0.21 || o.mode === 'return') continue;
      const i = (0, r.dist)(n, o),
        e = (0, r.dist)(t, o);
      if (
        i > 14.8 ||
        e > 12.7 ||
        (!n.id && i > 12.5) ||
        (o.mode !== 'pursuit' && e > 8.2 && u.focus !== o) ||
        !b.clear(n, o, 0.196) ||
        (!b.clear(t, o, 0.14) && e > 4.4)
      )
        continue;
      const l =
        i * 0.54 +
        e * 0.42 -
        (o === u.focus ? 1.4 : 0) -
        (n.id && o.marked > 0 ? 3.1 : 0) -
        (o === n.quarry ? 1.7 : 0) -
        (o.target === t && o.wind ? 1 : 0);
      l < a && ((a = l), (s = o));
    }
    return s;
  }
  function C(n, t, s) {
    const a = (0, r.dir)(s.aim, n);
    let o = a,
      i = 1e6;
    for (let e = 0; e < 12; e++) {
      const l = a + (M / 6) * e,
        d = (0, r.ahead)(n, l, 2.71);
      if (!k(n, d)) continue;
      const c =
        (0, r.dist)(d, t) * 0.33 - (0, r.dist)(d, s.aim) + ((0, r.dist)(d, t) < 1 ? 1.5 : 0);
      c < i && ((o = l), (i = c));
    }
    return o;
  }
  function I(n, t, s) {
    const a = (0, r.dist)(n, t);
    if (a > 17 || n.stranded > 2.1)
      for (const d of [1, -1, 0, 1.7, -1.7]) {
        const c = (0, r.ahead)(t, t.yaw + M + d, 1.72);
        if (!(!b.free(c.x, c.y, 0.37) || !k(t, c))) {
          (Object.assign(n, (0, r.point)(c), {
            vx: 0,
            vy: 0,
            v: 0,
            action: null,
            guide: null,
            stranded: 0,
            yaw: t.yaw,
          }),
            (n.z = (0, z.road)(n.x, n.y, !0)));
          break;
        }
      }
    if (
      ((n.stranded = a > 4 && n.v < 0.22 ? (n.stranded || 0) + s : 0),
      t.v < 0.43 && a < 2.28 && a > 1.04)
    )
      return w;
    if (a > 3.55 && !k(n, t)) return g(n, t, 6.53, s, 0.96);
    const o = G(t.yaw),
      i = F(t.yaw),
      e = (n.x - t.x) * o + (n.y - t.y) * i;
    Math.abs(e) > 0.55 && (n.flank = Math.sign(e));
    const l = n.flank || (n.id ? 1 : -1);
    for (const [d, c] of [
      [l * 1.39, 0.81],
      [-l * 1.39, 0.81],
      [l * 0.74, 1.22],
      [0, 1.51],
    ]) {
      const f = (0, r.ahead)(t, t.yaw, -c);
      if (((f.x += o * d), (f.y += i * d), b.free(f.x, f.y, 0.36) && k(t, f))) {
        const v = (0, r.clamp)(t.v + 2.4 + (a - 2.7) * 1.4, 2.9, 6.74);
        return g(n, f, v, s);
      }
    }
    return g(n, t, 5.9, s, 1.22);
  }
  function P(n, t, s, a) {
    const o = (0, r.dist)(n, t);
    if (!s.dodge && s.iframes <= 0 && !n.action?.strong) {
      const c = u.mobs.find(
        (f) => f.wind > 0.67 && f.wind < 0.92 && (0, r.dist)(f.aim, n) < f.range + 0.22
      );
      if (c) return (q(n, C(n, t, c), !0), w);
    }
    ((n.think = (n.think || 0) - a),
      (n.think <= 0 || !n.quarry?.hp) &&
        ((n.quarry = o < 9.45 ? A(n, t) : null), (n.think = 0.124)));
    const i = n.quarry;
    if (!i || o > 10.25 || (o > 6 && (0, r.dist)(t, i) > 9.3) || i.mode === 'return')
      return ((s.intent = '随行'), I(n, t, a));
    const e = (0, r.dist)(n, i);
    s.intent = n.id ? '追击' : '掩护';
    const l = s.lock <= 0 && u.time > s.thinkAt,
      d = (c) => {
        m(n, c, i, !0) &&
          (s.thinkAt = u.time + (c === 'skill' ? 0.78 : n.action.combo === 2 ? 0.84 : 0.524));
      };
    if (n.id) {
      if (
        (l && s.assistCd <= 0 && ((e > 3.18 && e < 7.9) || (e <= 3.18 && i.marked > 0))
          ? d('skill')
          : l && e < 2.71 && d('basic'),
        e > 1.53 && !n.action?.slide)
      ) {
        const c = (0, r.ahead)(i, (0, r.dir)(i, n), 1.149),
          f = (0, r.dir)(i, n) + (n.flank || 1) * 0.5,
          v = (0, r.ahead)(i, f, 1.152);
        return g(n, k(n, v) && (0, r.dist)(t, v) > 1.03 ? v : c, 4.73, a);
      }
    } else if (
      (e < 11.85 && l && d(s.assistCd <= 0 && i.marked <= 0 ? 'skill' : 'basic'), e < 3.45)
    )
      for (let c of [0, 0.91, -0.91]) {
        const f = (0, r.ahead)(n, (0, r.dir)(i, n) + c, 1.78);
        if ((0, r.dist)(f, t) < 7.8 && k(n, f)) return g(n, f, 3.08, a);
      }
    else if (e > 7.88 || o > 7.3) return g(n, t, 4.15, a, 1.78);
    return (n.action || (n.face = (0, r.dir)(n, i)), w);
  }
  return (n, t, s) => {
    const a = u.heroes[n.id];
    if (((n.face = null), n.downed)) return w;
    const o = P(n, t, a, s),
      i = (0, r.dist)(n, t);
    if (i < 0.96 && i > 0.001) {
      const e = ((0.96 - i) * 9) / i;
      return { x: o.x + (n.x - t.x) * e, y: o.y + (n.y - t.y) * e };
    }
    return o;
  };
}

export { K as createPartner };
