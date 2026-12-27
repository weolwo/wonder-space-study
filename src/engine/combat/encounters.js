import * as __dep_0 from '@/engine/world/paths.js';
import * as __dep_1 from '@/engine/combat/creatures.js';
import * as __dep_2 from '@/engine/world/atlas.js';

var A = __dep_0,
  Y = __dep_1,
  t = __dep_2;
const { sin: W, cos: we, min: ge, max: z, hypot: ke, abs: U, PI: X } = Math,
  be = {
    claw: { name: '裂爪', hp: 260, speed: 2.17, reach: 1.94, radius: 1.57, wind: 0.85, force: 18 },
    wisp: { name: '夜翎', hp: 235, speed: 1.74, reach: 9.6, radius: 1.65, wind: 1.09, force: 16 },
    lord: {
      name: '蚀月君主',
      hp: 2250,
      speed: 1.96,
      reach: 2.98,
      radius: 3.12,
      wind: 1.16,
      force: 32,
    },
  };
function ye() {
  if (!window.__lens || !Number.isFinite(window.__adventureSeed)) return Math.random;
  let u = window.__adventureSeed >>> 0;
  return () => (u = (Math.imul(u, 1664525) + 1013904223) >>> 0) / 4294967296;
}
function ve(u, d, s, h, b, $, p) {
  const { sc: Z, T: B } = u,
    { nav: y, party: j } = d,
    q = () => j[s.lead],
    F = { claw: [], wisp: [], lord: [] },
    M = (e, o) => y.clear(e, o, 0.285),
    O = (e, o) => y.clear(e, o, 0.145),
    m = (e) => e[Math.floor(e.length * p())],
    G = (e) => {
      const o = [];
      for (let n = 0; n < e.cells.length; n++) {
        if (e.cells[n] < 2) continue;
        const { x: r, y: a } = e.coord(n);
        (e === t.town
          ? U(r) < 64.9 && a < 50
          : a >= -1839 && a <= -1599 && U(r - u.river(a)) < 48) && o.push(n);
      }
      return o;
    },
    ee = new Map([
      [t.town, G(t.town)],
      [t.meadow, G(t.meadow)],
    ]),
    P = [];
  let _ = 0,
    x = 0;
  function oe(e) {
    const o = [];
    for (const r of ['claw', 'claw', 'claw', 'wisp', 'wisp', 'lord']) {
      const a = (0, Y.createCreature)(B, r);
      (a.root.position.set(e.x, e.y, e.z), Z.add(a.root), F[r].push(a), o.push(a));
    }
    const n = b();
    return (
      n.place({ ...e, kind: 'claw', wind: 0.73, aim: e, range: 1.74 }, 1),
      () => {
        for (const r of o) r.root.removeFromParent();
        (n.place({ ...e, wind: 0 }, 0), P.push(n));
      }
    );
  }
  function te(e) {
    const o = F[e.kind].pop() || (0, Y.createCreature)(B, e.kind);
    ((e.rig = o),
      (e.floor = P.pop() || b()),
      Z.add(o.root),
      (o.root.visible = !1),
      s.mobs.push(e),
      h.add(e));
  }
  function S(e) {
    e.rig &&
      (e.rig.root.removeFromParent(),
      F[e.kind].length < 5 ? F[e.kind].push(e.rig) : e.rig.dispose(),
      P.length < 12 ? (e.floor.place({ ...e, wind: 0 }, 0), P.push(e.floor)) : e.floor.dispose(),
      h.remove(e),
      s.mobs.splice(s.mobs.indexOf(e), 1),
      (e.rig = e.floor = null));
  }
  function H() {
    for (const e of [...s.mobs]) S(e);
    ((s.camps = []), (s.boss = null), (_ = x = 0));
  }
  function J(e, o, n) {
    return (
      s.camps.every((r) => r === n || (0, t.dist)(r, e) > o) &&
      j.every((r) => (0, t.dist)(r, e) > 4.9)
    );
  }
  function L(e, o, n = !1, r = null) {
    let a = null,
      i = 1e6;
    const c = n ? 10 : 8,
      l = (p() - 0.5) * 0.54;
    for (let f = 0; f < 42; f++) {
      const v = o + l + (f % 2 ? 1 : -1) * Math.ceil(f / 2) * 0.15;
      for (let w of [c + p() * 2, c - 1.6, c - 3.5, 5.4, 12]) {
        const k = U((0, t.delta)(o + l - v)) + 0.108 * U(w - c);
        if (k >= i) continue;
        const g = (0, t.ahead)(e, v, w);
        !(0, t.region)(e).free(g.x, g.y) ||
          !y.free(g.x, g.y, n ? 0.78 : 0.46) ||
          !M(e, g) ||
          !J(g, n ? 3.6 : 7, r) ||
          ((a = g), (i = k));
      }
      if (i < 0.17) break;
    }
    return a;
  }
  function D(e, o, n, r) {
    for (let a = 0; a < 160; a++) {
      const i = n ? (0, t.ahead)(n, p() * 2 * X, 3.5 + p() * 7.5) : e.coord(m(ee.get(e)));
      if (e.free(i.x, i.y) && y.free(i.x, i.y, 0.59) && J(i, o, r) && (!n || M(n, i))) return i;
    }
  }
  function Q(e, o, n, r) {
    const a = be[o],
      i = {
        ...(0, t.point)(n),
        kind: o,
        spec: a,
        camp: e,
        home: (0, t.point)(n),
        hp: a.hp,
        spawn: 0,
        hit: 0,
        stun: 0,
        marked: 0,
        move: 0,
        wind: 0,
        cd: 0.7 + r * 0.42,
        range: 0,
        age: 0,
        death: 0,
        turn: 0,
        stuck: 0,
        strike: 0,
        mode: 'patrol',
        patrol: p() * 3,
        yaw: (0, t.dir)(n, q()),
        phase: p() * 5,
        seen: !1,
      };
    return ((i.z = (0, A.road)(i.x, i.y, !0)), (i.home.z = i.z), e.members.push(i), i);
  }
  function R(e, o, n = !1) {
    Object.assign(e, (0, t.point)(o), { members: [], respawn: 0 });
    const r = Q(e, n ? 'lord' : p() < 0.84 ? 'claw' : 'wisp', o, 0);
    if (n) return ((r.spawn = 0.89), r);
    for (let a = 0, i = p() < 0.26 ? 2 : 1; a < i; a++)
      for (let c = 0; c < 14; c++) {
        const l = (0, t.ahead)(o, p() * 2 * X, 1.94 + p() * 1.78);
        if (!(
          !y.free(l.x, l.y, 0.46) ||
          !M(l, o) ||
          e.members.some((f) => (0, t.dist)(f, l) < 1.75) ||
          j.some((f) => (0, t.dist)(f, l) < 4.7)
        )) {
          Q(e, r.kind === 'claw' && !a && p() < 0.63 ? 'wisp' : 'claw', l, a + 1);
          break;
        }
      }
  }
  function I(e, o = !1) {
    if (!e) return;
    const n = { field: (0, t.region)(e), boss: o };
    return (s.camps.push(n), R(n, e, o));
  }
  function ne() {
    H();
    const e = q();
    I(L(e, d.camera.angle));
    for (const o of [
      t.routes[4],
      t.routes[0],
      t.routes[2],
      t.routes[3],
      t.routes[6],
      t.routes[7],
      t.routes[1],
      { x: 23.4, y: -10 },
      { x: -24, y: -42 },
    ])
      s.camps.some((n) => (0, t.dist)(o, n) < 11) || I(D((0, t.region)(o), 10.2, o));
    for (const [o, n, r] of [
      [t.town, 18, 15.4],
      [t.meadow, 22, 15.8],
    ])
      for (; s.camps.filter((a) => a.field === o).length < n;) {
        const a = D(o, r);
        if (!a) break;
        I(a);
      }
    ((s.threshold = 6), C(!0));
    for (const o of s.mobs) o.spawn = 0.47 + p() * 0.28;
  }
  function se(e) {
    if (((e.death = 0.46), (e.wind = 0), s.kills++, e === s.boss)) {
      ((s.boss = null),
        s.lords++,
        (s.threshold = s.kills + 6),
        (x = 0),
        h.banner('月蚀退散', '姐妹恢复全部生命　·　继续追猎或按 T 回到晴昼', 3),
        h.sound('won'));
      for (const o of s.heroes) ((o.hp = o.max), (o.cd = 0));
    } else
      !s.boss &&
        s.kills >= s.threshold &&
        !x &&
        ((x = s.time + 1.65), h.banner('月蚀将至', '蚀月君主正在靠近', 1.68));
    e.camp.members.every((o) => !o.hp) && (e.camp.respawn = s.time + 36 + p() * 23);
  }
  function C(e = !1) {
    const o = q();
    if (e) for (const i of [...s.mobs]) (0, t.dist)(o, i) > 29 && (T(i), S(i));
    if (x && s.time >= x) {
      const i = L(o, d.camera.angle, !0) || D((0, t.region)(o), 3.5, o);
      i &&
        ((s.boss = I(i, !0)),
        K(s.boss, o),
        (x = 0),
        h.sound('spawn'),
        h.banner('蚀月君主', '看准红圈，闪避重击', 1.55));
    }
    const n = [];
    let r = null,
      a = 1 / 0;
    for (let i = s.camps.length - 1; i >= 0; i--) {
      const c = s.camps[i];
      if (c.respawn && c.boss && c.members.every((l) => !l.rig)) {
        s.camps.splice(i, 1);
        continue;
      }
      if (c.respawn && c.respawn <= s.time && (0, t.dist)(o, c) > 16) {
        const l = D(c.field, 11, null, c);
        l ? R(c, l) : (c.respawn += 4);
      }
      for (const l of c.members) {
        if (!l.hp) continue;
        const f = (0, t.dist)(l, o);
        (f < a && ((r = l), (a = f)),
          f > 34 && l.rig && (T(l), S(l)),
          (f <= 27 || l.rig) &&
            ((l.distance = f), l.rig || n.push(l), (l.seen = f < 17.5 && O(o, l))));
      }
    }
    n.sort((i, c) => i.distance - c.distance);
    for (const i of n) {
      if (s.mobs.length >= 11 && i.distance > 14) break;
      te(i);
    }
    ((s.nearest = r), (s.nearestD = a), (_ = 0.155));
  }
  function T(e) {
    e.hp &&
      Object.assign(e, (0, t.point)(e.home), {
        mode: 'patrol',
        impact: null,
        wind: 0,
        mark: 0,
        marked: 0,
        stun: 0,
        hit: 0,
        strike: 0,
        echo: !1,
        target: null,
        guide: null,
        hp: e.spec.hp,
        enraged: !1,
        turn: 0,
        stuck: 0,
        goal: null,
        cd: 0.93,
        spawn: 0,
        move: 0,
      });
  }
  function re(e) {
    const o = (0, t.clamp)(1 - e.spawn / 0.57) * (0, t.clamp)(e.hp ? 1 : e.death / 0.43);
    ((e.rig.root.visible = o > 0.005), e.rig.root.position.set(e.x, e.y, e.z));
    const n = e.impact,
      r = n ? n.weight * Math.exp(-10.17 * n.start) * W(27 * n.start) : 0;
    (e.rig.root.rotation.set(
      n ? -n.y * r : 0,
      n ? n.x * r : 0,
      e.yaw + (n?.side || 0) * r * 0.625,
      'XYZ'
    ),
      e.rig.root.scale.setScalar(z(0.001, o)),
      e.rig.update(s.time + e.phase, {
        move: e.move,
        wind: e.wind,
        strike: e.strike,
        hit: e.hit,
        marked: (0, t.clamp)(e.marked * 3),
        stun: (0, t.clamp)(e.stun * 4),
      }),
      e.floor.place(e, o));
  }
  function E(e, o, n, r) {
    const a = (0, t.dist)(e, o),
      i = M(e, o) ? o : (0, t.waypoint)(e, o, r, M);
    if (!i) {
      e.stuck += r;
      return;
    }
    const c = (0, t.dir)(e, i);
    e.yaw += (0, t.delta)(c - e.yaw) * (1 - Math.exp(-r * 9));
    let l = W(c),
      f = -we(c);
    for (const k of s.mobs) {
      if (k === e || !k.hp) continue;
      const g = (0, t.dist)(k, e),
        V =
          ((0, t.clamp)(1 - g / (e.kind === 'lord' || k.kind === 'lord' ? 2.25 : 1.41)) * 1.62) /
          z(0.001, g);
      ((l += (e.x - k.x) * V), (f += (e.y - k.y) * V));
    }
    const v = ge(n * r, a) / z(1, ke(l, f)),
      w = y.move(e, l * v, f * v, 0.279);
    ((e.z = (0, A.road)(e.x, e.y, !0)),
      (e.move = (0, t.ease)(e.move, (0, t.clamp)(w / (r * e.spec.speed || 1)), 12, r)),
      (e.stuck = w < r * 0.14 ? e.stuck + r : 0));
  }
  function K(e, o) {
    if (!(!e.hp || e.mode === 'return' || !o || o.downed))
      for (const n of e.camp.members)
        n.hp &&
          n.mode === 'patrol' &&
          ((n.target = o), (n.mode = 'pursuit'), (n.stuck = 0), (n.goal = null));
  }
  function ie(e, o) {
    const n = e.impact;
    if (n) {
      if (((n.start += o), n.start > 0.417)) e.impact = null;
      else if (n.left > 0.001) {
        const c = n.left * (1 - Math.exp(-18.6 * o));
        (y.move(e, n.x * c, n.y * c, 0.279), (n.left -= c), (e.z = (0, A.road)(e.x, e.y, !0)));
      }
    }
    if (!e.hp) {
      ((e.death -= o), e.death <= 0 && S(e));
      return;
    }
    const r = e.kind === 'lord';
    e.age += o;
    for (const c of ['marked', 'cd', 'stun', 'spawn', 'patrol']) e[c] = z(0, e[c] - o);
    if (
      ((e.hit = z(0, e.hit - 5.4 * o)),
      (e.strike = z(0, e.strike - 2.64 * o)),
      e.spawn > 0 || e.stun > 0 || e.strike > 0)
    ) {
      e.move = (0, t.ease)(e.move, 0, 12, o);
      return;
    }
    if (e.wind) {
      ((e.wind += o / (e.echo ? 0.75 : e.enraged ? 0.96 : e.spec.wind)),
        e.wind >= 1 &&
          ((e.wind = 0),
          (e.strike = 1),
          (e.echo = e.followUp),
          (e.cd = e.echo ? 0.22 : e.kind === 'wisp' ? 2.04 : e.enraged ? 0.8 : r ? 1.21 : 1.48),
          $(e)));
      return;
    }
    const a = q(),
      i = (0, t.dist)(a, e);
    if ((e.mode === 'patrol' && i < (r ? 16 : 9.65) && O(a, e) && K(e, a), e.mode === 'pursuit')) {
      const c = j[1 - s.lead],
        l = !c.downed && (0, t.dist)(c, e) + (e.target === c ? 0.12 : 1.46) < i && O(e, c) ? c : a;
      e.target = l;
      const f = (0, t.dist)(l, e),
        v = O(e, l),
        w = r && (e.echo || e.turn % 3 === 2);
      i > (r ? 29 : 19.5) || (0, t.dist)(e.home, e) > (r ? 36 : 22) || e.stuck > 2.2
        ? ((e.mode = 'return'), (e.target = null), (e.guide = null), (e.stuck = 0), (e.echo = !1))
        : v && f <= (w ? 10 : e.spec.reach) && e.cd <= 0
          ? ((e.aim = w || !r ? (0, t.point)(l) : (0, t.point)(e)),
            (e.range = w ? (e.echo ? 1.9 : 2.24) : e.spec.radius),
            (e.wind = 0.001),
            (e.move = 0),
            (e.followUp = !!(e.enraged && w && !e.echo)),
            e.echo || e.turn++)
          : v && f < (r ? 2.16 : e.kind === 'wisp' ? 6.73 : 1.29)
            ? ((e.move = (0, t.ease)(e.move, 0, 13, o)),
              (e.stuck = 0),
              (e.yaw += (0, t.delta)((0, t.dir)(e, l) - e.yaw) * (1 - Math.exp(-o * 8))))
            : E(e, l, e.spec.speed * (f > 10 ? 1.55 : 1) * (e.enraged ? 1.32 : 1), o);
    } else if (e.mode === 'return') {
      if ((0, t.dist)(e, e.home) < 0.32 || e.stuck > 3) {
        T(e);
        return;
      }
      E(e, e.home, 3.82, o);
    } else if (e.patrol) e.move = (0, t.ease)(e.move, 0, 6, o);
    else if (e.goal)
      (0, t.dist)(e, e.goal) < 0.25 || e.stuck > 0.73
        ? ((e.goal = null), (e.patrol = 1.14 + p() * 2.8), (e.stuck = 0))
        : E(e, e.goal, 0.78, o);
    else {
      const c = (0, t.ahead)(e.home, p() * X * 2, 1.15 + p() * 2.16);
      M(e, c) && y.free(c.x, c.y, 0.37) ? (e.goal = c) : (e.patrol = 0.63);
    }
  }
  function ce(e) {
    ((_ -= e), _ <= 0 && C());
    for (let o = s.mobs.length - 1; o >= 0 && s.phase === 'fight'; o--) ie(s.mobs[o], e);
  }
  function ae() {
    for (const e of [...s.mobs]) (T(e), S(e));
    _ = 0;
  }
  return {
    reserve: oe,
    begin: ne,
    stream: C,
    step: ce,
    animate: re,
    onKill: se,
    reset: H,
    suspend: ae,
    alert: K,
  };
}

export { ve as createEncounters, ye as randomSource };
