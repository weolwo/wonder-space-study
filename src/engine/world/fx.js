function M(t, e, s, r) {
  let o = new t.DepthTexture(4, 4);
  const n = new t.WebGLRenderTarget(4, 4, {
      depthTexture: o,
      depthBuffer: !0,
      samples: s || !matchMedia('(pointer:coarse)').matches ? 4 : 0,
    }),
    h = {
      ...r,
      img: { value: n.texture },
      zbuf: { value: o },
      texel: { value: new t.Vector2(0.001, 0.001) },
      key: { value: new t.Vector3() },
    },
    d = new t.Scene(),
    m = new t.OrthographicCamera(-1, 1, 1, -1, 0, 2);
  let f = new t.ShaderMaterial({
    uniforms: h,
    depthTest: !1,
    depthWrite: !1,
    vertexShader: `
 varying vec2 v;
 void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
 `,
    fragmentShader: `
 uniform sampler2D img,zbuf;uniform float tick,dark,dusk,doom,flash;
 uniform vec2 texel;uniform vec3 key;
 varying vec2 v;
 float depth(vec2 p){return .097/(1.00000746-.999999*texture2D(zbuf,p).r);}
 float clip(float a){return clamp(a,0.,1.);}
 void main(){
   vec3 center=texture2D(img,v).rgb;
   float z=depth(v);
   float rad=texel.y;
   float blur=1.-smoothstep(.18,.54,z);
   float scale=clamp(.91/z,.0022,.013);
   vec2 one=vec2(texel.x/texel.y,1.);
   vec3 bright=vec3(0.);
   float edge=0.;
   vec2 dir=vec2(.76,.65);
   mat2 spiral=mat2(-.737,.675,-.675,-.737);
   vec3 closeColor=vec3(0.);
   float occ=0.;
   for(int i=0;i<14;i++){
     float d=(float(i)+.49)/14.;
     vec2 dx=dir*one;
     float tap=depth(v+dx*max(.0007,d*scale));
     float a=(z-tap)/(z*.097+.033);
     occ+=smoothstep(.025,.18,a)*(1.-smoothstep(.47,1.3,a));
     vec3 b=texture2D(img,v+dx*(.0007+d*d*.017)).rgb;
     float lum=dot(b,vec3(.29,.592,.118));
     bright+=b*smoothstep(.625,.99,lum)+dark*smoothstep(.83,1.,b.r)*vec3(.68,.32,.12);
     if(blur>.001)closeColor+=texture2D(img,v+dx*.007*sqrt(d)*blur).rgb;
     if(i<4)edge+=smoothstep(.029,.056,abs(z-depth(v+dx*rad*1.21))/(z+.1));
     dir=spiral*dir;
   }
   center=mix(center,closeColor/14.,blur*.94);
   center*=1.-(.335*occ/14.+.021*min(edge,2.))*(1.-smoothstep(135.,550.,z))*(1.-blur);
   center+=bright*(.129+dark*.159)/14.;
   float vig=dot(v-.5,v-.5);
   if(doom>.1){
    float drops=0.;
    for(int j=0;j<3;j++){
      float k=float(j)+1.;
      vec2 rain=vec2((v.x-.092*v.y)*445.,v.y*6.7+tick*(4.1+k*.9))*k;
      vec2 id=floor(rain);
      float hsh=fract(514.389*fract(29.17*fract(dot(id,vec2(.06711056,.00583715)))));
      vec2 u=fract(rain);
      drops+=(1.-smoothstep(.08,.37,abs(u.x-.53)))*smoothstep(.0,.22,u.y)*(1.-smoothstep(.21,.9,u.y))*smoothstep(.964,.998,hsh);
    }
    center+=vec3(.382,.446,.714)*drops*doom*(.126+flash*.7);
   }
   center=mix(center,(center-.43)*1.068+.43,.8-.4*dark);
   float sun=distance((v-key.xy)/one,vec2(0.));
   float shine=key.z*(1.-dark);
   center+=vec3(1.,.811,.52)*shine*.116*exp(-sun*3.75);
   vec2 axis=key.xy-.5;
   vec2 q=(v-.5)/one;
   float g=length(q+axis/one*.49);
   float h=length(q+axis/one*.82);
   center+=shine*(vec3(.02,.043,.032)*smoothstep(.086,.069,g)+vec3(.041,.031,.061)*smoothstep(.027,.019,h));
   center*=1.-.23*vig;
   gl_FragColor=vec4(center,1.);
 }
 `
      .replace('smoothstep(.086,.069,g)', '(1.-smoothstep(.069,.086,g))')
      .replace('smoothstep(.027,.019,h)', '(1.-smoothstep(.019,.027,h))'),
  });
  return (
    d.add(new t.Mesh(new t.PlaneGeometry(2, 2), f)),
    function (u, v) {
      const a = e.userData.pane,
        i = a?.width || e.domElement.width,
        c = a?.height || e.domElement.height;
      (n.setSize(i, c), h.texel.value.set(1 / i, 1 / c));
      let l = new t.Vector3(-0.48, 0.92, 0.48)
          .lerp(new t.Vector3(-0.61, 0.99, 0.175), r.dusk.value)
          .applyQuaternion(v.quaternion.clone().invert()),
        x = l.z < -0.1;
      (l.applyMatrix4(v.projectionMatrix),
        h.key.value.set(
          0.5 * l.x + 0.5,
          0.5 * l.y + 0.5,
          x ? Math.min(1, Math.max(0, (1.37 - Math.max(Math.abs(l.x), Math.abs(l.y))) * 2.5)) : 0
        ),
        e.setRenderTarget(n),
        e.render(u, v),
        e.setRenderTarget(null),
        a && (e.setViewport(a.x, a.y, i, c), e.setScissor(a.x, a.y, i, c), e.setScissorTest(!0)),
        e.render(d, m),
        a && (e.setScissorTest(!1), e.setViewport(0, 0, e.domElement.width, e.domElement.height)));
    }
  );
}

export { M as develop };
