/* Kolmanskop walk, part 1: small maths, the painter's shader, and the kit that builds shapes.
   Places: x is right (+) / left (-) of the middle of the street. s is metres from the railway, up the street.
   In three.js z = -s. Heights are metres.
   T is the one time value that scrolling moves. Every built piece knows when it is born and when it goes. */
'use strict';

/* ---------- small maths ---------- */
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const rng = seed => () => {
  seed = seed + 0x6D2B79F5 | 0;
  let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
};
const colour = h => new THREE.Color(h);
const tone = (a, b, k) => colour(a).lerp(colour(b), k);
const PI = Math.PI, TAU = PI * 2;
/* a value that follows keys [time, value] smoothly */
const track = keys => t => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) {
    const a = keys[i - 1], b = keys[i];
    return lerp(a[1], b[1], ss(a[0], b[0], t));
  }
  return keys[keys.length - 1][1];
};

/* ---------- numbers shared by all shaders ---------- */
const U = {
  time: { value: 0 }, T: { value: 0 }, Age: { value: 0 }, AgeIn: { value: 0 },
  Zen: { value: colour('#5f93c0') }, Hor: { value: colour('#d9e3df') }, SunC: { value: colour('#fff') },
  SunD: { value: new THREE.Vector3(0, 1, 0) }, Light: { value: 1 }, Cloud: { value: .3 }, FogD: { value: .003 }, Star: { value: 0 },
  Wind: { value: .2 }, Lamp: { value: 0 }, LampS: { value: -99 },
  Built: { value: 0 }, Bury: { value: 0 }, RailSand: { value: 0 }, Dig: { value: new THREE.Vector4(0, 0, 0, 1) },
  Soft: { value: 0 }, Sweep: { value: -99 }, Prints: { value: 0 }, Hyena: { value: 0 },
  Hmap: { value: null }, Cut: { value: Array.from({ length: 4 }, () => new THREE.Vector4(0, 0, 0, 0)) },
  Rc: { value: new THREE.Vector3(0, -99, 0) }, Rh: { value: new THREE.Vector3(5, 2, 5) },
  Rl: { value: [new THREE.Vector4(0, -99, 0, 0), new THREE.Vector4(0, -99, 0, 0), new THREE.Vector4(0, -99, 0, 0)] },
  Rw: { value: Array.from({ length: 10 }, () => new THREE.Vector4(0, -99, 0, 0)) },
};
const shareAll = sh => { for (const k in U) sh.uniforms['u' + k] = U[k]; };

/* street lamps stand at x = LAMP_X, every LAMP_D metres from LAMP_0 */
const LAMP_X = -5.9, LAMP_0 = 30, LAMP_D = 25, LAMP_N = 8, LAMP_H = 4.5;

const GLSL = `
uniform float uTime,uT;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h2(vec2 p){float n=h1(p);return vec2(n,h1(p+n+7.1));}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.55+vn(p*2.1+3.7)*.3+vn(p*4.3+9.2)*.15;}
/* brush dabs: the nearest stretched cell gives each dab its own tone */
vec3 dab(vec2 p){vec2 q=p;q.x+=vn(p*.6)*1.2;q*=vec2(1.,2.6);vec2 i=floor(q),f=fract(q);float d=9.;vec2 id=i;
  for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++){vec2 o=vec2(float(a),float(b));vec2 r=o+h2(i+o)-f;float e=dot(r,r);if(e<d){d=e;id=i+o;}}
  return vec3(h1(id+1.3),h1(id+8.7),d);}
vec3 painted(vec3 c,vec2 p,float amt){vec3 a=dab(p*1.5),b=dab(p.yx*4.7+5.);
  float v=(a.x-.5)*.24+(b.x-.5)*.17;c*=1.+v*amt;c+=c*vec3(.10,.01,-.12)*(a.y-.5)*1.5*amt;return c;}
`;

/* sand: wind ripples, grains and colour; used outside and indoors */
const SAND_GLSL = `
/* ripple height: long wavy crests, steep on the side away from the wind */
float ripple(vec2 p){
  float w=vn(p*.45)*2.6+vn(p*1.3+4.)*.9;
  float a=p.y*5.2+p.x*1.5+w*2.2;
  float r=sin(a+.55*sin(a));
  float b=sin(p.y*3.1-p.x*2.3+w*3.);
  return r*.62+b*.24*vn(p*.8+9.);
}
vec3 sandColour(vec2 p,float near,float r){
  vec3 c=mix(vec3(.66,.455,.265),vec3(.78,.585,.37),fbm(p*.11+3.));
  c=mix(c,vec3(.60,.40,.235),smoothstep(.5,.8,fbm(p*.33+11.))*.5);
  c*=1.+r*.085*near;
  float g=h1(floor(p*130.));c*=1.+(g-.5)*.17*near*near;
  vec2 pi_=floor(p*17.),pf=fract(p*17.)-.5-(h2(pi_)-.5)*.5;float peb=step(.972,h1(pi_+2.))*smoothstep(.20,.11,length(pf));c=mix(c,c*(.5+.5*h1(pi_+5.)),peb*near*.7);
  return c;
}
`;

