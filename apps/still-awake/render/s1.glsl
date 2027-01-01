// Place 2. Inside. Each in a light of their own.
#define LENS .60
#define STEP .8
#define NEAR .3
#define FAR 420.
#define SCALE 1.
#define SKYREACH 60.
#define SKYLIGHT 1.
#define FOG .0078
#define FOGY -20.
#define FOGH .004
#define RIM .8
#define LIGHTS 3
#define SHAFTS 1
const float EXPO[5]=float[5](1.15,1.,.95,.95,1.);
#define HOLEDEEP 1.2
#define HOLEGLOW vec3(.55,.72,.95)
const float HAZES[5]=float[5](1.,.56,.24,.09,.045);
const vec3 W=vec3(0.,4.,250.);
void cam(out vec3 ro,out vec3 ta){ro=vec3(-1.5,0.,0.);ta=W;}
vec3 sky(vec3 d){return vec3(.06,.022,.014)+vec3(.10,.035,.02)*smoothstep(-.6,.9,d.y)+vec3(.16,.09,.08)*pow(max(d.z,0.),6.);}
vec3 ambient(vec3 d){return vec3(.16,.055,.03);}
vec3 airlight(vec3 rd,float t){float a=max(rd.z,0.);return vec3(.105,.028,.014)+vec3(.26,.085,.045)*pow(a,10.)+vec3(.13,.13,.15)*pow(a,160.);}
float slit(vec2 p){p.y-=.5;p.x+=.5*sin(p.y*.32)+.18*sin(p.y*1.3);float h=clamp(1.-pow(abs(p.y)/9.4,2.2),0.,1.);return abs(p.x)-3.4*h+.3;}
float holeAt(vec3 p){return smoothstep(.05,-.05,slit(p.xy-W.xy)-.12);}
const vec3 BH=vec3(-10.2,.6,70.);const float BS=2.5;
// a cell of the hanging crowd: position of the hanging one, or nothing
bool hung(vec2 id,out vec3 c,out float s){s=h2(id*1.7+vec2(5.,9.));vec2 j=vec2(h2(id+71.),h2(id+137.));vec2 g=vec2(11.,12.5);c=vec3((id.x+.5+.62*(j.x-.5))*g.x,0.,(id.y+.5+.62*(j.y-.5))*g.y);
 float u=h2(id*3.1+17.);c.y=mix(-15.5,31.,u);float open=5.+c.z*.034;if(abs(c.y-4.*c.z/250.)<open&&abs(c.x)<open+1.)c.y+=(u>.4?1.:-1.)*(open+5.);return s>.30&&length(c.xz-BH.xz)>10.&&abs(c.x)<47.&&c.z>9.&&c.z<236.;}
float husk(vec3 q,float s){float y=q.y;float a=atan(q.x,q.z);q.x+=.22*sin(y*.8+s*9.);q.z+=.16*sin(y*1.1+s*17.);float w=1.32*sqrt(max(1.-pow((y+.45)/3.1,2.),0.))*(1.-.16*y/3.)+.02;
 bool dead=s!=.37&&h1(s*77.)>.46;if(dead)w*=.50+.16*sin(y*1.7+s*40.);w*=1.+(dead?.20:.07)*sin(a*3.+s*20.+y*.8);float d=(length(q.xz)-w)*.72;d=max(d,abs(y+.2)-3.2);
 d=smin(d,cap(q,vec3(0,2.1,0),vec3(0,4.6,0),.34,.05),.6);d=smin(d,cap(q,vec3(.0,-3.1,0),vec3(.12*sin(s*30.),-4.6-1.6*s,0),.12,.012),.3);return d;}
