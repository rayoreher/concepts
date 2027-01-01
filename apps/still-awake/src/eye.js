// The eye: one number, how deep we are. Every doubling of zoom has its own painting; the ones around the eye
// are kept, joined, lit and moved here. A place is shown through the opening of the place before it.
{
const $=i=>document.getElementById(i),cv=$('c'),body=document.body,calm=matchMedia('(prefers-reduced-motion: reduce)'),phone=Math.min(screen.width,screen.height)<700;
const starts=[];let ALL=0;const PICS=[],first=[];for(const [s,p] of PLACES.entries()){starts.push(ALL);first.push(PICS.length);for(let k=0;k<p.n;k++)PICS.push({s,k,from:ALL+k-(k?1.05:5),to:ALL+(k===p.n-1?p.go+2.6:k+1.02)});ALL+=p.go}
const mod=(a,n)=>((a%n)+n)%n,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const plain=()=>{body.classList.add('no');$('plain').innerHTML='<h1>Someone is still awake</h1>'+[...FIRST.slice(2),...SECOND].map(l=>`<p>${l[5]}</p>`).join('')+'<p><i>The pictures need WebGL 2, which this browser does not offer.</i></p>'};
const gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
if(!gl)plain();else{
const VS='#version 300 es\nin vec2 a;uniform vec2 asp;out vec2 p;void main(){p=a*asp;gl_Position=vec4(a,0,1);}';
// One painting. P = place on its first picture, -1..1
const FS=`#version 300 es
precision highp float;const float STEPS=${phone?9:16}.;in vec2 p;out vec4 o;uniform sampler2D C,D,N;uniform float z,k,last,open_,now,seen,dim,surge,still,pass_,size;uniform vec2 mouse;uniform vec3 look;uniform vec3 lamp,air,warm;
float h(vec2 q){q=fract(q*vec2(.1031,.1030));q+=dot(q,q.yx+33.33);return fract((q.x+q.y)*q.x*q.y*7.+q.x);}
float n2(vec2 q){vec2 i=floor(q),f=q-i;f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float dep(vec2 u){ivec2 z=textureSize(D,0);return texelFetch(D,clamp(ivec2(u*vec2(z)),ivec2(0),z-1),0).r*3.4-2.;}
float fb(vec2 q){return .5*n2(q)+.27*n2(q*2.1+7.)+.15*n2(q*4.3+3.)+.08*n2(q*8.7);}
void main(){
 float Z=exp2(z),s=exp2(k),a=.017*clamp(z+.5,0.,9.);vec2 P0=p/Z,P=P0;vec2 uv;float w=1.;
 // near things pass faster than far ones: go from near to far until the painting is as near as we are
 {float hi=2.5,st=(hi-.25)/STEPS,wc,bg=hi;bool hit=false;for(float i=0.;i<=STEPS;i++){wc=hi-st*i;vec2 Q=(P0-mouse*(wc-1.)/Z)/(1.+a*(wc-1.));w=clamp(exp2(dep(Q*s*.5+.5)),.25,2.5);float d=w-wc;if(d<-.001)bg=wc;if(d>=-.001&&d<st*1.35){for(int j=0;j<2;j++){P=(P0-mouse*(w-1.)/Z)/(1.+a*(w-1.));float v=clamp(exp2(dep(P*s*.5+.5)),.25,2.5);if(abs(v-w)>st*2.)break;w=v;}hit=true;break;}}
  if(!hit){w=bg;P=(P0-mouse*(w-1.)/Z)/(1.+a*(w-1.));}}
 uv=P*s*.5+.5;vec2 e=abs(uv-.5)*2.;float m=max(e.x,e.y);
 float A=1.;if(k>0.){float f=clamp(z-k+1.,0.,1.);f*=f;float r=mix(length(e),m,.35+.65*f);A=1.-smoothstep(mix(.35,.97,f),1.,r);A*=smoothstep(0.,.25,z-k+1.);if(A<=.002)discard;}
 vec3 nn=texture(N,uv).rgb;float sw=nn.b*still;
 if(sw>.02){vec2 c=P*vec2(5.,3.);vec2 d=vec2(fb(c+vec2(now*.13,0.))-.5,.35*(fb(c+vec2(9.,now*.11))-.5));vec2 q=uv+d*sw*.020*min(w,1.6)*s*.5/Z*(1.+.0*s);if(texture(N,q).b>nn.b*.55)uv=q;}
 vec4 dd=texture(D,uv);vec3 c=texture(C,uv).rgb;float hole=dd.g,fire=dd.b;
 c=c*c; // near enough to light
 float fl=1.+still*(.34*(n2(P*6.+vec2(now*1.7,now*.4))-.5)+.22*(n2(P*3.+vec2(3.,now*5.3))-.5));fl*=1.+surge*.55*n2(P*4.+now*.3);
 c*=mix(1.,fl*dim,fire);
 // a drift of haze, more of it far away
 float far=smoothstep(1.6,.35,w)*(1.-hole);float hz=fb(P*2.6*vec2(1.,1.8)+vec2(now*.018,-now*.006))*fb(P*5.+vec2(-now*.03,now*.01)+4.);c=mix(c,air*air*1.7,far*hz*.42*smoothstep(3.5,-.5,z));
 // the light you carry
 {vec3 n=vec3(nn.rg*2.-1.,0.);n.z=sqrt(max(1.-dot(n.xy,n.xy),.02));vec3 L=vec3(lamp.xy-p,.17);float l=length(L);float lum=dot(c,vec3(.3,.5,.2));vec3 al=c/(lum+.10)*.20+.035;float g=max(dot(n,L/l),0.)/(1.+l*l*38.);c+=al*vec3(1.,.60,.28)*g*lamp.z*smoothstep(.12,.9,w)*(1.-hole);c+=vec3(1.,.55,.22)*.020*lamp.z/(1.+l*l*160.);}
 {float r=length((P-look.xy)*vec2(1.,1.25));c*=mix(1.,.22+1.05*exp(-r*r*look.z*look.z),smoothstep(0.,1.,look.z*.5));}
 // through the opening
 float mist=fb(P*exp2(size)*1.3+vec2(now*.05,2.)),thr=smoothstep(.12,.88,hole)*smoothstep(mist*.30,mist*.30+.70,open_);
 c*=mix(1.,dim,hole);float q=A*pass_,g=1.-thr;o=vec4(sqrt(max(c,0.))*q*g*mix(1.,g,smoothstep(.1,.9,hole)),q*g);}`;
const DV=`#version 300 es
in vec4 q;uniform vec2 asp;uniform float Z,now,dpr,still;out float al;void main(){float f=fract(q.z+Z*.42+now*.006*still),s=exp2(f*5.2-3.2);float t=now*.05*still;vec2 c=q.xy*s+vec2(sin(t*2.+q.w*40.)*.035+.02*sin(t*7.+q.w*9.),cos(t*1.6+q.w*23.)*.03)*s;al=smoothstep(0.,.25,f)*smoothstep(1.,.72,f)*(.35+.65*q.w);gl_Position=vec4(c/asp,0,1);gl_PointSize=dpr*(1.+1.9*q.w)*(.55+s*1.5);}`;
const DF=`#version 300 es
precision highp float;in float al;uniform vec3 tint;out vec4 o;void main(){float r=length(gl_PointCoord-.5)*2.;o=vec4(tint,1.)*al*smoothstep(1.,.15,r)*.34;}`;
const EV=VS,EF=`#version 300 es
precision highp float;in vec2 p;out vec4 o;uniform vec4 L[4];uniform vec2 asp;uniform float now;uniform vec3 tint;
float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 c=vec3(0);for(int i=0;i<4;i++){float l=length(p-L[i].xy);c+=tint*L[i].z*(L[i].w*L[i].w/(l*l+L[i].w*L[i].w*.05)*.06*smoothstep(L[i].w*9.,0.,l));}
 float v=dot(p/asp,p/asp);float dark=.46*smoothstep(.55,2.1,v);float g=(h(floor(gl_FragCoord.xy)+floor(now*12.)*17.)-.5)*.030;o=vec4(c+max(g,0.),dark+max(-g,0.));}`;
const mk=(v,f,b)=>{const P=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const S=gl.createShader(t);gl.shaderSource(S,s);gl.compileShader(S);if(!gl.getShaderParameter(S,gl.COMPILE_STATUS)&&!gl.isContextLost())throw Error(gl.getShaderInfoLog(S));gl.attachShader(P,S)}gl.bindAttribLocation(P,0,b);gl.linkProgram(P);const U={};for(let i=gl.getProgramParameter(P,gl.ACTIVE_UNIFORMS)-1;i>=0;i--){const n=gl.getActiveUniform(P,i).name;U[n.replace('[0]','')]=gl.getUniformLocation(P,n)}return{P,U}};
let PA,DU,EN,quad,dots;const DOTS=phone?260:520;
const pics=new Map();let loading=0;
const build=()=>{PA=mk(VS,FS,'a');DU=mk(DV,DF,'q');EN=mk(EV,EF,'a');quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 dots=gl.createBuffer();const d=new Float32Array(DOTS*4);for(let i=0;i<DOTS;i++){const a=i*2.39996,r=.12+1.5*((i*.61803)%1);d.set([Math.cos(a)*r,Math.sin(a)*r,(i*.7548)%1,(i*.5698)%1],i*4)}gl.bindBuffer(gl.ARRAY_BUFFER,dots);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);pics.clear();loading=0;gl.useProgram(PA.P);for(const [i,n] of ['C','D','N'].entries())gl.uniform1i(PA.U[n],i)};
build();
// Paintings: fetched in the order they will be needed, given back when far behind
const tex=(b,mip)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);const W=b.width,H=b.height;gl.texStorage2D(gl.TEXTURE_2D,mip?Math.floor(Math.log2(W))+1:1,gl.RGBA8,W,H);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,b);if(mip)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);b.close();return t};
const get=async(u,w)=>{const r=await fetch(u);if(!r.ok)throw Error(u+' '+r.status);return createImageBitmap(await r.blob(),{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none',...(w?{resizeWidth:w,resizeHeight:w,resizeQuality:'high'}:{})})};
const fetchPic=async i=>{const {s,k}=PICS[i],e={at:i,t:null,born:0,tries:0};pics.set(i,e);loading++;try{const [c,d,n]=await Promise.all([get(`img/${s}-${k}.webp`,phone?1152:0),get(`img/${s}-${k}d.webp`),get(`img/${s}-${k}n.webp`)]);if(pics.get(i)!==e)return;e.t=[tex(c,true),tex(d,true),tex(n,true)];e.born=clock}catch(x){pics.delete(i);missed.set(i,performance.now());console.warn(x.message)}finally{loading--}};
const missed=new Map(),drop=i=>{const e=pics.get(i);if(e?.t)e.t.forEach(t=>gl.deleteTexture(t));pics.delete(i)};
const KEEP=phone?7:10;
const far=i=>{const p=PICS[i];let best=99;for(const o of [-ALL,0,ALL]){const d=mod(depth,ALL)+o;best=Math.min(best,d<p.from?(p.from-d)*(dir>0?1:3):d>p.to?(d-p.to)*(dir>0?3:1):-1+.1*p.k)}return best};
const want=()=>{const all=PICS.map((_,i)=>[far(i),i]).sort((a,b)=>a[0]-b[0]),need=all.slice(0,KEEP).map(a=>a[1]);
 for(const i of need){if(loading>=(phone?2:3))break;if(!pics.has(i)&&performance.now()-(missed.get(i)??-9e9)>4000)fetchPic(i)}
 if(pics.size>KEEP+2)for(const [,i] of all.reverse())if(pics.size>KEEP+2&&pics.get(i)?.t&&!need.includes(i))drop(i)};
// ---- the eye
const TOP=.09;let depth=TOP,goal=depth,dir=1,clock=0,lastT=0,W=1,H=1,dpr=1,asp=[1,1],drift=false,touched=0,lap=0,lit=1,answered=-9,signal=0,dimmed=1,surge=0;
const mouse={x:0,y:0,tx:0,ty:0,lx:.3,ly:-.2,on:0,ton:0};
const here=(d=depth)=>{const m=mod(d+.45,ALL)-.45;let s=0;for(let i=0;i<starts.length;i++)if(m>=starts[i]-.45)s=i;return{s,z:m-starts[s]}};
const lapOf=d=>Math.floor((d+.45)/ALL);
const size=()=>{dpr=Math.min(devicePixelRatio||1,phone?1.6:1.75);const q=quality;W=cv.width=Math.round(innerWidth*dpr*q);H=cv.height=Math.round(innerHeight*dpr*q);const M=Math.max(W,H);asp=[W/M,H/M]};
let quality=1,slow=0;addEventListener('resize',()=>size());size();
const layer=(s,z,k,open,pass,dim)=>{const e=pics.get(first[s]+k);if(!e?.t)return false;const U=PA.U,p=PLACES[s];e.t.forEach((t,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t)});
 gl.uniform1f(U.z,z);gl.uniform1f(U.k,k);gl.uniform1f(U.open_,open);gl.uniform1f(U.pass_,pass);gl.uniform1f(U.size,p.go);gl.uniform3f(U.look,p.look[0],p.look[1],p.look[2]*(1-ss(-2.6,-.9,z)));gl.uniform1f(U.dim,dim);gl.uniform1f(U.surge,s===1?surge:0);gl.uniform3fv(U.air,p.air);gl.uniform3fv(U.warm,p.warm);gl.drawArrays(gl.TRIANGLES,0,3);return true};
const best=(s,z)=>{const n=PLACES[s].n;let k=cl(Math.floor(z),0,n-1);while(k>=0&&!pics.get(first[s]+k)?.t)k--;return k};
const place=(s,z,open,pass,dim)=>{const n=PLACES[s].n,k=best(s,z);let ok=k>=0;if(ok)layer(s,z,k,open,pass,dim);for(let j=Math.max(k,0)+1;j<=Math.min(n-1,Math.floor(z)+1);j++)if(j>k)ok=layer(s,z,j,open,pass,dim)||ok;return ok};
let shown=false;
const draw=()=>{const {s,z}=here(),n=PLACES.length,f=(s+1)%n,b=(s-1+n)%n,N=PLACES[s].go;
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.clearColor(.07,.04,.028,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 gl.useProgram(PA.P);gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);const U=PA.U,st=calm.matches?0:1;gl.uniform2fv(U.asp,asp);gl.uniform1f(U.now,clock%4000);gl.uniform1f(U.still,st);gl.uniform2f(U.mouse,mouse.x*.016*st,mouse.y*.016*st);gl.uniform3f(U.lamp,mouse.lx,mouse.ly,mouse.on);
 const L=lapOf(depth),dimOf=(q,zz)=>q===0?dimmed:1;
 // what lies within
 const inn=best(f,0)>=0?1:0;const op=(zz,q)=>{const r=2**(zz-PLACES[q].go);return ss(.07,.34,r)};
 let open=op(z,s)*inn*(s===0?dimmed:1);
 if(open>0)place(f,z-N,op(z-N,f)*0,1,dimOf(f));
 let ok=place(s,z,open,1,dimOf(s));
 // the edge of the opening we came through is still around us
 const zb=z+PLACES[b].go;if(z<2.6&&(depth>PLACES[0].go||s!==0||L>0))place(b,zb,1,1-ss(1.5,2.5,z),1);
 // dust
 gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);if(st){gl.useProgram(DU.P);gl.bindBuffer(gl.ARRAY_BUFFER,dots);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);gl.uniform2fv(DU.U.asp,asp);gl.uniform1f(DU.U.Z,depth);gl.uniform1f(DU.U.now,clock%4000);gl.uniform1f(DU.U.dpr,dpr*quality);gl.uniform1f(DU.U.still,1);const p=PLACES[s];gl.uniform3f(DU.U.tint,p.air[0]*1.5+.12,p.air[1]*1.5+.08,p.air[2]*1.5+.05);gl.drawArrays(gl.POINTS,0,DOTS)}
 // small lights, grain, the dark at the edges
 gl.useProgram(EN.P);gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.uniform2fv(EN.U.asp,asp);gl.uniform1f(EN.U.now,st?clock%4000:0);gl.uniform3f(EN.U.tint,1,.62,.28);
 const Li=new Float32Array(16);if(s===0){const q=2**z,a=1+.017*cl(z+.5,0,9)*1.5,w=[WALKER[0]*a*q+mouse.x*.024*st,WALKER[1]*a*q+mouse.y*.024*st];Li.set([w[0],w[1],1.5*signal,.012*q+.004],0);Li.set([0,0,.9*answer(),.012*q+.02],4)}if(mouse.on>.01)Li.set([mouse.lx,mouse.ly,.75*mouse.on,.010],8);gl.uniform4fv(EN.U.L,Li);gl.drawArrays(gl.TRIANGLES,0,3);
 return ok};
