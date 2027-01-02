// Number 11, the White Palace: a full house in 1893, an almost empty one today. What is known and what is guessed: study/rooms.md.
import {M} from './geo.js';import {clamp} from './base.js';import {sheet} from './plates.js';import {SHEET11,AR11} from './paint11.js';import {kit} from './own.js';import {cells,ARG} from './gallery.js';
export const SH={...SHEET11,...cells(0,2165,800,435,['g1','g7','g3','g6']),...cells(810,2355,860,345,['gS','gH','gN']),...cells(3040,2180,1050,435,['gC','g4','g5','g8'])},AR={...ARG,...AR11};
const S=M.stone,P=M.plaster,SL='#4a4f54',IR='#26282a';
export function own11(X){const {g,m,B,side,doorsOf,gaps,floor,u,small}=X,st=sheet('11',SH,small,3072),k=kit(X,st),{rod,vault,plain,walls,hangings,damask,pic,evening,hang,sets,curtains,row,V,GO}=k,now=u>7.52,mb='#ded8cc',O={sheet:st};
  const fl=(r,y)=>floor(now&&r.k?{...r,fl:3}:r,y);
  O.atr=(r,y,h)=>{fl(r,y);const sp=y+h*.62;walls(r,y,h*.62+.02,{col:'#e0dacb'});vault(r,y,h,'plain',{cx:2,cy:2,k:.78,bays:{F:3,B:3,L:4,R:4}},{sp,rimR:.03});for(const q of 'LR'){const f=side(r.r,q);g.at(f.x,0,f.z,f.k,()=>{for(let i=0;i<=4;i++)m.pilaster(clamp(f.w*i/4,.28,f.w-.28),y,sp-.06,0,.48,mb,'ion',{out:.12,aux:3})})}hang(r,y+3.6,13.3,5);evening(r,y);sets(r,y)};
  const up=(r,y,h)=>{const sp=y+h*.70,C=r.id==='hall'?1.9:1.3;fl(r,y);walls(r,y,h*.70+.02,now?{col:'#d4d3cc',dado:0}:{col:'#d8cdb4'});if(now)plain(r,y,h,{cx:C,cy:C,k:0,bays:{}},sp,'#e2e1da');else{vault(r,y,h,'vlt',{cx:C,cy:C,k:0},{sp,corb:'#e0d8c4'});X.chandelier((r.r[0]+r.r[2])/2,y+2.9,-(r.r[1]+r.r[3])/2,y+h,r.id==='hall'?1.3:.9)}
    if(now)for(const q of 'FBLR'){const f=side(r.r,q);g.at(f.x,0,f.z,f.k,()=>{rod([.25,sp-.12,.12],[f.w-.25,sp-.12,.12],.016,IR,M.metal,6);for(let x=.5;x<f.w;x+=1.9)rod([x,sp-.12,.01],[x,sp-.12,.12],.010,IR,M.metal,5)})}evening(r,y);sets(r,y)};
  O.hall=O.l1=O.r1=up;
  /** A slab of slate that stands a hand's breadth off the wall, and the picture on it. */
  const slab=(x,y,w,h,n,ph,o={})=>{B(x,y+h/2,.10,w,h,.045,SL,S,{aux:3,ao:.95});for(const a of [-1,1])for(const b of [.2,.8])rod([x+a*w*.38,y+h*b,0],[x+a*w*.38,y+h*b,.08],.02,IR,M.metal,6);pic(x,y+(h-ph)/2,ph*AR11[n],ph,n,{style:'thin',z:.155,...o})};
  const L93={hall:['party','mars','g7','harvest','saints','gC','night','g3','cato','annun','gS','g6','spit','g5','cecilia','gH'],l1:['cato','g4','night','gN','harvest','g1','cecilia','gC','g8','annun','gS','saints'],r1:['g5','harvest','gH','spit','g7','annun','night','g3','mars','gC','saints','g6']};
  const L26={hall:{F:[],L:['mars','cecilia','cato'],R:['harvest','saints','night'],B:['cecilia','cato']},l1:{F:[],L:['night'],R:['spit','annun']},r1:{F:[],L:['night','saints'],R:['harvest'],B:['cato']}};
  O.dress=(r,q,f,y,h,holes)=>{if(!r.k)return;const hi=y+h-.18,win=(r.ext??'').includes(q),c={hall:'#6a3430',l1:'#5a6248',r1:'#7a6238'}[r.id];
    if(!now){hangings(f,y+.95,hi,holes,c,M.cloth,{band:'#b89a58'});row(f,holes,y,hi,L93[r.id],'FBLR'.indexOf(q),{two:1,style:'gilt',label:1,ar:AR,big:r.id==='hall'?1.15:1});if(win)for(const t of holes)if(t[1]>y+.3)curtains((t[0]+t[2])/2,t[2]-t[0],Math.min(hi-.1,t[3]+.06),y+.06,c);return}
    if(r.id==='l1'&&q==='B'){slab(f.w/2,y+.45,2.9,2.75,'ecce',1.45);return}
    if(r.id==='r1'&&q==='B'){slab(f.w/2,y+.5,2.7,2.3,'poly',1.75);return}
    if(r.id==='hall'&&q==='B'){for(const [a,b] of gaps(f.w,holes.map(t=>[t[0]-.3,t[2]+.3])))if(b-a>3)slab((a+b)/2,y+.75,3.7,2.1,a<1?'party':'harvest',a<1?1.45:1.5);return}
    const L=L26[r.id][q]??[];if(L.length){const seg=gaps(f.w,holes.map(t=>[t[0]-.4,t[2]+.4]));let i=0;for(const [a,b] of seg){const n=Math.min(2,Math.floor((b-a)/2.7));for(let j=0;j<n&&i<L.length;j++,i++){const x=a+(b-a)*(j+.5)/n,nm=L[i],H=Math.min(1.5,1.9/AR11[nm]);pic(x,y+1.62-H/2,H*AR11[nm],H,nm,{style:'thin',cord:hi-.02,label:1,z:.09})}}}
    if(win)for(const t of holes)if(t[1]>y+.3){const w=t[2]-t[0]+.5,x0=t[0]-.25;for(let i=0;i<9;i++)B(x0+w*(i+.5)/9,(t[3]+y)/2+.12,.10,w/9*.52,t[3]-y-.05,.012,'#e4e0d4',M.cloth,{ao:1.05})}};
  return O}
