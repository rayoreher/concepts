'use strict';
const lerp=(a,b,t)=>a+(b-a)*t,smooth=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt)),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp3=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const ssj=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const GAP=18,LAST=3,XE=67,h1=x=>{const v=Math.sin(x*127.1)*43758.5453;return v-Math.floor(v)},HOLE=[0,1,2,3].map(i=>[i*GAP,(h1(i+3)-.5)*1.6]),TILT=i=>(h1(i+9)-.5)*.22;
const G={act:'title'};const tall=()=>innerHeight>innerWidth;
let said='',later=[];const ask=(t,s=8)=>{say(t);after(s,()=>{if(said===t)say('')})};const after=(s,f)=>later.push({t:s,f});
const say=t=>{if(t===said)return;said=t;const e=$('#t');document.body.classList.toggle('cap',!!t);e.style.opacity=0;setTimeout(()=>{if(said===t){e.textContent=t;e.style.opacity=t?1:0}},500)};
// ---------- a whale swims along a curve it plans a few strokes ahead ----------
const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
class Whale{constructor(i,x,sw){Object.assign(this,{i,sw,h:0,u:1,ph:i*2,siz:1,v:1.5,wait:-1,s:1,spine:new Float32Array(256),fl:[0,0],roll:0,bre:0,tag:[],d:[1,0,0]});this.p=[x,-6,sw*5];this.path=[[x-6,-6.4,sw*5],[x,-6,sw*5]];this.tag=[0,0];this.trail=[];for(let k=0;k<240;k++)this.trail.push([x-k*.1,-6-k*.006,sw*5,0]);this.plan()}
 add(...q){for(const p of q){this.path.push(p.slice(0,3));this.tag.push(p[3]||0)}}
 plan(){const[x,z]=HOLE[this.h],w=this.sw,s=this.s;
  if(this.calm){this.add(...[[x+s*2,-5.0,z+w*2.6],[x+s*9,-5.6,z+w*2.8],[x+s*13,-6.2,z+w*4.6],[x+s*8,-6.4,z+w*7],[x-s*3,-6.2,z+w*7.2],[x-s*12,-6.2,z+w*6],[x-s*12.5,-5.8,z+w*3.6],[x-s*7,-5.2,z+w*2.5]].map(p=>[p[0],p[1]-(this.i===2?2.6:0),p[2]]));return}
  if(this.away){const n=this.path[this.path.length-1][0];if(n<XE+75)this.add([n+9,-3.4,w*2.4],[n+16,-.7,w*2,2],[n+24,-3.8,w*3]);else this.add([n+20,-5,w*4]);return}
  this.add([x-s*13,-6,z+w*3.6],[x-s*8,-4.2,z+w*1.5],[x-s*4,-1.9,z+w*1.05],[x-s*1.2,-.34,z+w*1.05],[x+s*1.0,-.30,z+w*1.05,1],[x+s*4.4,-1.9,z+w*1.05]);
  // at the last opening the sea is free, and they turn round
  if(this.h===LAST&&s>0){this.add([x+9,-4.2,z+w*1.6],[x+15,-4.6,z+w*2.2],[x+18.5,-4.8,z+w*4.2],[x+16.5,-4.8,z+w*6.2]);this.s=-1;return}
  this.add([x+s*8.5,-4.6,z+w*1.3],[x+s*13,-6.4,z+w*2.8],[x+s*13,-6.8,z+w*6.2],[x+s*6,-5.6,z+w*7.4],[x-s*5,-5.3,z+w*7.4],[x-s*13,-6,z+w*6.4])}
 turn(){this.path.length=this.tag.length=Math.min(this.path.length,Math.floor(this.u)+3)}
 goTo(k){const s=Math.sign(k-this.h)||1;this.h=k;this.turn();const[x,z]=HOLE[k],e=this.path[this.path.length-1],w=this.sw;
  if((e[0]-this.p[0])*s<0&&this.d[0]*s<0)this.add([this.p[0]+this.d[0]*5,-6.2,w*(Math.abs(e[2])>4.5?2.2:7)]);
  const a=this.path[this.path.length-1][0],b=x-s*13;if((b-a)*s>9)this.add([(a+b)/2,-4.6,w*5.6+(w>0?.8:0)]);this.s=s;this.plan()}
 leave(){this.away=1;this.turn();this.s=1;const e=this.path[this.path.length-1];if(this.d[0]<0)this.add([this.p[0]-4,-6,this.sw*(Math.abs(e[2])>4.5?2.2:7)]);this.add([HOLE[3][0]+2,-5.2,this.sw*4.6],[XE,-4.4,this.sw*3.4]);this.plan()}
 at(u){const P=this.path,i=clamp(Math.floor(u),0,P.length-2),t=u-i,q=j=>P[clamp(j,0,P.length-1)];return[0,1,2].map(k=>cr(q(i-1)[k],q(i)[k],q(i+1)[k],q(i+2)[k],t))}
 tick(dt){this.swim(dt);this.bend()}
 swim(dt){if(this.u>this.path.length-4)this.plan();
  let c=this.at(this.u),g=0;while(Math.hypot(...c.map((v,k)=>v-this.p[k]))<2.2&&g++<60){const o=Math.floor(this.u);this.u+=.02;if(Math.floor(this.u)>o)this.bre=this.tag[Math.floor(this.u)]||this.bre;c=this.at(this.u)}
  const w=nrm(c.map((v,k)=>v-this.p[k])),od=this.d;this.d=nrm(od.map((v,k)=>smooth(v,w[k],2.4,dt)));const turn=(od[0]*this.d[2]-od[2]*this.d[0])/dt;this.roll=smooth(this.roll,clamp(turn*1.5,-.7,.7),1.2,dt);
  const go=this.away?2.2:this.hurry?(st.xe?4.2:3.3)-.5*this.i:1.5+.1*this.i;this.v=smooth(this.v,go*(1+.12*Math.sin(this.ph)),.8,dt);this.p=this.p.map((v,k)=>v+this.d[k]*this.v*dt);this.ph+=dt*(.75+this.v*.75);
  const a=this.trail[0];if(Math.hypot(this.p[0]-a[0],this.p[1]-a[1],this.p[2]-a[2])>.1){this.trail.unshift([...this.p,this.roll]);if(this.trail.length>250)this.trail.pop()}
  if(this.bre){const y=this.spine[5*4+1];if(y>-.44||(y<this.py&&y>-1.6)){breath(this,this.spine[20],this.spine[22]);this.bre=0}this.py=y}else this.py=-9}
 bend(){
  // the spine: the way the head has gone, plus the beat of the tail
  let T=[[...this.p,this.roll],...this.trail],k=0,acc=0;const N=[];for(let j=0;j<32;j++){const want=j*LEN*this.siz/31;while(k<T.length-2){const l=Math.hypot(T[k+1][0]-T[k][0],T[k+1][1]-T[k][1],T[k+1][2]-T[k][2]);if(acc+l>=want){break}acc+=l;k++}const A=T[k],B=T[k+1],l=Math.hypot(B[0]-A[0],B[1]-A[1],B[2]-A[2])||1e-3,t=Math.min(1,(want-acc)/l);N.push(A.map((v,q)=>v+(B[q]-v)*t))}
  // smooth the joints, then beat
  const M=N.map((p,j)=>[0,1,2,3].map(q=>{let s=0,n=0;for(let e=-3;e<4;e++){const o=N[clamp(j+e,0,31)];if(j+e<0||j+e>31)continue;const w=4-Math.abs(e);s+=o[q]*w;n+=w}return j<3||j>28?lerp(p[q],s/n,.0):s/n}));
  for(let j=0;j<32;j++){const f=j/31,a=M[Math.max(0,j-1)],b=M[Math.min(31,j+1)],B=nrm([0,1,2].map(q=>b[q]-a[q]));let S=nrm(crs(B,[0,1,0]));let U=crs(S,B);if(U[1]<0){S=S.map(v=>-v);U=crs(S,B)}const r=M[j][3],c=Math.cos(r),s=Math.sin(r);const S2=S.map((v,q)=>v*c+U[q]*s),amp=(.035+.62*f**2.4+.05*(1-f)**4)*(.55+.3*this.v),y=amp*Math.sin(this.ph-f*4.2);
   for(let q=0;q<3;q++){this.spine[j*4+q]=M[j][q]+U[q]*y;this.spine[128+j*4+q]=S2[q]}}
  const w2=.10*Math.sin(this.ph*.5+1);this.fl=[-.42+w2+this.roll*.5,-.42+w2-this.roll*.5]}}
