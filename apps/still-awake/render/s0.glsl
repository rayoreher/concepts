// Place 1. The plain, and the house on it.
#define LENS .60
#define STEP .8
#define NEAR .5
#define FAR 1500.
#define SCALE 1.
#define SKYREACH 90.
#define SKYLIGHT 1.
#define FOG .0034
#define FOGY 0.
#define FOGH .006
#define RIM .9
#define LIGHTS 3
#define SHAFTS 2
const float HAZES[6]=float[6](1.,.50,.17,.075,.04,.028);
const float EXPO[6]=float[6](.92,.70,.56,.72,.95,1.05);
#define HOLEDEEP .8
#define HOLEGLOW vec3(1.5,.62,.22)
const float HZ=392.;const vec3 W=vec3(0.,62.,407.); // the lit window
void cam(out vec3 ro,out vec3 ta){ro=vec3(3.,7.5,-6.);ta=W;}
vec3 sky(vec3 d){vec3 g=normalize(vec3(-.10,.13,1.));float a=max(dot(d,g),0.);float h=clamp(d.y,0.,1.);
 vec3 c=mix(vec3(.30,.115,.035),vec3(.035,.018,.016),smoothstep(0.,.55,h));
 vec3 q=vec3(d.x*2.6,d.y*8.,d.z*1.6)/max(.35,d.y+.55);float w=fbm(q*1.1+3.,4);float cl=fbm(q+vec3(1.7*w,.9*w,0.)+vec3(4.,1.,2.),6);
 c*=.35+1.5*cl;float hot=smoothstep(.30,.72,cl);
 c+=vec3(1.1,.42,.10)*pow(a,14.)*(.25+.75*hot)*1.0+vec3(1.6,.95,.38)*pow(a,90.)*(.45+.55*hot)*1.15;c+=vec3(.055,.06,.07)*smoothstep(.1,-.8,d.z);return c;}
vec3 ambient(vec3 d){return vec3(.10,.055,.03);}
vec3 airlight(vec3 rd,float t){vec3 g=normalize(vec3(-.10,.05,1.));float a=max(dot(rd,g),0.);return mix(vec3(.125,.055,.026),vec3(.10,.05,.03),smoothstep(0.,.4,rd.y))+vec3(.62,.25,.065)*pow(a,16.)*.75+vec3(.9,.5,.2)*pow(a,120.)*.35;}
float path(float z){return 14.*sin(z*.018+.5)-3.;}
float archHole(vec2 p,float w,float h){ // pointed arch, bottom at 0
 p.x=abs(p.x);float a=p.y<h?p.x-w:length(p-vec2(-w*.9,h))-w*1.9;return max(a,-p.y);}
