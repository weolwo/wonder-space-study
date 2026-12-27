const { min: D, max: A, PI: h, sin: B, cos: G } = Math,
  d = 2 * h,
  M = `varying vec2 uv0;
 void main(){uv0=uv;gl_Position=vec4(position.xy,0.999,1.);}`,
  m = `varying vec2 uv0;
 uniform float silver,progress,ratio,roll,height;
 uniform sampler2D noiseTex;
 vec2 rot(vec2 p,float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c)*p;}
 float sq(float x){return x*x;}
 float glow(float x,float k){return 1./(1.+sq(x*k));}
 float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
    q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float noise(vec2 p){
   vec2 i=floor(p), f=fract(p);f=f*f*(3.-2.*f);
   return texture2D(noiseTex,(i+.5+f)/256.).r;
 }
 float air(vec2 p){
    float a=.51*noise(p);p=rot(p,1.21)*2.13+41.;
    a+=.26*noise(p);p=rot(p,.93)*2.26-35.;
    a+=.14*noise(p);p=rot(p,1.34)*2.12-11.;
    return a+.09*noise(p);
 }
 float stars(vec2 p,float t){
    vec2 v=floor(p), u=fract(p)-.5;
    float r=hash(v);
    u+=.57*(fract(r*vec2(17.17,27.51))-.5);
    float d=length(u);
    return smoothstep(.87,.999,r)*(.69+.31*sin(52.*r+t*6.))*(glow(d,34.)+.14*glow(d,10.));
 }
`,
  T =
    m +
    `
 void main(){
   float u=progress,ice=silver;
   vec2 st=(uv0-.5)*vec2(ratio,1.);
   vec2 p=rot(st,-roll*.74);
   float pull=smoothstep(.26,.74,u);
   float surge=smoothstep(.72,1.,u);
   vec3 night=mix(vec3(.036,.024,.098),vec3(.018,.035,.137),ice);
   vec3 ash=mix(vec3(.52,.098,.165),vec3(.105,.313,.72),ice);
   vec3 gold=mix(vec3(1.,.53,.191),vec3(.46,.992,1.),ice);
   vec3 iceblue=mix(vec3(.079,.536,.421),vec3(.55,.32,.942),ice);
   vec2 drift=vec2(.116*(u-.5),.032*u)*(1.-2.*ice);
   vec2 loc=p*(.76+pull*.37-.17*surge)+drift;
   float plume=air(loc*3.54+vec2(56.,-7.));
   float flow=air(rot(loc,ice>.5?-.5:.39)*vec2(4.6,12.3)+plume*2.91-vec2(2.*u,.71*u));
   float cloud=smoothstep(.32,.92,flow*.76+plume*.24);
   vec3 col=night+ash*(.075+.66*cloud)+iceblue*sq(plume)*.24;
   col+=vec3(.84,.91,1.)*(stars(loc*16.,u)+.59*stars(loc*34.+.3,u)+.53*stars(loc*55.,u));
   // An eclipse behind the shoulders. The moon itself has a penumbra
   // and granular relief so it holds up during the opening close shot.
   float radius=mix(.748,.321,pull)+.079*surge;
   vec2 off=vec2(mix(.276,-.264,ice)*(1.-pull*.76),.071-.068*pull);
   vec2 q=(p-off)/radius;
   float a=atan(q.y,q.x),d=length(q);
   float edge=d-1.;
   float f=.64*air(q*3.22+drift*.15)+.36*air(q*13.+27.);
   float lens=mix(1.,.736,ice);
   float rim=.37*glow(edge,4.9)+.21*glow(edge,15.1)+.52*glow(edge,74.);
   float jet=air(vec2(6.2*a+u*1.43,2.*edge-1.9*u));
   rim+=smoothstep(.45,.89,jet)*glow(edge,4.71)*.27;
   col+=ash*glow(edge,2.4)*.52;
   float trace=smoothstep(-.014,.014,length(q-vec2(.227,-.113))-.918);
   vec3 rust=mix(vec3(.277,.027,.117),vec3(.975,.231,.116),f*f*1.57);
   vec3 stone=mix(vec3(.047,.086,.235),vec3(.287,.653,.919),f*f);
   stone+=trace*mix(vec3(.074,.288,.414),vec3(.42,.762,.879),f);
   vec3 disk=mix(rust,stone,ice)+ash*.18*(1.-smoothstep(.42,1.,d));
   col=mix(col,disk,1.-smoothstep(.997,1.003,d));
   col+=gold*rim*lens+gold*.8*glow(edge,237.);
   col+=gold*(.27+.15*ice)*glow(edge-.051,362.)*(.42+.51*sin(a*14.+u));
   float h=abs(p.y+.23+.117*p.x);
   col+=iceblue*glow(h,4.7)*cloud*.403;
   col*=1.-.58*smoothstep(.26,1.14,length(st*vec2(.89,1.14)));
   col+=gold*(hash(gl_FragCoord.xy)-.5)*.016;
   gl_FragColor=vec4(col,1.);
 }`,
  W =
    m +
    `
 void main(){
   float u=progress;
   vec2 p=(uv0-.5)*vec2(ratio,1.);
   vec3 hue=mix(vec3(1.,.739,.365),vec3(.372,.868,1.),silver);
   float d=length(p),a=atan(p.y,p.x);
   float cut=1.-smoothstep(0.,.127,u);
   float eye=glow(u-.354,30.);
   float exitV=smoothstep(.908,1.,u);
   float rays=texture2D(noiseTex,vec2(a*1.114,d*.004-.02*u)).r;
   float lines=pow(max(0.,rays),5.)*smoothstep(.16,.77,d);
   vec2 v=rot(p,mix(-.29,.91,silver));
   float k=abs(v.y-(.535-.972*smoothstep(.893,1.01,u)));
   vec3 c=hue*(cut*.072+eye*.017+lines*(.122+1.38*exitV+cut*.913));
   c+=hue*exitV*(glow(k,24.)*1.06+.52*glow(k,6.));
   c+=vec3(.75,.85,1.)*(.41*sq(exitV)+glow(k,87.)*exitV*1.21);
   gl_FragColor=vec4(c,1.);
 }`;