/* ---------- life of a piece: how it arrives and how it goes ----------
   life = (born, gone, way + distance/20)
   way 0: always there. 1: born and gone vary along the piece, it is cut at the line (walls rise, rails run out).
   way 2: comes down into place from above. 3: comes up out of the ground. 4: slides in from the street side. */
const LIFE_VERTEX = `
  float way_=floor(life.z+.001),off_=0.;vLife=vec2(-1e3,1e3);
  if(way_==1.)vLife=life.xy;
  else if(way_>1.){float far_=fract(life.z+.001)*20.,k=1.-clamp((uT-life.x)/.15,0.,1.),f=clamp((uT-life.y)/.16,0.,1.);
    if(uT<life.x||uT>=life.y+.16)off_=1.;
    if(way_==3.)transformed.y-=far_*k*k;else transformed.y+=far_*k*k;
    transformed.y-=f*f*3.2;}`;
const LIFE_FRAGMENT = `if(vLife.x>-900.){float j_=(h1(floor(vec2(vP.x+vP.z,vP.y)*vec2(2.3,4.4)))-.5)*.05;if(uT<vLife.x+j_||uT>vLife.y+j_)discard;}`;

/* ---------- the painted materials ----------
   Kinds of surface, kept in the fourth colour number: */
const KIND = {
  plain: 0, boards: 1, iron: 2, plaster: 3, glass: 4, stone: 5, rubble: 6, trim: 7, lamp: 8, wood: 9, metal: 10,
  cloth: 11, skin: 12, sack: 13, leather: 14, twig: 15, wallpaper: 16, floor: 17, rug: 18, tiles: 19, wallpaint: 20,
  ice: 21, brick: 22, sand: 23, hair: 24, dark: 25, ceiling: 26, panel: 27, scrub: 28
};

