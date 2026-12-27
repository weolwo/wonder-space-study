import * as __dep_0 from '@/engine/combat/kinetics.js';
import * as __dep_1 from '@/engine/world/waves.js';
import * as __dep_2 from '@/engine/world/coast.js';
import * as __dep_3 from '@/engine/world/atlas.js';
import * as __dep_4 from '@/engine/world/spray.js';
import * as __dep_5 from '@/engine/world/paths.js';

var ae = __dep_0,
  Pe = __dep_1,
  ze = __dep_2,
  a = __dep_3,
  Se = __dep_4,
  Ae = __dep_5;
const { sin: q, cos: M, PI: _, abs: X, hypot: C, min: G, max: I } = Math,
  Me = _ * 2,
  Ne = [
    [0, -17.5],
    [0, 1.4],
    [0, 16],
    [-5, 38],
    [1.5, -48],
    [-12, -75],
    [28, -99],
    [-44, -121],
  ];
function Ye(P, c, w) {
  const { T: j, sc: W, cam: T, U: L } = P,
    { party: v, camera: p, nav: E } = c,
    S = () => v[c.state.leader],
    N = (0, ze.shoreline)(E),
    A = (0, Pe.makeWaves)(P);
  let V = null,
    H = 0,
    re = 0,
    J = 0,
    oe = null,
    K = null,
    B = 0;
  const ye = (e, t) => (C(t.x, t.y) > 0.2 ? N.yawOf(t, p) : e.yaw),
    ie = [];
  for (const e of [-1, 1])
    for (const [t, r, n, i] of [
      [24.5, -53.3, 24.5, -56],
      [24.9, -41.93, 20.7, -42.7],
      [13, -26, 10.6, -26],
      [13, -3, 10.6, -3],
      [13, 34, 10.6, 34],
    ]) {
      const o = { x: e * t, y: r },
        y = { x: e * n, y: i };
      if (E.free(o.x, r, 0.32) && a.water.free(y.x, i)) {
        const x = (0, a.dir)(o, y);
        ie.push({
          land: o,
          start: y,
          a: x,
          name: r < -39 ? '绯帆码头' : r > 8 ? '北岸栈桥' : '临河街',
        });
      }
    }
  const Q = ie.slice(),
    R = [];
  for (let e = -1760; e <= -1604; e += 8)
    for (const t of [-1, 1]) {
      let r = 0;
      for (let n = -451; n < -291 && !(a.lake.free(n, e) && ((r = n), t < 0)); n += 0.5);
      if (r)
        for (let n = 0.5; n < 5; n += 0.25) {
          const i = { x: r + t * n, y: e },
            o = { x: r - 0.82 * t, y: e };
          if (E.free(i.x, e, 0.32) && a.lake.free(o.x, e)) {
            R.push({ land: i, start: o, a: (0, a.dir)(i, o), name: '花谷浅滩' });
            break;
          }
        }
    }
  const ue = (e, t) =>
      e.filter(([r, n]) => t.free(r, n)).map(([r, n]) => ({ x: r, y: n, taken: !1 })),
    Z = ue(Ne, a.water),
    se = ue(
      [
        [-404, -1753],
        [-399, -1743],
        [-396, -1722],
        [-384, -1698],
        [-372, -1657],
        [-369, -1626],
      ],
      a.lake
    ),
    $ = [...Z, ...se];
  let m = a.water,
    k = Z;
  const f = { active: !1, stars: k, piers: Q, found: 0, distance: 0 },
    le = () => f.active,
    de = [L.swimmerA, L.swimmerB];
  let D,
    ee = 0,
    he,
    F,
    xe,
    U = null,
    ce,
    Y = 0;
  function me() {
    if (F) return;
    ((F = new j.Group()),
      W.add(F),
      (D = (0, Se.createSpray)(P, F)),
      (xe = new j.ShaderMaterial({
        transparent: !0,
        depthWrite: !1,
        blending: j.AdditiveBlending,
        uniforms: { tick: L.tick },
        vertexShader: `varying vec2 st;
       void main(){st=uv*2.-1.;
        vec4 a=modelViewMatrix*vec4(0.,0.,0.,1.);
        a.xy+=position.xy*clamp(-a.z*.052,1.,2.63);
        gl_Position=projectionMatrix*a;}`,
        fragmentShader: `varying vec2 st;uniform float tick;
       void main(){float r=length(st);
        float a=abs(st.x)*1.23+abs(st.y)*.79;
        float core=1.-smoothstep(.085,.136,a);
        float halo=exp(-r*6.7);
        float rays=pow(max(0.,1.-abs(st.x*st.y)*36.),7.)*(1.-smoothstep(.04,.68,r));
        float ring=1.-smoothstep(.0,.019,abs(r-.283-.034*sin(tick*3.)));
        float w=clamp(.8*core+halo+1.24*rays+ring*.33,.0,1.);
        gl_FragColor=vec4(mix(vec3(1.,.61,.14),vec3(1.,1.,.864),w),w);}`,
      })));
    const e = new j.PlaneGeometry(1.91, 1.91);
    for (const t of $) {
      const r = (t.light = new j.Mesh(e, xe));
      (r.position.set(t.x, t.y, 0.48), F.add(r));
    }
  }
  function je(e) {
    (me(), (F.visible = e), ($[0].light.frustumCulled = !e));
  }
  function te(e, t = 'land') {
    let r = null,
      n = 1 / 0;
    for (const i of e.y < -950 ? R : Q) {
      const o = (0, a.dist)(e, i[t]);
      o < n && ((n = o), (r = i));
    }
    return r;
  }
  function Fe(e = !1) {
    if (e) return e === 'lake' ? R[1] : ie[7];
    const t = S();
    if (le() || t.flying || t.lift > 0.08) return null;
    const r = te(t);
    return r && (0, a.dist)(t, r.land) < 3.62 && E.clear(t, r.land, 0.16)
      ? r
      : (Math.abs(t.x) < 32 && Math.abs(t.y - 16) < 3.05) ||
          (t.y < -950 && t.z > 0.74) ||
          (t.y >= -950 && Math.abs(t.x) > 23 && Math.abs(t.x) < 139 && t.y > -12 && t.y < 208)
        ? null
        : ((V && (0, a.dist)(V.from, t) < 0.23) ||
            (V = { from: (0, a.point)(t), dock: N.edge(t, t.yaw, !0) }),
          V.dock);
  }
  function Oe(e, t) {
    const r = S(),
      n = ye(r, e);
    if (le() || r.downed || r.flying || r.lift > 0 || C(e.x, e.y) < 0.36 || r.action?.slide)
      return ((B = 0), null);
    const i = N.edge(r, n);
    return i ? ((B += t), B < (i.bridge ? 0.22 : 0.086) ? null : ((B = 0), i)) : ((B = 0), null);
  }
  function ge(e, t, r = t.id ? 1 : -1) {
    t.lane = r;
    for (const n of [1.19, 0.98, 0.73])
      for (const i of [1.37 * r, -1.37 * r, _, 0.94 * r, -0.94 * r, 0]) {
        const o = (0, a.ahead)(e, e.yaw + i, n);
        if (m.clear(e, o)) {
          ((t.x = o.x), (t.y = o.y), (t.guide = null));
          return;
        }
      }
    ((t.x = e.x), (t.y = e.y));
  }
  function ve() {
    for (const e of v)
      (c.ability(e.id, !1),
        (c.energy[e.id] = 0),
        Object.assign(e, { swimming: !0, combat: !1, action: null, ground: null, downed: !1 }));
  }
  function qe(e, t, r = L.tick.value) {
    ((oe = e), (K = null), (B = H = J = re = 0), (V = null));
    const n = !!e.flight,
      i = S(),
      o = v[1 - i.id],
      y = (o.x - i.x) * M(e.a) + (o.y - i.y) * q(e.a),
      x = t ? (o.id ? 1 : -1) : e.side || Math.sign(y) || (o.id ? 1 : -1),
      z = p.angle,
      d = p.pitch;
    ((f.active = !0),
      (U = null),
      (Y = 0),
      (ce = { r: p.target, e: p.height }),
      (he = c.targetPower.slice()),
      c.stop(),
      ve());
    const l = e.start.y < -950;
    ((k = f.stars = l ? se : Z),
      (f.piers = l ? R : Q),
      (f.found = k.filter((u) => u.taken).length),
      (m = l ? a.lake : a.water));
    const b = t ? (l ? { x: -404, y: -1751 } : { x: 0, y: -30 }) : e.start,
      g = t ? (l ? 2.684 : _) : e.a;
    for (const u of v)
      Object.assign(u, {
        x: b.x,
        y: b.y,
        yaw: g,
        z: -1.17,
        lift: 0,
        air: 0,
        hold: 0,
        wave: 0,
        wait: 0,
        salute: 0,
        look: 0,
        nod: 0,
        tilt: 0,
        bend: 0,
        paddle: 0,
        stroke: u.id * 1.72,
        guide: null,
        blocked: 0,
        surfRoll: 0,
        surfPitch: 0,
        waterline: NaN,
        buoyV: 0,
        flying: !1,
        glide: 0,
      });
    const h = S();
    if (
      (ge(h, v[1 - h.id], x),
      Object.assign(p, {
        angle: t ? g : z,
        height: t ? 0.211 : (0, a.clamp)(d, 0.117, 0.437),
        pitch: t ? 0.211 : (0, a.clamp)(d, 0.117, 0.437),
        distance: 3.48,
        target: 3.48,
        clearance: 3.48,
        rotate: 0,
      }),
      c.center.set(h.x, h.y, 0.37),
      me(),
      (F.visible = !0),
      D.clear(),
      (ee = t ? 0 : n ? 0.037 : 0.505),
      A.enter(h, m, r, t ? 0 : n ? 1.34 : 0.13),
      (f.near = !1),
      (f.pier = te(h, 'start')),
      n)
    )
      for (const u of v)
        ((u.vx = q(g) * G(3.7, e.speed || 0)), (u.vy = -M(g) * G(3.7, e.speed || 0)));
    for (const u of $) u.light.visible = k.includes(u) && !u.taken;
    if (f.found === k.length) {
      for (const u of k) u.taken = !1;
      f.found = 0;
    }
    (t &&
      w.banner(
        l ? '花谷溪流' : '星河入海',
        matchMedia('(pointer:coarse)').matches
          ? '拖动转向　·　收集海面星光'
          : 'WASD 游泳　·　按住 Shift 加速　·　F 靠岸',
        2.56
      ),
      be(0.03, !0),
      (c.state.place = l ? '花谷溪流' : '海港水道'));
  }
  function Ce(e, t = null) {
    const r = S(),
      n = t || N.climb(r, r.yaw, !0) || te(r, 'start');
    if (!e && (0, a.dist)(n.start, r) > 3.8)
      return (w.tip('游近木栈桥即可上岸，按 F 可直接返回最近的码头'), !1);
    ((F.visible = !1), A.leave(), (V = null), (K = null), (B = 0));
    const i = p.angle;
    for (const o of v)
      (Object.assign(o, { swimming: !1, paddle: 0, ground: Ae.road, guide: null }),
        c.ability(o.id, !!he[o.id]),
        de[o.id].value.set(1e4, 0, 0, 0));
    c.reset(
      {
        ...n.land,
        name: n.name,
        r: (0, a.clamp)(ce.r, 2.8, 4.6),
        e: (0, a.clamp)(ce.e, 0.13, 0.46),
        a: t ? i : n.a + _,
      },
      c.state.leader
    );
    for (const o of v) o.yaw = n.a + _;
    return ((f.active = !1), w.clear(), !0);
  }
  function we(e, t, r, n) {
    ((e.vx = (0, a.ease)(e.vx, t, 5.4, n)), (e.vy = (0, a.ease)(e.vy, r, 5.4, n)));
    const i = 1 + e.paddle * (0.114 * M(2 * e.stroke - 4.77) + 0.048 * M(e.stroke - 4.48)),
      o = e.vx * n * i,
      y = e.vy * n * i,
      x = m.slide(e, o, y);
    if (x < C(o, y) * 0.82 && e === S() && J <= 0) {
      const d = C(e.vx, e.vy);
      d > 1 &&
        ((J = 0.42),
        A.emit(e.x, e.y, -0.57 * d, 0.48, 0.93),
        D.hit({ x: e.x, y: e.y, z: e.waterline || 0 }, 0.15 * d));
    }
    ((e.v = (0, a.ease)(e.v, x / n, 8.66, n)),
      (e.paddle = (0, a.ease)(e.paddle, (0, a.smooth)(0.08, 1.86, e.v), 6.52, n)));
    const z = C(e.vx, e.vy);
    if (z > 0.21) {
      const d = (0, a.delta)(Math.atan2(e.vx, -e.vy) - e.yaw);
      e.yaw += (0, a.clamp)(d * (1 - Math.exp(-n * 8.24)), -5.43 * n, 5.43 * n);
    }
    return (
      (e.stroke = (e.stroke + n * (2.73 + G(e.v, 4.83) * 0.918)) % Me),
      (e.cycle = e.stroke / Me),
      (e.blocked = x < 0.05 * n && z > 0.64 ? e.blocked + n : 0),
      x
    );
  }
  function We(e, t, r) {
    const n = (0, a.dist)(e, t);
    (n > 12 || t.blocked > 2.3) && (ge(e, t), (t.blocked = 0));
    const i = (t.x - e.x) * M(e.yaw) + (t.y - e.y) * q(e.yaw),
      o = (t.lane = X(i) > 0.34 ? Math.sign(i) : t.lane || (t.id ? 1 : -1));
    let y = e;
    for (let g of [1.36, -1.36, _]) {
      const h = (0, a.ahead)(e, e.yaw + g * o, 1.31);
      if (m.clear(e, h)) {
        y = h;
        break;
      }
    }
    m.clear(t, y) || (y = (0, a.waypoint)(t, y, r, m.clear, m) || e);
    const x = (0, a.dist)(y, t),
      d = (0, a.clamp)((x - 0.09) * 6.74, 0, G(5.52, e.v + 2.48)) / I(1e-4, x),
      l = ((0, a.clamp)(0.95 - n) * 3.62) / I(0.01, n);
    we(t, (y.x - t.x) * d + (t.x - e.x) * l, (y.y - t.y) * d + (t.y - e.y) * l, r);
    const b = (0, a.dist)(e, t);
    if (b < 0.75 && b > 1e-4) {
      const g = (0.75 / b - 1) * 0.84;
      m.slide(t, (t.x - e.x) * g, (t.y - e.y) * g);
    }
  }
  function be(e, t = !1) {
    const r = S(),
      n = p,
      i = c.center;
    U && (U = n.rotate > 0 ? null : (0, ae.turnStep)(n, U, e));
    const o = q(n.angle),
      y = M(n.angle);
    ((n.pitch = (0, a.ease)(n.pitch, (0, a.clamp)(n.height, 0.025, 1.12), 17.7, e)),
      (n.distance = (0, a.ease)(n.distance, (0, a.clamp)(n.target, 2.14, 6.45), 7.4, e)));
    const x = v[1 - r.id],
      z = 0.26 * (0, a.smooth)(3.25, 1.2, (0, a.dist)(r, x));
    ((i.x = (0, a.ease)(i.x, r.x + o * 0.22 + z * (x.x - r.x), 14.8, e)),
      (i.y = (0, a.ease)(i.y, r.y - y * 0.22 + z * (x.y - r.y), 14.8, e)),
      (i.z = (0, a.ease)(
        i.z,
        0.461 + (0, a.smooth)(0.4, 1.08, n.pitch) * 0.16 + (r.waterline || 0) * 0.32,
        6.5,
        e
      )));
    let d = n.distance,
      l = n.pitch;
    X(i.x) < 15 && X(i.y - 16) < 10 && (l = G(l, 0.631));
    for (let h = 0.25; h < d; h += 0.164)
      if (!m.free(i.x - o * h * M(l), i.y + y * h * M(l))) {
        const u = m === a.lake ? 1.13 : 1.93,
          s = (0, a.smooth)(3.58, 2.27, h),
          O = G(1.025, Math.atan2(u, h));
        l += I(0, O - l) * s;
        const ne = G(3.69, I(2.68, n.distance));
        d = h - 0.1 + (ne - h + 0.1) * s;
        break;
      }
    const b = n.shorePitch ?? n.pitch;
    ((n.shorePitch = t
      ? l
      : (0, a.clamp)((0, a.ease)(b, l, l > b ? 16.3 : 9.6, e), b - 1.96 * e, b + 2.27 * e)),
      (l = n.shorePitch),
      (n.clearance = t ? d : (0, a.ease)(n.clearance, d, d < n.clearance ? 19 : 6.1, e)));
    const g = n.clearance;
    (T.position.set(i.x - o * g * M(l), i.y + y * g * M(l), I(0.46, i.z + g * q(l))),
      T.up.set(0, 0, 1),
      T.lookAt(i),
      (T.fov =
        45.5 +
        (0, a.smooth)(2.85, 4.3, r.v) * 4.22 +
        12 * (0, a.smooth)(2.44, 1.2, g) +
        14 * (0, a.smooth)(1.21, 0.5, T.aspect)),
      T.updateProjectionMatrix(),
      T.updateMatrixWorld(!0),
      L.trailLook.value.copy(i),
      (L.trailOn.value = 1));
  }
  function Te(e, t, r, n, i) {
    const o = S(),
      y = v[1 - o.id],
      x = I(1, Math.ceil(e * 60));
    if (o.y < -950 != (m === a.lake)) {
      ((m = o.y < -950 ? a.lake : a.water),
        (k = f.stars = m === a.lake ? se : Z),
        (f.piers = m === a.lake ? R : Q),
        (f.found = k.filter((s) => s.taken).length));
      for (const s of $) s.light.visible = k.includes(s) && !s.taken;
      A.enter(o, m, n, 0);
    }
    ((re += e), (J -= e));
    const z = p.angle,
      d = q(z),
      l = -M(z),
      b = (r ? 4.52 : 2.51) / I(1, C(t.x, t.y));
    for (let s = 0; s < x; s++)
      e > 0 &&
        ((f.distance += we(o, (d * t.y + l * t.x) * b, (l * t.y - d * t.x) * b, e / x)),
        We(o, y, e / x));
    for (const s of v) {
      const O = 0.012 + (0, a.clamp)(s.v / 4.48),
        ne = q(s.yaw),
        pe = -M(s.yaw),
        ke = 0.117 + 0.247 * s.paddle;
      de[s.id].value.set(s.x + ne * ke, s.y + pe * ke, O * ne, O * pe);
    }
    if ((A.step(v, o, e, n), ee > 0 && ((ee -= e), ee <= 0)))
      for (const s of v) {
        const O = oe.flight ? (0, a.clamp)(0.65 + oe.impact * 0.086, 0.86, 1.98) : 1.16;
        (D.hit({ x: s.x, y: s.y, z: s.waterline }, O),
          D.burst(s),
          A.emit(s.x, s.y, -3.97 * O, 0.84, 1),
          (s.buoyV = -1.88 * O));
      }
    D.step(e, v);
    for (const s of k)
      (!s.taken &&
        (0, a.dist)(s, o) < 1.38 &&
        ((s.taken = !0),
        f.found++,
        w.sound('swap'),
        f.found === k.length
          ? w.banner('星河圆满', '这片水域的星光已全部收集', 2.5)
          : w.tip('拾取星光　' + f.found + ' / ' + k.length)),
        (s.light.visible = !s.taken),
        (s.light.position.z = 0.421 + 0.113 * q(2.56 * n + s.y) + 0.68 * A.sample(s.x, s.y)));
    const g = C(t.x, t.y) > 0.31,
      h = ye(o, t),
      u = g && re > 0.56 ? N.climb(o, h) : null;
    return (
      (H = u ? H + e : 0),
      u && H > 0.135 && (K = u),
      (Y -= e),
      Y <= 0 && C(o.x, o.y + 400) > 2440
        ? (w.tip('已到外海尽头，按 F 返回最近的码头'), (Y = 5))
        : !u &&
          o.blocked > 0.37 &&
          Y <= 0 &&
          ((Y = 3.45),
          w.tip(
            m === a.lake
              ? '这里是浅滩，按 F 可返回岸边'
              : X(o.x) > 191 || o.y < -185 || o.y > 221
                ? '靠近低岸上岸，按 F 可返回码头'
                : '绕开船体与桥墩，按 F 可就近上岸'
          )),
      (f.pier = te(o, 'start')),
      (f.near = !!u || (0, a.dist)(o, f.pier.start) < 4.06),
      (c.state.place =
        m === a.lake
          ? '花谷溪流'
          : o.y < -63
            ? '绯帆外海'
            : X(o.y - 16) < 7
              ? '摘星桥下'
              : o.y > 25
                ? '北岸水巷'
                : o.y < -35
                  ? '绯帆港湾'
                  : '临河水道'),
      c.advanceTimers(e),
      be(e),
      c.pose(n),
      A.hands(v, e, D),
      w.swim(f, i, e),
      K
    );
  }
  return {
    state: f,
    coast: N,
    waves: A,
    approach: Oe,
    active: le,
    prime: je,
    enter: qe,
    pier: Fe,
    land: Ce,
    frame: Te,
    restore: ve,
    recenter() {
      ((U = (0, ae.turnTo)(p, S().yaw)), (p.rotate = 0), (p.height = 0.224));
    },
  };
}

export { Ye as createSwim };
