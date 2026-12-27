import * as __dep_0 from '@/engine/play/game.js';
import * as __dep_1 from '@/engine/play/boat.js';
import * as __dep_2 from '@/engine/play/steps.js';
import * as __dep_3 from '@/engine/ui/duet.js';
import * as __dep_4 from '@/engine/sound/sounds.js';
import * as __dep_5 from '@/engine/ui/visit.js';
import * as __dep_6 from '@/engine/ui/arrival.js';
import * as __dep_7 from '@/engine/play/walk.js';
import * as __dep_8 from '@/engine/world/paths.js';
import { getAssetUrl } from '@/config/assets.js';

var Ae = __dep_0,
  Ke = __dep_1,
  Se = __dep_2,
  zt = __dep_3,
  Le = __dep_4,
  Ee = __dep_5,
  Te = __dep_6,
  $e = __dep_7,
  te = __dep_8;
const Oe = {
    portrait:
      '<path d="M8 3H5a2 2 0 0 0-2 2v3m0 8v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3M16 3h3a2 2 0 0 1 2 2v3"/><circle cx="12" cy="9" r="3"/><path d="M6.8 17a5.5 5.5 0 0 1 10.4 0"/>',
    boatview:
      '<rect x="2.2" y="5" width="19.6" height="14" rx="3" /><circle cx="12" cy="12" r="3.25"/><path d="M6 9V8h2m8 0h2v1M6 15v1h2m8 0h2v-1"/>',
    pier: '<path d="M5 4h14M8 4v8m8-8v8M3 9h18M6 13v6m12-6v6M2 21q2-2 5 0t5 0q2-2 5 0t5 0"/>',
    split:
      '<rect x="2.5" y="4.5" width="19" height="15" rx="3"/><path d="M12 5v14M5 11v2m2-2v2m9-2v2m2-2v2"/>',
    play: '<path d="m7 4 13 8-13 8z" fill="currentColor" stroke="none"/>',
    pause: '<path d="M8 5v14m8-14v14" stroke-width="4"/>',
    plane:
      '<circle cx="12" cy="12" r="9.25"/><path d="M16.7 7.3 14 14 7.3 16.7 10 10Z" fill="currentColor" fill-opacity=".25"/>',
    pair: '<circle cx="9" cy="6.7" r="3.45"/><path d="M1.8 20c0-4.6 2.36-7.3 7.2-7.3s7.2 2.84 7.2 7.3M15 4a3.1 3.1 0 0 1 0 6.3M17 13.1c3.4.4 5.2 2.9 5.2 6.2"/>',
    map: '<path d="m2 5 6-2.2 8 3L22 3v16l-6 2.16-8-2.9L2 21ZM8 3v15m8-12v15"/>',
    wave: '<path d="m8.9 13.6-5.1-5.7C2.9 6.55 4.4 5 5.7 6.13l5.4 5.47-5.2-7C4.7 2.72 6.6 1.5 8 3l5.22 6.42-3.9-6C8.58 2.1 10.6.94 11.61 2.33l5.06 6.35-2.61-4.09c-.6-1.1.88-2.4 2.16-.93 0 0 5.67 6.86 5.67 10.17A7.51 7.51 0 0 1 10.3 20.4l-7.23-5.15c-1.87-1.46-.47-3.84 1.4-2.75l4.3 2.07Z"/>',
    jump: '<path d="M12 17V3M6.4 8.45 12 3l5.6 5.45M5 15c-5 1.2-4.5 5.7 7 5.7s12-4.5 7-5.7"/>',
    center:
      '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.4"/><path d="M1 12h5m12 0h5M12 1v5m0 12v5"/>',
    night:
      '<path d="M20.8 15A9.4 9.4 0 0 1 9 3a9.38 9.38 0 1 0 11.8 12Z"/><path d="M16 3v5m-2.5-2.5h5"/>',
    crest:
      '<path d="M12 3c-.42 6.37-2.56 8.59-9 9 6.44.48 8.62 2.66 9 9 .45-6.34 2.68-8.55 9-9-6.4-.41-8.61-2.66-9-9Z"/><path d="M18.8 1.3v5m-2.5-2.5h5M4.9 16v5m-2.5-2.5h5"/>',
    shot: '<rect x="2" y="6" width="20" height="15" rx="3"/><circle cx="12" cy="13.6" r="4.6"/><path d="m7 6 1.7-3h6.6L17 6"/>',
    full: '<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
    shrink: '<path d="M9 3v6H3m18 0h-6V3M3 15h6v6m6 0v-6h6"/>',
    off: '<path d="M11 4 5.5 9H2v6h3.5l5.5 5V4Zm5 5 6 6m0-6-6 6"/>',
    on: '<path d="M11 4 5.5 9H2v6h3.5l5.5 5V4Zm4 4a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
    eye: '<path d="M2 12c5.5-9.2 14.5-9.2 20 0C16.5 21.2 7.5 21.2 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    sun: '<circle cx="12" cy="12" r="4.25"/><path d="M12 1.5V4m0 16v2.5M1.5 12H4m16 0h2.5M4.5 4.5 6.3 6.3m11.4 11.4 1.8 1.8m-15 0 1.8-1.8M17.7 6.3l1.8-1.8"/>',
    evening: '<path d="M1.5 16H22.5M5 20h14M6 16a6 6 0 0 1 12 0M12 3v3M2 6.5 4.5 9m15 0L22 6.5"/>',
    moon: '<path d="M19.8 15.7A9 9 0 0 1 8.4 4.1c-7.7 3.3-7.2 14.9 1.7 16.9 4 .9 7.8-1.2 9.7-5.3Z"/><path d="m17 2 .7 3L21 6l-3.3 1-.7 3-1-3-3-1 3-1Z" fill="currentColor" stroke="none"/>',
    back: '<path d="M21 12H3m7-7-7 7 7 7"/>',
    angle: '<path d="m5 15 7-7 7 7"/>',
    route:
      '<path d="M7 6h11a3 3 0 0 1 0 6H6a3 3 0 0 0 0 6h11"/><circle cx="5" cy="6" r="2"/><circle cx="19" cy="18" r="2"/>',
    cross: '<path d="M5 5l14 14m0-14L5 19"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9 9a3.1 3.1 0 0 1 6.1.6c0 2.7-3.1 2.4-3.1 4.5m0 3h.01"/>',
  },
  Mt = (s) =>
    '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">' +
    Oe[s] +
    '</svg>',
  Je =
    '<svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M39 27A18 18 0 0 1 18 6a18 18 0 1 0 21 21Z"/><path d="M29 5c1 10 2 11 10 12-8 1-9 2-10 12-1-10-2-11-10-12 8-1 9-2 10-12Zm12-1 1 4 4 1-4 1-1 4-1-4-4-1 4-1Z" fill="currentColor" stroke="none"/><path d="M6 26 7 21M7 31l2 3"/></svg>',
  kt = [
    ['晴昼', 'sun', 10],
    ['落日', 'evening', 27],
    ['灯夜', 'night', 33.6],
    ['血月', 'moon', 40],
  ],
  Jt = [
    ['海港', [0, -100, 7], [-2, 50, 24], 48],
    ['桥畔', [6, -48, 9], [-3, 65, 33], 51],
    ['钟楼', [-8, 12, 45], [-29, 52, 49], 55],
    ['山谷', [-300, -1730, 125], [-280, -1380, 80], 48],
    ['海面', [-190, -750, 20], [-40, -200, 29], 46],
  ],
  D = (s, j, d) => Math.min(d, Math.max(j, s)),
  qt = 42;