function paintShader(sh, inside) {
  shareAll(sh);
  sh.vertexShader = sh.vertexShader
    .replace('#include <common>', `#include <common>
      attribute vec4 tint;attribute vec3 life;uniform float uT,uTime,uWind;varying vec4 vTint;varying vec3 vP,vN,vG;varying vec2 vLife;`)
    .replace('#include <begin_vertex>', `#include <begin_vertex>
      vTint=vec4(tint.rgb*tint.rgb,tint.a*255.);vP=position;vN=normal;
      #ifdef USE_INSTANCING
        vP.xz+=instanceMatrix[3].xz*.37;
      #endif
      ${LIFE_VERTEX}`)
    .replace('#include <project_vertex>', `#include <project_vertex>
      vec4 g_=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        g_=instanceMatrix*g_;
      #endif
      vG=(modelMatrix*g_).xyz;if(off_>.5)gl_Position=vec4(0.,0.,-9.,1.);`);
  let f = sh.fragmentShader
    .replace('#include <common>', `#include <common>
      ${GLSL}${SAND_GLSL}
      uniform float uAge,uAgeIn,uLamp,uLampS,uLight,uWind,uPrints;uniform vec3 uHor,uZen,uSunD,uSunC;uniform vec3 uRc,uRh;uniform vec4 uRl[3],uRw[10];
      varying vec4 vTint;varying vec3 vP,vN,vG;varying vec2 vLife;float k_;vec3 bump_=vec3(0.),glow_=vec3(0.);
      vec3 cells(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;vec2 id=i;
        for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y));vec2 r=o+.15+.7*h2(i+o)-f;float e=dot(r,r);if(e<a){b=a;a=e;id=i+o;}else if(e<b)b=e;}
        return vec3(sqrt(b)-sqrt(a),h1(id+3.1),h1(id+9.4));}
      ${inside ? PRINT_GLSL : ''}
      /* paint that flakes: colour c over older coats */
      vec3 flake(vec3 c,vec2 p,float age){
        float n=fbm(p*1.15+2.)*.62+fbm(p*5.3)*.38;
        float e1=smoothstep(.74-.17*age,.755-.17*age,n),rim=smoothstep(.72-.17*age,.74-.17*age,n)-e1;
        float m=fbm(p*.8+31.);vec3 under=mix(vec3(.235,.27,.36),vec3(.44,.39,.33),smoothstep(.42,.58,m));
        under=mix(under,vec3(.38,.10,.06),smoothstep(.66,.70,fbm(p*3.1+17.)));
        c=mix(c,c*.55,rim*.7*step(.02,age));return mix(c,under*(.85+.3*vn(p*23.)),e1*step(.02,age));}
      `)
    .replace('#include <color_fragment>', `
      k_=floor(vTint.a+.5);${LIFE_FRAGMENT}
      vec3 an=abs(vN);vec2 uv_=an.y>.7?vP.xz:an.x>an.z?vP.zy:vP.xy;vec3 c_=vTint.rgb;
      float dist_=length(vViewPosition),near_=clamp(1.-dist_/60.,0.,1.),close_=clamp(1.-dist_/14.,0.,1.),amt_=1.;
      float age_=${inside ? 'uAgeIn' : 'uAge'};
      vec3 axis_=an.x>an.z?vec3(0.,0.,1.):vec3(1.,0.,0.);float al_=an.x>an.z?vP.z:vP.x;
      if(k_==1.){float l=fract(vP.y/.17);c_*=mix(1.,mix(.66,1.05,smoothstep(0.,.22,l)),near_);c_*=.9+.2*vn(vec2(al_*1.2,vP.y*22.));c_=mix(c_,vec3(.29,.25,.20)*(.8+.4*vn(vec2(al_*.8,vP.y*17.))),age_*.75*smoothstep(.3,.6,fbm(uv_*.9)));}
      else if(k_==2.){float ph=al_*57.;bump_+=axis_*cos(ph)*.62*near_;c_*=1.+.07*sin(ph)*near_;
        float sh_=h1(vec2(floor(al_/.82),3.));c_*=.90+.2*sh_;c_*=mix(1.,.72,smoothstep(.03,.0,abs(fract(al_/.82)-.5)-.47)*near_);
        float r=fbm(vec2(al_*1.1,uv_.y*.5+vP.x*.11))*.7+.3*vn(vec2(al_*6.,uv_.y*.7));float ru=smoothstep(.72-.36*age_,.86-.28*age_,r+sh_*.18*age_);
        c_=mix(c_,mix(vec3(.27,.105,.05),vec3(.40,.20,.11),vn(uv_*3.)),ru*(.25+.75*age_));}
      else if(k_==3.){float g=vn(uv_*26.);c_*=1.+(g-.5)*.22*close_;c_*=.93+.15*fbm(uv_*.7);bump_+=(vec3(vn(uv_*19.),vn(uv_*19.+7.),vn(uv_*19.+13.))-.5)*.5*close_;
        float st=fbm(vec2(al_*1.7,vP.y*.18+5.));c_*=1.-.34*age_*smoothstep(.45,.8,st);
        float n=fbm(uv_*.42+7.)*.66+fbm(uv_*2.1)*.34;float e=smoothstep(.70-.17*age_,.72-.17*age_,n)*step(.03,age_);
        c_=mix(c_,vec3(.33,.285,.225)*(.8+.45*vn(uv_*9.)),e*.85);
        vec2 cq=uv_*vec2(.55,.22)+.22*vn(uv_*2.3)+.05*vn(uv_*9.);float ck=abs(fract(cq.x+cq.y*.6)-.5);c_*=1.-.42*smoothstep(.006,.0,ck)*smoothstep(.52,.66,vn(uv_*.6+3.))*near_*smoothstep(.2,.6,age_);}
      else if(k_==5.){c_*=.88+.22*fbm(uv_*1.1);c_*=1.+(vn(uv_*31.)-.5)*.14*close_;bump_+=(vec3(vn(uv_*13.),0.,vn(uv_*13.+5.))-.5)*.25*close_;c_*=1.-.2*age_*fbm(uv_*2.);}
      else if(k_==6.){vec3 q=cells(uv_*vec2(3.1,4.3));float mo=smoothstep(.16,.07,q.x);vec3 a=mix(vec3(.47,.37,.245),vec3(.36,.345,.31),step(.55,q.y));a=mix(a,vec3(.56,.50,.40),step(.82,q.y));
        c_=a*(.68+.55*q.z)*(.85+.3*vn(uv_*11.));c_=mix(c_,vec3(.47,.41,.32),mo*.85);bump_+=vec3(vn(uv_*7.)-.5,.35*(1.-mo),vn(uv_*7.+3.)-.5)*.5*near_;}
      else if(k_==7.){c_*=.96+.07*vn(uv_*7.);c_=mix(c_,flake(c_,uv_*1.7,age_),.9);c_*=1.-.15*age_;}
      else if(k_==9.){float g=vn(vec2((uv_.x+uv_.y)*2.1,(uv_.x-uv_.y)*21.))*.5+vn(vec2(uv_.x*19.,uv_.y*19.))*.5;c_*=.82+.34*g;c_=mix(c_,vec3(.33,.285,.235)*(.75+.5*g),age_*.6);}
      else if(k_==10.){c_=mix(c_,mix(vec3(.23,.10,.055),vec3(.36,.175,.09),vn(uv_*8.)),smoothstep(.42,.72,fbm(uv_*2.3)+.35*age_)*.8);}
      else if(k_==11.){float w=vn(vec2(uv_.x*9.,uv_.y*3.5+vP.z*5.));c_*=.90+.2*w;c_*=1.+.05*sin(uv_.x*900.)*sin(uv_.y*900.)*close_;amt_=.28;}
      else if(k_==12.){c_*=.97+.06*vn(uv_*40.);amt_=.16;}
      else if(k_==13.){vec2 w=uv_*95.;c_*=.82+.13*sin(w.x)*near_+.13*sin(w.y)*near_+.2*vn(uv_*6.);amt_=.5;}
      else if(k_==14.){c_*=.85+.3*vn(uv_*9.);amt_=.35;}
      else if(k_==24.){c_*=.78+.44*vn(vec2(vP.x*120.+vP.z*60.,vP.y*14.));amt_=.2;}
      else if(k_==15.||k_==28.){c_*=.75+.5*h1(floor(vP.xz*6.)+floor(vP.y*6.));}
      else if(k_==22.){float r=vP.y/.085;vec2 b=vec2(uv_.x/.25+.5*floor(r),r);vec2 q=fract(b);float m=step(.06,q.x)*step(.14,q.y);c_*=mix(1.,mix(1.25,.84+.32*h1(floor(b)),m),near_);c_*=1.-.25*age_*fbm(uv_*2.);}
      else if(k_==23.){float r=ripple(vP.xz*1.6);c_=sandColour(vG.xz,close_,r)*1.0;bump_+=vec3(ripple(vP.xz*1.6+vec2(.05,0.))-r,0.,ripple(vP.xz*1.6+vec2(0.,.05))-r)*2.2*close_;}
      ${inside ? `if(k_==23.&&uPrints>.01&&dist_<12.){vec2 p=vec2(vG.x,-vG.z);float d=step_(p,-11.5+.45*sin(p.y*.42),.66,.11,.145,.055)+.8*step_(p+vec2(0.,.31),-12.3+.5*sin(p.y*.3+1.),.70,.12,.14,.055);float q=paw(p,-9.9+.7*sin(p.y*.5+.6),.44)+paw(p+vec2(0.,.2),-9.72+.7*sin(p.y*.5+.6),.44);
        c_*=1.-.34*max(d,0.)*uPrints-.30*q*uPrints;c_*=1.-.14*min(d,0.)*uPrints;}` : ''}
      if(k_==21.){float n=fbm(vP.xy*5.+vP.z*4.);c_=mix(vec3(.40,.56,.60),vec3(.82,.90,.90),smoothstep(.3,.7,n));glow_+=c_*.16*uLight;bump_+=(vec3(n)-.5)*.5;}
      else if(k_==25.){c_*=.5+.5*fbm(uv_*2.);}
      else if(k_==16.){ /* wallpaper: stripes and small flowers; it fades stripe by stripe, then hangs loose */
        float i=floor(uv_.x/.24),st=step(.5,fract(uv_.x/.48));vec2 g=vec2(fract(uv_.x/.24)-.5,fract(vP.y/.34+.5*i)-.5);
        float l=length(g*vec2(1.,1.42)),fl=smoothstep(.20,.17,l)-.7*smoothstep(.10,.07,l);float leaf=smoothstep(.05,.02,abs(g.x-.16*sin(g.y*6.28)))*.55;
        vec3 p0=c_*mix(.88,1.06,st);p0=mix(p0,c_*vec3(.50,.62,.50),leaf*near_);p0=mix(p0,vec3(.55,.20,.15),clamp(fl,0.,1.)*near_*.85);
        float fd=smoothstep(h1(vec2(i,4.))*.62,h1(vec2(i,4.))*.62+.3,age_);vec3 pale=mix(vec3(.60,.52,.38),vec3(.50,.46,.38),vn(uv_*1.5));p0=mix(p0,mix(pale,p0,.22),fd*.92);
        float tear=smoothstep(.0,.03,age_*1.25-.28-h1(vec2(i,9.))*.75-.35*vn(vec2(uv_.x*5.,vP.y*1.7)))*step(.01,age_);
        c_=mix(p0,mix(vec3(.30,.33,.36),vec3(.47,.41,.33),fbm(uv_*2.))*(.85+.3*vn(uv_*13.)),tear*.95);}
      else if(k_==20.){ /* painted plaster walls, with a darker foot and a stencilled line */
        float y=vP.y;vec3 w=c_*(.94+.12*fbm(uv_*1.3));float foot=step(y,1.18);w=mix(w,w*vec3(.72,.78,.80),foot);
        float ln=step(abs(y-1.22),.028)+step(abs(y-1.52),.012);w=mix(w,c_*vec3(.38,.40,.40),clamp(ln,0.,1.)*near_);
        vec2 q=vec2(fract(uv_.x/.26)-.5,(y-1.37)/.26);float dm=abs(q.x)+abs(q.y)*.85;float mo=step(dm,.33)-step(dm,.20)+step(length(q),.07)+step(length(abs(q)-vec2(.45,0.)),.06);w=mix(w,c_*vec3(.45,.40,.36),clamp(mo,0.,1.)*near_*.85);
        float dust=age_*(1.-smoothstep(0.,3.4,y))*.18;w=mix(w,vec3(.62,.50,.35),dust);c_=flake(w,uv_,age_);
        vec2 cq=uv_*vec2(.5,.2)+.22*vn(uv_*2.3)+.05*vn(uv_*9.);float ck=abs(fract(cq.x+cq.y*.7)-.5);c_*=1.-.4*smoothstep(.005,.0,ck)*smoothstep(.45,.6,vn(uv_*.7+3.))*age_;}
      else if(k_==26.){c_*=.93+.12*fbm(uv_*1.5);c_=mix(c_,flake(c_,uv_*.8+5.,age_),.9);c_*=mix(1.,.8+.2*smoothstep(0.,.05,fract(uv_.x/.9)),.6);}
      else if(k_==17.){float b=floor(uv_.x/.15),e=fract(uv_.x/.15);c_*=.76+.42*h1(vec2(b,floor(uv_.y/2.3+h1(vec2(b,3.)))));c_*=.55+.45*smoothstep(0.,.08,e);c_*=.86+.26*vn(vec2(uv_.x*42.,uv_.y*1.4));c_=mix(c_,vec3(.40,.35,.28),age_*.5);}
      else if(k_==27.){c_*=.70+.30*smoothstep(0.,.12,fract(al_/.13));c_*=.88+.22*vn(vec2(al_*30.,vP.y*1.6));c_=mix(c_,flake(c_,uv_,age_),.8);}
      else if(k_==18.){vec2 g=fract(uv_/.5)-.5;float q=abs(g.x)+abs(g.y);c_=mix(c_,vec3(.55,.42,.24),smoothstep(.05,.0,abs(q-.33)));c_=mix(c_,vec3(.07,.12,.15),step(q,.14));amt_=.5;}
      else if(k_==19.){vec2 g=uv_/.2;vec2 f=abs(fract(g)-.5);float ch=mod(floor(g.x)+floor(g.y),2.);c_=mix(c_,c_*vec3(.42,.46,.48),ch);c_*=1.-.35*step(.47,max(f.x,f.y))*near_;c_*=.92+.14*h1(floor(g));amt_=.5;}
      if(k_==4.){ /* glass: sky in it when new, sand-blown and blind when old */
        float d=vn(vP.xy*1.3+vP.z*1.7);vec3 V=normalize(vG-cameraPosition);vec3 N=normalize(vN);float fr=.16+.5*pow(1.-abs(dot(V,N)),3.);
        vec3 r=reflect(V,N);c_=mix(vec3(.045,.06,.07),mix(uHor,uZen,clamp(r.y*1.5+.15,0.,1.))*.8*uLight,fr+.10*smoothstep(.5,.7,d));
        float blind=clamp(age_*1.15,0.,1.)*(.35+.65*smoothstep(.25,.6,fbm(vP.xy*2.3+vP.z)));c_=mix(c_,vec3(.46,.42,.36)*(.85+.3*vn(uv_*17.)),blind);
        ${inside ? 'if((blind-.34)*1.3<h1(floor(vP.xy*240.)+floor(vP.z*240.))+.05&&blind<.9)discard;' : ''}
        float on=step(.1,vTint.r);glow_+=vec3(1.,.60,.24)*uLamp*on*(.55+.35*smoothstep(0.,1.2,fract(vP.y*.31)))*(1.-.6*blind);}
      if(k_==8.){glow_+=vTint.rgb*(.10+1.9*uLamp*step(-vG.z,uLampS));}
      diffuseColor.rgb=k_==4.||k_==8.?c_:painted(c_,uv_*${inside ? '1.8' : '1.25'},amt_*${inside ? '(k_==23.?.35:.6)' : '.85'});`)
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      if(!(dot(vNormal,vNormal)>.01))normal=normalize(vViewPosition);normal=normalize(normal+(viewMatrix*vec4(bump_,0.)).xyz);`)
    .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=glow_;');
  /* light: street lamps outside; daylight from windows and room lamps inside */
  f = f.replace('#include <lights_fragment_end>', inside ? `#include <lights_fragment_end>
      {vec3 N=inverseTransformDirection(normal,viewMatrix);vec3 q=max(uRh-abs(vG-uRc),0.);float a=min(q.x,q.z),ao=(.50+.50*smoothstep(0.,.7,a))*(.62+.38*smoothstep(0.,.5,q.y));
       vec3 sky_=vec3(0.);for(int i=0;i<10;i++){if(uRw[i].w<=0.)continue;vec3 d=uRw[i].xyz-vG;float L=dot(d,d);sky_+=uRw[i].w*max(dot(N,normalize(d))*.72+.28,0.)/(1.+L*.42);}
       reflectedLight.indirectDiffuse*=.34*ao;
       reflectedLight.indirectDiffuse+=diffuseColor.rgb*mix(uHor,vec3(1.,.90,.74),.45)*sky_*.80*ao*uLight*uLight;
       for(int i=0;i<3;i++){if(uRl[i].w<=0.)continue;vec3 d=uRl[i].xyz-vG;float L=length(d);reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.63,.30)*uRl[i].w*(max(dot(N,d/L),0.)*.75+.25)/(.45+L*L*.20);}}`
    : `#include <lights_fragment_end>
      if(uLamp>.01){vec3 N=inverseTransformDirection(normal,viewMatrix);float s_=-vG.z;float i_=clamp(floor((s_-${LAMP_0}.)/${LAMP_D}.+.5),0.,${LAMP_N - 1}.);
       for(int j=-1;j<=1;j++){float ls=${LAMP_0}.+${LAMP_D}.*(i_+float(j));if(ls>uLampS||ls<20.)continue;vec3 d=vec3(${(LAMP_X + .9).toFixed(2)},6.2*smoothstep(-6.,236.,ls)+${LAMP_H.toFixed(2)},-ls)-vG;float L=dot(d,d);
        reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.62,.28)*uLamp*9.*max(dot(N,d/sqrt(L))*.8+.2,0.)/(3.+L);}}`);
  sh.fragmentShader = f;
}
const paint = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
const inner = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
paint.onBeforeCompile = sh => paintShader(sh, false); paint.customProgramCacheKey = () => 'paint-out';
inner.onBeforeCompile = sh => paintShader(sh, true); inner.customProgramCacheKey = () => 'paint-in';
/* shadows must know which pieces are there */
const shade = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide });
shade.onBeforeCompile = sh => {
  shareAll(sh);
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 tint;attribute vec3 life;uniform float uT;varying vec2 vLife;varying vec3 vP;varying float vK;')
    .replace('#include <begin_vertex>', `#include <begin_vertex>\nvP=position;vK=tint.a*255.;${LIFE_VERTEX}`)
    .replace('#include <project_vertex>', '#include <project_vertex>\nif(off_>.5)gl_Position=vec4(0.,0.,-9.,1.);');
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\n${GLSL}varying vec2 vLife;varying vec3 vP;varying float vK;`)
    .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\nif(abs(vK-4.)<.5)discard;${LIFE_FRAGMENT}`);
};

