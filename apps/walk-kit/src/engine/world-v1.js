/* Galveston walk, part 1: paint, shapes, ground, sea, sky, houses, people.
   Places: x is west (+) / east (-) of the middle of 25th Street, s is metres south of Avenue P.
   In three.js, z = -s. Heights are metres above the sea. Time W: see the list of years in walk.js. */
'use strict';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k;
const ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const C=h=>new THREE.Color(h);
const WALL=330,TOP=5.2;

/* ---------- ground heights, the same sums in JS and in the shader ---------- */
const U={time:{value:0},E:{value:0},Lv:{value:-9},Can:{value:0},Pave:{value:0},Mod:{value:0},Sea:{value:0},Wave:{value:.12},Lamp:{value:0},Salt:{value:0},Hole:{value:new THREE.Vector4(0,0,0,0)},Wet:{value:0},
  Zen:{value:C('#5f93c0')},Hor:{value:C('#d9e3df')},SunC:{value:C('#fff')},SunD:{value:new THREE.Vector3(0,1,0)},Fog:{value:.003},Sand:{value:C('#d8c9a2')},SeaC:{value:C('#4f7f86')},Light:{value:1},Cloud:{value:.4}};
function g0(x,s,E=U.E.value){
  const s0=lerp(300,250,E),k=lerp(.0147,.0135,E);
  return 1.6-.35*ss(150,300,s)-Math.max(0,s-s0)*k+.045*Math.sin(x*.31+s*.13)+.035*Math.sin(s*.37-x*.21);
}
const g1=s=>3.6+1.5*ss(95,325,s);
const canal=(x,s)=>ss(-15,-20,x)*ss(50,56,s)*(1-ss(96,102,s));
function ground(x,s){
  let y=g0(x,s);const m=canal(x,s)*U.Can.value;
  if(s<WALL&&m<.5)y=Math.max(y,Math.min(g1(s),U.Lv.value));
  return lerp(y,-3,m);
}
const GLSL=`
uniform float uTime,uE,uLv,uCan;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h2(vec2 p){float n=h1(p);return vec2(n,h1(p+n+7.1));}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.55+vn(p*2.1+3.7)*.3+vn(p*4.3+9.2)*.15;}
/* brush dabs: nearest stretched cell, gives each dab its own tone */
vec3 dab(vec2 p){vec2 q=p;q.x+=vn(p*.6)*1.2;q*=vec2(1.,2.6);vec2 i=floor(q),f=fract(q);float d=9.;vec2 id=i;
 for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++){vec2 o=vec2(float(a),float(b));vec2 r=o+h2(i+o)-f;float e=dot(r,r);if(e<d){d=e;id=i+o;}}
 return vec3(h1(id+1.3),h1(id+8.7),d);}
vec3 painted(vec3 c,vec2 p){vec3 a=dab(p*1.5),b=dab(p.yx*4.7+5.);float v=(a.x-.5)*.26+(b.x-.5)*.17;c*=1.+v;c+=c*vec3(.10,.01,-.11)*(a.y-.5)*1.5;return c;}
float gr0(float x,float s){float s0=mix(300.,250.,uE),k=mix(.0147,.0135,uE);
 return 1.6-.35*smoothstep(150.,300.,s)-max(0.,s-s0)*k+.045*sin(x*.31+s*.13)+.035*sin(s*.37-x*.21);}
float gr1(float s){return 3.6+1.5*smoothstep(95.,325.,s);}
float canal(float x,float s){return (1.-smoothstep(-20.,-15.,x))*smoothstep(50.,56.,s)*(1.-smoothstep(96.,102.,s));}
`;
const share=(sh,...k)=>{for(const n of k)sh.uniforms['u'+n]=U[n]};
const ALL=['E','Lv','Can','Pave','Mod','Sea','Lamp','Wet','Zen','Hor','SunC','SunD','Fog','Sand','SeaC','Light','Cloud','Wave','Salt','Hole'];
const shareAll=sh=>{sh.uniforms.uTime=U.time;share(sh,...ALL)};

/* ---------- one painted material for everything that is built ---------- */
/* kind: 0 plain, 1 boards, 2 shingles, 3 brick, 4 window glass, 5 concrete, 6 pickets, 7 leaves, 8 lamp */
const paint=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
/* the same paint indoors: daylight comes from the windows, and a lamp at night. More kinds:
   9 wallpaper, 10 floor boards, 11 rug, 12 quilt, 14 upright panelling */