// a whale that stands in the opening and lifts its head to breathe
class Head{constructor(i,x,z,yaw,siz,t){Object.assign(this,{i,x,z,yaw,siz,t,spine:new Float32Array(256),fl:[-1.35,-1.35],p:[x,-6,z],v:0,blow:0})}
 tick(dt){this.t+=dt;const T=this.per||11,t=this.t%T,up=ssj(0,2.6,t)*(1-ssj(4.2,6.2,t)),y=lerp(-3.4,1.85*this.siz,up)+.05*Math.sin(st.t*1.7+this.i);if(t>2.0&&t<3.4&&!this.blow&&this.spine[21]>-.25){this.blow=1;puff(this.i,[this.spine[20],this.spine[21]-.6,this.spine[22]]);st.rip=[this.x,this.z,st.t];blow(this.i,.9)}if(t<1)this.blow=0;
  const c=Math.cos(this.yaw),s=Math.sin(this.yaw),U0=[c,0,s],le=1.02+.07*Math.sin(st.t*.8+this.i),ds=LEN*this.siz/31;let b=0,h=y;for(let j=0;j<32;j++){const an=le*Math.exp(-j*ds*.30),B=[-U0[0]*Math.sin(an),-Math.cos(an),-U0[2]*Math.sin(an)],S1=nrm(crs(U0,B));this.spine.set([this.x-U0[0]*b,h,this.z-U0[2]*b,0],j*4);this.spine.set([...S1,0],128+j*4);b+=Math.sin(an)*ds;h-=Math.cos(an)*ds}}}
// a long back resting at the surface, seen from the air
class Back{constructor(i){Object.assign(this,{i,siz:1,spine:new Float32Array(256),fl:[-.7,-.7]})}
 put(x,z){const t=st.t+this.i*2.6,y=-.50+.20*Math.sin(t*1.2);for(let j=0;j<32;j++){const f=j/31;this.spine.set([x-f*LEN,y-.55*(2*f-.75)**2-.5*f*f+.18*f*Math.sin(t*1.9-f*3),z+.25*Math.sin(t*.6-f*3)*f,0],j*4);this.spine.set([0,0,-1,0],128+j*4)}}}
// a whale that swims straight past: for the close look, and for the morning
class Glide{constructor(i,siz,f){Object.assign(this,{i,siz,f,away:1,spine:new Float32Array(256),fl:[-.5,-.5],t:0});this.tick(0)}
 tick(dt){this.t+=dt;const[x,y,z,pitch=0]=this.f(this.t),L=LEN*this.siz,ro=.10*Math.sin(this.t*.5+this.i),S=[0,Math.sin(ro),-Math.cos(ro)];this.p=[x,y,z];this.fl=[-.5+.14*Math.sin(this.t*.8),-.5+.14*Math.sin(this.t*.8)];for(let j=0;j<32;j++){const f=j/31,a=.03+.55*f**2.4;this.spine.set([x-f*L,y-f*L*pitch+a*this.siz*Math.sin(this.t*1.7-f*4.2+this.i*2),z,0],j*4);this.spine.set([...S,0],128+j*4)}}}
// three voices: each whale is known by its breath
const VOICE=[[1,.90],[.8,1.08],[.42,1.36]],blow=(i,v)=>S.hit('breath',VOICE[i][0]*v,VOICE[i][1],1.45);
const puff=(i,p)=>{G.pf=G.pf||[];G.pf[i%3]={p,t:st.t}};
function breath(w,x,z){st.rip=[x,z,st.t];const d=Math.hypot(x-st.eye[0],z-st.eye[2]);blow(w.i,clamp(1.5-d/45,.15,1)*(w.away?.7:1));G.breaths++;w.last=w.away?9:w.h;if(G.on&&G.on.breath)G.on.breath(w)}
// ---------- scenes ----------
const fresh0=()=>{Object.assign(G,{act:'title',on:null,lampTo:0,drag:0,auto:0,way:0,off0:null,pid:null,need:0,stk:0,pa:'',LP:0,dim:0,dawn:.10,far:0,idle:0,back:0,cx:null,lx:null,sv:0,sawK:0,sawTo:0,sawV:0,saw:-1,breaths:0,fadeTo:1,maxLamp:0,shake:0,hold:0,pf:[],slab:null,up:0,goal:null});later=[];
 Object.assign(st,{air:0,sc:1,props:[],lamp:[0,0],LP:0,dawn:.10,xe:0,cut:[-1,0,0,0],skin:0,al:Array(16).fill(0),sl:Array(8).fill(0),sq:Array(8).fill(0),pl:Array(12).fill(0),shoal:[0,0,1,0],rx:999,fov:1,fade:1,tw:1,plS:1,ex:1.25});open_([-3,-3,-3,-3])};
