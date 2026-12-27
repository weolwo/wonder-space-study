const f = `
attribute vec4 pig;
varying vec3 pos,N;
varying vec4 tint;
varying vec2 UV;
uniform float tick;
void main(){
 pos=(modelMatrix*vec4(position,1.)).xyz;N=mat3(modelMatrix)*normal;
 tint=pig;UV=uv;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,
  m = `
uniform sampler2D baseSky,warmSky,badSky,wood,mirTex,noiseTex,depthTex,valleyDepth,stoneTex;
uniform float tick,dusk,dark,doom,breakage,flash,oversea;
uniform vec3 sunVec,campos,rightV;
uniform mat4 mirrorMat,lightMat,valleyMat;
varying vec3 pos,N;
varying vec4 tint;
varying vec2 UV;
const float pi=3.14159265;
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
float n(vec2 uv){return texture2D(noiseTex,(uv+.5)/256.).r;}
float fractal(vec2 uv){return .535*n(uv)+.265*n(uv*2.13)+.129*n(uv*4.33)+.071*n(uv*8.56);}
vec3 airColor(){
 vec3 c=mix(vec3(.707,.893,.992),vec3(1.,.739,.571),dusk);
 c=mix(c,vec3(.301,.282,.463),dark);
 return mix(c,vec3(.444,.207,.299),doom);
}
vec3 atmosphere(vec3 col,vec3 p){
 // The eye and its reflection must share the same atmosphere, including during climbs.
 float h=max(p.z,0.);
 float d=max(0.,length(cameraPosition-p)-17.);
 float lift=smoothstep(55.,205.,abs(cameraPosition.z));
 float slope=smoothstep(12.,367.,h);
 float dens=(.000658+.000147*dusk+.000094*doom)*(1.-.43*lift);
 float alpha=1.-exp(-d*dens*mix(1.,.525,slope));
 float farBank=smoothstep(988.,3420.,d);
 vec3 m=mix(vec3(.324,.632,.893),vec3(.646,.421,.554),dusk);
 m=mix(m,mix(vec3(.143,.175,.349),vec3(.156,.153,.321),doom),dark);
 vec3 haze=mix(airColor(),m,smoothstep(33.,562.,h)*.72+farBank*.14);
 float mist=(.052-.037*lift)*exp(-h/28.)*smoothstep(74.,411.,d);
 float veil=mix(.958,1.03,farBank)*alpha + mist;
 return mix(col,haze,sat(veil))+flash*vec3(.52,.24,.22);
}
vec3 moonDir(){return normalize(vec3(.13,1.,.371));}
vec3 sunDir(){return normalize(mix(vec3(-.48,.92,.48),vec3(-.61,.99,.175),dusk));}
// Receiver-plane PCF. Compare each depth texel to the point on the same receiver
// plane directly under that texel, then interpolate weights in continuous texel space.
float shadowAt(vec3 p,vec3 norm){
 bool valley=p.y< -906.;
 mat4 sunSpace=valley?valleyMat:lightMat;
 vec3 q=(sunSpace*vec4(p+norm*.018,1.)).xyz*.5+.5;
 vec3 dx=dFdx(q),dy=dFdy(q);
 float det=dx.x*dy.y-dy.x*dx.y;
 vec2 slope=vec2(dx.z*dy.y-dy.z*dx.y,dx.x*dy.z-dy.x*dx.z);
 slope*=sign(det)/max(1.e-15,abs(det));
 slope=clamp(slope,vec2(-4.),vec2(4.));
 if(max(abs(q.x-.5),abs(q.y-.5))>.499)return 1.;
 vec2 res=vec2(textureSize(depthTex,0));
 vec2 pixel=q.xy*res;
 ivec2 center=ivec2(floor(pixel));
 vec2 origin=vec2(center)+.5-pixel;
 float sum=0.,w=0.;
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
   ivec2 shift=ivec2(x,y);
   ivec2 key=center+shift;
   vec2 offset=origin+vec2(shift);
   vec2 radial=max(vec2(.0),vec2(1.55)-abs(offset));
   float weight=radial.x*radial.y;
   float z=valley?texelFetch(valleyDepth,key,0).x:texelFetch(depthTex,key,0).x;
   float bias=dot(slope,offset/res);
   float gap=z-q.z-clamp(bias,-.00073,.00073);
   sum+=smoothstep(-.000049,-.000006,gap)*weight;
   w+=weight;
 }
 return sum/max(w,.001);
}
vec3 lightColor(vec3 src,float nd,float sh){
 float diff=smoothstep(-.057,.21,nd)*.39+.61*max(nd,0.);
 vec3 shadow=mix(vec3(.59,.695,.825),vec3(.53,.447,.566),dusk);
 vec3 front=mix(vec3(1.19,1.125,1.01),vec3(1.35,.874,.58),dusk);
 vec3 c=mix(shadow,front,sh*diff);
 vec3 twilight=vec3(.244,.254,.405)+vec3(.36,.167,.138)*sh*diff;
 vec3 storm=vec3(.199,.162,.301)+vec3(.479,.121,.143)*sh*diff;
 c=mix(c,mix(twilight,storm,doom),dark);
 return src*c;
}
`,
  d = `
