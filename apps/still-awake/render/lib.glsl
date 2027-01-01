#version 300 es
precision highp float; precision highp int;
// Each scene file defines: CAM, map(), sky(), shade data. See README.
uniform vec2 res; uniform float zoom; uniform int frame; uniform float haze; uniform int octave;
layout(location=0) out vec4 o0; layout(location=1) out vec4 o1; layout(location=2) out vec4 o2;
float fp=0.; // size of one pixel at the point being looked at
uint rs; float rnd(){rs=rs*747796405u+2891336453u;uint w=((rs>>((rs>>28u)+4u))^rs)*277803737u;return float((w>>22u)^w)/4294967296.;}
uint uh(uint x){x^=x>>16;x*=0x7feb352dU;x^=x>>15;x*=0x846ca68bU;return x^(x>>16);}
float h1(float n){return fract(sin(n*127.1+3.7)*43758.5453);}
float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*p.y*7.+p.x);}
vec3 h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float hh(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float noise(vec3 p){vec3 i=floor(p),f=p-i;f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}
const mat3 R3=mat3(0.,.8,.6,-.8,.36,-.48,-.6,-.48,.64);
float fbm(vec3 p,int n){float a=.5,s=0.;for(int i=0;i<n;i++){s+=a*noise(p);p=R3*p*2.03;a*=.5;}return s;}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float cap(vec3 p,vec3 a,vec3 b,float r,float q){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-mix(r,q,h);}
float ell(vec3 p,vec3 r){float k0=length(p/r),k1=length(p/(r*r));return k0*(k0-1.)/k1;}
float box(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
// Sinew: threads drawn out along y, that split and join. 0..1. Finer threads appear as the eye comes closer.
float sinew(vec3 p,float f,float stretch){vec3 q=p*f;q.y*=stretch;float w=noise(q*.7+7.3),v=noise(q*.7+31.7);q.x+=1.6*w;q.z+=1.6*v;
 float s=0.,a=.5,t=0.;float fr=f;for(int i=0;i<8;i++){float k=clamp(1.4-fr*fp*1.6,0.,1.);if(k<=0.)break;float n=1.-abs(2.*noise(q)-1.);s+=a*k*n*n*n;t+=a;
  q.xz=rot(.9)*q.xz*2.07;q.y=q.y*1.75+3.1;q.x+=.5*noise(q*.5);fr*=2.07;a*=.52;}return s;}
// Net of veins, raised
float veins(vec3 p,float f){float s=0.,a=1.,fr=f;vec3 q=p*f;q+=.6*vec3(noise(q*.9),noise(q*.9+9.),noise(q*.9+19.));
 for(int i=0;i<4;i++){float k=clamp(1.5-fr*fp*3.,0.,1.);if(k<=0.)break;float n=abs(2.*noise(q)-1.);s=max(s,a*k*(1.-smoothstep(0.,.16,n)));q=R3*q*2.3;fr*=2.3;a*=.55;}return s;}
// Someone crouching, about 1 high, facing +z, y=0 at the seat
float crouch(vec3 p,float s){p.x+=.05*sin(s*7.);
 float d=ell(p-vec3(0,.34,-.02),vec3(.21,.36,.2));
 d=smin(d,cap(p,vec3(0,.55,-.06),vec3(0,.74,.1),.12,.08),.12);
 vec3 h=p-vec3(.06*sin(s*13.),.84,.16);h.yz=rot(-.5+.3*sin(s*5.))*h.yz;
 d=smin(d,ell(h,vec3(.105,.145,.125)),.05);
 vec3 q=p;q.x=abs(q.x);
 d=smin(d,cap(q,vec3(.11,.1,.05),vec3(.15,.5,.33),.095,.065),.05);
 d=smin(d,cap(q,vec3(.15,.5,.33),vec3(.12,.02,.36),.06,.045),.04);
 d=smin(d,cap(q,vec3(.2,.62,-.02),vec3(.25,.38,.2),.055,.042),.05);
 d=smin(d,cap(q,vec3(.25,.38,.2),vec3(.06,.42,.42),.042,.035),.04);return d;}
// Someone walking, 1.8 high, wrapped, facing +z
float walker(vec3 p,float s){float g=h1(s*2.3),lean=.10+.12*g;p.z-=lean*p.y*p.y*.24;p.x+=.05*sin(p.y*2.+s);float y=p.y,st=.22*sin(s*5.);
 float a=atan(p.x,p.z);float w=(y<.62?mix(.23,.25,y/.62):mix(.25,.15,smoothstep(.62,1.38,y)))*(1.+.13*sin(a*6.+s*9.+y*1.5)+.07*sin(a*13.+s*4.));
 float hem=.50+.16*sin(a*3.+s*3.)+.12*sin(a*8.+s);float d=(length(p.xz*vec2(.92,1.12))-w);d=smax(d,y-1.42,.16);d=smax(d,hem-y,.03);
 d=smin(d,cap(p,vec3(-.17,1.32,0),vec3(.17,1.32,0),.075,.075),.10);d*=.75;
 d=smin(d,cap(p,vec3(0,1.38,.03),vec3(0,1.56,.12),.05,.045),.05);
 vec3 h=p-vec3(0,1.68,.19);h.yz=rot(-.35-.3*g)*h.yz;d=smin(d,ell(h,vec3(.088,.135,.115)),.035);
 d=min(d,cap(p,vec3(.08,.7,0),vec3(.09,.38,.05+st*.7),.05,.035));d=min(d,cap(p,vec3(.09,.38,.05+st*.7),vec3(.09,.0,st),.033,.022));
 d=min(d,cap(p,vec3(-.08,.7,0),vec3(-.09,.38,.05-st*.5),.05,.035));d=min(d,cap(p,vec3(-.09,.38,.05-st*.5),vec3(-.09,.0,-st),.033,.022));
 if(h1(s*1.7)>.6){d=min(d,cap(p,vec3(.30,.0,.35),vec3(.27,2.5,.05),.017,.013));d=smin(d,cap(p,vec3(.18,1.3,.02),vec3(.29,1.15,.22),.04,.028),.04);}return d;}
// Someone sitting with their arms round their knees, seen from the side, 1 high (for shadows)
float seated(vec2 p,float s){vec3 q=vec3(p,0.);float d=cap(q,vec3(-.16,.10,0),vec3(-.21,.40,0),.13,.12);d=smin(d,cap(q,vec3(-.21,.40,0),vec3(-.08,.63,0),.12,.085),.06);d=smin(d,cap(q,vec3(-.08,.63,0),vec3(.0,.74,0),.05,.045),.05);
 vec3 h=q-vec3(.055+.03*sin(s),.835,0);h.xy=rot(.35+.3*sin(s*3.))*h.xy;d=smin(d,ell(h,vec3(.092,.125,.1)),.03);
 d=smin(d,cap(q,vec3(-.14,.09,0),vec3(.19,.44,0),.08,.055),.03);d=smin(d,cap(q,vec3(.19,.44,0),vec3(.15,.05,0),.052,.036),.02);d=min(d,cap(q,vec3(.13,.02,0),vec3(.27,.015,0),.032,.022));
 d=smin(d,cap(q,vec3(-.08,.58,0),vec3(.06,.33,0),.045,.035),.03);d=smin(d,cap(q,vec3(.06,.33,0),vec3(.24,.30,0),.032,.026),.02);return d;}
struct Hit{float d;float m;};
