'use strict';
// ---------- sound ----------
const S={ac:null,b:{},beds:{},on:1,
 start(){if(S.ac){S.ac.resume();return}const C=window.AudioContext||window.webkitAudioContext;if(!C||!window.SND)return;const ac=S.ac=new C();S.out=ac.createGain();S.out.gain.value=S.on;const lim=ac.createDynamicsCompressor();lim.threshold.value=-8;lim.ratio.value=8;S.out.connect(lim).connect(ac.destination);
  S.wet=ac.createGain();S.wet.gain.value=.5;const cv=ac.createConvolver(),n=ac.sampleRate*3.2|0,ir=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let lp=0;for(let i=0;i<n;i++){const k=i/n;lp+=(Math.random()*2-1-lp)*(.5-.4*k);d[i]=lp*(1-k)**3*.5}}cv.buffer=ir;S.wet.connect(cv).connect(S.out);
  for(const k in SND){const s=atob(SND[k]),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);ac.decodeAudioData(u.buffer,b=>{S.b[k]=b;if(S.beds[k]&&S.beds[k].want)S.bed(k,S.beds[k].want,2)},()=>{})}ac.resume()},
 gain(v,to){const g=S.ac.createGain();g.gain.value=v;g.connect(to||S.out);return g},
 hit(k,v=1,rate=1,off=0){if(!S.ac||!S.b[k])return null;const s=S.ac.createBufferSource(),g=S.gain(v);s.buffer=S.b[k];s.playbackRate.value=rate;s.connect(g);g.connect(S.wet);s.start(0,off);return{s,g}},
 // a place: two copies that fade into each other, so the join is never heard
 bed(k,v,t=2.5){const B=S.beds[k]=S.beds[k]||{};B.want=v;if(!S.ac||!S.b[k])return;const ac=S.ac;if(!B.g){B.g=S.gain(0);const loop=()=>{if(B.next&&ac.currentTime<B.next){setTimeout(loop,300);return}if(!B.want&&B.g.gain.value<.001){B.idle=1;B.next=0;return}const s=ac.createBufferSource(),g=ac.createGain(),d=S.b[k].duration,T=ac.currentTime;s.buffer=S.b[k];s.connect(g).connect(B.g);g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(1,T+1.5);g.gain.setValueAtTime(1,T+d-1.6);g.gain.linearRampToValueAtTime(0,T+d-.1);s.start();B.next=T+d-1.6;setTimeout(loop,300)};B.loop=loop;loop()}if(B.idle&&v){B.idle=0;B.loop()}B.g.gain.cancelScheduledValues(ac.currentTime);B.g.gain.setTargetAtTime(v,ac.currentTime,t/3)},
 // a struck glass, made from the overtones of a real wine glass
 note(f,v=.12,len=3.2,slow=0){if(!S.ac)return;const T=S.ac.currentTime;for(const[m,a,l]of[[1,1,1],[2.32,.35,.6],[4.25,.14,.35],[6.6,.05,.2]]){const o=S.ac.createOscillator(),g=S.ac.createGain();o.frequency.value=f*m;g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(v*a,T+(slow||.006));g.gain.exponentialRampToValueAtTime(.0001,T+(slow||0)+len*l);o.connect(g);g.connect(S.out);g.connect(S.wet);o.start(T);o.stop(T+(slow||0)+len*l+.1)}},
 // two rubbed glasses: they beat against each other until the piece is where it belongs
 hum(on,d=1,f=293.66){if(!S.ac)return;const T=S.ac.currentTime;if(on&&!S.h){const g=S.gain(0),mk=()=>{const o=S.ac.createOscillator();o.connect(g);o.start();return o};g.connect(S.wet);S.h={g,a:mk(),b:mk()};g.gain.setTargetAtTime(.030,T,.25)}if(S.h){if(on){S.h.a.frequency.setTargetAtTime(f,T,.05);S.h.b.frequency.setTargetAtTime(f*(1+.028*Math.min(1,d*2.2)),T,.05)}else{const h=S.h;S.h=null;h.g.gain.setTargetAtTime(0,T,.12);h.a.stop(T+.8);h.b.stop(T+.8)}}},
 mute(){S.on=S.on?0:1;if(S.ac)S.out.gain.setTargetAtTime(S.on,S.ac.currentTime,.05);$('#mute').textContent=S.on?'Sound on':'Sound off'}};
