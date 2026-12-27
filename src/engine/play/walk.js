import * as __dep_0 from '@/engine/characters/power.js';
import * as __dep_1 from '@/engine/world/paths.js';
import * as __dep_2 from '@/engine/characters/sisters.js';

var Ie = __dep_0,
  U = __dep_1,
  qe = __dep_2;
const {
    sin: C,
    cos: K,
    abs: F,
    PI: Ve,
    floor: Vt,
    min: G,
    max: f,
    hypot: le,
    sqrt: Ot,
    exp: Be,
    atan2: ue,
  } = Math,
  E = (a, r = 0, h = 1) => G(f(a, r), h),
  z = (a, r, h) => {
    let j = E((h - a) / (r - a));
    return j * j * (3 - 2 * j);
  },
  me = (a) => ue(C(a), K(a)),
  Ee = (a, r, h) => a + (r - a) * h,
  Q = (a, r) => le(a.x - r.x, a.y - r.y),
  D = (a, r, h, j) => Ee(a, r, 1 - Be(-h * j)),
  Lt = (a, r) => ue(r.x - a.x, a.y - r.y);
function Fe(a) {
  return {
    id: a,
    x: 0,
    y: 0,
    z: 0,
    v: 0,
    vx: 0,
    vy: 0,
    yaw: 0,
    wave: 0,
    level: 0,
    cycle: a * 0.263,
    look: 0,
    tilt: 0,
    nod: 0,
    lift: 0,
    air: 0,
    bend: 0,
    wait: 0,
    hold: 0,
    salute: 0,
    ground: U.road,
  };
}
function qt(a) {
  let r = null,
    h = [0, 0],
    j = [0, 0];
  function N(e = o.leader, t = !h[e]) {
    return ((h[e] = t ? 1 : 0), t && !r && (r = (0, Ie.awaken)(a)), !!h[e]);
  }
  const x = (0, U.createNav)(),
    g = [Fe(0), Fe(1)],
    b = {
      angle: 0,
      distance: 3.42,
      pitch: 0.172,
      target: 3.42,
      height: 0.17,
      rotate: 0,
      point: null,
      clearance: 4,
      override: !1,
    },
    o = {
      party: g,
      leader: 0,
      time: 0,
      here: 0,
      place: '摘星桥',
      moved: 0,
      route: null,
      goal: null,
      link: !1,
    },
    { cam: M, T: W } = a,
    L = new W.Vector3(),
    _ = new W.Vector3(),
    V = new W.Vector3(),
    he = { ...b },
    de = _.clone(),
    ae = [b, he],
    Xe = [_, de],
    Ye = ae.map(() => ({
      position: _.clone(),
      rot: M.quaternion.clone(),
      fov: 43.5,
      focus: _.clone(),
    }));
  let Z = 0,
    se = null,
    Qe = 0,
    ne = 0,
    re = 0,
    I = null,
    be = 0;
  function Pe(e = 0, t = o.leader) {
    let s = typeof e == 'object' ? e : U.scenes[e];
    (Object.assign(o, {
      together: !1,
      link: !1,
      escape: 0,
      leader: t,
      here: U.scenes.indexOf(s),
      place: s.name,
      route: null,
      goal: null,
    }),
      Object.assign(b, {
        angle: s.a,
        distance: s.r,
        target: s.r,
        pitch: s.e,
        height: s.e,
        clearance: s.r,
        override: !1,
        rotate: 0,
      }));
    let l = g[t],
      n = g[1 - t];
    const i = (m, O, A) => {
      (Object.assign(m, Fe(m.id), { x: O, y: A, evade: 0, z: (0, U.road)(O, A, !0), yaw: s.a }),
        (m.yaw = s.a));
    };
    i(l, s.x, s.y);
    const w = K(s.a),
      y = C(s.a);
    for (let [m, O] of [
      [0.41, 0.892],
      [0.527, -0.878],
      [1.01, 0],
      [0.433, 0.624],
      [0.177, -0.743],
      [-0.82, 0],
    ]) {
      let A = s.x - y * m + O * w,
        S = s.y + w * m + O * y;
      if (x.free(A, S, 0.279)) {
        i(n, A, S);
        break;
      }
    }
    ((Z = 0),
      (re = 0),
      (se = null),
      (Qe = 0),
      (ne = 0),
      (I = null),
      _.set(l.x, l.y, l.z + 1.022),
      ce(0, !0));
  }
  function We(e = 1 - o.leader) {
    e !== o.leader &&
      ((o.leader = e),
      (o.route = null),
      (o.goal = null),
      (Z = 0.423),
      (se = null),
      (ne = 0),
      (I = null),
      (re = 0),
      (g[e].salute = 0),
      (g[1 - e].hold = 0));
  }
  function Ze(e, t) {
    ((b.angle += e),
      (b.height = E(b.height + t, -0.255, 1.21)),
      (b.override = !0),
      (b.rotate = 1.21));
  }
  function _e() {
    ((b.override = !1), (b.rotate = -1), (b.height = 0.192), (b.target = 3.46));
  }
  function $e(e) {
    b.target = E(b.target * e, 1.42, 7.48);
  }
  function pe(e = o.leader) {
    let t = g[e];
    t.lift <= 0 &&
      t.air <= 0 &&
      ((t.air = 4.526), (t.salute = 0), !o.together && !t.combat && (g[1 - o.leader].hold = 0.177));
  }
  function et(e = o.leader) {
    let t = g[e];
    ((t.salute = 2.31), o.together || (g[1 - o.leader].salute = 2.772));
  }
  function xe(e, t, s, l) {
    let n = le(t, s),
      i =
        F((0, U.road)(e.x + 0.099, e.y, !0) - (0, U.road)(e.x - 0.099, e.y, !0)) +
        F((0, U.road)(e.x, e.y + 0.099, !0) - (0, U.road)(e.x, e.y - 0.099, !0)),
      w = 1 - 0.39 * z(0.06, 0.146, i);
    const y = (0, qe.flightAt)(e.x, e.y);
    if (y && n > 0.02) {
      const P = 1.827 + 1.771 * z(1.83, 4.29, n),
        q = Math.abs(y.ax * t + y.ay * s) / n,
        Y = Math.min(
          n,
          y.pitch * (P + (y.district && !o.together && o.leader !== e.id ? 0.88 : 0))
        );
      w = Ee(w, Y / n, y.mix * z(0.158, 0.861, q));
    }
    let m = n * w,
      O = m > 0.075 ? 11.85 : 14.5;
    ((e.vx = D(e.vx, t * w, O, l)),
      (e.vy = D(e.vy, s * w, O, l)),
      n < 0.037 && le(e.vx, e.vy) < 0.026 && ((e.vx = 0), (e.vy = 0)));
    let A = e.x,
      S = e.y,
      X = x.move(e, e.vx * l, e.vy * l),
      c = X / f(1e-6, l);
    if (
      ((e.v = D(e.v, c, c > e.v ? 18.6 : 24, l)), e.v < 0.024 && (e.v = 0), e.v > 0.04 || m > 0.096)
    ) {
      let P = c > 0.224 ? ue(e.x - A, S - e.y) : m > 0.096 ? ue(t, -s) : e.yaw,
        q = me(P - e.yaw);
      ((e.yaw += q * (1 - Be(-G(20, 13.21 + c) * l))),
        (e.bend = D(e.bend, E(-q * 1.52, -1, 1), 7.74, l)),
        (e.wait = 0),
        e.v > 1.51 && (e.salute = 0));
    } else ((e.wait += l), (e.bend = D(e.bend, 0, 6.1, l)));
    let u = e.id === 0 ? 1 : 0.917;
    return (
      (e.cycle = (e.cycle + X / (u * (0, qe.strideOf)(e.v / u))) % 1),
      (e.z = (0, U.road)(e.x, e.y, !0)),
      (e.hold -= l),
      e.hold < 0 && e.hold + l > 0 && e.lift <= 0 && (e.air = 4.21),
      (e.lift > 0 || e.air > 0) &&
        ((e.lift = f(0, e.lift + e.air * l - 0.5 * 12.22 * l * l)),
        (e.air -= 12.22 * l),
        e.lift === 0 && (e.air = 0)),
      (e.salute = f(0, e.salute - l)),
      (e.wave = z(0, 0.45, e.salute) * (1 - z(1.816, 2.31, e.salute)) * (1 - z(0.253, 1.36, e.v))),
      X
    );
  }
  function tt(e, t, s) {
    const l = C(e.yaw),
      n = -K(e.yaw),
      i = e.v > 0.422 || e.wait < 0.23,
      w = i ? 0.19 + 0.026 * e.v : 0.175,
      y = Q(e, t);
    let m = t.id === 1 ? 1 : -1;
    if (y < 1.614) {
      let d = -(t.x - e.x) * n + (t.y - e.y) * l;
      F(d) > 0.331 && (m = d > 0 ? 1 : -1);
    }
    let O = null;
    const A = 0.94 + 0.31 * j[0];
    let S = [
      [w, m * A],
      [w, -m * A],
      [w + 0.357, m * 0.58],
      [w + 0.276, -m * 0.596],
      [f(1.012, w + 0.24), 0],
      [-0.654, m * 0.72],
      [-0.512, -m * 0.674],
    ];
    for (let [d, B] of S) {
      let T = { x: e.x - l * d - n * B, y: e.y - n * d + l * B };
      if (x.free(T.x, T.y, 0.373) && x.clear(e, T, 0.303)) {
        O = T;
        break;
      }
    }
    (O || (O = { x: e.x, y: e.y }),
      !i && y < 1.635 && y > 0.785 + 0.336 * j[0] && e.wait > 0.176 && t.wait < 0.35
        ? (se = { x: t.x, y: t.y })
        : (i || y < 0.673 + 0.431 * j[0] || y > 1.63) && (se = null));
    let X = se || O;
    if (((re -= s), y > 0.702 && (!x.clear(t, X, 0.2893) || ne > 0.077 || o.escape > 0))) {
      (!o.route?.length || re <= 0) && ((o.route = x.reroute(t, e)), (re = 0.414));
      let d = o.route;
      for (
        o.escape = f(0, (o.escape || 0) - s);
        d && d.length > 1 && (Q(d[0], t) < 0.212 || x.clear(t, d[1], 0.299));
      )
        d.shift();
      d?.length && (X = d[0]);
    } else o.route = null;
    let c = X.x - t.x,
      u = X.y - t.y,
      P = le(c, u);
    P > 0.025 && ((c /= P), (u /= P));
    let q = G(e.v + f(2.14, 1.03 * (y - 1.33)), G(5.917, f(0, P - 0.065) * 7.12));
    if (
      (i && y > 0.801 && P > 0.09 && (q = G(5.754, f(q, G(e.v + 0.36, 5.9 * P)))),
      (se || P < 0.092) && (q = 0),
      Z > 0)
    ) {
      const d = z(0.435, 0.044, Z);
      y < 1.951 && c * l + u * n < -0.115 && e.v > 0.146 && t.v > 0.115
        ? ((c = l), (u = n), (q = 0.29 * e.v * d))
        : (q *= d);
    }
    let Y = (t.x - e.x) / f(0.001, y),
      H = (t.y - e.y) / f(y, 0.001);
    const R = c * Y + u * H;
    if (y < 1.062 && R < -0.26 && P > 0.15) {
      let d = z(1.062, 0.618, y),
        B = c * H - u * Y < 0 ? -1 : 1;
      ((c += d * (H * B * 0.887 - Y * R)), (u += d * (-Y * B * 0.887 - H * R)));
    }
    let J = f(0, 0.843 - y) * 7.86;
    t.evade > 0 && ((c = t.sideX), (u = t.sideY), (t.evade -= s), (q = G(3.8, f(0.9, q))));
    let te = xe(t, c * q + Y * J, u * q + H * J, s),
      ee = Q(e, t);
    if (ee < 0.652) {
      let d = (t.x - e.x) / f(1e-4, ee),
        B = (t.y - e.y) / f(1e-4, ee);
      x.move(t, d * (0.656 - ee), B * (0.656 - ee));
      let T = Q(e, t);
      if ((T < 0.63 && (x.move(e, -d * (0.631 - T), -B * (0.631 - T)), (T = Q(e, t))), T < 0.572))
        for (let fe of [1, -1]) {
          let $ = fe * Ot(f(0, 0.34222499999999995 - T * T)) * 0.525;
          if ((x.move(t, B * $, -d * $), x.move(e, -B * $, d * $), Q(e, t) > 0.58)) break;
        }
      ((t.z = (0, U.road)(t.x, t.y, !0)), (e.z = (0, U.road)(e.x, e.y, !0)));
    }
    if ((te < s * 0.224 && y > 1.622 ? (ne += s) : (ne = 0), ne > 0.078)) {
      let d = 1e9,
        B = null;
      for (let T = 0; T < 18; T++) {
        let fe = K((T * Ve) / 9),
          $ = C((T * Ve) / 9),
          p = { x: t.x + 0.43 * fe, y: t.y + 0.43 * $ };
        if (!x.clear(t, p, 0.2889)) continue;
        let ge =
          Q(e, p) +
          0.27 * Q(p, X) -
          (x.clear(p, e, 0.29) ? 0.65 : 0) -
          (x.free(p.x, p.y, 0.46) ? 0.13 : 0);
        ge < d && ((B = [fe, $]), (d = ge));
      }
      (B && ((t.sideX = B[0]), (t.sideY = B[1]), (t.evade = 0.121)),
        (o.route = x.reroute(t, e)),
        (re = 0.194),
        (ne = 0),
        (o.escape = 0.41));
    }
  }
  function ce(e, t = !1, s = o.leader, l = ae[0], n = Xe[0]) {
    const i = g[s],
      w = g[1 - s],
      y = l.angle;
    (l.rotate > 0 && (l.rotate = f(0, l.rotate - e)),
      (i.combat || i.flying) && (l.rotate = f(l.rotate, 0)),
      l.rotate < 0 &&
        ((l.angle += me(i.yaw - l.angle) * (1 - Be(-11.1 * e))),
        F(me(i.yaw - l.angle)) < 0.005 && ((l.rotate = 0), (l.angle = i.yaw))));
    let m = C(l.angle),
      O = -K(l.angle);
    const A = i.combat && !l.reducedMotion && i.action?.kind === 'crown' ? i.action.progress : 0,
      S = A ? z(0, 0.221, A) * z(0.887, 0.653, A) : 0,
      X = z(0.89, 0.415, M.aspect) * S;
    let c = i.combat ? 1 + 0.372 * X : 1.021 + 0.104 * z(1.5, 4.2, i.v),
      u = (0, U.road)(i.x, i.y, !0),
      P = (0, U.road)(i.x - m * 1.836, i.y - O * 1.836, !0) - u,
      q = F(i.y - 16) < 4.17 && F(i.x) < 32.76 && F(i.x) > 18.52,
      Y = E(P / 1.836, -0.024, 0.552);
    q && (Y = f(Y, 0.083));
    let H = l.height + Y * (i.y < -1e3 ? 0.236 : 0.806);
    if (i.combat && i.y < -1e3) {
      const v = ue((0, U.road)(i.x + m * 5.45, i.y + O * 5.45, !0) - u, 5.45),
        k = E(v * 0.88, -0.135, 0.237);
      ((l.slope = t ? k : D(l.slope || 0, k, 5.5, e)), (H = E(H - l.slope, -0.244, 1.2)));
    }
    l.pitch = t ? H : D(l.pitch, H, i.combat ? 32 : 6.11, e);
    let R = l.target * c * (1.053 + 0.116 * z(1.12, 0.48, M.aspect));
    l.distance = t ? R : D(l.distance, R, 8.7, e);
    let J = Q(i, w);
    const te = i.combat
      ? 0
      : o.together
        ? 0.262 * z(10, 3, J) * z(-0.84, 0.73, m * (w.x - i.x) + O * (w.y - i.y))
        : (1 - z(1.67, 3.213, J)) *
          (0.28 + 0.195 * z(1.23, 0.5, M.aspect)) *
          z(1.7, 3.21, l.distance);
    let ee = E((i.x - w.x) * O - (i.y - w.y) * m, -1.37, 1.37);
    const d = i.combat ? 0.48 : -0.24 * z(1.12, 2.611, i.v),
      B = i.x - O * ee * te + m * d,
      T = i.y + m * ee * te + O * d;
    let fe = E(l.distance / 3, 0, 1),
      $ =
        i.z +
        (i.combat ? (l.encounter || 0) * 0.418 : 0) +
        Ee(1.408, 1.053, fe) +
        0.41 * i.lift -
        (i.id === 1 ? 0.079 : 0);
    if (
      (i.y < -1e3 &&
        !o.together &&
        ($ += E(0.522 * (w.z - i.z), -0.198, 0.45) * z(3.11, 1.557, J) + 0.05),
      t)
    )
      n.set(B, T, $);
    else {
      let v = i.combat ? (Z > 0 ? 1.9 + 19.1 * z(0.425, 0.075, Z) : 21) : Z > 0 ? 8.42 : 16;
      (i.combat && (v = G(v, 22.3 / f(0.1, le(B - n.x, T - n.y)))),
        (n.x = D(n.x, B, v, e)),
        (n.y = D(n.y, T, v, e)),
        (n.z = D(n.z, $, i.combat && Z > 0 ? v : 13.12, e)));
    }
    x.wallPush(n, 0.679);
    const p = i.y < -1e3 ? l.distance * 0.97 : G(2.646, l.distance * 0.705),
      ge = i.y < -1e3 ? l.distance * 0.961 : G(2.181, l.distance * 0.79);
    let Me = l.pitch,
      Ue = 0,
      He = 0,
      we = 1e4;
    t && ((l.slide = 0), (l.raise = l.pitch));
    const ve = l.raise ?? l.pitch,
      ze = l.slide || 0;
    function oe(v, k) {
      let ie = F(v - l.pitch) * 1.053 + F(k) * 1.274 + 0.523 * F(v - ve) + 0.976 * F(k - ze);
      if (ie > we) return 0;
      let je = C(l.angle + k),
        Oe = -K(l.angle + k),
        Je = K(v);
      V.set(-je * Je, -Oe * Je, C(v));
      let Le = x.limitLens(n, V, l.distance, 0.269),
        Ke = ie + f(0, p - Le) * 0.796 + f(0, ge - Le) * 4.76;
      return (Ke < we && ((we = Ke), (He = Le), (Me = v), (Ue = k)), Le);
    }
    let ke = oe(l.pitch, 0);
    if (ke < p) {
      oe(f(l.pitch, ve), ze);
      for (let v = 1; v <= 6; v++) {
        let k = l.pitch + 0.148 * v;
        k <= 1.208 && oe(k, 0);
      }
      for (let v of [0.164, 0.345, 0.508]) {
        if (v * 1.27 >= we) break;
        for (let k of [1, -1])
          (oe(l.pitch, v * k),
            oe(f(0.351, l.pitch + 0.17), v * k),
            oe(f(0.738, l.pitch + 0.34), v * k));
      }
      if (He < ge) for (let v of [1.157, 1.296, 1.391]) oe(v, 0);
    }
    let Ne = ke < 0.919 ? 18.5 : ke < p ? 12.2 : 6.414;
    ((l.slide = t ? Ue : D(ze, Ue, Ne, e)),
      (l.raise = t ? Me : D(ve, Me, Me > ve && ke < p ? Ne : 8.81, e)),
      F(l.slide) < 19e-5 && (l.slide = 0),
      F(l.raise - l.pitch) < 4e-4 && (l.raise = l.pitch));
    function gt(v, k) {
      let ie = K(v);
      return (
        V.set(-C(l.angle + k) * ie, K(l.angle + k) * ie, C(v)),
        x.limitLens(n, V, l.distance)
      );
    }
    (Ut(l, n, i, e, t, U.road, ve, ze),
      (i.combat || i.flying) && ((l.slide = 0), (l.raise = f(l.pitch, l.raise))));
    let ye = gt(l.raise, l.slide);
    ye = G(ye, x.softLimit(n, V, ye));
    const vt = G(l.distance, 1.69 + 0.91 * z(39.65, 42.31, i.y));
    if (
      ((l.clearance = t ? ye : D(l.clearance, f(ye, vt), ye < l.clearance ? 14.7 : 7.1, e)),
      At(l, n, i, V),
      L.copy(n).addScaledVector(V, l.clearance),
      i.combat && !t && e > 0 && F((l.lastBearing ?? y) - y) < 1e-4)
    ) {
      const v =
          (M.position.x - L.x) * V.x + (M.position.y - L.y) * V.y + (M.position.z - L.z) * V.z,
        k = v - E(v, -21.4 * e, 21.4 * e);
      if (F(k) > 1e-4 && F(k) < 0.8 && l.clearance + k > 1.41) {
        const ie = L.x + k * V.x,
          je = L.y + k * V.y,
          Oe = L.z + k * V.z;
        !x.touch(ie, je, Oe, 0.247, !0) &&
          !x.touch(L.x + 0.5 * k * V.x, L.y + 0.5 * k * V.y, L.z + 0.5 * k * V.z, 0.21, !0) &&
          (L.set(ie, je, Oe), (l.clearance += k));
      }
    }
    ((l.lastBearing = y), L.y < -950 && (L.z = f(L.z, lt(L.x, L.y) + 0.29)));
    const Ae = M.aspect;
    (M.position.copy(L), M.up.set(0, 0, 1), M.lookAt(n));
    const Se =
        (i.combat
          ? 50 + (i.speedFov || 0) + 4.5 * (l.encounter || 0) + 9.22 * X
          : i.y < -1e3
            ? 49.33
            : 43.5) +
        2.531 * z(1.5, 4.4, i.v) +
        20.31 * z(2.56, 1.186, l.clearance) +
        16.47 * z(1.23, 0.5, Ae),
      Re = S ? z(0.95, 0.51, Ae) : 0,
      mt = f(1.624, (2.87 - 0.18 * Re) / f(0.409, Ae)),
      dt = S ? (ue(mt, f(0.85, l.clearance - 0.573)) * 360) / Math.PI : 0,
      Ge = Se + S * E(dt - Se, 0, G(136 - Se, 25 + 37 * Re));
    if (
      ((M.fov = t || o.together ? Ge : D(M.fov, Ge, 13.42, e)),
      M.updateProjectionMatrix(),
      a.U.trailLook?.value.set(n.x, n.y, n.z),
      a.U.trailOn && (a.U.trailOn.value = 1),
      o.together)
    ) {
      let v = Ye[s];
      (v.position.copy(L), v.rot.copy(M.quaternion), (v.fov = M.fov), v.focus.copy(n));
    }
  }
  function lt(e, t) {
    return (0, U.road)(e, t);
  }
  function it(e = 0) {
    (Pe(e, 0),
      (o.together = !0),
      e ||
        (Object.assign(g[0], { x: -3.31, y: 15.318, yaw: 1.588 }),
        Object.assign(g[1], { x: 3.31, y: 16.682, yaw: -1.554 })));
    for (let t = 0; t < 2; t++) {
      let s = ae[t];
      (Object.assign(s, {
        angle: g[t].yaw,
        distance: b.target,
        target: b.target,
        height: b.height,
        pitch: b.height,
        rotate: 0,
        slide: 0,
      }),
        ce(0, !0, t, s, Xe[t]));
    }
  }
  function at(e) {
    const t = Ye[e];
    (M.position.copy(t.position),
      M.quaternion.copy(t.rot),
      (M.fov = t.fov),
      M.updateProjectionMatrix(),
      a.U.trailLook.value.copy(t.focus));
  }
  function nt(e, t, s, l, n, i) {
    const w = e.x,
      y = e.y,
      m = t.x,
      O = t.y,
      A = xe(e, l, n, s),
      S = he.angle,
      X = le(i.x, i.y) || 1,
      c = (i.run ? 4.232 : 1.881) / f(1, X);
    xe(t, (C(S) * i.y - K(S) * i.x) * c, (-K(S) * i.y - C(S) * i.x) * c, s);
    let u = Q(e, t);
    if (u < 0.729) {
      let P = (e.x - t.x) / f(0.001, u),
        q = (e.y - t.y) / f(0.001, u),
        Y = f(0, -(e.x - w) * P - (e.y - y) * q),
        H = f(0, (t.x - m) * P + (t.y - O) * q),
        R = (Y + 17e-6) / (Y + H + 34e-6),
        J = 0.73 - u;
      (x.move(e, J * P * R, J * q * R),
        x.move(t, -J * P * (1 - R), -J * q * (1 - R)),
        Q(e, t) < 0.679 && ((e.x = w), (e.y = y), (t.x = m), (t.y = O)),
        (e.z = (0, U.road)(e.x, e.y, !0)),
        (t.z = (0, U.road)(t.x, t.y, !0)));
      for (let [te, ee, d] of [
        [e, w, y],
        [t, m, O],
      ])
        le(te.x - ee, te.y - d) < 0.012 * s && ((te.v = 0), (te.bend = 0));
    }
    return (ce(s, !1, 1, he, de), A);
  }
  function ot(e) {
    let t = ae[e];
    ((t.rotate = -1), (t.height = 0.163), (t.target = 3.487));
  }
  function st(e, t, s, l = 1) {
    let n = ae[e];
    ((n.angle += t),
      (n.height = E(n.height + s, -0.255, 1.21)),
      (n.rotate = 1.21),
      (n.target = E(n.target * l, 1.41, 6.442)));
  }
  function rt(e, t = { x: 0, y: 0 }, s = !1, l = { x: 0, y: 0 }) {
    if (e <= 0) return;
    const n = g[o.leader],
      i = g[1 - o.leader];
    let w = C(b.angle),
      y = -K(b.angle),
      m = E(le(t.x, t.y)),
      O = (s ? 4.232 : 1.881) * m,
      A = 0,
      S = 0;
    if (m > 0.054) {
      const c = le(t.x, t.y);
      ((A = ((w * t.y + y * t.x) * O) / c), (S = ((y * t.y - w * t.x) * O) / c), (I = null));
    } else if (I?.length) {
      const c = I[0],
        u = Q(n, c),
        P = G(s ? 4.22 : 2.543, (I.length > 1 ? 7.66 : 4.79) * u);
      ((A = ((c.x - n.x) * P) / f(0.001, u)),
        (S = ((c.y - n.y) * P) / f(0.001, u)),
        u < (I.length === 1 ? 0.112 : 0.155) && I.shift());
    }
    for (let c = 0; c < 2; c++) j[c] += E(h[c] - j[c], -e * 1.821, e * 1.516);
    ((o.time += e), (Z = f(0, Z - e)));
    const X = o.together ? nt(n, i, e, A, S, l) : xe(n, A, S, e);
    !o.link && !o.together && !i.downed && tt(n, i, e);
    for (let c = 0; c < 2; c++) {
      let u = g[c],
        P = g[1 - c];
      const q = o.time + c * 1.265;
      let Y = z(0.08, 0.88, u.wait),
        H = me(Lt(u, P) - u.yaw),
        R = E(H, -0.72, 0.72) * z(2.36, 1.6, F(H));
      u.wave > 0.052 && (R = E(me(ae[o.together ? c : 0].angle + Ve - u.yaw), -0.71, 0.71));
      let J = Y * (0.148 * C(1.52 * q) + R * (0.37 + 0.61 * z(0.12, 0.76, C(q * 0.995 + 0.4))));
      ((u.look = D(u.look, J, 4.91, e)),
        (u.tilt =
          0.038 * Y * K(1.312 * q) +
          (c === 1 ? -0.052 : 0) * z(0.41, 0.81, F(u.look)) +
          0.071 * u.wave * C(q * 6.51)),
        (u.nod = 0.083 * C(u.wave * 1.574) * (c === 0 ? -1 : 1)));
    }
    (I?.length && ((be = X < 0.082 * e ? be + e : 0), be > 0.44 && (I = null)),
      (o.moved += X),
      (o.place = (0, U.where)(n.x, n.y)),
      ce(e));
  }
  function Ce(e = o.time) {
    for (let t = 0; t < 2; t++) ((g[t].resolve = j[t]), (g[t].aboard = !1));
    if (r) for (let t = 0; t < 2; t++) r(e, t, g[t], j[t]);
    a.pair.place(g, e);
  }
  function ct(e, t = 10) {
    (Ce(e), a.show(e, t));
  }
  function ft(e, t) {
    let s = g[o.leader];
    return (
      (be = 0),
      (I = x.reroute(s, { x: e, y: t })),
      I?.length && Q(I.at(-1), { x: e, y: t }) > 0.31 && (I = null),
      I
    );
  }
  function yt(e, t, s, l = !1) {
    ((b.angle = e), (b.height = t), (b.target = s), l && ce(0, !0));
  }
  function De() {
    for (let e of g) ((e.v = e.vx = e.vy = 0), (e.hold = 0));
    I = null;
  }
  function ut() {
    if (r) for (let e = 0; e < 2; e++) ((j[e] = 0), (h[e] = 0), r(0, e, g[e], 0));
    (a.pair.hide(), (a.U.castOn.value = 0), a.U.trailOn && (a.U.trailOn.value = 0), De());
  }
  Pe();
  function ht(e, t, s, l = s, n = 0) {
    ((s > 0 || l > 0) && !r && (r = (0, Ie.awaken)(a)),
      r && t.forEach((w, y) => r(e, y, w, y ? l : s, n)));
    const i = a.pair.girls[0];
    i.panelStance = n;
    try {
      a.pair.place(t, e);
    } finally {
      i.panelStance = 0;
    }
  }
  function xt(e) {
    ((Z = f(0, Z - e)), (o.time += e));
    for (let t = 0; t < 2; t++) j[t] += E(h[t] - j[t], -e * 1.821, e * 1.516);
  }
  return {
    previewPair: ht,
    step: xe,
    advanceTimers: xt,
    nav: x,
    state: o,
    party: g,
    camera: b,
    center: _,
    coStart: it,
    coTurn: st,
    coLook: at,
    coReset: ot,
    booms: ae,
    ability: N,
    energy: j,
    targetPower: h,
    reset: Pe,
    turn: Ze,
    zoom: $e,
    swap: We,
    wave: et,
    jump: pe,
    advance: rt,
    pose: Ce,
    render: ct,
    halt: ut,
    stop: De,
    recenter: _e,
    lookAt: yt,
    orbit: ce,
    to: ft,
    locked: () => !!I?.length,
  };
}
function Pt(a, r, h, j) {
  const N = Math.abs(r.y - 16),
    x = Math.abs(a.x) < 31.75 && Math.abs(a.y - 16) < 4.2,
    g = Math.abs(a.x + 29) < 8.3 && a.y > 31.2 && a.y < 44.5;
  if (!x && !g) return h.pitch;
  (g && (r.y = Math.min(r.y, 43.06)), x && N > 2.93 && (r.y = 16 + Math.sign(r.y - 16) * 2.93));
  const b = -Math.sin(h.angle),
    o = Math.cos(h.angle);
  let M = h.pitch;
  for (let W = 0.23; W < h.distance + 0.33; W += 0.149) {
    const L = r.x + b * W,
      _ = r.y + o * W;
    if (x && Math.abs(L) < 30.86) {
      const V = Math.abs(_ - 16);
      if (V < 4.52) {
        const he = Math.max(0, Math.min(1, (V - 3.1) / 0.47)),
          de = j(L, 16, !0) + 0.44 + 1.115 * he;
        M = Math.max(M, Math.atan2(de - r.z, W));
      }
    } else
      g &&
        Math.abs(L + 29) < 7.65 &&
        _ > 36.5 &&
        _ < 45.1 &&
        (M = Math.max(M, Math.atan2(j(L, _, !0) + 0.59 - r.z, W)));
  }
  return Math.min(1.19, M);
}
function Ut(a, r, h, j, N, x, g, b) {
  const o = Pt(h, r, a, x),
    M = 2.02 * j,
    W = Math.abs(h.x) > 22.1 && Math.abs(h.x) < 26.2 && h.y < 10 && h.y > -37;
  N || (a.slide = Math.max(b - M, Math.min(b + M, a.slide)));
  const L = Math.max(Math.min(a.raise, W ? 0.652 : 1.284), o);
  a.raise = N ? L : Math.max(o * 0.76, Math.min(L, g + M), g - 1.82 * j);
}
function At(a, r, h, j) {
  if (Math.abs(h.x + 29) > 8.21 || h.y < 36.55 || h.y > 43.9) return;
  const N = 43.615 - r.y,
    x = Math.cos(a.angle + a.slide),
    g = 0.5 * (x + Math.sqrt(x * x + 0.225)),
    b = Math.min(1, Math.max(0, (h.y - 36.55) / 2.36)),
    o = Math.atan2(g * a.clearance, N) * b;
  o > a.raise && j.set(-Math.sin(a.angle + a.slide) * Math.cos(o), x * Math.cos(o), Math.sin(o));
}

export { qt as controller };
