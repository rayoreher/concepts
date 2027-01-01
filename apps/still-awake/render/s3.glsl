// Place 4. The two.
#define LENS .60
#define STEP .8
#define NEAR .2
#define FAR 40.
#define SCALE .03
#define SKYREACH 5.
#define SKYLIGHT 1.
#define FOG .07
#define FOGY .6
#define FOGH .25
#define RIM .55
#define LIGHTS 3
#define SHAFTS 2
#define HOLEDEEP .02
#define HOLEGLOW vec3(1.7,.72,.24)
const float HAZES[5]=float[5](1.,.75,.45,.28,.2);
const vec3 W=vec3(0.,.735,-.115);
void cam(out vec3 ro,out vec3 ta){ro=vec3(.22,.86,-3.55);ta=W;}
vec3 sky(vec3 d){return vec3(.050,.042,.058)+vec3(.05,.045,.06)*smoothstep(-.2,1.,d.y);}
vec3 ambient(vec3 d){return vec3(.05,.035,.04);}
vec3 airlight(vec3 rd,float t){float a=pow(max(dot(rd,normalize(vec3(-.10,.13,1.))),0.),22.);return vec3(.035,.028,.036)+vec3(.15,.125,.155)*a;}
float emberAt(vec2 q){float a=atan(q.x,q.y);q.x+=.016*sin(q.y*26.+.6);return (length(vec2(q.x*(1.12+5.5*max(q.y,0.)),q.y*(q.y>0.?.84:1.08)))-.090-.004*sin(a*3.+4.)-.0018*sin(a*8.))*.8;} // not a ball: something that burns
float holeAt(vec3 p){return smoothstep(.0008,-.0028,emberAt(p.xy-W.xy));}
float skull(vec3 q){vec3 s=q;s.z=abs(s.z);float d=ell(q-vec3(-.012,.03,0),vec3(.118,.108,.088));d=smin(d,ell(q-vec3(.045,-.055,0),vec3(.066,.088,.058)),.05);
 d=smin(d,cap(q,vec3(.095,.018,0),vec3(.125,-.035,0),.013,.018),.02);d=smin(d,cap(s,vec3(.09,.03,.012),vec3(.062,.026,.062),.016,.014),.02);
 d=smax(d,-(length(s-vec3(.107,-.004,.037))-.020),.02);d=smin(d,length(s-vec3(.088,-.004,.034))-.020,.006);
 d=smin(d,cap(s,vec3(.07,-.035,.048),vec3(.01,-.02,.075),.014,.012),.02);d=smax(d,-(length(s-vec3(.045,-.075,.075))-.03),.03);
 d=smin(d,cap(q,vec3(.108,-.085,0),vec3(.088,-.125,0),.016,.018),.02);d=smin(d,ell(s-vec3(-.03,-.01,.088),vec3(.022,.032,.01)),.008);return d;}
float hand5(vec3 p,vec3 w,vec3 dir,vec3 nrm,float r){vec3 x=normalize(cross(dir,nrm));vec3 q=p-w;q=vec3(dot(q,x),dot(q,dir),dot(q,nrm));float d=1e3;for(int i=0;i<4;i++){float f=float(i)-1.5;vec3 k=vec3(f*.024,.085-.006*f*f,.004),a=vec3(f*.030,.135-.007*f*f,-.004),b=vec3(f*.033,.182-.010*f*f,-.022);d=smin(d,cap(q,vec3(f*.012,0,0),k,.0135,.0125),.012);d=smin(d,min(cap(q,k,a,.0115,.0092),cap(q,a,b,.0095,.0062)),.006);}
 d=smin(d,cap(q,vec3(-.02,.02,0),vec3(-.062,.075,-.012),.013,.010),.012);d=smin(d,cap(q,vec3(-.062,.075,-.012),vec3(-.064,.118,-.026),.0098,.007),.005);return d;}
