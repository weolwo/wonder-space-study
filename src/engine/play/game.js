import * as __dep_0 from '@/engine/play/flight.js';
import * as __dep_1 from '@/engine/combat/battle.js';
import * as __dep_2 from '@/engine/ui/display.js';
import * as __dep_3 from '@/engine/play/shoreMotion.js';
import * as __dep_4 from '@/engine/play/swim.js';
import * as __dep_5 from '@/engine/world/atlas.js';

var ce = __dep_0,
  fe = __dep_1,
  ue = __dep_2,
  pe = __dep_3,
  de = __dep_4,
  I = __dep_5;
function Ee(g, f, n, s) {
  const { cam: i } = g,
    D = n.querySelector('.gj-hero'),
    K = D.querySelector('.gj-actions');
  (K.querySelector('[data-cmd=walk]').remove(),
    (K.querySelector('[data-cmd=duet]').innerHTML = s('split') + '双人漫游'),
    (D.innerHTML = `
  <div class="g-logo">
    <svg viewBox="0 0 420 210" aria-hidden="true">
      <defs><linearGradient id="gold" x2="0" y2="1"><stop stop-color="#ffefc1"/><stop offset="1" stop-color="#fbba65" stop-opacity=".03"/></linearGradient></defs>
      <g stroke="url(#gold)" fill="none"><circle cx="210" cy="108" r="90" stroke-dasharray="195 24 74 8 153 28"/>
      <circle cx="210" cy="108" r="84" stroke-opacity=".54"/>
      <path d="M19 150Q51 198 248 119T401 39" opacity=".75"/>
      <path d="M44 120Q82 19 225 61T380 133" opacity=".42"/></g>
      <g fill="#ffe1a0"><path d="M211 2Q212 16 226 18Q212 20 211 35Q209 20 195 18Q209 16 211 2M65 126l2 8 10 2-10 2-2 9-2-9-9-2 9-2zM344 55l2 9 9 2-9 2-2 8-2-8-9-2 9-2z"/>
      <circle cx="129" cy="68" r="2.5"/><circle cx="364" cy="102" r="2.3"/></g>
    </svg>
    <h1 aria-label="归界"><span>归</span><span>界</span></h1>
    <div class="g-sub">血月双星</div><div class="g-edition">弦 月 流 光</div>
  </div>
  <div class="g-modes">
    <button data-cmd="walk">${s('sun')}<span><strong>普通模式</strong><small>踏浪滑翔 · 无怪物</small></span><i></i></button>
    <button data-cmd="battle">${s('moon')}<span><strong>血月模式</strong><small>姐妹协战 · 自由狩猎</small></span><i></i></button>
  </div>`),
    D.append(K),
    n.insertAdjacentHTML(
      'beforeend',
      '<div class="g-stars">' +
        Array.from(
          { length: 26 },
          (h, S) =>
            `<i style="left:${(S * 31) % 99}%;bottom:${(S * 47) % 81}%;animation-delay:-${S * 0.71}s;animation-duration:${(S % 6) + 5}s"></i>`
        ).join('') +
        '</div>'
    ));
  const Y = n.querySelector('[data-cmd=weather3]');
  Y.title = '进入血月战斗';
  const m = f.party.map((h, S) => ({
      ...h,
      visible: !0,
      z: 8.183,
      ground: null,
      cycle: 0.11 + S * 0.254,
      wait: 2.3,
      stillWeight: 1,
    })),
    Z = n.querySelector('[data-cmd=battle]'),
    k = matchMedia('(hover:hover)');
  let F = 0,
    W = 0;
  return (h) => {
    const S = k.matches && Z.matches(':hover,:focus-visible') ? 1 : 0,
      V = Math.max(0, Math.min(0.12, h - W)) * 1.65;
    ((F = h === 0 ? S : Math.max(0, Math.min(1, F + (S ? V : -V)))), (W = h));
    const v = F * F * (3 - 2 * F),
      L = i.aspect < 1.04,
      p = -0.192 - 0.172 * v + 0.024 * Math.sin(0.31 * h),
      z = 2.96,
      u = (L ? Math.max(3.72, 2.81 / i.aspect) : Math.max(2.96, 4.06 / i.aspect)) + 0.46 * v,
      a = L ? 1.41 : 1.236 - 0.016 * v,
      T = -0.118 - 0.035 * v + 0.008 * Math.sin(h * 0.41),
      r = Math.sin(p),
      l = Math.cos(p),
      o = (L ? 0.57 : 0.615) + (L ? 0.164 : 0.273) * v;
    return (
      m.forEach((M, A) => {
        const b = (A - 0.5) * o,
          d = A ? -0.07 : 0.095;
        Object.assign(M, {
          x: l * b + r * d,
          y: 16.15 + r * b - l * d,
          yaw: p + (A ? -0.25 : 0.19) + (A ? -0.078 : 0.065) * v,
          showcase: v,
          combat: v > 0.016,
          stillWeight: 1 - v,
          resolve: v,
          look: (A ? 0.297 : -0.342) + 0.063 * Math.sin(h * 1.02 + A),
          tilt: A ? -0.055 : -0.012,
          nod: A ? 0.031 : -0.019,
          breeze: 0.75 + 0.14 * Math.sin(h * 0.76),
        });
      }),
      f.previewPair(h + 1.92, m, v),
      i.position.set(z * r * Math.cos(T), 16.15 - z * l * Math.cos(T), 8.183 + a + z * Math.sin(T)),
      i.up.set(0, 0, 1),
      i.lookAt(0, 16.15, 8.183 + a),
      (i.fov = (Math.atan((Math.tan((14 * Math.PI) / 180) * u) / z) * 360) / Math.PI),
      i.updateProjectionMatrix(),
      (i.projectionMatrix.elements[8] = L ? 0 : -0.431),
      (i.projectionMatrix.elements[9] = L ? -0.354 : 0),
      i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),
      g.U.trailLook.value.set(0, 16.15, 8.183 + a),
      24.45 + 15.55 * v
    );
  };
}
function Ie(g) {
  const {
      world: f,
      game: n,
      host: s,
      on: i,
      fx: D,
      keys: K,
      resetMove: Y,
      reflect: m,
      home: Z,
      climate: k,
      dawn: F,
      input: W,
      sound: h,
      unhide: S,
      svg: V,
      quiet: v,
      toast: L,
    } = g,
    { view: p } = f,
    z = Ee(f, n, s, V),
    u = (0, ue.createDisplay)(g, j),
    a = (0, de.createSwim)(f, n, u),
    T = (0, pe.crossings)(f, n),
    r = (0, ce.createFlight)(f, n, a.coast, u),
    l = (0, fe.createBattle)(f, n, u, r),
    o = l.state,
    M = () => o.phase !== 'off',
    A = () => M() || a.active(),
    b = () => !d && A() && o.phase !== 'lost';
  let d = '',
    C = null,
    Q = !1,
    y = !1,
    N = !1,
    _ = !1,
    B = null,
    G = !1,
    re = 0;
  const H = () =>
      s.dataset.mode === 'walk' &&
      !s.hasAttribute('data-twin') &&
      !s.hasAttribute('data-onboard') &&
      !d &&
      o.phase !== 'lost',
    me = (e) => M() && e.pointerType === 'mouse',
    P = () => {
      ((_ = !1),
        B !== null && p.hasPointerCapture(B) && p.releasePointerCapture(B),
        (B = null),
        document.pointerLockElement === p && document.exitPointerLock(),
        s.removeAttribute('data-aim'));
    },
    q = () => {
      (Y(), r.release(), (C = null), (Q = N = !1), P(), l.release());
    },
    E = () => {
      (s.toggleAttribute('data-cursor', y || !b()), (!H() || y) && P());
    };
  (i(p, 'pointerdown', (e) => {
    !H() ||
      e.pointerType !== 'mouse' ||
      e.button !== 2 ||
      y ||
      ((B = e.pointerId), p.setPointerCapture(B));
  }),
    i(p, 'mousedown', (e) => {
      if (
        !(!H() || y || e.button !== 2) &&
        (e.preventDefault(),
        (_ = !0),
        s.setAttribute('data-aim', ''),
        !(!p.requestPointerLock || G || window.__lens || document.pointerLockElement === p))
      ) {
        G = !0;
        try {
          p.requestPointerLock()?.catch(() => {
            G = !1;
          });
        } catch {
          G = !1;
        }
      }
    }),
    i(document, 'pointerlockchange', () => {
      ((G = !1),
        document.pointerLockElement === p
          ? (!_ || !H()) && P()
          : _ && (P(), b() && ((re = performance.now() + 180), X())));
    }),
    i(document, 'pointerlockerror', () => {
      G = !1;
    }),
    i(window, 'mousemove', (e) => {
      if (!_ || o.cinema) return;
      if (!(e.buttons & 2) || !H() || y) {
        P();
        return;
      }
      const t = (0, I.clamp)(e.movementX || 0, -300, 300),
        c = (0, I.clamp)(e.movementY || 0, -213, 213);
      if (t || c) {
        const w = n.camera,
          x = w.height;
        n.turn(-t * 0.00305 * o.sensitivity, c * 0.00256 * o.sensitivity);
        const J = w.height - x;
        ((w.pitch += J),
          Number.isFinite(w.raise) && (w.raise += J),
          Number.isFinite(w.shorePitch) && (w.shorePitch += J),
          l.turn());
      }
    }),
    i(window, 'mouseup', (e) => {
      e.button === 2 && P();
    }),
    i(p, 'pointercancel', (e) => {
      e.pointerType === 'mouse' && ((Q = !1), P());
    }),
    i(window, 'blur', () => {
      ((Q = !1), P());
    }));
  function he(e) {
    (e.preventDefault(), !(!b() || !M() || e.repeat) && ((y = !0), (Q = !1), E()));
  }
  function O(e = '') {
    (q(), (d = e), (y = !1), u.panel(e, o, a.active()), E());
  }
  function ve() {
    (r.airborne() || r.reset(),
      q(),
      v(),
      S(),
      (d = ''),
      (y = !1),
      s.toggleAttribute('data-battle', !0),
      h(!0),
      k(40),
      u.panel(''),
      l.start(),
      m(),
      u.paint(o, null, 0),
      E());
  }
  function R() {
    (u.shore(!1), T.clear());
  }
  function ie(e = !1) {
    (e ? r.peaceful() : r.reset(!0),
      P(),
      A() &&
        (q(),
        (d = ''),
        (y = !1),
        P(),
        a.active() && (D.river(-1), a.land(!0)),
        l.stop(),
        s.removeAttribute('data-battle'),
        s.removeAttribute('data-water'),
        s.removeAttribute('data-cursor'),
        R(),
        u.panel(''),
        h(!1),
        m()));
  }
  function X() {
    b() && O('paused');
  }
  function ne(e) {
    return !e || a.active() ? !1 : (U(!1, e), !0);
  }
  function ee(e, t) {
    if (d || a.active() || o.phase === 'lost') return !1;
    const c = r.empty();
    if (c) return ne(c);
    if (r.airborne()) return !1;
    const w = a.coast.ledge(n.party[n.state.leader], e, n.camera);
    if (w) return r.vault(w);
    const x = a.approach(e, t);
    return x ? (x.bridge || x.land.z > 1.77 ? r.vault(x) : ne(x)) : !1;
  }
  function U(e = !1, t = null) {
    if (o.phase === 'lost') return;
    if (a.active()) {
      if (!e) return;
      $(!0);
    }
    !t && r.airborne() && r.reset(!0);
    const c = t || a.pier(e);
    if (!c) {
      L('走向河岸即可入水，也可从地图前往海湾');
      return;
    }
    (t ? ((Q = N = !1), (C = null), l.release()) : q(),
      S(),
      v(),
      (d = ''),
      u.panel(''),
      R(),
      e || T.start(!0, !!c.flight),
      r.reset(),
      M() && l.suspend(),
      s.setAttribute('data-water', ''),
      a.enter(c, e),
      m(),
      E());
  }
  function $(e = !1, t = null) {
    a.active() &&
      (t || a.state.near ? T.start(!1) : T.clear(),
      a.land(e, t) &&
        (D.river(-1),
        t || q(),
        (d = ''),
        u.panel(''),
        s.removeAttribute('data-water'),
        M() && l.resume(),
        m(),
        E()));
  }
  function be(e) {
    if ((r.reset(!0), e >= I.routes.length)) {
      U(e === I.routes.length ? 'bay' : 'lake');
      return;
    }
    (a.active() && $(!0), O(), M() ? l.warp(I.routes[e]) : n.reset(I.routes[e]), R(), m());
  }
  function se(e = !1) {
    (a.active() && $(!0), r.reset(!0), O());
    const t = e
      ? { name: '花谷', x: -413.05, y: -1799.5, a: Math.PI - Math.atan(0.3), r: 4.5, e: 0.125 }
      : { name: '摘星桥', x: 0, y: 16.2, a: 0, r: 4.5, e: 0.194 };
    (M() ? l.warp(t) : n.reset(t),
      R(),
      m(),
      L(
        matchMedia('(pointer:coarse)').matches
          ? '向前移动，连点三次跳跃展开滑翼'
          : '按 W 前进，空格起跳，再按住空格展开滑翼'
      ));
  }
  function j(e) {
    if (e === 'graphics') {
      window.guijieGraphics.show();
      return;
    }
    if (e === 'launch' || e === 'valleywind') {
      se(e === 'valleywind');
      return;
    }
    if (e === 'peace' || e === 'home') {
      if (e === 'peace' && M() && a.active()) {
        (q(),
          (d = ''),
          P(),
          l.stop(),
          a.restore(),
          s.removeAttribute('data-battle'),
          u.panel(''),
          h(!1),
          F(),
          m());
        return;
      }
      (ie(e === 'peace' && r.airborne()), F(), e === 'home' && Z());
    } else if (e === 'retry') (r.reset(!0), q(), (d = ''), u.panel(''), l.retry(), m(), E());
    else if (e === 'resume') O();
    else if (e === 'pause' || e === 'notes') X();
    else if (e === 'map' || e === 'mappable') O('map');
    else if (e?.startsWith('travel')) be(Number(e.slice(6)));
    else if (e === 'full' || e === 'audio') g.command(e);
    else if (e === 'land') $(!0);
    else if (b() && !o.cinema)
      if (e === 'shore') a.active() ? $() : U();
      else if (a.active()) {
        if (e === 'switch' || e === 'sis0' || e === 'sis1') {
          const t = e === 'switch' ? 1 - n.state.leader : +e.at(-1);
          (!M() || o.heroes[t].hp) && (n.swap(t), (o.lead = t), m());
        }
        e === 'face' && a.recenter();
      } else l.input(e, W());
  }
  function we(e) {
    const t = e.code;
    if (
      ([
        'Tab',
        'Space',
        'Escape',
        'ArrowUp',
        'ArrowDown',
        'ArrowLeft',
        'ArrowRight',
        'Slash',
        'KeyF',
      ].includes(t) && e.preventDefault(),
      e.repeat)
    )
      return;
    if (t === 'Escape' || t === 'Slash') {
      if (t === 'Escape' && performance.now() < re) return;
      d ? j('resume') : b() ? X() : j('peace');
      return;
    }
    if (t === 'KeyV' && o.phase !== 'lost') {
      j(d === 'map' ? 'resume' : 'map');
      return;
    }
    if (t === 'KeyT' && M()) {
      j('peace');
      return;
    }
    if (!b()) return;
    if (t === 'KeyF') {
      if (r.airborne()) return;
      a.active() ? $(!0) : a.pier() ? U() : j('full');
      return;
    }
    const c = {
      KeyJ: 'basic',
      KeyE: 'skill',
      KeyQ: 'ult',
      ShiftLeft: 'dodge',
      ShiftRight: 'dodge',
      Space: 'hop',
      KeyR: 'face',
      Tab: 'switch',
      Digit1: 'sis0',
      Digit2: 'sis1',
    }[t];
    if (t === 'Space' && !a.active()) {
      le(!0);
      return;
    }
    (c && j(c), (t === 'KeyJ' || /^Key[WASD]$|^Arrow|^Shift/.test(t)) && K.add(t));
  }
  (i(window, 'keyup', (e) => {
    (e.code === 'Space' && r.release(), e.code.startsWith('Alt') && y && ((y = !1), E()));
  }),
    i(p, 'mousedown', (e) => {
      if (!(!M() || !b() || y || o.cinema) && e.button !== 2) {
        if (e.button === 1) {
          (e.preventDefault(), j('face'));
          return;
        }
        e.button === 0 && !a.active() && ((Q = !0), j('basic'));
      }
    }),
    i(window, 'mouseup', (e) => {
      e.button === 0 && (Q = !1);
    }),
    i(p, 'contextmenu', (e) => {
      (H() || A()) && e.preventDefault();
    }));
  const oe = s.querySelector('[data-fight=basic]');
  i(oe, 'pointerdown', (e) => {
    b() && (oe.setPointerCapture(e.pointerId), (C = e.pointerId), j('basic'));
  });
  const te = s.querySelector('[data-fight=fast]');
  i(te, 'pointerdown', (e) => {
    a.active() && b() && (te.setPointerCapture(e.pointerId), (N = !0));
  });
  const ge = (e) => {
    (C === e.pointerId && (C = null), e.target === te && (N = !1));
  };
  for (const e of ['pointerup', 'pointercancel', 'lostpointercapture']) i(window, e, ge);
  function le(e = !1) {
    d || a.active() || o.phase === 'lost' || (R(), M() ? l.jump(e) : r.jump(e));
  }
  function Me(e, t, c, w) {
    if (!r.airborne()) return !1;
    n.advanceTimers(e);
    const x = Math.max(1, Math.ceil(e * 90));
    for (let J = 0; J < x; J++) e > 0 && r.step(e / x, c, w);
    return (r.airborne() ? r.orbit(e) : r.f.wet || n.orbit(e), n.pose(t), ee(c, e), m(), !0);
  }
  function ye(e, t) {
    o.cinema ||
      (r.airborne() && o.phase === 'off' && m(),
      !(d || o.phase === 'lost') &&
        (T.frame(e),
        r.visuals(
          e,
          t,
          !a.active() && !s.hasAttribute('data-onboard') && !s.hasAttribute('data-twin')
        )));
  }
  function Ae(e, t) {
    if (!b()) return;
    const c = N || K.has('ShiftLeft') || K.has('ShiftRight');
    if (a.active()) {
      const w = a.frame(e, W(), c, t, o);
      if (w) {
        $(!1, w);
        return;
      }
      const x = n.party[n.state.leader];
      D.river(x.v, Math.max(0, 1 - Math.abs(x.y - 16) / 7));
    } else {
      if (
        (l.frame(e, W(), K.has('KeyJ') || Q || C !== null, t, c),
        o.cinema || (o.phase === 'lost' && (q(), (y = !1), E()), ee(W(), e)) || r.airborne())
      )
        return;
      (D.step(n.party, n.state.leader), u.shore(!!a.pier()));
    }
    m();
  }
  async function xe() {
    const e = document.getElementById('load'),
      t = () => new Promise((c) => requestAnimationFrame(c));
    (e && ((e.style.zIndex = '9999'), (e.style.opacity = '.993'), (e.style.pointerEvents = 'auto')),
      s.setAttribute('data-battle', ''),
      (s.inert = !0));
    try {
      (a.prime(!0), r.prime(), l.warm(), m());
      for (const c of [!1, !0]) (u.prime(c), document.hidden || (await t(), await t(), await t()));
    } finally {
      ((s.inert = !1), s.removeAttribute('data-battle'), a.prime(!1), r.reset(), u.clear());
    }
  }
  return {
    drawFinale: l.drawFinale,
    cover: z,
    warm: xe,
    start: ve,
    launch: se,
    air: r,
    roam: Me,
    jump: le,
    checkEdge: ee,
    after: ye,
    stop: ie,
    frame: Ae,
    key: we,
    running: A,
    canPlay: b,
    command: j,
    pauseOnBlur: X,
    state: o,
    swim: U,
    alt: he,
    ownsMouse: me,
    releaseControls() {
      (q(), (y = !1), E());
    },
    arrival: () => I.routes[l.arrival()],
    shore: () => u.shore(!!a.pier()),
    atPier: () => !!a.pier(),
    hideShore: R,
    sea: a.state,
  };
}

export { Ie as mountGame };