const HZ=[293.66,369.99,440,493.88,587.33,739.99,880,1174.66];
// ---------- words and clock ----------
let said='';const say=t=>{const e=$('#t');if(t===said)return;said=t;e.style.opacity=0;setTimeout(()=>{document.body.classList.toggle('sea',['sea','cover','finale','end'].includes(G.act));if(said===t){e.textContent=t;e.style.opacity=t?1:0}},550)};
let later=[];const after=(s,f)=>later.push({t:s,f});
const G={act:'title',held:-1,spin:0,off:0,offTo:null,marks:{},idle:0,ease:null,pwTo:[0,0],drops:[]};
st.pieces=CEN.map((c,i)=>({x:c[0],y:c[1],z:0,r:0,home:1,glow:0,vx:0,vy:0,to:null}));
const smooth=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt));
// where the loose pieces wait
const REST=()=>tall()?[0,[-.26,1.0,.5],[.26,1.0,-.55],[0,-.95,1.6],[-.27,-.70,.12],[.24,.66,-.15],[-.24,.66,.1],[.27,-.70,-.14]]:[0,[0,.545,.5],[-.70,.02,-.5],[.92,.04,.35],[-.68,.40,.12],[.68,.36,-.10],[-.68,-.38,-.13],[.68,-.38,.12]];
const strip=v=>{$('#rb').classList.toggle('on',!!v);document.body.classList.toggle('strip',!!v)};
// ---------- the story ----------
function begin(){if(G.act!=='title')return;S.start();$('#title').classList.add('gone');G.act='break';S.bed('room',.7,3);$('#bar').hidden=false;
 go('pane',6.5);say('One lamp. Its light goes everywhere, and almost none of it reaches the sea.');
 after(4.6,()=>{S.note(HZ[0]/2,.10,5)});
 for(let i=1;i<8;i++)after(5.0+i*.13,()=>{const p=st.pieces[i];p.home=0;p.to=REST()[i];S.hit('glass'+(1+i%3),.35,.9+.04*i)});
 after(8.2,()=>{G.act='glass';G.idle=0;say('Put the glass back. Each piece should hold its part of the flame.')})}
function seat(i){const p=st.pieces[i];p.home=1;p.x=CEN[i][0];p.y=CEN[i][1];p.z=0;p.r=0;p.to=null;p.glow=0;S.hit('glass'+(1+i%3),1);const n=st.pieces.filter(q=>q.home).length;S.note(HZ[n-2],.10,3.6);
 if(n<8){if(n===4)say('The flame is in the right place when the glass is.');else if(n>4)say('')}else whole()}
function whole(){G.act='whole';S.hum(0);say('');after(.9,()=>{for(const[i,k]of[0,2,4,6].entries())after(i*.16,()=>S.note(HZ[k]/(i?1:2),.09,6))});after(1.6,()=>say('Each ring bends the light just enough to send it straight ahead.'));after(6.2,machine)}
function machine(){G.act='building';say('');go('machine',8);S.bed('clock',.10,6);const ord=[4,3,5,2,6,1,7];ord.forEach((k,i)=>after(2.2+i*.55,()=>drop(k,0,1.25,()=>{S.hit('glass'+(1+i%3),.7,.86);S.note(HZ[i]/2,.05,3);G.pwTo[0]=(i+2)/8})));
 after(6.9,()=>drop('cap',0,1.1,()=>S.hit('latch',.22,1.2)));
 after(8.4,()=>{G.spin=.13;st.wide=0;S.bed('clock',.32);G.act='turn';G.idle=0;G.turned=0;say('Eight windows, one lamp. Turn it, and every ship gets a flash.')})}
