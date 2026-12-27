import * as __dep_0 from '@/engine/combat/playingCards.js';
import * as __dep_1 from '@/engine/sound/sound.js';
import * as __dep_2 from '@/engine/ui/radar.js';
import { getAssetUrl } from '@/config/assets.js';

var g = __dep_0,
  gt = __dep_1,
  R = __dep_2;
const _ = {
    fall: '落星击',
    card: '流光飞牌',
    deck: '翠星牌阵',
    crown: '万象花切',
    cut: '弦月连拳',
    rush: '踏月突袭',
    moon: '霜月坠',
    dodge: '闪避',
  },
  Dt = [
    ['card', 'deck', 'crown'],
    ['cut', 'rush', 'moon'],
  ],
  It = {
    fall: '<path d="M3 21q13 10 26 0M6 27q10 5 20 0M7 9l3 7m15-7-3 7"/><path fill="currentColor" d="m16 2 2 9 4 2-4 2-2 7-2-7-4-2 4-2Z"/>',
    card: '<path d="m9 5 15-3 5 23-15 4zM5 11l-3 1 3 16"/><path d="m17 8 6 6-3 8-6-6z" fill="currentColor"/>',
    deck: '<path d="M10 5h12v19H10zM7 9 2 12l5 13m18-16 5 3-5 13M11 28h10"/><path d="m16 9 3 5-3 5-3-5z" fill="currentColor"/>',
    crown: '<path d="m2 10 8 5L16 4l6 11 8-5-5 14H7zm6 17h16M16 12v9m-4-4h8"/>',
    cut: '<g transform="rotate(-22 16 16)"><path d="M7 22 4 15V9a3 3 0 0 1 6 0V6a3 3 0 0 1 6 0v1a3 3 0 0 1 6 0v2a3 3 0 0 1 6 0v8l-4 6v5H8z" fill="currentColor" fill-opacity=".25"/><path d="M10 8v6m6-8v8m6-6v5M5 14h12c4 0 4 5 0 5h-5m-4 5h15"/></g>',
    rush: '<path d="M1 10h9M3 16h6M2 22h9M11 13l5-8 12 1 2 11-6 7H13l-2-5h8l2-5h-8zm7-6 1 6m4-6 1 5M12 27h11"/>',
    moon: '<path d="M14 3a13 13 0 1 0 15 16A12 12 0 0 1 14 3Z"/><path d="m23 2 1.6 6L30 10l-5.4 1L23 17l-1.5-6-5.5-1 5.5-2Z" fill="currentColor"/>',
    dodge: '<path d="M4 7h7l7 9-7 9H4l7-9zM16 7h6l7 9-7 9h-6l7-9z"/>',
  },
  Wt = (d) =>
    `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${It[d]}</svg>`,
  u = (d, l) => {
    d.textContent !== String(l) && (d.textContent = l);
  },
  tt = (d, l, p) => Math.max(l, Math.min(d, p));
