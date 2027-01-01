'use strict';
const $=q=>document.querySelector(q),cv=$('#c'),gl=cv.getContext('webgl2',{antialias:false,powerPreference:'high-performance'});
if(!gl||!gl.getExtension('EXT_color_buffer_float'))$('#t').textContent='This needs a newer browser or graphics card.',$('#title').hidden=true,$('#title').style.display='none';if(!gl)throw Error('no WebGL2');
const VS='#version 300 es\nout vec2 uv;void main(){vec2 p=vec2(gl_VertexID%2,gl_VertexID/2)*4.-1.;uv=p*.5+.5;gl_Position=vec4(p,0,1);}';
function prog(id){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,$('#lib').textContent.trim()+'\n'+$('#'+id).textContent]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(id,gl.getShaderInfoLog(o));gl.attachShader(p,o)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))console.error(id,gl.getProgramInfoLog(p));
 const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name.replace('[0]','')]=[gl.getUniformLocation(p,a.name),a.type]}return{p,u}}
const P={skyb:prog('skyb'),scene:prog('scene'),farv:prog('farv'),haze:prog('haze'),post:prog('post')};gl.bindVertexArray(gl.createVertexArray());
let cur;const use=q=>gl.useProgram((cur=q).p),set=o=>{for(const k in o){const u=cur.u[k];if(!u)continue;const v=o[k];switch(u[1]){case gl.FLOAT:gl.uniform1f(u[0],v);break;case gl.FLOAT_VEC2:gl.uniform2fv(u[0],v);break;case gl.FLOAT_VEC3:gl.uniform3fv(u[0],v);break;case gl.FLOAT_VEC4:gl.uniform4fv(u[0],v);break;default:gl.uniform1i(u[0],v)}}};
const tex=(w,h)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,gl.HALF_FLOAT,null);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h}};
// noise and night sky are drawn once and then only looked up
const NZ=(()=>{const t=gl.createTexture(),d=new Uint8Array(65536);let s=7;for(let i=0;i<65536;i++){s=(Math.imul(s,1103515245)+12345)&0x7fffffff;d[i]=s>>16&255}gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,256,256,0,gl.RED,gl.UNSIGNED_BYTE,d);for(const a of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,a,gl.LINEAR);return{t}})();
let SK,EN;const bake=()=>{SK=tex(4096,1024);EN=tex(1024,512);use(P.skyb);for(const[i,x]of[SK,EN].entries()){gl.bindTexture(gl.TEXTURE_2D,x.t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);bind(5,NZ);set({which:i,NZ:5,T:0});to(x);tri()}};
let fresh=1,R=null,scale=+(new URLSearchParams(location.search).get('q')||.6);
function size(){const w=Math.max(2,Math.round(innerWidth*scale)),h=Math.max(2,Math.round(innerHeight*scale));if(R&&R.w===w&&R.h===h)return;if(R)for(const x of R.all){gl.deleteTexture(x.t);gl.deleteFramebuffer(x.f)}cv.width=w;cv.height=h;R={w,h,s:tex(w,h),h0:tex(w,h),h1:tex(w,h),d:tex(w,h),f:tex(w,h),z:tex(w>>2||1,h>>2||1),z0:tex(w>>2||1,h>>2||1),z1:tex(w>>2||1,h>>2||1),b:[],u:[]};for(let i=1;i<7;i++){R.b.push(tex(Math.max(2,w>>i),Math.max(2,h>>i)));R.u.push(tex(Math.max(2,w>>i),Math.max(2,h>>i)))}R.all=[R.s,R.h0,R.h1,R.d,R.f,R.z,R.z0,R.z1,...R.b,...R.u];still=0;fresh=1}
const to=(t)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,t?t.f:null);gl.viewport(0,0,t?t.w:cv.width,t?t.h:cv.height)},bind=(i,t)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t.t)},tri=()=>gl.drawArrays(gl.TRIANGLES,0,3);
// the curve that turns lamp light parallel, summed once and fitted for the shader
const fitFor=(f,r1,r2)=>{const n=1.51,G=r=>{let s=0;for(let i=0;i<400;i++){const x=(i+.5)/400*r,q=x/Math.hypot(x,f);s+=q/(Math.sqrt(n*n-q*q)-1)*r/400}return s},a=G(r1)/r1**2,b=G(r2)/r2**2,k=(b-a)/(r2**2-r1**2);return[a-k*r1**2,k]};
const FIT=[...fitFor(.92,.3,.52),...fitFor(.5,.12,.24)];
const mix=(a,b,t)=>a+(b-a)*t,sm=t=>t*t*(3-2*t);
// what the picture shows right now; story.js moves these numbers
const st={a1:0,a2:0,t:0,room:1,cap:9,wide:1,pw:[0,0],lift:Array.from({length:8},(_,i)=>[i?9:0,9,0,0]),pieces:[],busy:0};
const tall=()=>innerHeight>innerWidth,asp=()=>innerWidth/innerHeight;
// radii where the glass is cut: on the first and the third step
const CUT=(()=>{const[a,b]=FIT,at=n=>{let lo=0,hi=.5;for(let i=0;i<40;i++){const m=(lo+hi)/2;m*m*(a+b*m*m)/.0235<n?lo=m:hi=m}return lo};return[at(1),at(3),0]})(),SS=.381;
function inside(x,y,i){const r=Math.hypot(x,y);if(!i)return CUT[0]-r;if(i<4){const T=Math.PI*2,q=Math.atan2(x,y)-(i-1)*2.0944-.5+Math.PI,ad=Math.abs(q-T*Math.floor(q/T)-Math.PI);return Math.min(r-CUT[0],CUT[1]-r,(Math.PI/3-ad)*r)}const px=x*(i===4||i===6?1:-1),py=y*(i<6?1:-1);return Math.min(px,py,r-CUT[1],SS-.016-px,SS-.012-py)}
const CEN=[0,1,2,3,4,5,6,7].map(i=>{if(!i)return[0,0];if(i<4){const a=(i-1)*2.0944+.5,r=(CUT[0]+CUT[1])/2;return[Math.sin(a)*r,Math.cos(a)*r]}return[(i===4||i===6?1:-1)*.235,(i<6?1:-1)*.235]});
// camera places: distance from the lamp, angle, height, look-at, lens, focus, blur, exposure
const SHOT={title:()=>({r:1.34,a:.20,y:.13,to:[.045,.035,.90],f:tall()?.50:.30,fo:.40,ap:.42,ex:.9,out:0}),
 pane:()=>({r:5.6,a:0,y:-.2,to:[0,tall()?-.05:-.02,.92],f:(tall()?Math.max(1.36,.52/asp()):Math.max(.68,1.15/asp()))/4.67,fo:4.62,ap:1.7,ex:.85,out:0}),
 machine:()=>({r:tall()?5.6:4.1,a:-.42,y:-.05,to:[0,tall()?.1:.20,0],f:.32,fo:tall()?4.6:3.1,ap:.5,ex:1.,out:0}),
 crown:()=>({r:tall()?5.6:4.5,a:-.42,y:.62,to:[0,tall()?.0:-.02,0],f:tall()?.32:.30,fo:tall()?4.5:3.1,ap:.5,ex:.95,out:0}),
 tower:()=>({r:34,a:-.30,y:-13,to:[0,-5,0],f:tall()?.62:.42,fo:30,ap:0,ex:1.35,out:1}),
 sea:()=>({r:1500,a:-.12,y:-52,to:[0,tall()?-34:-19,0],f:tall()?.13:.085,fo:60,ap:0,ex:1.25,out:1}),
 big:()=>({r:tall()?4.0:3.3,a:-.12,y:-.06,to:[0,.02,0],f:tall()?.34:.22,fo:tall()?3.0:2.3,ap:.5,ex:.75,out:1}),
 small:()=>({r:tall()?4.0:3.3,a:-.12,y:.74,to:[0,.74,0],f:tall()?.30:.20,fo:tall()?3.2:2.5,ap:.5,ex:1.,out:1})};