float arc(vec2 uv,float d,float k,float shift){
 float x=uv.x+shift;float y=uv.y;
 float q=.4*x+.018*sin(x*14.)+.105*(n(vec2(x*6.,9.+k))-.5);
 q+=.05*(n(vec2(x*22.,k))-.5)+.021*(n(vec2(x*68.,6.+k))-.5)+.008*(n(vec2(x*187.,6.+k))-.5);
 return abs(y-q)*6.;
}
// Three local directional charts with hidden meridians plus a tangent-space cirrus layer.
// No mirrored UVs or discontinuous coordinates contribute at ±pi or the pole.
vec4 paintedDome(vec3 v,float el,float center,float span,float alt,float seed,float crop){
 vec2 f=vec2(sin(center),cos(center));
 float a=atan(dot(v.xy,vec2(f.y,-f.x)),dot(v.xy,f));
 float width=abs(a)/span;
 float weight=1.-smoothstep(.628,.984,width);
 float zen=sat((el+.005)/alt);
 float wind=.007*sin(seed+a*6.+el*4.+tick*.021)+.004*sin(a*15.-el*5.+seed);
 float u=.5+crop*(a/span)+wind*(1.-sat(width))+.0038*sin(tick*.048+seed);
 u+=seed>4.?.044:(seed>2.?-.031:.0);
 float vv=zen+.027*sin(3.*a+seed+.03*tick)*zen*(1.-zen)*3.7;
 vec2 uv=clamp(vec2(u,.006+.988*vv),.003,.997);
 vec3 day=texture2D(baseSky,uv).rgb;
 vec3 eve=texture2D(warmSky,uv).rgb;
 vec3 clouds=texture2D(badSky,uv).rgb;
 // Warm the sunlit contours first, then the shadow sides. No grey wash midway.
 float dayPop=smoothstep(.44,.91,day.r);
 float fire=smoothstep(.41,.87,eve.r);
 float t=sat(dusk+(fire-.44)*.547*dusk*(1.-dusk));
 day+=vec3(.086,.015,-.087)*dayPop*dusk*(1.-dusk)*3.53;
 vec3 color=mix(day,eve,t);
 float greenLeak=max(0.,color.g-.48*color.b-.52*color.r);
 color+=greenLeak*t*(1.-t)*vec3(1.43,-1.43,.19);
 color=mix(color,vec3(.037,.106,.236)+vec3(.297,.23,.318)*eve*eve,dark);
 float hot=smoothstep(.317,.722,clouds.r);
 clouds=clouds*vec3(.864,.961,1.041)+vec3(.002,.018,.05);
 clouds+=vec3(.132,.065,.028)*hot;
 color=mix(color,clouds,doom);
 vec3 top=mix(vec3(.041,.281,.682),vec3(.167,.186,.43),dusk);
 top=mix(top,mix(vec3(.029,.067,.171),vec3(.071,.046,.148),doom),dark);
 color=mix(color,top,smoothstep(.721,1.,zen));
 float vivid=smoothstep(.203,.956,color.r);
 weight*=.786+.443*vivid;
 return vec4(color,1.)*weight;
}
float starLayer(vec3 v){
 vec3 p=v*117.;vec3 c=floor(p);
 float x=fract(sin(dot(c,vec3(132.16,45.12,71.7)))*42412.16);
 return step(.978,x)*(1.-smoothstep(.061,.151,length(fract(p)-.5)))*(.69+.29*sin(tick*1.58+33.*x));
}
vec3 heavens(vec3 v){
 float ax=atan(v.x,v.y), el=asin(clamp(v.z,-1.,1.));
 vec4 c0=paintedDome(v,el,.268,1.315,.841,0.,.49);
 vec4 c1=paintedDome(v,el,2.486,1.403,.728,2.48,.353);
 vec4 c2=paintedDome(v,el,-1.726,1.351,.858,5.31,.338);
 vec4 stitched=c0+c1+c2;
 vec3 c=stitched.rgb/max(.0001,stitched.w);
 // Filaments above the highest clouds. Sampling by tangent position keeps a continuous zenith.
 vec2 head=v.xy/max(.29,v.z);
 vec2 streak=mat2(.85,.5268,-.5268,.85)*head*vec2(1.5,6.7)+vec2(tick*.012,12.07);
 float span=fractal(streak*.62+4.52);
 float erode=fractal(streak*.84+vec2(0.,5.7*span));
 float ribbon=smoothstep(.575,.755,.52*span+.48*erode);
 vec3 vapor=mix(vec3(.79,.913,.988),vec3(.998,.694,.663),dusk);
 vapor=mix(vapor,mix(vec3(.312,.321,.518),vec3(.295,.211,.381),doom),dark);
 c=mix(c,vapor,smoothstep(.421,.907,el)*(.205*ribbon+.029*span));
 float sugar=length(v-sunDir());
 c+=vec3(1.,.883,.603)*(1.-dark)*(1.29*exp(-sq(sugar/.033))+.59*exp(-sugar*6.)+.131*exp(-sugar*2.));
 if(dark>.01){
  float stars=starLayer(v);
  c+=stars*dark*.73*smoothstep(0.,.56,el);
  vec3 av=v-moonDir();
  float r=.078+.085*doom;
  float md=length(av)/r;
  vec2 orb=av.xz/r;
  float l=fractal(4.39*orb+4.)*.5+fractal(14.*orb)*.32+n(55.*orb)*.18;
  float basin=length((orb-vec2(-.13,.17))*vec2(1.07,.85));
  float rocks=.31*fractal(orb*2.93+vec2(12.7,3.18))+.52*l+.17*fractal(orb*9.21+vec2(.39,7.31));
  float scar=.147*smoothstep(.52,.948,basin);
  float mare=smoothstep(.289,.708,rocks+scar-.032);
  float grain=fractal(orb*32.+5.)-.493;
  float ejecta=1.-smoothstep(.006,.051,abs(mare-.478));
  vec3 ivory=vec3(.967,.888,.734)*(.724+.273*mare+grain*.237);
  vec3 crimson=mix(vec3(.475,.049,.141),vec3(.861,.107,.171),mare)+grain*vec3(.256,.063,.069);
  crimson*=vec3(.97,.89,1.047);
  crimson+=vec3(.101,.027,.012)*ejecta;
  vec3 disk=mix(ivory,crimson,doom);
  float limb=.108*smoothstep(.53,.98,md)+.58*smoothstep(.901,1.,md);
  disk+=mix(vec3(.237,.221,.169),vec3(.862,.184,.031),doom)*limb;
  c+=dark*mix(vec3(.156,.179,.263),vec3(.871,.074,.041),doom)*(.564*exp(-md*.871)+.25*exp(-abs(md-1.)*6.2));
  c=mix(c,disk,dark*(1.-smoothstep(.989,1.009,md)));
  if(breakage>.001){
   vec2 f=vec2(ax+.032,el-.537);
   float p=arc(f,0.,1.,0.);
   float b=arc(vec2(f.x*.69+.02,-.75*f.y+.013),0.,5.,0.);
   float m=arc(vec2(f.y-.025,.71*f.x),0.,7.,0.);
   float t=smoothstep(0.,.6,breakage);
   float arcVis=1.-smoothstep(breakage*.83-.12,breakage*.83+.005,length(f*vec2(1.,.6)));
   float rib=min(p,min(b*2.65+.18*length(f),m*3.5+.32*length(f)));
   float rim=.088*(.5+fractal(f*37.))*t;
   c+=vec3(1.,.085,.04)*arcVis*(.82*exp(-rib*3.2)+1.6*exp(-abs(rib-rim)*70.));
   c+=vec3(.63,.33,.24)*arcVis*exp(-abs(rib-rim)*105.);
   c=mix(c,vec3(.063,.002,.04)+vec3(.66,.043,.104)*pow(n(f*46.+tick*.252),4.),arcVis*(1.-smoothstep(rim*.42,rim*.9+.001,rib)));
  }
 }
 c=mix(airColor(),c,smoothstep(-.019,.088,el));
 return c+vec3(.98,.61,.55)*flash;
}
void main(){gl_FragColor=vec4(heavens(normalize(pos-cameraPosition)),1.);}
`,
  x = `
