import * as __dep_0 from '@/engine/world/atlas.js';
import * as __dep_1 from '@/engine/world/paths.js';
import * as __dep_2 from '@/engine/play/wings.js';
import * as __dep_3 from '@/engine/world/coast.js';

var a = __dep_0,
  O = __dep_1,
  ve = __dep_2,
  re = __dep_3;
const { abs: ye, sin: M, cos: b, PI: Ie, min: I, max: o, hypot: E, atan2: se } = Math,
  Le = 15.25;
function Ue(z, u, x, m) {
  const { party: y, nav: H, camera: k, center: j } = u,
    { cam: S, T: $, U: oe } = z,
    L = (0, ve.createSky)(z),
    T = () => y[u.state.leader],
    e = { active: !1, wet: null, distance: 0, rings: 0, gliding: !1 },
    J = new $.Vector3(),
    fe = new $.Vector3(),
    ue = new $.Vector3();
  let K = null,
    W = !1,
    ce = -1,
    ee = 0,
    U = !1,
    v = null,
    N = 0;
  const he = () => e.active;
  function ie(i) {
    Object.assign(i, {
      flying: !0,
      ground: null,
      glide: 0,
      bank: 0,
      jumpPhase: 0,
      jumps: 1,
      salute: 0,
      action: null,
      guide: null,
      hold: 0,
      altitude: i.z + (i.lift || 0),
      air: 6.79,
      plunging: !1,
      launch: 0,
      tuck: 0,
    });
  }
  function ge(i) {
    const t = T(),
      l = y[1 - t.id];
    if (t.downed || t.aboard || t.swimming || t.action?.strong) return !1;
    ((K = { name: u.state.place, ...(0, a.point)(t), a: k.angle, e: k.height, r: k.target }),
      (e.lead = t.id),
      (e.handoff = 0),
      (e.active = !0),
      (e.gliding = !1),
      (e.plunge = !1),
      (e.jumps = 1),
      (e.time = 0),
      (e.edge = 0),
      (e.distance = 0),
      (e.rings = 0),
      (e.opened = !1),
      (e.lift = 0),
      (e.boost = 0),
      (e.wet = null),
      (e.last = x.surface(t.x, t.y) || (0, a.point)(t)),
      (e.floor = t.z),
      (e.launch = t.z),
      (e.high = t.z),
      (e.speed = t.v),
      (e.heading = i?.a ?? k.angle),
      ie(t),
      l.downed || ie(l),
      (e.side =
        Math.sign((l.x - t.x) * b(e.heading) + (l.y - t.y) * M(e.heading)) || (l.id ? 1 : -1)));
    for (const f of y) f.flying && (f.turnV = 0);
    if (((u.state.goal = u.state.route = null), (k.rotate = 0), i)) {
      t.air = i.drop ? 1.17 : i.bridge ? 6.94 : i.hurdle ? 6.72 : 3.67;
      const f = i.drop ? (0, a.clamp)(t.v, 2.15, 5.36) : 3.7;
      ((t.vx = M(i.a) * f), (t.vy = -b(i.a) * f), (e.jumps = 1));
    }
    return ((v = i || null), i?.drop || L.jump(t, !1), !0);
  }
  function ne(i) {
    Object.assign(i, {
      flying: !1,
      glide: 0,
      ground: O.road,
      air: 0,
      lift: 0,
      bank: 0,
      jumps: 0,
      plunging: !1,
      launch: 0,
      tuck: 0,
    });
  }
  function xe(i = !1) {
    e.active && i && K && u.reset(K, u.state.leader);
    for (const t of y) t.flying && ne(t);
    ((e.active = !1),
      (e.wet = null),
      (e.plunge = !1),
      (e.gliding = !1),
      (e.boost = 0),
      (W = !1),
      (U = !1),
      (v = null),
      (N = 0),
      m.air(null),
      L.hide());
  }
  function Q(i) {
    if (!(!e.active || e.plunge || e.gliding === i) && ((e.gliding = i), (U = !1), i)) {
      const t = T();
      (e.opened || ((t.air = o(t.air, 5.4)), (e.opened = !0)),
        (e.heading = k.angle),
        m.sound('dodge'));
    }
  }
  function me(i = !1) {
    if (ee - ce < 0.033 || e.plunge) return;
    const t = T();
    if (e.active)
      e.jumps < 2
        ? ((e.jumps = 2),
          (e.time = 0),
          (v = null),
          (t.air = 9.45),
          (t.launch = 1),
          (t.jumps = 2),
          L.jump(t, !0),
          m.sound('swap'),
          (U = !0))
        : Q(!e.gliding);
    else {
      if (!ge(null)) return;
      U = !1;
    }
    ((W = i), (ce = ee));
  }
  function we(i) {
    return ((U = W = !1), ge(i));
  }
  function be(i) {
    if (!e.active || e.plunge || T().lift < 0.17) return !1;
    const t = T(),
      l = i ? (0, a.dir)(t, i) : E(t.vx, t.vy) > 0.5 ? t.yaw : k.angle;
    ((e.plunge = !0), (e.plungeTime = 0), (e.gliding = !1), (e.fallStart = t.altitude));
    const f = i
      ? (0, a.clamp)((0, a.dist)(t, i) - 0.87, 0, 4.95)
      : (0, a.clamp)(E(t.vx, t.vy) * 0.28, 0.94, 3.12);
    return (
      (e.dive = (0, a.ahead)(t, l, f)),
      (e.heading = l),
      (t.plunging = !0),
      (t.air = 1.42),
      (t.action = {
        kind: 'fall',
        combo: 0,
        duration: 0.7,
        progress: 0,
        elapsed: 0,
        angle: l,
        strong: !0,
      }),
      (v = null),
      !0
    );
  }
  function ze(i, t, l, f, n) {
    const s = e.plunge,
      P = e.distance,
      B = se(i.vx, -i.vy);
    if (
      ((e.active = !1),
      (v = null),
      (W = U = !1),
      l.wet &&
        (e.wet = {
          start: (0, a.point)(l),
          flight: !0,
          side: e.side,
          speed: i.v,
          impact: f,
          a: i.v > 0.2 ? B : i.yaw,
          name: '入水',
        }),
      ne(i),
      Object.assign(i, (0, a.point)(l)),
      (i.landing = (0, a.clamp)(f / 12)),
      (i.wait = 0),
      (i.v *= 0.72),
      (i.vx *= 0.72),
      (i.vy *= 0.72),
      !t.downed)
    ) {
      ne(t);
      let g = x.surface(t.x, t.y);
      if (l.wet) g = g?.wet ? g : { x: t.x, y: t.y, z: 0, wet: !0 };
      else if (!g || g.wet || ye(g.z - l.z) > 1.02 || (0, a.dist)(t, i) > 5.36) {
        g = null;
        for (const C of [e.side, -e.side, 0, 1.7, -1.7]) {
          const p = (0, a.ahead)(i, i.yaw + Ie + C, 1.29);
          if (H.free(p.x, p.y, 0.316) && H.clear(p, i, 0.279)) {
            g = { ...p, z: (0, O.road)(p.x, p.y, !0) };
            break;
          }
        }
      }
      (Object.assign(t, (0, a.point)(g || i)),
        (t.vx *= 0.53),
        (t.vy *= 0.53),
        (t.v *= 0.53),
        (t.landing = 0.63));
    }
    (s &&
      (i.action?.kind === 'fall' && ((i.action.elapsed = 0.391), (i.action.progress = 0.559)),
      l.wet || n?.(i, o(0, e.fallStart - l.z))),
      (e.plunge = e.gliding = !1),
      (N = 0.24),
      m.air(null),
      !l.wet &&
        P > 19 &&
        m.tip(
          '滑翔 ' + Math.round(P) + ' 米' + (e.rings ? '　·　穿越 ' + e.rings + ' 道风环' : '')
        ));
  }
  function R(i, t, l) {
    return x.airOpen(i, t, l);
  }
  function ke(i, t, l, f) {
    if (!e.active) return;
    const n = T(),
      s = y[1 - n.id];
    (e.lead !== n.id && ((e.side = -e.side), (e.lead = n.id), (e.handoff = 0.372)),
      (e.handoff = o(0, e.handoff - i)),
      (e.time += i),
      U && W && e.jumps === 2 && e.time > 0.194 && Q(!0));
    const P = E(t.x, t.y),
      B = P > 0.135,
      g = x.yawOf(t, k);
    e.boost = o(0, e.boost - i);
    const C = B ? g : k.angle;
    let p, V;
    if (e.plunge) {
      e.plungeTime += i;
      const r = e.plungeTime;
      ((n.air = r < 0.087 ? 1.42 - 16 * r : o(-32, -(r - 0.087) * 119)),
        (p = (e.dive.x - n.x) * 9),
        (V = (e.dive.y - n.y) * 9),
        (n.action.elapsed = I(0.39, r)));
      const d = o(0.22, e.fallStart - e.floor);
      n.action.progress = I(
        0.556,
        0.207 * (0, a.smooth)(0, 0.129, r) + 0.35 * (0, a.clamp)((e.fallStart - n.altitude) / d)
      );
    } else if (e.gliding) {
      const r = (0, a.clamp)((0, a.delta)(C - e.heading) * (1 - Me(i)), -3.76 * i, 3.76 * i);
      e.heading += r;
      const d = (l ? 13.42 : 9.9) + (e.boost > 0 ? 3.6 : 0);
      ((p = M(e.heading) * d), (V = -b(e.heading) * d));
      const Y = l ? -1.77 : -0.96;
      ((n.air = (0, a.ease)(n.air, e.boost > 0 ? e.lift : Y, n.air > 0.3 ? 3.38 : 6.85, i)),
        (n.bank = (0, a.ease)(n.bank, (0, a.clamp)((-r / i) * 0.128, -0.48, 0.48), 6.45, i)));
    } else {
      const r = (l ? 6.48 : 5.35) * I(1, P);
      if (
        ((p = B ? M(g) * r : 0), (V = B ? -b(g) * r : 0), v && e.time < (v.drop ? 0.145 : 0.45))
      ) {
        const d = v.drop ? (0, a.clamp)(n.v, 2.35, 5.25) : 4.37;
        ((p = M(v.a) * d), (V = -b(v.a) * d));
      }
      ((n.air = o(-23.2, n.air - Le * i)), (n.bank = (0, a.ease)(n.bank, 0, 6.6, i)));
    }
    const X = e.plunge ? 22 : e.gliding ? 5.98 : B ? 10.88 : 3.51;
    ((n.vx = (0, a.ease)(n.vx, p, X, i)),
      (n.vy = (0, a.ease)(n.vy, V, X, i)),
      (n.altitude += n.air * i));
    const G = n.x,
      A = n.y,
      c = n.altitude,
      F = n.vx * i,
      D = n.vy * i;
    R(G + F, A + D, c)
      ? ((n.x += F), (n.y += D))
      : (R(G + F, A, c) ? (n.x += F) : (n.vx = 0), R(n.x, A + D, c) ? (n.y += D) : (n.vy = 0));
    const h = E(n.x - G, n.y - A);
    ((n.v = (0, a.ease)(n.v, h / i, 15, i)),
      e.gliding &&
        ((e.distance += h),
        (e.edge = h < i * 0.56 ? e.edge + i : 0),
        e.edge > 0.51 && (Q(!1), (e.edge = 0))),
      (u.state.moved += h));
    const w = x.surface(n.x, n.y);
    (w && (e.last = w),
      (e.floor =
        w?.z ??
        ((0, re.onBridge)(n.x, n.y) ? (0, O.road)(n.x, 16, !0) : o(0, (0, O.road)(n.x, n.y, !0)))),
      (n.z = e.floor),
      (n.lift = o(0.001, c - e.floor)),
      (e.high = o(e.high, c)),
      (e.altitude = n.lift),
      (e.speed = n.v),
      (n.glide = (0, a.ease)(n.glide, e.gliding ? 1 : 0, e.gliding ? 10.7 : 14.2, i)),
      (n.jumpPhase = e.time),
      (n.launch = o(0, n.launch - i * 1.91)),
      (n.tuck = (0, a.ease)(n.tuck, e.jumps === 2 && !e.gliding && !e.plunge ? 1 : 0, 10, i)));
    const q = e.gliding || e.plunge ? e.heading : E(n.vx, n.vy) > 0.21 ? se(n.vx, -n.vy) : n.yaw;
    if (
      ((n.yaw += (0, a.delta)(q - n.yaw) * (1 - Math.exp(-i * 12.37))),
      (n.look = (0, a.ease)(n.look, 0, 9, i)),
      (n.bend = (0, a.ease)(n.bend, -n.bank, 11, i)),
      !s.downed)
    ) {
      s.flying || (ie(s), (s.altitude = n.altitude), (s.x = n.x), (s.y = n.y));
      const r = 1.12 + n.glide * 3.22,
        d = 0.58 - n.glide * 4.67,
        Y = e.side * r,
        te = b(n.yaw),
        ae = M(n.yaw);
      let Z = n.x + te * Y - ae * d,
        _ = n.y + ae * Y + te * d;
      const Te = 0.19 * n.glide * (1 + 0.39 * M(e.time * 4)) - 0.24,
        de = o(c + Te, e.floor + 0.03);
      R(Z, _, de) || ((Z = n.x - ae * 0.84), (_ = n.y + te * 0.84));
      const pe = I(1 - Math.exp(-i * 6.49), (o(12, n.v + 6) * i) / o(0.001, E(Z - s.x, _ - s.y)));
      ((s.x += (Z - s.x) * pe),
        (s.y += (_ - s.y) * pe),
        (s.altitude = (0, a.ease)(s.altitude, de, 19.9, i)),
        (s.z = I(s.altitude - 0.001, e.floor)),
        (s.lift = o(0.001, s.altitude - s.z)),
        (s.air = n.air),
        (s.yaw += (0, a.delta)(n.yaw - s.yaw) * (1 - Math.exp(-i * 9.65))),
        (s.v = n.v),
        (s.vx = n.vx),
        (s.vy = n.vy),
        (s.bank = (0, a.ease)(s.bank, n.bank * 0.84, 9.2, i)),
        (s.tuck = (0, a.ease)(s.tuck, n.tuck, 14, i)),
        (s.glide = (0, a.ease)(s.glide, n.glide, 14.8, i)),
        (s.jumpPhase = e.time),
        (s.launch = n.launch),
        (s.jumps = e.jumps));
    }
    if (e.gliding) {
      const r = L.pass(n, c);
      r &&
        (e.rings++,
        (e.lift = (0, a.clamp)(3.31 + 1.25 * (r.z - c - 0.94), 0.7, 6.62)),
        (e.boost = e.rings === 6 ? 0 : 0.65),
        m.sound(e.rings === 6 ? 'won' : 'link'),
        e.rings === 6 && m.tip('✦　驭风成功　·　六环全中　✦'));
    }
    if (n.air <= 0 && c <= e.floor + 0.026) {
      let r = w || x.contact(n.x, n.y, !!v);
      ((!r || r.z > c + 1) && (r = e.last), ze(n, s, r, -n.air, f));
    }
  }
  function je() {
    if (!e.active || !e.plunge) return;
    e.plunge = !1;
    const i = T();
    ((i.plunging = !1), (i.air = o(i.air, -9.3)));
  }
  function Me(i) {
    return Math.exp(-i * 5.16);
  }
  function Oe(i) {
    const t = T(),
      l = k,
      f = M(l.angle),
      n = b(l.angle),
      s = t.glide || 0,
      P = (0, a.smooth)(0.62, 4.3, t.lift),
      B = t.altitude + 0.96 - I(0.51, t.lift * 0.24) + 0.23 * s,
      g = y[1 - t.id],
      C = g.flying ? 0.196 * s : 0;
    ue.set(
      t.x + f * (0.23 + s * 1.02) + (0, a.clamp)(g.x - t.x, -5, 5) * C,
      t.y - n * (0.23 + s * 1.02) + (0, a.clamp)(g.y - t.y, -5, 5) * C,
      B
    );
    const p = e.plunge ? 19.5 : 11.8 - 8.25 * (0, a.smooth)(0, 0.38, e.handoff);
    (j.lerp(ue, 1 - Math.exp(-i * p)), (j.z = o(j.z, t.altitude + 0.12)));
    const V =
        v && !e.gliding
          ? (0, a.smooth)(1.8, 7.4, e.launch - e.floor) * (0, a.smooth)(0.05, 0.49, e.time)
          : 0,
      X = (0, a.clamp)(
        l.height + 0.103 * P + 0.034 * s + 0.408 * V,
        e.plunge ? 0.31 : -0.125 + 0.763 * V,
        1.12
      );
    l.pitch = (0, a.ease)(l.pitch, X, 12.6, i);
    const G = (0, a.clamp)(
      l.target +
        0.72 +
        (2.38 + (0, a.smooth)(1.45, 0.56, S.aspect) * 2.6) * s +
        P * 0.62 -
        0.94 * V,
      3.69,
      10.3
    );
    l.distance = (0, a.ease)(l.distance, G, 5.16, i);
    let A = l.distance,
      c = l.pitch;
    for (let h = 0.3; h < A; h += 0.142) {
      const w = j.x - f * h * b(c),
        q = j.y + n * h * b(c),
        r = j.z + h * M(c);
      let d = q < -950 ? (0, O.road)(w, q, !0) : H.free(w, q, 0.09) ? (0, O.road)(w, q, !0) : 0;
      if (
        ((0, re.onBridge)(w, q) && ye(q - 16) > 3.38 && (d = o(d, (0, O.road)(w, 16, !0) + 1.3)),
        r < d + 0.29 && (c = o(c, I(1.155, se(d + 0.32 - j.z, h)))),
        H.touch(w, q, r, 0.171, !0))
      ) {
        A = o(1.351, h - 0.18);
        break;
      }
    }
    ((l.raise = (0, a.ease)(l.raise ?? c, c, c > l.raise ? 25 : 9.1, i)),
      (l.slide = 0),
      (l.clearance = (0, a.ease)(l.clearance, A, A < l.clearance ? 21.7 : 7.3, i)));
    const F = l.raise;
    (fe.set(-f * b(F), n * b(F), M(F)),
      J.copy(j).addScaledVector(fe, l.clearance),
      (J.z = o(0.56, J.z)),
      S.position.copy(J),
      S.up.set(0, 0, 1),
      S.lookAt(j));
    const D =
      (t.combat ? 50 : 45) +
      s * 10.2 +
      P * 3.1 +
      I(8, t.v * 0.43) +
      14 * (0, a.smooth)(1.22, 0.48, S.aspect);
    ((S.fov = (0, a.ease)(S.fov, D, 8.4, i)),
      S.updateProjectionMatrix(),
      S.updateMatrixWorld(!0),
      oe.trailLook.value.copy(j),
      (oe.trailOn.value = 1));
  }
  function Se(i, t, l) {
    if (((ee += i), !l)) {
      L.hide();
      return;
    }
    if (e.active) {
      m.air(v?.drop ? null : e);
      const f = T();
      u.state.place = f.y < -950 ? '花谷上空' : f.y < -53 ? '绯帆外海' : (0, O.where)(f.x, f.y);
    }
    (L.frame(y, u.state.leader, e, t, i), (N = o(0, N - i)));
  }
  return {
    f: e,
    airborne: he,
    takeoff: () => K,
    peaceful: je,
    jump: me,
    release() {
      W = !1;
    },
    glide: Q,
    plunge: be,
    step: ke,
    orbit: Oe,
    reset: xe,
    visuals: Se,
    vault: we,
    prime: L.prime,
    empty() {
      const i = e.wet;
      return ((e.wet = null), i);
    },
  };
}

export { Ue as createFlight };
