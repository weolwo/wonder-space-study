import * as __dep_0 from '@/engine/world/paint.js';

var C = __dep_0;
const { sin: g, cos: S, PI: T } = Math,
  h = 2 * T,
  k = '#16413f',
  y = '#592e2e',
  P = '#293952',
  x = '#58324b',
  A = [
    ['页末书屋', k, 'BOOKS'],
    ['海风邮局', P, 'POST'],
    ['金穗面包房', y, 'BAKERY'],
    ['暗灵猫舍', x, 'FAMILIAR'],
    ['望月钟表行', P, 'CLOCKS'],
    ['花与茶', k, 'TEA'],
    ['风栖旅店', y, 'INN'],
    ['星河画室', x, 'ATELIER'],
  ];
function q(e, i, o, m) {
  const [n, u, b] = A[o];
  (e.save(),
    (e.fillStyle = u),
    e.fillRect(0, 0, 512, 240),
    (e.strokeStyle = '#ce9e5c'),
    (e.lineWidth = 5),
    e.strokeRect(8, 7, 496, 226),
    (e.lineWidth = 1.75),
    (e.strokeStyle = '#f4d594'),
    e.strokeRect(15, 14, 482, 212),
    e.translate(256, 120));
  const r = (t, f, d, s, a = !1) => {
      (e.beginPath(),
        e.arc(t, f, d, 0, h),
        a ? ((e.strokeStyle = s), e.stroke()) : ((e.fillStyle = s), e.fill()));
    },
    l = (t, f, d, s = 4) => {
      e.beginPath();
      for (let a = 0; a < s * 2; a++) {
        let v = d * (a % 2 ? 0.23 : 1);
        e.lineTo(t + v * g((a * T) / s), f + v * S((a * T) / s));
      }
      (e.closePath(), (e.fillStyle = '#f7d490'), e.fill());
    };
  for (let t of [-1, 1])
    for (let f of [-1, 1])
      (l(t * 222, f * 88, 12),
        e.beginPath(),
        e.moveTo(t * 220, f * 71),
        e.lineTo(t * 220, f * 48),
        e.quadraticCurveTo(t * 205, f * 87, t * 176, f * 88),
        e.lineTo(t * 209, f * 88),
        e.stroke());
  if (m) {
    ((e.textAlign = 'center'),
      (e.textBaseline = 'middle'),
      (e.font = 'bold 73px "STKaiti","KaiTi","SimSun",serif'),
      (e.fillStyle = '#ffedc6'),
      e.fillText(n, 0, -6, 415),
      (e.font = '500 22px Georgia,serif'),
      (e.fillStyle = '#f2cf8e'),
      e.fillText(b.split('').join('  '), 0, 62, 242));
    for (let t of [-1, 1]) (e.fillRect(139 * t, 62, t * 43, 2), l(t * 126, 62, 5));
    (l(0, -73, 17), l(26, -73, 6), l(-26, -73, 6));
  } else {
    (e.scale(1, 0.87), (e.lineWidth = 4), r(0, 0, 90, '#e0c283', !0));
    for (let t of [-1, 1]) (l(t * 148, 0, 29, 4), l(t * 186, 0, 11), l(t * 108, 0, 5));
    if (((e.fillStyle = '#f7d594'), (e.strokeStyle = '#f8df9d'), o === 0))
      for (let t of [1, -1])
        (e.beginPath(),
          e.moveTo(0, -26),
          e.quadraticCurveTo(29 * t, -49, 57 * t, -38),
          e.lineTo(57 * t, 29),
          e.quadraticCurveTo(22 * t, 23, 0, 42),
          e.closePath(),
          e.fill(),
          (e.fillStyle = u),
          e.fillRect(t * 7, -37, 4, 89),
          (e.fillStyle = '#f5d493'));
    else if (o === 1)
      (e.strokeRect(-58, -33, 116, 66),
        e.beginPath(),
        e.moveTo(-58, -33),
        e.lineTo(0, 7),
        e.lineTo(58, -33),
        e.stroke(),
        r(0, 6, 9, '#ffd681'));
    else if (o === 2) {
      (e.beginPath(),
        e.ellipse(0, 0, 64, 35, -0.44, 0, h),
        e.fill(),
        e.rotate(-0.44),
        (e.strokeStyle = u),
        (e.lineWidth = 6));
      for (let t = -26; t <= 28; t += 26)
        (e.beginPath(), e.moveTo(t - 8, -17), e.lineTo(t + 8, 11), e.stroke());
    } else if (o === 3) {
      (e.beginPath(),
        e.moveTo(-54, -54),
        e.lineTo(-19, -34),
        e.lineTo(19, -34),
        e.lineTo(54, -54),
        e.lineTo(51, 0),
        e.bezierCurveTo(51, 68, -51, 68, -51, 0),
        e.closePath(),
        e.fill());
      for (let t of [-1, 1]) (r(20 * t, 4, 8, u), r(18 * t, 1.28, 2.5, '#fff4b5'));
    } else if (o === 4) {
      r(0, 0, 65, '#f0d785', !0);
      for (let t = 0; t < 12; t++) r(54 * g((t * T) / 6), 54 * S((t * T) / 6), 2.65, '#ffe083');
      (e.beginPath(), e.moveTo(-26, -17), e.lineTo(0, 0), e.lineTo(34, -32), e.stroke());
    } else if (o === 5) {
      for (let t = 0; t < 6; t++) r(34 * g((t * T) / 3), 34 * S((t * T) / 3), 19.5, '#ffe7a2');
      r(0, 0, 18, '#ad5e3a');
    } else o === 6 ? (r(0, 0, 62, '#ffe6a4'), r(21, -19, 57, u), l(9, -3, 24)) : l(0, 0, 70, 8);
  }
  e.restore();
}
function F(e) {
  const i = document.createElement('canvas');
  ((i.width = 2048), (i.height = 1024));
  const o = i.getContext('2d');
  for (let l = 0; l < 16; l++)
    (o.save(),
      o.translate((l % 4) * 512, Math.floor(l / 4) * 256 + 8),
      q(o, null, l % 8, l < 8),
      o.restore());
  const m = new e.T.CanvasTexture(i);
  m.anisotropy = 8;
  let n = [],
    u = [];
  function b(l, t, f, d, s) {
    const a = (s % 4) * 512,
      v = Math.floor(s / 4) * 256;
    for (let [R, E, I] of [
      [0, 0, l],
      [1, 0, t],
      [1, 1, f],
      [1, 1, f],
      [0, 1, d],
      [0, 0, l],
    ])
      (n.push(...I), u.push((a + 3 + 506 * R) / 2048, 1 - (v + 244 - E * 232) / 1024));
  }
  function r() {
    let l = e.raw(n, null, null, !0);
    l.setAttribute('uv', new e.T.Float32BufferAttribute(u, 2));
    let t = e.mat(
      `
   uniform sampler2D mark;
   void main(){
     vec3 c=texture2D(mark,UV).rgb;
     vec3 no=normalize(N);if(dot(no,cameraPosition-pos)<0.)no=-no;
     float sh=shadowAt(pos,no);
     float warm=smoothstep(.21,.9,c.r);
     c=mix(lightColor(c,.7,.69+.21*sh),c*vec3(1.,.75,.54),dark*(warm*.81+.14));
     gl_FragColor=vec4(atmosphere(c,pos),1.);
   }`,
      C.commonV,
      { uniforms: { ...e.U, mark: { value: m } } }
    );
    const f = e.add(l, t);
    f.name = '信笺与烫金门牌';
  }
  return { ink: b, publish: r };
}

export { F as emblems, A as shops };