function crown(){G.act='building';say('The light going up is still wasted.');go('crown',4.5);st.wide=1;G.off=0;for(let i=0;i<8;i++)after(2.6+i*.32,()=>drop((i*3)%8,1,1.2,()=>{S.hit('glass'+(1+i%3),.45,1.25);S.note(HZ[i],.045,2.4);G.pwTo[1]=(i+1)/8}));
 after(6.2,()=>say('Small lenses and mirrors catch it: a crown of them.'));after(9.4,()=>{G.act='seven';st.wide=0;G.idle=0;G.tries=0;strip(1);say('Turn the crown. Make the flash last as long as you can.')})}
function judge(){const o=G.off;said='';if(o>.098&&o<.140){latch();return}G.tries++;S.hit('latch',.10,1.5);if(G.tries%3===0){say('Which light should come first?');return}
 say(o>.05&&o<=.098?'Longer. A little more.':o>-.20&&o<=.05?'Too short.':'Two flashes. That is another lighthouse.')}
function latch(){G.act='latched';G.offTo=.122;S.hit('latch',.9);S.note(HZ[4],.09,5);after(.18,()=>S.note(HZ[2],.09,5));say('Seven degrees ahead. The weak light first, then the strong one.');after(4.6,()=>say('The other way round, dazzled eyes would lose part of it.'));
 after(9.6,()=>{G.act='travel';G.roomTo=0;say('');strip(0);go('tower',8.5);S.music=S.hit('music',.85,1,2);S.bed('clock',.05,6);S.bed('tower',.9,5);S.bed('room',0,4)});
 after(14.9,()=>say('Cordouan, France. 20 July 1823.'));after(18.7,()=>{say('');go('sea',9.5);S.bed('clock',0,3)});after(23.4,()=>{S.bed('tower',0,6);S.bed('ship',.9,6)});
 after(31.5,()=>{G.act='sea';G.idle=0;strip(1);say('From a ship, all of it is one point of light. Drag to turn the flash by hand.')});after(38.5,()=>{if(G.act==='sea'&&!G.marks.big&&!G.marks.small)say('Touch the light to go to where it comes from.')})}
const AZ=-.12,Q=Math.PI/4,wrap=x=>x-Q*Math.floor(x/Q+.5);
const lobes=t=>[Math.exp(-((t/.046)**2)),st.pw[1]*.30*Math.exp(-((wrap(t+G.off)/.050)**2))];
function visit(which){if(G.act!=='sea')return;if(G.marks[which]){said='';say(which==='small'?'That was the small lens. Now the bright part.':'That was the big glass. Now the faint part, just before it.');return}
 const again=G.marks.big||G.marks.small,A=again?3:4.2,Hd=again?3.4:4.6,B=again?3.2:4.6;G.act='visit';G.align=st.a1+wrap(AZ-(which==='small'?G.off:0)-st.a1);say('');strip(0);go(which,A);S.bed('ship',.12,3);S.bed('room',.8,4);S.note(which==='small'?HZ[4]:HZ[0],.08,5,.5);
 after(A-.3,()=>{G.marks[which]=1;S.note(which==='small'?HZ[6]:HZ[2],.07,5);say(which==='small'?'The weak light is this: a small lens and a mirror, saving what went up.':'The strong light is this: the glass you put together, piece by piece.')});
 after(A+Hd,()=>{say('');go('sea',B);S.bed('ship',.9,3);S.bed('room',0,3);if(again)G.align=st.a1+wrap(AZ-.34-st.a1)});
 after(A+Hd+B+.1,()=>{G.align=null;G.idle=0;strip(1);if(again){G.act='cover';G.held2=0;say('Hold to cover the small lenses.')}else{G.act='sea';say(which==='small'?'Now touch the bright part of the flash.':'Now touch the faint part, just before it.')}})}