// the near one: someone inside, back and foot against the skin. .x = skin, .y = how far the one inside is
vec2 near1(vec3 q){float e=husk(q*vec3(.86,1.,.9),.37);vec3 k=q-vec3(.05,-2.35,-.72);k.xy=rot(.16)*k.xy;k.xz=rot(-.80)*k.xz;k*=1.17;float f=crouch(k/3.5,2.)*3.5;
 for(int i=0;i<9;i++){float g=float(i);f=smin(f,length(k-vec3(0.,.55+.27*g,-.80+.012*(g-3.)*(g-3.)))-.085,.10);}
 for(int i=0;i<4;i++){float g=float(i);f=smin(f,cap(k,vec3(-.62,1.0+.30*g,-.42),vec3(-.06,1.18+.30*g,-.74),.035,.045),.10);f=smin(f,cap(k,vec3(.62,1.0+.30*g,-.42),vec3(.06,1.18+.30*g,-.74),.035,.045),.10);}
 vec3 s=q-vec3(-.62,-1.55,-1.12);s.xy=rot(-.5)*s.xy;f/=1.17;float ft=smin(ell(s-vec3(0,-.33,0),vec3(.17,.20,.16)),ell(s-vec3(.02,.22,0),vec3(.23,.26,.13)),.22);for(int i=0;i<5;i++){float g=float(i);ft=smin(ft,length(s-vec3(-.19+.095*g,.52-.035*g-.02*abs(g-1.),-.03))-.062+.007*g,.05);}
 f=min(f,ft);return vec2(smin(e,f-.05,.30),f);}
