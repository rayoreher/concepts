// Place 3. The one at the end.
#define LENS .60
#define STEP .8
#define NEAR .5
#define FAR 1200.
#define SCALE 1.
#define SKYREACH 90.
#define SKYLIGHT 1.
#define FOG .0088
#define FOGY 1.5
#define FOGH .062
#define RIM .7
#define LIGHTS 3
#define SHAFTS 2
const float EXPO[5]=float[5](.82,.86,.95,1.,1.);
#define HOLEDEEP .9
#define HOLEGLOW vec3(1.5,.74,.30)
const float HAZES[5]=float[5](1.,.72,.42,.22,.12);
const float S=64.;const vec3 HC=vec3(-24.,31.,225.);
const vec3 EYE=vec3(.345,-.10,-.80);
mat3 HR(){float a=.16,b=-.09;float c=cos(a),s=sin(a),c2=cos(b),s2=sin(b);return mat3(c,0.,s,0.,1.,0.,-s,0.,c)*mat3(c2,-s2,0.,s2,c2,0.,0.,0.,1.);}
vec3 toHead(vec3 p){return ((p-HC)*HR())/S;}
vec3 fromHead(vec3 q){return HC+HR()*(q*S);}
#define W fromHead(EYE+vec3(0.,-.005,-.215))
void cam(out vec3 ro,out vec3 ta){ro=vec3(6.,16.,0.);ta=W;}
vec3 sky(vec3 d){vec3 g=normalize(vec3(-.34,.42,1.));float a=max(dot(d,g),0.),h=clamp(d.y,0.,1.);vec3 c=mix(vec3(.135,.135,.215),vec3(.018,.022,.045),smoothstep(0.,.62,h));
 vec3 q=vec3(d.x*2.2,d.y*5.,d.z*1.5)/max(.4,d.y+.6);float w=fbm(q+8.,4),cl=fbm(q*1.3+1.9*w+2.,6);c*=.42+1.25*cl;c+=vec3(.30,.33,.46)*pow(a,7.)*(.3+cl)+vec3(.62,.62,.70)*pow(a,60.)*smoothstep(.35,.75,cl);c+=vec3(.035,.04,.065)*smoothstep(.2,-.8,d.z);return c;}
vec3 ambient(vec3 d){return vec3(.045,.045,.07);}
vec3 airlight(vec3 rd,float t){vec3 g=normalize(vec3(-.34,.2,1.));return vec3(.070,.072,.118)+vec3(.13,.14,.20)*pow(max(dot(rd,g),0.),6.);}
float lidGap(vec2 e){float x=e.x/.20;float y=e.y+.012*x,b=1.-x*x,u=.092*b*mix(1.,.20,smoothstep(-.15,.80,x)),l=.088*b+.004*sin(x*9.);return max(abs(x)-1.,0.)*.2+max(y-u,-y-l)*.8;}
float holeAt(vec3 p){vec3 q=toHead(p)-EYE;return smoothstep(.0012,-.0012,lidGap(q.xy)+.0025);}
float fell(float j,float n){return step(.74,h1(j*3.7+n))*(.7+.9*h1(j*9.+n));} // steps the cheek has let go
float stairs(vec3 p,vec3 a,vec3 b,float n,float w){vec3 ab=b-a;vec2 h=normalize(ab.xz);float L=dot(ab.xz,h);vec3 r=p-a;float x=dot(r.xz,h),z=dot(r.xz,vec2(-h.y,h.x));float i=clamp(floor(x/L*n),0.,n-1.);float d=1e3;for(float k=-1.;k<=1.;k++){float j=clamp(i+k,0.,n-1.);float top=ab.y*(j+1.)/n-.12*(1.-z*z/(w*w))-fell(j,n)*smoothstep(-1.,.6,z/w+.6*sin(j));vec3 q=vec3(x-(j+.5)*L/n,r.y-top+1.4,z);d=min(d,box(q,vec3(L/n*.52,1.4,w)));}return d;}
float headD(vec3 q){vec3 s=q;s.x=abs(s.x);
 float d=ell(q-vec3(0,.38,.14),vec3(.84,.98,1.0));d=smin(d,ell(q-vec3(0,-.38,-.10),vec3(.62,.86,.76)),.32);d=smin(d,ell(q-vec3(0,-.98,-.26),vec3(.40,.38,.46)),.3);
 d=smin(d,cap(s,vec3(.10,.115,-.90),vec3(.60,.17,-.66),.115,.10),.16);
 d=smin(d,cap(s,vec3(.36,-.40,-.76),vec3(.68,-.24,-.45),.10,.09),.18);
 d=smax(d,-(length((s-vec3(.345,-.10,-.93))*vec3(1.,1.12,1.))-.235),.13);
 d=smax(d,-(length(s-vec3(.60,-.74,-.70))-.24),.26);
 d=smin(d,cap(q,vec3(0,.06,-.90),vec3(.01,-.36,-1.13),.062,.10),.10);d=smin(d,ell(s-vec3(.095,-.40,-1.02),vec3(.07,.06,.09)),.05);
 return d;}