// the proof: take the small lenses away and the same flash starts late
function cover(on){if(on){G.held2=1;G.hold=0;G.pwTo[1]=0;G.align=st.a1+wrap(AZ-.30-st.a1);after(.9,()=>{if(G.held2===1)G.align=null});say('');S.hit('latch',.15,1.3)}else if(G.held2===1){const seen=G.hold>2.6;G.held2=0;G.pwTo[1]=1;G.align=st.a1+wrap(AZ-.30-st.a1);S.note(HZ[4],.07,4);after(.9,()=>{G.align=null});if(seen){G.act='proof';say('And back.');after(6.4,finale)}else say('Hold a little longer, until the flash has passed.')}}
function finale(){G.act='finale';G.spin=.085;strip(0);say('');const t=wrap(st.a1-AZ),w=((t<0?-t:Q-t)/.085);after(Math.max(2.4,w-.4),()=>say('One flame.'));after(Math.max(2.4,w-.4)+5,()=>say(''));after(Math.max(2.4,w-.4)+6.5,()=>{G.act='end';$('#bar').hidden=true;$('#end').hidden=false})}
function drop(k,tier,d,f){G.drops.push({k,tier,d,t:0,f})}
function help(){if(G.act==='glass'){drop1();const i=st.pieces.findIndex(p=>!p.home&&!p.auto);if(i>0){const p=st.pieces[i];p.auto=1;p.to=[...CEN[i],0]}}else if(G.act==='turn')crown();else if(G.act==='seven'){G.offTo=.122;G.helped=1}else if(G.act==='sea')visit(G.marks.small?'big':'small');else if(G.act==='cover'&&!G.held2){cover(1);after(5.2,()=>cover(0))};G.idle=0}
// ---------- every frame ----------
function tick(dt){st.t+=dt;st.busy=0;if(mv.k<1){mv.k=Math.min(1,mv.k+dt/mv.d)}const due=[];later=later.filter(l=>(l.t-=dt)>0||(due.push(l),0));for(const l of due)l.f();
 if(G.roomTo!=null)st.room=Math.max(G.roomTo,st.room-dt/3.5);for(const i of[0,1])st.pw[i]=smooth(st.pw[i],G.pwTo[i],G.act==='cover'||G.act==='proof'?9:1.5,dt);
 G.drops=G.drops.filter(o=>{o.t+=dt;st.busy=1;const k=Math.min(1,o.t/o.d),y=3.4*(1-(k<.8?1-(1-k/.8)**2.2*1:1))+(k<1?.012*Math.sin(k*3.14):0);if(o.k==='cap')st.cap=y;else st.lift[o.k][o.tier]=y;if(k>=1){if(o.k==='cap')st.cap=0;else st.lift[o.k][o.tier]=0;o.f();return false}return true});
 st.pieces.forEach((p,i)=>{if(p.home||!p.to)return;st.busy=1;const held=G.held===i,k=held?18:p.auto?2.6:3.2,d=Math.hypot(p.x-CEN[i][0],p.y-CEN[i][1]);p.x=smooth(p.x,p.to[0],k,dt);p.y=smooth(p.y,p.to[1],k,dt);if(!held&&!p.auto)p.y+=Math.sin(st.t*.8+i*2)*.0004;p.r=smooth(p.r,held||p.auto?0:p.to[2],5,dt);const z=held||p.auto?Math.min(.22,.02+d*.55):.16+i*.012;p.z=smooth(p.z,z,6,dt);p.glow=smooth(p.glow,held?1:G.act==='glass'&&G.idle>9&&i===st.pieces.findIndex(q=>!q.home)?.5+.5*Math.sin(st.t*3):0,6,dt);
  if(held)S.hum(1,d,HZ[Math.min(7,st.pieces.filter(q=>q.home).length-1)]/1);if((p.auto&&d<.006)||(held&&d<.012)){p.auto=0;if(held)drop1();seat(i)}});
 if(G.offTo!=null){G.off=smooth(G.off,G.offTo,G.helped?1.6:7,dt);if(Math.abs(G.off-G.offTo)<.0015){G.off=G.offTo;G.offTo=null;if(G.helped){G.helped=0;if(G.act==='seven')latch()}}}
 if(G.held2===1){G.hold+=dt;if(G.hold>4.3&&G.hold-dt<=4.3)say('The flash starts late.')}if(G.align!=null)st.a1=smooth(st.a1,G.align,G.act==='visit'?2.4:5,dt);else if(!G.down||G.act==='seven'||G.act==='cover'){const v=(['sea','cover','proof'].includes(G.act)?.085:G.spin);G.v=smooth(G.v||0,v,G.act==='turn'?.6:1.2,dt);const a=st.a1;st.a1+=G.v*dt;pass(a,st.a1)}
 if(Math.abs(G.v||0)>.004||G.offTo!=null||G.down)st.busy=1;st.a2=st.a1+G.off;
 G.idle+=dt;if(G.act==='turn'&&(G.turned>.8&&G.idle>1.6||G.idle>11))crown();
 $('#help').classList.toggle('call',G.idle>14&&['glass','seven','sea','cover'].includes(G.act)&&!G.held2);$('#help').style.opacity=['glass','turn','seven','sea','cover'].includes(G.act)?1:.4;ribbon()}
