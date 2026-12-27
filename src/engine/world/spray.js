function D({ T: o, U: a }, v) {
  const l = new o.BufferAttribute(new Float32Array(816), 3),
    p = new o.BufferAttribute(new Float32Array(272), 1),
    m = new o.BufferGeometry();
  (m.setAttribute('position', l), m.setAttribute('size', p));
  const A = new o.ShaderMaterial({
      uniforms: { dark: a.dark, oversea: a.oversea },
      transparent: !0,
      depthWrite: !1,
      vertexShader: `attribute float size;varying float intensity;
     void main(){
       gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
       gl_PointSize=clamp(size*15./gl_Position.w,1.,11.);
       intensity=clamp(size,0.,1.);
     }`,
      fragmentShader: `varying float intensity;uniform float dark,oversea;
     void main(){
       vec2 v=gl_PointCoord-.5;
       float d=length(v*vec2(1.16,.94));
       vec3 cold=mix(vec3(.93,1.,1.),vec3(.59,.89,1.),dark);
       float alpha=(1.-smoothstep(.15,.5,d))*(.78-.5*oversea)*intensity;
       gl_FragColor=vec4(cold,alpha);
     }`,
    }),
    u = new o.Points(m, A);
  ((u.frustumCulled = !1), (u.renderOrder = 26), v.add(u));
  const x = Array.from({ length: 272 }, () => ({ z: -1 }));
  let w = 0,
    g = 7583;
  const r = () => (g = (Math.imul(g, 1664525) + 1013904223) >>> 0) / 4294967296;
  function b(e, s, i) {
    const t = x[w++ % 272],
      n = 0.33 + 0.21 * r(),
      d = 0.53 - 0.57 * r(),
      c = Math.cos(e.yaw),
      f = Math.sin(e.yaw);
    ((t.x = e.x + c * s * n + f * d),
      (t.y = e.y + f * s * n - c * d),
      (t.z = (e.waterline || 0) + 0.021),
      (t.floor = e.waterline || 0));
    const y = 0.3 + r() * 0.79,
      h = 0.45 + r();
    ((t.vx = c * s * y - f * h + e.vx * 0.41),
      (t.vy = f * s * y + c * h + e.vy * 0.41),
      (t.vz = (0.66 + 1.66 * r()) * i),
      (t.r = 0.43 + r() * 0.93));
  }
  function P(e, s = 1) {
    const i = Math.min(2, Math.max(0.24, s));
    for (let t = 0; t < Math.ceil(27 * i); t++) {
      const n = x[w++ % 272],
        d = r() * Math.PI * 2,
        c = Math.sin(d),
        f = Math.cos(d),
        y = r() * 0.164;
      ((n.x = e.x + c * y), (n.y = e.y + f * y), (n.z = (e.z || 0) + 0.067), (n.floor = e.z || 0));
      const h = (0.54 + r() * 1.76) * i;
      ((n.vx = c * h),
        (n.vy = f * h),
        (n.vz = (1.42 + r() * 2.28) * Math.sqrt(i)),
        (n.r = (0.66 + r() * 1.32) * i));
    }
  }
  function k(e) {
    for (let s = 0; s < 31; s++) b(e, s % 2 ? 1 : -1, 1.26);
  }
  function S(e, s) {
    for (const t of s) {
      const n = 0.56 + 0.49 * t.paddle;
      for (
        t.spray = (t.spray || 0) + e * t.paddle * (23 + 71 * Math.max(0, -Math.sin(t.stroke)));
        t.spray >= 1;
      )
        ((t.spray -= 1), b(t, r() < 0.5 ? -1 : 1, n));
    }
    let i = 0;
    for (const t of x)
      t.z < (t.floor || 0) ||
        ((t.z += (t.vz - 4.905 * e) * e),
        (t.vz -= 9.81 * e),
        (t.x += t.vx * e),
        (t.y += t.vy * e),
        l.setXYZ(i, t.x, t.y, t.z),
        p.setX(i++, t.r * Math.min(1, Math.max(0, (t.z - (t.floor || 0)) * 19))));
    ((u.visible = i > 0), (l.needsUpdate = p.needsUpdate = !0), m.setDrawRange(0, i));
  }
  function _() {
    for (const e of x) e.z = -1;
    u.visible = !1;
  }
  return { step: S, burst: k, clear: _, hit: P };
}

export { D as createSpray };