let mv={A:SHOT.title(),B:SHOT.title(),name:'title',k:1,d:1};const LOG=['r','f','fo'],LIN=['a','y','ap','ex','out'];
function at(){if(mv.k>=1)return SHOT[mv.name]();const{A,B}=mv,t=mv.k*mv.k*mv.k*(mv.k*(mv.k*6-15)+10),o={};for(const k of LOG)o[k]=Math.exp(mix(Math.log(A[k]),Math.log(B[k]),t));for(const k of LIN)o[k]=mix(A[k],B[k],t);o.to=A.to.map((v,i)=>mix(v,B.to[i],t));o.out=Math.max(A.out,B.out);const q=Math.max(A.r,B.r)/Math.min(A.r,B.r);if(q>3)o.y=mix(A.y,B.y,(o.r-A.r)/(B.r-A.r)*.6+t*.4);return o}
const go=(name,d)=>{mv={A:at(),B:SHOT[name](),name,k:0,d}};
let sea=0;
function cam(){const V=at(),sw=.006*V.r**.3*(mv.name==='pane'?.4:1),{r,a,y}=V;const e=[Math.sin(a)*r,y,Math.cos(a)*r],q=V.to;e[0]+=Math.sin(st.t*.31)*sw;sea=Math.max(0,Math.min(1,Math.log(r/300)/Math.log(5)));e[1]+=Math.sin(st.t*.43+1)*sw*.7+Math.sin(st.t*.7)*1.1*sea;
 let z=q.map((v,j)=>v-e[j]);const n=Math.hypot(...z);z=z.map(v=>v/n);let x=[-z[2],0,z[0]];const m=Math.hypot(...x);x=x.map(v=>v/m);const roll=Math.sin(st.t*.55)*.012*sea;let u=[x[1]*z[2]-x[2]*z[1],x[2]*z[0]-x[0]*z[2],x[0]*z[1]-x[1]*z[0]];const c=Math.cos(roll),s=Math.sin(roll),X=x.map((v,j)=>v*c+u[j]*s);u=u.map((v,j)=>v*c-x[j]*s);
 return{az:a,eye:e,cx:X,cy:u,cz:z,tanF:V.f,focus:V.fo,apt:V.ap,ex:V.ex,r,far:V.out>0?Math.min(1,Math.max(0,(r/SHOT.machine().r-1.04)/.35)):0}}
