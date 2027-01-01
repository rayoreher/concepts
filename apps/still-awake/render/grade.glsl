#version 300 es
precision highp float;uniform sampler2D t0,t1,t2;uniform int mode;uniform float px,expo;out vec4 o;
vec3 film(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 at(ivec2 p){vec4 c=texelFetch(t0,clamp(p,ivec2(0),ivec2(px)-1),0);return pow(film(c.rgb/c.a*expo),vec3(1./2.2));}
void main(){ivec2 p=ivec2(gl_FragCoord.xy);
 if(mode==0){ // a light Kuwahara: noise goes, edges stay, like a dry brush on board
  vec3 best=vec3(0);float bv=1e9;vec3 sum=vec3(0);float ws=0.;for(int s=0;s<4;s++){ivec2 d=ivec2((s&1)*2-1,(s>>1)*2-1);vec3 m=vec3(0),v=vec3(0);for(int y=0;y<3;y++)for(int x=0;x<3;x++){vec3 c=at(p+d*ivec2(x,y));m+=c;v+=c*c;}m/=9.;v=abs(v/9.-m*m);float q=v.r+v.g+v.b;float w=1./(1e-5+q*q*4e3+q);sum+=m*w;ws+=w;}
  o=vec4(mix(sum/ws,at(p),.45),1.);return;}
 vec4 a=texelFetch(t0,p,0),b=texelFetch(t1,p,0)/a.a;vec3 c=a.rgb/a.a,n=normalize(texelFetch(t2,p,0).xyz+1e-6);
 if(mode==1){ // depth: every point belongs to one thing, never to the air between two
   float v=b.x,lo=v,hi=v;for(int y=-3;y<=3;y++)for(int x=-3;x<=3;x++){ivec2 q=clamp(p+ivec2(x,y),ivec2(0),ivec2(px)-1);float e=texelFetch(t1,q,0).x/texelFetch(t0,q,0).a;hi=max(hi,e);}
   if(hi-v>.012)v=hi;b.x=v;b.x=floor(clamp(((v-.5)*12.+2.)/3.4,0.,1.)*127.+.5)/127.;}
 if(mode==1)o=vec4(b.x,b.y,floor(clamp(b.z/(dot(c,vec3(.3,.5,.2))+1e-4),0.,1.)*15.+.5)/15.,1.);else o=vec4(n.xy*.5+.5,b.w,1.);}