function ta(s) {
  return '00:' + String(Math.floor(s)).padStart(2, '0');
}
function f(s, j, d, x = '', C = 'gj-icon') {
  return (
    '<button type="button" class="' +
    C +
    '" data-cmd="' +
    s +
    '" title="' +
    d +
    '" aria-label="' +
    d +
    '">' +
    Mt(j) +
    x +
    '</button>'
  );
}
async function ea(s) {
  const { T: j, cam: d, view: x } = s,
    C = document.querySelector('#gui-jie');
  C?.dispose && C.dispose();
  const u = document.createElement('div');
  ((u.id = 'gui-jie'),
    (u.innerHTML = `
    <div class="gj-top">
      <div class="gj-brand" data-for="home">${Je}<span>归界 · 姐妹的故乡</span></div>
      <div class="gj-act" data-for="walk">
        <button class="gj-icon" aria-label="返回片名" title="返回片名（Esc）" data-cmd="home">${Mt('back')}</button>
        ${f('mappable', 'map', '选择地点（V）', '<span>摘星桥</span>', 'gj-mapgo')}
      </div>
      <div class="gj-pack" data-for="fly film">
        ${f('home', 'back', '返回片名（Esc）')}
        <span class="gj-brand" data-for="fly">近一点</span>
        <span class="gj-brand" data-for="film" data-route></span>
      </div>
      <div class="gj-pack">
        ${f('start', 'play', '播放短片', '', 'gj-icon gj-replay')}
        <span id="gj-tune-slot" style="display:contents"></span>
        <button type="button" class="gj-icon gj-portrait" data-for="home" data-cmd="portrait" title="角色展示 · 旋转视角、切换动作和光线" aria-label="角色展示">${Mt('portrait')}<span>角色<span>展示</span></span></button>
        ${f('audio', 'off', '开启声音（M）')}
        ${f('eye', 'eye', '隐藏界面（H），轻点画面恢复')}
        ${f('full', 'full', '全屏（F）')}
      </div>
    </div>
    <div class="gj-hero" data-for="home">
      <h1 aria-label="近一点" class="gj-title"><em>近</em><em>一</em><em>点</em></h1>
      <div class="gj-actions">
        ${f('walk', 'pair', '姐妹同行', '姐妹同行', 'gj-action gj-watch gj-entry')}
        ${f('duet', 'split', '双人分屏', '双人分屏', 'gj-action')}
        ${f('fly', 'plane', '自由视角', '自由视角', 'gj-action')}
        ${f('watch', 'play', '观看短片', '观看短片', 'gj-action')}
      </div>
    </div>
    <div class="gj-weather" data-for="home fly walk" role="group" aria-label="光影">
      ${kt.map(([t, e], a) => f('weather' + a, e, t, '<span>' + t + '</span>', 'gj-sky')).join('')}
    </div>
    <nav data-for="fly" class="gj-nav" aria-label="飞往">
      ${Jt.map(([t], e) => '<button type="button" data-cmd="place' + e + '" title="前往' + t + '（' + (e + 1) + '）">' + t + '</button>').join('')}
    </nav>
    <div data-for="fly" class="gj-help">
      ${f('help', 'help', '飞行操作说明')}
      <div class="gj-tip" hidden>
        <span class="gj-keys"><b>WASD</b>移动</span><span class="gj-keys"><b>Q / E</b>下降 / 上升</span>
        <span class="gj-keys"><b>Shift</b>加速</span><span class="gj-keys">拖动环顾 · 滚轮前进</span>
        <span class="gj-touch">左侧摇杆移动，右侧按钮升降。滑动环顾，双指推近或拉远。</span>
      </div>
    </div>
    <div class="gj-group" data-for="walk">
      ${['吴欣然', '苏婉忆'].map((t, e) => '<button class="oj-avatar" data-cmd="sis' + e + '" title="切换为' + t + '（' + (e + 1) + '）" aria-label="切换为' + t + '"><i></i><span>' + t + '</span><b>' + (e + 1) + '</b></button>').join('')}
    </div>
    <div data-for="walk" class="gj-acts">
      ${f('notes', 'help', '操作说明（?）')}
      ${f('face', 'center', '视角回正（R）')}
      ${f('snap', 'shot', '拍张照片（P）')}
      ${f('crest', 'crest', '显现或收起能力（X）')}
      ${f('hello', 'wave', '挥手（G）')}
      ${f('hop', 'jump', '跳跃（空格）', '', 'gj-hop')}
    </div>
    <div class="gj-intro" hidden>
      <span><b>WASD</b>移动</span><span><b>Shift</b>奔跑</span><span><b>空格</b>二段跳后按住滑翔</span><span><b>V</b>航线</span><span>向水面走即可入水</span>
      <span class="gj-taptip">摇杆移动　滑动环顾　连点三次跳跃滑翔</span>
    </div>
    <nav class="gj-stop" hidden>
     ${te.scenes.map((t, e) => '<button type="button" data-cmd="goto' + e + '"><span>0' + (e + 1) + '</span>' + t.name + '</button>').join('')}
      <button type="button" data-cmd="goto6"><span>07</span>桥下泛舟</button><button type="button" data-cmd="swim"><span>08</span>海湾畅游</button><button type="button" data-cmd="lake"><span>09</span>花谷溪流</button><button type="button" data-cmd="launch"><span>10</span>摘星桥滑翔</button><button type="button" data-cmd="valleywind"><span>11</span>花谷滑翔</button>
    </nav>
    <button data-cmd="peek" class="gj-peek" hidden><span>✧</span> 去船头看看 <b>R</b></button>
    <div class="gj-snap"></div>
    <div data-for="fly walk" class="gj-stick" aria-label="移动摇杆"><i></i></div>
    <div data-for="fly" class="gj-height">
      ${f('up', 'angle', '上升')}${f('down', 'angle', '下降')}
    </div>
    <div data-for="film" class="gj-row">
      ${f('pause', 'pause', '暂停（空格）', '', 'gj-pause')}
      <span class="gj-clock"></span>
      <input aria-label="短片进度" type="range" min="0" max="42" value="0" step="0.05">
      ${f('change', 'route', '切换飞行路线', '<span>换条路线</span>', 'gj-change')}
      ${f('leave', 'plane', '从这里自由视角', '<span>自由视角</span>', 'gj-leave')}
    </div>
    ${(0, zt.markup)(Mt)}
    <div class="gj-flash" role="status"><span></span></div>`));
  const m = (t) => u.querySelector(t),
    g = (t) => m('[data-cmd="' + t + '"]'),
    De = Array.from(u.querySelectorAll('[data-for]')),
    We = m('.gj-clock'),
    ct = m('input'),
    ee = m('.gj-tip'),
    ae = new AbortController();
  function c(t, e, a, o = {}) {
    t.addEventListener(e, a, { ...o, signal: ae.signal });
  }
  document.body.append(u);
  const Ce = getAssetUrl('voyage.mp3'),
    W = (0, Le.soundscape)(),
    O = new Audio(),
    jt = new Audio();
  ((jt.preload = O.preload = 'none'),
    (jt.src = Ce),
    (jt.volume = 0.78),
    (O.src = getAssetUrl('window.mp3')),
    (O.volume = 0.732),
    (O.loop = !0));
  const J = new Audio();
  ((J.preload = 'none'), (J.src = getAssetUrl('battle.mp3')), (J.loop = !0), (J.volume = 0.63));
  let S = O;
  const ie = window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    $t = new j.Vector3(),
    L = d.position;
  d.up.set(0, 0, 1);
  let n = '',
    tt = 0,
    b = 0,
    A = !1,
    Y = !1,
    R = !1,
    et = !1,
    T = !0,
    Dt = !1,
    y = 10,
    w = 10,
    ut = 0,
    $ = 0,
    Pt = 0,
    at = 0,
    it = 0,
    _t = 0,
    Wt = 0,
    xt = 0,
    Ct = 0,
    Rt = 0,
    pt = 0,
    B = 0,
    U = 0,
    ft = null,
    At = 0,
    Ft = 0,
    G = performance.now(),
    ne = G,
    nt,
    Xt,
    dt;
  const F = new Map(),
    p = new Set(),
    r = (0, $e.controller)(s),
    h = (0, Ke.ferry)(s, r),
    K = (0, Ee.greetings)(s, r, u),
    st = (0, Se.shortcuts)(s, r, u, () => Nt('hello')),
    l = (0, zt.coop)(s, r, u, c, p, W),
    Ht = m('.gj-intro'),
    ht = m('.gj-stop');
  let mt = 0,
    Vt = !1,
    E = null,
    gt = '',
    Re = null,
    Q = -1,
    Zt = -1;
  const Fe = Ht.innerHTML,
    He =
      '<span><b>W / S</b>加速 · 减速</span><span><b>A / D</b>左右移</span><span><b>空格</b>停船</span><span><b>R</b>船头</span><span><b>X</b>上岸</span><span class="gj-taptip">摇杆控船　点取景框切换船头视角</span>',
    se = (t) => {
      ((Ht.innerHTML = t ? He : Fe),
        g('goto6').setAttribute('aria-current', String(t)),
        I('hop', t ? 'pause' : 'jump', t ? '停船（空格）' : '跳跃 · 二段跳 · 滑翔（空格）'),
        I('face', t ? 'boatview' : 'center', t ? '切到船头视角（R）' : '视角回正（R）'),
        I('crest', t ? 'pier' : 'crest', t ? '回到码头（X）' : '显现或收起能力（X）'),
        u.toggleAttribute('data-onboard', t));
    },
    re = (t) => g('sis' + t);
  for (let t = 0; t < 2; t++) {
    const e = ['ran.jpg', 'yi.jpg'][t];
    re(t).querySelector('i').style.backgroundImage = 'url("' + getAssetUrl(e) + '")';
  }
  function rt(t) {
    ((mt = Number(t)), (Ht.hidden = mt <= 0 || n !== 'walk'));
  }
  function v() {
    (rt(0), (ht.hidden = !0), g('mappable').setAttribute('aria-expanded', 'false'));
  }
  function yt() {
    gt !== r.state.place &&
      ((gt = r.state.place),
      (g('mappable').querySelector('span').textContent = gt),
      te.scenes.forEach((e, a) =>
        g('goto' + a).setAttribute('aria-current', String(gt === e.name))
      ));
    const t = !!r.targetPower[r.state.leader];
    if (
      (g('crest').getAttribute('aria-pressed') !== String(t) &&
        g('crest').setAttribute('aria-pressed', String(t)),
      Zt !== r.state.leader)
    ) {
      Zt = r.state.leader;
      for (let e = 0; e < 2; e++) re(e).setAttribute('aria-pressed', String(Zt === e));
    }
  }
  function X(t = 0, e = r.state.leader) {
    const a = n;
    (wt('walk'),
      (A = !1),
      (ut = -1),
      r.reset(t === 6 ? 0 : t, e),
      t === 6 && (h.start(), se(!0), rt(7.46)),
      P(),
      yt(),
      a === 'home' && rt(4.31),
      a === 'film' && V());
  }
  function Ie() {
    Vt = !1;
    const t = m('.gj-snap');
    (t.classList.remove('show'),
      t.offsetWidth,
      t.classList.add('show'),
      x.toBlob((e) => {
        if (!e) return;
        let a = URL.createObjectURL(e),
          o = document.createElement('a');
        ((o.href = a),
          (o.download = '归界-' + r.state.place + '-' + Date.now() + '.png'),
          o.click(),
          setTimeout(() => URL.revokeObjectURL(a), 7e3));
      }, 'image/png'));
  }
  function H(t = !1) {
    Q < 0 || ((Q = -1), u.removeAttribute('data-arrival'), r.orbit(0, !0), t && rt(4.68));
  }
  function qe(t) {
    if (i.running()) {
      i.frame(t, $);
      return;
    }
    if (Q >= 0) {
      if (((Q += t), Q < 3.891)) {
        (0, Te.arrival)(s, r, Q, $, Re);
        return;
      }
      H(!0);
    }
    const e = (k, N) => Number(p.has(k) || p.has(N)),
      a = {
        x: e('KeyD', 'ArrowRight') - e('KeyA', 'ArrowLeft') + B,
        y: e('KeyW', 'ArrowUp') - e('KeyS', 'ArrowDown') + U,
      };
    let o = p.has('ShiftLeft') || p.has('ShiftRight') || Math.hypot(B, U) > 0.89;
    if (
      ((p.has('KeyQ') || p.has('KeyE')) && r.turn((p.has('KeyQ') ? 1 : -1) * t * 2.21, 0),
      mt > 0 && rt(mt - t),
      Math.abs(a.x) + Math.abs(a.y) > 0.18 && mt > 1.53 && rt(1.297),
      h.state.running)
    ) {
      h.tick($, t, a);
      const k = h.state;
      k.spot > 0.15 &&
        m('.gj-flash').classList.contains('gj-show') &&
        (clearTimeout(nt), m('.gj-flash').classList.remove('gj-show'));
      const N = !k.found && k.spot > 0.76 && k.y > 13.91;
      (N && (k.found = !0), W.river(k.speed, Math.max(0, 1 - Math.abs(k.y - 16) / 7), N));
      const Tt = !k.hinting || !ht.hidden || mt > 0.005;
      (g('peek').hidden !== Tt && (g('peek').hidden = Tt), yt());
      return;
    }
    if (i.roam(t, $, a, o)) return;
    const M = Math.max(1, Math.ceil(t * 60));
    for (let k = 0; k < M; k++) r.advance(t / M, a, o);
    if (i.checkEdge(a, t)) return;
    (st.update(t),
      i.shore(),
      W.step(r.party, r.state.leader),
      K.tick(t) === 'hint' &&
        ot(
          matchMedia('(pointer:coarse)').matches
            ? '试试点亮起的手掌，跟暗灵打个招呼'
            : '按 G，和暗灵打个招呼'
        ),
      u.hasAttribute('data-postcard') || r.pose($),
      yt());
  }
  const Nt = (t) => {
      if (
        (H(),
        K.busy() && !['snap', 'audio', 'full', 'eye'].includes(t) && K.stop(),
        t === 'mappable')
      ) {
        let e = ht.hidden;
        (v(), (ht.hidden = !e), g(t).setAttribute('aria-expanded', String(e)));
        return;
      }
      if (t.startsWith('goto')) {
        X(+t.slice(-1));
        return;
      }
      if (h.state.running) {
        if ((t === 'peek' && (t = 'face'), t === 'hop')) {
          v();
          const e = h.pause();
          (I('hop', e ? 'play' : 'pause', e ? '开船（空格）' : '停船（空格）'),
            ot(e ? '停泊中　·　再点一次继续航行' : '继续航行'));
          return;
        }
        if (t === 'face') {
          v();
          const e = h.toggle();
          (I('face', e ? 'pair' : 'boatview', e ? '回到跟随视角（R）' : '切到船头视角（R）'),
            ot(e ? '船头视角 · 松开摇杆看看桥顶' : '跟随视角'));
          return;
        }
        if (t === 'crest') {
          X(3);
          return;
        }
      }
      if (t === 'crest') {
        (v(), W.bell(r.ability() ? 'magic' : 'calm'), yt());
        return;
      }
      if (t === 'notes') {
        let e = Ht.hidden;
        (v(), e && rt(9.312));
        return;
      }
      if (['sis0', 'sis1', 'hello', 'face', 'hop', 'snap', 'switch'].includes(t)) {
        (v(),
          (t === 'sis0' || t === 'sis1' || t === 'switch') && W.bell('swap'),
          (t === 'sis0' || t === 'sis1') && r.swap(+t.slice(-1)),
          t === 'switch' && r.swap(),
          t === 'hello' &&
            (h.state.running &&
              h.state.first &&
              (h.toggle(), I('face', 'boatview', '切到船头视角（R）')),
            r.wave(),
            h.state.running || K.start(),
            K.busy() &&
              (W.bell('paw'), clearTimeout(nt), m('.gj-flash').classList.remove('gj-show'))),
          t === 'face' && r.recenter(),
          t === 'hop' && (l.active() ? r.jump() : i.jump(!1)),
          t === 'snap' && ((Vt = !0), W.bell('snap')),
          yt());
        return;
      }
    },
    ze = (t, e) => {
      if (
        (H(),
        K.busy() && !['KeyP', 'KeyH', 'KeyM', 'KeyF'].includes(t) && (K.stop(), t === 'Escape'))
      )
        return !0;
      if (t === 'KeyT')
        return (
          e.repeat || _('weather' + ((kt.findIndex((o) => o[2] === w) + 1) % (l.active() ? 3 : 4))),
          !0
        );
      let a = {
        KeyX: 'crest',
        Digit1: 'sis0',
        Digit2: 'sis1',
        KeyR: 'face',
        KeyG: 'hello',
        Space: 'hop',
        KeyP: 'snap',
        KeyV: 'mappable',
        Slash: 'notes',
        Tab: 'switch',
      };
      if (t in a) return (e.preventDefault(), e.repeat || Nt(a[t]), !0);
      if (t === 'Escape' && !ht.hidden) return (v(), !0);
      if (
        t.startsWith('Arrow') ||
        ['KeyW', 'KeyS', 'KeyD', 'KeyA', 'KeyQ', 'KeyE', 'ShiftLeft', 'ShiftRight'].includes(t)
      )
        return (e.preventDefault(), p.add(t), (ht.hidden = !0), !0);
    };
  let oe = !!window.__lens,
    le = 10;
  const i = (0, Ae.mountGame)({
    world: s,
    game: r,
    host: u,
    on: c,
    fx: W,
    keys: p,
    command: _,
    resetMove: Z,
    reflect: yt,
    quiet: v,
    home: vt,
    toast: ot,
    svg: Mt,
    clearTip() {
      (clearTimeout(nt),
        m('.gj-flash').classList.remove('gj-show'),
        (m('.gj-flash span').textContent = ''));
    },
    climate(t) {
      ((y = w = t), P());
    },
    dawn() {
      ((w = 10), P());
    },
    input() {
      return {
        x:
          Number(p.has('KeyD') || p.has('ArrowRight')) -
          Number(p.has('KeyA') || p.has('ArrowLeft')) +
          B,
        y:
          Number(p.has('KeyW') || p.has('ArrowUp')) -
          Number(p.has('KeyS') || p.has('ArrowDown')) +
          U,
      };
    },
    sound(t) {
      (t && !Dt && (T = !1), V(t));
    },
    lower(t) {
      J.volume = t ? 0.19 : 0.63;
    },
    unhide() {
      ((R = !1), z());
    },
  });
  function Pe() {
    (n !== 'walk' || l.active() ? X(i.arrival(), 0) : h.state.running && X(3),
      H(),
      K.stop(),
      st.forget(),
      (E = null),
      v(),
      Z(),
      i.start());
  }
  function ce(t = !1) {
    ((n !== 'walk' || l.active() || h.state.running) && X(3),
      H(),
      K.stop(),
      st.forget(),
      (E = null),
      v(),
      Z(),
      i.swim(t));
  }
  const ue = {
    battle: i,
    sail: h,
    game: r,
    duo: l,
    walk: X,
    home: vt,
    command: _,
    world: s,
    keys: p,
    hide: (t) => {
      ((R = t), z());
    },
    step: (t) => {
      Lt(t);
    },
    setWeather: (t) => {
      ((y = w = t), P());
    },
    restore(t) {
      ((window.__lens = t ? !1 : oe),
        Kt(),
        vt(),
        (y = w = le),
        P(),
        (G = performance.now()),
        s.show($, y),
        window.__lens || (dt = requestAnimationFrame(Lt)));
    },
  };
  window.__lens && (window.rehearsal = ue);
  function I(t, e, a) {
    const o = g(t);
    ((o.title = a), o.setAttribute('aria-label', a), (o.querySelector('svg').outerHTML = Mt(e)));
  }
  function ot(t) {
    (clearTimeout(nt),
      (m('.gj-flash span').textContent = t),
      m('.gj-flash').classList.add('gj-show'),
      (nt = setTimeout(() => m('.gj-flash').classList.remove('gj-show'), 1650)));
  }
  function q() {
    ((ne = performance.now()), et && ((et = !1), z()));
  }
  function z() {
    const t = R || et;
    (u.toggleAttribute('data-dim', t),
      (u.inert = t),
      (x.style.cursor = t ? 'none' : n === 'film' ? 'pointer' : F.size ? 'grabbing' : 'grab'));
  }
  function pe() {
    (I('audio', T ? 'off' : 'on', T ? '开启声音（M）' : '关闭声音（M）'),
      g('audio').setAttribute('aria-pressed', String(!T)));
  }
  function V(t = !1) {
    const e = n === 'film' ? jt : u.hasAttribute('data-battle') ? J : O;
    if (
      (S !== e && (S.pause(), (S = e)),
      W.volume(!T && !document.hidden && n !== 'film'),
      (S.loop = n !== 'film'),
      t)
    )
      try {
        S.currentTime = n === 'film' ? b : 0;
      } catch {}
    if ((pe(), T || document.hidden || (n === 'film' && !A))) {
      S.pause();
      return;
    }
    S.paused &&
      S.play().catch((a) => {
        a.name !== 'AbortError' && ((T = !0), pe(), ot('音乐暂时无法播放'));
      });
  }
  function Kt() {
    const t = Math.max(innerWidth, 1),
      e = Math.max(innerHeight, 1),
      a = St.light
        ? Math.min(0.75, Math.sqrt(460800 / (t * e)), 960 / Math.max(t, e))
        : Math.min(devicePixelRatio || 1, Math.sqrt(144e4 / (t * e)), 1920 / Math.max(t, e)),
      o = Math.max(2, 2 * Math.round((t * a) / 2)),
      M = Math.max(2, 2 * Math.round((e * a) / 2));
    (s.targets(o, M), (d.aspect = t / e), d.updateProjectionMatrix(), l.active() && l.resize());
  }
  for (const [t, e] of Object.entries({
    position: 'fixed',
    inset: '0',
    display: 'block',
    width: '100%',
    height: '100%',
    'touch-action': 'none',
  }))
    x.style.setProperty(t, e, 'important');
  function P() {
    (Jt.forEach((t, e) => g('place' + e).setAttribute('aria-current', String(ut === e))),
      kt.forEach((t, e) => g('weather' + e).setAttribute('aria-pressed', String(t[2] === w))));
  }
  function Z() {
    ((xt = Ct = Rt = pt = B = U = Ft = 0),
      (ft = null),
      p.clear(),
      F.clear(),
      (m('.gj-stick i').style.transform = ''));
  }
  function bt(t, e = 0) {
    (clearTimeout(Xt),
      (ee.hidden = !t),
      g('help').setAttribute('aria-expanded', String(t)),
      t && e && (Xt = setTimeout(() => bt(!1), e)));
  }
  function wt(t) {
    if ((i.stop(), i.hideShore(), n === 'home')) {
      (r.halt(), d.updateProjectionMatrix(), (w = y = 10));
      for (const e of r.party) (delete e.visible, delete e.stillWeight, delete e.breeze);
    }
    (h.state.running && (h.end(), W.river(-1), (g('peek').hidden = !0), se(!1), (gt = '')),
      l.active() && (l.stop(), (gt = '')),
      K.stop(),
      clearTimeout(nt),
      m('.gj-flash').classList.remove('gj-show'),
      n === 'walk' && t !== 'walk' && r.halt(),
      st.forget(),
      (E = null),
      v(),
      (Q = -1),
      u.removeAttribute('data-arrival'),
      (n = t),
      (R = !1),
      (et = !1),
      (Y = !1),
      (u.dataset.mode = t),
      De.forEach((e) => (e.hidden = !e.dataset.for.split(' ').includes(t))),
      (g('start').hidden = t !== 'fly'),
      bt(!1),
      Z(),
      q(),
      z());
  }
  function fe() {
    const t = Math.cos(it);
    (d.up.set(0, 0, 1),
      d.lookAt(L.x + t * Math.sin(at), L.y + t * Math.cos(at), L.z + Math.sin(it)),
      Math.abs(At) > 1e-5 && d.rotateZ(At),
      d.updateProjectionMatrix(),
      d.updateMatrixWorld(!0));
  }
  function de(t, e, a) {
    ((_t = at = Math.atan2(t, e)), (Wt = it = Math.atan2(a, Math.hypot(t, e))));
  }
  function _e(t) {
    const [, e, a, o] = Jt[t];
    (Z(),
      L.set(...e),
      de(a[0] - e[0], a[1] - e[1], a[2] - e[2]),
      (d.fov = o),
      (At = 0),
      (ut = t),
      fe(),
      P(),
      bt(!1));
  }
  function he() {
    y = w = i.cover(ie ? 0 : Pt);
  }
  function vt() {
    const t = n === 'film';
    (wt('home'),
      (Pt = 0),
      (w = y = 24.45),
      (ut = -1),
      (A = !1),
      he(),
      P(),
      t && !Dt && (T = !0),
      V(t));
  }
  function It(t = !1) {
    if (n === 'fly') return;
    const e = n === 'film';
    if ((d.getWorldDirection($t), de($t.x, $t.y, $t.z), e && s.route)) {
      const a = s.route(b, tt);
      ((y = a.climate),
        (At = a.tilt || 0),
        (w = kt.reduce((o, M) => (Math.abs(M[2] - y) < Math.abs(o[2] - y) ? M : o))[2]));
    }
    ((A = !1), wt('fly'), (ut = -1), P(), e && V(), t && bt(!0, 5800));
  }
  function Yt() {
    ((We.textContent = ta(b) + ' / 00:42'),
      (ct.value = String(b)),
      ct.style.setProperty('--progress', ((100 * b) / qt).toFixed(2) + '%'));
  }
  function me(t) {
    ((A = !t), I('pause', A ? 'pause' : 'play', A ? '暂停（空格）' : '继续播放（空格）'), q(), V());
  }
  function ge(t) {
    (wt('film'),
      (tt = t),
      (b = 0),
      (A = !0),
      (m('[data-route]').textContent =
        t === 0 ? 'A · 花谷入城' : t === 1 ? 'B · 穿桥追月' : 'C · 一镜到底'),
      Dt || (T = !1),
      I('pause', 'pause', '暂停（空格）'),
      Yt(),
      V(!0),
      s.paint(0, tt),
      (G = performance.now()));
  }
  function ye(t) {
    b = D(t, 0, qt - 0.005);
    try {
      S.currentTime = b;
    } catch {}
    (s.paint(b, tt), Yt(), q());
  }
  const Bt = document.documentElement,
    be = () => document.fullscreenElement || document.webkitFullscreenElement,
    Ut = Bt.requestFullscreen || Bt.webkitRequestFullscreen;
  g('full').hidden = !Ut;
  function we() {
    const t = be();
    (I('full', t ? 'shrink' : 'full', t ? '退出全屏（F）' : '全屏（F）'), Kt());
  }
  async function Xe() {
    if (Ut)
      try {
        be()
          ? await (document.exitFullscreen || document.webkitExitFullscreen).call(document)
          : await Ut.call(Bt);
      } catch {
        ot('当前窗口不支持全屏');
      }
  }
  function _(t) {
    if ((q(), t === 'launch' || t === 'valleywind')) {
      (H(), K.stop(), st.forget(), v(), h.state.running && X(0), i.launch(t === 'valleywind'));
      return;
    }
    if (t === 'swim' || t === 'shore' || t === 'lake') {
      ce(t === 'lake' ? 'lake' : t === 'swim');
      return;
    }
    if (t === 'battle' || (t === 'weather3' && n === 'walk' && !l.active())) {
      Pe();
      return;
    }
    if (i.running() && !['audio', 'full'].includes(t)) {
      i.command(t);
      return;
    }
    if (t === 'portrait' && n === 'home') {
      ((oe = !!window.__lens),
        (le = w),
        cancelAnimationFrame(dt),
        (window.__lens = !0),
        window.showGJPortrait(ue));
      return;
    }
    if (t === 'duet') {
      (wt('walk'), (A = !1), (Q = -1), (ut = -1), P(), l.start(0));
      return;
    }
    if (l.active()) {
      if (t === 'goto6') {
        (v(), ot('回到菜单，选「姐妹同行」就能乘船'));
        return;
      }
      if (t.startsWith('goto')) {
        (v(), Z(), l.start(+t.slice(-1)));
        return;
      }
      if (l.action(t)) return;
    }
    if (t === 'walk') {
      X(0, 0);
      return;
    }
    if ((n === 'walk' && Nt(t), t.startsWith('place'))) {
      (It(), _e(Number(t.slice(-1))));
      return;
    }
    if (t.startsWith('weather')) {
      ((w = kt[Number(t.slice(-1))][2]), ie && (y = w), P());
      return;
    }
    switch (t) {
      case 'watch':
      case 'start':
        ge(4);
        break;
      case 'change':
        ge(tt === 0 ? 1 : tt === 1 ? 4 : 0);
        break;
      case 'fly':
      case 'leave':
        It(!0);
        break;
      case 'home':
        vt();
        break;
      case 'help':
        bt(ee.hidden);
        break;
      case 'eye':
        ((R = !R), z());
        break;
      case 'audio':
        ((T = !T), (Dt = !0), V(n === 'film'));
        break;
      case 'pause':
        me(A);
        break;
      case 'full':
        Xe();
        break;
    }
  }
  (c(u, 'click', (t) => {
    const e = t.target.closest('button');
    e && (_(e.dataset.cmd), t.detail && e.blur());
  }),
    c(u, 'pointermove', q),
    c(u, 'focusin', q),
    c(ct, 'pointerdown', () => {
      ((Y = !0), S.pause());
    }),
    c(ct, 'input', () => ye(+ct.value)));
  const ve = () => {
    Y && ((Y = !1), V(!0), q());
  };
  (c(window, 'pointerup', ve),
    c(window, 'pointercancel', ve),
    c(x, 'pointerdown', (t) => {
      if (t.button === 0) {
        if (R) {
          ((R = !1), z(), q());
          return;
        }
        if (n === 'film') {
          et ? q() : me(A);
          return;
        }
        if (n !== 'home' && !(i.running() && (!i.canPlay() || i.state.cinema || i.ownsMouse(t)))) {
          if (n === 'walk') {
            if (K.busy()) {
              K.stop();
              return;
            }
            (H(),
              v(),
              (E =
                !l.active() && !F.size
                  ? [t.clientX, t.clientY, performance.now(), t.pointerId]
                  : null));
          }
          (document.activeElement?.blur?.(),
            x.setPointerCapture(t.pointerId),
            F.set(t.pointerId, [t.clientX, t.clientY, l.side(t.clientX, t.clientY)]),
            z());
        }
      }
    }));
  const Gt = () => {
    const [t, e] = F.values();
    return Math.hypot(t[0] - e[0], t[1] - e[1]);
  };
  (c(x, 'pointermove', (t) => {
    if ((t.pointerType !== 'touch' && q(), i.state.cinema || i.ownsMouse(t))) return;
    E &&
      Math.hypot(t.clientX - E[0], t.clientY - E[1]) > (t.pointerType === 'touch' ? 10 : 5) &&
      (E = null);
    const e = F.get(t.pointerId);
    if (!e) return;
    const a = F.size > 1 ? Gt() : 0,
      o = t.clientX - e[0],
      M = t.clientY - e[1];
    if (((e[0] = t.clientX), (e[1] = t.clientY), l.active())) {
      l.drag(e[2], o, M);
      return;
    }
    if (n === 'walk') {
      F.size === 1
        ? r.turn(
            (3.21 * o) / Math.max(400, Math.min(innerHeight, innerWidth)),
            (1.72 * M) / Math.max(380, Math.min(innerHeight, innerWidth))
          )
        : r.zoom(D(a / Math.max(1, Gt()), 0.69, 1.41));
      return;
    }
    if (F.size === 1) {
      const Et = 1.7 / Math.max(290, Math.min(innerHeight, innerWidth));
      ((_t += o * Et), (Wt = D(Wt - M * Et, -1.51, 1.51)));
    } else pt += D((Gt() - a) * 0.004, -0.75, 0.75);
  }),
    c(x, 'pointerup', (t) => {
      if (i.running() || i.air.airborne()) {
        E = null;
        return;
      }
      (E &&
        E[3] === t.pointerId &&
        performance.now() - E[2] < 541 &&
        n === 'walk' &&
        !l.active() &&
        !K.busy() &&
        !h.state.running &&
        st.start(t.clientX, t.clientY),
        (E = null));
    }),
    c(x, 'pointercancel', () => {
      E = null;
    }),
    c(x, 'lostpointercapture', (t) => {
      (F.delete(t.pointerId), z());
    }),
    c(
      x,
      'wheel',
      (t) => {
        if (
          n === 'film' ||
          (t.preventDefault(), n === 'home' || (i.running() && (!i.canPlay() || i.state.cinema)))
        )
          return;
        const e = t.deltaMode === 0 ? t.deltaY : t.deltaY * 28;
        if (l.active()) {
          r.coTurn(l.side(t.clientX, t.clientY), 0, 0, Math.exp(D(e * 0.00109, -0.36, 0.36)));
          return;
        }
        if (n === 'walk') {
          (H(), r.zoom(Math.exp(D(e * 0.00109, -0.36, 0.36))));
          return;
        }
        pt = D(pt - 0.0026 * e, -2.5, 2.5);
      },
      { passive: !1 }
    ));
  const lt = m('.gj-stick');
  (c(lt, 'pointerdown', (t) => {
    (H(), (ft = t.pointerId), lt.setPointerCapture(ft), bt(!1));
  }),
    c(lt, 'pointermove', (t) => {
      if (ft !== t.pointerId) return;
      const e = lt.getBoundingClientRect(),
        a = t.clientX - e.left - e.width * 0.5,
        o = t.clientY - e.top - e.height * 0.5,
        M = Math.max(32, Math.hypot(a, o));
      ((B = a / M),
        (U = -o / M),
        (lt.firstElementChild.style.transform = 'translate(' + B * 29 + 'px,' + -U * 29 + 'px)'));
    }),
    c(lt, 'lostpointercapture', (t) => {
      ft === t.pointerId && ((ft = null), (B = U = 0), (lt.firstElementChild.style.transform = ''));
    }));
  for (const t of ['up', 'down']) {
    const e = g(t);
    (c(e, 'pointerdown', (a) => {
      ((Ft = t === 'up' ? 1 : -1), e.setPointerCapture(a.pointerId));
    }),
      c(e, 'lostpointercapture', () => (Ft = 0)));
  }
  function Ve(t) {
    const e = 1 - Math.exp(-14 * t);
    ((at += (_t - at) * e), (it += (Wt - it) * e), (At *= 1 - e));
    const a = (Ze) => Number(p.has(Ze)),
      o = a('KeyD') - a('KeyA') + B,
      M = a('KeyW') - a('KeyS') + U,
      Et = a('KeyE') - a('KeyQ') + Ft;
    ((xt += (o - xt) * e), (Ct += (M - Ct) * e), (Rt += (Et - Rt) * e));
    const k = D(13 + Math.max(0, -L.y - 90) * 0.09 + Math.max(0, L.z - 12) * 0.24, 13, 165),
      N = t * k * (a('ShiftLeft') || a('ShiftRight') ? 3 : 1),
      Tt = Ct * N + pt * k * e;
    pt *= 1 - e;
    const Me = Math.sin(at),
      ke = Math.cos(at),
      je = Tt * Math.cos(it);
    ((L.x = D(L.x + je * Me + xt * N * ke, -2e3, 2e3)),
      (L.y = D(L.y + je * ke - xt * N * Me, -2350, 910)));
    const xe = s.terrain(L.x, L.y);
    ((L.z = D(
      L.z + Tt * Math.sin(it) + Rt * N,
      Math.max(0, Number.isFinite(xe) ? xe : 0) + 1.62,
      970
    )),
      fe());
  }
  (c(window, 'keydown', (t) => {
    if (i.running() && t.code.startsWith('Alt')) {
      i.alt(t);
      return;
    }
    if (t.altKey || t.ctrlKey || t.metaKey) return;
    const e = t.code;
    if (i.running() && e !== 'KeyM') {
      i.key(t);
      return;
    }
    if (e === 'Space' && n === 'walk' && !l.active() && !h.state.running) {
      (t.preventDefault(), t.repeat || (H(), K.stop(), v(), st.forget(), i.jump(!0)));
      return;
    }
    if (e === 'KeyF' && n === 'walk' && !l.active() && !h.state.running && i.atPier()) {
      (t.preventDefault(), t.repeat || ce());
      return;
    }
    if (l.active() && l.keydown(e, t)) {
      v();
      return;
    }
    if (!(!i.running() && n === 'walk' && ze(e, t))) {
      if (
        n === 'home' &&
        ['KeyW', 'KeyS', 'KeyD', 'KeyA', 'Enter', 'Digit1', 'Digit2'].includes(e) &&
        !(t.target instanceof HTMLButtonElement)
      ) {
        (t.preventDefault(), X(0, e === 'Digit2' ? 1 : 0), e.startsWith('Key') && p.add(e));
        return;
      }
      if (e === 'Escape') {
        R ? ((R = !1), z()) : vt();
        return;
      }
      if (
        !(t.target === ct && (e.startsWith('Arrow') || e === 'Home' || e === 'End')) &&
        !(e === 'Space' && t.target instanceof HTMLButtonElement)
      ) {
        if (
          ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyE', 'KeyQ', 'ShiftLeft', 'ShiftRight'].includes(e)
        ) {
          (e.startsWith('Key') && (t.preventDefault(), It(!1)), p.add(e));
          return;
        }
        t.repeat ||
          (e === 'KeyT' &&
            n === 'fly' &&
            _('weather' + ((kt.findIndex((a) => a[2] === w) + 1) % 3)),
          e === 'KeyF' && _('full'),
          e === 'KeyM' && _('audio'),
          e === 'KeyH' && _('eye'),
          e === 'Space' && (t.preventDefault(), _(n === 'film' ? 'pause' : 'watch')),
          n !== 'film' && /^Digit[1-5]$/.test(e) && _('place' + (+e.slice(-1) - 1)),
          n === 'film' &&
            (e === 'ArrowRight' || e === 'ArrowLeft') &&
            (t.preventDefault(), ye(b + (e === 'ArrowRight' ? 3 : -3))));
      }
    }
  }),
    c(window, 'keyup', (t) => p.delete(t.code)),
    c(window, 'blur', () => {
      (Z(), i.pauseOnBlur());
    }),
    c(document, 'visibilitychange', () => {
      (document.hidden && i.pauseOnBlur(), Z(), (G = performance.now()), V());
    }),
    c(window, 'resize', Kt),
    c(document, 'fullscreenchange', we),
    c(document, 'webkitfullscreenchange', we));
  const St = window.guijieGraphics;
  St.connect(
    u,
    () => {
      (Z(), i.releaseControls());
    },
    Kt
  );
  function Lt(t) {
    if ((St.sample(t), St.opened)) {
      ((G = t), window.__lens || (dt = requestAnimationFrame(Lt)));
      return;
    }
    const e = D((t - G) * 0.001, 0, 1),
      a = Math.min(0.09, e);
    ((G = t),
      document.hidden ||
        (n === 'film'
          ? (A && !Y && (b = Math.min(qt - 0.001, b + e)),
            s.paint(b, tt),
            Yt(),
            A &&
              !Y &&
              !T &&
              !S.paused &&
              S.readyState >= 2 &&
              Math.abs(S.currentTime - b) > 0.4 &&
              (S.currentTime = b),
            !et && A && !Y && t - ne > 2850 && ((et = !0), z()),
            b >= qt - 0.001 && !Y && A && (($ = b), It(!0)))
          : (i.state.cinema || ($ += a),
            n === 'home' ? ((Pt += a), he()) : n === 'walk' ? l.active() || qe(a) : Ve(a),
            (y += (w - y) * (1 - Math.exp(-a * 2.65))),
            Math.abs(w - y) < 0.02 && (y = w),
            l.active()
              ? l.run(a, $, y)
              : i.drawFinale() || (n === 'walk' && i.after(a, $), s.show($, y)),
            Vt && Ie())),
      window.__lens || (dt = requestAnimationFrame(Lt)));
  }
  ((u.dispose = () => {
    (ae.abort(),
      cancelAnimationFrame(dt),
      clearTimeout(nt),
      clearTimeout(Xt),
      i.stop(),
      W.release());
    for (let t of [jt, O, J]) (t.pause(), t.removeAttribute('src'));
    u.remove();
  }),
    Kt(),
    wt('walk'),
    await i.warm(),
    vt(),
    s.show($, y));
  const Qt = document.getElementById('load');
  return (
    Qt && !Qt.classList.contains('failure') && (Qt.style.display = 'none'),
    St.ready(),
    (G = performance.now()),
    window.__lens || (dt = requestAnimationFrame(Lt)),
    u.dispose
  );
}

export { ea as attachUI };