// ---- the signal. A walker lifts a lamp twice; the window answers once. Later it is you who must answer.
const WALKER=[-.325,-.545];let sigT=-1,litT=-1;
const answer=()=>{const t=clock-answered;return t<0||t>2.6?0:Math.sin(Math.PI*t/2.6)};
const signals=dt=>{const {s,z}=here(),L=lapOf(depth),second=L>0&&L%2===1;
 if(s===0&&z<2){const T=second?(litT>=0?1e9:5.5):11;if(sigT<0||clock-sigT>T)sigT=clock+(sigT<0?1.6:0);const t=clock-sigT;const up=a=>Math.exp(-((t-a)**2)/.05);signal=t>=0?Math.min(1,up(.5)+up(1.35)):0;if(!second&&t>2.6&&t<2.7)answered=clock}else{signal=0;sigT=-1}
 if(second&&s===0&&z<3.4&&litT<0){const r=Math.hypot(mouse.lx,mouse.ly);if(mouse.on>.4&&r<.07+.03*2**z)hold+=dt;else hold=Math.max(0,hold-dt);if(hold>.35){litT=clock;answered=clock+.3;chime()}}
 if(!second)litT=-1,hold=0;lit=!second||s!==0||litT>=0||z>3.4?1:0;if(second&&s===PLACES.length-1)lit=1;const target=(L%2===0&&s===PLACES.length-1&&z>1)?1:lit;
 dimmed+=((target?1:.03)-dimmed)*(1-Math.exp(-dt*(target?1.6:3)));
 // one lamp fails, the others grow
 surge=s===1?Math.max(0,Math.sin(clock*.5))**6:0};
