// The painter: one light path per call, many calls per picture.
vec3 normalAt(vec3 p,float e){vec3 n=vec3(0);for(int i=min(frame,0);i<4;i++){vec3 k=.5773*(2.*vec3((((i+3)>>1)&1),((i>>1)&1),(i&1))-1.);n+=k*map(p+k*e).d;}return normalize(n);}
float march(vec3 ro,vec3 rd,float t0,float tm,int n,float pix,out float m){float t=t0;m=-1.;for(int i=0;i<n;i++){fp=max(pix*t,1e-5);Hit h=map(ro+rd*t);if(h.d<fp*.6){m=h.m;return t;}t+=h.d*STEP;if(t>tm)break;}return t>tm?-1.:t;}
bool blocked(vec3 ro,vec3 rd,float tm,float pix){float t=max(SCALE*.004,pix*4.);for(int i=0;i<56;i++){fp=max(pix*(1.+t),SCALE*.003);float d=map(ro+rd*t).d;if(d<fp*.35)return true;t+=max(d*.95,fp*.5);if(t>tm)return false;}return false;}
vec3 cosdir(vec3 n){float a=6.28318*rnd(),u=2.*rnd()-1.;return normalize(n*1.0001+vec3(sqrt(1.-u*u)*vec2(cos(a),sin(a)),u));}
float dens(vec3 p){return FOG*haze*exp(-max(p.y-FOGY,0.)*FOGH);}
float optical(vec3 ro,vec3 rd,float t){float s=0.;for(int i=0;i<6;i++){s+=dens(ro+rd*t*(float(i)+.5)/6.);}return s*t/6.;}
void main(){
 uvec2 px=uvec2(gl_FragCoord.xy);rs=uh(px.x+uh(px.y+uh(uint(frame)*7919u+13u)));
 vec2 u=(gl_FragCoord.xy+vec2(rnd(),rnd())-.5)/res*2.-1.;u*=zoom;
 vec3 ro,ta;cam(ro,ta);vec3 f=normalize(ta-ro),r=normalize(cross(f,vec3(0,1,0))),up=cross(r,f);
 vec3 rd=normalize(f+(r*u.x+up*u.y)*LENS);float pix=2.*zoom*LENS/res.x;float tT=length(ta-ro);
 float m;float t=march(ro,rd,NEAR,FAR,420,pix,m);float tp=tT/dot(rd,f);
 vec3 base=vec3(0),fire=vec3(0);vec3 N=-rd;float hole=0.,sway=0.;float tf=t<0.?FAR:t;
 if(t<0.){base=sky(rd);}
 else{vec3 p=ro+rd*t;fp=pix*t;N=normalAt(p,max(fp*.8,SCALE*2e-5));vec3 al,em;float sh;paint(p,N,m,al,em,sway,sh);
  vec3 q=p+N*max(fp*2.,SCALE*3e-4);
  // the sky, or what the light met on the way
  vec3 d=cosdir(N);float mm;float pp=max(pix*3.,.002);float tt=march(q,d,SCALE*.003+fp*2.,SKYREACH,44,pp,mm);
  vec3 amb;if(tt<0.)amb=sky(d)*SKYLIGHT;else{vec3 p2=q+d*tt;vec3 a2,e2;float s2,sh2;fp=pp*tt;paint(p2,-d,mm,a2,e2,s2,sh2);amb=a2*ambient(d)*.55;fire+=al*e2;}
  base+=al*amb;
  // lights
  int k=int(rnd()*float(LIGHTS));vec3 lp,lc;float cold;light(k,p,lp,lc,cold);vec3 L=lp-q;float l=length(L);L/=l;float nl=max(dot(N,L),0.);nl=mix(nl,max(.5+.5*dot(N,L),0.)*.5,sh);
  if(nl>0.&&dot(lc,lc)>0.&&!blocked(q,L,l*.985-SCALE*.004,pp)){vec3 c=al*lc*nl/(l*l+SCALE*1e-4)*float(LIGHTS);if(cold>.5)base+=c;else fire+=c;}
  // thin edges catch the light behind
  float rim=pow(1.-max(dot(N,-rd),0.),4.);base+=al*sky(rd)*rim*RIM*haze;
  fire+=em;}
 hole=holeAt(ro+rd*tp)*step(tp,tf);if(hole>.002&&(t<0.||tf>tp+HOLEDEEP)){base*=1.-hole;fire=mix(fire,HOLEGLOW,hole);tf=hole>.5?tp:tf;}else hole=0.;
 // air
 float od=optical(ro,rd,tf),T=exp(-od);vec3 air=airlight(rd,tf);
 base=base*T+air*(1.-T);fire*=T;
 {int k=int(rnd()*float(LIGHTS));vec3 lp,lc;float cold;light(k,ro+rd*min(tf,tT),lp,lc,cold);vec3 a=ro-lp;float b=dot(rd,a),c=sqrt(max(dot(a,a)-b*b,1e-6));
  float th0=atan(b/c),th1=atan((tf+b)/c),th=mix(th0,th1,rnd()),s=clamp(c*tan(th)-b,0.,tf);vec3 q=ro+rd*s,L=lp-q;float l=length(L);
  if(dot(lc,lc)>0.&&(k>=SHAFTS||!blocked(q,L/l,l*.985-SCALE*.004,.01))){vec3 g=lc*dens(q)*exp(-optical(ro,rd,s))*(th1-th0)/c*.08*float(LIGHTS);if(cold>.5)base+=g;else fire+=g;}}
 vec3 c=base+fire;c=min(c,vec3(12.));fire=min(fire,vec3(12.));
 float dv=clamp(.5+log2(tT/tf)/12.,0.,1.);vec3 vn=vec3(dot(N,r),dot(N,up),dot(N,-f));
 o0=vec4(c,1.);o1=vec4(dv,hole,dot(fire,vec3(.3,.5,.2)),sway);o2=vec4(vn,1.);}
