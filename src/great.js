// The three great pictures in the middle of a vault, each one painted from the models: Astrology (number 7, the one Strozzi has just finished), the New World (number 7), and the wedding feast of Cupid and Psyche (number 1). Subjects are recorded (study/sources-2.md), the compositions are ours.
import {beast} from './beasts.js';
const G=(t,k,x,y,h,o={})=>t.figure(x,y,h,'stand',{wx:k,...o});
/** Long soft strokes of cloud, lit from the upper left. */
const bank=(t,x,y,w,h,[a,b,d],n=26)=>t.clouds(Math.max(4,n/4|0),x-w*.5,y-h*.35,x+w*.5,y+h*.35,[a,b,d],h*.62);
export function astrofig(t,W,H){const {c}=t;t.fill(0,0,W,H,[[0,'#6f8fb8'],[.30,'#a8a4c0'],[.52,'#d8b0b4'],[.70,'#ecc8a8'],[.78,'#d8c49c'],[1,'#4a5632']]);
  bank(t,W*.16,H*.16,W*.60,H*.14,['#7a80a0','#b0a8bc','#e4ccc4']);bank(t,W*.90,H*.26,W*.60,H*.15,['#86809c','#c4acb8','#f0d8c4']);bank(t,W*.14,H*.46,W*.66,H*.13,['#9a8498','#dcb8b4','#fae0c4']);bank(t,W*.88,H*.56,W*.60,H*.12,['#a08890','#e4c0b0','#fce8cc']);
  // hills far off, in blue, and a town by the water
  const hill=(P,a,b)=>{t.round(P.map(([x,y])=>[x*W,y*H]));const g=c.createLinearGradient(0,H*.66,0,H*.86);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fill()};
  hill([[-.1,.78],[.06,.715],[.20,.735],[.34,.70],[.52,.745],[.60,.80],[.2,.84],[-.1,.84]],'#8f9cb0','#a8a89c');hill([[.50,.77],[.66,.725],[.80,.745],[.94,.70],[1.1,.74],[1.1,.84],[.6,.84]],'#98a0b0','#b0aa98');t.fill(0,H*.775,W,H*.03,[[0,'#9ab0b4'],[1,'#7f989a']]);for(let i=0;i<30;i++){const x=W*(.62+.011*i),h=H*(.010+.014*t.R());t.fill(x,H*.782-h,W*.010,h,[[0,i%3?'#d8b89c':'#e8d4b4'],[1,'#a88c78']])}
  hill([[-.1,.86],[.10,.805],[.34,.80],[.62,.805],[.88,.79],[1.1,.83],[1.1,1.1],[-.1,1.1]],'#8a9a52','#3a4526');for(let i=0;i<240;i++){const x=W*t.R(),y=H*t.r(.83,1);t.line([[x,y],[x+t.r(-5,5),y-t.r(10,30)]],t.r(2,4.5),t.shade(t.pick(['#6f8040','#94a056','#50602f','#a8a860']),t.r(-.15,.1),.8))}for(let i=0;i<26;i++)t.rosette(W*t.R(),H*t.r(.87,.99),t.r(6,10),t.pick(['#f0e6d4','#d88a7a','#e0b850']),5);
  // her eagle looks up to her
  G(t,'eagle',W*.165,H*.945,W*.47,{wcol:'#7a5a3a',f:-1,yaw:.5,opt:{pitch:.10,pal:{fe:'#7a5a3a',f2:'#4a3424',ln:'#d8cbb0',go:'#c89a40',ir:'#1a120c'}}});
  // Astrology: red wings, pale blue dress, the globe of the stars at her hip, compasses in the other hand
  const h=W*.735,r=G(t,'astro',W*.505,H*.925,h,{f:-1,yaw:.10,opt:{pitch:.30,L:[-.62,.66,.52],pal:{fe:'#b8402f',f2:'#7c2826',ha:'#6a3820',dr:'#a4c0d4',ln:'#f2ead8',cl:'#d0a858',sk:'#e8b896',sp:'#d8cc8c',go:'#d8ac48',lp:'#b8564a'}}}),at=r.at;
  // the compasses, drawn with a ruler
  {const p=at(-.655,1.125,.38),a=at(-.60,.74,.42),b=at(-.86,.80,.40),k=h/1000,m=(u,v,f)=>[u[0]+(v[0]-u[0])*f,u[1]+(v[1]-u[1])*f];for(const q of [a,b]){t.line([p,q],13*k,'#4a3212');t.line([[p[0]-2*k,p[1]],m(p,q,.62)],9*k,'#d8a840');t.line([[p[0]-3*k,p[1]],m(p,q,.55)],3*k,'#ffeeb0');t.line([m(p,q,.6),q],5*k,'#c8ccd0')}t.line([m(p,a,.55),m(p,a,.55).map((v,i)=>(v+m(p,b,.55)[i])/2+(i?10*k:0)),m(p,b,.55)],5*k,'#a87c2c');t.blob(...p,13*k,13*k,'#8a6420');t.blob(p[0]-3*k,p[1]-3*k,8*k,8*k,'#f0cc70')}
  // one star over her head
  {const s=at(-.04,2.02,.05);for(let i=0;i<8;i++){const a=i*Math.PI/4,l=(i%2?16:34)*h/1000;t.line([s,[s[0]+Math.cos(a)*l,s[1]+Math.sin(a)*l]],5*h/1000,'#fff0b0')}t.blob(...s,9*h/1000,9*h/1000,'#fffbe6')}
  t.glaze(0,0,W,H,'#f0c890',.14);for(const [w,k] of [[44,'#3a2a18'],[34,'#c89a44'],[18,'#f4e6b8'],[8,'#8a6224']]){c.lineWidth=w;c.strokeStyle=k;c.strokeRect(0,0,W,H)}}
