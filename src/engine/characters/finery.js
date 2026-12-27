import * as __dep_0 from '@/engine/characters/loom.js';

var y = __dep_0;
const { cos: z, sin: h } = Math;
function F(a, n, o) {
  a.u.hemTurn.value.copy(a.chest.quaternion).invert();
  const { x: e, y: s, z: v } = a.root.position,
    c = a.yaw.rotation.z,
    p = a.u.fabric.value;
  let t = a.drape;
  if (
    !t ||
    o < t.t ||
    o - t.t > 0.18 ||
    Math.hypot(e - t.x, s - t.y, v - t.z) > Math.max(1.4, 46 * (o - t.t))
  ) {
    ((a.drape = { x: e, y: s, z: v, heading: c, t: o, vx: 0, vy: 0, vz: 0, ax: 0, ay: 0, az: 0 }),
      p.set(0, 0, 0));
    return;
  }
  const r = o - t.t;
  if (r < 1e-5) return;
  const l = (e - t.x) / r,
    u = (s - t.y) / r,
    M = (v - t.z) / r,
    g = l * z(c) + u * h(c),
    w = l * h(c) - u * z(c),
    f = c - t.heading,
    b = Math.atan2(h(f), z(f)) / r,
    j = (0, y.clamp)(-g * 0.023 - b * 0.014, -0.354, 0.354),
    C = (0, y.clamp)(0.011 * w, -0.115, 0.194),
    O = (0, y.clamp)(-0.058 * M, -0.337, 0.836),
    d = Math.ceil(r * 100),
    i = r / d;
  for (let m = 0; m < d; m++)
    ((t.ax += ((j - t.vx) * 174 - 18 * t.ax) * i),
      (t.ay += ((C - t.vy) * 225 - 19 * t.ay) * i),
      (t.az += ((O - t.vz) * 166 - 16 * t.az) * i),
      (t.vx += t.ax * i),
      (t.vy += t.ay * i),
      (t.vz += t.az * i));
  (p.set(t.vx, t.vy, t.vz), Object.assign(t, { x: e, y: s, z: v, t: o, heading: c }));
}

export { F as followCloth };