const inner=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
const ROOM={c:{value:new THREE.Vector3},h:{value:new THREE.Vector3(5,3,5)},lamp:{value:new THREE.Vector3},win:{value:Array.from({length:8},()=>new THREE.Vector3(0,-99,0))}};
paint.onBeforeCompile=sh=>paintShader(sh,false);inner.onBeforeCompile=sh=>{paintShader(sh,true);for(const k in ROOM)sh.uniforms['r_'+k]=ROOM[k]};
paint.customProgramCacheKey=()=>'paint-out';inner.customProgramCacheKey=()=>'paint-in';
function paintShader(sh,inside){shareAll(sh);
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float kind;varying float vK;varying vec3 vP,vN;')
   .replace('#include <begin_vertex>',`#include <begin_vertex>
    vK=kind;vP=position;vN=normal;
    #ifdef USE_INSTANCING
    vP.xz+=instanceMatrix[3].xz*.37;
    #endif`);
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
   ${GLSL} uniform float uLamp;varying float vK;varying vec3 vP,vN;float k_;`)
   .replace('#include <color_fragment>',`#include <color_fragment>
    k_=floor(vK+.5);vec3 an=abs(vN);vec2 uv_=an.y>.7?vP.xz:an.x>an.z?vP.zy:vP.xy;vec3 c_=diffuseColor.rgb;
    float far_=clamp(1.-length(vViewPosition)/70.,0.,1.);
    if(k_==1.){float l=fract(vP.y/.19);c_*=mix(1.,mix(.72,1.04,smoothstep(0.,.3,l)),far_);}
    if(k_==2.){float r=vP.y/.2;float j=fract(uv_.x/.34+.5*floor(r));c_*=mix(1.,mix(.72,1.06,smoothstep(0.,.35,fract(r)))*(.86+.28*h1(vec2(floor(r),floor(uv_.x/.34+.5*floor(r))))),far_);}
    if(k_==3.){float r=vP.y/.13;vec2 b=vec2(uv_.x/.3+.5*floor(r),r);vec2 f=fract(b);float m=step(.09,f.x)*step(.17,f.y);c_*=mix(1.,mix(1.35,.82+.36*h1(floor(b)),m),far_);}
    if(k_==5.){c_*=.9+.2*fbm(uv_*.8);c_*=mix(1.,.8+.2*smoothstep(0.,.06,fract(vP.y/.9)),far_);}
    if(k_==6.){float f=abs(fract(uv_.x/.19)-.5);if(f>.27&&abs(vP.y-.3)>.05&&abs(vP.y-.85)>.05)discard;if(vP.y>1.02-f*.25)discard;}
    if(k_==7.){float n=vn(uv_*3.3+vP.zx)+.5*vn(uv_*8.);if(n<.62)discard;c_*=.55+.75*vn(uv_*5.+3.);}
    if(k_==4.){c_=mix(c_,vec3(.42,.52,.56),.55*smoothstep(.45,.75,vn(vP.xy*1.3+vP.z)));}
    diffuseColor.rgb=k_==4.||k_==8.?c_:painted(c_,uv_);`)
   .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    if(k_==4.){float on=step(.42,h1(floor(vP.xz*.45)+floor(vP.y*.32)));totalEmissiveRadiance+=vec3(1.,.66,.28)*uLamp*on*.85;}
    if(k_==8.)totalEmissiveRadiance+=diffuseColor.rgb*(.15+1.3*uLamp);`);
  if(inside){
    sh.vertexShader=sh.vertexShader.replace('varying float vK;','varying float vK;varying vec3 vG;').replace('#include <project_vertex>','#include <project_vertex>\nvG=(modelMatrix*vec4(transformed,1.)).xyz;');
    sh.fragmentShader=sh.fragmentShader.replace('varying float vK;','varying float vK;varying vec3 vG;uniform float uLight;uniform vec3 uHor,r_c,r_h,r_lamp,r_win[8];')
     .replace('diffuseColor.rgb=k_==4.',`
      if(k_==9.){float st=step(.5,fract(uv_.x/.44));vec2 g=vec2(fract(uv_.x/.22)-.5,fract(vP.y/.36+.5*floor(uv_.x/.22))-.5);float fl=smoothstep(.20,.13,length(g*vec2(1.,1.5)));c_*=mix(.95,1.05,st);c_=mix(c_,c_*vec3(.66,.74,.66),fl*.75);}
      if(k_==10.){float b=floor(uv_.x/.15);float e=fract(uv_.x/.15);c_*=.76+.44*h1(vec2(b,floor(uv_.y/2.3+h1(vec2(b,3.)))));c_*=.55+.45*smoothstep(0.,.09,e);c_*=.88+.24*vn(vec2(uv_.x*40.,uv_.y*1.4));}
      if(k_==11.){vec2 g=fract(uv_/.5)-.5;float q=abs(g.x)+abs(g.y);c_=mix(c_,vec3(.62,.50,.28),smoothstep(.05,.0,abs(q-.33)));c_=mix(c_,vec3(.09,.15,.18),step(q,.14));}
      if(k_==12.){vec2 i=floor(uv_/.21);float n=h1(i+2.);c_=n<.25?vec3(.56,.15,.12):n<.5?vec3(.75,.68,.53):n<.75?vec3(.13,.23,.33):vec3(.48,.42,.20);vec2 f=fract(uv_/.21);c_*=.8+.2*step(.08,min(f.x,f.y));}
      if(k_==14.){c_*=.74+.26*smoothstep(0.,.12,fract(uv_.x/.11));}
      diffuseColor.rgb=k_==4.`)
     .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
      {vec3 N=inverseTransformDirection(normal,viewMatrix);vec3 q=r_h-abs(vG-r_c);q=max(q,0.);float a=min(q.x,q.z),ao=(.55+.45*smoothstep(0.,.55,a))*(.6+.4*smoothstep(0.,.45,q.y));
       vec3 sky_=vec3(0.);for(int i=0;i<8;i++){vec3 d=r_win[i]-vG;float L=dot(d,d);sky_+=max(dot(N,normalize(d))*.75+.25,0.)/(1.+L*.55);}
       reflectedLight.indirectDiffuse*=.62*ao;reflectedLight.indirectDiffuse+=diffuseColor.rgb*mix(uHor,vec3(1.,.93,.80),.35)*sky_*.66*ao*uLight*uLight;
       vec3 d=r_lamp-vG;float L=length(d);reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.60,.26)*uLamp*1.9*(max(dot(N,d/L),0.)*.8+.2)/(.5+L*L*.34);}`);
  }
};

/* ---------- a small kit for building shapes ---------- */
const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler(),_v=new THREE.Vector3(),_s=new THREE.Vector3(),_n=new THREE.Matrix3();
const GEO={box:new THREE.BoxGeometry(1,1,1).toNonIndexed()};
class Kit{
  constructor(){this.p=[];this.n=[];this.c=[];this.k=[]}
  add(geo,m,col,kind=0){const g=geo.index?geo.toNonIndexed():geo,a=g.attributes.position,b=g.attributes.normal,c=col.isColor?col:C(col);_n.getNormalMatrix(m);
    for(let i=0;i<a.count;i++){_v.fromBufferAttribute(a,i).applyMatrix4(m);this.p.push(_v.x,_v.y,_v.z);_v.fromBufferAttribute(b,i).applyMatrix3(_n).normalize();this.n.push(_v.x,_v.y,_v.z);this.c.push(c.r,c.g,c.b);this.k.push(kind)}return this}
  box(x,y,z,w,h,d,col,kind=0,ry=0,rx=0,rz=0){_m.compose(_v.set(x,y+h/2,z),_q.setFromEuler(_e.set(rx,ry,rz)),_s.set(w,h,d));return this.add(GEO.box,_m.clone(),col,kind)}
  tube(x,y,z,r0,r1,h,col,kind=0,seg=7,rx=0,rz=0,ry=0){const g=new THREE.CylinderGeometry(r1,r0,h,seg);_m.compose(_v.set(x,y+h/2,z),_q.setFromEuler(_e.set(rx,ry,rz)),_s.set(1,1,1));return this.add(g,_m.clone(),col,kind)}
  ball(x,y,z,rx,ry,rz,col,kind=0,d=1){const g=new THREE.IcosahedronGeometry(1,d);_m.compose(_v.set(x,y,z),_q.identity(),_s.set(rx,ry,rz));return this.add(g,_m.clone(),col,kind)}
  turn(x,y,z,pts,col,kind=0,seg=9,sx=1,sz=1){const g=new THREE.LatheGeometry(pts.map(a=>new THREE.Vector2(a[0],a[1])),seg);_m.compose(_v.set(x,y,z),_q.identity(),_s.set(sx,1,sz));return this.add(g,_m.clone(),col,kind)}
  tri(a,b,c,col,kind=0){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),D=new THREE.Vector3(...c),n=B.clone().sub(A).cross(D.clone().sub(A)).normalize(),q=col.isColor?col:C(col);
    for(const v of[A,B,D]){this.p.push(v.x,v.y,v.z);this.n.push(n.x,n.y,n.z);this.c.push(q.r,q.g,q.b);this.k.push(kind)}return this}
  quad(a,b,c,d,col,kind=0){return this.tri(a,b,c,col,kind).tri(a,c,d,col,kind)}
  geo(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.setAttribute('kind',new THREE.Float32BufferAttribute(this.k,1));return g}
  mesh(cast=true){const m=new THREE.Mesh(this.geo(),paint);m.castShadow=cast;m.receiveShadow=true;return m}
  inst(n,cast=true){const m=new THREE.InstancedMesh(this.geo(),paint,n);m.castShadow=cast;m.receiveShadow=true;m.frustumCulled=false;return m}
}
function put(im,i,x,y,z,ry=0,sx=1,sy=sx,sz=sx,rx=0,rz=0){_m.compose(_v.set(x,y,z),_q.setFromEuler(_e.set(rx,ry,rz)),_s.set(sx,sy,sz));im.setMatrixAt(i,_m)}

/* ---------- ground ---------- */
function makeGround(){
  const xs=[],sv=[];for(let x=-400;x<=400;){xs.push(x);const a=Math.abs(x);x+=a<32?1:a<80?4:20}
  for(let s=-320;s<=560;){sv.push(s);s+=s<-60?12:s<345?1.5:5}
  const p=[],id=[],W=xs.length;for(const s of sv)for(const x of xs)p.push(x,0,-s);
  for(let j=0;j<sv.length-1;j++)for(let i=0;i<W-1;i++){const a=j*W+i,b=a+1,c=a+W,d=c+1;id.push(a,b,d,a,d,c)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(p.map((_,i)=>i%3==1?1:0),3));g.setIndex(id);
  const m=new THREE.MeshLambertMaterial({color:0xffffff});
  m.onBeforeCompile=sh=>{shareAll(sh);
    sh.vertexShader=sh.vertexShader.replace('#include <common>',`#include <common>\n${GLSL} varying vec3 vW;varying float vFill;`)
     .replace('#include <begin_vertex>',`vec3 transformed=position;float s_=-position.z,x_=position.x;
      float y_=gr0(x_,s_),b_=y_,cm=canal(x_,s_)*uCan;
      if(s_<${WALL}.&&cm<.5){float lv=min(gr1(s_),uLv+.05*sin(x_*.9+uTime*1.3)*sin(s_*.7-uTime));y_=max(y_,lv);}
      vFill=y_-b_;
      float edge=canal(x_+4.,s_)*uCan*(1.-cm)*step(uLv,2.);y_+=edge*(.5+.5*sin(s_*.8)*sin(x_*1.1));
      y_=mix(y_,-3.,cm);transformed.y=y_;vW=transformed;`);
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>\n${GLSL} varying vec3 vW;varying float vFill;uniform float uPave,uMod,uWet,uSea,uSalt;uniform vec4 uHole;uniform vec3 uSand,uHor,uZen,uSunC,uSunD;float wet_;`)
     .replace('#include <color_fragment>',`float s=-vW.z,x=vW.x,ax=abs(x);vec3 c=uSand;float n=fbm(vW.xz*.25),n2=fbm(vW.xz*vec2(1.6,.5));
      float street=1.-smoothstep(8.5,11.5,ax+n*2.);
      c*=.80+.36*n;c=mix(c,vec3(dot(c,vec3(.35,.5,.15)))*vec3(1.06,1.,.88),.45);
      /* old street: pale ruts, grass at the edges and in the yards */
      float beach=smoothstep(250.,300.,s);
      float ruts=street*(smoothstep(.75,.2,abs(abs(ax-2.9)-.75))+.6*smoothstep(.5,.1,abs(ax-.2)))*(1.-beach);
      float grass=(1.-street)*(1.-beach)*smoothstep(.34,.55,n+.25*n2)*(1.-.85*uE);
      c=mix(c,c*vec3(.62,.58,.52),ruts*.62*(.5+n2));c=mix(c,vec3(.27,.31,.14),street*smoothstep(.5,.72,n2)*smoothstep(4.5,8.,ax)*(1.-beach)*.55);
      c=mix(c,mix(vec3(.24,.29,.12),vec3(.33,.29,.19),uSalt)*(.8+.6*n2),grass*.85);
      /* wet pumped sand */
      float f=smoothstep(.02,.10,vFill)*(1.-uPave);
      float rip=smoothstep(.35,.75,vn(vec2(x*.55+uTime*.5,s*1.9+sin(x*.4)*1.2)));
      vec3 slur=mix(vec3(.15,.13,.092),vec3(.33,.29,.21),rip);
      c=mix(c,slur,f);wet_=max(f,uWet*.5);
      float tide=smoothstep(uSea+.55,uSea+.1,vW.y)*step(150.,s);c*=mix(1.,.62,tide);wet_=max(wet_,tide*.7);
      /* the new street of 1910: brick in the middle, stone edges, lawns */
      if(uPave>.5&&s<${WALL}.){
        vec2 b=vec2(x/.24+.5*floor(s/.12),s/.12);vec3 br=vec3(.34,.15,.10)*(.8+.4*h1(floor(b*vec2(1.,1.))));br=mix(br,vec3(.30,.16,.115),smoothstep(6.,24.,length(vViewPosition)));
        vec3 asp=vec3(.105,.11,.115)*(.85+.3*n2);
        vec3 road=mix(br,asp,uMod);
        if(uMod>.5){road=mix(road,vec3(.75,.58,.12),step(ax,.09)*step(s,298.));}
        float curb=step(8.4,ax)*step(ax,8.75),walk=step(8.75,ax)*step(ax,11.6);
        vec3 conc=vec3(.52,.50,.44)*(.85+.25*n)*(1.-.25*step(.96,fract(s/1.5)));
        vec3 lawn=vec3(.17,.25,.08)*(.7+.7*n2);
        c=mix(lawn,road,step(ax,8.4));c=mix(c,conc*1.12,curb);c=mix(c,conc,walk);
        float bv=smoothstep(300.,300.3,s);vec3 blv=mix(vec3(.50,.45,.36)*(.85+.3*n),asp,uMod);
        if(uMod>.5)blv=mix(blv,vec3(.75,.58,.12),step(abs(s-309.),.1));
        blv=mix(blv,conc*1.1,step(318.,s));c=mix(c,blv,bv);
      }
      if(s>${WALL}.)c=mix(c,c*.95,1.);
      diffuseColor.rgb=painted(c,vW.xz*.8);`)
     .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      vec2 q=vW.xz*(uPave>.5?3.:1.7)+vec2(uTime*.5*wet_,0.);float e=.12;vec3 bn=vec3(vn(q)-vn(q+vec2(e,0.)),.0,vn(q)-vn(q+vec2(0.,e)));
      normal=normalize(normal+(viewMatrix*vec4(bn*(uPave>.5?.5:1.1),0.)).xyz);`)
     .replace('#include <opaque_fragment>',`vec3 vd=normalize(vW-cameraPosition);vec3 wn=normalize(vec3(bn.x*.8,1.,bn.z*.8));vec3 rf=reflect(vd,wn);if(abs(vW.x-uHole.x)<uHole.z&&abs(vW.z-uHole.y)<uHole.w){wet_*=.22;outgoingLight*=.8;}
      float fr=pow(1.-max(0.,dot(-vd,wn)),4.);outgoingLight=mix(outgoingLight,mix(uHor,uZen,clamp(rf.y*1.6,0.,1.)),wet_*clamp(fr*.55+.05,0.,.38));
      #include <opaque_fragment>`);
  };
  const mesh=new THREE.Mesh(g,m);mesh.receiveShadow=true;mesh.frustumCulled=false;return mesh;
}

