import * as __dep_0 from '@/engine/characters/pose.js';
import * as __dep_1 from '@/engine/ui/launch.js';
import * as __dep_2 from '@/engine/characters/loom.js';

var be = __dep_0,
  Ve = __dep_1,
  h = __dep_2;
const { PI: we, sin: f, cos: v, abs: A, min: $, max: ie, exp: de, hypot: Ae, atan2: T } = Math,
  q = (o, t, s) => ie(t, $(s, o)),
  Z = (o, t, s, y) => (0, h.mix)(o, t, 1 - de(-s * y)),
  ue = (o) => T(f(o), v(o)),
  ee = -39,
  re = 51,
  te = 5.266,
  fe = re - ee,
  B = fe + we * te;
function he(o) {
  o = (o + B * 4) % (B * 2);
  const t = o > B ? -1 : 1;
  if ((t < 0 && (o -= B), o < fe)) {
    const y = t > 0 ? ee + o : re - o;
    return [
      -t * (0.12 + (te - 0.12) * ((0, h.smooth)(-9, ee + 1, y) + (0, h.smooth)(29, re - 2, y))),
      y,
    ];
  }
  const s = (o - fe) / te;
  return [-te * v(s) * t, (t > 0 ? re : ee) + te * f(s) * t];
}
function ye(o, t) {
  let [s, y] = he(o),
    p = he(o - 0.016),
    O = he(o + 0.016);
  const z = T(O[0] - p[0], p[1] - O[1]);
  let a = t * (1 - 0.667 * (0, h.smooth)(24, 36, A(y - 7)));
  return [s - a * v(z), y - a * f(z)];
}
function Re(o, t) {
  const { T: s, U: y, cam: p } = o,
    O = new s.Vector3(),
    z = new s.Vector3(),
    a = new s.Vector3(),
    Q = new s.Vector3(),
    g = new s.Vector3(),
    C = new s.Quaternion(),
    H = new s.Euler(),
    d = {
      running: !1,
      stop: !1,
      along: 0,
      speed: 0,
      drift: 0,
      steer: 0,
      time: 0,
      view: 0,
      lean: 0,
      passenger: 0,
    };
  function K() {
    return (
      (d.first = !d.first),
      (d.spot = 0),
      (d.hint = !1),
      W(),
      (d.view = 0),
      (c.distance = c.target),
      (c.pitch = c.height),
      d.first
    );
  }
  const c = t.camera,
    N = t.party;
  let w = null;
  function W() {
    Object.assign(c, { height: 0.189, angle: 0, target: 6.351 });
  }
  function G() {
    (w || (w = (0, Ve.launch)(o)),
      t.halt(),
      (t.state.place = '桥下泛舟'),
      Object.assign(d, {
        first: !1,
        heading: NaN,
        spot: 0,
        hint: !0,
        found: !1,
        running: !0,
        stop: !1,
        along: 11,
        speed: 3.23,
        drift: 0,
        steer: 0,
        time: 0,
        view: 0,
        lean: 0,
        passenger: 0,
        y: ee + 11,
      }),
      W(),
      (c.distance = c.target),
      (c.pitch = c.height),
      (w.visible = !0));
    for (let r of N) Object.assign(r, { lift: 0, air: 0, wave: 0, salute: 0, level: 0 });
    y.trailOn.value = 0;
  }
  function J() {
    for (const r of N) ((r.aboard = !1), (r.stillWeight = void 0));
    if (d.running) {
      ((d.running = !1), (w.visible = !1), y.keel.value.set(1e4, 0, 0, 0), (y.keelSpeed.value = 0));
      for (let r of o.pair.girls) r.root.quaternion.identity();
      t.halt();
    }
  }
  const _ = Oe(s);
  function oe(r, u, j, e, L, R) {
    d.passenger = Z(d.passenger, t.state.leader ? 1 : -1, 3.03, u);
    for (let l = 0; l < 2; l++) {
      let n = l ? 1 : -1,
        x = N[l],
        b = ue(j - n * 0.061);
      x.salute = ie(0, x.salute - u);
      const m = (0, h.smooth)(0, 0.512, x.salute) * (0, h.smooth)(2.31, 1.748, x.salute);
      z.set(n * 0.428, 0.006, 0.305)
        .applyQuaternion(w.quaternion)
        .add(w.position);
      const i = 0.177 + 0.656 * (0, h.smooth)(0.04, 0.86, f(d.time * 0.931 - 1.21 + l * 0.421)),
        M = (l ? -0.93 : 1) * i + 0.142 * f(r * 1.744 + l) - d.steer * 0.216;
      Object.assign(x, {
        aboard: !0,
        stillWeight: 0,
        resolve: 0,
        x: z.x,
        y: z.y,
        z: z.z,
        v: 0,
        cycle: 0,
        ground: null,
        yaw: b,
        tilt: -0.085 + 0.076 * f(0.924 * r + l) + 0.056 * m,
        look: (0, h.mix)(M, -0.159 * n, m),
        nod: 0.061 * m * f(6.025 * r),
        wave: m,
        bend: 0,
      });
    }
    o.pair.place(N, r);
    for (let l = 0; l < 2; l++) {
      const n = o.pair.girls[l],
        x = N[l],
        b = l ? 1 : -1,
        m = n.yaw.scale.x;
      (n.root.quaternion.copy(C),
        (n.body.position.z = (0.742 - 0.305) / m + 0.119),
        (n.body.position.y = 0.039),
        (n.body.position.x *= 0.4),
        (n.body.rotation.z *= 0.44),
        (n.chest.rotation.x += 0.068 + 0.011 * f(2.12 * r + l)),
        (n.chest.rotation.y += 0.035 * b + d.lean * 0.72),
        n.body.updateMatrix(),
        n.chest.updateMatrix(),
        n.head.updateMatrix(),
        n.u.toSeat.value.copy(n.body.matrix).multiply(n.chest.matrix).multiply(n.head.matrix),
        n.u.fromSeat.value.copy(n.u.toSeat.value).invert(),
        (n.u.seat.value = 1),
        (n.u.stepRate.value = $(0.804, d.speed * 0.089)),
        (n.u.drift.value += 0.124 * f(r * 1.87)));
      for (let i = 0; i < 2; i++) {
        let M = n.legs[i],
          S = M.s;
        const F = f(2.011 * r + i * we + l),
          k = -1.388 + 0.035 * S * b,
          X = 1.49 + S * 0.126 * b + (l ? 0.069 * F : 0.022 * F),
          Y = 0.384 * f(k) + 0.375 * f(k + X),
          P = 0.384 * v(k) + 0.375 * v(k + X),
          { thigh: E, shin: V } = n.cut,
          I = Math.acos(q((Y * Y + P * P - E * E - V * V) / (2 * E * V), -1, 1)),
          U = T(Y, P) - T(V * f(I), E + V * v(I));
        (M.hip.rotation.set(U, -0.016 * S, S * 0.051, 'ZYX'),
          (M.knee.rotation.x = I),
          n.u.knees.value.setComponent(i, I),
          (M.ankle.rotation.x = -U - I + 0.095 * (l ? 0.812 : 0.486)));
        let { arm: D, fore: ce, hand: ge } = n.arms[i],
          ae = 1 - (S > 0 ? x.wave : 0);
        (_(n, i, ae, r), i === 1 && (0, be.elbows)(n));
      }
    }
  }
  function ne(r, u, j) {
    const e = d;
    e.time += u;
    const L = q(j.x, -1, 1),
      R = q(j.y, -1, 1);
    let l = e.along < B && e.first;
    const n = l ? (0, h.smooth)(6.23, 13.626, e.y) * (0, h.smooth)(20.451, 14.761, e.y) : 0,
      x = e.stop
        ? 0
        : R < 0
          ? 3.82 * (1 + R) * (1 - n * 0.76)
          : 3.82 + 3.41 * R - n * 3.006 * (1 - R);
    ((e.hinting = e.hint && !e.first && e.along < B && e.y > -0.82 && e.y < 13.81),
      (e.speed = Z(e.speed, x, x < e.speed ? 3.187 : 1.719, u)),
      (e.steer = Z(e.steer, L, 6.3, u)));
    const b = e.speed * u;
    ((e.along = (e.along + b) % (2 * B)),
      A(L) < 0.1 && (e.drift = Z(e.drift, 0, 0.035 + 0.216 * n, b)),
      (e.drift = q(e.drift + e.steer * 0.484 * b, -3.09, 3.09)));
    let [m, i] = ye(e.along, e.drift),
      M = ye(e.along - 0.294, e.drift),
      S = ye(e.along + 0.294, e.drift);
    const F = T(S[0] - M[0], M[1] - S[1]);
    let k = q((3.09 - A(e.drift)) / 0.863, 0, 1);
    const X = F - 0.249 * e.steer * k * $(1, e.speed * 0.4),
      Y = 0.0132 * f(r * 1.726 + 0.86) + 0.0093 * v(r * 3.568) + 0.0037 * e.speed,
      P = 0.0199 * f(r * 1.288 + 0.44) + e.steer * 0.055 * $(1, e.speed * 0.56),
      E = 0.028 * f(r * 1.718) + 0.0127 * v(r * 3.736) + 0.003 * f(r * 6.07),
      V = (e.heading =
        e.time < u * 1.33 || !isFinite(e.heading)
          ? X
          : e.heading + ue(X - e.heading) * (1 - de(-u * 10.7)));
    ((e.lean = P),
      w.position.set(m, i, E),
      w.rotation.set(Y, P, V, 'ZXY'),
      H.set(0, 0, -V),
      C.setFromEuler(H).premultiply(w.quaternion),
      y.keel.value.set(m, i, f(V), -v(V)),
      (y.keelSpeed.value = 0.172 * e.speed),
      oe(r, u, V, m, i, E),
      (c.pitch = Z(c.pitch, q(c.height, -0.072, 1.17), 11.3, u)),
      (e.view += ue(c.angle - e.view) * (1 - de(-u * 10.5))));
    const I = F + e.view;
    c.distance = Z(c.distance, q(c.target, 1.84, 6.981), 9.36, u);
    const U = (0, h.smooth)(1.34, 0.539, p.aspect),
      D = c.distance * (1 + 0.157 * U);
    (O.set(m, i, E * 0.84 + 1.333),
      a.set(m - f(I) * D * v(c.pitch), i + v(I) * D * v(c.pitch), ie(0.42, O.z + D * f(c.pitch))));
    const ce = Math.min(A(a.y - 16), A(i - 16));
    let ge = (0, h.smooth)(12, 5.01, ce);
    (A(a.x) > 8.9 && (a.x = Math.sign(a.x) * (8.9 + 1.63 * Math.tanh((A(a.x) - 8.9) / 1.63))),
      (a.x = (0, h.mix)(a.x, q(a.x, -4.851, 4.851), (0, h.smooth)(12.23, 7.96, ce))),
      (a.z = (0, h.mix)(a.z, $(4.086, a.z), ge)));
    const ae = e.passenger * (0.186 + 0.166 * (0, h.smooth)(4.8, 1.871, D));
    if (
      (g.set(m + ae * v(V), i + ae * f(V), O.z - 0.161),
      p.position.copy(a),
      p.up.set(0, 0, 1),
      p.lookAt(g),
      (p.fov = 44.7 + U * 18.37 + (0, h.smooth)(3.85, 2.22, D) * 7.115),
      e.first)
    ) {
      const se = 0.189 - c.pitch,
        le = q(0.089 + (se >= 0 ? se * 2.341 : se * 1.13), -0.963, 1.27),
        me = F + q(e.view, -1.33, 1.33);
      c.angle = q(c.angle, -1.36, 1.36);
      const xe = d.passenger;
      (a
        .set(xe * 0.411, -0.4, 1.504 - 0.042 * xe)
        .applyQuaternion(w.quaternion)
        .add(w.position),
        p.position.copy(a),
        g.set(f(me) * v(le), -v(me) * v(le), f(le)).add(a));
      const ve = l
        ? (0, h.smooth)(5.156, 13.091, i) *
          (0, h.smooth)(20.28, 14.24, i) *
          (1 - (0, h.smooth)(0.012, 0.18, A(se))) *
          (1 - (0, h.smooth)(0.03, 0.38, A(e.view)))
        : 0;
      ((e.spot = Z(e.spot, ve, ve > e.spot ? 4.35 : 6.46, u)),
        Q.set(-a.x, ie(1.041, 16.05 - a.y), 6.57 - a.z)
          .normalize()
          .add(a),
        g.lerp(Q, e.spot),
        p.lookAt(g),
        (p.fov = q(58.8 - 10.56 * e.spot + (c.distance - 6.351) * 4.11 + U * 18.31, 38, 79)));
    }
    (p.updateProjectionMatrix(), t.center.copy(g), (e.x = m), (e.y = i));
  }
  return {
    state: d,
    start: G,
    end: J,
    center: W,
    tick: ne,
    toggle: K,
    pause() {
      return ((d.stop = !d.stop), d.stop);
    },
  };
}
function Oe(o) {
  const t = () => new o.Vector3(),
    s = () => new o.Quaternion(),
    y = t(),
    p = t(),
    O = t(),
    z = t(),
    a = t(),
    Q = t(),
    g = t(),
    C = t(),
    H = t(),
    d = t(),
    K = t(),
    c = s(),
    N = t(),
    w = new o.Matrix4(),
    W = s(),
    G = s(),
    J = s(),
    _ = s(),
    oe = s(),
    ne = s();
  function r(u, j, e) {
    return (
      K.copy(j).normalize(),
      H.copy(e).addScaledVector(K, -e.dot(K)).normalize(),
      d.crossVectors(K, H),
      u.setFromRotationMatrix(w.makeBasis(H, d, K))
    );
  }
  return (u, j, e, L) => {
    const R = u.arms[j],
      l = R.s,
      n = u.legs[j].hip,
      x = u.cut.arm,
      b = u.cut.forearm;
    W.copy(u.chest.quaternion).invert();
    const m = (k, X, Y, P) => k.set(X, Y, P).applyQuaternion(n.quaternion).applyQuaternion(W);
    (m(p, 1, 0, 0),
      m(O, 0, 0, -1),
      m(z, 0, -1, 0),
      y.copy(R.arm.position),
      a
        .copy(n.position)
        .sub(u.chest.position)
        .applyQuaternion(W)
        .addScaledVector(O, 0.214 + l * 0.013)
        .addScaledVector(p, l * 0.012)
        .addScaledVector(z, j ? 0.1064 : 0.1028));
    const i = 1 - e,
      M = Math.sin(L * 8.24 + u.id * 0.54);
    if (i > 1e-5) {
      const k = Math.sin(Math.PI * i);
      (a.lerp(N.set(0.35 + 0.044 * M, -0.174, 0.596 + 0.009 * Math.cos(L * 8.24)), i),
        (a.x += 0.052 * k),
        (a.y -= 0.117 * k),
        (a.z += 0.012 * k));
    }
    g.subVectors(a, y);
    let S = Math.max(0.033, Math.min(x + b - 2e-4, g.length()));
    (g.normalize(),
      Q.set(l * (0.284 + 0.61 * i), 0.748 - 0.57 * i, -1.05),
      Q.addScaledVector(g, -Q.dot(g)).normalize());
    const F = (x * x - b * b + S * S) / (2 * S);
    (C.copy(y)
      .addScaledVector(g, F)
      .addScaledVector(Q, Math.sqrt(Math.max(1e-5, x * x - F * F))),
      r(G, g.subVectors(y, C), Q.set(1, 0, 0)),
      r(J, g.subVectors(C, a), Q.set(1, 0, 0)),
      g
        .copy(O)
        .negate()
        .addScaledVector(p, l * 0.154)
        .addScaledVector(z, 0.073),
      r(_, g, Q.copy(z).multiplyScalar(l).addScaledVector(p, 0.133)),
      i > 1e-5 && (r(c, g.set(-0.242 * M, 0.046, -1), Q.set(0.053, 1, 0.04)), _.slerp(c, i)),
      oe.copy(G).invert().multiply(J),
      ne.copy(J).invert().multiply(_),
      R.arm.quaternion.copy(G),
      R.fore.quaternion.copy(oe),
      R.hand.quaternion.copy(ne));
  };
}

export { Re as ferry };
