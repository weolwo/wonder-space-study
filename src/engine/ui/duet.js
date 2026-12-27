import * as __dep_0 from '@/engine/world/paths.js';

var C = __dep_0;
function O(o) {
  return (
    '<div class="gj-split">' +
    [0, 1]
      .map((a) => {
        let n = a ? '苏婉忆' : '吴欣然',
          l = (a ? ['↑ ↓ ← →', 'J  L', 'Enter', 'K', 'I'] : ['WASD', 'Q  E', '空格', 'G', 'X'])
            .map(
              (f, h) =>
                '<span><strong>' +
                f +
                '</strong> ' +
                ['移动', '转向', '跳跃', '挥手', '能力'][h] +
                '</span>'
            )
            .join('');
        return (
          '<div class="gj-half"><div class="gj-duodesc"><b><i></i><span>' +
          (a + 1) +
          'P</span>' +
          n +
          '</b><div class="gj-duokeys">' +
          l +
          '</div></div><div class="gj-duotouch"><div role="group" aria-label="' +
          n +
          '移动" class="gj-pairpad"><i></i></div><div class="gj-pairactions">' +
          [
            ['power', '能力', 'crest'],
            ['jump', '跳跃', 'jump'],
            ['wave', '挥手', 'wave'],
            ['focus', '回正', 'center'],
          ]
            .map(
              ([f, h, v]) =>
                '<button type="button" data-cmd="' +
                f +
                a +
                '" aria-label="' +
                n +
                h +
                '">' +
                o(v) +
                '</button>'
            )
            .join('') +
          '</div></div></div>'
        );
      })
      .join('') +
    '</div>'
  );
}
function V(o, a, n, p, l, f) {
  const { cam: h, renderer: v } = o,
    w = [
      { x: 0, y: 0 },
      { x: 0, y: 0 },
    ];
  let g = !1,
    d = !1,
    y = -1,
    k = [],
    b = '';
  const { abs: _, min: E, max: A, hypot: K } = Math,
    M = n.querySelector('[data-cmd=mappable] span');
  let j = [],
    P = Array.from(n.querySelectorAll('.gj-duodesc b i'));
  const W = Array.from(n.querySelectorAll('.gj-group button i'));
  for (let [t, e] of Array.from(n.querySelectorAll('.gj-pairpad')).entries()) {
    j[t] = n.querySelector('[data-cmd=power' + t + ']');
    let r = -1,
      i = w[t];
    (p(e, 'pointerdown', (s) => {
      (s.preventDefault(), (r = s.pointerId), e.setPointerCapture(r));
    }),
      p(e, 'pointermove', (s) => {
        if (r !== s.pointerId) return;
        let m = e.getBoundingClientRect(),
          u = s.clientX - m.left - m.width * 0.5,
          L = s.clientY - m.top - m.height * 0.5,
          q = A(27, K(u, L));
        ((i.x = u / q),
          (i.y = -L / q),
          (e.firstElementChild.style.transform =
            'translate(' + i.x * 23 + 'px,' + i.y * 23 + 'px)'));
      }),
      p(e, 'lostpointercapture', (s) => {
        r === s.pointerId &&
          ((r = -1), (i.x = i.y = 0), (e.firstElementChild.style.transform = ''));
      }));
  }
  function x() {
    const { width: t, height: e } = v.domElement;
    d = matchMedia('(max-aspect-ratio:11/10)').matches;
    const r = d ? t : t / 2,
      i = d ? e / 2 : e;
    ((k = [
      { x: 0, y: d ? i : 0, width: r, height: i },
      { x: d ? 0 : r, y: 0, width: r, height: i },
    ]),
      (h.aspect = g ? r / i : t / e),
      h.updateProjectionMatrix());
  }
  function S() {
    let t = a.party.map((r) => (0, C.where)(r.x, r.y)),
      e = t[0] === t[1] ? t[0] : '双人同行';
    if (e !== b) {
      ((b = e), (M.textContent = e));
      for (let r of n.querySelectorAll('[data-cmd^=goto]'))
        r.setAttribute('aria-current', String(r.textContent.slice(2) === e));
    }
    for (let r = 0; r < 2; r++) {
      let i = String(!!a.targetPower[r]);
      j[r].getAttribute('aria-pressed') !== i && j[r].setAttribute('aria-pressed', i);
    }
  }
  function T(t = 0) {
    ((g = !0), n.toggleAttribute('data-twin', !0), (b = ''));
    for (let e = 0; e < 2; e++) {
      const r = W[e] || n.querySelector('[data-cmd=sis' + e + '] i');
      ((P[e].style.backgroundImage = r.style.backgroundImage), (w[e].x = w[e].y = 0));
    }
    (x(), a.coStart(t), S());
  }
  function J() {
    if (g) {
      ((g = !1),
        (y = -1),
        (b = ''),
        n.removeAttribute('data-twin'),
        (a.state.together = !1),
        (o.keepsake.state.greet = 0),
        (o.keepsake.state.center = null));
      for (let t of w) t.x = t.y = 0;
      ((v.userData.pane = null), x());
    }
  }
  const c = (t) => (l.has(t) ? 1 : 0);
  function R(t, e) {
    let { x: r, y: i } = w[t];
    return {
      x: r + c(e[3]) - c(e[1]),
      y: i + c(e[0]) - c(e[2]),
      run: !!c(t ? 'ShiftRight' : 'ShiftLeft') || K(r, i) > 0.85,
    };
  }
  function Q(t, e, r) {
    (a.coTurn(0, t * 2.147 * (c('KeyQ') - c('KeyE')), 0),
      a.coTurn(1, t * 2.147 * (c('KeyJ') - c('KeyL')), 0));
    let i = R(0, ['KeyW', 'KeyA', 'KeyS', 'KeyD']),
      s = R(1, ['ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight']);
    const m = A(1, Math.ceil(t * 60));
    y >= 0 &&
      ((y += t), (o.keepsake.state.greet = Math.sin(Math.PI * E(y / 2, 1))), y > 2 && (y = -1));
    for (let u = 0; u < m; u++) a.advance(t / m, i, i.run, s);
    (a.pose(e), f.step(a.party, 0), S());
    for (let u of [0, 1])
      ((v.userData.pane = k[u]), a.coLook(u), (o.keepsake.state.center = a.party[u]), o.show(e, r));
    v.userData.pane = null;
  }
  function I(t) {
    let e = +t.slice(-1),
      r = t.slice(0, -1);
    if (r === 'power') (f.bell(a.ability(e) ? 'magic' : 'calm'), S());
    else if (r === 'wave') {
      a.wave(e);
      let i = a.party[e];
      K(i.x + 25.413, i.y - 1.763) < 3.9 && ((y = 0), f.bell('paw'));
    } else if (r === 'jump') a.jump(e);
    else if (r === 'focus') a.coReset(e);
    else return !1;
    return !0;
  }
  function X(t, e) {
    if (
      [
        'KeyW',
        'KeyA',
        'KeyS',
        'KeyD',
        'KeyQ',
        'KeyE',
        'KeyJ',
        'KeyL',
        'ShiftLeft',
        'ShiftRight',
        'ArrowRight',
        'ArrowDown',
        'ArrowLeft',
        'ArrowUp',
      ].includes(t)
    )
      return (l.add(t), e.preventDefault(), !0);
    let r = {
      Space: 'jump0',
      Enter: 'jump1',
      NumpadEnter: 'jump1',
      KeyX: 'power0',
      KeyI: 'power1',
      KeyG: 'wave0',
      KeyK: 'wave1',
    };
    return t === 'KeyR'
      ? (a.coReset(0), a.coReset(1), !0)
      : t in r
        ? (e.repeat || I(r[t]), e.preventDefault(), !0)
        : ['Digit1', 'Digit2', 'Slash'].includes(t);
  }
  function z(t, e) {
    return d ? (e >= innerHeight * 0.5 ? 1 : 0) : t >= innerWidth * 0.5 ? 1 : 0;
  }
  function G(t, e, r) {
    let i = A(275, E(innerWidth, innerHeight) * (d ? 0.62 : 0.848));
    a.coTurn(t, (3.12 * e) / i, (1.64 * r) / i);
  }
  return {
    run: Q,
    start: T,
    stop: J,
    resize: x,
    keydown: X,
    side: z,
    drag: G,
    action: I,
    active: () => g,
  };
}

export { V as coop, O as markup };