const open_=a=>a.forEach((v,i)=>{st.op[i*4]=v;st.op[i*4+1]=v>0?v*.512:v});
const cutTo=(f,t=.7)=>{G.fadeTo=0;G.fadeV=1/t;after(t+.15,()=>{f();G.fadeTo=1;G.fadeV=.8})};
const under=()=>{Object.assign(st,{air:0,sc:1,props:[],fov:1,ex:1.25,al:Array(16).fill(0),sl:Array(8).fill(0),plS:1,rx:999});S.bed('wind',0,1);S.bed('under',.9,1.5);G.cx=G.lx=null};
const pod=(x,third)=>{const a=new Whale(0,x-7,1),b=new Whale(1,x+3,-1);st.whales=[a,b];if(third){const c=new Whale(2,x-15,-2.1);c.siz=.80;st.whales.push(c)}return st.whales};
function begin(){if(G.act!=='title')return;document.activeElement&&document.activeElement.blur();S.start();$('#title').classList.add('gone');$('#mute').hidden=false;S.bed('under',.9,3);scene.first()}
const scene={
 // 1. one small hole left; saw round it
 first(){G.act='dark';say('Point Barrow, Alaska. October 1988.');after(3.4,()=>say('Roy Ahmaogak, a whaler, finds three gray whales caught in new ice.'));after(7.4,()=>say(''));
  after(5.5,()=>{G.LP=.5;S.hit('clunk',.4)});after(9,()=>{G.saw=0;G.sawK=0;G.act='saw';G.idle=0;G.sv=1;ask('Iñupiat men from the town cut the ice with chainsaws. Drag along the line.',11)});G.on={cut:()=>{after(1.3,()=>{G.LP=1;st.whales.forEach(w=>{w.calm=0;w.turn&&(w.turn(),w.plan())})});after(2.4,()=>say(''));},breath:()=>{if(G.act!=='opened')return;G.act='rise';after(1.4,()=>{G.up=1});after(3.0,()=>cutTo(scene.above,.35))}}},
 // 2. the world above: three heads, one opening, and the cold
 above(){G.act='above';G.up=0;st.air=1;st.sc=1;S.bed('under',0,1);S.bed('wind',.8,1.5);S.bed('pump',0,1);say('');
  st.whales=[new Head(0,2.3,-.1,.75,1,.4),new Head(1,-1.9,.35,.45,1,7.73),new Head(2,.6,.9,.95,.78,4.07)];G.pf=[];
  st.al=[3.6,3.05,-3.3,15, -5.4,3.05,-6.6,9, 14,3,-17,8, -7.5,3.2,8.5,13];
  st.props=[{k:'pole',p:[3.6,0,-3.3]},{k:'pole',p:[-5.4,0,-6.6]},{k:'pole',p:[14,0,-17]},{k:'man',p:[-2.6,0,-3.7],r:[0,-1.2,0]},{k:'point',p:[1.6,0,-3.9],r:[0,-1.9,0]},{k:'man',p:[5.9,0,-2.1],r:[0,2.9,0]},{k:'man',p:[-6.6,0,-4.6],r:[0,-.6,0]},{k:'sled',p:[8.5,0,-7.5],r:[0,.5,0]},{k:'saw',p:[12,0,-14],r:[0,2.2,0]},{k:'man',p:[15.5,0,-14.6],r:[0,3,0]}];
  G.home=tall()?[-1.2,3.1]:[3.0,3.2];G.pump={k:'pump',s:[1.35,1.35,1.35],p:[G.home[0],.05,G.home[1]]};st.props.push(G.pump);iceMap([{x:0,z:0,w:4.1,h:2.1,r:.04},{x:16,z:-16,w:3,h:1.6,r:.1}],[-40,-20,80,40]);
  // one, two, three: each breath nearer than the last
 st.whales.forEach((w,i)=>{w.per=999;w.t=-[3.4,8.4,13.4][i]});after(.6,()=>say('In town they are given Iñupiaq names.'));
 [['Putu. Ice hole.',3.2],['Siku. Ice.',8.2],['Kanik. Snowflake. The smallest.',13.2]].forEach(([t,s],i)=>{after(s,()=>{G.close=i+1;G.ab=0});after(s+1.3,()=>say(t));if(i<2)after(s+4.5,()=>say(''))});after(18.6,()=>say(''));
 after(20.4,()=>cutTo(()=>{G.close=0;G.ab=0;G.freeze=1;st.skin=.25;st.whales.forEach((w,i)=>{w.per=11;w.t=[9.5,5.9,2.2][i];w.blow=1})},.4));after(25,()=>{G.act='pump';G.idle=0;ask('The water freezes again. Drag the pump into the opening.')});G.freeze=G.close=0;
  G.on={pump:()=>{G.act='kept';G.freeze=-1;S.bed('pump',.35,1);say('Two men from Minnesota brought pumps that keep water moving.');after(6.5,()=>say('Open sea is about eight kilometres away.'));after(12,()=>cutTo(scene.second,.8))}}},
 // 3. the next opening, and the light
 second(){under();S.bed('pump',.35,1);G.act='saw';G.dawn=.12;st.whales=pod(0,1);open_([4.1,-3,-3,-3]);G.LP=1;G.lampTo=0;st.lamp=[0,0];G.maxLamp=1;G.saw=1;G.sawK=G.sawTo=.46;G.sv=1;G.idle=0;for(let i=0;i<200;i++)st.whales.forEach(w=>w.tick(1/30));later=later.filter(l=>l.keep);ask('So they cut another, twenty steps on. Finish the line.');
  G.on={cut:()=>{after(1.6,()=>{G.act='lead';G.idle=0;G.sv=0;ask('Now bring the light. Drag it to the new opening.')})},breath:w=>{if(G.act==='lead'&&Math.abs(w.spine[20]-HOLE[1][0])<6){G.act='came';say('');after(3.2,()=>cutTo(scene.eye,.5))}}}},
 // the smallest one, close enough to see the opening in its eye
 eye(){G.act='eye';G.et=0;G.LP=1;st.fov=.66;const z=HOLE[1][1]-1.5;st.whales=[new Glide(2,.8,t=>[13.4+1.05*t,-1.95+.10*t,z,.12])];after(6.6,()=>cutTo(scene.map,.6))},
 // 4. from the air: the road of openings
 map(){G.act='mapin';st.air=1;Object.assign(st,{sc:2,props:[],tw:.55,ex:1.7,skin:0,plS:5.5,rx:335,rH:10,shoal:[196,-26,46,0],whales:[]});S.bed('pump',0,1);S.bed('under',0,1);S.bed('wind',.4,2);S.bed('saw',.16,1.5);S.music(0);G.pf=[];G.mt=0;G.mOn=1;
  G.M={h:[],k:3,wh:[{s:26,t:.6},{s:24,t:1.8},{s:22,t:3}],bad:0,quiet:0};for(let i=0;i<27;i++)G.M.h.push({x:-152+i*9.2,z:3*Math.sin(i*.45)+.9*(h1(i+2)-.5),k:i<2?1:0,at:i<2?0:.3+6.4*Math.pow((i-1)/25,.8),r:.1*Math.sin(i*2.1)});G.goal=null;
  st.sl=[352,19,-61,15, 0,0,0,0];st.sq=[...nrm([-60,-17,3]),.90,0,0,0,1];
  after(1,()=>say('Opening by opening, toward the sea.'));after(6,()=>say(''));after(8.6,()=>S.bed('saw',0,1));
 // three breaths, again three, and then two
 for(const[t,i]of[[11,0],[13,1],[15,2],[18,0],[20,1],[22,2],[25.2,0],[27.2,1]])after(t,()=>{const h=G.M.h[26-i*2];puff(i,[h.x,.5,h.z]);blow(i,.62)});after(28.4,()=>S.bed('wind',.75,2));
 after(32.4,()=>say('By 21 October, Kanik was gone.'));after(35,()=>S.music(.55));after(36,()=>{S.bed('wind',.55,2);G.M.k=2;say('')});after(39.2,()=>{G.act='map';G.idle=0;ask('The open sea is past the ice ridge. Draw the road to the light.')});
  G.on={shoal:()=>{G.act='refuse';say('Too shallow. The whales would not cross.');after(3.2,()=>{G.M.h=G.M.h.filter(h=>!h.bad);G.act='map';G.idle=0;G.goal=null;G.drag=0});after(4.2,()=>{if(G.act==='map')ask('Go around the shallow water.',5)})},there:()=>{G.act='mapend';say('By 22 October there were fifty-five openings.');after(6,()=>cutTo(scene.ship,.9))}}},
 // 5. the icebreaker
 ship(){G.act='shipin';Object.assign(st,{air:1,sc:3,rx:0,rH:9,tw:.6,ex:1.25,whales:[],plS:1,shoal:[0,0,1,0],fov:.98,al:Array(16).fill(0)});G.sx=92;G.sv0=0;G.face=0;G.sl=[];G.hold=0;G.min=92;G.pf=[];S.bed('wind',.5,1);S.bed('engine',.7,2);S.music(.35);
  G.pr0=[{k:'man',p:[-33.6,.2,6.4],r:[0,.35,0]},{k:'point',p:[-35.4,.2,8.4],r:[0,.45,0]},{k:'sled',p:[-33,.2,13.5],r:[0,-.4,0]}];
  say('25 October. A ridge of ice as high as a house.');after(6.5,()=>{G.act='ship';G.idle=0;ask('The Soviet Union sent two ships. Hold to push.')});G.on={through:()=>{G.act='shipend';say('');after(5,()=>cutTo(scene.last,.5))}}},
 // 6. the last opening
 last(){under();S.bed('engine',0,1);S.music(0);S.bed('pump',.35,1);st.xe=1;st.tw=1;open_([4.1,4.1,4.1,4.1]);st.whales=pod(36,0);st.whales.forEach(w=>{w.h=2;w.path.length=w.tag.length=2;w.plan()});G.act='lead';G.LP=1;G.lampTo=36;st.lamp=[36,HOLE[2][1]];G.maxLamp=3;G.dawn=null;G.far=0;G.sv=0;G.idle=0;for(let i=0;i<150;i++)st.whales.forEach(w=>w.tick(1/30));later=later.filter(l=>l.keep);ask('27 October. One last opening, and then the sea.',7);
  G.on={breath:w=>{if(w.h===3&&G.act==='lead'&&Math.abs(w.spine[20]-HOLE[3][0])<6){G.act='stay';say('');}else if(G.act==='stay'&&w.d[0]<0){G.act='choose';G.idle=0;say('');$('#off').hidden=false}}}},
 // the last opening has no edges
 edge(){G.act='edge';G.et=0;G.LP=0;G.dawn=null;st.LP=0;st.dawn=.42;st.fov=1.12;fresh=1;S.bed('under',.7,2);st.whales=[new Glide(0,1,t=>[42.5+2.75*t,-3.3-.3*Math.sin(t*.3),.5]),new Glide(1,.96,t=>[35+2.9*t+.012*t*t,-2.7,-3.4])];say('28 October, 8:45 in the morning.');after(5,()=>say(''));after(3.4,()=>blow(0,.35));after(8,()=>blow(1,.25));after(21.5,()=>{blow(0,.7);cutTo(scene.dawn,.7)})},
 // 7. morning, from above
 dawn(){G.act='dawn';st.air=1;Object.assign(st,{sc:2,props:[],ex:.92,dawn:.62,tw:.5,skin:0,plS:4.6,rx:335,rH:10,shoal:[0,0,1,0],whales:[new Back(0),new Back(1)],sl:Array(8).fill(0)});G.dawn=.62;S.bed('under',0,2);S.bed('wind',.5,2);S.music(.8,102);G.pf=[];const h=G.M?G.M.h:[];G.M={h,k:2,wh:[{s:0,t:0},{s:0,t:1.6}],out:1,x:334};if(!h.length)for(let i=0;i<27;i++)h.push({x:-152+i*9.2,z:0,k:1,r:0});G.t0=st.t;
  say('');after(4,()=>say('They were last seen heading toward open water.'));after(21,()=>{say('');G.act='end';$('#end').hidden=false;$('#end').style.opacity=0;after(.1,()=>$('#end').style.opacity=1)})}};
