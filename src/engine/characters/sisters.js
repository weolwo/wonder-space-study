import * as __dep_0 from '@/engine/characters/finery.js';
import * as __dep_1 from '@/engine/characters/armory.js';
import * as __dep_2 from '@/engine/characters/balance.js';
import * as __dep_3 from '@/engine/world/districts.js';
import * as __dep_4 from '@/engine/characters/pose.js';
import * as __dep_5 from '@/engine/characters/combatPose.js';
import * as __dep_6 from '@/engine/characters/wardrobe.js';
import * as __dep_7 from '@/engine/characters/loom.js';
import * as __dep_8 from '@/engine/characters/face.js';

var oe = __dep_0,
  ne = __dep_1,
  se = __dep_2,
  ie = __dep_3,
  At = __dep_4,
  N = __dep_5,
  re = __dep_6,
  rt = __dep_7,
  xt = __dep_8,
  o = __dep_7;
const {
  sin: a,
  cos: W,
  PI: A,
  max: U,
  min: qt,
  floor: Ot,
  acos: te,
  atan2: Yt,
  abs: J,
  sqrt: jt,
} = Math;
function Bt(n, e) {
  const t = (0, rt.family)(n.sc),
    s = (0, rt.family)(t),
    c = (0, rt.family)(s, 0, 0, 0.873),
    P = (0, rt.family)(c),
    g = (0, rt.family)(P, 0, -0.016, 0.631),
    f = (0, rt.pigments)(n, e, (0, xt.facePaint)(e)),
    r = e
      ? {
          thigh: 0.416,
          shin: 0.413,
          reach: 0.075,
          shoulder: 0.143,
          head: 1.034,
          neck: 0.626,
          arm: 0.274,
          forearm: 0.248,
          fit: 0.869,
        }
      : {
          thigh: 0.423,
          shin: 0.419,
          reach: 0.074,
          shoulder: 0.144,
          head: 0.957,
          neck: 0.626,
          arm: 0.282,
          forearm: 0.251,
          fit: 0.843,
        };
  f.u.knees.value.z = r.thigh;
  const y = { root: t, yaw: s, body: c, chest: P, head: g, id: e, cut: r, ...f };
  g.scale.setScalar(r.head);
  const j = e ? 0.917 : 1;
  return (
    s.scale.setScalar(j),
    (0, xt.sculptFace)(y, e),
    (0, xt.locks)(y, e),
    (0, re.clothes)(y),
    (0, ne.armory)(y),
    y
  );
}
function pe(n) {
  const e = [Bt(n, 0), Bt(n, 1)];
  function t() {
    for (let s of e) s.root.visible = !1;
  }
  return (
    t(),
    {
      girls: e,
      hide: t,
      shadow: be(n, e),
      pose: ee,
      place(s, c) {
        for (let P = 0; P < 2; P++) {
          const g = e[P],
            f = s[P];
          if (!f) {
            g.root.visible = !1;
            continue;
          }
          (f.dt &&
            (f.cycle = g.step =
              (g.step || 0) +
              ((f.v || 0) * f.dt) / (g.yaw.scale.x * Dt((f.v || 0) / g.yaw.scale.x))),
            ee(g, c, f));
        }
      },
    }
  );
}
function be(n, e) {
  const { T: t, U: s, renderer: c, sc: P } = n,
    g = matchMedia('(pointer:coarse)').matches ? 768 : 1536,
    f = new t.Vector3(),
    r = new t.Vector3(),
    y = new t.DepthTexture(g, g),
    j = new t.WebGLRenderTarget(g, g, { depthTexture: y, depthBuffer: !0 }),
    u = new t.OrthographicCamera(-3, 3, 3, -3, 0.1, 32);
  return (
    u.layers.set(2),
    e.forEach((M) =>
      M.root.traverse((V) => {
        V.renderOrder === 17 && V.layers.enable(2);
      })
    ),
    (s.castMap.value = y),
    (M) => {
      let V = 0,
        tt = 0;
      f.set(0, 0, 0);
      for (let h of e) h.root.visible && (f.add(h.root.position), V++);
      if (((s.castOn.value = V ? 1 : 0), !V)) return;
      (f.multiplyScalar(1 / V), (f.z += 0.7));
      for (let h of e) {
        h.root.visible && (tt = U(tt, f.distanceTo(h.root.position)));
        for (let l = 0; l < 2; l++) {
          const L = s.steps.value[2 * h.id + l];
          h.root.visible
            ? (h.legs[l].ankle.getWorldPosition(L), (L.z -= 0.08 * h.yaw.scale.x))
            : L.set(12e3, 0, -100);
        }
      }
      const Q = Math.ceil((tt + 2.3) * 2) / 2;
      ((u.left = u.bottom = -Q),
        (u.top = u.right = Q),
        u.position.copy(f).addScaledVector(s.sunVec.value, 13),
        u.lookAt(f),
        u.updateProjectionMatrix(),
        u.updateMatrixWorld(),
        s.castMat.value.multiplyMatrices(u.projectionMatrix, u.matrixWorldInverse),
        (s.tick.value = M));
      const C = c.getRenderTarget();
      for (let h of e) ((h.u.occlusion.value = null), (h.u.occlWeight.value = 0));
      (c.setRenderTarget(j), c.render(P, u), c.setRenderTarget(C));
      const _ = 1 - (0, o.smooth)(4, 9, Q);
      for (let h of e) ((h.u.occlusion.value = y), (h.u.occlWeight.value = _));
    }
  );
}
function ae(n, e) {
  const t = (0, ie.stairAt)(n, e, St);
  if (t) return t;
  const s = J(n);
  if (J(n + 29) < 7.51 && e > 35.58 && e < 42.92) return St(0, 1, e, 36.875, 0.39, 13, 1.28);
  if (s > 19.91 && s < 31.56 && J(e - 16) < 4.065)
    return St(-Math.sign(n), 0, -s, -30.245, 0.56, 17, 1.248);
  if (s > 21.87 && s < 30.74 && e > -42.14 && e < -37.18)
    return St(0, 1, e, -40.943, 0.494, 6, 1.142);
  if (s > 16.36 && s < 20.91 && [-26, -3, 34].some((c) => J(e - c) < 1.216))
    return St(Math.sign(n), 0, s, 17.638, 0.392, 6, 1.14);
}
function St(n, e, t, s, c, P, g) {
  const f = Math.min(t - s, s + (P - 1) * c - t),
    r = (t - s) / c - 0.5,
    y = (0, o.smooth)(-g, -0.642, f);
  return { ax: n, ay: e, along: t, first: s, pitch: c, count: P, border: f, level: r, mix: y };
}
function we(n, e, t, s, c, P, g, f, r, y) {
  const { ax: j, ay: u, along: M, first: V, pitch: tt, level: Q } = n,
    C = W(e.yaw),
    _ = a(e.yaw),
    h = _ * j - C * u,
    l = C * j + _ * u;
  let L = n.mix * (1 - P) * (0, o.smooth)(0.22, 0.655, J(h));
  if (L < 1e-4) return null;
  const i = 2 * Ot((Q - s + 0.498) * 0.5) + s,
    F = (0, o.clamp)((Q - i - 0.498) / 1.004),
    et = (mt) => V + tt * (mt + 0.5),
    B = (mt) => e.ground(e.x + j * (et(mt) - M), e.y + u * (et(mt) - M)),
    D = B(i),
    ot = B(i + 1),
    d = B(i + 2);
  let nt = (0, o.smooth)(0.146, 0.961, F);
  const pt =
      D + (ot - D) * (0, o.smooth)(-0.002, 0.282, F) + (d - ot) * (0, o.smooth)(0.311, 0.615, F),
    p = a(A * F) * (0.158 - 0.399 * W(A * F)) * Math.sign(h),
    $ = (0, o.smooth)(0.06, 0.93, g),
    G = Ot(Q + 0.5),
    E = (0, o.mix)(et(i + 2 * nt), et(G), $);
  let Tt = (M + l * c * t - E) / t / h + 0.037;
  const Ct = a(A * F) * (0.065 + 0.014 * W(A * F));
  return {
    yy: (0, o.mix)(f, (0, o.clamp)(Tt, -0.518, 0.518), L),
    tilt: (0, o.mix)(y, p * (1 - $), L),
    footZ:
      ((0, o.mix)(pt, B(G), $) - e.z) / t +
      (Ct + J(a(p)) * (p >= 0 ? 0.163 : 0.072)) * (1 - $) +
      a(A * $) * 0.095,
    weight: L,
  };
}
const ke = [
  [0, -0.159, -0.073],
  [-0.031, -0.143, -0.076],
  [0.031, -0.143, -0.076],
  [0, -0.099, -0.08],
  [-0.055, -0.075, -0.08],
  [0.055, -0.075, -0.08],
  [-0.049, 0.018, -0.08],
  [0.049, 0.018, -0.08],
  [0, 0.079, -0.077],
  [-0.033, 0.056, -0.08],
  [0.033, 0.056, -0.08],
];
function ee(n, e, t = {}) {
  const { root: s, body: c, chest: P, head: g, yaw: f, id: r, u: y, cut: j } = n,
    { thigh: u, shin: M, reach: V } = j,
    tt = u + M - 0.759,
    Q = U(0, t.v || 0),
    C = f.scale.x,
    _ = Q / C;
  let h = (0, o.smooth)(0.012, 0.94, _),
    l = (0, o.smooth)(1.96, 3.44, _),
    L = (n.step = t.cycle ?? (n.step || 0)),
    i = n.gait;
  const F = i ? e - i.t : 99;
  (!i || i.p !== t || F < 0 || F > 0.195 || t.previewPose) &&
    (i = n.gait =
      { t: e, p: t, walk: h, run: l, speedN: _, lead: r ? 1 : -1, rise: 0, landing: 1 });
  const et = 1 - Math.exp(-Math.max(0, F) * 14.6);
  ((i.t = e),
    (h = i.walk = (0, o.mix)(i.walk, h, et)),
    (l = i.run = (0, o.mix)(i.run, l, et)),
    (i.speedN = (0, o.mix)(i.speedN, _, et)));
  const B = t.lift || 0;
  let D =
    B > 0 && Number.isFinite(t.air) && Math.abs(t.air) + B > 0.01
      ? (0, o.clamp)(0.5 - (0.5 * t.air) / (jt(t.air * t.air + 24.44 * B) || 4.526))
      : 0.485;
  const ot = B > 5e-4;
  (ot && !i.rise
    ? ((i.lead = h < 0.33 ? (r ? 1 : -1) : i.first < i.second ? -1 : 1),
      (i.rise = 1),
      (i.landing = 0))
    : !ot && i.rise && ((i.rise = 0), (i.landing = 0.001)),
    !ot && i.landing < 1 && (i.landing = (0, o.clamp)(i.landing + U(0, F) * 4.98)));
  let d = ot ? (0, o.smooth)(0, 0.287, D) * (1 - (0, o.smooth)(0.625, 0.997, D)) : 0;
  ot && !Number.isFinite(t.air) && (d = (0, o.smooth)(0, 0.58, B));
  const nt = a(A * D),
    pt = a(A * i.landing),
    p = t.ground ? ae(t.x, t.y) : null,
    $ = p ? p.ax * a(t.yaw) - p.ay * W(t.yaw) : 0,
    G = p ? p.mix * (0, o.smooth)(0.27, 0.68, J($)) * (1 - d) : 0,
    E = L * o.tau,
    Tt = W(E),
    Ct = a(E),
    mt = W(E * 2);
  let bt = e * 1.91 + r * 2.1,
    at = a(bt),
    w = 1 - h,
    wt = a(0.89 * e + r * 1.9);
  ((s.visible = t.visible !== !1),
    s.position.set(t.x ?? (r ? 0.54 : -0.54), t.y ?? 16, (t.z ?? 8.197) + (t.lift ?? 0)),
    (f.rotation.z = t.yaw || 0));
  const Et = Dt(i.speedN),
    ct = 0.54 - 0.202 * l,
    Kt = Et * ct * 0.5,
    v = h * (1 - d),
    ce = (0, o.mix)(-0.026 - 0.026 * mt, -0.033 - 0.051 * a(E * 2 - 0.1), l);
  let le =
    (-0.012 + 0.0026 * at) * w +
    (0, o.mix)(ce, -0.048 + 0.012 * W((p?.level || 0) * o.tau), G) * v -
    0.057 * pt -
    0.019 * d * nt;
  const kt = 0.029 * w * (1 - d) * (r ? -1 : 1) + 0.018 * v * a(E - 0.37) + 0.0038 * wt,
    k = (0, N.combatFrame)(n, t, e, v, d, w, G),
    gt = (0, N.strideLoad)(n, t, i, F, v, l, d, G, k);
  if (
    (c.position.set(kt, 0, 0.8714 + tt + le - (k?.drop || 0) - (gt?.drop || 0)),
    (c.rotation.z = -0.096 * v * W(E + 0.054) + w * (r ? 0.093 : -0.141)),
    P.rotation.set(
      0.012 + v * (0.038 + 0.249 * l) + d * (0.099 + 0.106 * nt) + 0.069 * pt + 0.004 * a(bt),
      -0.041 * w * (r ? -1 : 1) + 0.024 * v * Tt - 0.074 * (t.bend || 0),
      0.155 * v * W(E + 0.084) +
        d * i.lead * (0.152 - 0.09 * D) +
        0.038 * w * wt +
        w * (r ? -0.122 : 0.161)
    ),
    !r && n.panelStance)
  ) {
    const S = 0.519 * n.panelStance;
    ((c.rotation.z += S), (P.rotation.z -= S));
  }
  g.position.z = j.neck + 0.0034 * at;
  const fe = (t.look ?? 0) * 0.75;
  (g.rotation.set(
    -0.014 - 0.042 * v - 0.167 * l - 0.098 * d - 0.037 * pt + 0.006 * at + (t.tilt || 0),
    0.036 * w * wt + w * (r ? 0.041 : -0.03) + 0.022 * v * Ct + (t.nod || 0),
    fe + w * (r ? -0.061 : 0.053) - 0.06 * v * Tt + 0.018 * W(bt + 0.52),
    'ZXY'
  ),
    (y.seat.value = 0),
    (y.neckYaw.value = g.rotation.z),
    (y.stepRate.value = v * (0.41 + 0.59 * l) + d * 0.57),
    (y.drift.value = a(e * 1.3 + r) * 0.185),
    (y.bend.value = (0, o.clamp)(t.bend || 0, -1, 1)));
  const Ut = (e + (r ? 2.31 : 0.81)) % 6.831,
    Ft = (S, Z) => (0, o.clamp)(1 - J(Ut - S) / (Z * (Ut < S ? 0.72 : 1.315)));
  ((y.eyeLight.value = 0),
    (y.blink.value = U(Ft(1.26, 0.118), Ft(5.15, 0.093), Ft(5.415, 0.079) * 0.88)));
  let Rt = [];
  for (let S = 0; S < 2; S++) {
    let { s: Z, hip: zt, knee: Jt, ankle: lt } = n.legs[S],
      m = L + (S === 0 ? 0 : 0.5),
      K = m - Ot(m);
    const X = (0, o.clamp)((K - ct) / (1 - ct));
    let ft = (0, o.smooth)(0, 1, X),
      T = K <= ct ? K * Et - Kt : Kt * (1 - 2 * ft) + (0.045 + 0.141 * l) * a(o.tau * X),
      O = (0.079 + 0.165 * l) * a(A * X) * (0.91 + 0.382 * W(A * X)),
      z =
        (0, o.mix)(-0.203, -0.102, l) * (1 - (0, o.smooth)(0, 0.119, K)) +
        (0, o.smooth)(ct - 0.18, ct + 0.028, K) *
          (0.226 + l * 0.43) *
          (1 - (0, o.smooth)(0.18, 0.856, X)) -
        0.192 * (0, o.smooth)(0.652, 0.95, X);
    K > ct && (z += 0.315 * l * a(X * A));
    let Mt = w * (Z * (r ? -0.088 : 0.128 - 0.003 * (n.panelStance || 0)) + 0.012 * wt);
    k && (Mt = w * (Z * k.step + 0.012 * wt));
    const Y = Z === i.lead,
      I = (0, o.smooth)(0.38, 0.895, D),
      Wt = Y ? -0.256 - 0.066 * nt + 0.163 * I : 0.233 + 0.105 * W(A * D) - 0.07 * I,
      Vt = Y ? 0.485 - 0.426 * I : 0.497 + 0.464 * nt - 0.152 * I,
      Zt = Y ? 0.064 + 0.142 * nt - 0.068 * I : 0.078 + 0.168 * nt - 0.022 * I;
    if (
      ((T = T * v + Mt * (1 - d) + d * Wt),
      S === 0 ? (i.first = T) : (i.second = T),
      (z = z * v + d * Vt),
      (O = O * v + d * Zt),
      k)
    ) {
      const x = r ? Z < 0 : Z > 0;
      ((T = (0, o.mix)(T, x ? 0.535 : -0.361, k.kneel)),
        (z = (0, o.mix)(z, x ? 1.09 : 0, k.kneel) + k.rise * (x ? 0.75 : 0.34)),
        (O += k.rise * (x ? 0.107 : 0.018) + (x ? 0 : 0.004 * k.kneel)));
    }
    if (k) {
      const x = (0, N.footwork)(k, Z, T, z, O, G);
      ((T = x.y), (z = x.tilt), (O = x.up));
    }
    O += (z < 0 ? 0.065 : 0.157) * J(a(z));
    let H = (t.feet?.[S] || 0) / C;
    if (t.ground && d < 0.878) {
      const x = f.rotation.z,
        ut = s.position.x + (Z * V + kt) * C * W(x) - (T - 0.027) * C * a(x),
        dt = s.position.y + (Z * V + kt) * C * a(x) + (T - 0.027) * C * W(x),
        R = t.ground(ut, dt),
        st = t.ground(ut, dt, !0);
      ((H =
        (0, o.clamp)(((0, o.mix)(R, st, 0.18 + 0.724 * a(X * A)) - t.z) / C, -0.314, 0.348) *
        (1 - d)),
        H > 0.095 && (O += 0.039 * a(X * A)));
    }
    if (G > 1e-4) {
      const x = we(p, t, C, S, zt.position.x + kt, d, w, T, O, z);
      x && ((T = x.yy), (z = x.tilt), (H = (0, o.mix)(O + H, x.footZ, x.weight)), (O = 0));
    }
    Rt.push({ yy: T, tilt: z, up: O, target: H, k: S, s: Z });
  }
  let yt = c.position.z - 0.034;
  for (let { yy: S, up: Z, target: zt } of Rt)
    yt = qt(yt, Z + 0.08 + zt + jt(U(0.145, (u + M - 0.0023) ** 2 - S ** 2)));
  ((yt = U(0.638 + tt * 0.85 - 0.143 * G - (k?.kneel || 0) * 0.306, yt)),
    (c.position.z = yt + 0.034));
  for (let { yy: S, tilt: Z, up: zt, target: Jt, k: lt, s: m } of Rt) {
    let { hip: K, knee: X, ankle: ft } = n.legs[lt],
      T = S;
    const O = T;
    let z = U(0.154, yt - 0.08 - zt - Jt),
      Mt = jt(T * T + z * z),
      Y = te((0, o.clamp)((Mt * Mt - u * u - M * M) / (2 * u * M), -1, 1)),
      I = Yt(T, z) - Yt(M * a(Y), u + M * W(Y));
    K.rotation.set(
      I,
      -m * 0.016 + kt * 1.18 - w * m * (r ? 0.002 : -0.014 - 0.027 * (n.panelStance || 0)),
      0.021 * m - 0.55 * c.rotation.z,
      'ZYX'
    );
    const Wt = k ? k.entry.feet[m].width : 0;
    if (
      (k && (K.rotation.y -= m * Wt),
      y.knees.value.setComponent(lt, Y),
      (X.rotation.x = Y),
      ft.rotation.set(Z - I - Y, 0, (r ? 0.071 : 0.068) * m * w + 0.035 * m),
      k && (ft.rotation.y += m * Wt),
      p && p.mix > 0.03 && d < 0.31 && (J($) < 0.948 || w > 0.14))
    ) {
      const st = p.ax,
        Pt = p.ay,
        ht = p.pitch < 0.398 ? 0.036 : 0.014;
      for (let vt = 0; vt < 2; vt++) {
        ft.updateWorldMatrix(!0, !1);
        const b = ft.matrixWorld.elements;
        let q = 0;
        for (const [it, Xt, It] of ke) {
          const Lt = b[12] + b[0] * it + b[4] * Xt + b[8] * It,
            Nt = b[13] + b[1] * it + b[5] * Xt + b[9] * It,
            ue = b[14] + b[2] * it + b[6] * Xt + b[10] * It,
            de = p.pitch === 0.39 && Nt < 36.862 ? 2.365 : t.ground(Lt + st * ht, Nt + Pt * ht),
            Qt = t.ground(Lt + st * (ht + 0.06), Nt + Pt * (ht + 0.06)),
            Gt = de + (p.pitch < 0.394 ? 0.008 : 0.0015);
          let _t = Gt;
          if (Qt > Gt + 0.1 && G < 0.88) {
            let $t = (Lt * st + Nt * Pt + ht - p.first) / p.pitch;
            _t += (Qt - Gt) * (0, o.smooth)(0.074, 0.005, (1 - $t + Ot($t)) * p.pitch);
          }
          q = U(q, _t - ue);
        }
        if (q < 0.002) break;
        ((z = U(0.131, z - q / C)),
          (Y = te((0, o.clamp)((O * O + z * z - u * u - M * M) / (2 * u * M), -1, 1))),
          (I = Yt(O, z) - Yt(M * a(Y), u + M * W(Y))),
          (K.rotation.x = I),
          y.knees.value.setComponent(lt, Y),
          (X.rotation.x = Y),
          (ft.rotation.x = Z - I - Y));
      }
    }
    const { arm: Vt, fore: Zt, hand: H } = n.arms[lt],
      x = m === i.lead,
      ut = (0, o.smooth)(0.38, 0.895, D);
    let dt = (0, o.mix)(
        W(E + (lt ? A : 0) + 0.228 + 0.119 * l),
        -0.88 * a(A * ((p?.level || 0) + lt)) * Math.sign($),
        G
      ),
      R = (t.wave || 0) * (m > 0 ? 1 : 0);
    if (
      (Vt.rotation.set(
        0.106 -
          0.121 * l +
          d * (x ? 0.486 - 0.291 * ut : -0.499 + 0.438 * ut) -
          (r ? -0.079 : 0.198) * m * w * (1 - d) +
          dt * (0.362 + 0.686 * l) * v +
          0.024 * a(bt - 0.2 * m),
        -m *
          (0.139 +
            w * (r ? 0.018 : 0.034) +
            0.02 * a(bt + 0.1) +
            0.01 * v +
            0.182 * d +
            (0.062 + 0.09 * dt) * l) -
          1.371 * R -
          0.046 * (t.bend || 0),
        0.053 * m + 0.02 * at - 0.24 * R,
        'ZYX'
      ),
      Zt.rotation.set(
        -0.217 -
          w * (r ? (m < 0 ? 0.062 : 0) : m > 0 ? 0.074 : 0.021) -
          0.278 * v -
          0.909 * v * l -
          0.117 * v * dt -
          d * (x ? 0.631 - 0.224 * ut : 1.071 - 0.281 * ut) -
          0.023 * at -
          0.042 * R,
        m * (0.097 + 0.017 * w + l * (0.118 - 0.148 * dt)) + R * (-1.676 + 0.243 * a(e * 8.4)),
        0.13 * m * v + 0.016 * m + 0.226 * R
      ),
      (H.rotation.x = 0.032 + 0.133 * v + 0.31 * d),
      (H.rotation.z = -1.368 * R + m * (0.15 + 0.03 * at) * (1 - R)),
      (H.rotation.y = m * 0.031 + 0.205 * R * a(e * 8.23)),
      R > 0 && m > 0)
    ) {
      const st = (0, o.smooth)(0.015, 0.705, R),
        Pt = m * (0.15 + 0.03 * at),
        ht = (r ? 1.105 : 0.836) + 0.695 * (1 - R) + 0.071 * a(e * 8.4 + (r ? 0.164 : 0.317)),
        vt = (r ? 0.84 : 0.636) * st;
      ((H.rotation.z = (0, o.mix)(Pt, ht, st)), Zt.rotateZ(vt));
      const b = H.quaternion,
        q = -a(vt * 0.5),
        it = W(vt * 0.5);
      b.set(it * b.x - q * b.y, it * b.y + q * b.x, it * b.z + q * b.w, it * b.w - q * b.z);
    }
  }
  (t.swimming
    ? (0, N.swimPose)(n, t, e)
    : k
      ? (0, N.combatArms)(n, e, k)
      : (0, At.gestures)(n, e, t, { move: v, run: l, stand: w, air: d }),
    t.flying && !t.plunging && (0, N.skyPose)(n, t, e),
    (0, N.drivePose)(n, t, gt, k),
    (0, N.blendMotion)(n, t, e),
    (0, se.seatFeet)(n, t, e),
    (n.u.runPitch.value = gt
      ? U(0, P.rotation.x + g.rotation.x * -0.24 - 0.095) * qt(1, gt.energy * 1.64 + 1.5 * gt.lunge)
      : 0),
    (0, oe.followCloth)(n, t, e),
    n.equip(t, e),
    (t.swimming || t.flying || k || gt) && (0, At.elbows)(n));
}
function Dt(n) {
  return (0, o.mix)(1.304, 2.645, (0, o.smooth)(1.68, 4.35, n));
}

export { pe as createPair, ae as flightAt, Bt as makeGirl, Dt as strideOf };