float headF(vec3 p,out float m){vec3 q=toHead(p);m=1.;float b=length(q-vec3(0,-.05,0))-1.75;if(b>.25)return b*S;float d=headD(q);
 float fq=fp/S;
 if(d<.10){float keep=fp;fp=fq;float s=sinew(q+3.,3.2,.26);float am=.55+.45*smoothstep(.1,.8,q.y);d+=(.030-.066*s)*am;
  if(d<.03){float s2=sinew(q+vec3(9.,0,4.),13.,.24);d+=.0065-.0150*s2;d+=.004-.0075*veins(q*1.,8.);d+=.010*smoothstep(.60,.66,noise(q*7.+5.))*noise(q*31.);}
  if(d<.004){d+=.0011-.0025*sinew(q,70.,.4);}
  fp=keep;}
 // lids
 vec3 e=q-EYE;float l=length(e)-.215;{float keep=fp;fp=fq;if(l<.02){l+=.0035-.0085*sinew(vec3(e.y,e.x*.8,e.z)+7.,24.,.3)-.0016*veins(e+3.,40.);}fp=keep;}
 float gap=lidGap(e.xy);float lid=max(l,-(length(e)-.168));lid=smax(lid,-gap,.014);lid=min(lid,1.);
 {float rm=length(vec2(gap-.006,l+.004))-.0105;lid=smin(lid,rm,.012);}
 d=smin(d,lid,.045);d=max(d,-max(gap+.004,e.z-.02+0.*l)*1.);
 vec3 c=q-EYE*vec3(-1.,1.,1.);float l2=length(c)-.222;{float keep=fp;fp=fq;if(l2<.02)l2+=.004-.009*sinew(vec3(c.y,c.x*.8,c.z)+2.,20.,.3);fp=keep;}float cr=abs(c.y+.075-.35*c.x*c.x-.0*c.x);l2+=.016*exp(-cr*cr*9e3);d=smin(d,l2,.045);
 return d*S*.62;}