function off(){if(G.act!=='choose')return;G.act='gone';$('#off').hidden=true;$('#off').classList.remove('show');G.drag=0;G.dim=0;say('');S.hit('clunk',.6,.9);G.LP=0;S.bed('pump',0,3);G.dawn=.012;after(3.9,()=>blow(0,.85));after(7.6,()=>blow(1,.7));
 after(2.2,()=>say('Nightfall. Every light and every pump is switched off.'));after(8.6,()=>say(''));after(10.4,()=>cutTo(scene.edge,1))}
// ---------- the saw ----------
const PER=(i,k)=>{const h=[4.1,2.1],L=4*(h[0]+h[1]);let d=((k%1)+1)%1*L,q;if(d<2*h[0])q=[-h[0]+d,-h[1]];else if((d-=2*h[0])<2*h[1])q=[h[0],-h[1]+d];else if((d-=2*h[1])<2*h[0])q=[h[0]-d,h[1]];else q=[-h[0],h[1]-(d-2*h[0])];const a=TILT(i),n=1+a*a;return[HOLE[i][0]+(q[0]-q[1]*a)/n,HOLE[i][1]+(q[1]+q[0]*a)/n]};
const onScreen=p=>{const C=cam(),d=p.map((v,i)=>v-C.eye[i]),z=d.reduce((s,v,i)=>s+v*C.cz[i],0),as=innerWidth/innerHeight;return[(d.reduce((s,v,i)=>s+v*C.cx[i],0)/z/C.tanF/as+1)/2*innerWidth,(1-d.reduce((s,v,i)=>s+v*C.cy[i],0)/z/C.tanF)/2*innerHeight]};
function sawAim(x,y){let b=1e9,bk=G.sawK;for(let j=0;j<=26;j++){const k=G.sawK+j*.01;if(k>1.001)break;const p=PER(G.saw,Math.min(k,.9999)),s=onScreen([p[0],-.6,p[1]]),d=Math.hypot(s[0]-x,s[1]-y);if(d<b){b=d;bk=k}}if(b<90)G.sawTo=Math.max(G.sawTo,bk)}
function sawTick(dt){if(G.saw<0){st.cut[0]=-1;return}if(G.auto)G.sawTo=1;const v=clamp((G.sawTo-G.sawK)*6,0,.15);G.sawV=smooth(G.sawV,v>.004?1:0,5,dt);G.sawK=Math.min(1,G.sawK+v*dt);if(G.sawK>.90&&v>.01)G.sawTo=1;S.bed('saw',G.sawV>.05?.10+.30*G.sawV:.05,.3);st.cut=[G.saw,G.sawK,G.act==='saw'?1:st.cut[2],G.sawV*(.8+.4*Math.random())];
 if(G.sawK>=.999&&G.act==='saw'){G.act='opened';const i=G.saw;G.saw=-1;st.cut=[-1,0,0,0];S.bed('saw',0,.3);S.hit('clunk',.9,.7);S.hit('ram',.16,1.7);st.op[i*4]=4.1;st.op[i*4+1]=2.1;G.slab={k:'slab',p:[HOLE[i][0],-.32,HOLE[i][1]],s:[4.0,.34,2.0],r:[0,-TILT(i),0],t:0,z:HOLE[i][1]};st.props=[G.slab];st.rip=[HOLE[i][0],HOLE[i][1],st.t];if(G.on.cut)G.on.cut()}}
function slabTick(dt){const b=G.slab;if(!b)return;b.t+=dt;const t=b.t,k=ssj(.4,5,t);b.p=[b.p[0],-.32-2.1*ssj(.2,2.4,t)+.75*ssj(3.2,6.5,t),b.z-7.2*k];b.r=[.34*Math.sin(Math.min(t,5)/5*Math.PI),b.r[1],.05*Math.sin(t*1.3)];if(t>40){st.props=[];G.slab=null}}
// ---------- scenes seen from under the ice ----------
function tickEye(dt){G.et+=dt;st.ex=1.75;const t=G.et,s=st.t,T=tall(),w=st.whales[0];w.tick(dt);st.lamp=[18,HOLE[1][1]-.6];st.LP=smooth(st.LP,2.6*(1+.03*Math.sin(s*23)),6,dt);
 // the lamp side of its head; the camera drifts back slower than the whale swims, so the eye passes
 const k=w.siz,ex=w.spine[0]-1.86*k,ey=w.spine[1]-.20*k,ez=w.spine[2]+.62*k,g=ssj(0,6.5,t);st.eye=[ex+lerp(1.15,-.55,g),ey-.10+.02*Math.sin(s*1.1),ez+(T?2.1:1.65)];st.to=[ex+lerp(.35,-.18,g),ey-.03,ez];st.roll=.03}