function _(o, r) {
  const { T: s } = o,
    i = {
      progress: { value: 0 },
      silver: { value: 0 },
      ratio: { value: 1 },
      roll: { value: 0 },
      height: { value: 1 },
      noiseTex: o.U.noiseTex,
    },
    e = new s.PlaneGeometry(2, 2),
    a = (n, l) => {
      const v = new s.ShaderMaterial({
          uniforms: i,
          vertexShader: M,
          fragmentShader: n,
          depthTest: !1,
          depthWrite: !1,
          transparent: l,
          blending: l ? s.AdditiveBlending : s.NoBlending,
        }),
        u = new s.Mesh(e, v);
      ((u.renderOrder = l ? 150 : -100), (u.frustumCulled = !1), r.add(u));
    };
  return (
    a(T, !1),
    a(W, !0),
    (n, l, v, u) => {
      ((i.progress.value = l), (i.silver.value = n), (i.ratio.value = v), (i.roll.value = u));
    }
  );
}
function x(o, r) {
  const s = document.createElement('canvas'),
    i = 1536;
  s.width = s.height = i;
  const e = s.getContext('2d');
  (e.translate(i / 2, i / 2), e.scale(i / 2048, i / 2048));
  const a = r ? '#90e5ff' : '#ffeaaa',
    n = r ? '#c4bfff' : '#6df7d4',
    l = (t, c = 3, f = a, g = 0, w = d, y = 0, q = 0) => {
      ((e.strokeStyle = f), (e.lineWidth = c), e.beginPath(), e.arc(y, q, t, g, w), e.stroke());
    },
    v = (t, c, f) => {
      ((e.lineWidth = c), (e.strokeStyle = f), e.beginPath(), e.moveTo(t[0], t[1]));
      for (let g = 2; g < t.length; g += 2) e.lineTo(t[g], t[g + 1]);
      e.stroke();
    };
  for (const t of [994, 982, 933, 707, 674])
    l(t, t === 982 ? 6 : 3, t === 707 || t === 994 ? n : a);
  for (let t = 0; t < 144; t++) {
    (e.save(), e.rotate((t * d) / 144));
    const c = t % 12 === 0;
    if ((v([0, 976, 0, c ? 842 : t % 3 === 0 ? 917 : 945], c ? 6 : 3, a), c)) {
      if (
        (l(887, 4, n, 0.028, d / 12 - 0.028),
        v([0, 942, -33, 809, 0, 696, 33, 809, 0, 942], 4, a),
        l(9, 5, n, 0, d, 0, 809),
        e.rotate(h / 12),
        r)
      ) {
        v([0, 704, 0, 267], 5, a);
        for (const f of [-1, 1])
          (v([0, 537, 95 * f, 430, 98 * f, 363], 5, n), v([0, 425, 155 * f, 286], 3, a));
      } else
        ((e.strokeStyle = n),
          (e.lineWidth = 3),
          e.beginPath(),
          e.moveTo(0, 674),
          e.bezierCurveTo(-211, 411, -90, 254, 0, 115),
          e.bezierCurveTo(90, 254, 211, 411, 0, 674),
          e.stroke(),
          v([0, 682, -37, 524, 0, 388, 37, 524, 0, 682], 3, a));
      (l(45, 3, n, 0, d, 0, 811), l(27, 5, a, 0, d, 0, 811));
    }
    e.restore();
  }
  const u = new o.CanvasTexture(s);
  return ((u.anisotropy = 4), u);
}
function j(o, r) {
  const s = new o.PlaneGeometry(1, 1),
    i = [x(o, !1), x(o, !0)],
    e = [0, 1].map((a) => {
      const n = new o.ShaderMaterial({
          uniforms: { etching: { value: i[0] }, gain: { value: 0 } },
          vertexShader:
            'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
          fragmentShader:
            'uniform sampler2D etching;uniform float gain;varying vec2 v;void main(){vec4 c=texture2D(etching,v);gl_FragColor=vec4(c.rgb,c.a*gain);}',
          side: o.DoubleSide,
          transparent: !0,
          depthWrite: !1,
          forceSinglePass: !0,
          blending: o.AdditiveBlending,
        }),
        l = new o.Mesh(s, n);
      return ((l.renderOrder = 10), r.add(l), l);
    });
  return (a, n, l, v, u) => {
    for (const [t, c] of e.entries())
      ((c.material.uniforms.etching.value = i[a]),
        t
          ? (c.position
              .set(0, 0.03, a ? 1.36 : 1.46)
              .addScaledVector(l.getWorldDirection(new o.Vector3()), 1.44),
            c.quaternion.copy(l.quaternion),
            c.rotateZ((a ? -1 : 1) * (0.19 - 1.35 * n)),
            c.scale.setScalar((a ? 3.31 : 4.97) * (0.443 + 0.557 * v + 0.441 * u)))
          : (c.position.set(0, 0.01, 0.02 + 0.117 * u),
            (c.rotation.z = n * 1.21 * (a ? -1 : 1)),
            c.scale.setScalar((a ? 3.79 : 4.88) * (0.42 + 0.58 * v + 0.42 * u))),
        (c.material.uniforms.gain.value = (t ? 0.528 : 0.862) * D(1, n * 4.3) * (1 - 0.5 * u)));
  };
}

export { j as seals, _ as skyStage };