// one of them; g mirrors, s varies
float body(vec3 p,float g,out float cl){vec3 q=vec3(p.x*g,p.y,p.z);float d=1e3;
 // spine leaning in, ribs
 vec3 H=vec3(-.50,.13,.02),B=vec3(-.63,.46,.03),C=vec3(-.50,.80,.02),N=vec3(-.30,.975,.01),HE=g>0.?vec3(-.128,1.095,0.):vec3(-.118,1.030,0.);float fat=g>0.?0.:.032;
 d=cap(q,H,B,.145+fat,.125+fat);d=smin(d,cap(q,B,C,.128+fat,.150+fat*.6),.10);d=smin(d,cap(q,C,vec3(-.40,.895,0.),.13,.075),.08);d=smin(d,cap(q,vec3(-.42,.90,0.),HE+vec3(-.072,-.065,0.),.050+fat*.4,.040+fat*.3),.05);
 {float a=atan(q.z,q.x+.55);float rb=sin((q.y*1.0+.35*(q.x+.5))*92.);d-=.0045*rb*smoothstep(.45,.55,q.y)*smoothstep(.86,.78,q.y)*smoothstep(-.02,.02,abs(q.z)-.03);}
 {float v=length(vec2(q.z,min(0.,0.)));float sp=sin(q.y*70.);d-=.008*(.5+.5*sp)*smoothstep(.03,.0,abs(q.z-.02))*step(q.x,-.55);}
 vec3 h=q-HE;h.xy=rot(g>0.?.34:.74)*h.xy;d=smin(d,skull(h),.012);
 // legs drawn up, crossing the other's
 for(int i=0;i<2;i++){float z=i==0?-.155:.17;float o=i==0?0.:.05;vec3 k=vec3(-.155-o,.52+.05*o,z*1.05),f=vec3(-.27+.42*(g>0.?float(i):1.-float(i))*.55,.045,z*(g>0.?1.2:.72));d=smin(d,cap(q,vec3(-.47,.15,z*.65),k,.082,.050),.05);d=smin(d,cap(q,k,f,.050,.030),.022);d=smin(d,length(q-k)-.050,.02);
  d=smin(d,cap(q,f,f+vec3(.13,-.022,-.01),.028,.017),.02);}
 // the arm behind the other's back, and the arm on this side
 vec3 S1=vec3(-.40,.87,-.165),E1=g>0.?vec3(-.09,.895,-.30):vec3(-.17,.575,-.285),W1=g>0.?vec3(.25,.925,-.255):vec3(-.05,.600,-.190);
 d=smin(d,length(q-S1)-.056,.05);d=smin(d,cap(q,S1,E1,.045,.031),.03);d=smin(d,cap(q,E1,W1,.032,.019),.012);
 vec3 dr=g>0.?normalize(vec3(.95,-.22,.10)):normalize(vec3(.75,.25,-.05));vec3 nr=g>0.?normalize(vec3(.1,.0,-1.)):normalize(vec3(-.2,.9,-.5));d=smin(d,hand5(q,W1,dr,nr,1.),.014);
 vec3 S2=vec3(-.40,.87,.17),E2=vec3(.02,.74,.30),W2=vec3(.36,.86,.20);d=smin(d,cap(q,S2,E2,.045,.032),.03);d=smin(d,cap(q,E2,W2,.032,.02),.012);
 return d;}
float cloth(vec3 p){vec3 q=p;q.x=abs(q.x);float t=p.x<0.?0.:1.;
 q.x-=.045*t;q.y+=.05*t*smoothstep(.4,.9,q.y);float b=cap(q,vec3(-.0+.57,.10,.02),vec3(.70,.46,.03),.20+.05*t,.185+.03*t);b=smin(b,cap(q,vec3(.70,.46,.03),vec3(.55,.83,.02),.185,.185),.16);b=smin(b,cap(q,vec3(.55,.83,.02),vec3(.34,.99,.03),.175,.09),.12);
 float w=smoothstep(.62,.0,q.y);b=smin(b,cap(q,vec3(.70,-.02,.02),vec3(1.05+.1*t,-.10,-.10),.30,.13),.25);
 float f=sinew(p*vec3(1.,1.,1.)+vec3(3.*t,0,2.),3.6,.24);b+=.045-.10*f;b+=.012*sin(atan(p.z,q.x-.6)*15.+p.y*4.+2.*t)*w;
 float sh=abs(b)-.006;float edge=.44+.10*noise(vec3(p.y*5.,t*7.,p.z*3.))+.05*noise(vec3(p.y*22.,t*3.,p.z*9.))-.16*smoothstep(.72,1.02,q.y)-.05*smoothstep(.2,.0,q.y);
 float open=edge-q.x;sh=smax(sh,open*.8,.01);sh=max(sh,p.y-1.09+.05*noise(p*9.));return sh*.62;}
