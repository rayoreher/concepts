// Place 5. What they have been keeping.
#define LENS .60
#define STEP .8
#define NEAR .05
#define FAR 12.
#define SCALE .01
#define SKYREACH 1.2
#define SKYLIGHT 1.
#define FOG .15
#define FOGY -9.
#define FOGH 0.
#define RIM .35
#define LIGHTS 3
#define SHAFTS 1
#define HOLEDEEP .3
#define HOLEGLOW vec3(1.25,.52,.16)
const float HAZES[4]=float[4](1.,.7,.45,.3);
const float EXPO[4]=float[4](1.25,1.05,.72,.46);
const vec3 W=vec3(0.,0.,0.);
void cam(out vec3 ro,out vec3 ta){ro=vec3(0.,.16,-1.62);ta=W;}
vec3 sky(vec3 d){return vec3(.012,.008,.008)+vec3(.02,.011,.009)*smoothstep(-.4,1.,d.y);}
vec3 ambient(vec3 d){return vec3(.03,.013,.008);}
vec3 airlight(vec3 rd,float t){return vec3(.012,.0065,.005);}
const float ER=.108;
float crackAt(vec2 p){p=rot(-.20)*p;float t=p.x/.106,h=.082*pow(max(1.-t*t,0.),1.25);return (abs(p.y-.010*sin(p.x*38.)-.004*sin(p.x*170.))-h)*.7+.0012;} // the gap between two enormous fingers
float holeAt(vec3 p){return smoothstep(.0,-1.,crackAt(p.xy)/mix(.0025,.016,smoothstep(.030,.085,abs(p.x))));}
// a hand: wrist at 0, fingers along +y, palm towards -z. cu = how far the fingers close
float hand(vec3 p,float cu,float s,out float nail){float d=1e3;nail=1e3;
 d=cap(p,vec3(0,-.95,.05),vec3(0,-.02,0),.072,.050);d=smin(d,cap(p,vec3(-.03,-.95,.04),vec3(-.026,-.02,0),.045,.036),.04);
 d=smin(d,length(p-vec3(.040,-.015,.018))-.028,.03);
 for(int i=0;i<4;i++){float f=float(i)-1.5;float ln=1.-.055*f*f+(i==1?.03:0.)-(i==3?.10:0.);vec3 k=vec3(f*.074,.285-.014*f*f,.014-.010*f*f);
  d=smin(d,cap(p,vec3(f*.034,.01,.004),k,.034,.031),.026);d=smin(d,length(p-k-vec3(0,0,.010))-.031,.018);
  float a=cu*.55+.12*sin(s*3.+f*2.),sp=f*.075+.03*sin(s*5.+f);vec3 o=k;float L=.165*ln,r=.0300;
  for(int j=0;j<3;j++){vec3 dir=normalize(vec3(sp,cos(a),-sin(a)));vec3 e=o+dir*L;float g=cap(p,o,e,r,r*.80);g=smin(g,length(p-e+dir*.004-vec3(0,cos(a+1.57),-sin(a+1.57))*-.004)-r*.92,.012);d=smin(d,g,.010);
   if(j==2){vec3 up=vec3(0.,sin(a),cos(a));vec3 q=p-(e-dir*.012)-up*r*.62;q=vec3(q.x-sp*q.y,dot(q,dir),dot(q,up));nail=min(nail,ell(q,vec3(.0165,.026,.008)));}
   o=e;L*=j==0?.68:.80;r*=.82;a+=cu*(j==0?.95:.62)+.10*sin(s*7.+f*3.+float(j));}}
 {vec3 a=vec3(-.045,.04,-.01),b=vec3(-.135,.15,-.055),c=vec3(-.150,.265,-.105-.05*cu),e=vec3(-.128,.345,-.155-.07*cu);d=smin(d,cap(p,a,b,.040,.033),.035);d=smin(d,cap(p,b,c,.031,.026),.012);d=smin(d,cap(p,c,e,.026,.019),.010);d=smin(d,length(p-b)-.034,.015);d=smin(d,length(p-c)-.0275,.012);}
 // cords on the back of the hand
 {for(int i=0;i<4;i++){float f=float(i)-1.5;d=smin(d,cap(p,vec3(f*.020,-.06,.040),vec3(f*.070,.27-.014*f*f,.036),.008,.0085),.016);}}
 return min(d,nail);}