function tickEdge(dt){G.et+=dt;const t=G.et,s=st.t,T=tall(),go=ssj(4.5,15.5,t),x=lerp(54.4,83,go);st.LP=0;st.dawn=lerp(.42,.62,go);st.ex=1.25+.5*go;for(const w of st.whales)w.tick(dt);st.eye=[x,(T?lerp(-7.2,-13.2,go):-7.2)+.12*Math.sin(s*.4),lerp(HOLE[3][1],T?-1.45:-.6,go)];const lean=.30*Math.sin(Math.PI*go);st.to=[x-.02-lean*.25,st.eye[1]+1,st.eye[2]];st.roll=.01*Math.sin(s*.23)}
function tickUnder(dt){if(G.act==='eye')return tickEye(dt);if(G.act==='edge')return tickEdge(dt);const L=st.lamp;sawTick(dt);slabTick(dt);
 const k=clamp(Math.round(L[0]/GAP),0,LAST),v=clamp((G.lampTo-L[0])*3,-6,6);L[0]+=v*dt;const f=L[0]/GAP,i=Math.min(LAST-1,Math.floor(f));L[1]=lerp(HOLE[i][1],HOLE[i+1][1],clamp(f-i,0,1))-.6;
 if(!G.drag)G.lampTo=smooth(G.lampTo,HOLE[clamp(Math.round(G.lampTo/GAP),0,LAST)][0],2,dt);if(!G.drag&&G.dim)G.dim=Math.max(0,G.dim-dt*2);
 const tg=G.LP*(1-G.dim)*(1+.03*Math.sin(st.t*23)*Math.sin(st.t*7.3));st.LP=smooth(st.LP,tg*2.6,G.LP?7:5,dt);st.dawn=smooth(st.dawn,G.dawn!=null?G.dawn:.16+.10*ssj(30,54,L[0]),G.dawn>.13?.16:.9,dt);
 for(const w of st.whales){if(!w.away&&!w.calm&&G.LP&&Math.abs(L[0]-HOLE[k][0])<3.5&&st.op[k*4]>3){if(k!==w.h){if(w.want!==k){w.want=k;w.wait=1.1+w.i*2.4}w.wait-=dt;if(w.wait<=0){w.want=-1;w.hurry=1;w.goTo(k)}}else w.want=-1}if(w.last===w.h)w.hurry=0;w.tick(dt)}
 const T=tall(),s=st.t;let cx=L[0]-(T?9:10.6),lx=L[0]+(T?5:7.5);G.cx=smooth(G.cx==null?cx:G.cx,cx,.55,dt);G.lx=smooth(G.lx==null?lx:G.lx,lx,.6,dt);
 let e=[G.cx+.25*Math.sin(s*.21),-4.3+.22*Math.sin(s*.33)-1.7*G.far,(T?13:11)+.3*Math.sin(s*.17)],to=[G.lx,-1.9+.12*Math.sin(s*.27+1)+(T?-.3:0)-.1*G.far,-.3];
 // closer and steeper while the saw is working
 G.svk=smooth(G.svk||0,G.sv,.9,dt);if(G.svk>.001){const q=G.sawAt??0;const hx=HOLE[q][0],h=ssj(0,1,G.svk);e=lerp3(e,[hx-(T?3.5:4.6)+.2*Math.sin(s*.21),-6.0+.15*Math.sin(s*.33),T?10.5:7.4],h);to=lerp3(to,[hx+.4,-.9,.2],h)}
 if(G.saw>=0)G.sawAt=G.saw;if(G.up){G.upk=(G.upk||0)+dt;const h=ssj(0,2.0,G.upk);e=lerp3(e,[-1.2,-.5,1.1],h);to=lerp3(to,[1.5,4,-2.0],h);st.fade=1+4*ssj(1,1.9,G.upk)}else G.upk=0;
 G.stk=smooth(G.stk,G.act==='stay'||G.act==='choose'||G.act==='gone'?1:0,.55,dt);if(G.stk>.002){const h=ssj(0,1,G.stk);e=lerp3(e,[(T?42:39)+.2*Math.sin(s*.21),-5+.15*Math.sin(s*.33),T?17:12],h);to=lerp3(to,[T?55:57.5,-2.6,0],h)}
 let need=0;if(!G.up)for(const w of st.whales)for(let j=0;j<32;j+=2){const a=w.spine[j*4]-e[0],b=w.spine[j*4+1]-e[1],q=3-Math.hypot(a,b),z=w.spine[j*4+2];if(q>0)need=Math.max(need,z+Math.sqrt(9-(3-q)**2)-e[2])}G.back=smooth(G.back,need,need>G.back?4:.5,dt);e[2]+=G.back;st.eye=e;st.to=to;st.roll=.018*Math.sin(s*.23);
 if(G.act==='saw'&&G.idle>7&&G.sawV<.05&&!said)say('Drag along the line to cut.');if(G.act==='lead'&&G.idle>10&&!said&&Math.abs(L[0]-HOLE[G.maxLamp][0])>4)say('Drag the light to the next opening.');if(G.act==='choose'){if(G.idle>9&&!said){say('They came back. Is the light holding them here?');after(6,()=>{if(G.act==='choose')say('Take it away. Drag the light down.')})};if(G.idle>17)$('#off').classList.add('show')}}