// each time a light passes the watcher, a glass answers: high for the small lens, low for the big one
function pass(a,b){if(!['turn','seven','latched'].includes(G.act)||G.down&&G.act!=='seven')return;const az=-.42;for(const[o,f,on]of[[0,HZ[0]/2,1],[G.off,HZ[4],st.pw[1]]])if(on>.5&&Math.floor((a+o-az)/Q)<Math.floor((b+o-az)/Q))S.note(f,o||!st.pw[1]?.055:.065,2.6,.05)}
// ---------- the strip: one flash as the eye gets it, from left to right ----------
const rb=$('#rb'),rx=rb.getContext('2d');let best=0;
const TH=(()=>{let m=9;for(let t=-.126;t<0;t+=.001)m=Math.min(m,Math.exp(-((t/.046)**2))+.3*Math.exp(-(((t+.130)/.05)**2)));return m})(); // below this a sailor notices nothing: set so that the longest single flash is the true one

function eye(t){const[b,s]=lobes(t);const w=t-.0;return b+s*(w>.03&&w<.30?.06+.94*Math.max(0,(w-.2)/.1):1)}
function ribbon(){if(!rb.classList.contains('on'))return;const D=Math.min(2,devicePixelRatio||1),W=rb.clientWidth*D|0,H=rb.clientHeight*D|0;if(rb.width!==W||rb.height!==H){rb.width=W;rb.height=H}rx.clearRect(0,0,W,H);const R=.385,y0=H*.36,h=H*.28,X=t=>(t/R*.5+.5)*W;const n=160,cw=Math.ceil(W/n);let run=0,from=0,bl=0,bf=0;
 for(let i=0;i<n;i++){const t=(i/n*2-1)*R,v=eye(t),c=Math.sqrt(Math.max(0,Math.min(1,(v-TH*.72)/(1-TH*.72))));rx.fillStyle=`rgb(${18+237*c|0},${20+200*c**1.15|0},${28+140*c**1.7|0})`;{const x=Math.floor(i/n*W);rx.fillRect(x,y0|0,cw+1,h|0)}if(v>TH){if(!run)from=t;run=t-from+R*2/n;if(run>bl){bl=run;bf=from}}else run=0}
 const line=(x,w,y,a)=>{rx.fillStyle=`rgba(242,230,208,${a})`;rx.fillRect(x,y,w,Math.max(1,1.5*D))};if(G.act==='seven'||G.act==='latched'){best=Math.max(best,bl);const y=y0+h+6*D;line(X(bf),X(bf+bl)-X(bf),y,.95);line(X(bf+bl)-best/R*.5*W,best/R*.5*W,y+5*D,.35);rx.fillStyle='rgba(242,230,208,.95)';rx.fillRect(X(bf+bl)-D*1.5,y-3*D,D*1.5,6*D);rx.fillRect(X(bf),y-3*D,D*1.5,6*D)}
 const az=G.act==='seven'||G.act==='latched'?at().a:AZ,t=wrap(st.a1-az);rx.fillStyle='#fff';rx.fillRect(X(t)-D,y0-5*D,2*D,h+10*D);
 rx.font=`${14*D}px Georgia,serif`;rx.textAlign='center';rx.shadowColor='#000';rx.shadowBlur=6*D;rx.fillStyle='rgba(242,230,208,.9)';rx.fillText('The flash, as a sailor sees it',W/2,14*D);if(G.marks.small)rx.fillText('small lens',X(-G.off)-14*D,H-2*D);if(G.marks.big)rx.fillText('big glass',X(0)+22*D,H-2*D);rx.shadowBlur=0}