float holeAt(vec3 p){vec2 w=vec2(p.x,p.y-W.y+4.);return smoothstep(.02,-.02,archHole(w,2.5+.10*sin(p.y*1.3)+.07*sin(p.y*3.7+1.),5.2)-.14);}
float house(vec3 p){ // front at z=0, facing -z
 float bnd=box(p-vec3(0,100,-5),vec3(112,125,92));if(bnd>30.)return bnd;
 float y=p.y;vec3 q=p;q.x+=5.*sin(y*.021)+2.*sin(y*.06);
 // two towers, never the same
 float r1=mix(23.,3.,smoothstep(20.,208.,y))+2.*sin(y*.13),r2=mix(21.,2.5,smoothstep(10.,162.,y))+2.*sin(y*.16+2.);
 vec2 a=q.xz-vec2(-33.+.04*y,18.),b=q.xz-vec2(34.-.03*y,20.);
 float t1=(length(a)-r1)*.8,t2=(length(b)-r2)*.8;t1=max(t1,y-212.);t2=max(t2,y-166.);
 float d=smin(t1,t2,16.);
 // the body between them, rising to a broken crown
 float top=112.+16.*sin(q.x*.17)-abs(q.x)*.7;d=smin(d,max(box(q-vec3(0,50,24),vec3(36.,64.,20.))-3.,y-top),18.);
 // it leans on its elbows
 float ax=abs(q.x),sd=q.x<0.?0.:1.;for(int i=0;i<4;i++){float f=float(i),v=h1(f+sd*4.+2.);vec3 k=vec3(ax,y,q.z);
  vec3 sh=vec3(30.-3.*f,92.-17.*f+9.*v,8.-1.*f),el=vec3(52.+9.*f+8.*v,46.-9.*f+12.*v,-4.-13.*f),hd=vec3(43.+16.*f+9.*v,-4.,-30.-13.*f+10.*v);
  if(i==2&&sd>.5){el.y+=17.;hd=vec3(88.,15.,-50.);} // this one is lifted, to let somebody in
  float ar=smin(cap(k,sh,el,9.5-f,5.6-.6*f),cap(k,el,hd,6.2-.6*f,3.1),5.);
  for(int j=0;j<4;j++){float g=float(j);vec3 e=hd+vec3((g-1.5)*3.4,-3.,-9.-2.*sin(g*2.+f));vec3 kn=mix(hd,e,.5)+vec3(0,3.,0);ar=smin(ar,smin(cap(k,hd,kn,1.6,1.3),cap(k,kn,e,1.3,.7),.6),1.2);}
  d=smin(d,ar*.85,6.);}
 // long ribs all the way up, as if poured
 if(d<12.){float s=sinew(p+vec3(0,0,9),.055,.16);float am=clamp((210.-y)/90.,.16,1.);d+=(3.6-9.*s)*am;
  if(d<5.){fp=max(fp,.004);float s2=sinew(p,.22,.2);d+=.9-2.2*s2;}}
 // thorns on the shoulders
 {vec3 k=q;float sx=sign(k.x);k.x=abs(k.x)-33.;float i=floor(y/17.);float an=atan(k.x,k.z-18.);float yy=y-(i+.5)*17.;float R=(sx<0.?mix(23.,3.,smoothstep(20.,208.,y)):mix(21.,2.5,smoothstep(10.,162.,y)));float sec=6.28318/7.;float id=floor(an/sec+.5+i*.37);float aa=an-(id-i*.37)*sec;float L=length(k.xz-vec2(0,18.));vec3 e=vec3(L*sin(aa),yy,L*cos(aa)-R);if(y>60.&&y<(sx<0.?200.:154.))d=smin(d,cap(e,vec3(0,-3.,-2.),vec3(0,8.+7.*h1(id+i*3.1),4.+4.*h1(id*2.+i)),1.2,.08)*.7,2.);}
 // rows of dark openings
 {vec2 c=vec2(q.x,y);float rw=floor(y/21.);vec2 g=vec2(mod(q.x+rw*4.7,9.4)-4.7,y-rw*21.-4.);float hs=h2(vec2(floor((q.x+rw*4.7)/9.4),rw));if(y>16.&&y<190.&&hs>.3&&abs(q.x)>13.){float was=d;d=smax(d,-max(archHole(g,1.5+hs,7.+4.*hs),q.z-22.),1.5);float tz=6.5;vec3 cr=vec3(g.x,g.y-.2,tz-q.z);float sc=4.6+1.6*hs;if(was<.5&&length(cr)<9.)d=min(d,crouch(cr/sc,hs*40.)*sc*.75);}}
 // the great hollow in the middle, steps deep
 vec2 c=vec2(p.x,p.y-30.);for(int i=0;i<3;i++){float f=float(i);float h=max(archHole(c-vec2(0,f*4.),15.-f*3.4,38.-f*4.),p.z-(2.+f*7.));d=smax(d,-h,2.);}
 if(d<1.6){float a=sinew(p+3.,.62,.3);d+=.30-.62*a;if(d<.4)d-=.10*veins(p,.9);}
 return d;}
// the wall around the window: people, shoulder to shoulder, two deep
vec3 someone(vec3 p,float back,float lay,out float s){vec2 g=vec2(1.7,1.92);p.x+=lay*.8;p.y+=lay*.96+.25*sin(p.x*.6+lay*2.);float r=floor(p.y/g.y);p.x+=r*.77+.3*sin(r*2.1);vec2 id=vec2(floor(p.x/g.x),r)+lay*37.;vec3 q=vec3(mod(p.x,g.x)-.5*g.x,p.y-r*g.y-.12,back-p.z+.38*lay);s=h2(id+3.);
 q.x+=.42*(s-.5);q.z-=.5*(h1(s*53.)-.4);q.xy=rot((h1(s*37.)-.5)*.9)*q.xy;q.xz=rot((h1(s*91.)-.5)*1.9)*q.xz;return q/(1.9+.35*h1(s*17.));}