float tree(vec3 q,float s){float d=1e3;vec3 a=vec3(0);float r=.032;vec3 dir=normalize(vec3(.35*sin(s*9.),1.,.35*cos(s*7.)));for(int i=0;i<5;i++){float f=float(i);vec3 b=a+dir*(.17-.018*f);d=smin(d,cap(q,a,b,r,r*.72),.01);vec3 sd=normalize(dir+vec3(sin(s*31.+f*2.4),.35,cos(s*17.+f*3.1))*1.1);d=min(d,cap(q,mix(a,b,.6),mix(a,b,.6)+sd*(.15-.018*f),r*.5,.002));vec3 s2=normalize(sd+vec3(cos(s*5.+f*4.),.6,sin(s*3.+f)));d=min(d,cap(q,mix(a,b,.6)+sd*.09,mix(a,b,.6)+sd*.09+s2*.09,r*.26,.0015));a=b;r*=.74;dir=normalize(dir+.62*vec3(sin(s*13.+f*2.),.15,cos(s*23.+f*1.7)));}return d;}
float boat(vec3 p){vec3 q=p;q.y-=.05*q.z*q.z*.5;float w=.62*sqrt(max(1.-q.z*q.z/6.8,0.));float d=max(abs(q.x)-w,abs(q.z)-2.6);d=max(max(d,q.y-.42),-q.y-.3);d=max(d,-max(max(abs(q.x)-w+.10,abs(q.z)-2.35),-q.y-.05));return d*.7;}
Hit map(vec3 p){Hit h=Hit(p.y+.5+.5*noise(vec3(p.xz*.06,2.))*.5-.25+.12*noise(vec3(p.xz*.5,4.)),0.);h.d*=.8;
 float m;float d=headF(p,m);if(d<h.d)h=Hit(d,1.);
 vec3 q=toHead(p);
 // what grows on it
 if(q.y>.72&&length(q-vec3(0,.38,.14))<2.1){for(int i=0;i<9;i++){float f=float(i),a=f*2.399+.6,r=.16+.50*fract(f*.618);vec3 b=vec3(r*cos(a)*.95,0.,.10+r*sin(a)*1.0);b.y=.38+.98*sqrt(max(1.-b.x*b.x/.7-(b.z-.14)*(b.z-.14),0.))-.05;vec3 k=q-b;if(length(k-vec3(0,.4,0))<.75){float sc=1.+.35*h1(f);float e=tree(k/sc,f+1.)*sc;float kp=fp;fp/=S;if(e<.02)e+=.003-.006*sinew(k,30.,.25);fp=kp;e*=S*.75;if(e<h.d)h=Hit(e,2.);}}}
 // the way up
 {vec3 a=fromHead(vec3(.86,-.66,-.62)),b=fromHead(vec3(.70,-.36,-.715)),c=fromHead(vec3(.565,-.165,-.90)),e=fromHead(EYE+vec3(.165,-.056,-.150)),e2=fromHead(EYE+vec3(-.045,-.101,-.212));
  vec3 lo=min(min(a,b),min(c,e))-9.,hi=max(max(a,b),max(c,e))+9.;float bb=box(p-.5*(lo+hi),.5*(hi-lo));if(bb<1.){float s=min(stairs(p,a,b,26.,1.5),min(stairs(p,b,c,20.,1.35),min(stairs(p,c,e,14.,1.2),max(stairs(p,e,e2,17.,.85),d/.62-.42))));
   if(s<.4){s+=.05-.11*sinew(p.yxz,1.6,.3);s+=.03*noise(p*3.);}s*=.75;if(s<h.d)h=Hit(s,3.);
   for(int i=0;i<9;i++){float f=float(i),u=(f+.35+.3*h1(f))/9.*3.;int g=int(u);float n=g==0?26.:g==1?20.:14.;float t=(floor(fract(u)*n)+.5)/n;vec3 A=g==0?a:g==1?b:c,B=g==0?b:g==1?c:e;vec3 o=mix(A,B,t);float fj=floor(fract(u)*n);o.y=-fell(fj,n)*.8+A.y+(B.y-A.y)*(t+.5/n)-.05;vec2 hd=normalize((B-A).xz);vec3 w=p-o;w.xz=vec2(dot(w.xz,vec2(-hd.y,hd.x)),dot(w.xz,hd));float dw=walker(w/.92,f+3.)*.92*.8;if(dw<h.d)h=Hit(dw,4.);}
  }else h.d=min(h.d,bb+.8);
  // and those already standing in the light
  for(int i=0;i<4;i++){float f=float(i);vec3 o=fromHead(EYE+vec3(.105-.062*f,-.100+.018*f-.006*f*f,-.196));vec3 w=p-o;if(length(w)<3.6){w.xz=rot(1.2-.5*f)*w.xz;float dw=walker(w/.98,f+13.)*.98*.8;if(dw<h.d)h=Hit(dw,4.);}else h.d=min(h.d,length(w)-3.);}}
 // boats
 for(int i=0;i<6;i++){float f=float(i);vec3 o=i==0?vec3(-9.5,.35,38.):i==1?vec3(16.,.2,62.):i==2?vec3(27.,.1,98.):i==3?vec3(-23.,.1,88.):i==4?vec3(39.,.0,140.):vec3(-4.,.1,118.);vec3 q2=p-o;float l=length(q2)-5.;if(l>1.){h.d=min(h.d,l);continue;}q2.xz=rot(-.25+.3*sin(f*2.))*q2.xz;float e=boat(q2);vec3 w=q2-vec3(.05,.0,-.9);float dw=walker(w/.95,f*2.+31.)*.95*.8;float c2=crouch((q2-vec3(0,.02,.7))/1.05,f)*1.05*.8;e=min(e,min(dw,c2));e=min(e,cap(q2,vec3(0,.3,2.3),vec3(0,1.9,2.7),.03,.02));if(e<h.d)h=Hit(e,5.);}
 return h;}
