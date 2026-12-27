function E(o, e, t) {
  const { T: h } = o,
    r = [],
    V = [],
    P = [],
    U = [],
    F = [],
    j = [],
    y = [
      [0.004, 0.201],
      [0.207, 0.456],
      [0.468, 0.795],
      [0.808, 0.994],
    ],
    _ = `
 attribute vec4 extra;
 attribute vec2 baseUV;
 attribute vec3 cluster;
 uniform float tick;
 uniform vec3 rightV;
 varying vec3 pos,N;varying vec4 tint;varying vec2 UV;
 void main(){
  vec3 across=rightV;
  vec3 toward=vec3(-across.y,across.x,0.);
  UV=baseUV;
  float u=extra.x;
  float slope=clamp(.3+.53*abs(cameraPosition.z-position.z)/max(.002,distance(position,cameraPosition)),0.,.83);
  pos=position+across*(uv.x-.5)*extra.y;
  pos+=toward*((1.-pow(abs(uv.x-.5)*2.,2.))*.076*extra.y+.18*extra.x*(smoothstep(.27,.93,uv.y)-.4));
  pos.z+=extra.x*uv.y;
  pos+=vec3(across.xy,0.)*uv.y*uv.y*.012*extra.x*sin(tick*1.51+position.y*.49+position.x*.11+uv.y*2.);
  tint=vec4(extra.z,extra.w,uv.y,cluster.x);
  N=vec3(0.,0.,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
 }`,
    L = `
 uniform vec3 trailLook;
 uniform float trailOn;
 void main(){
  if(oversea>.5&&pos.z<0.)discard;
  float d=length(pos-cameraPosition);
  vec4 t=texture2D(wood,UV);
  if(t.a<.48)discard;
  if(tint.w>.5&&tint.z<.304)discard;
  if(trailOn>.5&&oversea<.5){
    vec3 v=trailLook-cameraPosition;
    float k=dot(pos-cameraPosition,v)/dot(v,v);
    vec3 axis=cameraPosition+v*k;
    if(k>=0.&&k<1.013&&distance(pos,axis)<mix(.74,1.34,k))discard;
    if(k>=0.&&k<.96&&d<2.48)discard;
  }
  if(d<1.13&&oversea<.5){
    float noise=fract(52.982*fract(dot(gl_FragCoord.xy, vec2(.067111,.005838))));
    if(noise>smoothstep(.42,1.13,d))discard;
  }
  vec3 b=t.rgb*mix(vec3(.71,.97,.936),vec3(1.05,1.071,.79),tint.x);
  b=vec3(b.r*.91,b.g,b.b*.988);
  float low=clamp(.44+tint.z*.633,0.,1.);
  b*=low*(.82+.277*tint.y);
  float sh=shadowAt(pos,vec3(0.,0.,1.));
  float brightness=.41*sh+.546;
  vec3 color=lightColor(b,.893,brightness);
  color+=vec3(.074,.096,.117)*(1.-dark);
  color+=vec3(.15,.048,.021)*doom*tint.z;
  gl_FragColor=vec4(atmosphere(color,pos),1.);
 }`;
  function A(a, i, c, w, v, x, g, b, l) {
    let f = r.length / 3,
      m = t() > 0.5,
      p = 4,
      s = 4;
    for (let n = 0; n <= p; n++)
      for (let u = 0; u <= s; u++) {
        let M = u / s,
          O = n / p;
        if (
          (r.push(a, i, c),
          V.push(w, x, g, b),
          P.push(M, O),
          U.push(y[v][0] + (y[v][1] - y[v][0]) * (m ? 1 - M : M), 0.006 + 0.99 * O),
          j.push(l, 0.5, 0),
          n * u)
        ) {
          let d = f + n * (s + 1) + u;
          F.push(d - s - 2, d - s - 1, d, d, d - 1, d - s - 2);
        }
      }
  }
  for (let [a, i, c, w, v] of e) {
    (Math.abs(a) < 23.8 && i >= 36 && i < 46 && (c = 2.35),
      Math.abs(a) < 25.2 && i >= 46 && i < 51 && (c = 2.35));
    const x = v ? (t() > 0.38 ? 0 : 3) : 1 + Math.floor(t() * 2),
      g = v ? 0.54 : 0.893,
      b = Math.abs(a) < 72 && i < 92;
    let l = w * (0.944 + 0.176 * t());
    b && Math.abs(a) < 23.5 && (l = Math.min(l, 7.64));
    const f = l * g * (0.872 + 0.131 * t()),
      m = t(),
      p = 0.25 + 0.72 * t();
    if ((A(a, i, c - 0.011, l, x, f, m, p, 0), !v && b))
      for (let s = 0; s < 2; s++) {
        let n = t() * 0.82 + Math.PI * s + a * 0.5;
        A(
          a + 0.191 * f * Math.sin(n),
          i + f * 0.179 * Math.cos(n),
          c + l * 0.183,
          l * (0.581 + 0.17 * t()),
          x,
          f * 0.69,
          m,
          p * 0.839 + 0.098 * t(),
          1
        );
      }
  }
  let C = o.raw(r, null, F);
  for (let [a, i, c] of [
    ['extra', V, 4],
    ['baseUV', U, 2],
    ['cluster', j, 3],
    ['uv', P, 2],
  ])
    C.setAttribute(a, new h.Float32BufferAttribute(i, c));
  const k = o.add(C, o.mat(L, _));
  ((k.renderOrder = -1), (k.name = '海港榆树林'), k.layers.enable(4));
}

export { E as foliage };
