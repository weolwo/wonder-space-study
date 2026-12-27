import * as __dep_0 from '@/engine/world/atlas.js';
import * as __dep_1 from '@/engine/characters/pose.js';

var a = __dep_0,
  j = __dep_1;
function J(l, e) {
  const { pair: d, cam: t, U: r } = l,
    b = (s) => [
      s.yaw,
      s.body,
      s.chest,
      s.head,
      ...s.legs.flatMap((n) => [n.hip, n.knee, n.ankle]),
      ...s.arms.flatMap((n) => [n.arm, n.fore, n.hand]),
    ];
  let o = null;
  function w(s, n = !1) {
    o = {
      entering: s,
      impact: n,
      t: 0,
      focus: r.trailLook.value.clone(),
      pos: t.position.clone(),
      rot: t.quaternion.clone(),
      fov: t.fov,
      bodies: d.girls.map((M) => ({
        root: M.root.position.clone(),
        hips: M.body.position.clone(),
        rot: b(M).map((x) => x.quaternion.clone()),
      })),
    };
  }
  function T(s) {
    if (!o) return;
    const { entering: n, bodies: M } = o,
      x = (o.t += s),
      g = o.impact ? 0.335 : n ? 0.694 : 0.628,
      C = (0, a.clamp)(x / g);
    for (const i of d.girls) {
      const c = M[i.id],
        u = i.root.position;
      if ((0, a.dist)(u, c.root) > 8) continue;
      const f = (0, a.clamp)((x - (e.state.leader === i.id ? 0 : 0.058)) / g),
        z = (0, a.smooth)(0.055, 0.964, f),
        Q = o.impact
          ? (0, a.smooth)(0, 0.48, f)
          : n
            ? (0, a.smooth)(0.33, 0.944, f)
            : (0, a.smooth)(0.024, 0.552, f),
        k = Math.sin(Math.PI * f),
        h = o.impact ? 0 : k * k,
        L = (0, a.smooth)(0.025, 0.97, f);
      ((u.x = c.root.x + (u.x - c.root.x) * z),
        (u.y = c.root.y + (u.y - c.root.y) * z),
        (u.z = c.root.z + (u.z - c.root.z) * Q + h * (n ? 0.65 : 0.68)));
      const U = 0.112 * (0, a.smooth)(0.77, 0.91, f) * (0, a.smooth)(1, 0.91, f);
      ((u.z -= U),
        i.body.position.lerp(c.hips, 1 - L),
        b(i).forEach((m, y) => m.quaternion.slerp(c.rot[y], 1 - L)),
        i.chest.rotateX(h * (n ? 0.29 : 0.13)),
        i.head.rotateX(-h * 0.14));
      for (let m = 0; m < 2; m++) {
        const { hip: y, knee: P, s: I } = i.legs[m],
          { arm: W, fore: Y } = i.arms[m],
          X = h * (m ? 0.99 : 0.56);
        (y.rotateX(-0.79 * X + h * 0.17 * I),
          (P.rotation.x += X),
          i.u.knees.value.setComponent(m, P.rotation.x),
          W.rotateY(-I * h * 0.68),
          Y.rotateX(-0.2 * k));
      }
      (0, j.elbows)(i);
    }
    const p = (0, a.smooth)(0, 1, C),
      E =
        o.pos.distanceTo(o.focus) * (1 - p) +
        t.position.distanceTo(r.trailLook.value) * p +
        (o.impact ? 0.21 : 1.35) * Math.sin(Math.PI * p);
    (r.trailLook.value.lerp(o.focus, 1 - p),
      (r.trailLook.value.z += (o.impact ? 0.09 : 0.71) * Math.sin(p * Math.PI)),
      t.quaternion.slerp(o.rot, 1 - p),
      t.position.set(0, 0, E).applyQuaternion(t.quaternion).add(r.trailLook.value),
      (t.fov += (o.fov - t.fov) * (1 - p) + 4.12 * Math.sin(Math.PI * p)),
      t.updateProjectionMatrix(),
      t.updateMatrixWorld(!0),
      x > g + 0.058 && (o = null));
  }
  return {
    start: w,
    frame: T,
    clear() {
      o = null;
    },
  };
}

export { J as crossings };