// ---------- hands ----------
const world=(e,z)=>{const C=cam(),qx=(e.clientX/innerWidth*2-1)*asp()*C.tanF,qy=(1-e.clientY/innerHeight*2)*C.tanF,d=[0,1,2].map(j=>C.cz[j]+C.cx[j]*qx+C.cy[j]*qy),u=(z-C.eye[2])/d[2];return[C.eye[0]+d[0]*u,C.eye[1]+d[1]*u]};
const PZ=.92+.0335;let grab=null;
function pick(e){let bi=-1,bd=e.pointerType==='touch'?-.05:-.022;st.pieces.forEach((p,i)=>{if(p.home||p.auto)return;const[x,y]=world(e,PZ+p.z),dx=x-p.x,dy=y-p.y,c=Math.cos(p.r),s=Math.sin(p.r),v=inside(dx*c+dy*s+CEN[i][0],dy*c-dx*s+CEN[i][1],i);if(v>bd){bd=v;bi=i}});return bi}
function drop1(){G.held=-1;grab=null;S.hum(0)}
cv.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;if(G.act==='title'){begin();return}S.start();try{cv.setPointerCapture(e.pointerId)}catch(_){}G.down={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t:st.t,m:0};
 if(G.act==='glass'){const i=pick(e);if(i>0){const p=st.pieces[i],w=world(e,PZ+p.z);G.held=i;grab=[p.x-w[0],p.y-w[1]];p.to=[p.x,p.y,0];S.hit('glass2',.14,1.5);G.idle=0}}if(G.act==='cover')cover(1)});
cv.addEventListener('pointermove',e=>{if(!e.isPrimary)return;if(G.act==='glass'&&!G.down){cv.style.cursor=pick(e)>0?'grab':'default';return}const o=G.down;if(!o)return;const dx=(e.clientX-o.x)/innerWidth,k=tall()?.55:1;o.m+=Math.abs(e.clientX-o.x)+Math.abs(e.clientY-o.y);o.x=e.clientX;o.y=e.clientY;
 if(G.held>0){const p=st.pieces[G.held],w=world(e,PZ+p.z);const c=CEN[G.held],x=w[0]+grab[0],y=w[1]+grab[1];p.to=[x,y,0];G.idle=0}
 else if(G.act==='turn'){st.a1+=dx*1.5*k;{const n=performance.now(),dt=Math.max(.008,(n-(o.n||n-16))/1000);o.n=n;G.v=mix(G.v||0,Math.max(-1.4,Math.min(1.4,dx*1.5*k/dt)),.25)};G.turned+=Math.abs(dx*1.5);G.idle=0}
 else if(G.act==='seven'){if(o.m>6){G.offTo=null;G.helped=0}G.off=Math.max(-.36,Math.min(.36,G.off+dx*.9*k));G.idle=0}
 else if(G.act==='sea'){st.a1+=dx*.8*k;G.v=0;G.idle=0}});