bake();let still=0,flip=0;
const hal=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r};
function draw(){size();const C=cam(),moving=st.busy||mv.k<1;still=moving?0:still+1;const n=(st.fr=(st.fr||0)+1)%64;
 const com={res:[R.w,R.h],...C,T:st.t,a1:st.a1,a2:st.a2,seed:n,jit:[hal(n+1,2)-.5,hal(n+1,3)-.5],fit:FIT,cut:CUT,room:st.room,cap:st.cap,wide:st.wide,pw:st.pw,pr:st.lift.flat(),lp:st.pieces.flatMap(p=>[p.x,p.y,p.r,p.z]),cn:st.pieces.flatMap((p,i)=>[...CEN[i],p.home?1:0,p.glow||0]),NZ:5,SK:6,EN:7,ca:[0,1,2,3,4,5,6,7].flatMap(k=>{const a=k*Math.PI/4+st.a1,b=k*Math.PI/4+st.a2;return[Math.cos(a),Math.sin(a),Math.cos(b),Math.sin(b)]})};bind(5,NZ);bind(6,SK);bind(7,EN);
 const near=C.r<45;if(C.far>0){to(near?R.f:R.s);use(P.farv);set(com);tri()}if(near){to(R.s);use(P.scene);bind(8,R.f);set({...com,FV:8});tri()}use(P.haze);bind(4,R.s);set({...com,SD:4});to(R.z);tri();
 use(P.post);set({a:0,b:1,c:2,seed:n});const[o,h]=flip?[R.h0,R.h1]:[R.h1,R.h0];const zo=flip?R.z0:R.z1,zh=flip?R.z1:R.z0;flip^=1;
 set({mode:0,px:[1/R.w,1/R.h],k:fresh?1:moving?.42:.14});bind(0,R.s);bind(1,h);to(o);tri();set({px:[1/R.z.w,1/R.z.h],k:fresh?1:moving?.12:.05});bind(0,R.z);bind(1,zh);to(zo);tri();fresh=0;
 set({mode:1,px:[1/R.w*R.h/900,1/900],focus:C.focus,apt:C.apt});bind(0,o);to(R.d);tri();
 let src=R.d;R.b.forEach((b,i)=>{set({mode:2,px:[.5/src.w*1.0,.5/src.h],k:i?0:.03});bind(0,src);to(b);tri();src=b});let up=R.b[5];for(let i=4;i>=0;i--){set({mode:3,px:[1/up.w,1/up.h],k:1.0});bind(0,R.b[i]);bind(1,up);to(R.u[i]);tri();up=R.u[i]}
 const zq=(st.a1-C.az)/(Math.PI/4),dz=(zq-Math.round(zq))*Math.PI/4,z2=(st.a2-C.az)/(Math.PI/4),d2=(z2-Math.round(z2))*Math.PI/4;set({mode:4,k:C.ex,T:st.t,NZ:5,res:[R.w,R.h],ship:Math.max(0,Math.min(1,(sea-.55)/.45)),lit:Math.exp(-((dz/.046)**2))*st.pw[0]+.3*Math.exp(-((d2/.05)**2))*st.pw[1]});bind(0,R.d);bind(1,up);bind(2,zo);to(null);tri()}
