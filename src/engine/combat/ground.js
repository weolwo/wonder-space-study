function O(s, i, r) {
  function d(e) {
    const a = new s.PlaneGeometry(2, 2, e ? 1 : 22, e ? 1 : 22),
      t = new s.ShaderMaterial({
        vertexShader:
          'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: e
          ? 'varying vec2 v;void main(){gl_FragColor=vec4(.045,.008,.091,.72*(1.-smoothstep(.24,1.,length(v))));}'
          : 'varying vec2 v;uniform float k,fade;void main(){float d=length(v);if(d>1.)discard;float edge=smoothstep(.962,.984,d);float rim=1.-smoothstep(.0,.024,abs(d-k));float bars=smoothstep(.93,.99,cos(atan(v.y,v.x)*12.))*smoothstep(.77,.88,d);float a=.12+.21*k+.12*step(d,k)+edge*.6+rim*.42+bars*.64;gl_FragColor=vec4(mix(vec3(1.,.045,.095),vec3(1.,.87,.46),edge+bars*.64+rim*.62),a*fade);}',
        uniforms: { k: { value: 0 }, fade: { value: 1 } },
        transparent: !0,
        depthWrite: !1,
        side: s.DoubleSide,
        polygonOffset: !0,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -2,
      }),
      o = new s.Mesh(a, t);
    ((o.visible = !1), (o.renderOrder = e ? 3 : 6), i.add(o));
    let f;
    function m(n, l, h, y) {
      if (((o.visible = l > 0.002), !!o.visible)) {
        if (
          (o.position.set(n.x, n.y, n.z + (e ? 0.037 : 0.063)), o.scale.set(l, l, 1), !e && f !== n)
        ) {
          f = n;
          const v = a.attributes.position;
          for (let c = 0; c < v.count; c++) {
            const b = n.x + v.getX(c) * l,
              x = n.y + v.getY(c) * l,
              g = r(b, x);
            v.setZ(c, Math.abs(g - n.z) < l + 0.45 ? g - n.z : 0);
          }
          ((v.needsUpdate = !0), a.computeBoundingSphere());
        }
        ((t.uniforms.k.value = h), (t.uniforms.fade.value = y));
      }
    }
    function p() {
      (o.removeFromParent(), t.dispose(), a.dispose());
    }
    return { mesh: o, show: m, dispose: p };
  }
  return () => {
    const e = d(!1);
    let a;
    return {
      place(t, o) {
        ((a ??= d(!0)),
          a.show(t, (t.kind === 'lord' ? 1.22 : 0.79) * o, 0, 1),
          t.wind > 0 ? e.show(t.aim, t.range, t.wind, 1) : (e.mesh.visible = !1));
      },
      pulse(t, o, f) {
        e.show(t, o, 0.98 - f * 0.64, f);
      },
      dispose() {
        (a?.dispose(), e.dispose());
      },
    };
  };
}

export { O as makeGround };
