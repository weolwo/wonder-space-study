const l = {
    rush: { delay: 0.043, duration: 0.332, contact: 0.332 },
    dodge: { delay: 0.027, duration: 0.29, contact: 0.261 },
  },
  M = (n) => n * n * (3 - 2 * n + 0.78 * (1 - n) * (1 - n));
function x(n, t) {
  const o = n.angle,
    a = Math.atan2(Math.sin(t - o), Math.cos(t - o));
  return { yaw: o, span: a, time: 0, duration: 0.131 + Math.abs(a) / 5.26 };
}
function y(n, t, o) {
  const a = Math.min(1, (t.time += o) / t.duration);
  return ((n.angle = t.yaw + t.span * a * a * (3 - 2 * a)), a === 1 ? null : t);
}

export { l as beats, M as drive, y as turnStep, x as turnTo };