float bodies(vec3 p,float back){float d=1e3;for(float l=0.;l<2.;l++){float s;vec3 q=someone(p,back,l,s);float e=crouch(q,s*20.)*1.9*.62;if(e<.12)e+=.018-.05*sinew(q+s*9.,5.,.3);d=min(d,e);}return d;}
Hit map(vec3 p){
 float gr=p.y+1.6*noise(vec3(p.xz*.018,3.))*3.-3.2+.5*noise(vec3(p.xz*.09,7.));float d=gr*.8;
 if(gr<.7){vec3 q=vec3(p.xz,0.);float v=veins(vec3(q.xy*1.,1.),.42);d+=.16*v*0.+.10*(1.-v)*0.-.05*v;d+=.12*(fbm(vec3(q.xy*2.2,2.),4)-.5);}
 Hit h=Hit(d,0.);
 vec3 q=p-vec3(0,0,HZ);float c=house(q),bm=1.;
 if(c<3.&&abs(q.x)<17.&&q.y>26.&&q.y<92.){float bk=15.4;float b=1e3;
   // behind the hollow stands the wall of those who came
   b=max(bodies(vec3(q.x,q.y,q.z),bk),0.-1e3);float wall=(bk+.5-q.z);b=min(b,wall);
   vec2 w=vec2(q.x,q.y-W.y+4.);float hl=archHole(w,2.5+.10*sin(q.y*1.3)+.07*sin(q.y*3.7+1.),5.2);b=smax(b,-(hl),.5);
   {float fr=max(abs(hl-.35)-.30,abs(q.z-bk+.6)-.9);fr+=.10-.24*sinew(q,2.2,.5);b=smin(b,fr,.6);}
   b=max(b,-(q.z-9.));if(b<c){c=b;bm=hl<1.?1.:8.;}}
 {vec2 w=vec2(q.x,q.y-W.y+4.);float hl=archHole(w,2.6,5.2);c=max(c,-max(hl,abs(q.z-24.)-13.));}
 // somebody in the wall holds on to the sill
 {vec3 k=vec3(q.x,q.y-W.y+4.,q.z-15.4);float L=length(k-vec3(1.2,-.3,-1.));if(L<9.&&L>2.6)c=min(c,L-2.1);if(L<=2.6)for(int j=0;j<4;j++){float f=float(j),x=.55+.36*f,u=.06*sin(f*2.+1.);vec3 a=vec3(x-.10,.10+u,.9),e=vec3(x,.24+u,-1.5),g=vec3(x+.05+.03*f,-.42-.08*f+.05*f*f+u,-2.35),t=vec3(x+.10+.05*f,-1.22+.16*(f-1.2)*(f-1.2)+u,-2.20);float n=smin(cap(k,a,e,.15,.135),cap(k,e,g,.135,.12),.05);n=smin(n,cap(k,g,t,.12,.085),.05);n+=.012-.03*sinew(k.xzy,5.,.4);n*=.8;if(n<c){c=n;bm=1.;}}}
 if(c<h.d)h=Hit(c,bm);
 // those who walk
 if(p.z>16.&&p.z<345.&&p.y<6.){float sp=6.4;float i=floor(p.z/sp);for(float k=-0.;k<=0.;k++){float id=i+k;float z=(id+.5)*sp+1.6*(h1(id)-.5);float x=path(z)+1.8*(h1(id*3.)-.5);if(h1(id*5.3)>.12){float y0=-(4.8*noise(vec3(vec2(x,z)*.018,3.))-3.2+.5*noise(vec3(vec2(x,z)*.09,7.)));vec3 w=(p-vec3(x,y0-.08,z))/(1.05+.35*h1(id*9.));float dw=walker(w,id)*.7;if(dw<h.d)h=Hit(dw,2.);}}h.d=min(h.d,max(.35*sp-abs(p.z-(i+.5)*sp),0.)+.9);if(h.d>=.9&&gr*.8>h.d)h.m=0.;}
 // masts nobody remembers raising
 for(int i=0;i<6;i++){float f=float(i);vec3 b=i==0?vec3(-9.5,0,13.):i==1?vec3(12.5,0,19.):i==2?vec3(-24.,0,46.):i==3?vec3(27.,0,64.):i==4?vec3(-44.,0,120.):vec3(58.,0,150.);float H=i==0?19.:i==1?14.:i==2?30.:i==3?24.:i==4?44.:40.;
  vec3 k=p-b;k.x-=(i%2==0?1.:-1.)*.0045*k.y*k.y*(1.2-.1*f);k.z+=.3*sin(k.y*.3+f);if(abs(k.x)<9.&&abs(k.z)<6.){float r=mix(.55,.10,clamp(k.y/H,0.,1.))*(1.+f*.12);float m=(max(length(k.xz)-r,k.y-H))*.8;if(m<.6)m+=.14-.34*sinew(k,1.1,.16);
   float sd=i%2==0?-1.:1.;m=smin(m,cap(k,vec3(-.5*sd,H*.80,0),vec3(1.5*sd,H*.87,.2),.12,.03),.3);
   // rags, worn to threads
   float sg=.55*sin(clamp((k.x+2.4)/4.6,0.,1.)*3.14159);float ry=H*.85-.35*abs(k.x)-.5*sg-k.y;vec3 rg=k;float fd=smoothstep(0.,2.,ry);
   rg.z+=fd*(.42*sin(k.x*2.1+.5*k.y+f)+.2*sin(k.x*5.3-k.y*.8+f*2.)+.12*noise(k*vec3(6.,1.2,1.)));rg.x+=.10*ry*sin(f*3.+ry*.35);
   float cn=noise(vec3(rg.x*1.9,f*7.,1.)),cf=noise(vec3(rg.x*8.,f*3.+ry*.12,4.)),cv=noise(vec3(rg.x*3.2,ry*.7,f*5.));
   float ln=2.5+15.*cn*cn+6.*cf*cf*cf;float gap=mix(-.25,.62,smoothstep(0.,ln,ry))-.75*cv-.3*cf+.16;
   float rag=max(max(max(abs(rg.z)-.028,(abs(rg.x-sd*(.55+.045*ry))-1.15+.03*ry)),max(-ry,ry-ln)),gap*.55)*.42;float mt=m<rag?3.:4.;m=min(m,rag);if(m<h.d)h=Hit(m,mt);}else h.d=min(h.d,max(max(abs(k.x)-9.,abs(k.z)-6.),0.)+1.5);}
 return h;}
