import * as __dep_0 from '@/engine/world/atlas.js';

var w = __dep_0;
const { abs: q, max: F, min: $, sin: L, cos: X, round: A, floor: Y, exp: ye, hypot: ue } = Math,
  t = 128,
  v = 0.125,
  de = v * t,
  D = t / 2,
  K = [
    [0.096, 0.89, 0.61, -1.88],
    [0.049, -0.45, 1.34, 2.13],
    [0.028, 2.51, -1.08, -2.96],
    [0.014, -3.2, -2.98, 3.5],
  ];
function ie(l) {
  const y = new Uint8Array(t * t * 4);
  for (let a = 0; a < y.length; a += 4) y[a] = y[a + 1] = y[a + 2] = 128;
  const d = new l.DataTexture(y, t, t, l.RGBAFormat);
  return (
    (d.minFilter = d.magFilter = l.LinearFilter),
    (d.needsUpdate = !0),
    { tideCentre: new l.Vector4(0, 0, 0, 0), tideMap: d }
  );
}
const ae = `
uniform vec4 tideCentre;
uniform sampler2D tideMap;
vec3 waterAt(vec2 p){
 vec3 f=vec3(0.);
 ${K.map(
   ([l, y, d, a]) => `{
   vec2 k=vec2(${y.toFixed(4)},${d.toFixed(4)});
   float u=dot(k,p)+tick*${a.toFixed(4)};
   f+=${l.toFixed(4)}*vec3(sin(u),k*cos(u));
 }`
 ).join(`
