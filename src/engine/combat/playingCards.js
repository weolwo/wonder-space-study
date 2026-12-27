import * as __dep_0 from 'three';

var M = __dep_0;
const N = (e) => {
    const t = e % 52;
    return (t % 4) * 13 + (([0, 11, 6, 9][t % 4] + Math.floor(t / 4) * 7) % 13);
  },
  Q = (e, t) => (e === 'card' ? (t === 2 ? 3 : 1) : e === 'deck' ? 7 : e === 'crown' ? 12 : 0),
  $ = 52,
  L = 0.093,
  U = 0.7 * L,
  _ = 0.19,
  R = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'],
  B = (e) => R[e % 13] + '♠♥♣♦'[Math.floor(e / 13)],
  g = '#cc1938',
  F = '#141929',
  z = '#d19a32',
  y = '#fffdf4',
  h = 210,
  d = 300,
  p = 7,
  m = h + 2 * p,
  k = d + 2 * p,
  u = 9,
  I = 6;
let v;
function T(e, t, l, o, i, a = !1, n = t % 2 ? g : F) {
  if ((e.save(), e.translate(l, o), e.scale(i, a ? -i : i), e.save(), e.beginPath(), t === 3))
    (e.moveTo(0, -1.15), e.lineTo(0.87, 0), e.lineTo(0, 1.15), e.lineTo(-0.87, 0));
  else if (t === 2)
    for (const [f, s] of [
      [0, -0.49],
      [-0.471, 0.267],
      [0.471, 0.267],
    ])
      (e.moveTo(f + 0.506, s), e.arc(f, s, 0.506, 0, Math.PI * 2));
  else
    (t ? e.translate(0, 0.025) : (e.translate(0, -0.232), e.scale(0.989, -0.823)),
      e.moveTo(0, 1),
      e.bezierCurveTo(-0.235, 0.573, -1, 0.12, -1, -0.391),
      e.bezierCurveTo(-1, -1.029, -0.287, -1.205, 0, -0.624),
      e.bezierCurveTo(0.287, -1.205, 1, -1.029, 1, -0.391),
      e.bezierCurveTo(1, 0.12, 0.235, 0.573, 0, 1));
  (e.closePath(),
    e.restore(),
    (e.fillStyle = n),
    e.fill(),
    t % 2 ||
      (e.beginPath(),
      e.moveTo(-0.445, 1.057),
      e.quadraticCurveTo(-0.094, 0.813, -0.089, -0.072),
      e.lineTo(0.089, -0.072),
      e.quadraticCurveTo(0.094, 0.813, 0.445, 1.057),
      e.fill()),
    e.restore());
}
function O(e, t, l) {
  const o = l + 1;
  if (o === 1) {
    T(e, t, 105, 150, 60);
    return;
  }
  const i = [],
    a = (n) => i.push([71, n], [139, n]);
  (o <= 3
    ? i.push([105, 59], [105, 241])
    : (a(51), a(249), o >= 9 ? (a(117), a(183)) : o >= 6 && a(150)),
    (o === 3 || o === 5 || o === 9) && i.push([105, 150]),
    (o === 7 || o === 8) && i.push([105, 100]),
    o === 8 && i.push([105, 200]),
    o === 10 && i.push([105, 84], [105, 216]));
  for (const [n, f] of i) T(e, t, n, f, o < 4 ? 29 : o < 6 ? 25 : o < 9 ? 22 : 19.6, f > 150);
}
function V(e, t, l) {
  const o = l === 11,
    i = l === 12,
    a = l === 10,
    n = '#152344',
    f = '#245494',
    s = '#ffdb78',
    A = '#ffe0b7',
    w = t % 2 ? g : f;
  function r(b, S, j = n, W = 2) {
    e.beginPath();
    for (let P = 0; P < S.length; P += 2) e.lineTo(S[P], S[P + 1]);
    (e.closePath(),
      (e.fillStyle = b),
      e.fill(),
      W && ((e.lineWidth = W), (e.strokeStyle = j), e.stroke()));
  }
  ((e.lineJoin = 'round'),
    (e.strokeStyle = n),
    (e.lineWidth = 2.7),
    e.strokeRect(43, 27, 124, 246),
    (e.fillStyle = '#fff2ce'),
    e.fillRect(45, 29, 120, 242));
  for (let b = 0; b < 2; b++)
    (e.save(),
      b && (e.translate(h, d), e.rotate(Math.PI)),
      e.translate(45, 28),
      t % 2 || (e.translate(120, 0), e.scale(-1, 1)),
      e.beginPath(),
      e.rect(0, 0, 120, 122.4),
      e.clip(),
      r(n, [25, 82, 46, 29, 90, 34, 105, 109, 19, 113]),
      r(w, [1, 92, 38, 79, 73, 75, 119, 94, 119, 126, 1, 126]),
      r(o ? z : n, [4, 124, 44, 79, 66, 79, 103, 124]),
      r(s, [26, 92, 33, 83, 87, 120, 77, 126]),
      r(y, [13, 122, 72, 77, 79, 84, 37, 122]),
      r(A, [42, 41, 40, 54, 33, 64, 40, 65, 43, 77, 57, 82, 77, 72, 79, 39]),
      r(n, [42, 53, 57, 52, 49, 56, 46, 59, 44, 56], n, 0),
      r(g, [41, 69, 50, 68, 44, 71], g, 0),
      r(
        o ? s : i ? y : z,
        [60, 39, 89, 31, 94, 69, 86, 83, 95, 88, 73, 95, 64, 73, 77, 56, 66, 60]
      ),
      i &&
        (r(y, [41, 74, 52, 77, 65, 67, 70, 79, 54, 98, 43, 92, 38, 97]),
        r(n, [35, 68, 46, 65, 60, 70, 48, 71, 43, 68], n, 1)),
      a
        ? (r(g, [21, 39, 56, 5, 100, 15, 104, 41, 81, 33, 79, 43, 49, 36]),
          r(s, [22, 34, 82, 28, 87, 38, 30, 45]),
          r(f, [89, 29, 103, 3, 116, 15, 106, 22, 112, 24, 93, 34]))
        : (r(s, [32, 44, 24, 11, 42, 26, 57, 3, 73, 24, 91, 8, 83, 42]),
          r(w, [33, 32, 84, 29, 83, 43, 32, 45]),
          r(y, [48, 36, 56, 28, 64, 36, 56, 44])),
      T(e, t, 16, 62, 12.7),
      T(e, t, 95, 108, 9.6, !1, s),
      e.restore());
  ((e.fillStyle = n), e.fillRect(44, 148, 122, 4));
}
function X(e) {
  ((e.lineWidth = 4),
    (e.strokeStyle = '#c98d34'),
    (e.fillStyle = '#104846'),
    e.beginPath(),
    e.roundRect(8, 8, 194, 284, 8),
    e.fill(),
    e.stroke(),
    e.translate(105, 150),
    (e.strokeStyle = '#6ab69d'),
    (e.lineWidth = 1.6));
  for (let t = 0; t < 24; t++) {
    const l = (t * Math.PI) / 24;
    (e.beginPath(), e.ellipse(0, 0, 85, 39, l, 0, 2 * Math.PI), e.stroke());
  }
  for (let t = 0; t < 2; t++)
    (t && e.rotate(Math.PI),
      (e.strokeStyle = '#f1d890'),
      (e.lineWidth = 2),
      e.beginPath(),
      e.moveTo(-84, -3),
      e.lineTo(-84, -121),
      e.lineTo(-33, -121),
      e.lineTo(0, -108),
      e.lineTo(33, -121),
      e.lineTo(84, -121),
      e.lineTo(84, -3),
      e.stroke(),
      T(e, 0, 0, -93, 10, !1, '#f1d890'));
  (e.beginPath(), e.arc(0, 0, 39, 0, 2 * Math.PI), e.fill(), e.stroke(), e.beginPath());
  for (let t = 0; t < 16; t++) {
    const l = t % 2 ? 11 : t % 4 ? 23 : 34,
      o = (t * Math.PI) / 8;
    e.lineTo(l * Math.cos(o), l * Math.sin(o));
  }
  ((e.fillStyle = '#fff0bb'), e.fill());
}
function Y(e, t) {
  if (
    (e.save(),
    e.translate((t % u) * m + p, Math.floor(t / u) * k + p),
    (e.fillStyle = y),
    (e.strokeStyle = '#472f39'),
    (e.lineWidth = 3.5),
    e.beginPath(),
    e.roundRect(2, 2, h - 4, d - 4, 13),
    e.fill(),
    e.stroke(),
    t === $)
  )
    X(e);
  else {
    const l = Math.floor(t / 13),
      o = t % 13;
    o > 9 ? V(e, l, o) : O(e, l, o);
    for (let i = 0; i < 2; i++) {
      (i && (e.translate(h, d), e.rotate(Math.PI)),
        (e.fillStyle = l % 2 ? g : F),
        (e.font = 'bold 42px Georgia, "Times New Roman", serif'),
        (e.textAlign = 'center'));
      for (const a of [23, h - 23]) (e.fillText(R[o], a, 41, 34), T(e, l, a, 67, 13));
    }
  }
  e.restore();
}
function q() {
  if (v) return v;
  const e = document.createElement('canvas');
  ((e.width = m * u), (e.height = k * I));
  const t = e.getContext('2d');
  for (let l = 0; l <= $; l++) Y(t, l);
  return (
    (v = new M.CanvasTexture(e)),
    (v.name = '流光扑克牌'),
    (v.minFilter = M.LinearMipmapLinearFilter),
    (v.anisotropy = 4),
    v
  );
}
function Z(e, t, l, o, i) {
  e.drawImage(q().image, (t % u) * m + p, Math.floor(t / u) * k + p, h, d, l, o, i, (i * d) / h);
}
const x = `
 uniform sampler2D playingCards;
 vec4 paper(vec2 uv,float id){
   if(!gl_FrontFacing)uv.x=1.-uv.x;
   vec2 tile=vec2(mod(id,${u}.),${I - 1}.-floor(id/${u}.));
   vec2 xy=(uv*vec2(${h}.,${d}.)+${p}.)/vec2(${m}.,${k}.);
   return texture2D(playingCards,(tile+xy)/vec2(${u}.,${I}.));
 }`;

export {
  $ as backId,
  N as cardAt,
  L as cardHeight,
  U as cardWidth,
  q as cards,
  Q as cardsUsed,
  Z as drawFace,
  _ as flightTime,
  B as label,
  x as paperGLSL,
};