let hold=0;
// ---- words
const words=$('words'),els=[FIRST,SECOND].map((S,l)=>S.map(a=>{const e=document.createElement(a[6]==='h1'?'h1':'p');e.className='line '+(a[6]==='small'?'small':'');e.style.margin=0;e.textContent=a[5];if(a[3]>50)e.style.right=`max(${100-a[3]-40}vw,22px)`;else e.style.left=`max(${a[3]}vw,22px)`;if(typeof a[4]==='string')e.style.bottom=`max(${a[4].slice(1)}vh,86px)`;else e.style.top=a[4]+'vh';words.append(e);return{a,e,v:0,on:false}}));let spoken='';
const speak=()=>{const L=Math.max(0,lapOf(depth))%2,now=here();for(const [l,S] of els.entries())for(const w of S){const [s,a,b,,,t,,cond]=w.a;let z=now.s===s?now.z:NaN;if(l!==L&&!(l===1&&L===0&&false))z=NaN;if(cond&&(cond==='lit')!==(litT>=0))z=NaN;if(s===0&&l===0&&a<0&&lapOf(depth)>0)z=NaN;
  const v=z>=a&&z<=b?ss(a,a+.28,z)*(1-ss(b-.28,b,z)):0,first=a<=-.9&&now.s===0&&now.z<=a+.6;const g=first&&L===0&&lapOf(depth)<=0?1-ss(b-.28,b,now.z):v;w.v+=(g-w.v)*.14;const o=w.v<.004?0:w.v;if(o||w.on){w.e.style.opacity=o.toFixed(3);w.e.style.transform=`scale(${(1+.07*((z||0)-(a+b)/2)/(b-a)).toFixed(4)})`;w.on=o>0}
  if(g>.6&&spoken!==t){spoken=t;$('say').textContent=t}}};