uniform sampler2D groveShade;

uniform sampler2D wetMap;
uniform mat4 wetMat;
uniform float wetLevel;
float rune(vec2 b){
 vec3 v=fract(vec3(b.xyx)*vec3(.1031,.1030,.0973));
 v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);
}
float stroke(float d,float w,float aa){
 return 1.-smoothstep(max(.0,w-aa*.68),w+aa*.68,d);
}
vec3 mineral(vec2 p,float g,vec3 c,float metric){
 vec2 u=p+vec2(.011*(n(p*3.)-.5),.008*(n(p*3.7)-.5));
 u.x+=.5*mod(floor(u.y),2.);
 vec2 iu=floor(u);
 float level=rune(iu);
 vec2 h=fract(u),f=abs(h-.5);
 float d=min(.5-f.x,(.5-f.y)*metric);
 float bevel=min(d,.72*(.986-f.x-f.y));
 float joint=.008+.008*n(u*16.);
 float aa=clamp(max(fwidth(p.x),fwidth(p.y))*.51,.001,.12);
 float hair=stroke(bevel,joint,aa);
 float top=smoothstep(.002,.035,bevel)*(1.-smoothstep(.037,.064,bevel));
 top*=1.-smoothstep(.02,.076,aa);
 float faint=.071*(fractal(p*.54)-.5)+.053*(n(p*4.11)-.5)+.057*(n(p*22.)-.5);
 vec3 cu=c*(1.+.122*(level-.47))+faint;
 cu+=vec3(.076,.039,-.004)*(rune(iu+34.)-.48);
 cu+=top*sign(.99-h.x-h.y)*.054;
 return mix(cu,c*vec3(.62,.626,.684),hair*.84);
}
vec3 plaster(vec3 p,vec3 N,vec3 b,float kind){
 float dist=distance(cameraPosition,p);
 float up=abs(N.z);
 bool vertical=up<.32;
 vec2 uv=abs(N.x)>.65?p.yz:p.xz;
 float noise=fractal(uv*.66)-.5;
 if(kind==11.&&up>.97){
   bool bridge=abs(p.x)<21.13&&abs(p.y-16.)<4.26&&p.z>8.;
   vec2 s=bridge?p.xy-vec2(0.,16.):p.yx;
   float row=abs(s.y);
   if(!bridge)row=abs(p.x)-19.;
   vec3 stone=mix(vec3(.787,.697,.58),vec3(.656,.597,.577),bridge?.77:.18);
   bool border=bridge?(row>2.89):(row<1.03);
   if(border)stone*=vec3(.73,.734,.765);
   vec2 grid=border?s.yx*vec2(1.8,2.42):s.xy*(bridge?vec2(1.33,2.25):vec2(2.20,3.9));
   b=mineral(grid,noise,stone,.69);
   b*=.916+.112*fractal(p.xy*.081)+.061*n(p.xy*4.);
   float z=bridge?2.864:1.04;
   if(bridge||row<2.){
      float dist=abs(row-z);
      float band=stroke(dist,.085,fwidth(row));
      b=mix(b,vec3(.372,.315,.305),band*.85);
      b=mix(b,vec3(.861,.726,.491),stroke(abs(dist-.047),.012,fwidth(row))*.79);
      float em=abs(fract(s.x*.68)-.5)*1.29+dist;
      b=mix(b,vec3(.956,.761,.42),stroke(em,.081,fwidth(s.x)));
   }
   if(bridge){
    float ring=length(p.xy-vec2(0.,16.));
    float a=atan(p.y-16.,p.x);
    float d=abs(sin(4.*a));
    float sigil=stroke(abs(ring-1.81),.094,fwidth(ring))+.82*stroke(abs(ring-1.569),.022,fwidth(ring));
    sigil+=.66*stroke(abs(ring*(1.+3.*d)-1.468),.083,fwidth(ring)*1.8);
    float fill=(1.-smoothstep(1.323,1.38,ring*(1.+3.3*d)));
    b=mix(b,vec3(.427,.395,.39),sigil*.72);
    b=mix(b,vec3(.952,.787,.495),stroke(abs(ring-1.815),.038,fwidth(ring))+.48*fill);
   }
   return mix(b,stone,smoothstep(47.,125.,dist));
 }
 if(kind==15.){
   float lip=abs(fract((abs(p.x)-20.72)/.56)-.116);
   b*=.857+.121*fractal(p.xy*.9);
   if(up>.8)b+=.112*stroke(lip,.035,fwidth(p.x));
   else b=mineral(vec2(p.y*1.65,p.z/.336),noise,b,.74);
 }
 if(kind==14.||kind==16.){
  b*=.903+.185*fractal(uv*.33)+.049*(n(uv*19.)-.5);
  float water=exp(-abs(p.z-2.8)*2.);
  b*=1.-.135*water*(.42+.58*n(uv*4.3));
  float age=smoothstep(.41,.76,fractal(uv*.46));
  b=mix(b,mineral(uv*vec2(1.89,3.62),noise,b,.64),kind==16.?.64:.66*age+.12);
 }
 if(kind==13.&&up<.98){
  float u=abs(N.y)>abs(N.x)?p.x:p.y;
  float z=p.z*4.61;
  float t=fract(z);
  float wave=fract(u*3.59+.5*mod(floor(z),2.));
  float w=abs(wave-.5)*2.;
  float tile=fract(z-w*w*.103);
  float wash=.183*(rune(vec2(floor(z),floor(u*3.59+.5*mod(floor(z),2.))))-.5);
  b*=.88+wash+.078*(1.-w)+.149*smoothstep(.15,.2,tile)-.087*stroke(1.-w,.119,fwidth(u));
  b+=.091*stroke(abs(tile-.136),.033,fwidth(z));
 }
 if(vertical&&kind==0.&&b.r>b.g&&b.g>.55&&b.b>.39&&p.z<11.){
   b=mix(b,mineral(uv*vec2(1.34,2.51),noise,b,.67),.73);
 }
 return b;
}
vec3 lacquer(vec3 base){
  float a=length(pos.xy-vec2(0.,16.));
  float wet=dark*.29+doom*.519+dusk*.071;
  if(wetLevel>.0&&abs(pos.z-wetLevel)<.067){
   vec4 r=wetMat*vec4(pos,1.);
   vec2 uv=r.xy/r.w*.5+.5;
   vec2 grain=texture2D(noiseTex,pos.xy*.117).rg-.5;
   float pools=fractal(pos.xy*.756);
   vec2 refracted=uv+grain*.009+vec2(.0025,.027)*(pools-.5);
   vec3 view=texture2D(wetMap,refracted).rgb;
   float refl=smoothstep(.189,.58,pools)*(.58+.39*pow(1.-normalize(cameraPosition-pos).z,2.));
   base=mix(base,base*.55+view*.821,refl*wet);
  }
  float pool=mod(abs(pos.x)+3.86,11.51)-5.75;
  if(abs(pos.y-16.)<4.2&&abs(pos.x)<21.){
   float dx=abs(abs(pos.y-16.)-4.);
   base+=vec3(.437,.221,.068)*(.66*dusk+.74*dark)*exp(-.27*(pool*pool+dx*dx));
  }
  return base;
}