`)}
 return f*tideCentre.w;
}
vec2 tideCoord(vec2 p){return (p-tideCentre.xy)/16.+.50390625;}
float tideMask(vec2 p){
 return tideCentre.z*(1.-smoothstep(21.,55.,distance(p,tideCentre.xy)));
}
`;
function re(l) {
  return l.replace('void main(){', ae + 'varying vec3 slope; void main(){').replace(
    'tint=pig;',
    `
   vec2 local=position.xy;
   slope=vec3(0.);
   if(tideCentre.z>.0001){
     pos.xy+=tideCentre.xy;
     float edge=1.-smoothstep(5.5,7.72,max(abs(local.x),abs(local.y)));
     vec4 tap=texture2D(tideMap,tideCoord(pos.xy));
     vec3 tide=waterAt(pos.xy)+(tap.rgb*255.-128.)*vec3(.0025,.008,.008)*edge;
     float fade=tideMask(pos.xy);
     pos.z+=fade*tide.x;
     slope=vec3(tide.yz*fade,tap.a*edge*fade);
   }
   tint=pig;`
  );
}
function se(l) {
  return (
    `varying vec3 slope;
` +
    l
      .replace('vec2 q=wave(pos.xy);', 'vec2 q=wave(pos.xy)-slope.xy*1.07;')
      .replace('normalize(vec3(q*.23,1.))', 'normalize(vec3(q*.23-slope.xy*.67,1.))')
      .replace(
        'col=mix(col,airColor(),smoothstep(85.',
        `
    float wakeFoam=slope.z;
    if(wakeFoam>.008){
       float bubbles=smoothstep(.16,.61,fractal(pos.xy*12.+q*.46+vec2(1.2,-1.)*tick));
       col=mix(col,mix(vec3(.90,.99,1.),vec3(.51,.81,.93),dark),sat(wakeFoam*(.119+.938*bubbles)*smoothstep(.12,.62,bubbles)));
    }
    col=mix(col,airColor(),smoothstep(85.`
      )
  );
}
function ce(l) {
  const d = new l.PlaneGeometry(192, 192, 192, 192),
    a = d.attributes.position,
    b = (x) => {
      const u = q(x);
      return u <= 64 ? x * v : Math.sign(x) * (8 + 0.362 * (Math.pow(1.355, u - 64) - 1));
    };
  for (let x = 0; x < a.count; x++) (a.setX(x, b(a.getX(x))), a.setY(x, b(a.getY(x))));
  return d;
}
function le({ U: l, T: y, pair: d }) {
  const a = l.tideCentre.value,
    b = l.tideMap.value,
    x = b.image.data;
  let u = new Float32Array(t * t),
    C = new Float32Array(t * t),
    V = new Float32Array(t * t);
  const z = new Uint8Array(t * t);
  let P = 0,
    G = !1,
    E,
    N = 0;
  const H = d.girls.map((o) =>
    o.arms.map((s) => ({ bone: s.hand, at: new y.Vector3(), last: new y.Vector3(), valid: !1 }))
  );
  function I(o, s) {
    if (!s && q(a.x - o.x) < 1.14 && q(a.y - o.y) < 1.14) return;
    const p = A(o.x / v) * v,
      m = A(o.y / v) * v,
      e = A((p - a.x) / v),
      i = A((m - a.y) / v);
    for (const n of [u, C, V]) {
      if (s || q(e) >= t || q(i) >= t) {
        n.fill(0);
        continue;
      }
      if (
        (n.copyWithin(F(0, -i) * t, F(0, i) * t, (t + $(0, i)) * t),
        i > 0 && n.fill(0, (t - i) * t),
        i < 0 && n.fill(0, 0, -i * t),
        e)
      )
        for (let c = 0; c < t; c++) {
          const r = t * c;
          (n.copyWithin(r + F(0, -e), r + F(0, e), r + t + $(0, e)),
            e > 0 ? n.fill(0, r + t - e, r + t) : n.fill(0, r, r - e));
        }
    }
    ((a.x = p), (a.y = m));
    for (let n = 0; n < t; n++)
      for (let c = 0; c < t; c++) {
        const r = c + n * t;
        ((z[r] =
          c === 0 || n === 0 || c >= t - 1 || n >= t - 1
            ? 2
            : E.free(p + (c - D) * v, m + (n - D) * v)
              ? 0
              : 1),
          z[r] && (u[r] = C[r] = V[r] = 0));
      }
  }
  function M(o, s) {
    let p = 0;
    for (const [g, k, W, U] of K) p += g * L(k * o + W * s + U * N);
    const m = (o - a.x) / v + D,
      e = (s - a.y) / v + D,
      i = Y(m),
      n = Y(e),
      c = m - i,
      r = e - n,
      f = i + n * t;
    let h = 0;
    return (
      i > 1 &&
        i < t - 2 &&
        n > 1 &&
        n < t - 2 &&
        (h =
          (u[f] * (1 - c) + u[f + 1] * c) * (1 - r) + (u[f + t] * (1 - c) + u[f + t + 1] * c) * r),
      (p * a.w + h) * a.z
    );
  }
  function j(o, s, p, m = 0.28, e = 0.42) {
    const i = (o - a.x) / v + D,
      n = (s - a.y) / v + D,
      c = m / v;
    for (let r = F(1, Y(n - c)); r <= $(t - 2, n + c); r++)
      for (let f = F(1, Y(i - c)); f <= $(t - 2, i + c); f++) {
        const h = f + r * t,
          g = ((f - i) ** 2 + (r - n) ** 2) / (c * c);
        if (z[h] || g >= 1) continue;
        const k = (1 - g) ** 2;
        ((C[h] = (0, w.clamp)(C[h] + p * k, -5, 5)), (V[h] = $(1, V[h] + e * k)));
      }
  }
  const R = 1 / 60;
  function O() {
    for (let o = t + 1; o < t * t - t - 1; o++) {
      if (z[o]) continue;
      const s = u[o],
        p =
          (z[o - 1] ? s : u[o - 1]) +
          (z[o + 1] ? s : u[o + 1]) +
          (z[o - t] ? s : u[o - t]) +
          (z[o + t] ? s : u[o + t]) -
          4 * s;
      C[o] = (C[o] + (p * 9.25 - s * 0.23)) * 0.968;
    }
    for (let o = t + 1; o < t * t - t - 1; o++)
      z[o] ||
        ((u[o] = (0, w.clamp)(u[o] + C[o] * R, -0.26, 0.26)),
        (V[o] = F(V[o] * 0.94, $(1, q(C[o]) * 0.245))));
  }
  function J() {
    for (let o = t; o < t * (t - 1); o++) {
      const s = o * 4;
      ((x[s] = 128 + A(u[o] * 400)),
        (x[s + 1] = (0, w.clamp)(128 + A((u[o + 1] - u[o - 1]) * 500), 0, 255)),
        (x[s + 2] = (0, w.clamp)(128 + A((u[o + t] - u[o - t]) * 500), 0, 255)),
        (x[s + 3] = A(V[o] * 255)));
    }
    b.needsUpdate = !0;
  }
  function Q(o, s, p, m) {
    ((N = p),
      (P = 0),
      (G = !0),
      (E = s),
      (a.z = 1),
      (a.w = o.y < -950 ? 0.64 : 0.73 + 0.47 * (0, w.smooth)(-29, -70, o.y)),
      I(o, !0));
    for (const e of H) for (const i of e) i.valid = !1;
    (j(o.x, o.y, -2.9 * m, 0.74, 0.84 * m), J());
  }
  function S(o, s, p, m) {
    if (G) {
      ((N = m), I(s, !1), (a.w = s.y < -950 ? 0.64 : 0.73 + 0.47 * (0, w.smooth)(-29, -70, s.y)));
      for (const e of o) {
        const i = L(e.yaw),
          n = -X(e.yaw),
          c = (0, w.clamp)(e.v / 4.4),
          r = e.stroke,
          f = p * (0.38 + c * 7.6);
        (j(e.x + i * 0.32, e.y + n * 0.32, 1.21 * f, 0.39, 0.31 * f),
          j(e.x - i * 0.081, e.y - n * 0.081, -0.69 * f, 0.46, 0.17 * f));
        for (let h of [1, -1]) {
          const g = 0.21 + 0.134 * X(r - 4.33),
            k = F(0, X(r - 5.016)) ** 3;
          j(
            e.x - n * g * h - i * 0.61,
            e.y + i * g * h - n * 0.61,
            -1.27 * f * k,
            0.235,
            (0.075 + 0.789 * k) * f
          );
        }
      }
      if (((P += p), P >= R)) {
        for (; P >= R;) (O(), (P -= R));
        J();
      }
      for (const e of o) {
        const i = L(e.yaw) * 0.29,
          n = -X(e.yaw) * 0.29,
          c = M(e.x, e.y),
          r = M(e.x + i, e.y + n),
          f = M(e.x - i, e.y - n),
          h = M(e.x + n, e.y - i),
          g = M(e.x - n, e.y + i),
          k = 0.36 * c + 0.16 * (r + f + h + g);
        Number.isFinite(e.waterline) || ((e.waterline = k), (e.buoyV = 0));
        const W = F(1, Math.ceil(p * 90));
        for (let U = 0; U < W; U++)
          ((e.buoyV += (((k - e.waterline) * 145 - 16.8 * e.buoyV) * p) / W),
            (e.waterline += (e.buoyV * p) / W));
        ((e.surfPitch = (0, w.ease)(
          e.surfPitch || 0,
          (0, w.clamp)((f - r) * 1.27, -0.22, 0.22),
          9.3,
          p
        )),
          (e.surfRoll = (0, w.ease)(
            e.surfRoll || 0,
            (0, w.clamp)((h - g) * 1.14, -0.24, 0.24),
            9.3,
            p
          )),
          (e.z = e.waterline - 1.17));
      }
    }
  }
  function Z(o, s, p) {
    if (s)
      for (const m of o)
        for (const e of H[m.id]) {
          const i = e.bone.getWorldPosition(e.at),
            n = e.last,
            c = i.z - M(i.x, i.y);
          if (e.valid) {
            const r = (0, w.clamp)(i.distanceTo(n) / s, 0, 6),
              f = n.z >= M(n.x, n.y) && c < 0;
            q(c) < 0.18 &&
              r > 0.22 &&
              (j(
                i.x,
                i.y,
                (f ? -1.25 : (i.z - n.z < 0 ? -1 : 1) * s * 6) * r * 0.41,
                0.286,
                f ? 0.81 : r * s * 1.4
              ),
              f && r > 1 && p.hit(i, r * 0.19));
          }
          (n.copy(i), (e.valid = !0));
        }
  }
  return {
    enter: Q,
    step: S,
    hands: Z,
    sample: M,
    emit: j,
    leave() {
      ((G = !1), (a.z = 0));
    },
  };
}

export {
  le as makeWaves,
  se as oceanFragment,
  re as oceanVertex,
  ce as seaMesh,
  ie as uniformData,
};