// ---------- above, close ----------
function tickAbove(dt){const s=st.t,T=tall();st.dawn=0;st.whales.forEach(w=>w.tick(dt));if(G.freeze>0)st.skin=Math.min(1.35,st.skin+dt*.16);if(G.freeze<0)st.skin=Math.max(0,st.skin-dt*.42);G.ab=(G.ab||0)+dt;if(st.sc===1&&G.act==='above'&&G.abOn!==1){G.ab=0;G.abOn=1}
 // the people shift their weight and turn to whichever whale is up
 {let up=null;for(const w of st.whales)if(w.spine[1]>.4&&(!up||w.spine[1]>up.spine[1]))up=w;st.props.forEach((q,i)=>{if((q.k!=='man'&&q.k!=='point')||q.p[0]>9)return;q.o=q.o||[...q.p];q.y0=q.y0??q.r[1];const a=up?-Math.atan2(up.z-q.o[2],up.x-q.o[0]):q.y0,d=Math.atan2(Math.sin(a-q.r[1]),Math.cos(a-q.r[1]));q.vy=smooth(q.vy||0,clamp(d*.7,-.6,.6),1.6,dt);q.r[1]+=q.vy*dt;q.r[2]=.035*Math.sin(s*.55+i*2.1)+.012*Math.sin(s*1.3+i);q.p[0]=q.o[0]+.06*Math.sin(s*.55+i*2.1);q.p[2]=q.o[2]+.05*Math.sin(s*.37+i)})}
 const k=ssj(0,30,G.ab);st.eye=[lerp(-6.4,-4.6,k)+.03*Math.sin(s*1.1),lerp(1.7,2.5,k)+.02*Math.sin(s*1.7),(T?9.4:6.6)+.03*Math.sin(s*.9)];st.to=[lerp(.4,.8,k),T?.6:.55,-1.0];st.fov=.94;G.pump.p[1]=G.close&&T?-9:G.act==='above'?.05:G.pump.p[1];if(G.close){const i=G.close-1,w=st.whales[i],q=G.ab/6,d=[6.4,5.0,3.7][i]*(T?1.2:1);st.fov=.72;st.eye=[w.x-.52*d+.35*q+.02*Math.sin(s*1.1),1.05+.1*q+.015*Math.sin(s*1.7),w.z+.86*d];st.to=[w.x+(T?-.22:.35)+.1*q,.80*w.siz+(i===2?-.12*ssj(4,7,G.ab):0),w.z];if(i===2){const g=ssj(5.2,8,G.ab);st.to[1]-=.75*g}}st.roll=.006*Math.sin(s*.5);st.al[3]=15*(1+.04*Math.sin(s*19)*Math.sin(s*5.1));
 if(G.act==='kept'){for(const[i,m]of[[0,3.2],[2,1.2]])G.pump.p[i]=smooth(G.pump.p[i],clamp(G.pump.p[i],-m,m),2,dt);G.pump.p[1]=-.22+.03*Math.sin(s*2.2);if(s-st.rip[2]>1.1)st.rip=[G.pump.p[0],G.pump.p[2],s]}if(G.act==='pump'){if(G.auto){const t=[1.6,1.2];G.pump.p[0]=smooth(G.pump.p[0],t[0],2,dt);G.pump.p[2]=smooth(G.pump.p[2],t[1],2,dt)}const[x,,z]=G.pump.p;if(Math.abs(x)<4.4&&Math.abs(z)<2.5&&(!G.drag||G.auto)){G.drag=0;S.hit('clunk',.5,.8);st.rip=[x,z,s];G.on.pump()}else{if(!G.drag){G.pump.p[0]=smooth(G.pump.p[0],G.home[0],3,dt);G.pump.p[2]=smooth(G.pump.p[2],G.home[1],3,dt)}G.pump.p[1]=G.drag?.25:smooth(G.pump.p[1],.05,8,dt)}if(G.idle>9&&!said)say('Drag the pump into the opening.')}}
// ---------- above, from the air ----------
const shallow=(x,z)=>((x-196)/46)**2+((z+26)/40)**2<.92,GOAL=[318,-62];
const dist2=(g,l)=>Math.hypot(g[0]-l.x,g[1]-l.z);const winMap=[-170,-160,660,320];
function tickMap(dt){const M=G.M,s=st.t,T=tall(),dawn=G.act==='dawn'||G.act==='end';st.dawn=dawn?.62:0;
 if(G.act==='map'){if(G.auto&&!G.goal){const l=M.h[M.h.length-1];G.goal=l.x<150?[158,34]:l.x<240?[250,30]:GOAL}
  G.put=(G.put||0)-dt;const l=M.h[M.h.length-1];if(G.goal&&G.put<=0&&(G.drag||G.auto)){let g=[Math.min(G.goal[0],GOAL[0]),G.goal[1]];const n=M.h.length,back=n>27&&M.h[n-2];if(back&&Math.hypot(g[0]-back.x,g[1]-back.z)<Math.hypot(g[0]-l.x,g[1]-l.z)-2&&dist2(g,l)>7){M.h.pop();G.put=.06;S.hit('clunk',.07,1.7)}else{if(Math.hypot(g[0]-GOAL[0],g[1]-GOAL[1])<30)g=GOAL;const dx=g[0]-l.x,dz=g[1]-l.z,d=Math.hypot(dx,dz);if(d>9.2){const x=l.x+dx/d*9.2,z=l.z+dz/d*9.2,bad=shallow(x,z);M.h.push({x,z,k:0,r:Math.atan2(dz,dx),bad});G.put=.11;S.hit('clunk',.12,1.3+Math.random()*.3);if(said)say('');if(bad){M.bad++;G.on.shoal()}else if(Math.hypot(x-GOAL[0],z-GOAL[1])<13){G.on.there()}}else if(G.auto)G.goal=null}}
  if(G.idle>9&&!said)say(M.bad?'Go around the shallow water.':'Drag from the last opening toward the light.')}
 // the shallow shows itself as the road comes near, so there is time to turn
 if(!dawn){const l=M.h[M.h.length-1],r=Math.hypot((l.x-196)/46,(l.z+26)/40),w=G.act==='refuse'?1:Math.max(M.bad?.45:0,ssj(2.5,1.15,r)*.8);st.shoal[3]=smooth(st.shoal[3],w,1.6,dt)}const lit=dawn?0:1;if(G.act==='mapin')for(const h of M.h)if(h.at&&G.mt>h.at){h.at=0;h.on=1;h.i=G.di=(G.di||0)+1;puff(G.di,[h.x,-1.2,h.z]);S.hit('clunk',.10,1.2+Math.random()*.4)}for(const h of M.h)if(!h.at)h.k=clamp(h.k+(h.bad&&G.act==='refuse'?-dt*.4:dt*2.2),0,1);
 const list=M.h.filter(h=>h.k>.02).map(h=>({x:h.x,z:h.z,w:3.4*h.k*(.86+.24*h1(h.x*.37)),h:1.9*h.k*(.86+.28*h1(h.x*.71)),r:h.r+.32*(h1(h.x*.53)-.5),lit:lit*h.k*(.75+.25*Math.sin(h.x*7))}));if(M.out)for(let i=0;i<9;i++)list.push({x:320+i*20,z:-62+8*(h1(i+.3)-.5),w:13,h:7+h1(i+5)*5+i,r:(h1(i+9)-.5)*.5,lit:0});iceMap(list,winMap);
 // breath: the only sign of them from up here
 const end=M.h.reduce((n,h,i)=>h.bad?n:i,0);if(G.act!=='mapin')M.wh.forEach((w,i)=>{if(i>=M.k)return;if(M.out)M.x+=dt*1.5/M.k;else if(G.act!=='mapin')w.s=Math.min(end-i*1.6,w.s+dt*(G.act==='mapend'?6:2));w.t-=dt;if(w.t<=0){w.t=M.out?5.2:3.6;const h=M.out?{x:M.x-i*9,z:-62+i*4}:M.h[Math.max(0,Math.round(w.s))];puff(i,[h.x,.5,h.z]);blow(i,dawn?.3:.15)}});
 const u=dawn?ssj(5.5,21,s-G.t0):0;if(dawn){st.whales.forEach((w,i)=>w.put(M.x-i*9+5,-62+i*4));st.eye=[lerp(304,T?-150:-105,u),lerp(7.5,T?310:215,u*u*.6+u*.4),lerp(-49,0,u)];st.to=[lerp(341,T?235:262,u),lerp(2,0,u),lerp(-62,-14,u)]}else{G.mt=(G.mt||0)+dt;if(G.act==='mapin'&&!G.mOn){G.mt=0;G.mOn=1}const t=G.mt,k=G.act==='mapin'?ssj(33.5,39,t):1,f=ssj(.4,10,t)*.62+.38*clamp((t-.4)/9.6,0,1),e=ssj(28.2,31.5,t);
  // low along the road while it is being cut, then still above three openings, then up
  const X=lerp(-149,T?60:63,f),a=ssj(0,4,t),b=ssj(7,10.4,t),lo=[X-lerp(lerp(1.5,17,a),9,b)-15*e,lerp(lerp(17,15,a),T?52:25,b)-4*e,lerp(lerp(1,8,a),T?13:16,b)-4*e],lt=[X+lerp(lerp(0,13,a),7,b)-20*e,0,lerp(0,-1.5,b)];
  st.eye=lerp3(lo,[T?-95:-70,T?235:172,T?-10:-6],k);st.to=lerp3(lt,[T?165:178,0,T?-14:-12],k);st.plS=lerp(2.6,5.5,k)}st.fov=T&&!dawn?.92:1;st.eye[0]+=(st.eye[1]>60?1.2:.2)*Math.sin(s*.13);st.roll=.006*Math.sin(s*.2)}
