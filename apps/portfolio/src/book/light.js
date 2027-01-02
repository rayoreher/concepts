// The shaders: letters, seal, picture, sparks, and the last pass with the rays.
export const NOISE = `float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}`
/** The turning sheet: where a point of the page goes when the sheet has turned by u, from 0 (right) to 1 (left). fold() in the shaders and sheet() for the paper are the same curve. */
export const sheet = (x, y, u) => { const c = v => Math.max(0, Math.min(1, v)), d = .1 * (1 - Math.exp(-x * 5)) - .018 * x, e = c(u * 1.5 - .35 * (1 - x / 1.96) - .15 * y), a = Math.PI * e * e * (3 - 2 * e); return [Math.cos(a) * x, Math.sin(a) * x * .8 + d + .015 * c(u * 20)] }
const FOLD = `uniform float uOn,uTurn,uLie,uTall,uHinge;
float dent(float x){return .1*(1.-exp(-x*5.))-.018*x;}
vec2 sheet(float x,float y){float e=clamp(uTurn*1.5-.35*(1.-x/1.96)-.15*y,0.,1.),a=3.14159265*e*e*(3.-2.*e);return vec2(cos(a)*x,sin(a)*x*.8+dent(x)+.015*clamp(uTurn*20.,0.,1.));}
// while the cover still opens, what is written on the left page hangs on the same hinge (uHinge: how far it still has to fall)
// a point above the page keeps its height above the paper, on the front (right) or on the back (left) of the sheet
vec3 fold(vec3 p){float X=abs(p.x),s=p.x<0.?-1.:1.,h=p.z-dent(X);if(uOn<.5){p.z=dent(X)+mix(h,min(h,.005),uLie);if(p.x<0.&&uHinge>0.){float c=cos(uHinge),q=sin(uHinge);p=vec3(c*p.x+q*p.z,p.y,c*p.z-q*p.x);}return p;}h=mix(h,max(h*.2,.024),uLie);float y=clamp(p.y/uTall+.5,0.,1.);vec2 q=sheet(X,y),t=normalize(sheet(X+.01,y)-sheet(max(X-.01,0.),y));return vec3(q.x-s*t.y*h,p.y,q.y+s*t.x*h);}
`
export const LETTERS = {
  vertex: FOLD + `attribute vec3 at;attribute float size;attribute float rune;attribute vec2 letter;attribute float thin;uniform vec2 uGrid;attribute vec3 how;uniform float uRead,uCharge,uKick,uTime,uShow;uniform vec2 uCell;uniform vec3 uSeal;
varying vec2 vR,vL;varying float vK,vTone,vGo,vSeed,vHit;
// a chosen seal sends a wave of light over the words; only the spell itself (uCharge) moves them
void main(){float wave=(length(at.xy-uSeal.xy)-(1.-uKick)*4.6)*1.5;vHit=exp(-wave*wave)*smoothstep(.02,.3,uKick);float s=how.y;float k=clamp((uRead*1.18-how.x)/.18,0.,1.);float e=k*k*(3.-2.*k),f=sin(k*3.14159);vec3 p=at;
p.z+=.012+e*.13+f*(.28+.5*s);p.xy+=f*.11*vec2(sin(s*40.+uTime*1.3),cos(s*57.+uTime));p.y+=e*sin(uTime*.9+s*19.)*.005;
float c=clamp(uCharge*1.9-s*.75,0.,1.);c=c*c*(3.-2.*c);vec2 d=p.xy-uSeal.xy;float a=c*(2.4+s*2.);d=mat2(cos(a),sin(a),-sin(a),cos(a))*d*(1.-c);p.xy=uSeal.xy+d;p.z+=sin(c*3.14159)*.6;
float r=f*(s-.5)*1.8+c*3.*(s-.5),z=size*(1.+f*.35)*(1.-c*.85);vec2 q=mat2(cos(r),sin(r),-sin(r),cos(r))*position.xy*z;
vec2 u=vec2(uv.x,1.-uv.y);float n=rune;if(k>.02&&k<.5)n=mod(rune+floor(s*26.)+floor(uTime*15.+s*9.),26.);vec2 sign=vec2(mod(n,uGrid.x),floor(n/uGrid.x))*uCell;vR=sign+vec2(clamp((u.x-.5)/thin+.5,.01,.99),u.y)*uCell;vL=letter+u*uCell;vK=k;vTone=how.z;vGo=c;vSeed=s;gl_Position=projectionMatrix*modelViewMatrix*vec4(fold(p+vec3(q,0.)),1.);}`,
  fragment: `uniform sampler2D uSheet;uniform vec3 uLight,uInk;uniform float uShow,uDim,uTime;varying vec2 vR,vL;varying float vK,vTone,vGo,vSeed,vHit;
void main(){float m=smoothstep(.3,.8,vK);float d0=mix(texture2D(uSheet,vR).r,texture2D(uSheet,vL).r,m),d=d0+.17*sin(m*3.14159);float w=max(fwidth(d)*.75,.012);float a=smoothstep(.5-w,.5+w,d);
float hot=sin(clamp(vK*1.05,0.,1.)*3.14159),lit=smoothstep(.0,.22,vK);float g=pow(smoothstep(.03,.5,d0),2.2);
vec3 pale=vTone>1.5?uLight*1.25+.06:mix(uLight,vec3(1.,.97,.92),.8)*vTone;vec3 c=mix(uInk,mix(pale,uLight*2.3,hot*.7),lit);c=mix(c,uLight*3.,vGo);c+=uLight*vHit*lit*1.3;
float body=a*mix(.86,1.,lit);float halo=g*lit*(.1+hot*.6+vGo*1.2+vHit*.8);float s=uShow*(1.-vGo*vGo*.9);gl_FragColor=vec4(c*body+uLight*halo,body)*s;}`
}
export const SEAL = {
  vertex: FOLD + `uniform mat4 uLocal,uBook;varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*viewMatrix*uBook*vec4(fold((uLocal*vec4(position,1.)).xyz),1.);}`,
  fragment: `uniform sampler2D uMap;uniform vec3 uLight,uInk;uniform float uLit,uCharge,uShow,uTime;varying vec2 vUv;
void main(){vec2 t=texture2D(uMap,vUv).rg;vec2 p=vUv-.5;float a=fract(atan(p.x,p.y)/6.28318+1.);float l=smoothstep(0.,.05,uLit*1.05-a);float tip=l*smoothstep(.12,0.,uLit*1.05-a-.02)*step(uLit,.995);
vec3 c=mix(uInk,uLight*(.95+uCharge*2.6+tip*3.),l);float halo=t.g*l*(.22+uCharge*1.7+tip*2.);float body=t.r*mix(.8,1.,l);gl_FragColor=vec4(c*body+uLight*halo,body)*uShow;}`
}
export const PICTURE = {
  vertex: FOLD + `uniform mat4 uLocal,uBook;uniform float uGrow;varying vec2 vP;void main(){vP=position.xy;vec4 p=uLocal*vec4(position,1.);if(uGrow<=0.)p.xyz=fold(p.xyz);gl_Position=projectionMatrix*viewMatrix*uBook*p;}`,
  fragment: NOISE + `uniform sampler2D uMap;uniform vec3 uLight;uniform vec2 uFocus,uSize,uScreen;uniform float uPic,uCharge,uGrow,uShow,uTime;varying vec2 vP;
void main(){float r=length(vP);float n=fbm(vP*3.2+uTime*.06),e=.035*uCharge*(fbm(vec2(atan(vP.y,vP.x)*2.,uTime*1.7))-.5)*(1.-uGrow);if(r>1.)discard;
float ia=uSize.x/uSize.y;vec2 half1=ia>1.?vec2(.5/ia,.5):vec2(.5,.5*ia);vec2 f=clamp(uFocus,half1,1.-half1);vec2 wob=normalize(vP+1e-4)*sin(r*20.-uTime*7.)*.014*uCharge*(1.-uGrow);vec2 a=f+(vP*(1.-.12*uCharge)+wob)*half1;
float sa=uScreen.x/uScreen.y;vec2 half2=sa>ia?vec2(.5,.5*ia/sa):vec2(.5*sa/ia,.5);vec2 g=clamp(uFocus,half2,1.-half2)+(gl_FragCoord.xy/uScreen-.5)*2.*half2;
vec3 c=texture2D(uMap,mix(a,g,smoothstep(.0,.75,uGrow))).rgb;float s=clamp(uPic*1.12-.06,0.,1.),st=floor(s*9.)/9.;if(s<1.){float cells=mix(7.,90.,st*st);vec2 cp=(floor(vP*cells)+.5)/cells;vec3 rough=texture2D(uMap,f+cp*half1).rgb,hiss=vec3(h2(cp+floor(uTime*9.)),h2(cp+3.1+floor(uTime*9.)),h2(cp+7.7+floor(uTime*9.)));c=mix(mix(mix(vec3(hiss.x),hiss,.18)*hiss.x*mix(uLight,vec3(1.),.25)*1.3,rough,smoothstep(.05,.85,st)),c,smoothstep(.86,1.,s));}float show=uPic*2.4-(r*.5+n*.5);float on=smoothstep(0.,.03,show),burn=on*smoothstep(.16,0.,show);
float rim=smoothstep(.9,1.,r+e*2.)*(1.-uGrow);c=c*(.92+uCharge*.25*(1.-uGrow))+uLight*(burn*1.6+rim*(.25+uCharge*2.6)*on);float edge=smoothstep(1.,.985,r+e);gl_FragColor=vec4(c,1.)*on*edge*uShow;}`
}
export const SPARKS = {
  vertex: `attribute vec4 seed;uniform float uTime,uCharge,uRead,uPx,uWide;uniform vec3 uSeal;varying float vA;
void main(){float t=fract(seed.w+uTime*(.03+.05*seed.z));vec3 p=vec3(uSeal.x*.0+(seed.x-.5)*uWide+sin(uTime*.4+seed.y*30.)*.07,(seed.y-.5)*3.+t*.25,t*1.3);
float q=fract(seed.w-uTime*(.18+.5*seed.z));float an=seed.x*6.283+(1.-q)*7.;vec3 o=uSeal+vec3(cos(an)*q*2.1,sin(an)*q*2.1,q*.9*seed.y+.05);float c=smoothstep(.02,.5,uCharge);p=mix(p,o,c);
float life=mix(sin(t*3.14159),smoothstep(0.,.15,1.-q)*smoothstep(0.,.1,q),c);vA=life*(.12+.5*uRead+uCharge);vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=uPx*(.006+.014*seed.z*seed.z)*(1.+uCharge)/-m.z;}`,
  fragment: `uniform vec3 uLight;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;float a=pow(max(0.,1.-d),2.);gl_FragColor=vec4(uLight*a*vA*2.4,0.);}`
}
/** gate: the shader code of engine/gate.js. */
export const LAST = gate => ({
  vertex: `varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragment: NOISE + gate + `uniform sampler2D uMap,uAlone;uniform vec2 uCentre,uScreen;uniform vec3 uLight;uniform vec4 uEye;uniform vec2 uSeed;uniform float uCharge,uGrow,uFlash,uTime,uDawn,uOut;varying vec2 vUv;
void main(){vec2 d=uCentre-vUv;float k=uCharge*(1.-uGrow*.6);vec2 s=d*.012*k,w0=vUv;
// the first moment: only the eye is there. uAlone is its picture. Then the world comes out of it in tongues, like ink, never twice the same way. uEye: middle and size of the eye, uDawn: how far it has come, in eyes, uOut: how far the eye itself is out of the dark
float e=0.,f=9.,tongue=0.;vec2 rel=vec2(0.),warp=vec2(0.);if(uDawn<90.){rel=(vUv-uEye.xy)/uEye.zw;e=length(rel);vec2 q=rel*.42+uSeed;warp=vec2(fbm(q+uTime*.16),fbm(q*1.1+5.2-uTime*.13))-.47;tongue=fbm(q*1.25+warp*3.2)-.47;f=uDawn-e-tongue*(2.4+e*1.5);w0+=(warp*.16+rel/max(e,.5)*.05*tongue)*(1.-smoothstep(0.,4.5,f))*step(1.14,e);}
float row=floor(vUv.y*46.),tear=step(.93,h2(vec2(row,floor(uTime*5.))))*smoothstep(.35,.9,k);w0.x+=(h2(vec2(row,floor(uTime*5.)+5.))-.5)*.05*tear;vec3 c=vec3(texture2D(uMap,w0-s).r,texture2D(uMap,w0).g,texture2D(uMap,w0+s).b);vec3 b=vec3(0.);for(int i=2;i<7;i++)b+=max(textureLod(uMap,w0,float(i)).rgb-.5,0.);c+=b*.07;
if(uDawn<90.){vec3 a=texture2D(uAlone,vUv).rgb,dark=vec3(.0012,.0024,.0033);b=vec3(0.);for(int i=2;i<7;i++)b+=max(textureLod(uAlone,vUv,float(i)).rgb-.5,0.);a=dark+(a+b*.07-dark)*smoothstep(0.,1.,uOut*1.7-.7*fbm(rel*2.6));c=mix(a,c,smoothstep(0.,2.6,f));}
if(k>.01){vec3 ray=vec3(0.);float w=1.;vec2 st=d*.035,p=vUv+st*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))+uTime*37.));for(int i=0;i<22;i++){vec3 q=texture2D(uMap,p).rgb;ray+=max(q-.55,0.)*w;w*=.935;p+=st;}c+=ray*.085*k*mix(vec3(1.),uLight,.5);}
vec2 v=(vUv-.5)*vec2(min(uScreen.x/uScreen.y,1.4),1.);c*=1.-.55*smoothstep(.35,1.05,length(v))*(1.-uGrow);
c=mix(c,.72+.28*(1.-exp(-(c-.72)/.28*.8)),step(.72,c));c=max(c,0.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));c+=(h2(gl_FragCoord.xy*.7+fract(uTime))-.5)*.012;
if(uDawn<90.){float th=abs(f-.45-.5*tongue);float line=exp(-th*th*22.)*smoothstep(.34,.8,ns(rel*3.1+warp*5.-uTime*.5))+.5*exp(-th*th*260.)*smoothstep(.42,.6,ns(rel*9.+warp*9.));c+=mix(uLight,vec3(1.,.42,.12),.45)*(line*.95+exp(-f*f*.35)*.05)*step(1.02,e)*smoothstep(0.,1.5,uDawn);}
// the spell ends: soot closes over everything, from the sides to the middle, with an edge that still burns. What stays is the gate, where the story begins
if(uFlash>0.){vec2 g=(vUv-.5)*uScreen/max(uScreen.x,uScreen.y);float r=length(g);vec2 q=g*6.+uSeed,w=vec2(fbm(q+uTime*.22),fbm(q+4.7-uTime*.19))-.47;float n=smoothstep(.2,.74,fbm(q*1.2+w*2.6)),t=uFlash*1.62-max(0.,1.-r*1.9)*.62-n*.62;vec3 l=mix(uLight*12.92,1.055*pow(uLight,vec3(1./2.4))-.055,step(.0031308,uLight));
c=mix(c,gate(l,r),smoothstep(0.,.36,t));c+=mix(l,vec3(1.,.47,.16),.3)*exp(-(t-.1)*(t-.1)*420.)*smoothstep(.35,.8,ns(g*19.+w*6.))*.8*smoothstep(0.,.12,uFlash)*smoothstep(1.,.8,uFlash);}
gl_FragColor=vec4(c,1.);}`
})
/** Lines that carry light: on the altar, in the margins of the pages. Red is the line, green how far along it is. */
export const TRACE = {
  vertex: `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragment: `uniform sampler2D uMap;uniform vec3 uLight;uniform float uTime,uCharge,uRead,uRest;varying vec2 vUv;
void main(){vec4 t=texture2D(uMap,vUv);float go=uRead*.6+uCharge*1.4,p=fract(t.g*2.2+uTime*(.16+uCharge*.9));float wave=pow(p,9.)+.18*pow(p,2.);float a=t.r*(uRest+go*(.06+wave*1.9));gl_FragColor=vec4(uLight*a,0.);}`
}
/** A cable from the book into the dark: a curve through seven points, with light running to the book. Its far end is lost in the dark (uDark). */
export const CABLE = {
  vertex: `uniform vec3 uP[7];uniform float uThick,uLong,uSeed;varying float vT,vS,vFar,vEnd,vSeed;varying vec3 vN;
vec3 at(float t){float q=clamp(t,0.,1.)*6.,f;int i=int(min(floor(q),5.));f=q-float(i);vec3 a=uP[i],b=uP[i+1],m=i>0?(b-uP[i-1])*.5:b-a,n=i<5?(uP[i+2]-a)*.5:b-a;float g=f*f,h=g*f;return (2.*h-3.*g+1.)*a+(h-2.*g+f)*m+(3.*g-2.*h)*b+(h-g)*n;}
void main(){float t=position.y;vec3 p=at(t),d=normalize(at(t+.01)-at(t-.01)),s=normalize(cross(d,vec3(.13,.21,1.))),n=cross(s,d);vN=s*cos(position.x)+n*sin(position.x);vT=t*uLong;vEnd=t;vSeed=uSeed;vS=position.x;p+=vN*uThick*(1.+.18*step(t,.035));vec4 m=viewMatrix*vec4(p,1.);vFar=-m.z;gl_Position=projectionMatrix*m;}`,
  fragment: NOISE + `uniform vec3 uLight;uniform vec3 uDark;uniform float uTime,uCharge,uRead,uWarm;varying float vT,vS,vFar,vEnd,vSeed;varying vec3 vN;
void main(){vec3 n=normalize(vN);float weave=.62+.38*sin(vT*64.+vS*3.)*sin(vT*64.-vS*3.);float cuff=step(vT,.13)+step(.985,sin(vT*2.1+vSeed*9.));vec3 base=mix(vec3(.03,.034,.038)*weave,vec3(.2,.13,.055),clamp(cuff,0.,1.));
vec3 c=base*(.22+vec3(1.,.72,.45)*uWarm*max(0.,dot(n,normalize(vec3(-.5,-.4,.8))))*2.6+vec3(.35,.6,.75)*pow(max(0.,dot(n,normalize(vec3(.2,.9,.4)))),2.)*1.3);
float p=fract(vT*.33+uTime*(.12+uCharge*.8)+vSeed);float vein=smoothstep(.75,1.,cos(vS-1.2));c+=uLight*vein*(pow(p,14.)*(.5+uRead+uCharge*3.)+.03);float di=ns(vec2(vT*2.3+vSeed*50.,cos(vS)*.9))*.65+ns(vec2(vT*7.,sin(vS)*2.+vSeed*9.))*.35,wv=.55+.6*weave;c=mix(c,vec3(.06,.044,.03)*wv,smoothstep(.25,.75,di)*.8);c=mix(c,vec3(.15,.135,.11)*(.35+uWarm*.65)*wv,smoothstep(.1,1.,vN.z)*(.25+.5*smoothstep(.3,.7,di)));c=mix(c,vec3(.006,.012,.016),1.-exp(-pow(vFar*.05,2.)));float e=smoothstep(.66,.94,vEnd+(di-.5)*.12);if(e>.995)discard;gl_FragColor=vec4(mix(c,uDark,e),1.-e);}`
}
/** The cables that hang from stone to stone, all in one go: each has its four points, its thickness and its seed in from, one, two, to. */
export const STRANDS = {
  vertex: `attribute vec4 from,one,two,to;varying float vT,vS,vFar,vEnd,vSeed;varying vec3 vN;
vec3 at(float t){float u=1.-t;return u*u*u*from.xyz+3.*u*u*t*one.xyz+3.*u*t*t*two.xyz+t*t*t*to.xyz;}
void main(){float t=position.y;vec3 p=at(t),d=normalize(at(t+.01)-at(t-.01)),s=normalize(cross(d,vec3(.13,.21,1.))),n=cross(s,d);vN=s*cos(position.x)+n*sin(position.x);vT=t*length(to.xyz-from.xyz);vEnd=0.;vSeed=to.w;vS=position.x;p+=vN*from.w*(1.+.18*step(t,.035));vec4 m=viewMatrix*vec4(p,1.);vFar=-m.z;gl_Position=projectionMatrix*m;}`,
  fragment: CABLE.fragment
}
/** The eye in the cover. It looks at you. */
export const EYE = {
  vertex: `varying vec2 vP,vE;void main(){vP=uv*2.-1.;vec4 p=vec4(position,1.);vE=vec2(0.);
#ifdef USE_INSTANCING
p=instanceMatrix*p;
#else
vE=normalize((inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz-position).xy;
#endif
gl_Position=projectionMatrix*modelViewMatrix*p;}`,
  fragment: NOISE + `uniform vec3 uLight;uniform vec2 uGaze;uniform float uTime,uWake,uOpen,uPower;varying vec2 vP,vE;
void main(){float R=length(vP);if(R>1.)discard;float z=sqrt(1.-R*R);vec2 q=(vP-vE*.1*z-uGaze*.34*z)*(1.+.12*R*R);float r=length(q),a=atan(q.y,q.x);float hole=.15+.05*sin(uTime*.7)+.16*uWake;
float fib=fbm(vec2(a*5.,r*5.-uTime*.12))*.7+.3*ns(vec2(a*26.,r*3.));float iris=smoothstep(hole,hole+.05,r)*smoothstep(.72,.55,r);float cut=.55+.45*step(.12,abs(fract(a/6.28318*12.)-.5)*2.-.8*(1.-smoothstep(.45,.5,r)));
float rings=smoothstep(.02,0.,abs(r-.74))+.7*smoothstep(.012,0.,abs(r-.82))*step(.3,fract(a/6.28318*24.+uTime*.03));vec3 c=uLight*(iris*(.25+1.5*fib*fib)*cut+rings*.8)*(.75+uWake);c+=uLight*.9*smoothstep(.06,0.,abs(r-hole-.02));c*=uPower;
c+=vec3(.006,.01,.012)*(1.-R);float hi=smoothstep(.17,.0,length(vP-vec2(-.34,.42)-vE*.5));c+=vec3(1.,.85,.65)*hi*(.16+.5*smoothstep(.4,.7,fbm(vP*vec2(3.,11.)+2.)))+vec3(.3,.5,.6)*pow(R,7.)*.12;float blink=pow(max(0.,sin(uTime*.43+1.)),260.),ap=max(.012,mix(.56,1.08,uWake)*(1.-.93*blink)*uOpen),g=.7854,t=atan(vP.y,vP.x)+ap*1.3,sec=mod(t,g)-g*.5,far=R*cos(sec),n8=floor(t/g);if(far>ap){float sh=.5+.5*sin(n8*2.4+1.)+1.5*pow(max(0.,dot(normalize(vec3(vE+.55*vec2(cos(n8*.7854),sin(n8*.7854)),1.)),vec3(.1,.28,.95))),22.)*.45,ln=smoothstep(.0,.05,far-ap);c=mix(vec3(.3,.19,.08),vec3(.05,.055,.06)*(.6+sh),ln)*(.55+.45*sin(vP.y*2.+sec*4.+n8))+uLight*.5*min(uPower,1.6)*smoothstep(.035,.0,far-ap)+vec3(.035)*ns(vec2(sec*90.,far*3.));
// every blade has had its own life: another tone, rust that came in from the seams, lines where its neighbour has rubbed on it for ages
float own=h2(vec2(n8,3.)),eat=smoothstep(.475,.525,fbm(vP*4.2+n8*1.7)*.6+ns(vP*37.)*.17+ns(vP*83.)*.08+.13*smoothstep(.13,.0,(g*.5-abs(sec))*R)),rubs=smoothstep(.72,.9,ns(vec2(far*95.+n8*9.,sec*3.)))*smoothstep(.35,.6,fbm(vP*3.+n8));c*=.5+.75*own;c+=vec3(.1,.085,.06)*rubs*(.3+sh)*.8;c=mix(c,mix(vec3(.035,.016,.008),vec3(.19,.075,.024),ns(vP*29.)*.5+ns(vP*71.)*.5)*(.55+.5*sh),eat*.85);
// the blades: a seam with a bright edge, a pin that each one turns on, and engraved lines that light up when the eye gets power
float seam=(g*.5-abs(sec))*R,low=smoothstep(.1,.24,far-ap);c*=1.-.9*smoothstep(.017,.002,seam);c+=vec3(.2,.17,.12)*(.35+sh)*smoothstep(.011,.0,abs(seam-.025+.02*(ns(vec2(far*40.,n8))-.5)))*step(sec,0.)*smoothstep(.3,.9,ns(vec2(far*13.,n8*5.)))*.7;float wide=sec*R,cut=smoothstep(.009,.002,abs(R-.69))+smoothstep(.007,.001,abs(R-.735))*step(.4,fract(t/g*7.))+smoothstep(.008,.002,abs(wide))*step(.42,R)*step(R,.69)+smoothstep(.008,.002,abs(abs(wide)-.055-.5*max(0.,.56-R)))*step(.5,R)*step(R,.69)+smoothstep(.01,.003,abs(length(vec2(R-.4,wide))-.022));cut=min(cut,1.)*low;float run=.25+.75*pow(.5+.5*sin(R*16.+uTime*3.+n8*1.9),4.);c=mix(c,vec3(.34,.19,.07)*(.3+.5*sh),cut*.85)+uLight*cut*run*clamp(uPower*.42-.12,0.,1.1);
float pin=length(vec2(R-.855,wide));c=mix(c,mix(vec3(.3,.18,.08),vec3(.62,.42,.2),smoothstep(.04,-.03,wide-R+.855))*(.5+.6*sh),smoothstep(.042,.036,pin));c*=1.-.8*smoothstep(.012,.004,abs(pin-.043))-.7*smoothstep(.007,.003,abs(wide*.8-(R-.855)*.6))*step(pin,.03);}
// the glass: dust that was wiped once and came back, dirt that grew in from the rim, a blow that left a star of cracks
float smear=fbm(vec2(vP.x*.8+vP.y*.6,(vP.y*.8-vP.x*.6)*6.)*2.1),film=smoothstep(.3,.6,fbm(vP*2.6+4.)*.6+smear*.3+.22*R*R),sp=smoothstep(.55,.75,ns(vP*23.)*.6+ns(vP*51.)*.4),see=1.-.5*uWake;c=mix(c,vec3(.15,.122,.085)*(.3+1.1*fbm(vP*9.)),clamp(film*.4+sp*.42,0.,.75)*see);
float crust=smoothstep(.66,.86,R+.5*(fbm(vP*3.4+9.)-.47)+.16*(ns(vP*26.)-.5)+.08*(ns(vP*70.)-.5));c=mix(c,vec3(.03,.02,.012)*(.5+1.3*ns(vP*44.)),crust*.93);
vec2 hit=vP-vec2(-.36,.4);float hr=length(hit),ha=atan(hit.y,hit.x)+.5*(fbm(hit*7.)-.47)*smoothstep(0.,.3,hr),ray=ha/6.28318*9.,who=floor(ray),off=(fract(ray)-.3-.4*h2(vec2(who,1.)))*.698*hr,far2=.16+.95*pow(h2(vec2(who,7.)),2.);float line=smoothstep(.0075,.001,abs(off))*smoothstep(far2,far2*.6,hr),deepl=smoothstep(.012,.003,abs(off+.009))*smoothstep(far2,far2*.6,hr),web=smoothstep(.007,.001,abs(hr-.085-.05*h2(vec2(who,4.))-.02*fract(ray)))*step(.4,h2(vec2(who,9.)));c*=1.-.55*deepl;c=mix(c,vec3(.02),.6*smoothstep(.035,.01,hr));c*=mix(vec3(.72,.64,.53),vec3(1.),uWake);c+=vec3(.42,.38,.3)*(line+web*.7)*.38*(1.-crust*.8);float s1=abs(fract((vP.x*.8+vP.y*.55)*9.)-.5);c+=vec3(.1,.09,.07)*smoothstep(.03,0.,s1)*step(.66,ns(vP*7.))*.6;gl_FragColor=vec4(c,1.);}`
}
/** Lightning between the seal and the page. */
export const ARCS = {
  vertex: EYE.vertex,
  fragment: NOISE + `uniform vec3 uLight;uniform float uTime,uCharge,uGrow;varying vec2 vP;
void main(){float r=length(vP);if(r>1.)discard;float a=atan(vP.y,vP.x),s=0.;for(int i=0;i<5;i++){float f=float(i),t=floor(uTime*(3.+f*.6)+f*.37),h=h2(vec2(f,t));float b=h*6.28318+ (fbm(vec2(r*7.+h*30.,uTime*2.+f*9.))-.47)*1.5*(.25+r);float d=abs(mod(a-b+3.14159,6.28318)-3.14159)*r;s+=.011/(d+.005)*step(.3,h2(vec2(t,f+3.)))*smoothstep(.36,.42,r)*smoothstep(.55+.45*h,.4,r);}
gl_FragColor=vec4(uLight*s*smoothstep(.25,.8,uCharge)*(1.-uGrow)*1.3,0.);}`
}
/** Put into the light of every old thing: rust first, then dirt, then dust on top. uOld: rust, dust, film */
/** Old metal. Rust lies on it in flakes, eaten by small holes; water has run down it; in every gap sits black dirt; only where hands and cloth came by it still shines. uNook: where the gaps are, as rings around uMid (how far out, how wide). */
const METAL = `
#ifdef OLD_METAL
vec4 e=texture2D(uGrit,q*12.7+c.ga*.35),run=texture2D(uGrit,vec2(vOwn.x*3.1+a.r*.2,vOwn.y*.37+vOwn.z));
vec3 m=vOwn-uMid.xyz;float rust=uOld.x*mix(uMid.w,1.,smoothstep(.68,.8,length(m.xy)));vec3 P=-vViewPosition,px=dFdx(P),py=dFdy(P);float bend=length(fwidth(normal))/max(length(px)+length(py),1e-5);
float rub=smoothstep(14.,70.,bend)*smoothstep(.42,.6,c.r*.55+e.b*.45)*smoothstep(.3,.55,b.a),ru=smoothstep(.69-rust*.34,.75-rust*.34,b.g*.36+c.b*.24+f.g*.16+e.r*.1+run.g*.14)*(1.-rub),hole=smoothstep(.6,.74,f.a*.55+e.b*.45);
float gap=0.;for(int i=0;i<5;i++){float w=(length(m.xy)-uNook[i].x)/uNook[i].y;gap=max(gap,exp(-w*w));}gap*=smoothstep(.1,.03,m.z)*(.55+.8*f.r)*step(length(m.xy),.72);gap=clamp(gap+.55*smoothstep(.6,.8,c.a*.6+f.b*.4)*(1.-rub),0.,1.);
vec3 rc=mix(uRustA,uRustB,smoothstep(.32,.68,c.g*.45+e.a*.55));rc=mix(rc,uRustC,smoothstep(.56,.72,f.b*.55+e.g*.3+run.b*.15)*(.15+.8*rust));rc*=.55+1.15*e.g;
diffuseColor.rgb*=.3+.55*c.a*f.g+.1*e.r+1.1*max(0.,.5-rust)*(.5+.8*c.a);diffuseColor.rgb=mix(diffuseColor.rgb,rc,ru*.96);diffuseColor.rgb=mix(diffuseColor.rgb,uBare*(.7+.7*e.a),rub*.85);diffuseColor.rgb*=1.-.75*hole*(1.-rub);
metalnessFactor=mix(metalnessFactor*(1.-.97*ru),1.,rub);roughnessFactor=mix(max(roughnessFactor,.52)+.3*e.g,.97,ru);roughnessFactor=mix(roughnessFactor,.4+.3*e.b,rub);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.016,.011,.008)*(.5+e.r),gap*.94);metalnessFactor*=1.-gap;roughnessFactor=mix(roughnessFactor,1.,gap);
// the relief: how high the metal is here and a little further on. Measured in the pattern itself and not between two pixels, or it would flicker
vec2 qx=dFdx(q),qy=dFdy(q);float h0=relief(q,a,rust),far=max(.003,.7*max(length(qx),length(qy)));vec2 up2=vec2(relief(q+vec2(far,0.),a,rust)-h0,relief(q+vec2(0.,far),a,rust)-h0)/far*.0046*smoothstep(.02,.004,far);vec3 r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);normal=normalize(abs(det)*normal-sign(det)*(dot(up2,qx)*r1+dot(up2,qy)*r2));
#endif
`
/** Stands before the shader of every old metal. */
export const RELIEF = `
float relief(vec2 q,vec4 a,float rust){vec4 b=texture2D(uGrit,q*.83+.37),c=texture2D(uGrit,mat2(.8,.6,-.6,.8)*q*2.9+a.rg*.5),f=texture2D(uGrit,mat2(.38,.92,-.92,.38)*q*6.3+b.ba*.6),e=texture2D(uGrit,q*12.7+c.ga*.35);return smoothstep(.64-rust*.34,.74-rust*.34,b.g*.36+c.b*.24+f.g*.16+e.r*.1+.07)*(.7+.6*c.g)+.55*f.r+.5*e.g-1.1*smoothstep(.6,.74,f.a*.55+e.b*.45);}
`
export const OLD = `{vec2 q=vOwn.xy+vOwn.z*vec2(.63,.41);vec4 a=texture2D(uGrit,q*.21+.13),b=texture2D(uGrit,q*.83+.37),c=texture2D(uGrit,mat2(.8,.6,-.6,.8)*q*2.9+a.rg*.5),f=texture2D(uGrit,mat2(.38,.92,-.92,.38)*q*6.3+b.ba*.6);float up=dot(inverseTransformDirection(normal,viewMatrix),vec3(0.,.5,.866));
${METAL}
diffuseColor.rgb*=(1.-uOld.z*.75*smoothstep(.42,.72,b.a*.6+c.g*.4))*(.72+.56*f.b);roughnessFactor=mix(roughnessFactor,1.,uOld.z*.6*smoothstep(.4,.7,b.a));
float lies=smoothstep(.5,.95,up),film=uOld.z*smoothstep(.4,.68,a.b*.5+b.r*.32+c.r*.18),du=uOld.y*clamp(lies*(.35+.9*a.g)+film,0.,1.)*(.35+.5*c.r+.45*f.g);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.25,.232,.196)*(.25+.9*c.a+.75*f.r),du);metalnessFactor*=1.-du;roughnessFactor=mix(roughnessFactor,1.,du);totalEmissiveRadiance*=1.-.5*du;}`
/** Dust in the air. It hardly moves, and shines when it turns. */
export const MOTES = {
  vertex: `attribute vec4 seed;uniform float uTime,uPx,uShow,uDim;varying float vA;void main(){vec3 p=vec3((seed.x-.5)*8.,(seed.y-.5)*6.-.6,-.2+seed.z*3.4);p+=vec3(sin(uTime*.13+seed.w*40.),cos(uTime*.1+seed.x*50.),sin(uTime*.08+seed.y*60.))*.35;vA=(.25+.75*pow(.5+.5*sin(uTime*(.4+seed.w)+seed.z*50.),3.))*(1.-uDim*.8);vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=uPx*(.008+.014*seed.w*seed.w)/-m.z;}`,
  fragment: `varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.,a=smoothstep(1.,.1,d)*vA*.42;gl_FragColor=vec4(vec3(1.,.82,.6)*a,0.);}`
}
/** Mist, and the far glow behind the stones. */
export const MIST = {
  vertex: EYE.vertex,
  fragment: NOISE + `uniform vec3 uLight;uniform float uTime,uHow,uSeed;varying vec2 vP;void main(){float n=fbm(vP*vec2(3.2,1.3)+vec2(uTime*.02+uSeed,uSeed-uTime*.008));float e=smoothstep(1.,.2,abs(vP.x))*smoothstep(1.,.0,abs(vP.y));gl_FragColor=vec4(mix(vec3(.05,.13,.17),uLight*.16,.3)*pow(n,1.6)*e*uHow,0.);}`
}
/** Dark fog that swallows what stands in it. */
export const DUSK = {
  vertex: EYE.vertex,
  fragment: NOISE + `uniform vec3 uLight;uniform float uTime,uHow,uSeed;varying vec2 vP;void main(){float t=vP.y*.5+.5,n=fbm(vP*vec2(7.,1.5)+vec2(uTime*.022+uSeed,uSeed-uTime*.01));float a=smoothstep(1.,.3,t+(n-.47)*1.1)*smoothstep(1.,.72,t)*smoothstep(1.,.8,abs(vP.x))*uHow;vec3 c=mix(vec3(.006,.013,.017),vec3(.03,.062,.076)+uLight*.018,smoothstep(.35,.8,n)*smoothstep(.1,.7,t));gl_FragColor=vec4(c*a,a);}`
}
/** A flame stands on its wick: blue at the foot, dark around the wick, white in the middle, torn at the top. Seen from above it is short. */
const STAND = `uniform float uSeed,uFlick,uBig;varying vec2 vQ;void main(){vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.);vec3 up=(viewMatrix*vec4(0.,0.,1.,0.)).xyz;vec2 d=normalize(up.xy+vec2(0.,.1)),s=vec2(d.y,-d.x);vQ=position.xy;m.xy+=(s*position.x+d*position.y*max(.42,length(up.xy)))*uBig;m.z+=.02;gl_Position=projectionMatrix*m;}`
export const FLAME = {
  vertex: STAND,
  fragment: NOISE + `uniform float uTime,uSeed,uFlick,uWarm;varying vec2 vQ;
void main(){float t=uTime*1.1+uSeed*9.,H=.4*(1.+.16*uFlick),y=vQ.y/H,air=max(y,0.);float x=vQ.x+(ns(vec2(y*2.1-t*2.3,uSeed))-.5)*.085*air*air+(ns(vec2(y*5.-t*5.1,uSeed+4.))-.5)*.03*air+.02*sin(t*.7)*air*air;
float torn=(ns(vec2(vQ.x*26.,y*3.4-t*4.6))-.5)*.3*smoothstep(.45,1.,y),Y=y+torn,w=.064*(1.+.1*uFlick)*pow(max(0.,sin(3.1416*pow(clamp(Y*.93+.07,0.,1.),.62))),.85)*(1.-.34*Y);float b=w>.001?abs(x)/w:9.,body=smoothstep(1.06,.62,b)*step(Y,1.);
float core=smoothstep(.8,.05,b)*smoothstep(.02,.26,y)*smoothstep(1.,.42,Y),foot=smoothstep(.3,.0,y)*smoothstep(1.1,.7,b)*smoothstep(-.17,-.02,y);vec3 c=mix(vec3(1.,.2,.02),vec3(1.,.5,.1),smoothstep(1.,.25,b))*body*1.15;c=mix(c,vec3(1.,.8,.42)*2.1,core);c*=mix(.5,1.,smoothstep(.0,.3,y));c*=1.-.6*smoothstep(.016,.0,length(vec2(x,(vQ.y-.035)*.45)));c+=vec3(.07,.2,.85)*foot*(.35+.65*smoothstep(.3,1.,b));c*=smoothstep(1.02,.7,Y);
float skin=exp(-pow(max(0.,b-1.),2.)*1.6)*smoothstep(1.15,.5,Y)*smoothstep(-.1,.1,y)*.16;c+=vec3(1.,.36,.06)*skin;gl_FragColor=vec4(c*uWarm*1.35,body*.55*uWarm);}`
}
/** The light in the air around a flame, and sparks that leave it. */
export const HALO = {
  vertex: STAND,
  fragment: NOISE + `uniform float uTime,uSeed,uFlick,uWarm;varying vec2 vQ;
void main(){float r=length(vQ);if(r>.9)discard;float haze=.75+.5*ns(vQ*3.4+vec2(uSeed,-uTime*.17)),g=.3*exp(-r*r*36.)+.085*exp(-r*4.6)+.028*exp(-r*1.7);vec3 c=mix(vec3(1.,.34,.08),vec3(1.,.66,.3),exp(-r*5.))*g*haze*(1.+.22*uFlick)*smoothstep(.9,.35,r);
if(abs(vQ.x)<.34)for(int i=0;i<3;i++){float n=float(i)*7.3+uSeed*5.,p=uTime*(.24+.07*h2(vec2(n,1.)))+h2(vec2(n,2.)),k=floor(p),u=fract(p);vec2 s=vec2((h2(vec2(n,k))-.5)*.5*u+.05*sin(u*9.+n+k),-.1+u*(.55+.5*h2(vec2(k,n))));float on=step(.45,h2(vec2(k,n+3.)))*smoothstep(0.,.05,u)*pow(1.-u,1.4);c+=vec3(1.,.5,.16)*on*smoothstep(.0085,.001,length(vQ-s))*1.5;}gl_FragColor=vec4(c*uWarm,0.);}`
}
/** What still rises from a wick that has gone out. */
export const SMOKE = {
  vertex: STAND.replace('uSeed,uFlick,uBig', 'uSeed').replace('*uBig', ''),
  fragment: NOISE + `uniform vec3 uLight;uniform float uTime,uSeed,uHow,uWarm;varying vec2 vQ;void main(){float y=vQ.y/1.9,t=uTime*.32+uSeed*7.,bend=(ns(vec2(y*2.6-t,uSeed))-.5)*.34*y+(ns(vec2(y*7.-t*2.6,uSeed+3.))-.5)*.1*smoothstep(.05,.5,y),x=vQ.x-bend,w=.006+.07*y*y;float curl=(ns(vec2(y*9.-t*3.,uSeed+8.))-.5)*w*1.6,a=exp(-pow(x/w,2.))*.5+exp(-pow((x-curl*1.5)/(w*.35),2.))*.6;a*=smoothstep(1.,.25,y)*smoothstep(0.,.03,y)*(.45+.55*ns(vec2(y*4.-t*2.,uSeed+1.)))*uHow*.16*uWarm;gl_FragColor=vec4(mix(vec3(1.,.72,.46),vec3(.5,.6,.66),smoothstep(0.,.5,y))*a,a*.35);}`
}
/** A rune that has come apart. position: where the spark was, in eyes, and how far behind it follows; seed: when it lets go, two chances, and 1 if the eye does not get it. */
export const WISP = {
  vertex: NOISE + `attribute vec4 seed;uniform vec4 uEye;uniform vec2 uSeed,uLife;uniform float uT,uPx,uWind;varying vec2 vC;varying float vA;
vec2 curl(vec2 p){float e=.07,a=ns(p),b=ns(p+vec2(0.,e)),c=ns(p+vec2(e,0.));return vec2(b-a,a-c)/e;}
void main(){float life=uLife.x+uLife.y*seed.y,t=uT-seed.x-position.z*(.07+.09*seed.z),u=clamp(t/life,0.,1.),h=life*u/12.;vec2 p=position.xy;float s=seed.z<.35?-1.:1.;
for(int i=0;i<12;i++){float k=(float(i)+.5)/12.*u,l=length(p);vec2 n=p/max(l,.001);vec2 v=curl(p*1.15+uSeed*3.+vec2(0.,k*1.3))*uWind*(.35+k)+curl(p*3.7+seed.zy*.5+k)*uWind*.28*smoothstep(0.,.3,k);if(seed.w>.5)v+=n*(.12+.5*k)+vec2(0.,.55*k);else v+=(-n*(k*k*6.5)+vec2(-n.y,n.x)*s*(.4+2.6*k*k))*smoothstep(.02,.5,l);p+=v*h;}
float l=length(p);vA=step(0.,t)*smoothstep(0.,.06,t)*(seed.w>.5?pow(1.-u,1.3)*.75:smoothstep(1.,.86,u)*(.35+.65*smoothstep(.05,.3,l)))*(1.-position.z*.85);vC=vec2(u,l);gl_Position=vec4(uEye.xy*2.-1.+p*uEye.zw*2.,0.,1.);gl_PointSize=uPx*(.0042+.004*seed.y*seed.y)*(1.-.45*position.z)*(seed.w>.5?1.+1.4*u:1.-.35*u);}`,
  fragment: `uniform vec3 uLight;varying vec2 vC;varying float vA;void main(){if(vA<.004)discard;float d=length(gl_PointCoord-.5)*2.,a=(smoothstep(1.,0.,d)*.5+smoothstep(.45,0.,d)*.6)*vA;vec3 c=mix(vec3(1.,.8,.56),vec3(1.,.42,.12),smoothstep(0.,.55,vC.x));c=mix(uLight*1.2,c,smoothstep(.1,.8,vC.y));gl_FragColor=vec4(c*a*.62,0.);}`
}