uniform sampler2D castMap;
uniform mat4 castMat;
uniform float castOn;
uniform vec3 steps[4];
vec3 footfall(vec3 p,vec3 normal,float direct){
 if(castOn<.5)return vec3(1.);
 vec3 q=(castMat*vec4(p+normal*.004,1.)).xyz*.5+.5;
 if(max(abs(q.x-.5),abs(q.y-.5))>.499)return vec3(1.);
 float pad=1./float(textureSize(castMap,0).x);
 float shade=0.;
 for(int j=0;j<8;j++){
   float a=float(j)*2.39997;
   float spread=pad*(.73+.33*float(j));
   vec2 coord=q.xy+vec2(cos(a),sin(a))*spread;
   float diff=q.z-texture2D(castMap,coord).r;
   shade+=smoothstep(.00013,.00054,diff)*.125;
 }
 float contact=0.;
 for(int i=0;i<4;i++){
  vec3 d=p-steps[i];float h=dot(d.xy,d.xy)+d.z*d.z*1.23;
  contact+=.43*exp(-h*54.)+.207*exp(-h*13.);
 }
 vec3 color=vec3(.40,.325,.221)+vec3(.028,.072,.016)*dusk;
 return (1.-color*shade*mix(.21,1.,direct)*mix(1.,.47,dark))*(1.-min(.67,contact));
}