// ---------- the icebreaker ----------
const FACE=[9.5,1,-8];
function tickShip(dt){const s=st.t,T=tall();st.dawn=0;const push=G.act==='ship'&&(G.hold||G.auto)&&!(G.rec>0)&&!G.need;if(G.rec>0)G.rec-=dt;
 const want=G.act==='shipin'?-3.2:G.act==='shipend'?(G.sx>-17?-3.4:0):G.rec>0?3.4:push?-8.5:0;G.sv0=smooth(G.sv0,want,G.rec>0?2.2:G.act==='shipend'?.6:.75,dt);G.sx+=G.sv0*dt;if(G.act==='shipin'&&G.sx<46)G.sx=46;
 if(G.act==='ship'&&G.sx<FACE[G.face]&&G.sv0<-1){G.face++;G.shake=1;G.hitT=st.t;S.hit('ram',1,.86+.07*G.face);G.sv0=1;G.rec=1.3;G.need=1;const f=G.face;after(2.2,()=>{if(G.act==='ship'&&G.face===f)ask(G.need?'Let go. Then hold again.':f===1?'Hold again.':'Once more.',5)});for(let i=0;i<34;i++)G.sl.push({k:'chip',p:[FACE[G.face-1]-2-Math.random()*4,.5+Math.random()*3,(Math.random()-.5)*20],v:[-5-Math.random()*9,5+Math.random()*9,(Math.random()-.5)*11],r:[Math.random()*3,Math.random()*3,0],w:[Math.random()*7-3.5,0,Math.random()*7-3.5],s:Array(3).fill(.10+.32*Math.random()**2)});for(let i=0;i<15;i++)G.sl.push({k:'slab'+i%4,p:[FACE[G.face-1]-1-Math.random()*5,1+Math.random()*3,(Math.random()-.5)*21],v:[-3.4-Math.random()*4.6,4.5+Math.random()*6.5,(Math.random()-.5)*7],r:[Math.random()*3,Math.random()*3,Math.random()*3],w:[(Math.random()-.5)*2.6,(Math.random()-.5)*2,(Math.random()-.5)*2.6],s:(q=>[q,.30+Math.random()*.35,q*(.7+.4*Math.random())])(1+2*Math.random()**1.5)});puffs();if(G.face>=3){G.rec=0;G.on.through()}else say('')}
 function puffs(){for(let i=0;i<3;i++)puff(i,[FACE[G.face-1]-3,1.5,(i-1)*7]);st.plS=3.2}
 S.bed('engine',push?1:.45,.8);G.min=Math.min(G.min,G.sx-1.5);G.shake=smooth(G.shake,0,1.3,dt);G.bk=smooth(G.bk||0,G.face*.22,1.4,dt);if(G.hold||G.auto)G.idle=0;
 for(const b of G.sl){if(b.rest)continue;b.v[1]-=9.8*dt;for(let i=0;i<3;i++){b.p[i]+=b.v[i]*dt;b.r[i]+=b.w[i]*dt}if(b.p[1]<.05&&b.v[1]<0){b.p[1]=.05;b.v=b.v.map((v,i)=>i===1?-v*.22:v*.55);b.w=b.w.map(v=>v*.4);for(const i of[0,2])b.r[i]=lerp(b.r[i],Math.round(b.r[i]/Math.PI)*Math.PI+(h1(b.s[0]*9+i)-.5)*.5,.5);if(Math.abs(b.v[1])<.6)b.rest=1}}
 iceMap([{x:G.min+150,z:0,w:150,h:12.5,r:0,lit:0}],[-80,-40,160,80]);
 // the bow rides up on the ridge, then the weight comes down
 const ht=s-(G.hitT||-99),ride=ssj(9,0,G.sx-(FACE[Math.min(G.face,2)]))*(G.act==='ship'?1:0)*(G.rec>0?0:1);G.lift=smooth(G.lift||0,ride,G.rec>0?14:3,dt);
 st.props=[{k:'ship',p:[G.sx,.25*Math.sin(s*.7)+1.1*G.lift-.7*Math.exp(-ht*1.6)*Math.sin(ht*4),0],r:[0,0,.012*Math.sin(s*.6)-.045*G.lift+.035*Math.exp(-ht*1.4)*Math.sin(ht*4)]},...G.pr0.map((q,i)=>i>1?q:({...q,p:[q.p[0]-(G.bk||0)*(1+.3*i),q.p[1],q.p[2]],r:[0,q.r[1],.02*Math.sin(s*.8+i*2)+.16*G.shake]})),...G.sl.map(b=>({k:b.k,p:b.p,s:b.s,r:b.r}))];
 const a=.10*Math.sin(s*.4),b=.12*Math.sin(s*.31+2);st.al=[G.sx+12,24,0,150,G.sx+34,33,0,260,G.sx+80,26,0,160,-33,1.2,12.4,2.2];st.sl=[G.sx+36,30.5,-9,10.5,-47,6,27,9];const d1=[-14-G.sx-36,-30,-3+22*a],d2=[G.sx-3+7*Math.sin(s*.45)+47,8+3.5*Math.sin(s*.62+1)-6,-27];st.sq=[...nrm(d1),.985,...nrm(d2),.962];
 const q=G.shake*.16;st.eye=[(T?-50:-44)+q*Math.sin(s*47),2.5+q*Math.sin(s*39),(T?13:14.5)+q*Math.cos(s*43)];st.to=[-6,T?7:6.4,T?1:.5];if(G.act==='shipend'){G.se=(G.se||0)+dt;const h=ssj(.8,6.5,G.se);st.eye=lerp3(st.eye,[T?-58:-50,T?19:14,T?24:27],h);st.to=lerp3(st.to,[8,1,T?-1:2],h)}else G.se=0;st.roll=.012*G.shake*Math.sin(s*31);if(G.act==='ship'&&G.idle>8&&!said)say('Hold to push the ship forward.')}
