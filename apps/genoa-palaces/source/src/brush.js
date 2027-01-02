// Lays the finished picture down with a brush: colour is gathered along the shapes, never across an edge, so edges stay sharp. A still, faint canvas weave lies on top.
import * as T from 'three';import {U} from './matter.js';
export function brush(rd,small){
  const src=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:small?2:4}),n=small?6:8,u={t:{value:src.texture},px:{value:new T.Vector2()},r:{value:4},fray:{value:.34},tN:U.tN};
  const m=new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`uniform sampler2D t,tN;uniform vec2 px;uniform float r,fray;varying vec2 v;
vec3 g(vec2 p){vec3 c=texture2D(t,p).rgb;return c/(1.+max(c.r,max(c.g,c.b)));}
// a dot between two strokes joins the stroke most of its neighbours belong to
float own(vec2 p){float a[9];int n=0;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++)a[n++]=texture2D(t,p+px*vec2(float(i),float(j))*1.3).a;float best=a[4],m=0.;for(int i=0;i<9;i++){float k=i==4?.5:0.;for(int j=0;j<9;j++)k+=1.-smoothstep(.002,.008,abs(a[i]-a[j]));if(k>m){m=k;best=a[i];}}return best;}
void main(){float id=own(v),has=step(id,.97)*step(.015,id);vec2 v0=v,v=v0+px*r*fray*has*vec2(cos(id*18.85),sin(id*18.85));vec3 T=vec3(0.);for(int i=0;i<4;i++){vec2 o=v+px*(vec2(i<2?-1.:1.,mod(float(i),2.)<.5?-1.:1.)*1.6);vec3 X=g(o+px*vec2(1.5,0.))-g(o-px*vec2(1.5,0.)),Y=g(o+px*vec2(0.,1.5))-g(o-px*vec2(0.,1.5));T+=vec3(dot(X,X),dot(Y,Y),dot(X,Y));}
 T*=.25;float E=T.x,G=T.y,F=T.z,sq=sqrt((E-G)*(E-G)+4.*F*F),l=.5*(E+G+sq);vec2 e=E>G?vec2(-F,l-G):vec2(l-E,-F);float an=sq/(E+G+2e-4);vec2 dir=length(e)>1e-7?normalize(e):vec2(0.,1.);
 // along the edge the brush is long, across it thin
 float le=r*(1.+an),wi=r/(1.+an);vec3 best=vec3(0.);float W=0.;
 for(int k=0;k<${n};k++){float q=6.28318*float(k)/${n}.;vec3 s=vec3(0.),z=vec3(0.);float w=0.;for(int i=0;i<${small?3:4};i++){float R=(float(i)+.6)/${small?3:4}.;for(int j=-1;j<=1;j++){if(i==0&&j!=0)continue;float A=q+float(j)*.30;vec2 o=vec2(cos(A)*le,sin(A)*wi)*R;o=dir*o.x+vec2(-dir.y,dir.x)*o.y;vec3 h=g(v+o*px);s+=h;z+=h*h;w+=1.;}}s/=w;z=abs(z/w-s*s);float k2=1./(1e-5+pow(z.r+z.g+z.b,2.2)*9e4);best+=s*k2;W+=k2;}
 vec3 o=best/W;o=o/(1.-min(max(o.r,max(o.g,o.b)),.985));
 // the raised rim of each stroke catches the light from the upper left; shadows lean blue, lights lean warm
 vec2 st=px*r*.30;float a0=texture2D(t,v0-st*vec2(1.,-1.)).a,a1=texture2D(t,v0+st*vec2(1.,-1.)).a,rim=clamp((a0-a1)*1.3,-1.,1.)*has*step(a0,.97)*step(a1,.97);float lu=dot(o,vec3(.3,.6,.1));o*=1.+rim*.17;o*=mix(vec3(.93,.96,1.12),vec3(1.05,1.0,.93),smoothstep(.02,.45,lu));o=max(mix(vec3(dot(o,vec3(.3,.6,.1))),o,1.14),0.);
 vec2 q=v0/px;float ca=texture2D(tN,q*.0052).a-.5;o*=1.+ca*.05;gl_FragColor=vec4(o,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
  const sc=new T.Scene(),q=new T.Mesh(new T.PlaneGeometry(2,2),m),c=new T.Camera();q.frustumCulled=false;sc.add(q);
  return {src,u,size(w,h){src.setSize(w,h);u.px.value.set(1/w,1/h);u.r.value=Math.max(1.7,h/(small?360:320))},draw(){rd.setRenderTarget(null);rd.render(sc,c)}}}
