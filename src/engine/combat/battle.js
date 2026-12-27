import * as __dep_0 from '@/engine/combat/kinetics.js';
import * as __dep_1 from '@/engine/world/paths.js';
import * as __dep_2 from '@/engine/combat/magic.js';
import * as __dep_3 from '@/engine/combat/ground.js';
import * as __dep_4 from '@/engine/combat/encounters.js';
import * as __dep_5 from '@/engine/combat/partner.js';
import * as __dep_6 from '@/engine/combat/finale.js';
import * as __dep_7 from '@/engine/world/atlas.js';
import * as __dep_8 from '@/engine/combat/impact.js';
import * as __dep_9 from '@/engine/combat/playingCards.js';
import * as __dep_10 from '@/engine/combat/cadence.js';

var S = __dep_0,
  q = __dep_1,
  Ye = __dep_2,
  qe = __dep_3,
  re = __dep_4,
  Fe = __dep_5,
  Pe = __dep_6,
  a = __dep_7,
  ne = __dep_8,
  ae = __dep_9,
  D = __dep_10;
const { sin: Q, cos: se, hypot: ie, min: M, max: x, abs: te, PI: et, atan2: tt } = Math,
  nt = [
    { basic: 'card', skill: 'deck', ult: 'crown' },
    { basic: 'cut', skill: 'rush', ult: 'moon' },
  ],
  ot = ['吴欣然', '苏婉忆'];