Hit map(vec3 p){Hit h=Hit(1e3,1.);
 {vec3 q=(p-BH)/BS;float b=length(q)-6.2;if(b>.6)h.d=min(h.d,b*BS);else{float e=near1(q).x;if(e<.3){e+=.03-.075*sinew(q+11.,2.2,.4);if(e<.08)e-=.007*veins(q+9.,2.6);}e*=BS*.8;if(e<h.d)h=Hit(e,9.);float th=max(length(q.xz)-.035,3.5-q.y)*BS*.8;if(th<h.d)h=Hit(th,5.);}}
 // ribs of the nave
 {float g=26.;float i=floor(p.z/g);for(int k=0;k<2;k++){float id=i+float(k)*(fract(p.z/g)>.5?1.:-1.);if(id<0.||id>9.)continue;float s=h1(id*3.3);vec3 q=p;q.z-=(id+.5)*g+3.*sin(p.y*.05+id*2.);q.x+=2.5*(s-.5)*sin(q.y*.07+id);
   float ax=abs(q.x),sd=q.x<0.?0.:1.;float hh_=h1(id*7.+sd);float y=q.y+26.;float cv=46.-3.*s-.0062*pow(max(y,0.),2.1)+1.5*sin(y*.12+id*3.+sd);
   float r=3.1-1.9*smoothstep(0.,95.,y)+.7*sin(y*.23+id);float cut=hh_>.72?y-62.-10.*s:-1.;float e=length(vec2(ax-cv,q.z*(.8)))-r;e=max(e*.62,cut);
   e=smin(e,length(vec2(ax-cv-5.,q.z-4.*sin(y*.06)))*.7-r*.42,3.);
   // the hands with which it holds on
   if(e<2.5){float si=sinew(q+vec3(id*13.,0,sd*7.),.34,.22);e+=1.0-2.3*si;if(e<.6)e+=.12-.26*sinew(q,1.5,.3);}
   if(e<h.d)h=Hit(e,1.);}}
 // cloth stretched between them, torn
 {float ax=abs(p.x);float y=p.y+26.;float cv=48.5-.0062*pow(max(y,0.),2.1)+2.6*sin(p.z*.2415+1.57)+1.2*sin(p.z*.5+y*.2);float e=abs(ax-cv)-.16;e+=.5-1.1*sinew(p,.16,.14)*1.;float ho=noise(vec3(p.z*.09,y*.045,p.x<0.?1.:9.))+.3*noise(vec3(p.z*.5,y*.16,3.));e=max(e*.55,(ho-.69)*7.);if(e<h.d)h=Hit(e,2.);}
 // the end wall, a curtain of the same
 {vec2 c=p.xy-W.xy;float sl=slit(c);float e=W.z-p.z+1.2*sin(p.x*.31)+.8*sin(p.x*.9+2.)-3.*exp(-abs(sl)*.35);e+=2.0-4.4*sinew(p,.20,.12);if(e<1.4){e+=.34-.78*sinew(p,.9,.2);if(e<.4)e-=.10*veins(p,.8);}e*=.6;e=smax(e,-sl,1.);e=max(e,p.z-W.z-14.);if(e<h.d)h=Hit(e,3.);
  // someone once tried to sew it shut
  if(p.z>W.z-14.&&abs(c.x)<14.&&abs(c.y)<13.){for(int k=0;k<9;k++){float f=float(k),y=-8.+2.05*f+.8*sin(f*5.),x0=-4.6-1.8*h1(f),x1=4.4+2.*h1(f+20.);if(k==4||k==6)x1=-1.2-.7*h1(f);vec3 q=p-vec3(W.xy,W.z-2.6);float t=clamp((q.x-x0)/(x1-x0),0.,1.);q.y+=(k==4||k==6?2.6*t*t:1.1*sin(t*3.14))-1.6*t*sin(f*3.);q.z+=1.1*sin(t*3.14);float e2=(length(vec3(q.x-mix(x0,x1,t),q.y-y,q.z))-.075-.03*sin(t*60.))*.7;if(e2<h.d)h=Hit(e2,5.);}}}
 // the hanging
 {vec2 g=vec2(11.,12.5);vec2 i=floor(p.xz/g),f=fract(p.xz/g)-.5;vec2 n=vec2(f.x>0.?1.:-1.,f.y>0.?1.:-1.);float near=1e3;
  for(int k=0;k<4;k++){vec2 id=i+vec2(k&1,k>>1)*n;vec3 c;float s;if(!hung(id,c,s))continue;vec3 q=p-c;q.xz+=0.;float b=length(q)-6.;float e;if(b>1.5)e=b;else{e=husk(q,s);if(e<.4){e+=.07-.16*sinew(q+s*31.,1.5,.4);if(e<.12)e-=.02*veins(q+s*9.,2.2);}if(e<h.d)h.m=4.;}
   h.d=min(h.d,e);float th=length(q.xz-.05*vec2(sin(q.y*.4+s*9.),cos(q.y*.3)))-.03;th=max(th*.8,4.-q.y);if(th<h.d)h=Hit(th,5.);
   if(s>.6){vec3 k2=q;float e2=cap(k2,vec3(0,4.2,0),vec3((h1(s*51.)-.5)*22.,16.+8.*s,(h1(s*77.)-.5)*14.),.03,.03);if(e2<h.d)h=Hit(e2,5.);}}
  h.d=min(h.d,(min(.5*g.x-abs(f.x)*0.,.5*g.y)+4.));}
 // floor of still black water, far down
 {float e=p.y+25.5+.05*noise(vec3(p.xz*.4,1.));if(e<h.d)h=Hit(e,6.);}
 return h;}
