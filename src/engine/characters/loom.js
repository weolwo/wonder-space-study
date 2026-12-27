import * as __dep_0 from 'three';

var s = __dep_0;
const { min: C, max: g, cos: b, sin: S, PI: L, abs: P, pow: $, sqrt: ee } = Math,
  q = 2 * L,
  T = (...t) => new s.Vector3(...t),
  R = (t, e, o) => t + (e - t) * o,
  I = (t, e = 0, o = 1) => g(e, C(o, t)),
  W = (t, e, o) => {
    const i = I((o - t) / (e - t));
    return i * i * (3 - 2 * i);
  };
function k(t) {
  return Array.isArray(t) ? t : [((t >> 16) & 255) / 255, ((t >> 8) & 255) / 255, (t & 255) / 255];
}
function _(t, e, o) {
  return k(t).map((i, a) => R(i, k(e)[a], o));
}
const X = (t, e) => k(t).map((o) => o * e);
function V(t, e) {
  const o = I(e) * (t.length - 1),
    i = C(t.length - 2, Math.floor(o)),
    a = o - i,
    r = t[i],
    n = t[i + 1],
    v = t[g(i - 1, 0)],
    x = t[C(t.length - 1, i + 2)];
  return r.map(
    (l, c) =>
      l +
      (n[c] - l) * a * a * (3 - 2 * a) +
      0.5 * (n[c] - v[c]) * a * (1 - a) * (1 - a) -
      0.5 * (x[c] - l) * a * a * (1 - a)
  );
}
function Y(t, e) {
  let o = 0;
  for (; o < e.length - 2 && t > e[o + 1][0];) ++o;
  const i = (o + I((t - e[o][0]) / (e[o + 1][0] - e[o][0]))) / (e.length - 1);
  return V(e, i);
}
function G(t, e = 0, o = 0, i = 0) {
  let a = new s.Group();
  return (t.add(a), a.position.set(e, o, i), a);
}
class Q {
  constructor() {
    ((this.p = []), (this.c = []), (this.f = []), (this.a = []), (this.uv = []), (this.e = []));
  }
  surface(e, o, i, a, r = 0, n = 0, v = 1, x = !0) {
    let l = e + (x ? 0 : 1),
      c = this.p.length / 3;
    for (let p = 0; p <= o; p++) {
      let d = p / o;
      for (let h = 0; h < l; h++) {
        let m = h / e,
          f = i(m, d);
        this.p.push(f[0], f[1], f[2]);
        let u = typeof a == 'function' ? a(m, d, f) : a;
        if (
          (this.c.push(...k(u)),
          this.f.push(r, typeof n == 'function' ? n(m, d, f) : n, v),
          this.uv.push(f[3] ?? m, f[4] ?? d),
          p && h < e)
        ) {
          const y = c + (p - 1) * l + h,
            w = y - h + ((h + 1) % l);
          this.a.push(y, w, y + l, y + l, w, w + l);
        }
      }
    }
  }
  egg(e, o, i = 16777215, a = 0, r = 15, n = 9, v = 1) {
    this.surface(
      r,
      n,
      (x, l) => {
        let c = x * q,
          p = (l - 0.5) * L * 0.9997;
        return [e[0] + o[0] * b(p) * S(c), e[1] - o[1] * b(c) * b(p), e[2] + o[2] * S(p)];
      },
      i,
      a,
      0,
      v
    );
  }
  form(e, o, i = 0, a = null, r = 24, n = 0, v = 1) {
    this.surface(
      r,
      n || g(7, (e.length - 1) * 2),
      (x, l) => {
        let [c, p, d, h = 0, m = 0] = V(e, l),
          f = q * x,
          u = [m + g(4e-5, p) * S(f), h - g(4e-5, d) * b(f), c];
        return a ? a(u, f, l) : u;
      },
      o,
      i,
      0,
      v
    );
  }
  strand(e, o, i = 0, a = [1, 0, 0], r = 10, n = 7, v = 0, x = 1) {
    const l = (d) => V(e, d),
      c = T(...a),
      p = [];
    for (let d = 0; d <= r; d++) {
      const h = d / r,
        m = l(h),
        f = T(...l(h + 0.001).slice(0, 3))
          .sub(T(...l(h - 0.001).slice(0, 3)))
          .normalize();
      let u = c.clone().addScaledVector(f, -f.dot(c));
      (u.length() < 0.001 && u.set(0, 1, 0).cross(f),
        u.normalize(),
        u.applyAxisAngle(f, m[5] || 0),
        p.push([m, u, f.clone().cross(u).normalize()]));
    }
    this.surface(
      n,
      r,
      (d, h) => {
        const [m, f, u] = p[Math.round(h * r)],
          y = d * q,
          w = b(y) * g(36e-6, m[3]),
          D = S(y) * g(3e-5, m[4] ?? m[3]);
        return [0, 1, 2].map((A) => m[A] + w * f.getComponent(A) + D * u.getComponent(A));
      },
      o,
      i,
      v,
      x
    );
  }
  line(e, o, i, a = 0, r = 6, n = 0, v = null) {
    const x = e[0],
      l = e.at(-1);
    (v || (v = P(x[0] - l[0]) > P(x[2] - l[2]) ? [0, 0, 1] : [1, 0, 0]),
      this.strand(
        e.map((c) => [c[0], c[1], c[2], c[3] ?? o, c[3] ?? o, 0]),
        i,
        a,
        v,
        n || g(3, e.length * 2 - 1),
        r,
        0,
        0.04
      ));
  }
  seal(e, o, i) {
    let a = new s.BufferGeometry();
    (a.setAttribute('position', new s.Float32BufferAttribute(this.p, 3)),
      a.setIndex(this.a),
      a.computeVertexNormals(),
      a.setAttribute('baseInk', new s.Float32BufferAttribute(this.c, 3)),
      a.setAttribute('flags', new s.Float32BufferAttribute(this.f, 3)),
      a.setAttribute('uv', new s.Float32BufferAttribute(this.uv, 2)),
      a.computeBoundingSphere(),
      (a.boundingSphere.radius += 0.64));
    const r = new s.Mesh(a, o);
    if ((e.add(r), (r.renderOrder = 17), i)) {
      const n = new s.Mesh(a, i);
      (e.add(n), (n.renderOrder = 18));
    }
    return r;
  }
}
function H(t, e, o) {
  const i = {
      ...t.U,
      focusLamp: { value: new s.Vector4(0, 0, 0, 0) },
      occlusion: { value: null },
      occlWeight: { value: 0 },
      face: { value: o },
      silver: { value: e },
      elbowA: { value: new s.Vector4() },
      elbowB: { value: new s.Vector4() },
      knees: { value: new s.Vector3(0, 0, 0) },
      emotion: { value: new s.Vector3() },
      gaze: { value: new s.Vector2() },
      runPitch: { value: 0 },
      hemTurn: { value: new s.Quaternion() },
      strikeLight: { value: new s.Vector4() },
      strikeTint: { value: new s.Vector3() },
      spirit: { value: 0 },
      weapon: { value: new s.Vector3() },
      fabric: { value: new s.Vector3() },
      wind: { value: new s.Vector3() },
      handPose: { value: new s.Vector3() },
      seat: { value: 0 },
      toSeat: { value: new s.Matrix4() },
      fromSeat: { value: new s.Matrix4() },
      neckYaw: { value: 0 },
      stepRate: { value: 0 },
      drift: { value: 0 },
      salute: { value: 0 },
      blink: { value: 0 },
      eyeLight: { value: 0 },
      bend: { value: 0 },
      wake: { value: 0 },
    },
    a = `
 varying vec3 ink,kind,loc,wp,norm;
 varying vec3 localKey,localEye;
 uniform vec3 sunVec;
 varying vec2 coord;
 uniform float dark,dusk,doom,flash,tick,silver,stepRate,drift,salute,blink,bend,wake;
 uniform float runPitch; uniform vec3 wind,emotion,handPose,fabric,weapon; uniform vec4 strikeLight; uniform vec3 strikeTint; uniform float spirit;
 uniform vec2 gaze;
 const float PI=3.14159265;
 `,
    r =
      a +
      `
 attribute vec3 baseInk,flags;
 uniform vec3 knees; uniform vec4 elbowA,elbowB,hemTurn;
 uniform float seat,neckYaw;
 uniform mat4 toSeat,fromSeat;
 void main(){
  vec3 p=position;
  vec3 n=normal;
   if(flags.y<0.){
     vec4 q=normalize(mix(vec4(0.,0.,0.,1.),hemTurn,-flags.y));
     p+=2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);
     n+=2.*cross(q.xyz,cross(q.xyz,n)+q.w*n);
   }
  if(flags.x>5.8&&flags.x<7.2){
   float beta=flags.x<6.5?knees.x:knees.y;
   float d=-p.z-knees.z;
   float span=.093+.031*sin(beta);
   float w=smoothstep(-span,span,d);
   float angle=w*beta;
   mat2 bendKnee=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
   // A bend around a continuous centreline. Full shin rotation beyond the fold.
   vec2 offset=vec2(p.y,0.);
   vec2 centre=mix(vec2(0.,-d),vec2(sin(beta),-cos(beta))*d,w);
   float inward=smoothstep(-.015,.043,p.y);
   float fold=(1.-smoothstep(.0,span,abs(d)))*sin(.5*beta);
   offset.x-=inward*fold*.022;
   p.yz=centre+bendKnee*offset-vec2(0.,knees.z);
   n.yz=bendKnee*n.yz;
  }
  if(flags.x>10.5 && flags.x<12.5){
    vec4 tip=flags.x<11.5?elbowA:elbowB;
    vec3 dir=tip.xyz;
    vec2 e=length(dir.xy)>.0001?normalize(dir.xy):vec2(0.,1.);
    float ang=acos(clamp(-dir.z,-1.,1.));
    float d=-p.z-tip.w;
    float span=.055+.045*sin(ang*.5);
    float w=clamp(.5+d/(span*2.),0.,1.);
    // Circular cross-sections perpendicular to the curved central segment.
    vec3 arc=vec3(0.,0.,1.-w)-dir*w;
    float alpha=atan(length(arc.xy),arc.z);
    float c=cos(alpha),h=sin(alpha);
    mat2 rot=mat2(c,h,-h,c);
    float r=dot(p.xy,e);
    float compression=smoothstep(-.018,.046,r)*sin(.5*ang);
    float inner=.022*compression*(1.-smoothstep(.0,span,abs(d)));
    vec3 core=mix(vec3(0.,0.,-d),d*dir,w);
    core+=vec3(dir.xy,dir.z+1.)*span*(w*(1.-w)*.476);
    vec2 moved=rot*vec2(r-inner,0.);
    p=vec3(p.xy+e*(moved.x-r),moved.y-tip.w)+core;
    float a=dot(n.xy,e);
    vec2 nrm=rot*vec2(a,n.z);
    n=vec3(n.xy+e*(nrm.x-a),nrm.y);
  }
  float hair=flags.y;
  // Different frequencies at root, shoulder and tip keep adjacent tufts separated.
  float phase=position.x*16.+position.y*19.+position.z*6.;
  float pulse=sin(tick*2.24+phase);
  float strength=clamp(wind.x,0.,1.12);
  if(flags.x>.98&&flags.x<1.2&&hair>.00001){
    float windSide=mix(-1.06,-.437,silver);
    float gust=(.115+.556*strength+.057*sin(tick*1.72+position.z*2.4))*(1.-stepRate*.62);
    float flowing=stepRate*(.226+.252*stepRate);
    float dx=windSide*gust+.022*pulse+.041*sin(tick*2.13+position.z*7.8+position.x*9.)+.156*bend;
    float dy=.027+flowing+.078*strength+.032*cos(phase+tick*1.85);
    dx+=fabric.x*(.63+.37*hair)-.058*wind.y;
    dy=clamp(dy+fabric.y,-.04,.716);
    float dz=.16*fabric.z+(dx*dx+dy*dy)*.465+.012*sin(phase+tick*1.67)+.066*wind.z;
    p+=hair*vec3(dx,dy,dz);
    n.z+=hair*.53*(n.x*dx+n.y*dy);
    if(runPitch>.001){
      float k=runPitch*smoothstep(.007,.146,-position.z)*mix(.756,.422,smoothstep(.19,1.1,-position.z));
      float a=sin(k),b=cos(k);
      mat2 trail=mat2(b,a,-a,b);
      p.yz=trail*(p.yz-vec2(.078,.007))+vec2(.078,.007);
      n.yz=trail*n.yz;
    }
  }
  if(flags.x>1.2&&flags.x<1.27){
    float dir=sign(position.x);
    float move=wind.x*dir+sin(tick*2.23+phase)*.221;
    p.x+=hair*(.34*move+.27*dir*stepRate);
    p.y+=hair*(position.y<0.?-.073:.12)*stepRate;
    p.z+=hair*.049*wind.x;
  }
  if(flags.x>.39&&flags.x<.44){
    p+=hair*vec3(.026*sin(2.84*tick+phase)+.031*wind.x+.33*fabric.x,
        .092*stepRate+.034*pulse+.36*fabric.y,.055*wind.x+.041*stepRate+.014*sin(phase+tick*2.96)+fabric.z*.063);
  }
  // Only the rear lengths trail the neck and drape behind the boat bench.
  // The fringe, bow and ribbons stay attached to the same head joint.
  if(flags.x>.98 && flags.x<1.2 && position.z<-.087){
    float lag=smoothstep(.087,.55,-position.z);
    float a=-neckYaw*lag*.79;
    p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;
    if(seat>.5){
      vec3 h=(toSeat*vec4(p,1.)).xyz;
      float f=1.-smoothstep(.48,.93,h.z);
      float edge=.306+.034*silver+.033*sin(h.x*13.);
      float gather=max(h.y,max(edge+.012,h.y*.54+edge*.67));
      h.y=mix(h.y,gather,f);
      p=(fromSeat*vec4(h,1.)).xyz;
    }
  }
  // A common rounded crown normal removes the shadow ring between layers.
  if(flags.x>.98&&flags.x<1.39&&position.y>.001){
    float f=smoothstep(.0,.055,position.y)*smoothstep(-.171,-.015,position.z)*(1.-smoothstep(.089,.15,position.z));
    vec3 scalp=normalize(vec3(position.x,position.y-.008,position.z+.012));
    n=normalize(mix(n,scalp,.838*f));
  }
  if(flags.x>1.27&&flags.x<1.39&&position.y<0.){
    float drop=1.-smoothstep(-.02,.103,position.z);
    float strandPhase=sin(49.*position.x+8.*position.z);
    if(flags.x<1.31){
      p.x+=drop*drop*(.0051*wind.x+.0019*sin(tick*2.87+strandPhase));
      p.y-=drop*drop*(.008*stepRate+.0016*(1.+cos(tick*3.11+strandPhase)));
    }
    vec3 scalp=normalize(vec3(position.x,position.y-.006,position.z*.94+.017));
    n=normalize(mix(n,scalp,.41*smoothstep(.0,.072,position.z)));
  }
  vec4 p4=modelMatrix*vec4(p,1.);
  wp=p4.xyz;loc=position;norm=normalize(mat3(modelMatrix)*n);
  localKey=sunVec*mat3(modelMatrix);
  localEye=(cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix);
  coord=uv;kind=flags;ink=baseInk;if(flags.x>7.8&&flags.x<9.2)kind.x=2.;
  #ifdef CONTOUR
   float width=clamp(.00057+.000409*distance(p4.xyz,cameraPosition),.00041,.0032);
   p4.xyz+=norm*(width*flags.z);
  #endif
  gl_Position=projectionMatrix*viewMatrix*p4;
 }`,
    n =
      a +
      `
 uniform sampler2D face,occlusion,depthTex;
 uniform float oversea;
 uniform vec4 focusLamp;
 uniform float occlWeight;
 uniform mat4 castMat,lightMat;
 uniform float eyeLight;
 // Face in head-local millimetres. The light is expressed in the same
// coordinate system, so the cheek boundary belongs to the head, not the lens.
vec4 paintCell(vec2 p, vec2 cell){
  return texture2D(face,cell+vec2(.25)+clamp(p,vec2(-106.),vec2(106.))*vec2(1.,-1.)/432.);
}
vec3 overInk(vec3 paper,vec4 pigment){
  return paper*(1.-pigment.a)+pigment.rgb;
}
float cut(float edge,float aa,float x){
  return smoothstep(edge-aa,edge+aa,x);
}
vec3 portrait(vec3 lightIn,vec3 viewIn){
  vec2 p=vec2(coord.x-.5,.5-coord.y)*vec2(274.,296.);
  float pixel=clamp(max(fwidth(p.x),fwidth(p.y)),.18,11.);
  float x=abs(p.x), y=p.y;
  vec2 l=lightIn.xy*inversesqrt(dot(lightIn.xy,lightIn.xy)+.0002);
  float farSide=-l.x*p.x;
  // The signed boundary bows along the cheekbone. It only traverses
  // the face at grazing light, with a small separate plane for the nose.
  float plane=74.+45.*min(0.,-l.y)-58.*smoothstep(.65,1.,l.y);
  plane+=14.*max(0.,-l.y)-.0041*(y-18.)*(y-18.);
  float shade=cut(plane,1.1+pixel*.56,farSide);
  shade=mix(shade,1.,.61*smoothstep(.695,1.,l.y));
  float loose=1.-smoothstep(-.02,.103,loc.z);
  float sway=loose*loose*(5.1*wind.x+1.9*sin(tick*2.87+sin(49.*loc.x+8.*loc.z)));
  vec2 fringeUV=vec2(loc.x*1000.+4.54*l.x-sway,-61.+.724*clamp(y-5.68,-48.,51.));
  float fringe=paintCell(fringeUV,vec2(.5,0.)).a;
  shade=max(shade,.73*fringe*(1.-smoothstep(17.,45.,y)));
  shade=max(shade,.87*(1.-smoothstep(.029,.061,-loc.y)));
  vec3 paper=mix(vec3(.907,.817,.733),vec3(.885,.644,.572),shade);
  float look=smoothstep(.28,.956,emotion.x);
  float happy=smoothstep(.1,.88,emotion.y);
  float shut=smoothstep(.06,.941,blink);
  vec2 cheek=(vec2(x,y)-vec2(55.,31.))/vec2(26.,12.);
  paper-=vec3(.0,.078,.049)*exp(-dot(cheek,cheek))*(.59+.56*happy-.27*look);
  float noseX=-1.03*l.x+1.05*viewIn.x;
  float noseMask=max(abs(p.x-noseX+(36.-y)*l.x*.28)-1.88+.285*abs(y-37.),abs(y-35.)-3.89);
  paper=mix(paper,vec3(.864,.456,.304),(.327+.117*abs(l.x))*(1.-cut(0.,.63+pixel*.51,noseMask)));
  float point=length((p-vec2(-noseX,34.))*vec2(.95,.76));
  paper=mix(paper,vec3(1.,.946,.832),(.48+.31*shade)*(1.-cut(1.38,.5+.65*pixel,point)));
  float visible=smoothstep(.031,.056,-loc.y);
  if(visible<.001)return paper;

  // Two eyes share a drawing frame. In an oblique view the far corner
  // foreshortens earlier, while the near iris remains within its lids.
  float side=p.x<0.?-1.:1.;
  vec2 centre=mix(vec2(39.1,8.1),vec2(39.6,9.1),silver);
  float oblique=smoothstep(.16,.96,abs(viewIn.x));
  float nearEye=smoothstep(-.4,.4,viewIn.x*side);
  float correction=mix(-1.1,1.72,nearEye)*oblique;
  float dx=x-centre.x-correction;
  float ext=clamp(dx/22.5,-1.,1.);
  float sq=ext*ext;
  float dy=y-centre.y;
  float tilt=mix(-1.36,.03,silver);
  float lo=9.42+silver*1.96;
  float hi=9.07+silver*2.06+gaze.y*1.74;
  float lower=(lo-1.9*happy)*(1.-.56*sq-.44*sq*sq)+tilt*ext;
  float upper=-hi*(1.-.624*sq-.376*sq*sq)+tilt*ext+look*(2.69-2.48*ext-.68*sq)+happy*1.62*(1.-sq);
  float closed=4.87-3.25*sq+tilt*ext;
  float arc=mix(upper,closed,shut);
  lower=mix(lower,closed,shut);
  float edge=min(min(dy-arc,lower-dy),22.45-abs(dx));
  float open=cut(.0,max(.32,pixel*.62),edge)*(1.-smoothstep(.89,.996,shut));
  vec2 eyePoint=vec2(p.x-side*correction,y);
  vec2 pupil=eyePoint-gaze*vec2(6.12,-4.43);
  pupil.x-=viewIn.x*oblique*.83;
  vec3 iris=paintCell(pupil,vec2(0.,.5)).rgb;
  // A brief reflected crescent under the pupil follows the moving iris.
  // The lash and eyelid still occlude it when the eyes are closed.
  if(eyeLight>.001){
    vec2 v=(vec2(abs(pupil.x),pupil.y)-centre+vec2(1.52,.357))/mix(vec2(11.12,10.68),vec2(12.22,12.96),silver);
    float rim=(1.-cut(.173,.086+.041*pixel,abs(length(v)-.719)))*smoothstep(.15,.82,v.y);
    vec3 tint=mix(vec3(.227,.914,.692),vec3(1.,.654,.218),silver);
    iris+=tint*(.135+.328*rim)*eyeLight*(1.-cut(.93,.19,length(v)));
  }
  // Short warm plane directly under the upper lash, with a bright lower sclera.
  iris*=mix(vec3(.795,.683,.738),vec3(.986,.965,.954),cut(4.4,1.35+.37*pixel,dy-arc));
  vec3 result=mix(paper,iris*mix(vec3(1.),vec3(.928,.859,.871),shade),open);
  float browLift=look*(5.29-6.37*ext)-1.73*happy-1.45*gaze.y+1.04*shut;
  vec2 brow=eyePoint;
  brow.y-=browLift*(1.-smoothstep(-18.,-8.,dy));
  vec4 line=paintCell(brow,vec2(0.,0.));
  float corner=smoothstep(-5.,4.,dy);
  line*=1.-corner*shut;
  result=overInk(result,line*(1.-smoothstep(29.,43.,y)));
  float inkArc=arc-(1.-shut)*smoothstep(.37,1.,ext)*(3.94*sq-6.14*max(0.,dx/22.5-1.));
  vec2 lash=vec2(eyePoint.x,centre.y+clamp(dy-inkArc,-18.,17.));
  vec4 brush=mix(paintCell(lash,vec2(.5,.5)),paintCell(lash,vec2(.5,0.)),smoothstep(.46,.995,shut));
  result=overInk(result,brush*(1.-smoothstep(9.,16.,abs(dy-arc))));
  // A small shift towards the visible cheek keeps the mouth from
  // cutting into the lip silhouette in profile.
  vec2 lips=vec2(p.x-viewIn.x*oblique*2.97,y+silver*1.69);
  // Sample the focused line only within its own row on the atlas.
  // Further down, the same cell contains the open smile.
  vec4 stern=paintCell(lips-vec2(0.,28.),vec2(.5,0.))*(1.-smoothstep(6.,13.,abs(lips.y-60.)));
  vec4 mouth=mix(paintCell(lips,vec2(0.,0.)),stern,look);
  mouth=mix(mouth,paintCell(lips,vec2(.5,0.)),happy);
  result=overInk(result,mouth*smoothstep(44.,50.,y)*(1.-smoothstep(76.,81.,y))*(1.-smoothstep(20.,31.,x)));
  return mix(paper,result,visible);
}
// Big shapes share one lighting direction. Narrow locks carry a dark plane
// at the overlap, rather than a separate specular streak on every cylinder.
vec3 hairInk(float tag,vec3 key,vec3 litNormal,float town,float rim){
  vec3 N=normalize(vec3(loc.x,loc.y-.014,loc.z+.009)+vec3(.0001));
  float a=dot(N,key);
  float fall=1.-smoothstep(-.22,.012,loc.z);
  float light=mix(a,dot(litNormal,sunVec)*.39+a*.27+.19,fall);
  bool bangs=abs(tag-1.285)<.002;
  float value=bangs?coord.x:cos(6.2831853*coord.x);
  float curl=abs(value);
  float width=max(.014,fwidth(light)*.5);
  float lit=cut(-.056,.037+width,light);
  vec3 paper=mix(vec3(.903,.779,.546),vec3(.815,.835,.873),silver);
  vec3 shade=mix(vec3(.809,.496,.294),vec3(.659,.678,.767),silver);
  // Uneven colour planes on overlapping locks, with a thin trailing
  // stroke on the turned edge. Keep a single, clean area at the roots.
  float ends=smoothstep(.27,.963,coord.y);
  float stroke=0., tint=0.;
  if(bangs){
    float side=sign(value);
    float ridges=clamp((.859-ink.g)*11.+.26*silver,-.1,1.);
    float spread=clamp(.89-.34*ends+.072*side+.055*sin(49.*ink.g+side),.31,.99);
    float slope=min(.15,fwidth(value)*.53);
    float split=cut(spread,.024+slope,curl);
    float seam=smoothstep(.864,.98,curl);
    float inked=smoothstep(.064,.58,coord.y);
    float under=1.-smoothstep(-.009,.023,loc.z);
    lit*=1.-inked*(.78*split+.117*seam)*(.74+.21*side);
    lit*=1.-.213*under;
    tint=.56*ridges+.28*value*value-.096;
    float hairline=abs(curl-.726-.14*(1.-ends)-.058*sin(8.*coord.y+ink.g*9.));
    stroke=inked*(1.-cut(.015,.008+slope,hairline))*(.66-.37*side);
  }else if(tag<1.27){
    float edge=cut(.796,.045+min(.11,fwidth(curl)*.49),curl);
    float back=1.-smoothstep(-.42,-.14,loc.z);
    float layer=clamp((.846-ink.g)*1.95-.095,0.,.7);
    lit=clamp(lit-.154*fall-.362*edge-.46*layer+.061*back,0.,1.);
    tint=clamp((.821-ink.g)*1.55,-.104,.53);
  }
  vec3 mass=mix(shade,paper,lit);
  mass+=min(.053,.041*a)-vec3(.061,.082,.094)*tint;
  mass-=vec3(.139,.176,.199)*stroke;
  // A few blue tips are painted on chosen locks in their undeformed space.
  // This keeps the white body of the hair stable in wind, turns and swimming.
  if(silver>.5&&tag<1.27){
    float blue=smoothstep(.096,.414,ink.b-ink.r);
    vec3 dye=mix(vec3(.168,.326,.608),vec3(.268,.583,.857),lit);
    mass=mix(mass,dye,blue);
  }
  // A broken ribbon of reflected sky follows the head, not the camera.
  float axis=loc.x+.124*loc.y;
  float stripe=loc.z-.096+.198*abs(axis)-.011*sin(axis*28.);
  float group=sin(axis*95.+1.49)+.57*cos(axis*205.)+.16*sin(axis*401.);
  float slash=.75+.38*cos(axis*539.+sin(axis*231.))+.16*cos(axis*827.);
  float radius=max(.0,.0021+.0018*group+.0011*slash);
  float line=abs(stripe-.0024*slash-.0017*group);
  float feather=1.-cut(radius,.00135+min(.009,.57*fwidth(stripe)),line);
  float gleam=feather*cut(.15,.329,group)*(1.-smoothstep(-.052,.007,loc.y));
  mass+=vec3(.128,.129,.136)*(gleam*.61+.125*exp(-62.*line))*lit;
  mass+=smoothstep(.71,.99,rim)*lit*vec3(.075,.082,.093);
  vec3 keyColor=mix(vec3(1.),mix(vec3(1.035,.954,.876),vec3(.991,.958,.966),silver),dusk);
  keyColor=mix(keyColor,vec3(.725,.794,.977),dark);
  keyColor=mix(keyColor,vec3(.901,.791,.905),doom*.67);
  vec3 color=mass*keyColor*mix(vec3(1.),vec3(.857,.887,.967),town*(1.-dark));
  color+=dark*smoothstep(.69,.967,rim)*mix(vec3(.114,.174,.327),vec3(.386,.059,.044),doom)*smoothstep(-.25,.52,light);
  return color;
}
 void main(){
  if(oversea>.5&&wp.z<.006)discard;
  float tag=kind.x;
  #ifdef CONTOUR
   if(kind.z<.055||(tag>.98&&tag<1.4&&kind.z<.41&&distance(cameraPosition,wp)>2.39))discard;
   vec3 k=mix(vec3(.105,.082,.102),ink*.36,.54);
   if(tag>.83&&tag<1.24)k=mix(k,ink*.51,.26);
   if(tag>2.6&&tag<3.3)k=vec3(.586,.288,.255);
   if(tag>1.65&&tag<2.4)k=vec3(.515,.256,.226);
   if(tag>.98&&tag<1.39)k=mix(vec3(.643,.324,.189),vec3(.307,.288,.453),silver);
   gl_FragColor=vec4(k*(1.-.167*dark),1.);return;
  #endif
  vec3 nn=normalize(norm);vec3 v=normalize(cameraPosition-wp);
  if(!gl_FrontFacing)nn=-nn;
  float rim=1.-max(0.,dot(nn,v));
  float d=dot(nn,sunVec);
  float light=smoothstep(-.217,-.144,d)*.72+.28*smoothstep(-.144,.96,d);
  
  vec3 base=ink;
  float faceShade=0.;
  if(tag>2.6&&tag<3.3){
    base=portrait(normalize(localKey),normalize(localEye));
    faceShade=1.;
  }
  vec3 shadow=mix(vec3(.672,.68,.794),vec3(.652,.647,.812),dusk);
  vec3 warm=mix(vec3(1.08,1.045,1.007),vec3(1.232,.926,.745),dusk);
  // The local map is drawn by the moving pair, the second one contains the town.
  float selfShade=0.,shadeTown=0.;
  if(occlWeight>.002){
    vec3 q=(castMat*vec4(wp+nn*.0064,1.)).xyz*.5+.5;
    vec2 res=1./vec2(textureSize(occlusion,0));
    if(all(lessThan(abs(q.xy-.5),vec2(.498)))){
     vec2 p=q.xy/res-.5,phase=fract(p),uv=(floor(p)+.5)*res;
     vec4 dz=vec4(texture2D(occlusion,uv).r,texture2D(occlusion,uv+vec2(res.x,0.)).r,
         texture2D(occlusion,uv+vec2(0.,res.y)).r, texture2D(occlusion,uv+res).r);
     vec4 m=smoothstep(vec4(.000242),vec4(.000695),vec4(q.z)-dz);
     selfShade=mix(mix(m.x,m.y,phase.x),mix(m.z,m.w,phase.x),phase.y)*occlWeight;
    }
    vec3 town=(lightMat*vec4(wp+nn*.117,1.)).xyz*.5+.5;
    if(all(lessThan(abs(town-.5),vec3(.49)))){
      vec2 r=vec2(.000138,.000069);
      vec4 depth=vec4(texture2D(depthTex,town.xy-r.xy).r,texture2D(depthTex,town.xy+r.xy).r,texture2D(depthTex,town.xy+vec2(r.y,-r.x)).r,texture2D(depthTex,town.xy+vec2(-r.y,r.x)).r);
      shadeTown=dot(vec4(.25),smoothstep(vec4(.00027),vec4(.0021),vec4(town.z)-depth));
    }
  }
  if(tag>9.66&&tag<12.5)selfShade*=tag<10.5?.26:.59;
  float cover=max(selfShade,shadeTown*.783)*(1.-.691*dark);
  float protect=tag>1.76&&tag<3.36?(.5+.28*faceShade):tag>.7&&tag<1.4?.39:.0;
  light*=1.-cover*(.61-.552*protect);
  vec3 color=base*mix(shadow,warm,light);
  color*=mix(vec3(1.),vec3(.864,.884,.926),cover*(1.-protect));
  if(tag>9.66&&tag<12.5){
   float a=coord.x*PI*2.;
   float seam=pow(.5+.5*sin(a*4.+loc.z*15.+sin(a*3.)),4.);
   float textureLine=sin(a*53.)*sin(loc.z*680.);
   float readable=1.-smoothstep(.00048,.003,fwidth(loc.z));
   color*=1.+.018*textureLine*readable-.054*seam;
   color+=base*.009*light*(1.-cover);
  }
  color=mix(color,base*(vec3(.458,.481,.732)+light*vec3(.353,.224,.114)),dark*(.84+faceShade*.06));
  color=mix(color,base*(vec3(.655,.409,.543)+light*vec3(.382,.202,.161)),doom*.71);
  if(tag>1.66&&tag<3.34)color*=vec3(.968,.962,.964);
  if(tag>.61&&tag<1.41)color*=vec3(.972,.974,.967);
  if(tag>3.55&&tag<4.35)color=mix(color,base,.84);
  vec3 border=mix(vec3(.97,.795,.395),vec3(1.,.32,.235),doom);
  float fresnel=smoothstep(.55,.897,rim);
  if(tag<3.42||tag>5.61)color+=border*fresnel*(.037+.218*smoothstep(-.55,.35,d))*(1.-faceShade*.76)*(1.-cover*.79);
  if(tag>4.6&&tag<5.4)color+=vec3(.159,.327,.294)*smoothstep(.14,.8,d);
  // Moon-side edges cool down after dusk and turn scarlet in the storm.
  float backlight=dot(nn,normalize(vec3(.13,1.,.371)));
  vec3 edge=mix(vec3(.482,.671,.986),vec3(1.,.278,.111),doom);
  color+=edge*dark*(.046+.321*fresnel)*smoothstep(-.049,.626,backlight)*(1.-faceShade*.77);
  if(tag>12.9&&tag<13.2){
    float comb=sin(723.*coord.x+11.*sin(coord.y*5.+loc.x*24.)+29.*loc.y);
    float sheen=.33*smoothstep(.69,.981,rim)*(.45+.55*max(d,.0));
    color+=vec3(1.,.53,.277)*(sheen+.012*comb*(1.-smoothstep(.001,.008,fwidth(coord.x))));
  }
  // A soft rim separates both silhouettes in the dark. Preserve their
  // individual palettes rather than tinting every fold crimson at night.
  vec3 aura=mix(vec3(.27,1.,.714),vec3(.56,.779,1.),silver);
  // Keep the source colours visible in red moonlight. Warm light belongs
  // mostly on the rim and top planes, with cool fill below the face.
  if(tag<.98||(tag>5.8&&tag<7.2)||(tag>9.66&&tag<12.5)){
     vec3 cool=base*mix(vec3(.62,.697,.844),vec3(.969,.967,1.039),.47+.42*light);
     cool*=1.-cover*.27;
     float fill=clamp(.754*doom+.235*dark+.221*dusk,0.,.894);
     color=mix(color,cool,fill*.829*(1.-fresnel*.58));
  }
  if(tag>.98&&tag<1.39){
     color=hairInk(tag,normalize(localKey),nn,shadeTown,rim);
  }
  if(tag>1.66&&tag<2.36){
     float band=cut(.0,.066,d);
     // One shadow under the jaw. No self-shadow acne from hair or fingers.
     if(loc.z>.418)band*=1.-smoothstep(.48,.493,loc.z-.22*loc.x);
     vec3 rose=mix(vec3(.899,.679,.599),vec3(.912,.806,.716),band);
     color=rose*mix(vec3(1.),vec3(.847,.797,.933),dark)*mix(vec3(1.),vec3(1.03,.88,.874),doom*.59);
  }
  if(tag>5.8&&tag<7.2){
     // Slanted compression folds, strongest at the knee and just above the cuff.
     float side=tag<6.5?-1.:1.;
     float x=loc.x*side,z=-loc.z;
     float front=1.-smoothstep(-.067,.024,loc.y);
     float bias=z+.941*x-.046*side+.013*sin(23.*x);
     float knee=1.-smoothstep(.001,.014,abs(bias-.377));
     float calf=1.-smoothstep(.002,.026,abs(z-.612-.927*x+.024*side));
     float high=1.-smoothstep(.0,.016,abs(bias-.344));
     float anchor=1.-smoothstep(.009,.08,abs(x+.011));
     color+=base*front*anchor*(.124*high-.183*knee-.124*calf);
  }
  if(tag>10.5&&tag<12.5){
     float z=-loc.z;
     float fold=z+.414*loc.x+.24*loc.y;
     float valley=1.-smoothstep(.002,.013,abs(fold-.379));
     float raised=1.-smoothstep(.006,.028,abs(fold-.401));
     color+=base*(.053*raised-.105*valley)*(1.-smoothstep(.025,.091,abs(loc.x)));
  }
  if(tag>2.6&&tag<3.3){
    vec3 key=mix(vec3(1.),vec3(1.,.941,.906),dusk);
    key=mix(key,vec3(.793,.815,.947),dark);
    key=mix(key,vec3(.938,.764,.797),doom*.86);
    color=base*key*mix(vec3(1.),vec3(.916,.923,.975),shadeTown*(1.-dark));
  }
  // The one-frame release light catches the hair and rim, without
  // washing out a brow or iris in the centre of the face.
  color+=spirit*(1.-.796*faceShade)*(.074+.248*fresnel)*(.24+.76*smoothstep(-.48,.53,nn.z))*aura*(.16+.59*base);
  if(tag>13.8&&tag<15.2){
     vec3 halfVec=normalize(sunVec+v+vec3(.00001));
     float glint=pow(max(0.,dot(nn,halfVec)),22.);
     float gem=step(14.6,tag);
     vec3 shine=mix(vec3(1.,.843,.534),vec3(.913,1.,1.),gem);
     color=mix(color,base,.34+.38*gem)+shine*(.34*glint+.10*fresnel+.061*gem);
  }
  if(strikeLight.w>.001){
    vec3 ray=strikeLight.xyz-wp;
    float rr=dot(ray,ray)+.001;
    float faced=max(.0,dot(nn,ray*inversesqrt(rr)));
    float roll=(.126+.44*faced+.42*fresnel)*strikeLight.w/(1.+1.64*rr);
    color+=strikeTint*roll*(.29+.664*base)*(1.-.64*faceShade);
  }
  if(tag>17.8&&tag<18.2){
    // Folds follow the bones. The membrane is thin enough for moonlight
    // to come through at the trailing edge, with a near-black upper arch.
    float u=coord.x,t=coord.y,fold=sin(3.14159*u);
    float ridge=sin(u*52.+sin(6.1*t+u*13.)*1.67);
    float thread=sin(u*143.-2.8*t+ridge*1.8);
    float mark=sin(317.*u+sin(91.*u+21.*t)*3.+3.5*sin(31.*t+thread));
    float fleck=sin(175.*t-87.*u+4.*thread+2.8*ridge);
    float stria=ridge*.36+thread*.31+sin(41.*t+25.*u)*.11+mark*.13+fleck*.09;
    float thin=smoothstep(.65,1.,t+.163*stria)*(.32+.68*fold);
    float through=smoothstep(.966,1.,t+.012*stria);
    vec3 wine=base*(.645+.17*light+.112*fold+.174*stria);
    color=mix(color,wine,.824)+vec3(.272,.047,.024)*thin;
    float ember=smoothstep(.21,.54,stria+.096*fleck)*smoothstep(.51,.94,t);
    float veins=.57*(1.-smoothstep(.006,.036,min(u,1.-u)))*smoothstep(.09,.61,t)*(.64+.36*ridge);
    color+=vec3(.73,.189,.097)*(through*.8+.51*ember)+vec3(.43,.061,.046)*(veins+fresnel*.33);
  }
  if(tag>18.8&&tag<19.2){
    color=mix(color,base,.71)+vec3(.19,.078,.054)*(.84+.16*cos(tick*12.+8.*loc.x));
  }
  if(tag>19.8&&tag<20.2){
    color=mix(color,base,.59)+vec3(.27,.04,.037)*fresnel*fresnel;
  }
  if(tag>16.8&&tag<17.2){
    float sweep=pow(max(0.,cos(loc.z*16.+tick*4.4)),22.);
    vec3 tint=mix(vec3(.427,1.,.674),vec3(.33,.87,1.),silver);
    color=mix(color,base,.76)+tint*base*(.08+.17*sweep+.31*weapon.x+.13*fresnel)+vec3(1.,.77,.28)*weapon.y*.17;
  }
  if(focusLamp.w>.001){
     vec3 L=focusLamp.xyz-wp;
     float rr=dot(L,L);
     float k=max(.15,dot(nn,normalize(L+vec3(0.,0.,.0002))));
     vec3 lightInk=mix(vec3(1.,.494,.063),vec3(.169,.593,1.),silver);
     float energy=focusLamp.w*(.344*k+.117)/(1.+108.*rr);
     color+=lightInk*(.47+.53*base)*energy;
  }
  color+=flash*vec3(.45,.172,.29);
  gl_FragColor=vec4(color,1.);
 }`;
  return {
    u: i,
    ink: new s.ShaderMaterial({
      uniforms: i,
      vertexShader: r,
      fragmentShader: n,
      side: s.DoubleSide,
    }),
    edge: new s.ShaderMaterial({
      uniforms: i,
      vertexShader: r,
      fragmentShader: n,
      defines: { CONTOUR: 1 },
      side: s.BackSide,
    }),
  };
}

export {
  Q as Ink,
  T as V,
  I as clamp,
  V as cubic,
  G as family,
  Y as fill,
  R as mix,
  _ as paint,
  H as pigments,
  k as rgb,
  X as shade,
  W as smooth,
  q as tau,
};