function st(C, d, u, b) {
  const { T: P, sc: be, cam: ge } = C,
    { party: j, nav: z, camera: y } = d;
  y.reducedMotion = u.reduced;
  const T = (0, Ye.createMagic)(P, be),
    we = (0, qe.makeGround)(P, be, q.road),
    ke = (0, re.randomSource)(),
    s = { phase: 'off', mobs: [], heroes: [], camps: [], time: 0, lead: 0, sensitivity: 1 },
    v = () => j[d.state.leader],
    H = () => s.phase === 'fight',
    F = (0, re.createEncounters)(C, d, s, u, we, We, ke),
    U = (0, ne.feedback)(C, j, u),
    Xe = (0, Fe.createPartner)(d, s, J, ue),
    R = (0, Pe.createFinale)(C, d, u, s),
    X = (0, D.inputBuffer)();
  let xe = 0,
    V = [],
    E = [],
    G = 0,
    I = null,
    ce = !1,
    K = 0,
    B = 0,
    N = 0,
    oe,
    ye,
    W = null,
    Z = 0;
  const $ = () => {
      ((ce = !1), (G = 0), X.clear(), (I = null), (W = null));
    },
    Ie = () => [6, 7, 4, 1, 2][Math.floor(ke() * 5)];
  function Be() {
    R.warm();
    const e = (0, a.point)(j[0]),
      t = F.reserve(e),
      o = j.map((n) => ({ ...n, combat: !0 }));
    (d.previewPair(0, o, 1),
      d.previewPair(0.32, o, 1),
      T.cast('deck', e, (0, a.ahead)(e, 0, 1)),
      T.update(0.24));
    try {
      (C.show(0.3, 40),
        d.lookAt(-1.63, 0.43, 4.36, !0),
        d.previewPair(0.49, o, 1),
        C.show(0.35, 40));
    } finally {
      (d.reset(0, 0), T.update(8), t(), d.halt());
    }
  }
  function ve() {
    ((s.lead = d.state.leader), (s.focus = s.lastImpact = null), (Z = 0));
    for (const e of j) {
      const t = s.heroes[e.id];
      (e.id || (e.cardCursor = t.cardCursor ?? 0),
        Object.assign(e, {
          combat: !0,
          action: null,
          quarry: null,
          face: null,
          think: 0,
          guide: null,
          downed: !t.hp,
          salute: 0,
          wave: 0,
          hold: 0,
          speedFov: 0,
          look: 0,
          tilt: 0,
          nod: 0,
        }),
        e.flying || Object.assign(e, { lift: 0, air: 0, ground: q.road }),
        (t.lock = 0),
        (t.chain = t.expiry = t.counter = t.rejoin = 0),
        (e.coastX = e.coastY = 0),
        (t.iframes = 1.22),
        (t.thinkAt = s.time + 0.51),
        t.hp || ee(e, 'down', e.yaw),
        d.ability(e.id, !0));
    }
    ((y.encounter = 0), b.airborne() || (d.stop(), d.lookAt(y.angle, 0.307, 5.08, !0)));
  }
  function Ce() {
    s.phase !== 'off' && le();
    const e = v();
    ((oe = b.airborne()
      ? { ...b.takeoff() }
      : { name: d.state.place, x: e.x, y: e.y, a: y.angle, r: y.target, e: y.height }),
      (ye = d.targetPower.slice()));
    const t = j.map((o, n) => ({
      hp: n ? 175 : 155,
      max: n ? 175 : 155,
      mp: 45,
      cd: 0,
      assistCd: 0,
      iframes: 0,
      chain: 0,
      expiry: 0,
      lock: 0,
      dodge: 0,
      thinkAt: 0,
      hits: 0,
      autoHits: 0,
      autoSkills: 0,
      intent: '随行',
      downAt: 0,
    }));
    (Object.assign(s, {
      heroes: t,
      time: 0,
      kills: 0,
      links: 0,
      lords: 0,
      phase: 'fight',
      combo: 0,
      comboTime: 0,
      best: 0,
      lastCombat: 0,
      heal: 0,
      perfect: 0,
    }),
      ve(),
      F.begin(),
      u.banner(
        d.state.place + ' · 血月',
        matchMedia('(pointer:coarse)').matches
          ? '滑动转向　·　长按普攻　·　搭档自动协战'
          : '右键拖动转向　·　长按左键连击　·　Shift 闪避',
        2.72
      ),
      u.sound('spawn'));
  }
  function je() {
    R.cancel();
    for (const e of E) e.ring?.dispose();
    ((E = []), (V = []), (K = B = N = 0), (s.focus = null), $(), U.reset(), T.update(8));
    for (const e of j)
      (Object.assign(e, {
        combat: !1,
        action: null,
        face: null,
        quarry: null,
        guide: null,
        downed: !1,
        speedFov: 0,
      }),
        d.ability(e.id, !!ye[e.id]));
    (!b.airborne() && !v().swimming && d.stop(), u.clear());
  }
  function le() {
    s.phase !== 'off' &&
      ((s.phase = 'off'),
      F.reset(),
      je(),
      !b.airborne() && !v().swimming && d.lookAt(y.angle, oe.e, oe.r));
  }
  function Me() {
    (F.suspend(), je());
  }
  function ze() {
    (ve(), F.stream(!0));
  }
  function He(e) {
    (Me(),
      d.reset(e, s.lead),
      ze(),
      (s.combo = 0),
      (s.comboTime = 0),
      u.banner(e.name, '血月追猎　·　击败 ' + s.kills, 1.64));
  }
  function Ue() {
    (le(), d.reset(oe, 0), Ce());
  }
  function _(e = v()) {
    let t = null,
      o = 1 / 0;
    for (const n of s.mobs) {
      if (n.hp <= 0 || n.spawn > 0.39) continue;
      const i = (0, a.dist)(e, n),
        r = te((0, a.delta)((0, a.dir)(e, n) - y.angle));
      if (i > 15.4 || (i > 4.05 && r > 1.51) || (i > 2.25 && r > 2.45)) continue;
      const f =
        i +
        M(3.75, i * 0.78) * r * 0.99 -
        (n === s.focus ? 0.66 : 0) -
        (e.id && n.marked > 0 ? 0.53 : 0);
      f < o && z.clear(e, n, 0.15) && ((t = n), (o = f));
    }
    return t;
  }
  function Te(e) {
    const t = e.action,
      o = s.heroes[e.id];
    if (
      t &&
      (!t.sent &&
        t.release &&
        (t.effect && (t.effect.fade = 0.095),
        (t.kind === 'rush' || t.kind === 'deck') &&
          (t.auto ? (o.assistCd = M(o.assistCd, 1.68)) : (o.cd = M(o.cd, 0.76))),
        t.counter && (o.counter = x(o.counter, s.time + 0.31))),
      t.slide)
    ) {
      const { vx: n = 0, vy: i = 0 } = t.slide,
        r = M(0.54, 5.33 / x(0.01, ie(n, i)));
      ((e.coastX = n * r), (e.coastY = i * r));
    }
  }
  function ee(e, t, o, n = 0) {
    return (
      Te(e),
      (e.action = {
        ...(0, D.rhythm)(t, n),
        kind: t,
        progress: 0,
        elapsed: 0,
        combo: n,
        angle: o,
        strong: t === 'crown' || t === 'moon' || t === 'fall',
      })
    );
  }
  function fe(e, t = !1) {
    if (e === d.state.leader || !s.heroes[e].hp || (!t && (Z > 0 || b.f.plunge))) return;
    (d.swap(e), (s.lead = e), (s.focus = null), X.clear(), (I = null), (G = 0), (Z = 0.34));
    const o = s.heroes[e],
      n = j[e];
    ((n.face = null),
      (n.quarry = null),
      (n.guide = null),
      !n.action?.strong && n.action?.sent && (o.lock = M(0.12, o.lock)),
      (o.iframes = x(o.iframes, 0.36)),
      (s.heroes[1 - e].thinkAt = s.time + 0.19),
      u.sound('swap'));
  }
  function de(e, t, o, n, i = 0) {
    const r = (0, a.point)(e);
    return (
      z.move(r, Q(t) * o, -se(t) * o),
      (r.z = (0, q.road)(r.x, r.y, !0)),
      (e.action.slide = { x: r.x - e.x, y: r.y - e.y, duration: n, delay: i, last: 0 }),
      r
    );
  }
  function ue(e, t, o = !1) {
    const n = s.heroes[e.id];
    if (n.dodge > 0 || e.downed || !H() || (e.action?.strong && e.action.progress < 0.68))
      return !1;
    const i =
      !o &&
      s.mobs.some(
        (w) =>
          w.hp && w.wind > 0.68 && (0, a.dist)(w.aim, e) < w.range + 0.34 && z.clear(w.aim, e, 0.09)
      );
    i &&
      ((n.mp = M(100, n.mp + 20)),
      s.perfect++,
      (n.counter = s.time + 1.78),
      (N = 0.195),
      u.banner('极限闪避', '星能 +20　·　下一击强化', 1.02),
      u.sound('perfect'));
    const r = (0, a.delta)(t - e.yaw),
      f = se(r),
      h = (0, a.smooth)(-0.05, 0.93, f),
      l = ee(e, 'dodge', e.yaw + r * h * 0.84);
    ((l.strafe = Q(r)),
      (l.forward = f),
      (l.perfect = i),
      (l.lead = Math.abs(l.strafe) > 0.32 ? Math.sign(l.strafe) : e.cycle % 1 < 0.5 ? -1 : 1));
    const g = de(e, t, 3.33, S.beats.dodge.duration, S.beats.dodge.delay);
    return (
      (n.iframes = 0.443),
      (n.dodge = o ? 2.15 : 0.96),
      (n.lock = l.link),
      (n.rejoin = s.time + 0.72),
      n.expiry > s.time && (n.expiry = x(n.expiry, s.time + 1.016)),
      o || (X.clear(), (K = 0), (I = null)),
      T.cast('dodge', e, g, e.id),
      u.sound('dodge'),
      !0
    );
  }
  function De(e, t, o, n) {
    const i = n
        ? (0, a.clamp)((0, a.dist)(e, o) - (n.kind === 'lord' ? 1.32 : 0.992), 0, 7.42)
        : 5.8,
      r = se(t),
      f = Q(t),
      h = 1.64 * (1 - (0, a.smooth)(0.32, 2.01, i));
    let l = i,
      g = t;
    if (h > 0.01) {
      const k = e.action.combo === 1 ? -1 : 1;
      for (const p of [k, -k]) {
        const O = f * i + r * h * p,
          Y = -r * i + f * h * p,
          A = (0, a.point)(e);
        z.move(A, O, Y);
        const L = (0, a.dist)(A, e);
        L > l + 0.045 && z.clear(e, A, 0.258) && ((l = L), (g = (0, a.dir)(e, A)));
      }
    }
    const w = e.action,
      c = de(e, g, l, S.beats.rush.duration, S.beats.rush.delay);
    w.strafe = Q(g - t);
    const m = s.heroes[e.id];
    return (
      (w.lead =
        te(w.strafe) > 0.24 ? Math.sign(w.strafe) : m.expiry > s.time && m.chain === 1 ? 1 : -1),
      (w.endAngle = n && (0, a.dist)(c, o) > 0.4 ? (0, a.dir)(c, o) : t),
      c
    );
  }
  function J(e, t, o, n = !1) {
    const i = e.id,
      r = s.heroes[i],
      f = t === 'basic',
      h = t === 'skill',
      l = nt[i][t];
    if (!l || !H() || e.downed) return !1;
    if (!n && b.airborne())
      return !f || !b.plunge(o)
        ? !1
        : ((r.iframes = x(0.32, r.iframes)),
          (r.lock = 0.32),
          (r.chain = r.expiry = 0),
          u.title('fall'),
          u.sound('rush'),
          !0);
    if (h && (n ? r.assistCd : r.cd) > 0) return !1;
    if (t === 'ult' && r.mp < 100) return (u.tip('命中积攒星能，满 100 释放终结技'), !1);
    const g = f && r.expiry > s.time ? r.chain : 0;
    (h &&
      (n ? ((r.assistCd = i ? 6.8 : 7.1), r.autoSkills++) : (r.cd = i ? 4.2 : 5),
      r.expiry > s.time && (r.expiry = x(r.expiry, s.time + 1.22))),
      t === 'ult' && ((r.mp = 0), (r.iframes = 1.19), (r.chain = r.expiry = 0)),
      n || (s.focus = o));
    const w = o ? (0, a.dir)(e, o) : y.angle,
      c = o ? (0, a.point)(o) : (0, a.ahead)(e, w, i ? 2.4 : 6),
      m = (0, a.point)(e);
    m.z += e.lift;
    const k = f && r.rejoin > s.time,
      p = ee(e, l, w, g),
      O = !n && r.counter > s.time && (f || h);
    if (
      (Object.assign(p, { auto: n, basic: f, focus: o, aim: c, from: m, follow: k, counter: O }),
      i || (p.firstCard = e.cardCursor),
      O && (r.counter = 0),
      f && (r.rejoin = 0),
      (r.lock = p.link),
      l === 'cut')
    ) {
      const Y = o?.kind === 'lord' ? 1.302 : g === 2 ? 0.922 : 0.976,
        A = o
          ? (0, a.clamp)((0, a.dist)(e, c) - Y, 0, k ? 2.56 : g === 2 ? 1.83 : 1.69)
          : [0.261, 0.338, 0.41][g];
      de(e, w, A, p.release + 0.028, 0.019);
    } else if (l === 'rush') {
      const Y = De(e, w, c, o);
      ((r.iframes = x(r.iframes, 0.405)), (p.effect = T.cast(l, m, Y)));
    } else
      l !== 'card' &&
        ((p.effect = T.cast(l, m, i ? m : c)), i || (p.effect.firstCard = p.firstCard));
    return !n && t === 'ult' && R.begin(e, p)
      ? ($(), !0)
      : (l !== 'card' && u.sound(l, g), !f && !n && u.title(l), !0);
  }
  function Ee(e, t) {
    const { kind: o, angle: n, combo: i, auto: r, focus: f, aim: h, from: l, counter: g } = t,
      w = e.id,
      c = s.heroes[w],
      m = { id: w, kind: o, combo: i, auto: r, counter: g, source: (0, a.point)(e) };
    ((t.sent = !0),
      w ||
        ((c.cardCursor = e.cardCursor = (t.firstCard + (0, ae.cardsUsed)(o, i)) % 52),
        (c.dealt = { when: s.time, first: t.firstCard, count: o === 'card' && i !== 2 ? 1 : 3 })),
      t.basic && ((c.chain = (i + 1) % 3), (c.expiry = s.time + 0.986), (c.lastBeat = s.time)));
    const k = (p, O, Y, A, L = {}) => {
      const Se = { ...m, location: O, radius: Y, amount: A + (g ? 28 : 0), ...L };
      p > 0 ? V.push({ ...Se, t: s.time + p }) : he(Se);
    };
    if (o === 'card') {
      const p = C.pair.girls[0].weapons.slice(0, i === 2 ? 3 : 1).map((L) => L.release()),
        O = (0, a.dist)(p[0], e) < 1.06 ? p[0] : { ...(0, a.point)(e), z: e.z + 1.3 },
        Y = f?.hp && z.clear(e, f, 0.1) ? (0, a.point)(f) : h,
        A = T.cast(o, O, Y, i);
      ((A.firstCard = t.firstCard),
        O === p[0] && (A.launch = p),
        (A.t = 0.05 - (s.time - xe)),
        u.sound('card', i),
        k(ae.flightTime, Y, i === 2 ? 1.82 : 1.17, [20, 23, 34][i], {
          tracked: f,
          bolt: A,
          mark: i === 2,
        }));
    } else if (o === 'deck') k(0.014, h, 3.5, 46, { mark: !0 });
    else if (o === 'crown')
      for (let p = 0; p < 4; p++) k(0.04 + p * 0.245, h, 6, p === 3 ? 61 : 36, { mark: !0 });
    else
      o === 'cut'
        ? k(0, (0, a.point)(e), i === 2 ? 2.02 : 1.55, [25, 28, 41][i], i === 2 ? {} : { angle: n })
        : o === 'rush'
          ? ((c.rejoin = s.time + 0.67), k(0, (0, a.point)(e), 2.48, 65, { trail: l, stun: 0.76 }))
          : o === 'moon' && k(0, l, 5.5, 197, { stun: 1.48 });
  }
  function me(e) {
    !H() ||
      s.cinema ||
      v().downed ||
      (!b.airborne() && v().action?.strong) ||
      (b.airborne() || Te(v()),
      b.jump(e),
      b.airborne() && ($(), (s.heroes[s.lead].lock = 0), (v().coastX = v().coastY = 0)));
  }
  function Ge(e, t) {
    const o = e.id,
      n = s.heroes[o],
      i = (0, a.point)(e),
      r = { ...i, z: i.z + M(4, t) };
    (T.cast('fall', r, i, o),
      he({
        id: o,
        kind: 'fall',
        location: i,
        radius: 3.42 + M(1, t * 0.077),
        amount: (o ? 72 : 59) + Math.round(M(48, t * 5)),
        mark: !o,
        stun: o ? 0.5 : 0.22,
      }),
      (n.lock = 0.17),
      (n.iframes = x(0.265, n.iframes)),
      (n.chain = n.expiry = 0),
      (B = x(B, 0.063)));
  }
  function Ke(e, t) {
    if (!H() || s.cinema) return;
    const o = v(),
      n = s.heroes[o.id];
    if (b.airborne()) {
      e === 'hop'
        ? me(!1)
        : e === 'basic'
          ? !J(o, e, _()) && !b.f.plunge && (G = s.time + 0.156)
          : (e === 'switch' || e === 'sis0' || e === 'sis1') &&
            (b.f.plunge || fe(e === 'switch' ? 1 - s.lead : +e.at(-1)));
      return;
    }
    if (e === 'switch' || e === 'sis0' || e === 'sis1') fe(e === 'switch' ? 1 - s.lead : +e.at(-1));
    else if (e === 'dodge') {
      const i = y.angle + (ie(t.x, t.y) > 0.1 ? -tt(t.x, t.y) : et);
      !ue(o, i) && n.dodge < 0.13 && (I = { angle: i, until: s.time + 0.137 });
    } else if (e === 'hop') me(!1);
    else if (e === 'face') {
      const i =
        _() ||
        s.mobs
          .filter((r) => r.hp && r.seen)
          .sort((r, f) => (0, a.dist)(r, o) - (0, a.dist)(f, o))[0];
      ((W = (0, S.turnTo)(y, i ? (0, a.dir)(o, i) : o.yaw)), (y.height = 0.304), (y.target = 5.08));
    } else if (['basic', 'skill', 'ult'].includes(e)) {
      const i = (0, D.gate)(n, o.action, e);
      if (e === 'skill' && n.cd > x(i, 0.15) + 0.018) return;
      if (e === 'ult' && n.mp < 100) {
        u.tip('命中积攒星能，满 100 释放终结技');
        return;
      }
      i <= 0 && !(e === 'skill' && n.cd > 0) && !(e === 'basic' && X.read(s.time))
        ? J(o, e, _()) && X.clear()
        : X.push(e, s.time, i);
    }
  }
  function Ne(e, t) {
    const o = t.id,
      n = s.heroes[o],
      i = o === 1 && e.marked > 0;
    (F.alert(e, j[o]), (s.lastCombat = s.time));
    const r = Math.round(t.amount * (t.auto ? 0.64 : 1)) + (i ? 74 : 0);
    if ((n.hits++, t.auto && n.autoHits++, i)) {
      ((e.marked = 0), s.links++);
      for (let l of s.heroes) l.hp > 0 && (l.hp = M(l.max, l.hp + 12));
      (T.cast('link', j[o], e), u.sound('link'));
    }
    (t.mark && (e.marked = 7), (e.hp = x(0, e.hp - r)), (e.hit = 1));
    const f = !t.auto && e.kind !== 'lord' && (t.combo === 2 || t.counter);
    (t.stun || i) && !(e.enraged && e.wind)
      ? ((e.stun = x(e.stun, x(t.stun || 0, i ? 1 : 0) * (e.kind === 'lord' ? 0.38 : 1))),
        (e.wind = 0),
        (e.cd = x(e.cd, 0.54)))
      : f &&
        ((e.stun = x(e.stun, t.counter ? 0.321 : 0.198)),
        (e.wind = 0),
        (e.cd = x(e.cd, e.stun + 0.094)));
    const h =
      t.kind === 'crown' || t.kind === 'moon' ? 0 : t.kind === 'deck' || t.kind === 'rush' ? 15 : 8;
    ((n.mp = M(100, n.mp + h)),
      (s.heroes[1 - o].mp = M(100, s.heroes[1 - o].mp + h * 0.54)),
      (s.comboTime = 2.65),
      (s.best = x(s.best, ++s.combo)),
      u.reduced && T.cast('spark', j[o], e, o),
      U.strike(e, t, i),
      u.number(e, r, i ? 'link' : o ? 'ice' : 'jade', (0, ne.strength)(t), t.auto, t.counter),
      i && (t.linked = !0),
      e.hp
        ? e.kind === 'lord' &&
          !e.enraged &&
          e.hp <= e.spec.hp / 2 &&
          ((e.enraged = !0),
          (e.turn = 2),
          (e.stun = 0),
          (e.wind = 0),
          (e.cd = 0.48),
          u.banner('血月潮汐', '首领会连续追击两次，红圈锁定后再闪避', 2),
          u.sound('spawn'))
        : F.onKill(e));
  }
  function he(e) {
    let t = 0;
    for (const o of s.mobs) {
      if (o.hp <= 0 || o.spawn > 0.38) continue;
      const n = e.location,
        i = (0, a.dist)(o, n);
      let r = i <= e.radius + (o.kind === 'lord' ? 0.38 : 0);
      if ((e.tracked === o && i < 2.5 && (r = !0), e.trail && !r)) {
        const f = e.trail,
          h = n.x - f.x,
          l = n.y - f.y,
          g = (0, a.clamp)(((o.x - f.x) * h + (o.y - f.y) * l) / (h * h + l * l || 1));
        r = ie(o.x - f.x - g * h, o.y - f.y - g * l) < 1.46;
      }
      (e.angle !== void 0 &&
        i > 1.04 &&
        te((0, a.delta)((0, a.dir)(n, o) - e.angle)) > (e.kind === 'cut' ? 1.13 : 1.9)) ||
        (r && z.clear(n, o, 0.086) && (Ne(o, e), t++));
    }
    if (t) {
      const o = U.confirm(e, e.linked);
      e.auto ||
        (v().action?.kind !== 'dodge' && (K = x(K, o)),
        (s.lastImpact = {
          id: e.id,
          t: s.time,
          level: (0, ne.strength)(e),
          link: e.linked,
          counter: e.counter,
        }));
    }
  }
  function We(e) {
    (E.push({ at: (0, a.point)(e.aim), r: e.range, t: 0.34 }), u.sound('strike'));
    for (const t of j) {
      const o = s.heroes[t.id];
      if (
        !o.hp ||
        o.iframes > 0 ||
        (0, a.dist)(e.aim, t) > e.range + 0.05 ||
        !z.clear(e.aim, t, 0.09) ||
        (t.flying && (t.plunging || t.lift > 0.46)) ||
        (t.lift > 0.57 && e.kind !== 'wisp')
      )
        continue;
      const n = t === v(),
        i = Math.round(e.spec.force * (n ? 1 : 0.71));
      if (
        ((o.hp = x(0, o.hp - i)),
        (o.iframes = 0.79),
        (s.lastCombat = s.time),
        T.cast('spark', e, t, 2),
        u.number(t, i, 'hurt'),
        n && ((B = 0.093), u.sound('hurt'), u.flash(), (s.combo = 0)),
        o.hp)
      )
        (!t.action || ['card', 'cut'].includes(t.action.kind)) &&
          (ee(t, 'hurt', t.yaw), (o.lock = 0.147));
      else if (
        ((t.downed = !0),
        (t.flying = !1),
        (t.glide = 0),
        (t.v = t.vx = t.vy = t.lift = t.air = 0),
        ee(t, 'down', t.yaw),
        (o.downAt = s.time),
        s.heroes[1 - t.id].hp > 0)
      )
        (n && fe(1 - t.id, !0),
          (s.heroes[1 - t.id].iframes = 1.64),
          u.banner(ot[t.id] + ' 暂时倒下', '脱离战斗后将重新并肩', 1.74));
      else {
        ((s.phase = 'lost'), $(), u.sound('lost'), u.result('lost', s));
        return;
      }
    }
  }
  function Ae(e, t, o) {
    const n = e.action,
      i = e.yaw,
      r = s.heroes[e.id];
    let f = 1;
    if (n) {
      ((n.elapsed += o), (n.progress = (0, a.clamp)(n.elapsed / n.duration)));
      const c = n.kind,
        m = n.progress;
      n.strong || e.downed
        ? (f = 0)
        : c === 'card' || c === 'deck'
          ? (f = 0.55 + 0.36 * (0, a.smooth)(0.52, 1, m))
          : c === 'cut'
            ? (f = 0.29 + 0.59 * (0, a.smooth)(0.36, 0.85, m))
            : (f = (0, a.smooth)(0.51, 0.96, m));
    }
    const h = d.step(e, t.x * f, t.y * f, o),
      l = e.yaw;
    let g = n?.angle ?? e.face;
    if (
      (n?.endAngle != null &&
        (g += (0, a.delta)(n.endAngle - g) * (0, a.smooth)(0.25, 0.655, n.progress)),
      g != null)
    ) {
      const c = (0, a.delta)(g - i),
        m = n ? 19.6 : 12.3,
        k = i + (0, a.clamp)(c * (1 - Math.exp(-o * m)), -16.5 * o, 16.5 * o),
        p = n ? (0, a.smooth)(0.67, 1, n.progress) * (0, a.smooth)(0.51, 2.5, e.v) : 0;
      ((e.yaw =
        i + (0, a.clamp)((0, a.delta)(k + (0, a.delta)(l - k) * p - i), -15.8 * o, 15.8 * o)),
        (e.bend = (0, a.ease)(e.bend, 0, 16, o)));
    } else e.yaw = i + (0, a.clamp)((0, a.delta)(l - i), -15.7 * o, 15.7 * o);
    if (
      ((e.look = (0, a.ease)(
        e.look,
        (0, a.clamp)((0, a.delta)((g ?? e.yaw) - e.yaw) * 0.41, -0.39, 0.39),
        13,
        o
      )),
      (e.tilt = (0, a.ease)(e.tilt, 0, 10, o)),
      (e.nod = (0, a.ease)(e.nod, 0, 10, o)),
      n?.slide && !e.downed)
    ) {
      const c = n.slide,
        m = (0, a.clamp)((n.elapsed - c.delay) / c.duration),
        k = n.kind === 'rush' || n.kind === 'dodge' ? (0, S.drive)(m) : m * m * (3 - 2 * m),
        p = e.x,
        O = e.y;
      (z.move(e, c.x * (k - c.last), c.y * (k - c.last)),
        (c.last = k),
        (c.vx = (e.x - p) / o),
        (c.vy = (e.y - O) / o),
        (e.z = (0, q.road)(e.x, e.y, !0)),
        k === 1 && delete n.slide);
    }
    if (!e.downed && te(e.coastX) + te(e.coastY) > 0.026) {
      const c = Math.exp(-o * 31);
      (z.move(e, (e.coastX * (1 - c)) / 31, (e.coastY * (1 - c)) / 31),
        (e.z = (0, q.road)(e.x, e.y, !0)),
        (e.coastX *= c),
        (e.coastY *= c));
    }
    (n?.release && !n.sent && n.elapsed >= n.release && Ee(e, n),
      n?.progress >= 1 && !e.downed && (e.action = null));
    const w = n?.kind === 'dodge' ? 2.55 : n?.kind === 'rush' ? 3.82 : 0;
    ((e.speedFov = (0, a.ease)(
      e.speedFov,
      w * (0, a.smooth)(0.02, 0.31, n?.progress || 0) * (0, a.smooth)(0.9, 0.49, n?.progress || 0),
      w ? 16 : 8.4,
      o
    )),
      e === v() && (d.state.moved += h));
  }
  function Oe(e, t, o, n) {
    const i = (0, a.dist)(e, t);
    if (i >= o || i < 1e-5) return;
    const r = (o - i) / i,
      f = (e.x - t.x) * r,
      h = (e.y - t.y) * r;
    (n && z.move(e, f * n, h * n),
      n < 1 && z.move(t, -f * (1 - n), -h * (1 - n)),
      n && (e.z = (0, q.road)(e.x, e.y, !0)),
      n < 1 && (t.z = (0, q.road)(t.x, t.y, !0)));
  }
  function _e(e, t, o) {
    ((s.time += e),
      (Z = x(0, Z - e)),
      (s.comboTime = x(0, s.comboTime - e)),
      s.comboTime || (s.combo = 0));
    const n = v(),
      i = j[1 - s.lead];
    for (const c of s.heroes)
      for (const m of ['lock', 'iframes', 'cd', 'assistCd', 'dodge']) c[m] = x(0, c[m] - e);
    const r = s.heroes[s.lead];
    if (!b.airborne()) {
      I && (I.until < s.time ? (I = null) : r.dodge <= 0 && ue(n, I.angle));
      const c = X.read(s.time);
      if (c && (0, D.gate)(r, n.action, c) <= 0 && !(c === 'skill' && r.cd > 0)) {
        if ((X.pop(), J(n, c, _()), s.cinema)) return;
      } else ce && !c && r.lock <= 0 && J(n, 'basic', _());
    }
    const f = ie(t.x, t.y),
      h = (o ? 5.79 : 4.54) / x(1, f),
      l = y.angle,
      g = Q(l),
      w = -se(l);
    if ((d.advanceTimers(e), (s.focus = _()), b.airborne())) {
      if (
        (G && n.lift > 0.18 && (s.time < G && !b.f.plunge && J(n, 'basic', s.focus), (G = 0)),
        b.step(e, t, o, Ge),
        b.f.wet)
      )
        return;
    } else {
      (Ae(n, { x: (g * t.y + w * t.x) * h, y: (w * t.y - g * t.x) * h }, e),
        Ae(i, Xe(i, n, e), e),
        i.downed || Oe(n, i, 0.686, 0.064));
      for (const c of s.mobs)
        if (!(!c.hp || c.spawn > 0.16))
          for (const m of j)
            !m.downed && !m.action?.slide && Oe(m, c, c.kind === 'lord' ? 1.19 : 0.775, 0.88);
    }
    for (let c = V.length - 1; c >= 0; c--) {
      const m = V[c],
        k = m.tracked;
      if (
        (k?.hp &&
          m.bolt &&
          (0, a.dist)(m.location, k) < 2.65 &&
          z.clear(m.source, k, 0.1) &&
          (Object.assign(m.bolt.b, (0, a.point)(k)), Object.assign(m.location, (0, a.point)(k))),
        m.t > s.time)
      )
        continue;
      const p = V.splice(c, 1)[0];
      he(p);
    }
    if ((F.step(e), !!H())) {
      if (
        (s.mobs.some((c) => c.hp && c.mode === 'pursuit' && (0, a.dist)(n, c) < 13.5) &&
          (s.lastCombat = s.time),
        s.time - s.lastCombat > 5.6 && s.time > s.heal)
      ) {
        s.heal = s.time + 0.64;
        for (const c of s.heroes) c.hp && (c.hp = M(c.max, c.hp + 5));
      }
      (!b.airborne() &&
        i.downed &&
        s.heroes[i.id].hp === 0 &&
        s.time - s.lastCombat > 5.6 &&
        (s.heroes[i.id].hp = 61),
        i.downed &&
          s.heroes[i.id].hp > 0 &&
          ((i.downed = !1), (i.action = null), (0, a.dist)(n, i) > 5.6 && (i.stranded = 3)));
    }
  }
  function Je(e, t, o, n, i = !1) {
    if (!H() || R.advance(e)) return;
    ce = o;
    const r = e,
      f = M(e, K);
    ((K -= f),
      (e -= f * 0.82),
      N > 0 && ((e *= 1 - 0.58 * (0, a.smooth)(0, 0.139, N)), (N = x(0, N - r))),
      (xe = s.time),
      U.advance(e),
      W && (W = (0, S.turnStep)(y, W, r)));
    const h = x(1, Math.ceil(e * 90));
    for (let l = 0; l < h && H() && !b.f.wet; l++) if (e > 0 && (_e(e / h, t, i), s.cinema)) return;
    ((d.state.place = (0, a.dist)(v(), a.routes[7]) < 12 ? '西港集市' : (0, q.where)(v().x, v().y)),
      (y.encounter = (0, a.ease)(
        y.encounter || 0,
        s.boss && (0, a.dist)(v(), s.boss) < 14 ? 1 : 0,
        4.1,
        r
      )),
      b.airborne() ? b.orbit(r) : b.f.wet || d.orbit(r));
    for (const l of s.mobs) F.animate(l);
    for (const l of E)
      (l.ring || (l.ring = we()),
        (l.t -= e),
        l.t <= 0 ? l.ring.dispose() : l.ring.pulse(l.at, l.r, l.t / 0.34));
    ((E = E.filter((l) => l.t > 0)),
      B > 0 &&
        (u.reduced || (ge.position.z += B * 0.36 * Q(s.time * 66)), (B = x(0, B - r * 0.63))),
      d.pose(n),
      U.step(e),
      T.update(e, U.draw),
      U.camera(r, y.angle),
      ge.updateMatrixWorld(!0),
      u.paint(s, s.focus, r));
  }
  return {
    state: s,
    drawFinale: R.draw,
    warm: Be,
    jump: me,
    start: Ce,
    stop: le,
    retry: Ue,
    input: Ke,
    frame: Je,
    release: $,
    arrival: Ie,
    warp: He,
    suspend: Me,
    resume: ze,
    turn: () => {
      W = null;
    },
  };
}

export { st as createBattle };