Hit map(vec3 p){Hit h=Hit(1e3,0.);float d,c;
 {float e=p.y+.012*noise(vec3(p.xz*2.3,1.))+.02*noise(vec3(p.xz*.9,5.));if(e<.05){e+=.006*(1.-2.*veins(vec3(p.xz,.7),3.1));e+=.004*sinew(vec3(p.x,p.z*.3,2.),6.,.5);}h=Hit(e*.85,0.);}
 float bb=box(p-vec3(0,.6,0),vec3(1.25,.68,.62));if(bb>.12){h.d=min(h.d,bb);}
 else{for(int i=0;i<2;i++){float g=i==0?1.:-1.;vec3 q=p;if(i==1){q.y-=.012;q.x-=.0;}d=body(q,g,c);if(d<.05){d+=.0028-.0062*sinew(q+float(i)*5.,13.,.35);if(d<.012)d-=.0016*veins(q+float(i)*3.,17.);if(d<.004)d+=.0004-.0009*sinew(q,90.,.5);}d*=.72;if(d<h.d)h=Hit(d,2.+float(i));}
  d=cloth(p);if(d<.03){d+=.0016-.0036*sinew(p+4.,24.,.3);}if(d<h.d)h=Hit(d,4.);}
 // threads that leave the cloth and go into the dark
 for(int i=0;i<16;i++){float f=float(i),sd=i%2==0?1.:-1.;vec3 a=vec3(sd*(.62+.14*h1(f)),.25+.68*h1(f+9.),.05*sin(f)),b=vec3(sd*(2.6+2.5*h1(f+3.)),-.2+3.6*h1(f+5.),-1.2+4.6*h1(f+7.));vec3 ab=b-a;float t=clamp(dot(p-a,ab)/dot(ab,ab),0.,1.);vec3 q=p-a-ab*t;q.y+=.32*sin(t*3.14159)*(.4+h1(f+1.));d=(length(q)-.0042*(1.-.5*t))*.7;if(d<h.d)h=Hit(d,5.);}
 // the wall, written over
 {float e=5.2-p.z+.10*noise(p*.8)+.05*noise(p*3.);if(e<.2){vec2 g=vec2(.105,.30);vec2 pw=p.xy;pw.y+=.16*sin(p.x*1.1+.7)+.06*sin(p.x*3.1);pw.x+=.35*h1(floor(pw.y/.30))+.05*sin(p.y*7.);vec2 id=floor(pw/g),f=(fract(pw/g)-.5)*g;float s=h2(id);float gone=noise(vec3(id*vec2(.10,.5),3.));f.x+=.02*(s-.5)+.10*f.y*(h1(s*9.)-.5);float mk=max(abs(f.x)-.0065,abs(f.y)-.075-.055*s);float rch=length((p.xy-vec2(1.9,.75))*vec2(.62,.80));if(s<.99-.17*rch*rch&&gone>.10+.21*rch&&p.y>.1)e+=.02*smoothstep(.006,-.004,mk);if(mod(id.x,5.)==4.){float k=abs(f.y+ (f.x)*.6)-.008;}e+=.008*fbm(p*7.,4);}e*=.8;if(e<h.d)h=Hit(e,6.);}
 return h;}
void paint(vec3 p,vec3 n,float m,out vec3 al,out vec3 em,out float sway,out float sh){em=vec3(0);sway=0.;sh=0.;float g=fbm(p*6.,5);
 if(m<.5)al=vec3(.23,.19,.20)*(.45+g);
 else if(m<3.5){float v=veins(p+(m-2.)*3.,17.);al=mix(m<2.5?vec3(.55,.44,.38):vec3(.46,.42,.44),vec3(.34,.20,.17),.7*g)*(.65+.7*fbm(p*31.,4));al=mix(al,vec3(.24,.17,.22),.5*v);sway=.7;sh=.12;}
 else if(m<4.5){al=mix(vec3(.23,.10,.095),vec3(.34,.235,.23),smoothstep(.25,.75,fbm(p*vec3(4.,1.5,4.),4)))*(.55+.8*g);sway=.7;sh=.35;}
 else if(m<5.5)al=vec3(.25,.18,.17);else al=vec3(.40,.35,.40)*(.5+.9*fbm(p*1.4,5));}
void light(int k,vec3 p,out vec3 lp,out vec3 lc,out float cold){cold=0.;
 if(k==0){vec3 r=vec3(rnd(),rnd(),rnd())-.5;lp=W+vec3(r.x*.12,r.y*.12,.02+r.z*.05);lc=vec3(1.,.42,.12)*.50;}
 else if(k==1){cold=1.;lp=vec3(-1.6+1.2*(rnd()-.5),3.4,3.4+1.4*(rnd()-.5));lc=vec3(.74,.66,.92)*5.6;}
 else{cold=1.;lp=vec3(3.6,2.7,-2.6);lc=vec3(.46,.50,.74)*1.9;}}
