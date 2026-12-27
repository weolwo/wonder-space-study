import * as __dep_0 from '@/engine/world/neighborhoods.js';
import * as __dep_1 from '@/engine/world/atlas.js';
import * as __dep_2 from '@/engine/world/paths.js';

var e = __dep_1,
  U = __dep_2,
  W = __dep_0;
function X(o, f) {
  const t = f.getContext('2d'),
    m = 252;
  f.width = f.height = m;
  const c = new Map();
  for (const a of [e.town, e.meadow, e.water, e.lake]) {
    const i = document.createElement('canvas');
    ((i.width = a.w), (i.height = a.h));
    const r = i.getContext('2d'),
      h = r.createImageData(a.w, a.h),
      u = new Uint32Array(h.data.buffer);
    for (let s = 0; s < u.length; s++) {
      const l = a.cells[s];
      a === e.water || a === e.lake
        ? (u[s] = l ? 0 : 4285747253)
        : l &&
          (u[s] =
            a === e.town ? (l === 1 ? 4286680220 : 4289246141) : l === 1 ? 4283528538 : 4286161040);
    }
    if ((r.putImageData(h, 0, 0), c.set(a, i), a === e.town)) {
      r.fillStyle = '#ffe1a1';
      for (const [s, l, d, p, b, k] of W.default.stairs) {
        (r.save(),
          r.translate((s - a.x0) * a.k + 0.5, (l - a.y0) * a.k + 0.5),
          r.rotate(Math.atan2(p, d)));
        const S = b > 4 ? 4 : 3;
        for (let y = 0; y < S; y++) r.fillRect((y * b * a.k) / S, -k * a.k, 1.27, k * 2 * a.k);
        r.restore();
      }
    }
  }
  const w = document.createElement('canvas');
  w.width = w.height = 72;
  const M = w.getContext('2d'),
    x = M.createImageData(72, 72),
    $ = new Uint32Array(x.data.buffer);
  let P, C;
  function j(a, i, r) {
    if (
      (a - r >= -192 && a + r < 192 && i - r >= -186 && i + r < 226) ||
      (a - r >= -520 && a + r < -174 && i - r >= -1920 && i + r < -1020)
    )
      return;
    const h = 16 * Math.round(a / 16) - 54,
      u = 16 * Math.round(i / 16) - 54;
    if (P !== h || C !== u) {
      ((P = h), (C = u));
      for (let s = 0; s < $.length; s++) {
        const l = h + ((s % 72) + 0.5) * 1.5,
          d = u + (Math.floor(s / 72) + 0.5) * 1.5,
          p = (d < -950 ? e.lake : e.water).at(l, d) >= 0 || (0, e.region)({ y: d }).at(l, d) >= 0;
        $[s] = p
          ? 0
          : (0, U.road)(l, d, !0) < -0.055
            ? 4285747253
            : d < -950
              ? 4286161040
              : 4286880656;
      }
      M.putImageData(x, 0, 0);
    }
    t.drawImage(w, P, C, 108, 108);
  }
  let T = 0;
  function z(a, i, r) {
    if (((T -= i), T > 0 && i)) return;
    T = 1 / 27;
    const h = o.party[o.state.leader],
      u = o.party[1 - h.id],
      { x: s, y: l } = h,
      d = o.camera.angle,
      p = (0, e.region)(h),
      b = r ? 37 : 25,
      k = (m * 0.5) / b;
    (t.save(),
      t.translate(126, 126),
      (t.fillStyle = p === e.meadow ? '#27393a' : '#493844'),
      t.fillRect(-126, -126, 252, 252),
      t.rotate(d),
      t.scale(-k, k),
      t.translate(-s, -l),
      j(s, l, b));
    const S = (n) =>
      t.drawImage(c.get(n), n.x0 - 0.5 / n.k, n.y0 - 0.5 / n.k, n.w / n.k, n.h / n.k);
    (S(p === e.town ? e.water : e.lake), S(p), (t.lineWidth = 1.8 / k));
    function y(n, g, G, L, q = !1, B = !1) {
      const R = (0, e.dist)(h, n);
      if (R > b - 0.9 && !B) return;
      const v = g / k;
      if ((t.save(), R > b - 1.7)) {
        const A = (0, e.dir)(h, n);
        t.translate(s + Math.sin(A) * (b - 1.72), l - Math.cos(A) * (b - 1.72));
      } else t.translate(n.x, n.y);
      ((t.fillStyle = G),
        (t.strokeStyle = L),
        t.beginPath(),
        q
          ? (t.rotate(-d + Math.PI * 0.25), t.rect(-v, -v, 2 * v, 2 * v))
          : t.arc(0, 0, v, 0, Math.PI * 2),
        t.fill(),
        t.stroke(),
        t.restore());
    }
    if (r) {
      for (const n of r.piers) y(n.start, 4.8, '#85ffe2', '#143f52', !0);
      for (const n of r.stars) n.taken || y(n, 5.2, '#ffed90', '#a56330', !0, !0);
    } else
      for (const n of a.camps)
        if (n.field === p)
          for (const g of n.members)
            g.hp > 0 &&
              y(
                g,
                g === a.boss ? 7 : 5,
                g === a.boss ? '#ffb24d' : '#f44761',
                '#ffe4bd',
                g === a.boss,
                g === a.boss || g === a.nearest
              );
    (y(u, 5, '#6ffbde', '#123a42'),
      t.restore(),
      t.save(),
      t.translate(126, 126),
      (t.strokeStyle = '#fff3c955'),
      (t.lineWidth = 1.8),
      t.beginPath(),
      t.arc(0, 0, 79, 0, Math.PI * 2),
      t.stroke());
    const D = t.createRadialGradient(0, 0, 4, 0, 0, 124);
    (D.addColorStop(0, '#fff4beaf'),
      D.addColorStop(1, '#fff4be08'),
      (t.fillStyle = D),
      t.beginPath(),
      t.moveTo(0, 0),
      t.arc(0, 0, 126, -2.12, -1.02),
      t.fill(),
      t.beginPath(),
      t.moveTo(0, -15),
      t.lineTo(10, 11),
      t.lineTo(0, 6),
      t.lineTo(-10, 11),
      t.closePath(),
      (t.fillStyle = '#fff5bf'),
      (t.strokeStyle = '#332837'),
      t.fill(),
      t.stroke(),
      t.restore());
  }
  return z;
}
function Y(o, f) {
  return [...e.routes, { name: '海湾畅游' }, { name: '花谷溪流' }]
    .map((t, m) => {
      let c = 0;
      if (m < e.routes.length && f)
        for (const M of o.camps) for (const x of M.members) x.hp && (0, e.dist)(x, t) < 17 && c++;
      const w =
        m >= e.routes.length
          ? '收集星光'
          : f
            ? o.boss && (0, e.dist)(t, o.boss) < 19
              ? '蚀月君主'
              : c
                ? '魔灵 × ' + c
                : '暂时安全'
            : '自由探索';
      return `<button data-fight="travel${m}"><i>${String(m + 1).padStart(2, 0)}</i><b>${t.name}</b><small>${w}</small></button>`;
    })
    .join('');
}

export { X as radar, Y as waypoints };