void main(){
 if(oversea>.5&&pos.z<.01)discard;
 if(wetLevel<-.01&&pos.z< -wetLevel+.027)discard;
 vec3 no=normalize(N);if(dot(no,cameraPosition-pos)<0.)no=-no;
 vec3 v=normalize(cameraPosition-pos);
 float sh=shadowAt(pos,no),nd=dot(no,sunVec);
 vec3 base=tint.rgb;
 if(tint.a>.1&&tint.a<.3){
   // layered strata and eroded grass in world space
   vec2 coords=vec2(pos.x*.82-pos.y*.41,pos.z*1.12+pos.y*.37);
   float h=pos.z;
   float patches=fractal((pos.xy+pos.z*.7)*.072);
   float grain=fractal(coords*.32);
   float detail=n(coords*2.);
   float fall=1.-abs(no.z);
   float slope=smoothstep(.17,.52,fall+.23*(grain-.51)+.21*(patches-.4));if(tint.a>.25)slope=1.;
   vec3 grass=mix(vec3(.144,.389,.243),vec3(.701,.835,.255),smoothstep(.12,.84,patches));
   grass=mix(grass,vec3(.157,.395,.305),smoothstep(19.,122.,h)*.69);
   grass+=.074*(grain-.53)+.062*(detail-.5);
   vec3 rock=mix(vec3(.235,.295,.401),vec3(.626,.594,.533),patches);
   rock+=.27*(grain-.48)+.115*(detail-.5);
   float band=smoothstep(.66,.72,n(coords*vec2(.14,.94))*.39+grain*.61);
   vec3 ax=pow(abs(no),vec3(3.));ax/=max(dot(ax,vec3(1.)),.00001);
   vec3 k=texture2D(stoneTex,pos.yz*.029).rgb*ax.x+texture2D(stoneTex,pos.xz*.032).rgb*ax.y+texture2D(stoneTex,pos.xy*.028).rgb*ax.z;
   rock=rock*.27+k*vec3(.8,.8,.86)+.06*band;
   grass*=.84+.156*n(pos.xy*7.)+.18*n(pos.xy*24.);
   grass*=mix(vec3(1.),vec3(.58,.84,.96),smoothstep(24.,95.,h));
// Shadowed ivy, moss, and strata on the two shoulders of the bay.
   float rimCoast=smoothstep(171.,215.,abs(pos.x))*(1.-smoothstep(446.,646.,pos.y))*smoothstep(-438.,-361.,pos.y);
   if(rimCoast>.001&&tint.a<.25){
     float darkVein=fractal(coords*vec2(.041,.015)+vec2(9.,2.));
     float mossBank=smoothstep(.364,.677,.55*grain+.36*darkVein+.09*patches);
     vec3 lichen=mix(rock*vec3(.731,.828,.868)+vec3(.027,.054,.053),
                    grass*vec3(.68,.81,.96),mossBank*.81);
     rock=mix(rock,lichen,rimCoast*.89);
   }
   float meadow=(1.-smoothstep(0.,.46,slope))*smoothstep(6.,59.,h);
   grass=mix(grass,grass*vec3(.76,.96,1.015),meadow*.44);
   float wood=texture2D(groveShade,pos.xy/vec2(3072.,2048.)+.5).r*smoothstep(-1018.,-928.,pos.y);
   wood*=1.-.73*smoothstep(.29,.683,fall);
   wood*=.84+.296*grain;
   grass*=mix(vec3(1.),vec3(.697,.807,.873),wood);
   rock*=mix(vec3(1.),vec3(.76,.83,.91),wood);
   sh*=1.-.631*wood;
   float wetCliff=(1.-smoothstep(14.,26.,abs(pos.y+1435.)))*smoothstep(-277.,-265.,pos.x)*(1.-smoothstep(-211.,-196.,pos.x));
   wetCliff*=1.-smoothstep(52.,66.,pos.z);
   slope=mix(slope,1.,wetCliff*.866);
   rock*=1.-.129*wetCliff;
   float beach=1.-smoothstep(.29,1.39,h+grain*.97);
   base=mix(mix(grass,vec3(.79,.736,.48),beach),rock,slope);
   float snow=smoothstep(224.,284.,h+patches*92.-slope*88.+grain*32.);
   snow*=1.-.63*smoothstep(.46,.71,fall+.25*grain);
   base=mix(base,vec3(.888,.927,.991)+.196*(grain-.5),snow);
   base=mix(base,vec3(.32,.386,.472)*(.55+grain),snow*smoothstep(.34,.87,fall)*.56);
   sh*=.68+.32*smoothstep(.23,.6,n(pos.xy*.009+tick*.012));
   nd=.05+.91*nd;
 }else{
   float grain=fractal((pos.xy+pos.z*vec2(.391,.815))*1.1);
   base*=.945+grain*.119;
   float materialID=floor(tint.a*255.+.5);
   if(abs(pos.x)<187.&&pos.y>-61.&&pos.y<306.){
     base=mix(base,plaster(pos,no,base,materialID),1.-smoothstep(107.,221.,distance(cameraPosition,pos)));
   }
   float shore=length((pos.xy-vec2(-175.,-630.))*vec2(1.,1.05));
   if(shore<44.&&pos.z<8.6&&pos.y>-662.){
    float d=smoothstep(21.,32.,shore);
    vec3 tile=texture2D(stoneTex,vec2((pos.x-pos.y)*.042,(pos.z+.37*pos.x+.36*pos.y)*.073)).rgb;
    base=mix(base,tile,.82*d*(1.-smoothstep(7.5,8.5,pos.z)));
    base+=.117*(grain-.5);
   }
 }
 vec3 c=lightColor(base,nd,sh)*footfall(pos,no,sh);
 if(abs(tint.a*255.-11.)<.4&&no.z>.97)c=lacquer(c);
 float side=pow(max(0.,1.-dot(v,no)),4.);
 c+=mix(vec3(.143,.201,.242),vec3(.185,.092,.042),dusk)*side*(.3+.7*sh)*(.9-.62*dark);
 c+=vec3(.05,.17,.21)*exp(-abs(pos.z)*.59)*(1.-dark);
 if(tint.a>.017&&tint.a<.03){
    vec2 uv=abs(no.x)>.55?pos.yz:pos.xz;
    float amber=rune(floor(uv*vec2(.76,.32)));
    float curtain=sin(uv.x*31.+sin(uv.y*1.56)*.42)*.5+.5;
    float glow=pow(max(0.,1.-abs(v.z+.066)),3.4)*.46+.37;
    float stripe=pow(abs(fract(uv.y*1.25)-.5)*2.,6.);
    float flare=smoothstep(.023,.93,.5+.41*sin((uv.x+uv.y*.39+v.z*.42)*4.4)*cos(uv.x*3.84));
    float pattern=.621+.193*amber+.135*curtain+.064*stripe+.087*flare;
    vec3 light=vec3(1.395,.795+.216*amber,.279+.17*amber)*pattern;
    vec3 cool=vec3(.142,.158,.209)+vec3(.316,.514,.686)*glow*(.418+.396*flare);
    cool+=vec3(.137,.107,.062)*curtain*glow;
    vec3 glass=mix(cool,light,smoothstep(.17,.89,dusk*.72+dark*.63));
    c=mix(c,glass,.86);
 }
 if(abs(pos.x)<7.71&&abs(pos.y-16.)<4.43&&pos.z<7.19){
    float u=abs(pos.x)-5.855;
    float v=abs(pos.y-16.);float h=min(v,abs(v-2.96));
    float a=length(vec3(u,h,pos.z-3.11));
    float ripple=.65+.21*sin(7.1*pos.y+2.6*tick+1.56*sin(1.04*pos.x+pos.z))+.12*cos(2.*pos.z+8.3*pos.x+.94*tick);
    float window=(1.-smoothstep(2.83,4.43,v));
    c+=vec3(1.,.53,.142)*exp(-a*1.04)*(.853+.046*sin(tick*5.3));
    c+=vec3(.061,.083,.118)*ripple*window*(1.-.79*dark);
    if(pos.z>4.5)c+=vec3(.046,.069,.128)*window;
    if((tint.a<.012)&&pos.z>4.1&&abs(pos.y-16.)<4.10&&abs(pos.x)<6.79){
      vec2 uv=vec2(atan(pos.x,pos.z+1.)*7.4,pos.y-16.);
      float n=fractal(uv*1.357+vec2(tick*.028,1.7*uv.x));
      float b=1.-smoothstep(.1,2.2,abs(uv.y+sin(uv.x*.63+.5)*1.39+(n-.5)*1.11));
      c+=vec3(.17,.083,.176)*n*b;
      c+=vec3(.065,.084,.14)*n; 
    }
 }
 if(abs(255.*tint.a-4.)<.25&&abs(pos.x)<1.52&&abs(pos.y-16.)<1.52&&pos.z>5.86&&pos.z<7.){
   float distanceFromCenter=distance(pos.xy,vec2(0.,16.));
   vec2 uv=pos.xy-vec2(0.,16.);
   float run=1.-smoothstep(.49,8.06,length(campos.xy-vec2(0.,16.)));
   float shimmer=.18*pow(.5+.5*cos(6.31*uv.x-3.17*uv.y-2.3*tick),8.);
   float gleam=smoothstep(.675,.943,tint.r);
   vec3 fire=tint.rgb*vec3(1.04,1.008,.96)+.167*gleam*shimmer;
   c=fire*mix(.45,.988,run)+vec3(.023,.01,.043);
   c+=gleam*shimmer*run;
   // The guardian blinks once as the viewer passes the center of the arch.
   float wink=smoothstep(14.315,14.526,campos.y)*(1.-smoothstep(14.55,14.708,campos.y))* (1.-smoothstep(.52,2.66,abs(campos.x)));
   vec2 eyelid=uv-vec2(.236,-.189);
   float e=length(eyelid/vec2(.165,.126));
   if(e<1.04&&wink>.001){
     float h=abs(eyelid.y-.023+.018*cos(eyelid.x*20.9));
     float line=1.-smoothstep(.007,.014,h);
     float closed=smoothstep(.0,.017,h-.126*(1.-wink))*(1.-smoothstep(1.,1.039,e));
     c=mix(c,vec3(.335,.126,.239),closed);
     c=mix(c,vec3(1.,.772,.331),line*wink*(1.-smoothstep(.126,.157,abs(eyelid.x))));
   }
   float glow=exp(-sq(length(uv-vec2(.865,-.195))/.128))*smoothstep(14.485,14.731,campos.y)*(1.-smoothstep(14.78,15.04,campos.y));
   c+=vec3(.431,.287,.101)*glow;
 }
 if(tint.a>.001&&tint.a<.015){
   float windowLight=smoothstep(.44,1.05,dusk*.9+dark*.54);
   float lit=mix(windowLight,1.,step(.006,tint.a));
   vec3 glow=vec3(1.,.716,.242)+vec3(.15,.132,.121)*n(floor(pos.xy*.128));
   c=mix(c,glow,lit);
 }
 gl_FragColor=vec4(atmosphere(c,pos),1.);
}
`,
  h = `