for(const S of els)for(const w of S)w.e.style.transformOrigin=(w.a[3]>50?'100% ':'0% ')+(typeof w.a[4]==='string'?'100%':'0%');
// ---- moving
const go=d=>{goal=Math.max(TOP,goal+d);if(d)dir=Math.sign(d);wake()};
let idleT;const wake=()=>{body.classList.remove('idle');clearTimeout(idleT);idleT=setTimeout(()=>body.classList.add('idle'),3500)};
addEventListener('wheel',e=>{e.preventDefault();const u=e.deltaMode===1?18:e.deltaMode===2?innerHeight*.8:1;let d=e.deltaY*u;if(e.ctrlKey)d*=-6*-1*1;go(cl(e.ctrlKey?-e.deltaY*.02:d*.0021,-.6,.6));setDrift(false)},{passive:false});
const pt=new Map();let pinch=0;const at=e=>{const M=Math.max(innerWidth,innerHeight)/2;return[(e.clientX-innerWidth/2)/M,(innerHeight/2-e.clientY)/M]};
const light=e=>{const [x,y]=at(e);mouse.tx=x;mouse.ty=y;if(!mouse.ton){mouse.lx=x;mouse.ly=y}mouse.ton=1;wake()};
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture?.(e.pointerId);pt.set(e.pointerId,[e.clientX,e.clientY]);light(e);start();if(pt.size===2){const [a,b]=[...pt.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1])}});
cv.addEventListener('pointermove',e=>{const o=pt.get(e.pointerId);if(pt.size<2)light(e);if(!o)return;const y=e.clientY;const q=[...pt.values()];if(pt.size===1){const d=o[1]-y;if(Math.abs(d)>0){go(d/innerHeight*(e.pointerType==='mouse'?1.6:2.5));setDrift(false)}}pt.set(e.pointerId,[e.clientX,y]);if(pt.size===2){const [a,b]=[...pt.values()],r=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch>0&&r>0)go(Math.log2(r/pinch));pinch=r;setDrift(false)}});
for(const n of ['pointerup','pointercancel'])cv.addEventListener(n,e=>{pt.delete(e.pointerId);pinch=0});
document.addEventListener('pointerleave',()=>mouse.ton=0);
addEventListener('keydown',e=>{if(e.target.closest?.('button')&&(e.key===' '||e.key==='Enter'))return;const k={ArrowDown:.35,ArrowRight:.35,PageDown:1,ArrowUp:-.35,ArrowLeft:-.35,PageUp:-1,'+':.5,'=':.5,'-':-.5}[e.key];if(k){e.preventDefault();go(k);setDrift(false)}else if(e.key===' '){e.preventDefault();setDrift(!drift)}else if(e.key==='Enter'){mouse.tx=mouse.ty=0;mouse.ton=1;wake()}else if(e.key==='Home'){e.preventDefault();leap(0)}});
const setDrift=v=>{if(v===drift)return;drift=v;$('drift').setAttribute('aria-pressed',v)};
$('drift').onclick=()=>{setDrift(!drift);wake()};
const leap=s=>{const L=Math.max(0,lapOf(depth))*ALL,d=L+starts[s]+(s?.25:TOP);body.classList.remove('on');setTimeout(()=>{depth=goal=d;dir=1;sigT=-1;setTimeout(()=>body.classList.add('on'),350)},900);wake()};
$('thread').innerHTML=PLACES.map((p,i)=>`<button aria-label="${p.name}" title="${p.name}"></button>`).join('');const knots=[...$('thread').children];knots.forEach((b,i)=>b.onclick=()=>leap(i));let knot=-1;$('veil').style.transition='opacity .85s ease';
// ---- sound: wind, a low chord, embers, and near the end a heart. Made here, off until asked for.
let A=null,snd=null;const start=()=>A?.state==='suspended'&&A.resume();
const chime=()=>{if(!snd||!snd.on)return;for(const [f,d] of [[220,0],[329.6,.12],[440,.3]]){const o=A.createOscillator(),g=A.createGain(),t=A.currentTime+d;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+.03);g.gain.exponentialRampToValueAtTime(.0004,t+3.2);o.connect(g).connect(snd.out);o.start(t);o.stop(t+3.4)}};
const makeSound=()=>{A=new (window.AudioContext||window.webkitAudioContext)();const out=A.createGain();out.gain.value=0;const lim=A.createDynamicsCompressor();out.connect(lim).connect(A.destination);const n=A.createBuffer(1,A.sampleRate*6,A.sampleRate),d=n.getChannelData(0);let b=0;for(let i=0;i<d.length;i++){b=.985*b+.15*(Math.random()*2-1);d[i]=b}const src=A.createBufferSource();src.buffer=n;src.loop=true;const bp=A.createBiquadFilter();bp.type='bandpass';bp.Q.value=1.1;bp.frequency.value=320;const wind=A.createGain();wind.gain.value=.5;src.connect(bp).connect(wind).connect(out);src.start();
 const ch=A.createGain();ch.gain.value=.10;const lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.value=420;ch.connect(lp).connect(out);const os=[1,1.5,2.003,2.997].map((r,i)=>{const o=A.createOscillator(),g=A.createGain();o.type=i<2?'triangle':'sine';o.frequency.value=55*r;g.gain.value=[.9,.5,.35,.14][i];o.connect(g).connect(ch);o.start();return{o,r}});return{out,bp,wind,ch,lp,os,on:false,pop:0,beat:0}};