void paint(vec3 p,vec3 n,float m,out vec3 al,out vec3 em,out float sway,out float sh){em=vec3(0);sway=0.;sh=0.;float g=fbm(p*.35,4);
 if(m<.5){float v=veins(vec3(p.xz,1.),.42);al=mix(vec3(.23,.15,.09),vec3(.42,.29,.17),g)*(1.-.45*v);}
 else if(m<1.5){float s=noise(p*vec3(.3,.05,.3));al=mix(vec3(.30,.21,.14),vec3(.60,.47,.33),s)*(.7+.5*fbm(p*1.7,4));}
 else if(m>7.5){float b=1e3;al=vec3(.2);for(float l=0.;l<2.;l++){float s;vec3 q=someone(p-vec3(0,0,HZ),15.4,l,s);float e=crouch(q,s*20.);if(e<b){b=e;float hd=length((q-vec3(.03,.84,.18))*vec3(1.,.8,.9));float c=h1(s*71.);vec3 cl=c<.13?vec3(.17,.045,.03):c<.5?vec3(.10,.10,.11):c<.8?vec3(.21,.14,.09):vec3(.32,.26,.19);al=mix(vec3(.62,.52,.40),cl,smoothstep(.13,.19,hd))*(.55+.8*fbm(q*9.+s*5.,4));}}}
 else if(m<2.5){al=vec3(.13,.09,.07)*(.7+g);sway=.25;}
 else if(m<3.5)al=vec3(.36,.26,.18)*(.6+.8*g);else{al=vec3(.34,.13,.07)*(.6+.8*g);sway=1.;sh=.7;}}
void light(int k,vec3 p,out vec3 lp,out vec3 lc,out float cold){cold=0.;
 if(k==0){lp=W+vec3(3.*(rnd()-.5),(rnd()-.5)*8.,7.);lc=vec3(1.,.42,.13)*560.;}
 else if(k==1){cold=1.;lp=vec3(-420.,430.,2400.);lc=vec3(1.,.5,.18)*4.2e6;}
 else{lp=W+vec3(-7.+5.*(rnd()-.5),-10.+3.*rnd(),-15.);lc=vec3(1.,.42,.14)*150.;}} // what the window throws back from the sill