uniform vec4 keel;
uniform float keelSpeed;
 uniform vec4 swimmerA,swimmerB;
 float surfWake(vec4 swimmer,vec2 turbulence){
   vec2 v=pos.xy-swimmer.xy;
   if(dot(v,v)>17.)return 0.;
   float speed=length(swimmer.zw);
   vec2 front=swimmer.zw/max(.00001,speed);
   float back=-dot(v,front),across=abs(dot(v,vec2(-front.y,front.x)));
   float dist=length(v+vec2(.033,.027)*turbulence);
   float phase=dist*4.1-tick*1.37;
   float ripple=(.39+.47*speed)*pow(max(0.,cos(phase*4.)),7.)*(1.-smoothstep(.3,1.29,dist));
   float edge=abs(across-(.236+max(0.,back)*.321)+.071*turbulence.x);
   float bow=(1.-smoothstep(.024,.19+max(0.,back)*.035,edge))*smoothstep(-.42,.0,back);
   float foam=fractal(pos.xy*vec2(7.,11.)+turbulence*.15+vec2(tick,-tick*1.2));
   float wake=(bow+.51*(1.-smoothstep(.16,.52,across))*smoothstep(.25,.9,back))*(1.-smoothstep(.2,3.7,back));
   return sat((ripple+wake*speed*1.05)*smoothstep(.16,.65,foam));
 }
