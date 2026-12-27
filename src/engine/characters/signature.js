import * as __dep_0 from 'three';
import * as __dep_1 from '@/engine/characters/loom.js';

var s = __dep_0,
  d = __dep_1;
const { sin: p, cos: y, min: B, max: I, PI: x, exp: O } = Math;
function C() {
  const t = document.createElement('canvas');
  ((t.width = 1024), (t.height = 384));
  const e = t.getContext('2d');
  for (let n = 0; n < 4; n++) {
    (e.save(),
      e.translate(n * 256, 0),
      (e.fillStyle = '#fff6d9'),
      e.beginPath(),
      e.roundRect(5, 6, 246, 372, 18),
      e.fill(),
      (e.strokeStyle = '#ecb360'),
      (e.lineWidth = 8),
      e.stroke(),
      (e.strokeStyle = '#965536'),
      (e.lineWidth = 3),
      e.strokeRect(19, 20, 218, 344),
      e.translate(128, 192),
      (e.fillStyle = n % 2 ? '#262537' : '#c61932'));
    const r = ['♥', '♠', '♦', '♣'][n];
    ((e.textAlign = 'center'),
      (e.textBaseline = 'middle'),
      (e.font = '174px "Segoe UI Symbol",serif'),
      e.fillText(r, 0, 0));
    for (let a = 0; a < 2; a++)
      ((e.font = 'bold 54px Georgia,serif'),
        e.fillText('A', -76, -132),
        (e.font = '43px "Segoe UI Symbol",serif'),
        e.fillText(r, -76, -85),
        e.rotate(x));
    e.restore();
  }
  const i = new s.CanvasTexture(t);
  return ((i.anisotropy = 4), i);
}
function _(t, e) {
  const i = C();
  e.ace = (a) => {
    e.aceWeight = (0, d.smooth)(0.443, 0.882, a);
  };
  const n = new s.ShaderMaterial({
      side: s.DoubleSide,
      transparent: !0,
      depthWrite: !1,
      uniforms: { paper: { value: i }, eyeAt: { value: new s.Vector3() } },
      vertexShader:
        'varying vec2 carduv; varying float mask; uniform vec3 eyeAt; void main(){ carduv=uv; vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);vec4 h=viewMatrix*vec4(eyeAt,1.);vec2 d=c.xy*(h.z/min(-.05,c.z))-h.xy;mask=mix(1.,smoothstep(.123,.32,length(d)),smoothstep(-.15,.0,c.z-h.z)); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:
        'uniform sampler2D paper;varying vec2 carduv; varying float mask; void main(){vec4 tex=texture2D(paper,carduv);if(tex.a<.14)discard;gl_FragColor=vec4(tex.rgb,tex.a*mask);}',
    }),
    r = [];
  for (let a = 0; a < 4; a++) {
    let c = new s.PlaneGeometry(0.131, 0.196),
      l = c.attributes.uv;
    for (let o = 0; o < l.count; o++) l.setX(o, (l.getX(o) + a) * 0.25);
    let f = new s.Mesh(c, n);
    ((f.onBeforeRender = () => {
      n.uniforms.eyeAt.value.set(0, -0.061, 0).applyMatrix4(e.head.matrixWorld);
    }),
      (f.renderOrder = 34),
      t.add(f),
      r.push(f));
  }
  return function (c) {
    for (let l = 0; l < 4; l++) {
      let f = r[l],
        o = (0, d.clamp)((c - 0.027 * l) / 1.984),
        v = (0, d.smooth)(0, 0.164, o) * (1 - (0, d.smooth)(0.742, 0.989, o));
      if ((l === 0 && (v *= 1 - (e.aceWeight || 0)), (f.visible = v > 0.015), !f.visible)) continue;
      let u = 0.36 + l * x * 0.5 + 5.338 * o + 0.618 * p(x * o),
        g = (0.48 + 0.237 * v) * (0.95 + 0.054 * p(1.259 * u + 4 * o)),
        b = 0.203 + 1.412 * o + 0.122 * p(2.01 * u + 0.33);
      (f.position.set(g * p(u), -g * y(u), b),
        f.rotation.set(
          1.556 + 0.24 * y(u + o * 6),
          -0.237 + 0.22 * p(9 * o + l),
          u + 0.286 * p(4 * o + l),
          'ZXY'
        ),
        f.scale.setScalar(1.081 * v));
    }
  };
}
function j(t, e) {
  const i = new s.PlaneGeometry(2, 2),
    n = new s.ShaderMaterial({
      transparent: !0,
      side: s.DoubleSide,
      depthWrite: !1,
      blending: s.AdditiveBlending,
      uniforms: { progress: { value: 0 }, blue: { value: e } },
      vertexShader:
        'varying vec2 xy;void main(){xy=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `
 varying vec2 xy;uniform float progress,blue;
 float ray(float k,float s){return 1.-smoothstep(s*.146,s,abs(k));}
 void main(){
  float u=progress;
  float t=atan(xy.y,xy.x)+u*4.;
  float d=length(xy);
  float r=.21+.684*(1.-pow(1.-u,3.));
  float b=d-r;
  float spark=.87*ray(b,.023)+.383*ray(b,.086);
  float angle=abs(sin(4.*t));
  float sweep=pow(.5+.5*cos(t*3.-5.*u),1.8);
  spark*=.313+.64*sweep;
  spark+=ray(b+.092,.014)*(.46+.195*cos(20.*t));
  spark+=.95*ray(angle*.16+abs(b+.051),.049);
  spark+=ray(b+.167,.052)*.178;
  float v=smoothstep(.0,.106,u)*(1.-smoothstep(.25,.96,u));
  if(v*spark<.01)discard;
  gl_FragColor=vec4(mix(vec3(.993,.53,.106),vec3(.27,.75,1.),blue),v*spark);
 }`,
    }),
    r = new s.Mesh(i, n);
  ((r.renderOrder = 29), t.add(r), (r.visible = !1));
  let a = 0,
    c = -1;
  return (l, f, o, v) => {
    (o.lift > 0.027 && a <= 0.027 && v > 0.71 && e && (c = l), (a = o.lift || 0));
    let u = B(f / (e ? 0.96 : 1.14), c > 0 ? (l - c) / 0.79 : 99);
    if (u >= 1 || u < 0 || v < 0.014) {
      r.visible = !1;
      return;
    }
    ((r.visible = !0),
      r.scale.setScalar(0.849 + 0.111 * e),
      (n.uniforms.progress.value = u),
      (r.position.z = 0.044 - (o.lift || 0) + 0.006 * p(3 * l)));
  };
}
function V(t) {
  let e = [];
  for (let i = 0; i < 3; i++) {
    const n = new s.BufferGeometry(),
      r = [],
      a = [],
      c = [];
    for (let o = 0; o <= 48; o++) {
      let v = o / 48;
      if ((r.push(v, 0, 0, v, 1, 0), c.push(v, 0, v, 1), o)) {
        let u = o * 2;
        a.push(u - 2, u - 1, u, u, u - 1, u + 1);
      }
    }
    (n.setAttribute('position', new s.Float32BufferAttribute(r, 3)),
      n.setIndex(a),
      n.setAttribute('uv', new s.Float32BufferAttribute(c, 2)));
    const l = new s.ShaderMaterial({
        depthWrite: !1,
        transparent: !0,
        side: s.DoubleSide,
        blending: s.AdditiveBlending,
        uniforms: { life: { value: 0 }, arc: { value: (i * d.tau) / 3 } },
        vertexShader: `
    uniform float life,arc;varying vec2 coord;
    void main(){
       coord=uv;
       float a=arc-uv.x*2.853+life*6.827;
       float r=.418+.34*sin(life*3.14)+.032*cos(a+life);
       vec3 p=vec3(r*cos(a),r*sin(a),.04+.84*life+.289*(1.-uv.x)+.14*cos(a+arc*2.)+.112*uv.y*sin(uv.x*3.14));
       gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,
        fragmentShader: `
    varying vec2 coord;uniform float life;
    void main(){
       float x=abs(coord.y-.41);float lum=(1.-smoothstep(.032,.424,x))*(.381+.41*(1.-smoothstep(.0,.119,x)));
       gl_FragColor=vec4(.344,.843,.999,lum*sin(3.1416*life)*(1.-coord.x));
    }`,
      }),
      f = new s.Mesh(n, l);
    ((f.frustumCulled = !1), (f.renderOrder = 32), t.add(f), e.push(f));
  }
  return (i) => {
    for (let n of e)
      ((n.visible = i > 0 && i < 1.566), n.visible && (n.material.uniforms.life.value = i / 1.566));
  };
}
function D(t) {
  const e = t.id,
    i = t.arms[1].hand,
    n = new s.PlaneGeometry(1, 1),
    r = new s.ShaderMaterial({
      transparent: !0,
      depthWrite: !1,
      blending: s.AdditiveBlending,
      side: s.DoubleSide,
      uniforms: { uLight: { value: t.u.focusLamp.value }, cool: { value: e }, now: { value: 0 } },
      vertexShader: `uniform float cool;varying vec2 vPos;void main(){
   vPos=uv*2.-1.;
   vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
   p.xy+=position.xy*mix(.426,.337,cool);
   gl_Position=projectionMatrix*p;
  }`,
      fragmentShader: `
   varying vec2 vPos;
   uniform vec4 uLight;
   uniform float cool,now;
   void main(){
    vec2 p=vPos;
    float a=atan(p.y,p.x),r=length(p);
    float noise=.5+.5*sin(51.*a-13.*now+cos(7.*a));
    float swirl=sin(a*2.+now*4.+sin(a+2.3*now)*.96)*.5+.5;
    float f=r-.376-.072*cos(a*3.+2.*now)-.118*swirl;
    float flare=.433*exp(-5.9*r*r)+.064*exp(-2.*r*r);
    flare+=swirl*swirl*(.733-.2*cool)*exp(-11000.*f*f)+.132*swirl*exp(-368.*f*f);

    float grain=sin(a*17.+now*1.9);
    float w=r-.47+.135*sin(a*7.+2.7*now)+.077*sin(a*11.-now);
    flare+=1.21*exp(-683.*w*w-64.*grain*grain)*smoothstep(.23,.75,noise);
    float intensity=flare*(1.-smoothstep(.73,.975,r))*uLight.w;
    if(intensity<.002)discard;
    vec3 col=mix(vec3(1.,.58,.137),vec3(.22,.746,1.),cool);
    gl_FragColor=vec4(col,intensity);
   }`,
    }),
    a = new s.Mesh(n, r);
  ((a.visible = !1), (a.frustumCulled = !1), (a.renderOrder = 36), i.add(a));
  const c = new s.Vector3();
  t.setSpark = (l, f) => {
    let o = (0, d.smooth)(0.685, 0.954, l);
    const v = t.u.focusLamp.value;
    ((a.visible = o > 0.021),
      (v.w = 0),
      a.visible &&
        (e ? a.position.set(-0.008, -0.011, -0.081) : a.position.set(-0.002, -0.05, -0.159),
        i.updateWorldMatrix(!0, !1),
        c.copy(a.position).applyMatrix4(i.matrixWorld),
        v.set(c.x, c.y, c.z, o * (0.898 + 0.112 * p(7.4 * f + e)) * (e ? 0.618 : 0.83)),
        (r.uniforms.now.value = f)));
  };
}
function F(t) {
  D(t);
  const e = (0, d.family)(t.yaw),
    i = t.id ? V(e) : _(e, t),
    n = j(e, t.id);
  let r = 0,
    a = -1e4;
  return (c, l, f) => {
    if ((l > 0.001 && r <= 0.001 && (a = c), (r = l), (e.visible = l > 0.002), !e.visible)) return;
    const o = c - a;
    (i(f.combat ? 5 : o), n(c, o, f, l));
  };
}

export { F as mark };