const up=e=>{if(!e.isPrimary||!G.down)return;const o=G.down;G.down=null;S.start();if(G.act==='cover'||G.held2){cover(0);return}if(e.type!=='pointerup'){if(G.held>0)drop1();return}
 if(G.held>0){const i=G.held,p=st.pieces[i],d=Math.hypot(p.to[0]-CEN[i][0],p.to[1]-CEN[i][1]);drop1();if(d<(tall()?.075:.055)){p.auto=1;p.to=[...CEN[i],0]}else{p.to=[p.to[0],p.to[1],p.r];const V=SHOT.pane(),hh=V.f*4.67-.12,hw=hh*asp();p.to[0]=Math.max(-hw,Math.min(hw,p.to[0]));p.to[1]=Math.max(-hh+.08,Math.min(hh,p.to[1]))}}
 else if(G.act==='seven'&&o.m>6)judge();else if(G.act==='sea'&&o.m<8){const[b,s]=lobes(wrap(st.a1-AZ));if(b<.04&&s<.04)say('It is dark now. Wait for the light, or turn it by hand.');else visit(s>b?'small':'big')}};
for(const k of['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(k,up);
addEventListener('keydown',e=>{if(e.target.tagName==='BUTTON'||$('#true').open)return;const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(e.key==='Enter'||e.key===' '){e.preventDefault();G.act==='title'?begin():G.act==='seven'?judge():help()}else if(d){if(G.act==='seven'){G.off=Math.max(-.36,Math.min(.36,G.off+d*.012));G.idle=0}else if(G.act==='turn'||G.act==='sea'){st.a1+=d*.02;G.v=0;G.idle=0;G.turned=(G.turned||0)+.1}}});
$('#go').onclick=begin;$('#help').onclick=()=>{$('#help').blur();help()};$('#mute').onclick=()=>{S.start();S.mute()};$('#again').onclick=()=>location.reload();for(const b of document.querySelectorAll('.truth'))b.onclick=()=>$('#true').showModal();$('#shut').onclick=()=>$('#true').close();
// the strip can be touched too: the place on it is the moment in the flash
rb.addEventListener('pointerdown',e=>{if(G.act!=='sea'||!e.isPrimary)return;const b=rb.getBoundingClientRect(),t=((e.clientX-b.left)/b.width*2-1)*.385,[g,s]=lobes(t);G.idle=0;if(g<.05&&s<.05)say('It is dark there. Touch the light part.');else visit(s>g?'small':'big')});
let wasTall=tall();addEventListener('resize',()=>{if(tall()===wasTall)return;wasTall=tall();drop1();G.down=null;st.pieces.forEach((p,i)=>{if(!p.home&&!p.auto)p.to=REST()[i]})});
document.addEventListener('visibilitychange',()=>{if(S.ac)document.hidden?S.ac.suspend():S.ac.resume()});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();$('#t').style.opacity=1;$('#t').textContent='The graphics card stopped. Reload the page to continue.'});
// ---------- picture size follows the computer ----------
window.shot={st,G,S,draw,tick,begin,help,visit,seat,crown,latch,manual:0,setQ:q=>{scale=q},get R(){return R},get later(){return later}};let prev=0,avg=.016,since=0,cap=Math.min(1,devicePixelRatio||1)*1;
if(innerWidth<600)scale=.8;
requestAnimationFrame(function f(t){const raw=(t-prev)/1000||0,dt=Math.min(.1,raw);prev=t;if(!shot.manual){tick(dt);draw();if(raw<.25){avg=mix(avg,raw,.04);since+=raw}if(since>1.8){if(avg>.0235&&scale>.36){cap=scale-.05;scale=Math.max(.36,scale-.1);since=0}else if(avg<.0180&&scale<cap-.04&&mv.k>=1){scale=Math.min(cap,scale+.1);since=0}}}requestAnimationFrame(f)});