mat3 basis(vec3 y,vec3 z){y=normalize(y);vec3 x=normalize(cross(y,z));z=cross(x,y);return mat3(x,y,z);}
void place(int i,out vec3 w,out mat3 B,out float sc,out float cu,out float mir){
 if(i==0){w=vec3(-1.95,-.045,.10);B=basis(vec3(1.,.02,-.03),vec3(.10,-.50,.85));sc=4.5;cu=.10;mir=1.;} // at first you take this one for the ground
 else if(i==1){w=vec3(-.72,.20,-.27);B=basis(vec3(.95,-.10,-.10),vec3(.12,.86,-.50));sc=1.02;cu=.42;mir=-1.;}
 else if(i==2){w=vec3(.55,.50,-.25);B=basis(vec3(-.72,-.60,-.12),vec3(-.45,.62,-.62));sc=.98;cu=.50;mir=1.;}
 else{w=vec3(1.75,1.22,.95);B=basis(vec3(-.80,-.50,-.18),vec3(-.25,.25,-1.));sc=2.7;cu=.30;mir=-1.;}} // and this one hardly at all
Hit map(vec3 p){Hit h=Hit(1e3,1.);
 for(int i=0;i<4;i++){vec3 w;mat3 B;float sc,cu,mir,nl;place(i,w,B,sc,cu,mir);vec3 q=((p-w)*B)/sc;q.x*=mir;float bb=box(q-vec3(0,-.2,-.05),vec3(.25,.85,.35));if(bb>.12){h.d=min(h.d,bb*sc);continue;}
  float d=hand(q,cu,float(i)*1.7+1.,nl);if(i==0)d-=.0065;bool isn=nl<d+.0004;if(d<.05&&!isn){float fk=fp;fp/=sc;d+=.0020-.0046*sinew(q.xyz+float(i)*4.,17.,.32);if(d<.01)d-=.0017*veins(q+float(i)*9.,19.);if(d<.005){d+=.0010*sin(q.y*330.+6.*noise(q*40.))*smoothstep(.55,.7,noise(q*vec3(9.,17.,9.)));d+=.0004-.0009*sinew(q.yxz,110.,.5);}fp=fk;}
  d*=sc*.74;if(d<h.d)h=Hit(d,isn?6.:2.+float(i));}
 // sleeves of the outer pair fall away as threads
 return h;}
void paint(vec3 p,vec3 n,float m,out vec3 al,out vec3 em,out float sway,out float sh){em=vec3(0);sway=.35;sh=.10;float i=m-2.;float g=fbm(p*11.,5);
 if(m>5.5){al=vec3(.50,.36,.26)*(.6+.5*g)*mix(1.,.35,smoothstep(.45,.65,noise(p*60.)));return;}
 al=mix(vec3(.56,.40,.30),vec3(.33,.17,.13),smoothstep(.3,.75,g))*(.6+.75*fbm(p*47.,4));if(i<.5){al*=mix(vec3(.80,.80,.86),vec3(1.,.72,.55),smoothstep(.3,.7,fbm(p*3.,4)));}if(i>2.5)al*=.16;
 // light comes through the thin parts
 float l=length(p);em=vec3(1.,.13,.03)*.05*exp(-max(l-ER,0.)*13.)*(.5+g);}
void light(int k,vec3 p,out vec3 lp,out vec3 lc,out float cold){cold=0.;
 if(k==0){vec3 r=vec3(rnd(),rnd(),rnd())-.5;lp=vec3(r.x*.17,r.y*.07,r.z*.05-.07);lc=vec3(1.,.42,.11)*.15;}
 else if(k==1){cold=1.;lp=vec3(-1.5,2.1,1.5);lc=vec3(.50,.46,.66)*3.2;}
 else{cold=1.;lp=vec3(1.7,1.4,-1.3);lc=vec3(.55,.34,.26)*1.0;}}
