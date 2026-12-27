import * as __dep_0 from '@/engine/world/oceans.js';

var S = __dep_0;
const { sin: y, cos: P, PI: R, sqrt: pt, pow: E, abs: nt, min: ft, max: dt } = Math;
function ot(n) {
  const { raw: t, T: p, mat: b, add: v } = n,
    m = [],
    h = [],
    l = [],
    a = 126,
    r = 48,
    e = 94;
  for (let d = -r; d <= e; d++)
    for (let C = 0; C <= a; C++) {
      const w = C / a,
        V = d < 0 ? (3.625 * d) / r : (1.042 * d) / e,
        M = Math.max(0, V),
        j = Math.min(0, V),
        _ = 0.59 * y(w * 18.4) + 0.26 * P(w * 36.8) + 0.137 * y(w * 86.7),
        W = -255.24 + 0.716 * _,
        O = 27.71 + M * M * 5.89 - 0.31 * j,
        G = (2 * w - 1) ** 2,
        x = 17.84 + 1.72 * _ + 1.05 * y(w * 8.67) - 6.91 * G,
        g = W - x * M - ((x + (16.91 - x) * Math.min(1, -j * 0.789)) * j) / (1 - 0.073 * j),
        J =
          -1435 +
          (w - 0.5) * O +
          0.394 * y(4.42 * j + 0.45) * (1 - M) +
          0.178 * y(w * 21.4 + 0.71 * M) +
          M * (0.773 * y(13.19 * w) + 0.336 * P(w * 24.17)),
        K = 50.344 - 0.49 * V - 50.91 * M * M + 0.079 * _,
        F = m.length / 3;
      (m.push(g, J, K),
        h.push(w, V),
        C && d > -r && l.push(F - a - 2, F - a - 1, F, F - a - 2, F, F - 1));
    }
  const s = t(m, null, l, !0);
  s.setAttribute('uv', new p.Float32BufferAttribute(h, 2));
  const c = v(
    s,
    b(
      `void main(){
 if(pos.z<0.)discard;
 float t=UV.y,fall=max(t,0.),stream=t-.31056*tick;
 float spill=smoothstep(-.292,.163,t);
 float drift=fractal(vec2(8.35*UV.x,stream*2.36));
 float crossflow=(drift-.5)*.041+tint.x*.0031;
 float u=UV.x+crossflow*(.36+.89*fall);
 float curtain=fractal(vec2(7.62*u+drift*.614,stream*4.116));
 float base=n(vec2(11.48*u+.097*sin(6.716*stream),stream*2.48));
 float body=n(vec2(42.7*u+drift*.74,stream*6.33));
 float jets=n(vec2(87.3*u+drift*.43,stream*11.91));
 float scatter=n(vec2(193.*u+body*.59,32.5*stream));
 float particles=n(vec2(364.*u,68.41*stream));
 float depth=.31*base+.238*drift+.28*body+.139*jets+.033*scatter;
 float hand=.18*base+.191*body+.274*jets+.234*scatter+.121*particles;
 float edge=min(UV.x,1.-UV.x);
 float trim=smoothstep(.009,.479,t)*(.03+.072*drift+.025*body+.007*jets);
 float soften=smoothstep(.02,.271,t)*.019;
 float coverage=smoothstep(trim-.003-soften,trim+.003+soften,edge);
 if(coverage<.013)discard;
 float spray=smoothstep(.48,.986,fall);
 float foam=smoothstep(.232,.819,.27*depth+.66*hand+.07*scatter-.057+.194*spray);
 float lace=smoothstep(.52,.757,.47*scatter+.392*jets+.138*particles);
 float volume=.034+.049*fall+.119*spray;
 float froth=sat(.427*foam+.121*depth+.16*lace+.149*curtain+volume);
 vec3 aquamarine=mix(vec3(.205,.51,.63),vec3(.425,.68,.778),depth);
 vec3 drop=mix(aquamarine,vec3(.783,.878,.901),froth);
 drop+=vec3(.078,.073,.053)*lace*(.49+.51*body);
 drop+=vec3(.058,.093,.063)*smoothstep(.62,.805,.42*scatter+.45*body+.13*jets);
 drop+=vec3(.062,.054,.048)*((.57*curtain+.43*base-.5)*2.);
 vec3 normal=normalize(cross(dFdx(pos),dFdy(pos)));
 drop*=.951+.103*abs(dot(normal,normalize(vec3(.499,.733,.462))));
 float veil=1.-smoothstep(.71,11.,pos.z+4.85*(scatter-.47));
 drop=mix(drop,vec3(.724,.849,.903)+.132*(curtain-.5),veil*.817);
 drop*=.891+.109*smoothstep(.006,.123,edge);
 vec3 pool=mix(vec3(.047,.296,.373),vec3(.104,.628,.667),.29+.42*depth+.19*hand);
 float ripple=fractal(vec2(38.*UV.x+drift*3.67+body*.63,58.*stream+drift*2.87+hand*1.24));
 float crest=smoothstep(-.621,.026,t+.259*(depth-.5));
 float rolling=smoothstep(.517,.744,.674*ripple+.326*jets);
 pool+=vec3(.158,.267,.288)*rolling*(.48+.52*depth);
 pool+=vec3(.119,.153,.137)*depth;
 pool+=vec3(.327,.211,.188)*crest*smoothstep(.427,.723,body);
 float islet=length((pos.xy-vec2(-252.7,-1426.3))*vec2(.67,1.));
 float spume=1.-smoothstep(.79,2.76,islet+drift);
 pool=mix(pool,vec3(.677,.828,.891),spume*.786);
 pool=mix(pool,drop,.44*crest);
 vec3 water=mix(pool,drop,spill);
 water+=vec3(.052,.036,.023)*smoothstep(.54,.731,hand)*(1.-smoothstep(.033,.311,abs(t)));
 water*=mix(.876,1.,smoothstep(.0,.095,edge));
 vec3 light=lightColor(water,.809+.083*depth,.859+.074*depth);
 gl_FragColor=vec4(atmosphere(light,pos),coverage);
}`,
      `varying vec3 pos,N;
varying vec4 tint;
varying vec2 UV;
uniform float tick;
void main(){
 UV=uv;
 N=mat3(modelMatrix)*normal;
 float u=uv.x,t=uv.y,y=t-tick*.31056;
 float down=max(0.,t);
 float advect=.55*sin(29.1*u+7.54*y)+.26*sin(61.7*u-13.37*y)+.161*cos(119.3*u+32.7*y);
 float sheet=.86*sin(24.11*u+13.36*y)+.226*cos(46.71*u-23.73*y);
 vec3 water=position;
 water.z+=(.077+.071*down)*advect;
 water.x+=(.083+.282*down*down)*sheet;
 water.y+=(.061+.352*down)*advect;
 pos=(modelMatrix*vec4(water,1.)).xyz;
 tint=vec4(advect,sheet,down,1.);
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,
      { transparent: !0, depthWrite: !0 }
    )
  );
  ((c.renderOrder = -2), (c.name = '星川 · 瀑口与上游'));
  const i = [],
    f = [],
    z = [];
  let u = 85424391;
  const o = () => ((u = (Math.imul(1664525, u) + 1013904223) >>> 0), u / 4294967296);
  for (let d = 0; d < 723; d++) {
    const C = d > 112,
      w = d < 47,
      V = d >= 47 && d < 98 ? (d % 2 ? 1 : 0) + (d % 2 ? -1 : 1) * o() * 0.038 : o(),
      M = 0.59 * y(V * 18.4) + 0.26 * P(V * 36.8) + 0.137 * y(V * 86.7),
      j = -255.24 + 0.716 * M,
      _ = 17.84 + 1.72 * M + 1.05 * y(V * 8.67) - 6.91 * (2 * V - 1) ** 2,
      W = o(),
      O = C ? 0.041 + 0.137 * o() : w ? 1.87 + 4.72 * o() : 0.263 + 0.91 * o(),
      G = o(),
      x = i.length / 3;
    for (let g = 0; g < 4; g++) (i.push(j, V, _), f.push(g & 1, g >> 1, W, O, G));
    z.push(x, x + 1, x + 2, x + 1, x + 2, x + 3);
  }
  const U = t(i, null, z),
    B = new p.InterleavedBuffer(new Float32Array(f), 5);
  (U.setAttribute('uv', new p.InterleavedBufferAttribute(B, 2, 0)),
    U.setAttribute('param', new p.InterleavedBufferAttribute(B, 3, 2)));
  const A = v(
    U,
    b(
      `void main(){
 if(pos.z<0.)discard;
 bool mist=tint.z>1.61;
 float a=length(UV-.5)*2.;
 float t=tint.x;
 float body=smoothstep(.163,.507,t)*(1.-smoothstep(.952,1.,t));
 float grain=fractal(UV*5.+vec2(tint.y*61.,t*9.3));
 float mask=1.-smoothstep(.073,.967,a+(grain-.5)*(mist?.73:.503));
 float opacity=mask*body*(mist?.183:tint.z>.248?.257:.634);
 if(opacity<.002)discard;
 vec3 col=lightColor(vec3(.784,.894,.925)+grain*.104,.931,.923);
 gl_FragColor=vec4(atmosphere(col,pos),opacity);
}`,
      `varying vec3 pos,N;
varying vec2 UV;
varying vec4 tint;
uniform vec3 rightV;
uniform float tick;
attribute vec3 param;
void main(){
 float size=param.y,seed=param.z;
 bool mist=size>1.61;
 float t=fract(param.x+tick*(.288+.033*seed));
 float q=position.y;
 float spread=.277+1.24*t;
 float x=position.x-t*(position.z+1.39+3.57*seed)-sin(28.11*t+43.13*seed)*.061;
 float y=-1435.+(q-.5)*(27.63+6.16*t*t)+t*(.773*sin(13.19*q)+.336*cos(q*24.17));
 y+=(param.x-.5)*3.27*spread;
 float z=50.41-.496*t-50.81*t*t+.53*seed;
 float side=abs(q-.5);
 UV=uv;
 tint=vec4(t,seed,size,side);
 vec3 v=vec3(x,y,z);
 vec3 dx=rightV*size*spread;
 float h=size*(mist?1.28:(1.86+4.35*t));
 vec3 dy=vec3(-.23,.0,-.971)*h;
 pos=v+dx*(uv.x-.5)+dy*(uv.y-.5);
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,
      { transparent: !0, depthWrite: !1 }
    )
  );
  ((A.name = '星川 · 飞沫'), (A.frustumCulled = !1), (A.renderOrder = 2));
  const q = [],
    k = [],
    D = [];
  for (let d = 0; d < 27; d++) {
    const C = d % 2 ? 1 : -1,
      w = 10.84 + 2.91 * o(),
      V = 10.17 + 6.81 * o(),
      M = 0.2 + o() * 0.831,
      j = 0.61 + o() * 3.81,
      _ = o(),
      W = 0.18 + 0.747 * o(),
      O = 6.28 * o(),
      G = d > 23 ? W * 0.42 : W;
    for (let x = 0; x <= 48; x++) {
      const g = (1.041 * x) / 48,
        J = -254.96 - V * g - 0.331 * y(g * 5.61 + O),
        K = -1435 + C * (w + g * j + 0.226 * y(6.31 * g + O)),
        F = 50.127 - 0.54 * g - 50.91 * g * g,
        T = q.length / 3;
      for (let L = 0; L < 2; L++) (q.push(J, K, F), k.push(L, g, _, G, M));
      x && D.push(T - 2, T - 1, T, T - 1, T, T + 1);
    }
  }
  const N = t(q, null, D),
    I = new p.InterleavedBuffer(new Float32Array(k), 5);
  (N.setAttribute('uv', new p.InterleavedBufferAttribute(I, 2, 0)),
    N.setAttribute('param', new p.InterleavedBufferAttribute(I, 3, 2)));
  const H = v(
    N,
    b(
      `void main(){
 if(pos.z<0.)discard;
 vec2 id=vec2(tint.x*58.32+UV.x*1.81,(UV.y-.31056*tick)*11.7);
 float line=fractal(id);
 float core=1.-smoothstep(.085,.5,abs(UV.x-.5)+.187*(line-.46));
 float alpha=core*smoothstep(.055,.292,UV.y)*smoothstep(.306,.621,line)*(.33+.59*tint.z);
 float gaps=fractal(vec2(id.x*.47,id.y*2.43+line*2.15));
 alpha*=.27+.687*smoothstep(.349,.728,gaps);
 alpha*=1.-smoothstep(65.,341.,distance(cameraPosition,pos));
 if(alpha<.013)discard;
 vec3 water=mix(vec3(.397,.722,.808),vec3(.767,.917,.945),line);
 gl_FragColor=vec4(atmosphere(lightColor(water,.896,.895),pos),alpha);
}`,
      `varying vec3 pos,N;
varying vec2 UV;
varying vec4 tint;
uniform vec3 rightV;
uniform float tick;
attribute vec3 param;
void main(){
 float t=uv.y, tau=t-.31056*tick;
 float sw=.74*sin(57.21*param.x+16.349*tau)+.26*sin(75.16*param.x+51.8*tau);
 float d=param.y*(.842+.281*sw+1.12*t*t);
 pos=position+rightV*((uv.x-.5)*d+.194*t*sw);
 pos.z+=.069*sw;
 UV=uv;
 tint=vec4(param,sw);
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,
      { transparent: !0, depthWrite: !1 }
    )
  );
  ((H.frustumCulled = !1), (H.renderOrder = -1), (H.name = '星川 · 崖间细流'));
}
function st(n, t, p, b) {
  let v = 83611421;
  const m = () => ((v = (Math.imul(1664525, v) + 1013904223) >>> 0), v / 4294967296);
  for (let h = 0; h < 843; h++) {
    const l = n.length / 3,
      a = m(),
      r = m(),
      e = -273 + 6.49 * (2 * a - 1) ** 2 - (m() - 0.211) * 3.51,
      s = -1435 + (a - 0.5) * 33.21,
      c = h < 174 ? 1.86 + 4.31 * m() : 0.049 + 0.278 * m();
    for (let i = 0; i < 4; i++) (n.push(e, s, 0.223), t.push(i % 2, i >> 1), p.push(r, -c));
    b.push(l, l + 1, l + 2, l + 1, l + 2, l + 3);
  }
}
function at(n) {
  const { raw: t, rnd: p, T: b, mat: v, add: m } = n,
    h = [],
    l = [],
    a = [],
    r = [];
  ot(n);
  const e = [],
    s = [],
    c = [],
    i = [];
  for (let u = 0; u < 390; u++) {
    let o = e.length / 3,
      U = -272 - 10 * p(),
      B = -1451 + 32 * p(),
      A = p(),
      q = u > 84 ? 0.068 + 0.32 * p() : 5.4 + 12 * p();
    for (let k = 0; k < 4; k++) (e.push(U, B, 0.34), c.push(k % 2, k >> 1), s.push(A, q));
    i.push(o, o + 1, o + 2, o + 1, o + 2, o + 3);
  }
  st(e, c, s, i);
  let f = t(e, null, i);
  (f.setAttribute('uv', new b.Float32BufferAttribute(c, 2)),
    f.setAttribute('param', new b.Float32BufferAttribute(s, 2)));
  let z = m(
    f,
    v(
      `void main(){
 if(pos.z<0.)discard;
 float k=length(UV-.5)*2.;
 float t=tint.x;
 float rawMist=fractal(UV*4.+vec2(pos.x*.06,4.*t));
 float a=1.-smoothstep(.046,.956,k+(.5-rawMist)*.482);
 float tr=smoothstep(0.,.247,t)*(1.-smoothstep(.44,1.,t));
 float opacity=tint.y>.5?mix(.129,.306,tint.z):.726;
 a*=(.796+.39*rawMist)*tr*opacity;
 if(a<.003)discard;
 float small=tint.y<.5?1.:0.;
 vec3 powder=mix(vec3(.615,.807,.881),vec3(.829,.938,.974),.386+.36*rawMist+.251*small);
 gl_FragColor=vec4(atmosphere(lightColor(powder,.866,.924),pos),a);
}`,
      `varying vec3 pos,N;
varying vec2 UV;
varying vec4 tint;
uniform vec3 rightV;
uniform float tick;
attribute vec2 param;
void main(){
 bool rebound=param.y<0.;
 float size=abs(param.y), seed=param.x;
 float rate=rebound?(.81+seed*.373):(size>.5?.42:.85);
 float t=fract(seed+tick*rate);
 float canopy=rebound?size*(.523+.926*t):size;
 tint=vec4(t,size,rebound?1.:0.,seed);
 UV=uv;
 pos=position+rightV*(uv.x-.5)*canopy;
 pos.z+=(uv.y-.5)*canopy;
 if(rebound){
    pos.z+=t*(1.-t)*(size>.5?7.1+10.37*seed:10.4+19.28*seed);
    pos.x-=t*(.86+4.64*seed);
    pos.y+=sin(68.71*seed)*t*5.19;
 }else{
    pos.z+=size>.5?t*(5.+6.*seed):t*(1.-t)*(14.+22.*seed);
    pos.x-=t*6.;pos.y+=sin(64.*seed)*t*4.;
 }
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,
      { transparent: !0, depthWrite: !1 }
    )
  );
  z.frustumCulled = !1;
}
function rt(n) {
  let { rnd: t, T: p } = n,
    b = [],
    v = [],
    m = new p.IcosahedronGeometry(1, 0).attributes.position.array;
  function h(l, a, r, e) {
    let s = t() * R,
      c = 0.49 + t() * 0.47,
      i = 0.48 + t() * 0.53;
    a < -1693 &&
      (l < n.river(a) ? (e = a < -1766 ? Math.min(e * 0.19, 0.138) : e * 0.19) : (e *= 0.55));
    for (let f = 0; f < m.length; f += 3) {
      let z = m[f],
        u = m[f + 1],
        o = m[f + 2],
        U = e * (1 + 0.15 * y(9 * z + 4 * u + 3 * o + l));
      (b.push(l + (z * P(s) - u * c * y(s)) * U, a + (z * y(s) + u * c * P(s)) * U, r + o * U * i),
        v.push(90, 110, 127, 70));
    }
  }
  for (let l = 0; l < 1600; l++) {
    let a = -1790 + 749 * t(),
      r = n.river(a) + (t() > 0.5 ? 1 : -1) * (16 + t() * 29),
      e = n.terrain(r, a);
    e < -0.84 ||
      e > 13 ||
      (nt(a + 1435) < 19 && r > -311) ||
      h(r, a, e - 0.24, 0.36 + E(t(), 3) * 6);
  }
  for (let l = 0; l < 150; l++) {
    let a = t() > 0.5 ? 1 : -1,
      r = -1435 + a * (15 + 22 * t()),
      e = -263 - 11 * t(),
      s = 1 + 7 * t();
    h(e, r, s * 0.27, s);
  }
  for (let l = 0; l < 440; l++) {
    let a = (t() > 0.5 ? 1 : -1) * (172 + t() * 304),
      r = -14 + (t() - 0.5) * 172,
      e = n.terrain(a, r);
    e > 10 || e < -2 || h(a, r, e, 0.64 + 4 * t());
  }
  {
    let l = t,
      a = 57161298;
    t = () => ((a = (Math.imul(1664525, a) + 1013904223) >>> 0), a / 4294967296);
    for (const [r, e, s] of [
      [-584, -487, 185],
      [634, -758, 211],
      [233, -332, 161],
    ])
      for (let c = 0; c < 415; c++) {
        const i = t() * R * 2,
          f = P(i),
          z = y(i),
          u = 0.407 + 0.285 * y(i * 6.75 + r * 0.11) + 0.253 * P(i * 14.66 + e * 0.049);
        if (t() > u + 0.136) continue;
        let o = s * 0.43,
          U = s;
        for (let N = 0; N < 8; N++) {
          const I = (o + U) * 0.5;
          n.terrain(r + f * I, e + z * I) > 0.31 ? (o = I) : (U = I);
        }
        const B = o + (t() - 0.39) * (5.52 + u * 11.62),
          A = r + B * f,
          q = e + B * z,
          k = n.terrain(A, q),
          D = 0.82 + (u + 0.4) * E(t(), 1.54) * 6.3;
        k < -2.84 || k > 5.3 || h(A, q, k - 0.095 * D, D);
      }
    for (let r of [-1, 1]) {
      for (let e = 0; e < 43; e++) {
        const s = -259 + 48 * t(),
          c = -1435 + r * (11.2 + 4.51 * t()),
          i = n.terrain(s, c),
          f = 0.65 + 3.66 * E(t(), 1.66);
        i < 45 || i > 67 || h(s, c, i - 0.42 * f, f);
      }
      for (let e = 0; e < 27; e++) {
        const s = -212 - t() * 2.6,
          c = -1435 + r * (3.4 + 10 * t()),
          i = n.terrain(s, c);
        h(s, c, i - 0.21, 1.17 + 1.64 * t());
      }
    }
    for (const [r, e, s] of [
      [-252.8, -1426.3, 2.73],
      [-254.4, -1424.9, 2.38],
      [-256.4, -1423.7, 3.56],
      [-254.1, -1446.3, 2.82],
      [-252.7, -1444.8, 1.83],
    ])
      h(r, e, 49.612, s);
    for (let r of [-1, 1])
      for (let e = 0; e < 54; e++) {
        const s = -1435 + r * (12.51 + 5.32 * t()),
          c = 4.71 + 42.73 * t();
        let i = -267,
          f = -249;
        for (let u = 0; u < 8; u++) {
          const o = 0.5 * (i + f);
          n.terrain(o, s) < c ? (i = o) : (f = o);
        }
        const z = 0.921 + 3.56 * E(t(), 1.78);
        h(f + 0.36 * z, s, c, z);
      }
    t = l;
  }
  n.add(n.raw(b, v, null, !0), n.matte);
}
function it(n) {
  return (rt(n), at(n), (0, S.oceans)(n));
}

export { it as setDress };