vec3 lampOf(vec3 c,float s){return c+vec3(.18*sin(s*50.),-1.55,-.1);}
void paint(vec3 p,vec3 n,float m,out vec3 al,out vec3 em,out float sway,out float sh){em=vec3(0);sway=0.;sh=0.;float g=fbm(p*.6,4);
 if(m>8.5){vec3 q=(p-BH)/BS;vec2 k=near1(q);g=fbm(q*2.4,5);float v=.45*veins(q+9.,2.6);al=mix(vec3(.42,.24,.15),vec3(.50,.44,.35),smoothstep(.4,.7,noise(q*.9+4.)))*(.45+g);al*=1.-.4*v;sh=.35;sway=.6;
  vec3 lm=vec3(.25,-.95,1.25);float l=length(q-lm),c=k.y*2.;for(int i=1;i<6;i++)c=min(c,near1(mix(q,lm,float(i)*.11)).y);float thin=smoothstep(-.03,.10,c)*mix(.5,1.,smoothstep(.0,.3,k.y));em=mix(vec3(1.,.22,.04),vec3(1.,.50,.17),smoothstep(4.2,2.,l))*(2.6/(.4+l*l*.30))*mix(.07,1.,thin)*(.35+.9*g)*(1.-.6*v);return;}
 if(m<1.5)al=mix(vec3(.17,.10,.075),vec3(.52,.38,.28),noise(p*vec3(.5,.09,.5)))*(.55+.8*g);
 else if(m<2.5){al=mix(vec3(.24,.055,.035),vec3(.33,.29,.23),.8*smoothstep(.50,.72,fbm(p*.07+3.,4)))*(.5+g);sh=.8;sway=.35;}
 else if(m<3.5){al=mix(vec3(.24,.075,.05),vec3(.36,.30,.23),.75*smoothstep(.48,.70,fbm(p*.06+9.,4)))*(.5+g);sh=.4;vec2 c=p.xy-W.xy;al*=mix(.20,1.,smoothstep(-.015,.05,seated(c/40.+vec2(-.09,.47),3.)));}
 else if(m<4.5){vec2 gs=vec2(11.,12.5);vec2 i=floor(p.xz/gs),f=fract(p.xz/gs)-.5;vec2 nn=vec2(f.x>0.?1.:-1.,f.y>0.?1.:-1.);float bd=1e3,bs=0.;vec3 bq=vec3(0);for(int k=0;k<4;k++){vec3 c;float s;if(!hung(i+vec2(k&1,k>>1)*nn,c,s))continue;float l=length(p-c);if(l<bd){bd=l;bs=s;bq=p-c;}}
  sway=1.;sh=.5;float fi=sinew(bq+bs*31.,1.5,.4);al=vec3(.44,.25,.15)*(.5+g);
  // the lamp inside, and the shadow of the one who sits by it
  vec3 lp=vec3(.18*sin(bs*50.),-1.55,0.);float l=length(bq-lp);float mir=bs>.5?1.:-1.;vec2 k=vec2(bq.x*mir+.05,bq.y+2.15)/2.75;float cr=seated(k,bs*17.);float shd=smoothstep(-.02,.055+.03*k.y,cr);
  float lit=(1.5/(.55+l*l*.42))*mix(.05,1.,shd)*(.45+.75*(1.-fi))*(.75+.5*fbm(bq*vec3(3.,1.,3.)+bs*9.,3));float out_=step(.46,h1(bs*77.));lit*=1.-.93*out_;
  em=mix(vec3(1.,.33,.07),vec3(1.,.55,.20),smoothstep(2.4,.3,l))*lit*(.6+.9*h1(bs*31.));}
 else if(m<5.5)al=vec3(.2,.13,.09);
 else al=vec3(.012,.008,.007);}
void light(int k,vec3 p,out vec3 lp,out vec3 lc,out float cold){cold=0.;
 if(k==0){cold=1.;lp=W+vec3(3.*(rnd()-.5),14.*(rnd()-.5),5.);lc=vec3(.62,.78,1.)*900.;}
 else if(k==1){vec2 g=vec2(11.,12.5);vec2 i=floor(p.xz/g)+vec2(floor(rnd()*3.)-1.,floor(rnd()*3.)-1.);vec3 c;float s;if(hung(i,c,s)&&h1(s*77.)<.46){vec3 l=c-p;lp=c+normalize(-l)*min(2.4,length(l)*.6);lc=vec3(1.,.36,.10)*44.;}else{lp=p+vec3(0,1,0);lc=vec3(0);}}
 else if(rnd()<.6){cold=1.;lp=vec3(-6.,75.,60.+130.*rnd());lc=vec3(1.,.40,.22)*700.;}else{cold=1.;lp=vec3(-24.,30.,W.z-24.);lc=vec3(1.,.36,.24)*560.;}}
