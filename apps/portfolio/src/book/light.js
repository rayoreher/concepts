// The shaders: letters, seal, picture, sparks, and the last pass with the rays.
const NOISE = `float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}`
export const LETTERS = {
  vertex: `attribute vec3 at;attribute float size;attribute vec2 rune,letter;attribute float thin;attribute vec3 how;uniform float uRead,uCharge,uTime,uShow;uniform vec2 uCell;uniform vec3 uSeal;
varying vec2 vR,vL;varying float vK,vTone,vGo,vSeed;
void main(){float s=how.y;float k=clamp((uRead*1.18-how.x)/.18,0.,1.);float e=k*k*(3.-2.*k),f=sin(k*3.14159);vec3 p=at;
p.z+=.012+e*.13+f*(.28+.5*s);p.xy+=f*.11*vec2(sin(s*40.+uTime*1.3),cos(s*57.+uTime));p.y+=e*sin(uTime*.9+s*19.)*.005;
float c=clamp(uCharge*1.9-s*.75,0.,1.);c=c*c*(3.-2.*c);vec2 d=p.xy-uSeal.xy;float a=c*(2.4+s*2.);d=mat2(cos(a),sin(a),-sin(a),cos(a))*d*(1.-c);p.xy=uSeal.xy+d;p.z+=sin(c*3.14159)*.6;
float r=f*(s-.5)*1.8+c*3.*(s-.5),z=size*(1.+f*.35)*(1.-c*.85);vec2 q=mat2(cos(r),sin(r),-sin(r),cos(r))*position.xy*z;
vec2 u=vec2(uv.x,1.-uv.y);vR=rune+vec2(clamp((u.x-.5)/thin+.5,.01,.99),u.y)*uCell;vL=letter+u*uCell;vK=k;vTone=how.z;vGo=c;vSeed=s;gl_Position=projectionMatrix*modelViewMatrix*vec4(p+vec3(q,0.),1.);}`,
  fragment: `uniform sampler2D uSheet;uniform vec3 uLight,uInk;uniform float uShow,uDim,uTime;varying vec2 vR,vL;varying float vK,vTone,vGo,vSeed;
void main(){float m=smoothstep(.3,.8,vK);float d0=mix(texture2D(uSheet,vR).r,texture2D(uSheet,vL).r,m),d=d0+.17*sin(m*3.14159);float w=max(fwidth(d)*.75,.012);float a=smoothstep(.5-w,.5+w,d);
float hot=sin(clamp(vK*1.05,0.,1.)*3.14159),lit=smoothstep(.0,.22,vK);float g=pow(smoothstep(.03,.5,d0),2.2);
vec3 pale=mix(uLight,vec3(1.,.96,.88),.78)*vTone;vec3 c=mix(uInk,mix(pale,uLight*3.2,hot*.8),lit);c=mix(c,uLight*3.,vGo);
float body=a*mix(.86,1.,lit);float halo=g*lit*(.1+hot*1.1+vGo*1.2);float s=uShow*(1.-vGo*vGo*.9);gl_FragColor=vec4(c*body+uLight*halo,body)*s;}`
}
export const SEAL = {
  vertex: `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragment: `uniform sampler2D uMap;uniform vec3 uLight,uInk;uniform float uLit,uCharge,uShow,uTime;varying vec2 vUv;
void main(){vec2 t=texture2D(uMap,vUv).rg;vec2 p=vUv-.5;float a=fract(atan(p.x,p.y)/6.28318+1.);float l=smoothstep(0.,.05,uLit*1.05-a);float tip=l*smoothstep(.12,0.,uLit*1.05-a-.02)*step(uLit,.995);
vec3 c=mix(uInk,uLight*(.95+uCharge*2.6+tip*3.),l);float halo=t.g*l*(.22+uCharge*1.7+tip*2.);float body=t.r*mix(.8,1.,l);gl_FragColor=vec4(c*body+uLight*halo,body)*uShow;}`
}
export const PICTURE = {
  vertex: `varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragment: NOISE + `uniform sampler2D uMap;uniform vec3 uLight;uniform vec2 uFocus,uSize,uScreen;uniform float uPic,uCharge,uGrow,uShow,uTime;varying vec2 vP;
void main(){float r=length(vP);float n=fbm(vP*3.2+uTime*.06),e=.035*uCharge*(fbm(vec2(atan(vP.y,vP.x)*2.,uTime*1.7))-.5)*(1.-uGrow);if(r>1.)discard;
float ia=uSize.x/uSize.y;vec2 half1=ia>1.?vec2(.5/ia,.5):vec2(.5,.5*ia);vec2 f=clamp(uFocus,half1,1.-half1);vec2 wob=normalize(vP+1e-4)*sin(r*20.-uTime*7.)*.014*uCharge*(1.-uGrow);vec2 a=f+(vP*(1.-.12*uCharge)+wob)*half1;
float sa=uScreen.x/uScreen.y;vec2 half2=sa>ia?vec2(.5,.5*ia/sa):vec2(.5*sa/ia,.5);vec2 g=clamp(uFocus,half2,1.-half2)+(gl_FragCoord.xy/uScreen-.5)*2.*half2;
vec3 c=texture2D(uMap,mix(a,g,smoothstep(.0,.75,uGrow))).rgb;float show=uPic*1.55-(r*.42+n*.95);float on=smoothstep(0.,.03,show),burn=on*smoothstep(.16,0.,show);
float rim=smoothstep(.9,1.,r+e*2.)*(1.-uGrow);c=c*(.92+uCharge*.25*(1.-uGrow))+uLight*(burn*3.5+rim*(.25+uCharge*2.6)*on);float edge=smoothstep(1.,.985,r+e);gl_FragColor=vec4(c,1.)*on*edge*uShow;}`
}
export const SPARKS = {
  vertex: `attribute vec4 seed;uniform float uTime,uCharge,uRead,uPx,uWide;uniform vec3 uSeal;varying float vA;
void main(){float t=fract(seed.w+uTime*(.03+.05*seed.z));vec3 p=vec3(uSeal.x*.0+(seed.x-.5)*uWide+sin(uTime*.4+seed.y*30.)*.07,(seed.y-.5)*3.+t*.25,t*1.3);
float q=fract(seed.w-uTime*(.18+.5*seed.z));float an=seed.x*6.283+(1.-q)*7.;vec3 o=uSeal+vec3(cos(an)*q*2.1,sin(an)*q*2.1,q*.9*seed.y+.05);float c=smoothstep(.02,.5,uCharge);p=mix(p,o,c);
float life=mix(sin(t*3.14159),smoothstep(0.,.15,1.-q)*smoothstep(0.,.1,q),c);vA=life*(.12+.5*uRead+uCharge);vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=uPx*(.006+.014*seed.z*seed.z)*(1.+uCharge)/-m.z;}`,
  fragment: `uniform vec3 uLight;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;float a=pow(max(0.,1.-d),2.);gl_FragColor=vec4(uLight*a*vA*2.4,0.);}`
}
export const LAST = {
  vertex: `varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragment: NOISE + `uniform sampler2D uMap;uniform vec2 uCentre,uScreen;uniform vec3 uLight;uniform float uCharge,uGrow,uFlash,uTime;varying vec2 vUv;
void main(){vec2 d=uCentre-vUv;float k=uCharge*(1.-uGrow*.6);vec2 s=d*.012*k;vec3 c=vec3(texture2D(uMap,vUv-s).r,texture2D(uMap,vUv).g,texture2D(uMap,vUv+s).b);
if(k>.01){vec3 ray=vec3(0.);float w=1.;vec2 st=d*.035,p=vUv+st*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))+uTime*37.));for(int i=0;i<22;i++){vec3 q=texture2D(uMap,p).rgb;ray+=max(q-.55,0.)*w;w*=.935;p+=st;}c+=ray*.085*k*mix(vec3(1.),uLight,.5);}
vec2 v=(vUv-.5)*vec2(min(uScreen.x/uScreen.y,1.4),1.);c*=1.-.55*smoothstep(.35,1.05,length(v))*(1.-uGrow);c=mix(c,mix(uLight,vec3(1.),.55)*1.15,uFlash);
c=mix(c,.72+.28*(1.-exp(-(c-.72)/.28*.8)),step(.72,c));c=max(c,0.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));c+=(h2(gl_FragCoord.xy*.7+fract(uTime))-.5)*.012;gl_FragColor=vec4(c,1.);}`
}