uniform sampler2D shoreMap;
// Local drops of rain have independent expanding wavefronts. Reference coordinates stay
// fixed to the canal, so the ripples drift correctly under a moving camera.
vec3 dropsOnWater(vec2 p,float t){
 vec2 g=mat2(.8660254,.5,-.5,.8660254)*p*.546;
 vec2 id=floor(g);
 vec3 rng=texelFetch(noiseTex,ivec2(mod(id,256.)),0).rgb;
 vec2 q=fract(g)-.5-(rng.xy-.5)*.36;
 float d=length(q);
 float age=fract(t*(.723+.306*rng.r)+rng.z);
 float radius=age*(.216+.082*rng.g);
 float wave=d-radius;
 float aa=clamp(.72*fwidth(d),.0027,.047);
 float window=smoothstep(.016,.14,age)*(1.-smoothstep(.34,.993,age));
 window*=1.-smoothstep(.009,.033,aa);
 float crests=(1.-smoothstep(.0,aa+.0021,abs(wave)))+.53*(1.-smoothstep(.0,aa,abs(wave+.025)));
 float slope=sin(wave*184.)*exp(-abs(wave)*40.);
 return vec3(mat2(.8660254,-.5,.5,.8660254)*q*window/max(.002,d)*slope,window*crests);
}
vec2 wave(vec2 a){
 vec2 v=vec2(.131,-.183)*tick;
 vec2 k=(a+v)*vec2(.19,.47);
 vec2 q=texture2D(noiseTex,k/256.).rg-.5;
 q+=(texture2D(noiseTex,((a-v)*vec2(.92,2.1)+q)/256.).gr-.5)*.63;
 q+=(texture2D(noiseTex,((a+v*.48)*vec2(3.9,8.7)+q*2.)/256.).rb-.5)*.31;
 q+=(texture2D(noiseTex,((a-v*.29)*vec2(18.,33.)+q*4.)/256.).gr-.5)*.149;
 return q;
}
void main(){
 vec3 view=normalize(cameraPosition-pos);
 float d=distance(pos,cameraPosition);

 vec2 q=wave(pos.xy);
 if(pos.y<-1030.){
   vec2 stream=wave(pos.xy-vec2(.087,.875)*tick);
   q=mix(q,stream,1.-smoothstep(-1240.,-1030.,pos.y));
 }
float sur=fractal(pos.xy*.024);
 vec3 nor=normalize(vec3(q*.23,1.));
 vec4 a=mirrorMat*vec4(pos,1.);
 vec2 r=a.xy/a.w*.5+.5;
 vec3 rain=dropsOnWater(pos.xy,tick)*doom*(1.-smoothstep(13.,66.,d));
 float fres=pow(1.-sat(view.z+.06*q.y),3.);
 vec2 off=q*(.0097+.0195/(1.+d*.018))*vec2(1.,1.7);
 off*=1.-.568*doom;
 off+=rain.xy*vec2(.0057,.0084);
 vec2 fade=smoothstep(vec2(0.),vec2(.036),min(r,1.-r));
 vec2 mr=clamp(r+off*fade,.0007,.9993);
 vec3 ref=texture2D(mirTex,mr).rgb;
 float coast=1.-smoothstep(75.,275.,d);
 float opal=fractal(pos.xy*.31+q*.82);
 float misted=smoothstep(45.,1250.,d);
 vec2 atlasUV=(pos.xy+vec2(1536.,2432.))/3072.;
 float tideline=texture2D(shoreMap,atlasUV).r*76.5;
 float beacon=length((pos.xy-vec2(-175.,-630.))*vec2(1.,1.05))-32.81;
 tideline=min(tideline,max(.0,beacon));
 float river=1.-smoothstep(-1203.,-1121.,pos.y);
 float bay=smoothstep(-208.,-119.,pos.y)*(1.-smoothstep(161.,196.,abs(pos.x)));
 float reach=mix(55.,16.,river);
 float rim=1.-smoothstep(.6,reach,tideline+smoothstep(0.,15.,tideline)*((sur-.5)*17.+(opal-.5)*5.));
 float sunHeight=(1.-dusk)*(1.-dark);
 vec3 marine=mix(vec3(.022,.296,.536),vec3(.022,.709,.798),sat((sur-.16)*1.21+coast*.195));
 marine=mix(marine,vec3(.285,.876,.819)+vec3(.071,.041,.016)*(opal-.46),rim*(.85-.53*bay));
 vec3 shoal=marine;
 shoal+=smoothstep(.519,.73,opal)*vec3(.131,.177,.128)*coast;
 shoal=mix(shoal,vec3(.175,.311,.437)+opal*.069+rim*vec3(.03,.126,.116),dusk*.871);
 shoal=mix(shoal,vec3(.036,.074,.145)+rim*vec3(.023,.053,.075),dark);
 float sh=shadowAt(pos,vec3(0.,0.,1.));
 shoal*=mix(.49,1.,sh);
 // Water near shoals reveals its colour at moderate angles. At grazing angles reflection dominates.
 float mirrorPower=mix(.301,.907,fres)+(.147+.066*doom)*dark*(1.-fres)-.067*rim*sunHeight*(1.-fres);
 vec3 col=mix(shoal,ref*vec3(.968,.995,1.051),mirrorPower);
 vec3 halfV=normalize(mix(sunDir(),moonDir(),dark)+view);
 float k=max(.0,dot(halfV,nor));
 float glitter=pow(k,905.)+pow(k,121.)*.204;
 col+=mix(vec3(1.,.935,.748),vec3(1.,.218,.159),doom)*glitter*(2.04+dark)*sh*(1.-.958*doom);
 float point=smoothstep(.661,.709,q.y*.61+q.x*.36+opal*.31+.13*n(pos.xy*vec2(8.,27.)+tick*.8));
 col+=vec3(.946,.96,.87)*point*(.91-.79*dark);
 col+=q.y*vec3(.073,.085,.083)*(1.-.58*dark);
 // Small, broken crests wash in across the actual coastline. No full rings around distant islands.
 float swell=tideline*(1.12+.48*river)+2.31*tick+(sur-.5)*6.+opal*2.;
 float phase=.5+.5*cos(swell);
 float bubbles=(1.-smoothstep(.74,6.2-3.5*river,tideline-.68*phase+.71*q.x));
 float edge=(.109+.67*smoothstep(.61,1.,phase)+.264*(1.-smoothstep(.81,1.62,tideline)))*bubbles;
 edge*=smoothstep(.266,.627,.61*opal+.27*sur+.12*q.x+.071);
 edge*=1.-.88*bay;
 vec3 frothy=mix(vec3(.872,.996,.978),vec3(.988,.856,.701),dusk);
 frothy=mix(frothy,vec3(.18,.193,.285),dark);
 col=mix(col,frothy,(.76-.43*misted)*edge*(.65+.35*sh));
 if(dark>.01){
   // Window light is dragged vertically through the short, irregular wavelets.
   vec2 echo=vec2(.00077*q.x,(.0031+.0078*coast)*(.73+q.y*.32));
   vec3 light0=texture2D(mirTex,clamp(mr-echo,.001,.999)).rgb;
   vec3 light1=texture2D(mirTex,clamp(mr+echo,.001,.999)).rgb;
   vec3 spec=(light0+light1+ref)*.333;
   float lit=smoothstep(.391,.713,spec.g)*smoothstep(.512,.857,spec.r);
   col+=dark*vec3(.317,.189,.069)*lit*(.57+.67*opal);
   col*=1.+doom*.247*ref.r;
   col+=rain.z*vec3(.316,.287,.372)*(.351+.649*ref.r);
 }
// The plunge pool has a churning core under the whole curtain and short outgoing waves.
 vec2 delta=pos.xy-vec2(-272.87,-1435.);
 float wing=min(1.,abs(delta.y)*.067);
 delta.x-=6.51*wing*wing;
 float yd=max(0.,abs(delta.y)-10.64);
 float fallCore=length(vec2(delta.x,.87*yd))+(sur-.5)*2.57+(opal-.5)*2.34+.474*q.x;
 float churning=1.-smoothstep(1.19,8.57,fallCore);
 float downwash=(1.-smoothstep(1.71,17.117,fallCore))*smoothstep(2.91,4.63,fallCore);
 float crest=.5+.5*cos(fallCore*2.28-tick*4.63+1.19*q.y);
 float ring=smoothstep(.682,.952,crest)*downwash;
 float whitewater=churning*(.594+.43*opal+.31*crest)+.347*ring;
 vec3 plume=lightColor(mix(vec3(.562,.767,.822),vec3(.83,.938,.953),opal),.87,.881);
 col=mix(col,plume,sat(whitewater));
 float circ=length((pos.xy-vec2(-175.,-630.))*vec2(1.,1.05));
 if(circ<48.){
   float froth=1.-smoothstep(34.,40.,circ+opal*5.-2.2+sin(circ*2.+tick*3.));
   col=mix(col,vec3(.915,1.,1.)*(1.-dark*.71),froth*smoothstep(.27,.66,opal)*.79);
 }
 if(swimmerA.x<1000.){
   float wake=max(surfWake(swimmerA,q),surfWake(swimmerB,q));
   col=mix(col,mix(vec3(.924,1.,1.),vec3(.53,.78,.94),dark),wake*.96);
 }
 if(keelSpeed>.0001){
   vec2 dp=pos.xy-keel.xy;
   float astern=-dot(dp,keel.zw);
   float edge=abs(dot(dp,vec2(-keel.w,keel.z)));
   if(astern>-2.76 && astern<13. && edge<6.5){
     float power=smoothstep(.003,1.376,keelSpeed);
     float u=astern*.91+.17;
     float shell=sqrt(max(0.,1.-.144*u*u));
     float back=max(0.,astern-.556);
     float V=.942*mix(shell,1.,smoothstep(0.,1.,astern))+.313*back;
     float pix=fractal(pos.xy*vec2(4.133,7.174)+q*.95+tick*.906);
     float rd=abs(edge-V+.128*q.x+.22*(pix-.49));
     float flow=1.-smoothstep(.005,.225+back*.063,rd);
     flow+=.531*(1.-smoothstep(.001,.111+back*.031,abs(rd-.24-astern*.044)));
     float tail=(1.-smoothstep(-.31,1.2,edge))*smoothstep(1.85,2.31,astern)*.69;
     float cover=smoothstep(-2.51,-1.073,astern)*(1.-smoothstep(1.47,6.+5.2*power,astern));
     float bubbles=max(flow,tail)*cover*smoothstep(.253,.749,pix)*min(1.,power*1.13+.218);
     col=mix(col,vec3(.959,1.,.998)*(1.-dark*.552),sat(bubbles));
   }
 }
 col=mix(col,airColor(),smoothstep(85.,2570.,d)*.89);
 gl_FragColor=vec4(col,1.);
}
`,
  u = '',
  b = '';

export {
  b as cloud,
  m as common,
  f as commonV,
  u as foliage,
  h as ocean,
  d as skyShader,
  x as surface,
};