// ---------- clock ----------
const fresh1=()=>{if(G.act!==G.pa){G.pa=G.act;G.hold=G.way=G.auto=0;G.drag=G.act==='map'&&G.pid!=null?1:0}};
function tick(dt){dt=Math.min(dt,.05);fresh1();st.t+=dt;G.idle+=dt;for(const l of later.slice())if((l.t-=dt)<=0){const i=later.indexOf(l);if(i<0)continue;later.splice(i,1);l.f()}fresh1();
 if(!G.up)st.fade=st.fade>1.01?smooth(st.fade,G.fadeTo,6,dt):clamp(st.fade+Math.sign(G.fadeTo-st.fade)*(G.fadeV||1)*dt,Math.min(G.fadeTo,st.fade),Math.max(G.fadeTo,st.fade));
 if(!st.air)tickUnder(dt);else if(st.sc===1)tickAbove(dt);else if(st.sc===2)tickMap(dt);else tickShip(dt);
 // the lens: what is sharp, and how soft the rest is
 {const T=st.air?(st.sc===1?(G.close?[[7.2,5.8,4.4][G.close-1]*(tall()?1.2:1)*.97,6]:[8.4,2.2]):st.sc===2?[60,0]:G.act==='shipin'&&G.sx>62?[11,3.2]:G.act==='shipend'?[52,1.1]:[40,1.6]):G.svk>.5?[10,1.6]:G.stk>.4?[17,1.7]:[15,1.35],L=st.lens;if(G.lsc!==st.sc+st.air*4+(G.close||0)*9+(G.act==='edge')*99+(G.act==='eye')*50){G.lsc=st.sc+st.air*4+(G.close||0)*9+(G.act==='edge')*99+(G.act==='eye')*50;fresh=1;L[0]=T[0];L[1]=T[1]}else if(G.act==='eye'){L[0]=tall()?2.1:1.7;L[1]=5}else{L[0]=smooth(L[0],T[0],1.4,dt);L[1]=smooth(L[1],T[1],1.4,dt)}}
 (G.pf||[]).forEach((p,i)=>{if(p)st.pl.splice(i*4,4,...p.p,Math.max(.001,st.t-p.t))});if(!G.pf||!G.pf.length)st.pl.fill(0)}
// ---------- hands ----------
const rayAt=e=>{const C=cam(),as=innerWidth/innerHeight,x=(e.clientX/innerWidth*2-1)*as*C.tanF,y=(1-e.clientY/innerHeight*2)*C.tanF;return[C.eye,C.cz.map((v,i)=>v+C.cx[i]*x+C.cy[i]*y)]};
const aim=e=>{const[o,d]=rayAt(e);if(d[1]<.05)d[1]=.05;const X=o[0]+d[0]*(-.4-o[1])/d[1],r=Math.atan2(d[0],-d[2]);return Math.min(o[0]+Math.tan(clamp(r,-1.45,1.45))*o[2],X+30)};
const ground=e=>{const[o,d]=rayAt(e);if(d[1]>-.02)d[1]=-.02;const t=-o[1]/d[1];return[o[0]+d[0]*t,o[2]+d[2]*t]};
const LIVE=['saw','lead','stay','choose','pump','map','ship'];
cv.addEventListener('pointerdown',e=>{if(!LIVE.includes(G.act)||(G.drag&&G.pid!==e.pointerId))return;G.pid=e.pointerId;try{cv.setPointerCapture(e.pointerId)}catch{}G.drag=1;G.idle=0;G.x0=e.clientX;G.y0=e.clientY;G.way=0;if(G.act==='saw')sawAim(e.clientX,e.clientY);else if(G.act==='ship'){G.hold=1;G.need=0;if(said)say('')}else if(G.act==='pump'){const g=ground(e);G.off0=[G.pump.p[0]-g[0],G.pump.p[2]-g[1]];const p=onScreen([G.pump.p[0],.3,G.pump.p[2]]);if(Math.hypot(p[0]-e.clientX,p[1]-e.clientY)>130)G.drag=0}else if(G.act==='map')G.goal=ground(e);else G.off0=G.lampTo-aim(e)});
cv.addEventListener('pointermove',e=>{if(!G.drag||e.pointerId!==G.pid)return;G.idle=0;if(G.act==='saw'){sawAim(e.clientX,e.clientY);return}if(G.act==='map'){G.goal=ground(e);return}if(G.act==='pump'){const g=ground(e);G.pump.p[0]=clamp(g[0]+G.off0[0],-6,6);G.pump.p[2]=clamp(g[1]+G.off0[1],-2.4,5);return}if(!['lead','stay','choose'].includes(G.act))return;
 const dx=Math.abs(e.clientX-G.x0),dy=e.clientY-G.y0;if(!G.way&&Math.max(dx,Math.abs(dy))>8)G.way=G.act==='choose'&&dy>dx?2:1;if(G.way===2){G.dim=clamp(dy/110,0,1);S.bed('pump',.35*(1-G.dim),.2);if(G.dim>=1)off();return}if(G.way===1){if(said)say('');G.lampTo=clamp(aim(e)+G.off0,0,HOLE[G.maxLamp][0])}});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>{if(e.pointerId!==G.pid)return;if(G.drag&&G.way===2&&G.act==='choose'){if(G.dim>.75&&n==='pointerup')off();else S.bed('pump',.35,1)}if(G.drag&&G.way===1&&!st.air){const x=st.lamp[0];G.lampTo=clamp(x+clamp(G.lampTo-x,-5,5),0,HOLE[G.maxLamp][0])}G.drag=G.hold=G.need=0;G.pid=null;S.start()});
// the keyboard can do all of it: hold space, or the arrows for the light
addEventListener('keydown',e=>{if(e.target.tagName==='BUTTON'||!LIVE.includes(G.act)||(e.repeat&&!G.auto))return;if(e.key===' '||e.key==='Enter'){e.preventDefault();G.idle=0;if(G.act==='lead')G.lampTo=HOLE[G.maxLamp][0];else if(G.act==='choose')off();else{G.auto=1;if(!e.repeat)G.need=0}return}if(G.act==='choose'&&e.key==='ArrowDown'){off();return}if(!['lead','stay','choose'].includes(G.act))return;const k=Math.round(G.lampTo/GAP);if(e.key==='ArrowRight'||e.key==='ArrowLeft'){G.lampTo=HOLE[clamp(k+(e.key==='ArrowRight'?1:-1),0,G.maxLamp)][0];G.idle=0}});
addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')G.auto=G.need=0});addEventListener('blur',()=>{G.auto=G.hold=G.drag=0});
function restart(){fresh0();G.di=G.bk=G.lift=0;G.svk=1;G.sawAt=0;G.M=null;G.mOn=G.abOn=0;open_([1.5,-3,-3,-3]);st.op[1]=.9;st.whales=pod(0,1);st.whales.forEach(w=>{w.calm=1;w.path.length=w.tag.length=2;w.plan()});G.sv=1;for(let i=0;i<240;i++)tick(1/30);S.beds.engine&&S.bed('engine',0,1);S.bed('wind',0,1);S.music(0)}
$('#go').onclick=begin;$('#again').onclick=()=>{$('#end').hidden=true;restart();begin()};$('#off').onclick=off;$('#mute').onclick=()=>{S.mute();$('#mute').blur()};
$('#truth').onclick=()=>{$('#true').showModal();$('#true').scrollTop=0};$('#shut').onclick=()=>$('#true').close();
document.addEventListener('visibilitychange',()=>{if(S.ac)document.hidden?S.ac.suspend():S.ac.resume()});
const shot={manual:0,setQ:q=>{scale=q}};window.shot=shot;restart();
let last=0,avg=.012,hold=0;function frame(t){requestAnimationFrame(frame);if(shot.manual||document.hidden)return;const dt=Math.min(.1,(t-last)/1000);last=t;avg=avg*.95+dt*.05;hold+=dt;if(hold>2.5){if(avg>.021&&scale>.42){scale=Math.max(.42,scale*.85);hold=0}else if(avg<.0175&&scale<.9&&hold>6){scale=Math.min(.9,scale*1.08);hold=0}}tick(dt);draw()}requestAnimationFrame(frame);