void paint(vec3 p,vec3 n,float m,out vec3 al,out vec3 em,out float sway,out float sh){em=vec3(0);sway=0.;sh=0.;
 if(m<.5)al=vec3(.060,.066,.095)*(.6+.8*fbm(vec3(p.xz*.05,1.),4));
 else if(m<1.5){vec3 q=toHead(p);float st=noise(vec3(q.x*16.,q.y*1.6,q.z*16.)),g=fbm(q*9.,5);al=mix(vec3(.25,.24,.29),vec3(.66,.60,.58),g)*(.55+.55*st);vec3 k=q;k.x=abs(k.x);float tear=smoothstep(.10,.0,abs(k.x-.34+.03*sin(q.y*9.)))*smoothstep(-.12,-.3,q.y);al*=1.-.55*tear*(.4+st);
   vec3 e=q-EYE;float l=abs(lidGap(e.xy));al=mix(al,vec3(.62,.36,.30),.55*smoothstep(.05,.0,l)*step(length(e),.26));
   if(e.y<.0&&l<.02&&length(e)<.26)em=vec3(1.,.93,.66)*.55*smoothstep(.009,.001,abs(l-.004))*smoothstep(.06,.0,abs(e.x-.01+.02*sin(e.x*60.)))*(.3+noise(q*60.));}
 else if(m<2.5)al=vec3(.10,.09,.10);else if(m<3.5)al=vec3(.50,.45,.42)*(.6+.6*noise(p*2.));else if(m<4.5){al=vec3(.09,.075,.08);sway=.15;}else al=vec3(.07,.06,.065);}
void light(int k,vec3 p,out vec3 lp,out vec3 lc,out float cold){cold=0.;
 if(k==0){lp=fromHead(EYE+vec3(.12*(rnd()-.5),.03*(rnd()-.5)+.01,-.13));lc=vec3(1.,.52,.18)*1500.;}
 else if(k==1){cold=1.;lp=rnd()<.6?vec3(-430.,400.,20.):vec3(-300.,560.,900.);lc=vec3(.66,.72,1.)*5.6e5;}
 else {int i=int(rnd()*6.);vec3 o=i==0?vec3(-9.5,.35,38.):i==1?vec3(16.,.2,62.):i==2?vec3(27.,.1,98.):i==3?vec3(-23.,.1,88.):i==4?vec3(39.,.0,140.):vec3(-4.,.1,118.);lp=o+vec3(0.,2.1,0.);vec2 r=rot(-(-.25+.3*sin(float(i)*2.)))*vec2(0.,2.75);lp.xz+=r;lc=vec3(1.,.48,.16)*16.;}}