/* ---------- sea and sky ---------- */
function makeSea(){
  const xs=[],sv=[];for(let x=-900;x<=900;){xs.push(x);const a=Math.abs(x);x+=a<50?1.6:a<120?6:60}
  for(let s=-160;s<=1800;){sv.push(s);s+=s<90?6:s<200?1.6:s<480?2.6:s<700?12:80}
  const p=[],id=[],W=xs.length;for(const s of sv)for(const x of xs)p.push(x,0,-s);
  for(let j=0;j<sv.length-1;j++)for(let i=0;i<W-1;i++){const a=j*W+i;id.push(a,a+1,a+W+1,a,a+W+1,a+W)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(id);
  const m=new THREE.ShaderMaterial({uniforms:{},vertexShader:`${GLSL} uniform float uSea,uWave;varying vec3 vW;varying float vH;
    void main(){vec3 p=position;float s=-p.z;float w=sin(s*.16+uTime*.9+sin(p.x*.05)*1.4)*.55+sin(s*.31-p.x*.11+uTime*1.3)*.3+sin(p.x*.23+s*.07-uTime*.8)*.25;
     vH=w;p.y=uSea+w*uWave;vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader:`${GLSL} uniform float uSea,uWave,uFog,uLight;uniform vec3 uSeaC,uHor,uZen,uSunC,uSunD;varying vec3 vW;varying float vH;
    void main(){float s=-vW.z,x=vW.x;vec3 v=vW-cameraPosition;float D=length(v);v/=D;
     vec2 q=vec2(x*.5,s*1.4+uTime*.7);float e=.15;float k=vn(q);vec3 n=normalize(vec3((k-vn(q+vec2(e,0.)))*1.2,1.,(k-vn(q+vec2(0.,e)))*1.9)*vec3((1.+uWave*5.)/(1.+D*.02),1.,(1.+uWave*5.)/(1.+D*.02)));
     float fr=.04+.9*pow(1.-max(0.,dot(-v,n)),4.);vec3 r=reflect(v,n);
     float depth=uSea-(canal(x,s)*uCan>.3?-3.:gr0(x,s));
     vec3 c=uSeaC*(.8+.35*vH+.3*(dab(vec2(x*.22,s*.5+uTime*.2)).x-.5));c=mix(c,c*1.25+vec3(.10,.09,.05)*uLight,smoothstep(1.4,.1,depth)*.6);c*=.35+.65*uLight;
     c=mix(c,mix(uHor,uZen,clamp(r.y*1.5,0.,1.))*.92,clamp(fr,0.,mix(mix(.55,.20,smoothstep(40.,220.,D)),.38,smoothstep(.2,.35,uWave))));
     c+=uSunC*pow(max(0.,dot(r,uSunD)),90.)*.55;
     float br=sin(s*.16+uTime*.9+sin(x*.05)*1.4);
     float foam=smoothstep(.55,.0,depth+.12*sin(uTime*.7+x*.06)-.18*fbm(vec2(x*.3,s*.7)))*smoothstep(.35,.7,fbm(vec2(x*.5+2.,s*1.1+uTime*.35))+.25);
     foam=max(foam,smoothstep(.86,1.,br)*smoothstep(2.4,.5,depth)*smoothstep(.3,.62,fbm(vec2(x*.22,s*.9+uTime*.3))));
     foam=max(foam,smoothstep(.62,.95,vH)*smoothstep(.2,.5,uWave)*smoothstep(.5,.72,fbm(vec2(x*.8,s*1.6+uTime*.6))));
     c=mix(c,(uHor*.45+uSunC*.12+vec3(.35))*uLight,foam*.85);
     c=mix(c,uHor,1.-exp(-pow(D*uFog*.20,1.5)));gl_FragColor=vec4(c,1.);}`});
  shareAll(m);const mesh=new THREE.Mesh(g,m);mesh.frustumCulled=false;return mesh;
}
function makeSky(){
  const m=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{},vertexShader:`varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`,
   fragmentShader:`${GLSL} uniform vec3 uZen,uHor,uSunC,uSunD;uniform float uCloud,uLight;varying vec3 vD;
   void main(){vec3 d=normalize(vD);float u=max(d.y,0.);vec3 c=mix(uHor,uZen,pow(smoothstep(0.,.75,u),.62));
    float sd=max(0.,dot(d,uSunD));c+=uSunC*(pow(sd,350.)*3.+pow(sd,9.)*.10);
    vec2 p=d.xz/(u+.16);vec2 mv=vec2(uTime*.006,uTime*.002);float f=fbm(p*1.1+mv)*.7+fbm(p*2.9-mv)*.3;
    float cl=smoothstep(.72-uCloud*.46,.92-uCloud*.25,f)*smoothstep(.0,.10,u);float li=smoothstep(.3,.75,fbm(p*1.1+mv+uSunD.xz*.16)*.9);
    vec3 cc=mix(mix(uHor,uSunC,.35)*1.08,mix(uZen,uHor,.45)*.82,li);c=mix(c,cc,cl*.82);
    vec3 b=dab(vec2(atan(d.x,-d.z)*7.,d.y*13.));c*=1.+(b.x-.5)*.055;gl_FragColor=vec4(c,1.);}`});
  shareAll(m);const k=new THREE.Mesh(new THREE.SphereGeometry(900,32,20),m);k.frustumCulled=false;k.renderOrder=-1;return k;
}

/* ---------- houses ---------- */
const WALLS=['#efe7d4','#e7dcc0','#d9dcd0','#cfd6d6','#e8d3b4','#dfe0cb','#c9b98f','#e9e4da','#b9c4b4','#d8c0a4'],SHUT=['#4f6a55','#3f5a5e','#6d4a35','#5f6f4f','#2f4a43','#7a3b2e'],ROOF=['#6b5f55','#57534f','#7d5a47','#5d6461','#6f5146'];
function roofOn(K,w,d,y,h,hip,col,wallc,ov=.55){const a=w/2+ov,b=d/2+ov,A=w/2,B=d/2;
  if(hip){const along=d>=w,r=Math.abs(d-w)/2+.2,p=along?[0,y+h,r]:[r,y+h,0],q=along?[0,y+h,-r]:[-r,y+h,0];
    if(along){K.tri([-a,y,b],[a,y,b],p,col,2).tri([a,y,-b],[-a,y,-b],q,col,2).quad([a,y,b],[a,y,-b],q,p,col,2).quad([-a,y,-b],[-a,y,b],p,q,col,2)}
    else{K.tri([a,y,b],[a,y,-b],p,col,2).tri([-a,y,-b],[-a,y,b],q,col,2).quad([-a,y,b],[a,y,b],p,q,col,2).quad([a,y,-b],[-a,y,-b],q,p,col,2)}
    K.box(0,y-.16,0,a*2,.16,b*2,'#e9e3d3')}
  else{K.quad([a,y,b],[a,y,-b],[0,y+h,-b],[0,y+h,b],col,2).quad([-a,y,-b],[-a,y,b],[0,y+h,b],[0,y+h,-b],col,2);
    K.tri([-A,y,B],[A,y,B],[0,y+h*A/a,B],wallc,1).tri([A,y,-B],[-A,y,-B],[0,y+h*A/a,-B],wallc,1);
    const L=Math.hypot(a,h),t=Math.atan2(h,a);for(const z of[b,-b]){K.box(-a/2,y+h/2-.1,z,L,.2,.08,'#f1ecdf',0,0,0,t);K.box(a/2,y+h/2-.1,z,L,.2,.08,'#f1ecdf',0,0,0,-t)}}
}
function win(K,x,y,z,ry,shut,w=.95,h=1.75){const c=Math.cos(ry),s=Math.sin(ry),at=(u,o)=>[x+u*c+o*s,z-u*s+o*c];
  let p=at(0,.03);K.box(p[0],y-.1,p[1],w+.26,h+.24,.08,'#f4efe2',0,ry);p=at(0,.08);K.box(p[0],y,p[1],w,h,.03,'#26343a',4,ry);
  p=at(0,.10);K.box(p[0],y+h/2-.03,p[1],w,.06,.04,'#f1ebdd',0,ry);K.box(p[0],y,p[1],.045,h,.04,'#f1ebdd',0,ry);
  for(const u of[-1,1]){p=at(u*(w/2+.34),.08);K.box(p[0],y-.04,p[1],.42,h+.1,.05,shut,1,ry)}}
function house(o){const r=rng(o.seed),{w,d,fl}=o,K=new Kit,H=fl*3.1+.25,wc=o.wall||WALLS[r()*WALLS.length|0],sh=o.shut||SHUT[r()*SHUT.length|0],rc=ROOF[r()*ROOF.length|0],tr='#f3eee1',pd=2.3;
  K.box(0,0,0,w+.1,.28,d+.1,tr).box(0,.28,0,w,H-.28,d,wc,1);
  for(const x of[-1,1])for(const z of[-1,1])K.box(x*w/2,.28,z*d/2,.2,H-.28,.2,tr);
  const n=w>8?4:3;for(let f=0;f<fl;f++){const y=1.05+f*3.1;
    for(let i=0;i<n;i++){const x=(i-(n-1)/2)*(w/n);if(f==0&&i==(n>>1)){K.box(x,.28,d/2+.05,1.1,2.35,.1,tr).box(x,.3,d/2+.1,.9,2.15,.05,sh)}else win(K,x,y,d/2,0,sh);win(K,x,y,-d/2,Math.PI,sh)}
    for(const q of[-1,1])for(let i=0;i<3;i++)win(K,q*w/2,y,(i-1)*d/3.1,q*Math.PI/2,sh)}
  /* porch, or a gallery on each floor */
  const z0=d/2,zf=d/2+pd;for(let f=0;f<Math.min(fl,o.gal?2:1);f++){const y=f*3.1;K.box(0,y+.02,z0+pd/2,w,.2,pd,'#a99878');
    for(let i=0;i<5;i++){const x=(i/4-.5)*(w-.3);K.box(x,y+.2,zf-.15,.17,2.75,.17,tr);K.box(x,y+2.55,zf-.15,.5,.12,.2,tr)}
    for(const u of[-1,1])if(f||o.gal)K.box(u*w*(f?0:.31),y+1.02,zf-.15,f?w-.3:w*.36,.08,.1,tr);
    if(f)for(let i=0;i<w*3.4;i++)K.box(-w/2+.25+i/3.4,y+.2,zf-.15,.05,.85,.05,tr);
    else for(const u of[-1,1])for(let i=0;i<w*1.2;i++)K.box(u*(w*.14+i/3.4*.98),.2,zf-.15,.05,.85,.05,tr);
    K.box(0,y+2.92,z0+pd/2,w+.3,.2,pd+.3,tr)}
  const yp=(o.gal&&fl>1?2:1)*3.1+.02;K.quad([-w/2-.3,yp,zf+.3],[w/2+.3,yp,zf+.3],[w/2+.1,yp+.75,z0],[-w/2-.1,yp+.75,z0],rc,2);
  const rh=o.hip?w*.36:w*.48;roofOn(K,w,d,H,rh,o.hip,rc,wc);
  K.box(w*.22,H+rh*.25,-d*.2,.6,rh*.95,.6,'#8a4a38',3).box(w*.22,H+rh*1.2,-d*.2,.75,.14,.75,'#9a6a55');
  const body=K.mesh(),L=new Kit,br=o.brick;
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x=(i/3-.5)*(w-.5),z=(j/3-.5)*(d-.5);if((i==1||i==2)&&(j==1||j==2))continue;br?L.box(x,0,z,.55,1,.55,'#9a5742',3):L.box(x,0,z,.2,1,.2,'#8f7356')}
  for(let i=0;i<5;i+=2)L.box((i/4-.5)*(w-.3),0,zf-.2,br?.42:.18,1,br?.42:.18,br?'#9a5742':'#8f7356',br?3:0);
  const legs=L.mesh(),S=new Kit;for(let i=0;i<9;i++)S.box(0,0,zf+.15+(8-i)*.26,1.6,(i+1)/9-.02,.27,'#cfc3a8').box(0,(i+1)/9-.03,zf+.17+(8-i)*.26,1.8,.03,.32,'#b6a07c');
  for(const u of[-1,1]){S.box(u*.95,0,zf+2.35,.13,1.25,.13,'#efe9da');S.quad([u*.9,.95,zf+2.4],[u*.9,1.08,zf+2.4],[u*.9,2,zf],[u*.9,1.87,zf],'#efe9da')}
  const steps=S.mesh(),braces=new Kit;if(!br)for(const z of[-d/2+.3,d/2-.3])for(let i=0;i<3;i++){const a=(i/3-.5)*(w-.5),b=((i+1)/3-.5)*(w-.5);braces.quad([a,0,z],[a,.06,z],[b,1,z],[b,.94,z],'#9c7f5e').quad([b,0,z],[b,.06,z],[a,1,z],[a,.94,z],'#9c7f5e')}
  const g=new THREE.Group;g.add(body,legs,steps);const cross=braces.p.length?braces.mesh():null;if(cross)g.add(cross);
  return Object.assign(g,{body,legs,steps,cross,o});
}
function farHouse(K,x,s,r,skirt=3){const w=6+r()*4,d=7+r()*5,f=r()<.45?2:1,H=f*3.1+.6,c=C(WALLS[r()*WALLS.length|0]).multiplyScalar(.95),rc=ROOF[r()*ROOF.length|0],h=w*.42,z=-s;
  const T=new Kit;T.box(0,-skirt,0,w,H+skirt,d,c,1);roofOn(T,w,d,H,h,r()<.5,rc,c,.4);
  for(let j=0;j<f;j++)for(let i=-1;i<=1;i++){for(const q of[-1,1]){T.box(i*w/3.3,1.3+j*3.1,q*d/2,.9,1.6,.1,'#2a373c',4);T.box(q*w/2,1.3+j*3.1,i*d/3.3,.1,1.6,.9,'#2a373c',4)}}
  const ry=(r()*4|0)*Math.PI/2,cs=Math.cos(ry),sn=Math.sin(ry);for(let i=0;i<T.k.length;i++){const a=T.p[i*3],b=T.p[i*3+2],e=T.n[i*3],g=T.n[i*3+2];K.p.push(x+a*cs+b*sn,T.p[i*3+1],z-a*sn+b*cs);K.n.push(e*cs+g*sn,T.n[i*3+1],-e*sn+g*cs);K.c.push(T.c[i*3],T.c[i*3+1],T.c[i*3+2]);K.k.push(T.k[i])}
}

/* ---------- people ---------- */
const SKIN=['#e2b594','#c98f68','#8a5a3c','#5f3d2a','#d9a67f','#74492f'];
function person(t,o={}){const sk=o.skin||SKIN[0],a=o.a||'#4a4f56',b=o.b||'#5b4a3a',hat=o.hat,g=new THREE.Group,K=new Kit;
  const long=t=='woman'||t=='girl',hip=.9;
  if(long){const len=o.short?.45:.06;K.turn(0,0,0,[[.30,len],[.31,len+.05],[.24,.5],[.15,.95],[.135,1.05]],b,0,11);if(o.apron)K.turn(0,0,.03,[[.27,.16],[.22,.5],[.14,.95]],'#ece6d8',0,9)}
  else K.turn(0,0,0,[[.14,.84],[.165,.92],[.155,1.04]],b,0,9,1.05,.8);
  K.turn(0,0,0,t=='worker'?[[.155,.98],[.17,1.15],[.19,1.35],[.15,1.46],[.06,1.5]]:long?[[.13,1.02],[.16,1.2],[.17,1.33],[.12,1.45],[.05,1.5]]:[[.19,.78],[.17,1.0],[.19,1.2],[.205,1.37],[.15,1.47],[.06,1.5]],a,0,10,1.1,.78);
  if(t=='worker')for(const u of[-1,1])K.box(u*.09,1.0,.0,.035,.47,.31,'#3a3029');
  K.tube(0,1.46,0,.05,.05,.1,sk).ball(0,1.63,.01,.092,.12,.105,sk,0,2).ball(0,1.66,-.025,.1,.105,.1,o.hair||'#2c211a',0,1).box(0,1.605,.11,.03,.035,.03,sk);
  if(long)K.ball(0,1.7,-.1,.06,.055,.06,o.hair||'#2c211a',0,1);
  if(hat=='straw'||hat=='felt'||hat=='wide'){const c=hat=='felt'?'#3a342e':hat=='wide'?(o.hc||'#efe3c6'):'#e2cd97',R=hat=='wide'?.27:.17;K.tube(0,1.715,0,R,R,.018,c,0,12).tube(0,1.72,0,.1,.095,hat=='wide'?.09:.11,c,0,10).tube(0,1.725,0,.104,.104,.03,hat=='straw'?'#26303f':'#7a3b2e',0,10)}
  if(hat=='cap')K.ball(0,1.73,0,.115,.05,.12,'#544c42',0,1).box(0,1.705,.12,.14,.015,.09,'#544c42');
  if(o.basket)K.turn(.0,1.0,.3,[[.16,0],[.24,.2],[.25,.22]],'#b08a55',0,10).ball(0,1.22,.3,.2,.07,.2,'#f4f0e6',0,1);
  if(o.parasol)K.tube(.22,1.2,.14,.012,.012,.95,'#6a5138').turn(.22,2.1,.14,[[.55,-.16],[.3,.0],[.02,.07]],o.parasol,0,10);
  if(o.towel)K.box(-.2,1.28,.05,.16,.28,.24,'#f1ead9');
  g.add(K.mesh());
  const limb=(x,y,r0,r1,l,c,end,foot)=>{const k=new Kit;k.tube(0,-l,0,r1,r0,l,c,0,7);if(foot)k.box(0,-l-.05,.05,.09,.08,.24,o.bare?sk:end);else k.ball(0,-l-.03,0,.042,.055,.042,sk,0,1);const m=k.mesh();m.position.set(x,y,0);g.add(m);return m};
  if(!long||o.short)g.L=[limb(-.085,hip,.085,.06,.84,o.bare&&long?sk:b,'#2b2320',1),limb(.085,hip,.085,.06,.84,o.bare&&long?sk:b,'#2b2320',1)];
  else g.L=[];
  const sl=o.bareArm?sk:a;g.A=[limb(-.19,1.4,.062,.04,.55,sl),limb(.19,1.4,.062,.04,.55,sl)];
  g.A[0].rotation.z=-.16;g.A[1].rotation.z=.16;if(o.basket||o.hold)for(const m of g.A)m.rotation.x=-1.0;
  g.scale.setScalar(o.size||1);g.o=o;return g}
function stride(g,ph,amt){if(g.L.length){g.L[0].rotation.x=Math.sin(ph)*.55*amt;g.L[1].rotation.x=-Math.sin(ph)*.55*amt}
  if(!g.o.basket&&!g.o.hold&&!g.o.work){g.A[0].rotation.x=-Math.sin(ph)*.45*amt;g.A[1].rotation.x=Math.sin(ph)*.45*amt}}
