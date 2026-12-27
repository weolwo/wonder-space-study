const { sin: S, cos: b, max: l, min: q, exp: A, PI: B } = Math;
function a(e, n, o) {
  const d = l(0, q(1, (o - e) / (n - e)));
  return d * d * (3 - 2 * d);
}
function T(e, n, o, d, c, r, w, v, t) {
  if (n.flying || n.swimming || n.aboard || n.downed || n.plunging || n.showcase !== void 0)
    return null;
  const s = o.speedN * e.yaw.scale.x,
    h = o.approach ?? s,
    y = q(0.12, l(0, d));
  o.approach = h + (s - h) * (1 - A(-12 * y));
  const f = a(0.03, 0.97, s - h) * a(0.62, 2.65, s),
    z = a(0.12, 1.13, h - s),
    i = n.combat ? a(4.65, 5.69, s) : a(3.33, 4.17, s) * 0.49,
    x = c * a(0.28, 1.69, s) * (1 - 0.74 * v) * (1 - w) * (1 - (n.wave || 0)),
    L = t?.kind ? (t.dash ? 1 - a(0, 0.18, t.u) : 1 - a(0.001, 0.11, t.u)) : 1,
    u = x * L,
    m =
      t?.dash && !t.backward
        ? a(0.22, 0.94, n.action.forward ?? 1) *
          a(0.02, 0.3, t.u) *
          a(0.86, 0.48, t.u) *
          (1 - 0.72 * v)
        : 0,
    I = (n.vx || 0) * S(n.yaw || 0) - (n.vy || 0) * b(n.yaw || 0),
    M = t?.dash && !t.backward ? a(0.56, 0.77, t.u) * a(0.37, 0.95, n.action.forward ?? 1) : 0,
    P = t?.kind && !t.dash ? 0 : (o.glide || 0) * A(-y * 5.65);
  o.glide = l(M, P);
  const g = o.glide * a(0.11, 1.27, I) * (1 - w) * (1 - v * 0.72);
  if (u + m + g < 1e-4) return null;
  const R = l(0.863 * g, u * (0.13 + 0.52 * r + 0.35 * i)),
    k = u * (0.011 * r + 0.039 * i + 0.03 * f + 0.035 * z) + 0.041 * m + 0.015 * g;
  return {
    charge: u,
    run: r,
    rush: i,
    driving: f,
    brake: z,
    energy: R,
    drop: k,
    lunge: m,
    follow: g,
    wave: 2 * B * (n.cycle || 0),
  };
}
function U(e, n, o, d) {
  if (!o) return;
  const { id: c, u: r, chest: w, head: v, arms: t } = e,
    {
      charge: s,
      run: h,
      rush: y,
      driving: f,
      brake: z,
      energy: i,
      lunge: x,
      follow: L,
      wave: u,
    } = o,
    m = b(2 * u - 0.53),
    I = s * (0.071 + (c ? 0.122 : 0.105) * h + 0.226 * y + 0.129 * f - 0.152 * z + 0.023 * h * m),
    M = d?.kind === 'rush',
    P = x * l(0, (M ? 0.908 : c ? 0.928 : 0.986) - w.rotation.x),
    g = L * l(0, (c ? 0.675 : 0.66) - w.rotation.x - I - P),
    R = I + P + g;
  ((w.rotation.x += R),
    (w.rotation.z += 0.078 * i * b(u + 0.41)),
    (w.rotation.y -= 0.069 * i * (n.bend || 0)),
    (v.rotation.x -= 0.891 * R + 0.038 * i + 0.041 * x),
    (v.rotation.z -= 0.061 * i * b(u + 0.41)),
    (v.rotation.y += 0.045 * i * (n.bend || 0)),
    (r.neckYaw.value = v.rotation.z));
  for (const [C, { s: D, arm: j, fore: E, hand: F }] of t.entries()) {
    const N = b(u + 0.346 + B * C),
      p = s * h;
    ((j.rotation.x += p * (-0.112 - 0.059 * y + 0.087 * N)),
      (j.rotation.y -= D * (p * (0.058 + 0.05 * N) + x * 0.068)),
      (E.rotation.x += p * (0.147 * N + 0.19 * y + 0.047) + x * 0.142),
      (F.rotation.x -= 0.092 * p));
  }
  const k = i + 0.91 * x;
  ((r.stepRate.value = l(r.stepRate.value, k)),
    (r.wind.value.x = l(r.wind.value.x, k * 0.982)),
    (r.wind.value.z += 0.14 * k),
    (r.gaze.value.y += 0.079 * k),
    (r.emotion.value.x = l(r.emotion.value.x, 0.79 * i, 0.96 * x)));
}

export { U as drivePose, T as strideLoad };
