import * as __dep_0 from '@/engine/world/paths.js';
import * as __dep_1 from '@/engine/world/districts.js';
import * as __dep_2 from '@/engine/world/atlas.js';

var k = __dep_0,
  F = __dep_1,
  M = __dep_2;
const { abs: w, max: tt, min: et, sin: _, cos: X, hypot: U, PI: P, atan2: V } = Math,
  E = [0, 0.21, -0.21, 0.49, -0.49, 0.79, -0.79],
  Z = (r) => (r.y < -950 ? M.lake : M.water),
  Y = (r, f) => w(r) < 30.87 && w(f - 16) < 4.29,
  q = (r, f) => w(r) < 19.31 && (w(f - 115.5) < 2.81 || w(f - 192.5) < 2.81);
function $(r) {
  function f(t, e, n = 0.292) {
    return r.free(t, e, n);
  }
  function g(t, e, n = !0) {
    return (e < -950 ? M.lake : M.water).free(t, e) && (!n || (!Y(t, e) && !q(t, e)));
  }
  function B(t, e, n = !1) {
    const o = t.y < -950,
      c = Y(t.x, t.y);
    if (
      (!o && !c && w(t.x) > 23 && w(t.x) < 139 && t.y > -12 && t.y < 208) ||
      (o && t.z > 2.91) ||
      (!n && r.free(t.x + _(e) * 0.32, t.y - X(e) * 0.32, 0.289))
    )
      return null;
    let s = null,
      d = 1e6;
    const a = n ? 4.7 : c ? 2.95 : o ? 3.75 : 4.1,
      y = n ? Array.from({ length: 20 }, (u, l) => (l * P) / 10) : E;
    for (const u of y) {
      const l = e + u,
        x = _(l),
        i = -X(l);
      if (
        (c && (Math.abs(i) < 0.56 || Math.sign(i) !== Math.sign(t.y - 16))) ||
        (!n && r.free(t.x + x * 0.27, t.y + i * 0.27, 0.292))
      )
        continue;
      let h = !1;
      for (let b = 0.15; b <= a; b += 0.147) {
        const m = t.x + x * b,
          z = t.y + i * b;
        if (!o && r.touch(m, z, t.z + 1.317, 0.182)) break;
        if ((!o && r.touch(m, z, t.z + 0.24, 0.235) && (h = !0), !g(m, z) || f(m, z, 0.031)))
          continue;
        let O = 0;
        for (const W of [0.21, 0.45, 0.69]) {
          if (!g(m + W * x, z + W * i)) break;
          O = W;
        }
        const I = { x: m + O * x, y: z + O * i, z: 0 },
          D = b + 0.95 * (1 - X(u)) - 0.2 * O;
        D < d &&
          ((d = D),
          (s = {
            a: l,
            start: I,
            hurdle: h,
            land: { x: t.x, y: t.y, z: t.z },
            name: c ? '摘星桥' : o ? '花谷浅滩' : '临水岸边',
            bridge: c,
          }));
        break;
      }
    }
    return s;
  }
  function A(t, e, n = !1) {
    const o = t.y < -950;
    let c = null,
      s = 10;
    const d = n ? Array.from({ length: 20 }, (a, y) => (y * P) / 10) : E;
    for (const a of d) {
      const y = e + a,
        u = _(y),
        l = -X(y);
      if (!(!n && g(t.x + u * 0.28, t.y + l * 0.28, !1)))
        for (let x = 0.22; x < (o ? 3.85 : 4.12); x += 0.16) {
          const i = t.x + x * u,
            h = t.y + x * l;
          if (Y(i, h) || q(i, h)) break;
          const b = (0, k.road)(i, h, !0);
          if (!o && r.touch(i, h, b + 1.33, 0.16)) break;
          if (!f(i, h, 0.348) || b > 2.72 || b < 0) continue;
          const m = x + (1 - X(a)) + 0.14 * b;
          if (m < s) {
            s = m;
            const z =
                f(i + u * 0.45, h + l * 0.45, 0.398) &&
                r.canStep(i, h, i + u * 0.45, h + l * 0.45, 0.348)
                  ? 0.45
                  : 0,
              O = i + u * z,
              I = h + l * z;
            c = {
              land: { x: O, y: I, z: (0, k.road)(O, I, !0) },
              start: { x: t.x, y: t.y },
              a: y + P,
              name: o ? '花谷浅滩' : h < -38 ? '绯帆码头' : '临河街',
            };
          }
          break;
        }
    }
    return c;
  }
  function S(t, e) {
    return r.free(t, e, 0.29)
      ? { x: t, y: e, z: (0, k.road)(t, e, !0), wet: !1 }
      : g(t, e)
        ? { x: t, y: e, z: 0, wet: !0 }
        : null;
  }
  function G(t, e, n = !1) {
    const o = S(t, e);
    if (o && (!n || o.wet)) return o;
    let c = o;
    for (let s = 0.105; s < 3.84; s += 0.166) {
      const d = 8 + Math.ceil(s * 12);
      for (let a = 0; a < d; a++) {
        const y = (a * 2 * P) / d,
          u = S(t + _(y) * s, e + X(y) * s);
        if (u && (!n || u.wet)) return u;
        u && !c && (c = u);
      }
      if (c && s > 1.4) return c;
    }
    return c;
  }
  function H(t, e, n) {
    if (!(0, F.openWaters)(t, e) || r.touch(t, e, n + 0.16, 0.228)) return !1;
    const o = (0, k.road)(t, e, !0);
    return n < o - 0.286
      ? !1
      : Y(t, e) && w(e - 16) > 3.52 && w(t) < 30.83
        ? n > (0, k.road)(t, 16, !0) + 0.99
        : e < -950 || o > 0 || n > 2.55 || M.water.free(t, e)
          ? !0
          : n > 1.22 && M.water.nearest({ x: t, y: e }) >= 0;
  }
  function C(t, e) {
    return e.angle - V(t.x, t.y);
  }
  function J(t, e, n) {
    if (
      t.y < -950 ||
      t.downed ||
      t.lift > 0.02 ||
      t.action?.slide ||
      t.action?.strong ||
      U(e.x, e.y) < 0.38 ||
      Y(t.x, t.y) ||
      q(t.x, t.y)
    )
      return;
    const o = C(e, n),
      c = _(o),
      s = -X(o),
      d = t.x + 0.146 * c,
      a = t.y + 0.146 * s,
      y = (0, k.road)(d, a, !0);
    if (y <= 0 || t.z - y < 0.51 || !f(d, a, 0.29) || r.touch(d, a, t.z + 0.1, 0.248)) return;
    const u = d + 0.39 * c,
      l = a + 0.39 * s;
    if (!(!f(u, l, 0.292) || (0, k.road)(u, l, !0) > t.z - 0.437)) return { drop: !0, a: o };
  }
  return { edge: B, ledge: J, climb: A, surface: S, contact: G, airOpen: H, yawOf: C, land: f };
}

export { Z as basin, Y as onBridge, $ as shoreline };
