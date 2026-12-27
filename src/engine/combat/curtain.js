function x(e) {
  const { T: a, U: o } = e,
    t = { oversea: o.oversea, ice: { value: 0 }, phase: { value: 0 }, aspect: { value: 1 } },
    s = new a.ShaderMaterial({
      transparent: !0,
      depthWrite: !1,
      depthTest: !1,
      uniforms: t,
      vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `varying vec2 v;
    uniform float oversea,ice,phase,aspect;
    void main(){
      if(oversea>.5)discard;
      vec2 p=(v-.5)*vec2(aspect,1.);
      vec3 tint=mix(vec3(1.,.751,.343),vec3(.447,.916,1.),ice);
      float r=length(p);
      float ray=pow(fract(sin(floor(atan(p.y,p.x)*193.)*23.11)*297.813),9.);
      if(phase<0.){
        float t=1.+phase;
        float speed=smoothstep(.79-.47*t,1.24-.34*t,r);
        float a=abs(r-.96+.647*t);
        vec3 base=mix(vec3(.049,.018,.077),tint,ray*speed+.68*exp(-a*32.));
        gl_FragColor=vec4(base,(.165+.63*speed+.139*exp(-a*8.))*t);
      }else{
        float t=phase,fall=1.-smoothstep(0.,1.,t);
        float a=mix(-.29,.91,ice),k=abs(dot(p,vec2(sin(a),cos(a)))+.39+.65*t);
        float glint=1./(1.+269.*k*k);
        float rim=smoothstep(.23,.94,r);
        vec3 c=mix(vec3(.999,.974,.971),tint,.44+rim*.33)+tint*.55*glint;
        gl_FragColor=vec4(c,fall*(.36*(1.-t)+.24*rim+.57*glint+.49*ray*rim));
      }
    }`,
    }),
    i = new a.Mesh(new a.PlaneGeometry(2, 2), s);
  ((i.name = '星幕 · 回场'),
    (i.visible = !1),
    (i.renderOrder = 451),
    (i.frustumCulled = !1),
    e.sc.add(i));
  let r = 0;
  function n(l, c) {
    ((i.visible = !0), (t.ice.value = l), (t.phase.value = c), (t.aspect.value = e.cam.aspect));
  }
  function p() {
    ((r = 0), (i.visible = !1));
  }
  return {
    hold(l, c) {
      n(l, y(c - 1));
    },
    resume(l) {
      ((r = 0.143), n(l, 0));
    },
    advance(l) {
      r <= 0 || ((r = Math.max(0, r - l)), r ? n(t.ice.value, 1 - r / 0.143) : p());
    },
    stop: p,
  };
}
const y = (e) => Math.min(-0.001, e);

export { x as aperture };