$('sound').onclick=()=>{if(!snd)snd=makeSound();A.resume();snd.on=!snd.on;snd.out.gain.setTargetAtTime(snd.on?.8:0,A.currentTime,.7);$('sound').setAttribute('aria-pressed',snd.on)};
const ROOT=[55,49,41.2,46.25,51.9];
const hum=()=>{if(!snd?.on)return;const {s,z}=here(),t=A.currentTime,q=z/PLACES[s].go;const near=[.1,.55,.25,.5,.9][s]*(.5+.5*cl(q));snd.wind.gain.setTargetAtTime([.75,.22,.6,.16,.06][s]*(1-.5*cl(q)),t,.8);snd.bp.frequency.setTargetAtTime(230+140*Math.sin(clock*.21)+90*Math.sin(clock*.53)+[120,0,60,-60,-90][s],t,.9);snd.lp.frequency.setTargetAtTime(300+500*cl(q),t,1);for(const {o,r} of snd.os)o.frequency.setTargetAtTime(ROOT[s]*r,t,1.6);
 if(t>snd.pop){snd.pop=t+.05+Math.random()*.5/near;const b=A.createBufferSource(),g=A.createGain(),f=A.createBiquadFilter(),L=600;const bf=A.createBuffer(1,L,A.sampleRate),d=bf.getChannelData(0);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/70);b.buffer=bf;f.type='highpass';f.frequency.value=900+Math.random()*2500;g.gain.value=.10*near*Math.random();b.connect(f).connect(g).connect(snd.out);b.start()}
 if(s>=3&&t>snd.beat){snd.beat=t+1.25;for(const d of [0,.3]){const o=A.createOscillator(),g=A.createGain(),a=t+d+.02;o.frequency.setValueAtTime(62,a);o.frequency.exponentialRampToValueAtTime(34,a+.16);g.gain.setValueAtTime(0,a);g.gain.linearRampToValueAtTime((s===4?.5:.28)*(d?.7:1),a+.015);g.gain.exponentialRampToValueAtTime(.001,a+.26);o.connect(g).connect(snd.out);o.start(a);o.stop(a+.3)}}};