function Xt(
  { world: d, game: l, host: p, on: I, fx: q, svg: et, toast: vt, lower: yt, clearTip: Mt },
  kt
) {
  const Z = matchMedia('(prefers-reduced-motion:reduce)').matches,
    M = document.createElement('section');
  ((M.className = 'b-hud'),
    (M.innerHTML = `
 <div class="b-haze"></div><div class="b-field"></div>
 <div class="b-goal">
   <button class="b-radar" data-fight="map" aria-label="地图"><canvas></canvas><b>V</b></button>
   <div class="b-ledger"><strong class="b-place"></strong><span class="b-near"></span></div>
 </div>
 <div class="b-water"><button data-fight="fast"><kbd>Shift</kbd> 加速</button><button data-fight="land"><kbd>F</kbd><span>就近上岸</span></button></div>
 <div class="b-reticle"></div>
 <div class="b-combo"></div><div class="b-boss" hidden><strong>蚀月君主</strong><div><i></i></div></div>
 <div class="b-announcement" hidden><strong></strong><span></span></div>
 <button class="b-jump" data-fight="hop" aria-label="跳跃"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M7 16 16 7l9 9M16 7v16M5 22q11 7 22 0"/></svg></button>
 <div class="b-buttons">
  ${['dodge', 'ult', 'skill', 'basic'].map((t, e) => `<button data-fight="${t}"><i></i><em></em><b>${['Shift', 'Q', 'E', '左键'][e]}</b><span></span></button>`).join('')}
 </div>
 <div class="b-skill"></div>
 <div class="b-help"><button data-fight="pause">${et('pause')}手册</button><button data-fight="peace">${et('sun')}晴昼</button></div>
 <div class="b-modal" hidden></div>`),
    p.append(M));
  const b = (t) => M.querySelector(t),
    at = [0, 1].map((t) => {
      const e = p.querySelector('[data-cmd=sis' + t + ']');
      return (
        e.insertAdjacentHTML(
          'beforeend',
          '<div class="b-vitals"><strong></strong><div><i></i></div><div><i></i></div></div>'
        ),
        {
          name: e.querySelector('.b-vitals strong'),
          bars: e.querySelectorAll('.b-vitals i'),
          el: e,
        }
      );
    }),
    E = ['basic', 'skill', 'ult', 'dodge'].map((t) => {
      const e = b('[data-fight=' + t + ']');
      return {
        el: e,
        art: e.querySelector('i'),
        name: e.querySelector('span'),
        overlay: e.querySelector('em'),
      };
    }),
    H = document.createElement('canvas');
  ((H.width = H.height = 300), (H.className = 'b-hand'), H.setAttribute('aria-hidden', 'true'));
  let J = -1;
  function xt(t, e) {
    const a = t.dealt,
      r = a ? e - a.when : 1 / 0,
      i = r >= g.flightTime * 0.36 && r <= g.flightTime + 0.054 ? a.count : 0,
      s = i ? 1 + a.first * 3 + i : 0;
    if (J === s) return;
    J = s;
    const c = H.getContext('2d');
    c.clearRect(0, 0, 300, 300);
    for (const [m, $] of [
      [2, 0.49],
      [1, -0.49],
      [0, 0],
    ])
      (c.save(),
        c.translate(150, 229),
        c.rotate($),
        (c.shadowColor = '#1a1024bd'),
        (c.shadowBlur = 11),
        (0, g.drawFace)(
          c,
          m < i ? (0, g.cardAt)(a.first + m) : g.backId,
          -66,
          m ? -167 : -198,
          132
        ),
        c.restore());
    const h =
      '流光飞牌 · ' +
      (i
        ? [0, 1, 2]
            .slice(0, i)
            .map((m) => (0, g.label)((0, g.cardAt)(a.first + m)))
            .join('  ') + ' · '
        : '') +
      '按住连击';
    ((E[0].el.title = h), E[0].el.setAttribute('aria-label', h));
  }
  const C = document.createElement('div');
  ((C.className = 'b-strokes'),
    C.setAttribute('aria-hidden', 'true'),
    (C.innerHTML = '<u></u><u></u><u></u>'),
    E[0].el.append(C));
  const W = b('.b-modal'),
    G = b('.b-field'),
    B = b('.b-boss'),
    k = b('.b-announcement'),
    nt = b('.b-haze'),
    wt = B.querySelector('i'),
    K = b('.b-combo'),
    ot = new d.T.Vector3(),
    j = new Map(),
    x = [];
  let L = -1,
    w = 0,
    T = 0;
  I(M, 'click', (t) => {
    t.stopPropagation();
    const e = t.target.closest('[data-fight]');
    e && (e.blur(), (e.dataset.fight !== 'basic' || !t.detail) && kt(e.dataset.fight));
  });
  const A = document.createElement('div');
  ((A.className = 'wind-hud'),
    (A.hidden = !0),
    (A.innerHTML = '<i></i><div><strong></strong><span></span></div>'),
    p.append(A));
  const At = A.querySelector('strong'),
    $t = A.querySelector('span'),
    st = matchMedia('(pointer:coarse)').matches;
  function St(t) {
    if (((A.hidden = !t || !!t.plunge), p.toggleAttribute('data-air', !!t), !t || t.plunge)) return;
    const e = t.gliding;
    A.toggleAttribute('data-gust', t.boost > 0);
    const a = e ? '收翼' : t.jumps > 1 ? '展开滑翼' : '二段跳',
      r = st ? '再点跳跃' : '空格';
    (u(
      At,
      (e ? '滑翔 ' + Math.floor(t.distance) + ' m' : t.jumps === 2 ? '凌空' : '跃起') +
        '　·　离地 ' +
        Math.max(0, t.altitude || 0).toFixed(1) +
        ' m' +
        (t.rings ? '　✦ ' + t.rings + '/6' : '')
    ),
      u($t, r + ' ' + a + (e ? (st ? '　摇杆转向' : '　·　WASD 转向　Shift 俯冲') : '')));
  }
  const it = (0, R.radar)(l, b('.b-radar canvas')),
    rt = b('.b-place'),
    lt = b('.b-near'),
    N = document.createElement('button');
  ((N.className = 'b-shore'),
    (N.dataset.cmd = 'shore'),
    (N.hidden = !0),
    (N.innerHTML = '向水面前进即可下水　<kbd>F</kbd> 跃入'),
    p.append(N));
  function zt(t) {
    N.hidden = !t;
  }
  function dt(t, e, a = !1) {
    if ((yt(!!t), (W.hidden = !t), p.toggleAttribute('data-book', !!t), !t)) {
      W.replaceChildren();
      return;
    }
    const r = t === 'paused',
      i = t === 'map',
      s = e.phase !== 'off',
      c = i ? '前往何处' : r ? (a ? '水上探索' : '战斗手册') : '星光暂熄',
      h = a
        ? `<div class="b-link">划过星光即可拾取。朝岸边持续游动就能上岸，青色标记是推荐落脚点。</div>
   <p class="b-keys">WASD 游泳　·　按住右键转向　·　Shift 加速<br>F 就近上岸　·　V 地图　·　1 / 2 换人</p>
   <p class="b-fingers">左侧摇杆移动　·　滑动转向　·　长按加速<br>点地图传送　·　点头像换人</p>`
        : `<div class="b-rows">
    <div><img alt="" src="${getAssetUrl('ran.jpg')}"><div><strong>吴欣然　·　远程</strong><p>普攻依次掷出一张、一张、三张牌。第三击和 <b>E 翠星牌阵</b> 刻下 7 秒星印。<b>Q 万象花切</b> 展开暗红双翼，召唤四轮牌雨。</p></div></div>
    <div><img alt="" src="${getAssetUrl('yi.jpg')}"><div><strong>苏婉忆　·　近战</strong><p>刺拳、直拳、上勾拳。<b>E 踏月突袭</b> 冲拳追击并击晕敌人，<b>Q 霜月坠</b> 腾空砸地。</p></div></div>
   </div>
   <div class="b-link">搭档自动协战，保留终结技。婉忆引爆星印时追加 74 点伤害，姐妹各恢复 12 点生命。</div>
   <p>普攻第三段可打断小怪蓄力。闪避或穿插战技可续招。<br>红圈临近爆发时闪避，立即接普攻或战技可打出强化追击。</p>
   <p class="b-keys">按住右键转向　·　长按左键或 J 连击　·　Shift 闪避<br>WASD 移动　·　空格跳跃，空中普攻下落　·　1 / 2 换人　·　R 回正<br>再按空格二段跳，按住滑翔　·　V 地图　·　走向水面可下水</p>
   <p class="b-fingers">左侧摇杆移动　·　滑动转向　·　点头像换人　·　跳跃后普攻下落<br>连点三次跳跃滑翔　·　闪避躲开红圈　·　命中回能</p>`,
      m = `<div class="b-travel">${(0, R.waypoints)(e, s)}</div><div class="wind-routes"><button data-fight="launch" class="wind-gate">✧　摘星桥滑翔　›</button><button data-fight="valleywind" class="wind-gate">✧　花谷滑翔　›</button></div>
     <p>${s ? '各地魔灵随时间刷新。击败 6 只会引来蚀月君主。' : '游向河岸即可上岸，摘星桥上可从高处起跳滑翔。'}</p>`,
      $ = `<p>注意脚下的红圈，拉开距离可以恢复生命。</p>
     <div class="b-results">${[
       [e.kills, '击败敌人'],
       [e.links, '姐妹联携'],
       [e.best, '最高连击'],
       [e.lords, '击败首领'],
     ]
       .map(([S, X]) => `<span><b>${S}</b>${X}</span>`)
       .join('')}</div>`;
    W.innerHTML = `<div class="b-sheet">
   <div class="b-sub">归 界　✦　血 月 双 星</div>
   <h2>${c}</h2>
   ${i ? m : r ? h : $}
   ${r && s ? `<label class="b-sense">鼠标灵敏度<input type="range" min=".4" max="2" step=".05" value="${e.sensitivity}"><output>${e.sensitivity.toFixed(2)}</output></label>` : ''}
   <div class="b-options"><button data-fight="${r || i ? 'resume' : 'retry'}">${r || i ? '继续冒险' : '再战一次'}</button>
   ${s ? '<button data-fight="peace">回到晴昼</button>' : '<button data-fight="land">就近上岸</button>'}
   <button data-fight="home">返回主界面</button>${r ? '<button data-fight="graphics">卡顿处理</button>' : ''}</div></div>`;
    const y = W.querySelector('input');
    y &&
      (y.oninput = () => {
        ((e.sensitivity = Number(y.value)),
          (y.nextElementSibling.value = e.sensitivity.toFixed(2)));
      });
  }
  function qt(t, e, a) {
    ((w -= a),
      (k.hidden = w <= 0),
      (k.style.opacity = tt(w * 3, 0, 1)),
      u(rt, l.state.place),
      u(lt, '星光 ' + t.found + ' / ' + t.stars.length),
      u(b('[data-fight=land] span'), t.near ? '上岸' : '就近上岸'),
      it(e, a, t),
      e.phase !== 'off' && ct(e));
  }
  function ct(t) {
    at.forEach(({ el: e, bars: a, name: r }, i) => {
      const s = t.heroes[i];
      (e.toggleAttribute('data-down', !s.hp),
        u(
          r,
          s.hp ? ft(i) + (i !== t.lead ? ' · 协战 ' : '　') + s.hp + '/' + s.max : ft(i) + '　倒下'
        ),
        (a[0].style.transform = 'scaleX(' + s.hp / s.max + ')'),
        (a[1].style.transform = 'scaleX(' + s.mp / 100 + ')'));
    });
  }
  function ut(t, e, a = 2.55) {
    ((k.hidden = !1), (w = a), u(k.firstElementChild, t), u(k.lastElementChild, e));
  }
  function Et(t) {
    const e = b('.b-skill');
    (u(e, _[t]),
      e.getAnimations().forEach((a) => a.cancel()),
      e.animate(
        [
          { opacity: 0, transform: 'translate(-50%,8px)' },
          { opacity: 1, offset: 0.12 },
          { opacity: 1, offset: 0.68 },
          { opacity: 0 },
        ],
        { duration: 1150 }
      ));
  }
  function pt(t) {
    const e = document.createElement('div');
    ((e.className = 'b-enemy'),
      (e.innerHTML = `<span>${t.spec.name}</span><div><i></i></div><b></b>`),
      G.append(e),
      j.set(t, { el: e, bar: e.querySelector('i'), arrow: e.querySelector('b') }));
  }
  function Ht(t) {
    (j.get(t)?.el.remove(), j.delete(t));
  }
  function bt(t, e, a, r = 0.54, i = !1, s = !1) {
    const c = document.createElement('div'),
      h = a === 'link' || s || r > 0.7;
    c.className = 'b-value ' + a + (i && a !== 'link' ? ' assist' : '') + (h ? ' strong' : '');
    const m = s ? '追击' : a === 'link' ? '联携' : '';
    (m && (c.innerHTML = '<small>' + m + '</small>'),
      c.append(document.createTextNode((a === 'hurt' ? '−' : '') + e)),
      G.append(c));
    const $ = x.filter((S) => S.m === t && S.t < 0.385).length,
      y = (i ? -1 : 1) * (22 + 17 * ($ % 3));
    x.push({
      el: c,
      m: t,
      x: t.x,
      y: t.y,
      z: t.z + (t.rig?.height || 1.5) * 0.689,
      t: 0,
      off: y,
      assist: i,
      strong: h,
      near: $,
    });
  }
  function ht(t, e) {
    return (ot.set(t.x, t.y, t.z + e).project(d.cam), ot);
  }
  function Ct() {
    Mt();
    const t = b('.b-skill');
    for (const e of t.getAnimations()) e.cancel();
    u(t, '');
    for (const e of x) e.el.remove();
    ((x.length = 0),
      (L = -1),
      (B.hidden = k.hidden = !0),
      (w = 0),
      u(K, ''),
      G.replaceChildren(),
      j.clear());
    for (const { el: e } of at) e.removeAttribute('data-down');
    ((T = 0), (nt.style.opacity = 0));
  }
  function mt(t, e, a) {
    const r = innerWidth,
      i = innerHeight;
    ((w -= a),
      (T = Math.max(0, T - 2.6 * a)),
      (nt.style.opacity = T),
      w <= 0 ? (k.hidden = !0) : (k.style.opacity = tt(w * 3, 0, 1)));
    const s = t.heroes[t.lead];
    (it(t, a), u(rt, l.state.place));
    const c = t.boss
      ? Math.round(Math.hypot(t.boss.x - l.party[t.lead].x, t.boss.y - l.party[t.lead].y))
      : 0;
    u(
      lt,
      t.boss
        ? c > 200
          ? '首领在' + (t.boss.y < -950 ? '花谷' : '海港城')
          : '蚀月君主 · ' + c + ' m'
        : '血月追猎　' + Math.min(6, 6 + t.kills - t.threshold) + ' / 6'
    );
    const h = !!l.party[t.lead].flying;
    ((L !== t.lead || M.hasAttribute('data-sky') !== h) &&
      (M.toggleAttribute('data-sky', h),
      (L = t.lead),
      (M.dataset.who = L),
      E.forEach((o, n) => {
        const f = h && n === 0 ? 'fall' : Dt[L][n] || 'dodge';
        (f === 'card' ? (o.art.replaceChildren(H), (J = -1)) : (o.art.innerHTML = Wt(f)),
          u(o.name, _[f]));
        const v = _[f] + ' · ' + ['普通攻击，按住连击', '战技', '终结技', '闪避'][n];
        ((o.el.title = v), o.el.setAttribute('aria-label', v));
      })),
      !h && !t.lead && xt(s, t.time),
      ct(t),
      E.forEach((o, n) => {
        const f = n === 1 ? s.cd : n === 3 ? s.dodge : 0,
          v = f > 0 ? f.toFixed(1) : n === 2 && s.mp < 100 ? Math.floor(s.mp) + '%' : '';
        (u(o.overlay, v),
          o.el.toggleAttribute('data-wait', !!v),
          o.el.style.setProperty(
            '--charge',
            (n === 2 ? s.mp : 100 * (1 - f / (n === 1 ? (L ? 4.2 : 5) : 0.96))) + '%'
          ));
      }),
      u(K, t.combo > 1 ? t.combo + ' 连击' : ''));
    const m = l.party[t.lead].action,
      $ = m?.basic ? m.combo + 1 : s.expiry > t.time ? s.chain || 3 : 0,
      y = s.counter > t.time;
    C.hidden = !!h;
    for (let o = 0; o < 3; o++) C.children[o].toggleAttribute('data-hit', o < $);
    (E[0].el.toggleAttribute('data-counter', y),
      E[1].el.toggleAttribute('data-counter', y && s.cd <= 0));
    const S = t.lastImpact,
      X = S && !Z ? Math.max(0, 1 - (t.time - S.t) / 0.188) : 0;
    ((K.style.transform = X ? 'scale(' + (1 + 0.154 * X * S.level) + ')' : ''), (B.hidden = !0));
    for (const [o, { el: n, bar: f, arrow: v }] of j) {
      const D = o.kind === 'lord',
        F = 'scaleX(' + o.hp / o.spec.hp + ')';
      if (
        (D && o.hp > 0 && o.mode === 'pursuit' && ((B.hidden = !1), (wt.style.transform = F)),
        (n.hidden = o.hp <= 0 || o.spawn > 0.33 || !o.seen || o.distance > 14.7),
        n.hidden)
      )
        continue;
      const z = ht(o, o.rig.height + (o.marked > 0 ? 0.56 : 0.19)),
        P = z.z > 1;
      let V = (z.x + 1) * r * 0.5,
        Q = (1 - z.y) * i * 0.5;
      const O = P || V < 20 || V > r - 20 || Q > i || Q < 0;
      if (O && o.mode !== 'pursuit') {
        n.hidden = !0;
        continue;
      }
      if (
        (n.toggleAttribute('data-off', O),
        n.toggleAttribute('data-focus', o === e),
        n.toggleAttribute('data-lord', D),
        O)
      ) {
        const U = P ? Math.atan2(0.75, -z.x) : Math.atan2(-z.y, z.x);
        ((V = r * (0.5 + 0.423 * Math.cos(U))),
          (Q = i * (0.5 + 0.311 * Math.sin(U))),
          (v.style.transform = 'rotate(' + U + 'rad)'));
      }
      ((n.style.transform =
        'translate(' +
        Math.round(V) +
        'px,' +
        Math.max(56, Math.round(Q)) +
        'px) translate(-50%,-100%)'),
        (f.style.transform = F));
    }
    for (let o = x.length - 1; o >= 0; o--) {
      const n = x[o];
      n.t += a;
      const f = n.assist && !n.strong ? 0.504 : n.strong ? 0.771 : 0.646;
      if (n.t > f) {
        (n.el.remove(), x.splice(o, 1));
        continue;
      }
      const v = n.t / f,
        D = 1 - (1 - v) ** 2,
        F = ht(n, n.t * 0.18),
        z = Z ? 1 : 0.97 + (n.strong ? 0.428 : 0.238) * Math.sin(Math.min(1, n.t * 6.09) * Math.PI),
        P = (F.x + 1) * r * 0.5 + n.off * (0.68 + 0.69 * D),
        V = (1 - F.y) * i * 0.5 - 11 - 49 * D + n.near * 7;
      ((n.el.style.opacity =
        F.z > 1 ? 0 : tt((1 - v) * 3.6, 0, 1) * (n.assist && !n.strong ? 0.83 : 1)),
        (n.el.style.transform =
          'translate(' + P + 'px,' + V + 'px) translate(-50%,-50%) scale(' + z + ')'));
    }
  }
  function jt(t) {
    const e = [155, 175].map((s) => ({ max: s, hp: s, mp: t ? 100 : 45, cd: t ? 3 : 0, dodge: 0 }));
    if (
      (ut('血月追猎', '按住右键转向'),
      (T = t ? 0.5 : 0),
      mt(
        { lead: 0, heroes: e, threshold: 6, kills: 0, camps: [], mobs: [], combo: t ? 2 : 0 },
        null,
        0
      ),
      !t)
    )
      return;
    B.hidden = !1;
    const a = { x: 0, y: 0, z: 0, spec: { name: '魔灵' } };
    pt(a);
    const { el: r, bar: i } = j.get(a);
    (r.toggleAttribute('data-focus', !0),
      (r.style.transform = 'translate(84px,220px)'),
      (i.style.transform = 'scaleX(.73)'),
      bt(a, 74, 'link'),
      (x[0].el.style.transform = 'translate(174px,225px) scale(1.13)'));
  }
  return {
    curtain: (t) => p.toggleAttribute('data-finale', t),
    prime: jt,
    paint: mt,
    banner: ut,
    air: St,
    shore: zt,
    swim: qt,
    add: pt,
    remove: Ht,
    number: bt,
    clear: Ct,
    title: Et,
    reduced: Z,
    panel: dt,
    result: dt,
    sound: (0, gt.cues)(q),
    tip: vt,
    flash: () => (T = 0.71),
  };
}
function ft(d) {
  return d ? '苏婉忆' : '吴欣然';
}

export { Xt as createDisplay };
