import * as __dep_0 from 'three';
import * as __dep_1 from '@/engine/world/atlas.js';

var X = __dep_0,
  b = __dep_1;
const { PI: F, cos: L, sin: T, abs: wt, min: Q, max: J, sqrt: Z } = Math,
  tt = [0.172, 1, 0.668],
  R = [1, 0.697, 0.205],
  S = [1, 0.974, 0.834],
  U = [0.33, 0.91, 1],
  ot = [0.66, 0.492, 1],
  ut = [0.31, 0.56, 1],
  _ = (s) =>
    s.counter || s.amount >= 59
      ? 1
      : s.combo === 2 || s.amount >= 37
        ? 0.77
        : s.combo === 1
          ? 0.54
          : 0.372;
function nt(s, c, r, l, a, y, d, g) {
  if (g < 0.014) return;
  const k = L(r),
    j = T(r),
    V = L(l),
    W = T(l);
  s.strip(32, d, g, (q) => {
    const B = L(2 * F * q),
      x = T(2 * F * q),
      M = k * B - j * W * x,
      I = j * B + k * W * x,
      o = V * x,
      t = y * (0.86 + 0.14 * L(6 * F * q));
    return [c.x + M * a, c.y + I * a, c.z + o * a, M * t, I * t, o * t];
  });
}
function ft(s, c, r, l, a) {
  const y = a * a;
  return (
    c +
    (r - s) * 0.5 * a +
    (s - 2.5 * c + 2 * r - 0.5 * l) * y +
    (0.5 * (l - s) + 1.5 * (c - r)) * y * a
  );
}
function gt(s, c, r, l, a) {
  if (c.length < 2) return;
  const y = c.length - 1;
  function d(g, k, j) {
    const V = g * y,
      W = Q(y - 1, Math.floor(V)),
      q = V - W,
      B = c[J(W - 1, 0)],
      x = c[W],
      M = c[W + 1],
      I = c[Q(W + 2, y)],
      o = x.age + (M.age - x.age) * q,
      t = J(0, 1 - o / a),
      n = (x.power + (M.power - x.power) * q) * t * t,
      i = [];
    for (let u = 0; u < 6; u++) i.push(ft(B.v[u], x.v[u], M.v[u], I.v[u], q));
    const e = i[3] - i[0],
      p = i[4] - i[1],
      w = i[5] - i[2],
      h = k * (0.31 + 0.69 * Z(n)),
      v = j + h;
    return [i[0] + v * e, i[1] + v * p, i[2] + v * w, e * h, p * h, w * h, n];
  }
  (s.strip(y * 4, l, 0.878, (g) => d(g, 0.334, 0)),
    s.strip(y * 4, r, 1.364, (g) => d(g, 0.073, 0.011)),
    s.strip(y * 3, S, 0.62, (g) => d(g, 0.016, 0.384)));
}
function K(s, c, r, l, a, y, d) {
  const g = L(y) * r,
    k = T(y) * r;
  s.quad(c.x, c.y, c.z, g, k, 0, -k * d, g * d, 0, 1, l, a, !0);
}
function pt(s, c) {
  const { p: r, age: l, power: a, angle: y, tilt: d, first: g, second: k, seed: j } = c,
    V = (0, b.clamp)(l / (0.227 + 0.132 * a)),
    W = 1 - V,
    q = (1 - (0, b.clamp)(l / (0.086 + 0.041 * a))) ** 2,
    B = c.auto ? 0.634 : 1,
    x = B * (0.32 + 0.474 * a),
    M = T(y),
    I = -L(y);
  q > 0.002 &&
    (K(s, r, x * 1.22, S, q * 1.49, y + 0.36, 1),
    K(s, r, x * 1.63, g, q * 1.5, d, 0.43),
    K(s, r, x * 0.97, k, q * 0.95, d + 0.73, 0.71));
  const o = (0, b.clamp)(l / 0.128);
  if (c.punch) {
    const n = (0, b.clamp)(l / 0.213);
    nt(
      s,
      r,
      y,
      c.rising ? 0.961 : 0.156,
      (0.127 + 0.814 * Z(n)) * x,
      (0.129 - 0.108 * n) * x,
      g,
      1.323 * (1 - n) ** 2
    );
  } else if (o < 1) {
    const n = x * (0.56 + 0.94 * Z(o)),
      i = x * 0.105 * (1 - o * o);
    for (let e = 0; e < (a > 0.67 ? 2 : 1); e++) {
      const p = e ? -0.96 * d : d;
      s.strip(9, e ? k : S, 1.42 * (1 - o), (w) => {
        const h = n * (w - 0.5) * (e ? 1.8 : 2.43),
          v = i * T(F * w);
        return [r.x - I * h, r.y + M * h, r.z + p * h, I * p * v, -M * p * v, v];
      });
    }
  }
  const t = c.auto ? 5 : 7 + Math.floor(8 * a);
  for (let n = 0; n < t; n++) {
    const i = (0.293 + n * 0.618034 + j * 0.013) % 1,
      e = (0, b.clamp)(V * (1 + 0.51 * i)),
      p = 2 * F * (i + 0.17 * j);
    if (e >= 1) continue;
    const w = L(p),
      h = T(p),
      u = (0.772 + 0.503 * T(n * 13.19 + j)) * (0.68 + 0.714 * a) * (1 - (1 - e) ** 3),
      z = J(0, u - (0.155 + 0.42 * a) * (1 - e)),
      A = -I * w + M * 0.39 * L(4 * p),
      f = M * w + I * 0.39 * L(4 * p),
      m = h * 0.819 + 0.149 + 0.256 * d * w,
      H = 1 - e,
      C = (0.026 + 0.043 * a) * H * B,
      D = 2.4 * l * l;
    (s.strip(4, n % 4 === 1 ? S : n % 3 ? g : k, 1.36 * H, (P) => {
      const E = z + (u - z) * P,
        G = C * (P > 0.75 ? 0.143 : 0.09 + 0.91 * T(P * F));
      return [
        r.x + A * E,
        r.y + f * E,
        r.z + m * E - D * (0.81 + 0.19 * P),
        I * h * G,
        -M * h * G,
        w * G,
      ];
    }),
      n % 4 === 0 &&
        K(s, { x: r.x + A * u, y: r.y + f * u, z: r.z + m * u - D }, 0.102 * H, k, W, p, 1.49));
  }
}
function dt(s, c, r) {
  const l = [],
    a = [];
  let y = 0,
    d = null;
  const g = new X.Vector3(),
    k = new X.Vector3(),
    j = !!r.reduced;
  function V() {
    ((l.length = a.length = 0), (d = null));
    for (const o of s.pair.girls) o.u.strikeLight.value.w = 0;
  }
  function W(o, t, n) {
    const i = c[t.id],
      e = (0, b.dir)(t.source || i, o),
      p = n ? 1 : _(t),
      w = T(e),
      h = -L(e),
      v = o.kind === 'lord',
      u = o.rig.height * (o.kind === 'wisp' ? 0.62 : v ? 0.46 : 0.53),
      z = {
        x: o.x - w * (v ? 0.58 : 0.289),
        y: o.y - h * (v ? 0.58 : 0.289),
        z: o.z + J(0.55, Q(1.56, u)),
      },
      A = t.kind === 'cut' || t.kind === 'rush',
      f = t.kind === 'cut' && t.combo === 2;
    A && (z.z = o.z + Q(v ? 1.24 : 1.148, J(0.739, o.rig.height * 0.71)));
    const m = f ? 1.42 : t.combo === 2 ? 0.122 : t.combo === 1 ? 0.742 : -0.721;
    l.length < 22 &&
      !j &&
      l.push({
        p: z,
        punch: A,
        rising: f,
        power: p,
        seed: ++y,
        angle: e,
        tilt: m,
        age: 0,
        auto: t.auto,
        first: t.id ? U : tt,
        second: n || t.counter ? R : t.id ? ot : R,
        charged: n || t.counter,
      });
    const H = (0.11 + 0.337 * p * p) * (v ? 0.238 : 1) * (t.auto ? 0.69 : 1) * (o.wind ? 0.35 : 1),
      C = (0.082 + 0.171 * p) * (v ? 0.54 : 1);
    o.impact = { x: w, y: h, left: H, start: 0, weight: C, side: m };
  }
  function q(o, t) {
    const n = t ? 1 : _(o);
    return (
      !o.auto && !j && (d = { t: 0, k: n, side: o.combo === 1 ? -1 : 1 }),
      r.sound(o.id ? 'punch' : 'glass', n * (o.auto ? 0.386 : 1)),
      o.auto ? 0 : (o.id ? 0.018 : 0.012) + 0.041 * n * n + (t ? 0.009 : 0)
    );
  }
  function B(o, t) {
    if (!d) return;
    const { k: n, side: i } = d,
      e = d.t;
    if (((d.t += o), e > 0.15)) {
      d = null;
      return;
    }
    const p = (0.005 + 0.02 * n) * (1 - e / 0.15) ** 2,
      w = p * i * L(79 * e);
    ((s.cam.position.x += L(t) * w),
      (s.cam.position.y += T(t) * w),
      (s.cam.position.z += p * 0.72 * T(91 * e - 0.51)));
  }
  function x(o) {
    for (let t = l.length - 1; t >= 0; t--) l[t].age > 0.369 && l.splice(t, 1);
    for (const t of c) {
      const n = s.pair.girls[t.id],
        i = t.action,
        e = i?.kind,
        p = i?.progress || 0,
        w = n.u.strikeLight.value;
      let h = 0;
      w.w = 0;
      for (const u of l) {
        if (u.age > 0.177) continue;
        const { x: z, y: A, z: f } = u.p,
          m = t.x - z,
          H = t.y - A,
          C = t.z + 1.13 - f,
          D = (u.auto ? 0.58 : 1) * (0.51 + 0.98 * u.power) * (1 - u.age / 0.177) ** 2,
          P = D / (1 + m * m + H * H + C * C);
        P > h &&
          P > 0.013 &&
          (w.set(z, A, f, D), n.u.strikeTint.value.fromArray(u.charged ? R : u.first), (h = P));
      }
      const v = t.id ? 2 : 1;
      for (let u = 0; u < v; u++) {
        const z = t.id ? n.fists[u] : n.weapons[u],
          A = t.id ? u + 1 : 0,
          f = (a[A] ??= { list: [], last: null }),
          m = f.list,
          H = t.id ? 0.094 : 0.089;
        for (const O of m) O.age += o;
        for (; m.length && m[0].age > H;) m.shift();
        const C = e === 'cut' || e === 'card' || e === 'moon' || e === 'rush' || e === 'fall',
          D =
            !t.id ||
            e === 'moon' ||
            e === 'fall' ||
            (e === 'rush' ? z.side > 0 : (i?.combo === 1) == z.side < 0);
        if (!z.grip.visible || !t.combat || j || !C || !D || !o) {
          ((f.last = null),
            (!z.grip.visible || !t.combat || !D || f.action !== i) && (m.length = 0),
            o && (f.glow = 0));
          continue;
        }
        (f.action !== i && ((f.action = i), (f.last = null), (m.length = 0)),
          z.grip.updateWorldMatrix(!0, !1),
          g.copy(z.tip).applyMatrix4(z.grip.matrixWorld),
          k.copy(z.base).applyMatrix4(z.grip.matrixWorld));
        const P = (0, b.smooth)(0.028, 0.173, p) * (0, b.smooth)(0.817, 0.595, p),
          E = e === 'fall' ? (p - 0.559) * i.duration : i.elapsed - i.release,
          G = (0, b.smooth)(-0.116, -0.031, E) * (0, b.smooth)(0.113, 0.025, E),
          st = i.auto ? 0.56 : 1;
        let N = (t.id ? G : P) * st;
        ((f.glow = t.id ? N : 0), (f.heading = i.angle));
        const $ = e === 'cut' && i.combo === 2;
        if (
          ((f.tilt = $ ? 1.061 : e === 'fall' || e === 'moon' ? -1.335 : 0.192),
          (f.age = E),
          (f.heavy = $ || e !== 'cut'),
          f.last)
        ) {
          const O = g.distanceTo(f.last);
          (O > 1.8 + o * 16 && (m.length = 0), (N *= (0, b.smooth)(0.84, 6.22, O / o)));
        } else N = 0;
        (f.last || (f.last = new X.Vector3()),
          f.last.copy(g),
          m.length > 13 && m.shift(),
          m.push({ age: 0, power: N, v: [g.x, g.y, g.z, k.x, k.y, k.z] }));
      }
    }
  }
  function M(o) {
    for (let t = 0; t < a.length; t++) {
      const n = a[t];
      if (
        n &&
        (gt(o, n.list, t ? U : R, t ? (t === 1 ? ot : ut) : tt, t ? 0.094 : 0.089),
        n.glow > 0.005 && n.last)
      ) {
        const i = n.heavy ? 1.32 : 1,
          e = (0, b.clamp)((n.age + 0.047) / 0.15);
        (K(o, n.last, 0.125 * i, U, n.glow * 0.512, 0.57, 1),
          nt(
            o,
            n.last,
            n.heading,
            n.tilt,
            i * (0.069 + 0.142 * e),
            (0.025 - 0.012 * e) * i,
            U,
            n.glow * 0.816
          ));
      }
    }
    for (const t of l) pt(o, t);
  }
  function I(o) {
    for (const t of l) t.age += o;
  }
  return { reset: V, strike: W, confirm: q, camera: B, step: x, draw: M, advance: I };
}

export { dt as feedback, _ as strength };