// ---- every frame
const tick=t=>{const raw=(t-lastT)/1000;lastT=t;const dt=Math.min(.05,raw||.016);clock+=dt;
 if(drift)goal+=dt*.16;depth+=(goal-depth)*(1-Math.exp(-dt*(calm.matches?9:4.2)));
 const e=1-Math.exp(-dt*7);mouse.x+=(mouse.tx-mouse.x)*e*.4;mouse.y+=(mouse.ty-mouse.y)*e*.4;mouse.lx+=(mouse.tx-mouse.lx)*e*1.3;mouse.ly+=(mouse.ty-mouse.ly)*e*1.3;mouse.on+=(mouse.ton-mouse.on)*e*.5;
 want();signals(dt);const ok=draw();if(ok&&!shown){shown=true;body.classList.add('on');wake()}speak();hum();const s=here().s;if(s!==knot){knots[knot]?.removeAttribute('aria-current');knots[knot=s].setAttribute('aria-current','true')}
 // a slower computer gets fewer pixels, not fewer pictures
 if(shown&&raw<.5){slow=slow*.97+raw*.03;if(slow>.030&&quality>.55&&clock>4&&!loading){quality*=.85;slow=.016;size()}}
 if(!document.hidden)requestAnimationFrame(tick)};
document.addEventListener('visibilitychange',()=>{if(!document.hidden){lastT=performance.now();requestAnimationFrame(tick);if(snd?.on)A.resume()}else A?.suspend()});
cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',()=>{build();size()});
slow=.016;requestAnimationFrame(t=>{lastT=t;tick(t)});
window.eye={PICS,first,get depth(){return depth},set depth(d){depth=goal=d},get goal(){return goal},here,pics,starts,ALL,mouse,get lit(){return litT>=0},get dimmed(){return dimmed},get quality(){return quality},get slow(){return slow},lapOf,pause(){},set clock(c){clock=c}};
}}