/** Faith comes ashore in the New World. */
export function worldPic(t,W,H){const {c}=t,u=W/100;t.fill(0,0,W,H,[[0,'#3f6f9c'],[.30,'#86a8b8'],[.50,'#ecd4a8'],[.56,'#a8b8ac'],[1,'#22444e']]);bank(t,W*.24,H*.10,W*.7,H*.13,['#6a7c94','#a8b0bc','#ead8c0']);bank(t,W*.82,H*.22,W*.6,H*.12,['#8a8498','#ccb8b4','#fbe6c4']);bank(t,W*.20,H*.38,W*.55,H*.08,['#b09a90','#e8cca8','#fff0cc'],16);
  // the ship they came with
  for(const [x,h,w] of [[74,34,9],[84,42,11],[94,30,8]]){const y=.60*H;t.line([[x*u,y],[x*u,y-h*u]],.8*u,'#5a4432');for(const [a,b,q] of [[.46,.05,1.1],[.78,.50,.9],[.96,.80,.65]])t.cloth([[(x-w*q*.5)*u,y-h*a*u],[(x+w*q*.5)*u,y-h*a*u],[(x+w*q*.62)*u,y-h*b*u],[(x-w*q*.55)*u,y-h*b*u]],'#e4d8c0',[x*u,y-h*a*u],[x*u,y-h*b*u],{n:6,w0:.9});t.poly([[x*u,y-h*u],[(x+6)*u,y-(h-1)*u],[(x+1)*u,y-(h-3)*u]],'#b83a2c')}t.round([[66*u,H*.575],[72*u,H*.605],[98*u,H*.60],[104*u,H*.555],[103*u,H*.66],[72*u,H*.66]]);{const g=c.createLinearGradient(0,H*.57,0,H*.66);g.addColorStop(0,'#a87848');g.addColorStop(1,'#3a2818');c.fillStyle=g;c.fill()}for(let i=0;i<9;i++)t.blob((73+3.1*i)*u,H*.622,.8*u,.8*u,'#1f1610');
  for(let i=0;i<150;i++){const q=t.R(),x=t.r(30,100)*u,y=H*(.655+.33*q);t.line([[x,y],[x+t.r(2,8)*u,y-t.r(0,.5)*u]],(.25+.4*q)*u,t.shade(t.pick(['#a8c4c4','#4f8490','#2f5a68','#7fa8ac']),0,.7))}
  // the shore at the left: rocks, palms
  t.palm?.(9*u,H*.66,46*u,'#4f6a34');t.palm?.(-1*u,H*.60,40*u,'#3f5a2c');t.round([[-9*u,H*.60],[16*u,H*.60],[34*u,H*.665],[50*u,H*.76],[58*u,H*.90],[50*u,H*1.1],[-9*u,H*1.1]]);{const g=c.createLinearGradient(0,H*.6,0,H);g.addColorStop(0,'#8a7448');g.addColorStop(1,'#2a2014');c.fillStyle=g;c.fill()}for(let i=0;i<60;i++)t.blob(t.r(-4,44)*u,H*t.r(.66,.99),t.r(1,4)*u,t.r(.5,1.6)*u,t.shade(t.pick(['#a88c58','#6a5636','#4a3a24']),0,.55));
  // angels above
  G(t,'hora',30*u,H*.40,36*u,{f:-1,dress:'#5f8a6a',cloak:'#d8b060',wings:1,wcol:'#e0dacb',hair:'#a85a2a',opt:{roll:.9,pitch:.45}});t.figure(80*u,H*.20,26*u,'fly',{putto:1,f:1,loin:'#c85a4a',wcol:'#e4d8c8'});t.figure(56*u,H*.13,24*u,'fly',{putto:1,f:-1,loin:'#5a7a98',wcol:'#e4d8c8'});
  // oarsmen in red, in the boat
  t.figure(90*u,H*.865,40*u,'sit',{wx:'bacc',f:1,loin:'#b83428',cloak:'#b83428',hair:'#2a1a12',sk:'#b87a54',drop:1,opt:{drop:[13,4]}});t.round([[46*u,H*.80],[62*u,H*.845],[86*u,H*.84],[104*u,H*.78],[107*u,H*.88],[92*u,H*.945],[62*u,H*.945]]);{const g=c.createLinearGradient(0,H*.79,0,H*.95);g.addColorStop(0,'#b07a44');g.addColorStop(1,'#3a2414');c.fillStyle=g;c.fill()}t.line([[47*u,H*.803],[64*u,H*.85],[86*u,H*.845],[104*u,H*.785]],1.6*u,'#d8a868');for(let i=0;i<3;i++)t.line([[(52+i)*u,H*(.845+.03*i)],[74*u,H*(.875+.028*i)],[103*u,H*(.83+.03*i)]],.4*u,'#4a3018');t.line([[97*u,H*.79],[78*u,H*.90],[66*u,H*.985]],1.6*u,'#c89a60');
  // Faith with cup and cross, and the nobleman who gives her his hand
  const a=G(t,'mars',31*u,H*.885,61*u,{f:-1,armour:'#5a6068',cloak:'#7a2a24',hair:'#3a2418',sk:'#cc966e',opt:{drop:[6],yaw:.5,pal:{me:'#5c626c',cl:'#8a2f26',dr:'#c8963a',go:'#d8a840',ha:'#3a2418',sk:'#cc966e'}}}),f=G(t,'hora',62*u,H*.855,63*u,{f:1,dress:'#e0a89c',cloak:'#f0e8d8',hair:'#b07a3a',sk:'#f0c8a8',opt:{yaw:-.25,pal:{dr:'#dca498',cl:'#f2eadb',ln:'#f6f0e2',ha:'#b07a3a',sk:'#f0c8a8'}}});
  {const [x,y]=f.at(-.5,1.94,.06),k=u*.72;t.line([[x,y],[x,y-6*k]],1.1*k,'#8a6420');t.blob(x,y,2.6*k,1*k,'#a87c2c');t.round([[x-3.6*k,y-13*k],[x+3.6*k,y-13*k],[x+2.2*k,y-5.4*k],[x-2.2*k,y-5.4*k]]);c.fillStyle='#d8a840';c.fill();t.line([[x-1.8*k,y-12*k],[x-1.1*k,y-7*k]],1*k,'#fff0b8');t.line([[x,y-13*k],[x,y-24*k]],1*k,'#e8c060');t.line([[x-3.4*k,y-20.5*k],[x+3.4*k,y-20.5*k]],1*k,'#e8c060')}
  // four old men with their books, low in the corner
  for(const [x,y,h,d,cl,f2] of [[4,.985,46,'#5f6a34','#c8a040',-1],[22,.995,45,'#a8702a','#4f5a30',1]])G(t,'elder',x*u,H*y,h*u,{f:f2,dress:d,cloak:cl,hair:'#b8b0a4',sk:'#c08c68'});
  c.globalCompositeOperation='multiply';const g=c.createRadialGradient(W*.52,H*.50,W*.30,W*.5,H*.5,W*.92);g.addColorStop(0,'#fffaf0');g.addColorStop(1,'#b49a84');c.fillStyle=g;c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over'}
/** The gods at the wedding table of Cupid and Psyche. */
export function feast(t,x,y,w,h){t.mist=1;const {c}=t,P=['#9a90a8','#d4b8b0','#f8e4c4'];t.fill(x,y,w,h,[[0,'#5f8cb0'],[.5,'#dcd0bc'],[1,'#e0b890']]);bank(t,x+w*.2,y+h*.14,w*.6,h*.2,P);bank(t,x+w*.84,y+h*.20,w*.5,h*.2,P);bank(t,x+w*.5,y+h*.70,w*1.1,h*.34,P,44);
  const s=h*.46,F=(k,a,b,o)=>G(t,k,x+w*a,y+h*b,s*(o.z??1),o);
  F('mars',.055,.66,{f:-1,cloak:'#a8342c',armour:'#8a8f96',z:.94,opt:{drop:[6]}});F('merc',.90,.36,{f:1,loin:'#c8a04a',cloak:'#c8a04a',z:.72,opt:{roll:-.35}});
  F('hora',.945,.68,{f:1,dress:'#6f8f5a',cloak:'#d8b058',hair:'#8a4a24',z:.9});
  F('jove',.20,.70,{f:-1,cloak:'#b8382c',loin:'#b8382c',hair:'#8a8078'});F('lady',.335,.71,{f:1,dress:'#c8a04a',cloak:'#3f6a94',hair:'#a86a34'});
  F('lady',.50,.69,{f:-1,dress:'#f0e6d4',cloak:'#d87a6a',hair:'#c89a50',sk:'#f0c8a8'});F('bacc',.64,.70,{f:1,loin:'#5f7a9c',cloak:'#5f7a9c',hair:'#b87a34',wings:1,wcol:'#ece0cc'});
  F('river',.80,.69,{f:1,loin:'#4f8a84',cloak:'#4f8a84',hair:'#a8a49c'});
  // the table, in perspective from below: the white cloth hangs in folds
  const y0=y+h*.665,y1=y+h*.80;t.cloth([[x+w*.10,y0],[x+w*.90,y0],[x+w*.915,y1],[x+w*.085,y1]],'#f0e8d8',[x+w*.5,y0-h*.3],[x+w*.5,y1],{n:34,w0:.96});t.fill(x+w*.095,y0-h*.016,w*.81,h*.028,[[0,'#fffaf0'],[1,'#cfc4b0']]);
  for(let i=0;i<13;i++){const X=x+w*(.13+.062*i),Y=y0-h*.012,q=h*.026;if(i%3===0){t.blob(X,Y,q*1.5,q*.5,'#b8862c');t.blob(X,Y-q*.2,q*1.3,q*.4,'#f0d070');for(let j=0;j<5;j++)t.blob(X+(j-2)*q*.5,Y-q*(.6+.5*(j%2)),q*.42,q*.42,t.pick(['#c8502c','#d8a03c','#7a8a3a','#8a3a54']))}else if(i%3===1){t.line([[X,Y],[X,Y-q*1.1]],q*.26,'#b8862c');t.blob(X,Y-q*1.5,q*.62,q*.52,'#e0b048');t.blob(X-q*.16,Y-q*1.6,q*.22,q*.22,'#fff0b8')}else{t.blob(X,Y-q*.1,q*.9,q*.42,'#a87040');t.blob(X-q*.2,Y-q*.25,q*.5,q*.2,'#e0b078')}}for(let i=0;i<7;i++){const a=x+w*(.12+.112*i);for(let j=0;j<12;j++)t.blob(a+w*.0093*j,y0+h*(.03+.045*Math.sin(j/11*Math.PI)),h*.010,h*.010,t.pick(['#d87a7a','#e8c050','#7a8a4a','#c8503c']))}
  F('gany',.17,.985,{f:-1,loin:'#c8a04a',dress:'#d8a850',cloak:'#7a3a5a',z:.86});F('hora',.47,1.0,{f:1,dress:'#4f84a0',cloak:'#e0b058',hair:'#7a4024',z:.80});F('archer',.80,.985,{f:1,loin:'#a84a34',cloak:'#a84a34',hair:'#4a2a1a',z:.84,opt:{drop:[4,6,13]}});
  for(const [a,b,f] of [[.31,.17,1],[.50,.11,-1],[.68,.20,1]]){const p=t.figure(x+w*a,y+h*(b+.10),s*.50,'fly',{putto:1,f,loin:t.pick(['#d87a8a','#7a9ac0','#e0b860']),wcol:'#ece0cc'});for(let j=0;j<7;j++)t.blob(p.w1[0]+t.r(-20,20),p.w1[1]+t.r(6,70),h*.008,h*.007,t.pick(['#e88a8a','#f4e0d0','#e0b04a']))}}
/** Horses in the great pictures come from the model as well. */
export {beast};