/* ---------- a kit for building shapes ---------- */
const _v = new THREE.Vector3(), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _n3 = new THREE.Matrix3();
const colourCache = new Map();
const asColour = c => { if (c.isColor) return c; let q = colourCache.get(c); if (!q) colourCache.set(c, q = colour(c)); return q; };
const geoCache = new Map();
const cached = (key, make) => { let g = geoCache.get(key); if (!g) { g = make(); if (g.index) g = g.toNonIndexed(); geoCache.set(key, g); } return g; };
const FOREVER = 900;
const BOX_F = [ /* six faces: normal, then four corners */
  [0, 0, 1, -1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1], [0, 0, -1, 1, -1, -1, -1, -1, -1, -1, 1, -1, 1, 1, -1],
  [1, 0, 0, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1, 1, 1], [-1, 0, 0, -1, -1, -1, -1, -1, 1, -1, 1, 1, -1, 1, -1],
  [0, 1, 0, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1], [0, -1, 0, -1, -1, -1, 1, -1, -1, 1, -1, 1, -1, -1, 1]];

class Kit {
  constructor(size = 3000) { this.n = 0; this.room(size); this.frames = []; this.M = null; this.lf = [0, 0, 0]; this.lifeAt = null; }
  room(size) {
    const grow = (a, T, k) => { const b = new T(size * k); if (a) b.set(a); return b; };
    this.P = grow(this.P, Float32Array, 3); this.N = grow(this.N, Int16Array, 3); this.C = grow(this.C, Uint8Array, 4); this.L = grow(this.L, Float32Array, 3); this.size = size;
  }
  /* local frames: everything added after push() is placed by it, until pop() */
  push(x, y, z, ry = 0, rx = 0, rz = 0) { const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1)); this.frames.push(this.M); this.M = this.M ? this.M.clone().multiply(m) : m; return this; }
  pop() { this.M = this.frames.pop(); return this; }
  /* life of the pieces that follow */
  always() { this.lf = [0, 0, 0]; this.lifeAt = null; return this; }
  drop(born, gone = FOREVER, from = 1) { if (Kit.stretch && gone < FOREVER) gone = Kit.stretch(gone); this.lf = [born, gone, 2 + Math.min(.95, from / 20)]; this.lifeAt = null; return this; }
  sprout(born, gone = FOREVER, from = 1) { this.lf = [born, gone, 3 + Math.min(.95, from / 20)]; this.lifeAt = null; return this; }
  /* born (and gone) as a function of the local place: walls rise, rails run out */
  along(born, gone = null) { this.lifeAt = (x, y, z) => [born(x, y, z), gone ? gone(x, y, z) : FOREVER]; this.lf = [0, 0, 1.01]; return this; }
  vert(x, y, z, nx, ny, nz, c, kind) {
    if (this.n >= this.size) this.room(this.size * 2);
    const i = this.n++, i3 = i * 3, i4 = i * 4, M = this.M; let l = this.lf;
    if (this.lifeAt) { const b = this.lifeAt(x, y, z); l = [b[0], b[1], 1.01]; }
    if (M) { const e = M.elements, X = x, Y = y, Z = z, a = nx, b = ny, d = nz; x = e[0] * X + e[4] * Y + e[8] * Z + e[12]; y = e[1] * X + e[5] * Y + e[9] * Z + e[13]; z = e[2] * X + e[6] * Y + e[10] * Z + e[14]; nx = e[0] * a + e[4] * b + e[8] * d; ny = e[1] * a + e[5] * b + e[9] * d; nz = e[2] * a + e[6] * b + e[10] * d; }
    this.P[i3] = x; this.P[i3 + 1] = y; this.P[i3 + 2] = z; this.N[i3] = nx * 32767; this.N[i3 + 1] = ny * 32767; this.N[i3 + 2] = nz * 32767;
    this.C[i4] = Math.sqrt(clamp(c.r)) * 255; this.C[i4 + 1] = Math.sqrt(clamp(c.g)) * 255; this.C[i4 + 2] = Math.sqrt(clamp(c.b)) * 255; this.C[i4 + 3] = kind;
    this.L[i3] = l[0]; this.L[i3 + 1] = l[1]; this.L[i3 + 2] = l[2];
  }
  add(geo, m, col, kind = 0) {
    const a = geo.attributes.position, b = geo.attributes.normal, c = asColour(col); _n3.getNormalMatrix(m);
    for (let i = 0; i < a.count; i++) { _v.fromBufferAttribute(b, i).applyMatrix3(_n3).normalize(); const nx = _v.x, ny = _v.y, nz = _v.z; _v.fromBufferAttribute(a, i).applyMatrix4(m); this.vert(_v.x, _v.y, _v.z, nx, ny, nz, c, kind); }
    return this;
  }
  /* a box that stands on y */
  box(x, y, z, w, h, d, col, kind = 0, ry = 0, rx = 0, rz = 0) {
    const c = asColour(col), a = w / 2, b = h / 2, e = d / 2, turn = ry || rx || rz; y += b;
    if (turn) { _m.makeRotationFromEuler(_e.set(rx, ry, rz)); }
    const r = _m.elements;
    for (const f of BOX_F) {
      let nx = f[0], ny = f[1], nz = f[2]; const q = [];
      for (let i = 0; i < 4; i++) { let X = f[3 + i * 3] * a, Y = f[4 + i * 3] * b, Z = f[5 + i * 3] * e; if (turn) { const p = X, o = Y, t = Z; X = r[0] * p + r[4] * o + r[8] * t; Y = r[1] * p + r[5] * o + r[9] * t; Z = r[2] * p + r[6] * o + r[10] * t; } q.push([x + X, y + Y, z + Z]); }
      if (turn) { const p = nx, o = ny, t = nz; nx = r[0] * p + r[4] * o + r[8] * t; ny = r[1] * p + r[5] * o + r[9] * t; nz = r[2] * p + r[6] * o + r[10] * t; }
      for (const i of [0, 1, 2, 0, 2, 3]) this.vert(q[i][0], q[i][1], q[i][2], nx, ny, nz, c, kind);
    }
    return this;
  }
  /* a beam from point a to point b */
  beam(a, b, w, h, col, kind = 9) {
    const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), L = d.length(); if (L < 1e-4) return this; d.divideScalar(L);
    const up = Math.abs(d.y) > .95 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0), r = new THREE.Vector3().crossVectors(up, d).normalize(), u = new THREE.Vector3().crossVectors(d, r);
    const m = new THREE.Matrix4().makeBasis(r, u, d).setPosition(A.addScaledVector(d, L / 2)); return this.add(cached('box', () => new THREE.BoxGeometry(1, 1, 1)), m.multiply(_m.makeScale(w, h, L)), col, kind);
  }
  rod(a, b, r, col, kind = 10, seg = 6, r1 = r) {
    const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), L = d.length(); if (L < 1e-4) return this; d.divideScalar(L); _q.setFromUnitVectors(_s.set(0, 1, 0), d);
    const g = cached(`c${seg}`, () => new THREE.CylinderGeometry(1, 1, 1, seg)); if (r1 == r) return this.add(g, new THREE.Matrix4().compose(A.addScaledVector(d, L / 2), _q.clone(), new THREE.Vector3(r, L, r)), col, kind);
    return this.add(cached(`t${seg} ${(r1 / r).toFixed(2)}`, () => new THREE.CylinderGeometry(r1 / r, 1, 1, seg)), new THREE.Matrix4().compose(A.addScaledVector(d, L / 2), _q.clone(), new THREE.Vector3(r, L, r)), col, kind);
  }
  tube(x, y, z, r0, r1, h, col, kind = 0, seg = 10) { return this.rod([x, y, z], [x, y + h, z], Math.max(r0, 1e-4), col, kind, seg, r1); }
  ball(x, y, z, rx, ry, rz, col, kind = 0, d = 1) { return this.add(cached('i' + d, () => new THREE.IcosahedronGeometry(1, d)), new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion(), new THREE.Vector3(rx, ry, rz)), col, kind); }
  /* a turned shape: pts are [radius, height] */
  turn(x, y, z, pts, col, kind = 0, seg = 14) { let g = new THREE.LatheGeometry(pts.map(a => new THREE.Vector2(a[0], a[1])), seg); g = g.toNonIndexed(); return this.add(g, new THREE.Matrix4().makeTranslation(x, y, z), col, kind); }
  ring(x, y, z, r, t, col, kind = 10, rx = 0, ry = 0, seg = 20) { return this.add(cached(`r${(t / r).toFixed(3)} ${seg}`, () => new THREE.TorusGeometry(1, t / r, 6, seg)), new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, 0)), new THREE.Vector3(r, r, r)), col, kind); }
  tri(a, b, c, col, kind = 0) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; const L = Math.hypot(x, y, z) || 1, q = asColour(col); x /= L; y /= L; z /= L;
    for (const p of [a, b, c]) this.vert(p[0], p[1], p[2], x, y, z, q, kind); return this;
  }
  quad(a, b, c, d, col, kind = 0) { return this.tri(a, b, c, col, kind).tri(a, c, d, col, kind); }
  /* a flat shape in the x-y plane, with holes, facing +z at depth z */
  sheet(pts, holes, z, col, kind = 0) {
    const V2 = a => a.map(p => new THREE.Vector2(p[0], p[1])); let C0 = V2(pts), H = holes.map(V2); if (THREE.ShapeUtils.isClockWise(C0)) C0.reverse(); H = H.map(h => THREE.ShapeUtils.isClockWise(h) ? h : h.reverse());
    const all = C0.concat(...H), q = asColour(col); for (const f of THREE.ShapeUtils.triangulateShape(C0, H)) for (const i of f) this.vert(all[i].x, all[i].y, z, 0, 0, 1, q, kind); return this;
  }
  /* a smooth grid of points P[j][i]; wrap closes it round */
  grid(P, wrap, col, kind, centre) {
    const n = P.length, m = P[0].length, N = [], F = typeof col == 'function' ? col : (q => () => q)(asColour(col)); let flip = 0;
    for (let j = 0; j < n; j++) { const r = []; for (let i = 0; i < m; i++) {
      const a = P[j][wrap ? (i + 1) % m : Math.min(m - 1, i + 1)], b = P[j][wrap ? (i + m - 1) % m : Math.max(0, i - 1)], c = P[Math.min(n - 1, j + 1)][i], d = P[Math.max(0, j - 1)][i];
      const ux = a[0] - b[0], uy = a[1] - b[1], uz = a[2] - b[2], vx = c[0] - d[0], vy = c[1] - d[1], vz = c[2] - d[2];
      const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, L = Math.hypot(x, y, z) || 1; r.push([x / L, y / L, z / L]);
      if (centre) { const q = centre(j); flip += (x * (P[j][i][0] - q[0]) + y * (P[j][i][1] - q[1]) + z * (P[j][i][2] - q[2])) / L; } } N.push(r); }
    const g = flip < 0 ? -1 : 1, put = (j, i, c) => { const p = P[j][i], q = N[j][i]; this.vert(p[0], p[1], p[2], q[0] * g, q[1] * g, q[2] * g, c, kind); };
    for (let j = 0; j < n - 1; j++) for (let i = 0; i < (wrap ? m : m - 1); i++) { const k = (i + 1) % m, c = F(P[j][i], j, i); for (const t of g > 0 ? [[j, i], [j, k], [j + 1, k], [j, i], [j + 1, k], [j + 1, i]] : [[j, i], [j + 1, k], [j, k], [j, i], [j + 1, i], [j + 1, k]]) put(t[0], t[1], this.blend ? F(P[t[0]][t[1]], t[0], t[1]) : c); }
    return this;
  }
  /* copy another kit into this one */
  join(S, x = 0, y = 0, z = 0, ry = 0, scale = 1) { const c = Math.cos(ry), s = Math.sin(ry), col = new THREE.Color; for (let i = 0; i < S.n; i++) { const a = S.P[i * 3] * scale, b = S.P[i * 3 + 2] * scale, e = S.N[i * 3] / 32767, g = S.N[i * 3 + 2] / 32767, h = (q => q * q); col.setRGB(h(S.C[i * 4] / 255), h(S.C[i * 4 + 1] / 255), h(S.C[i * 4 + 2] / 255), THREE.LinearSRGBColorSpace); this.vert(x + a * c + b * s, y + S.P[i * 3 + 1] * scale, z - a * s + b * c, e * c + g * s, S.N[i * 3 + 1] / 32767, -e * s + g * c, col, S.C[i * 4 + 3]); } return this; }
  geo() {
    const g = new THREE.BufferGeometry(), n = this.n;
    g.setAttribute('position', new THREE.BufferAttribute(this.P.slice(0, n * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(this.N.slice(0, n * 3), 3, true));
    g.setAttribute('tint', new THREE.BufferAttribute(this.C.slice(0, n * 4), 4, true)); g.setAttribute('life', new THREE.BufferAttribute(this.L.slice(0, n * 3), 3)); return g;
  }
  mesh(mat = paint, cast = true) { const m = new THREE.Mesh(this.geo(), mat); m.castShadow = cast; m.receiveShadow = true; m.customDepthMaterial = shade; m.geometry.computeBoundingSphere(); return m; }
  many(n, mat = paint, cast = true) { const m = new THREE.InstancedMesh(this.geo(), mat, n); m.castShadow = cast; m.receiveShadow = true; m.frustumCulled = false; m.customDepthMaterial = shade; return m; }
}
Kit.stretch = null;                            /* see buildTown: moves the years of decay along the time axis */
function put(im, i, x, y, z, ry = 0, sx = 1, sy = sx, sz = sx, rx = 0, rz = 0) { _m.compose(_v.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz)), _s.set(sx, sy, sz)); im.setMatrixAt(i, _m); }
const arcPts = (cx, cy, r, a0, a1, n, sy = 1) => Array.from({ length: n + 1 }, (_, i) => { const a = lerp(a0, a1, i / n); return [cx + r * Math.cos(a), cy + r * sy * Math.sin(a)]; });
