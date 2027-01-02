// The things one can look at closely: finds them on the walls, hears the click, and shows what the data asks for. What happens when is said in genoa/museum.js, not here.
import {happenings} from '../base/events.js';import {EFFECTS} from './effects.js';import {MUSEUM,TEXTS,HOUSES} from './genoa/museum.js';import {hung} from './hung.js';import {clip} from './steps.js';import {clamp} from './base.js';import {toLocal} from './plan.js';
const PI=Math.PI,$=q=>document.querySelector(q);
/** S: the stay; arts: the pictures of the house one is in, as they hang; go: walks there. */
export function museum({S,arts,go,calm,narrow,u}){
  const box=$('#panel'),shut=$('#shutp'),more=$('#nextp'),tally=$('#tally');let here=null,want=null,was=null,list=[],lamp=null,page=null,back=null;
  const H=happenings({effects:EFFECTS,perform:(a,t)=>{if(a.do==='sound.play')clip(a.clip);else if(a.do==='walk.to')approach(t)},log:new URLSearchParams(location.search).has('events')?L=>{let e=$('#events');if(!e){e=document.createElement('pre');e.id='events';$('#stage').append(e)}e.textContent=L.join('\n')}:null});
  /** Each thing and the picture it is, for the house and year one stands in. Made once when the rooms come, not in every frame. */
  const find=()=>{const k=S.p&&!S.tr?arts():null,A=k;if(k===was)return;was=k;list=[];H.settle();want=null;if(!A)return;const p=S.p;for(const t of MUSEUM){if(t.house!==p.n||!t.years.includes(S.y))continue;const m=hung(p,t,A,u());if(m){m.t.place=`${t.house}.${t.room}@${S.y}`;list.push(m)}}};
  const of=id=>list.find(m=>m.t.id===id),open=()=>H.top('panel','page');
  /** To a good place before the picture, and a look at it: beside the text, not under it. */
  const approach=t=>{const m=of(t.id);if(!m)return;if(m.kind==='vault'){go(...m.go,m.k);S.aim={q:[m.x,m.z],f:m.k,ti:Math.min(Math.hypot(m.go[0]-m.x,m.go[1]-m.z)<2.7?50:38,Math.atan2(m.y-S.eye,Math.max(2,Math.hypot(m.go[0]-m.x,m.go[1]-m.z)))*180/PI-4),off:narrow()?0:9,t:0};return}if(m.kind==='thing'){let [x,z]=m.go??[];if(!m.go){const D=Math.max(1.5,m.w*1.1),X=S.x-m.x,Z=S.z-m.z,l=Math.hypot(X,Z)||1;x=m.x+X/l*D;z=m.z+Z/l*D}go(x,z,m.k);S.aim={q:[m.x,m.z],f:m.k,ti:Math.max(-24,Math.atan2(m.y-S.eye,Math.hypot(x-m.x,z-m.z))*180/PI-(narrow()?17:0)),off:narrow()?0:11,t:0};return}const D=narrow()?clamp(Math.max(m.h*2.2,m.w*2.6),2,4):clamp(Math.max(m.h*1.15,m.w*1.1)+.5,1.9,3.6),x=m.x+m.nx*D,z=m.z+m.nz*D;go(x,z,m.k);S.aim={q:[m.x,m.z],f:m.k,ti:Math.atan2(m.y-S.eye,D)*180/PI-(narrow()?17:0),off:narrow()?0:11,t:0}};
  const press=(m,keys)=>{back=keys?document.activeElement:null;H.tell('press',m.t)},close=()=>{H.end('focus');S.aim=null;want=null};
  const seen=m=>H.facts.has(m.t.id+':seen'),here2=m=>m.k===S.f&&S.r?.id===m.t.room;
  /** What comes next on the tour: in this room first, then in the order of the data, beginning after the thing one has just seen. */
  const next=()=>{const i=list.findIndex(m=>m.t.id===open()?.owner),L=[...list.slice(i+1),...list.slice(0,Math.max(0,i))].filter(m=>!seen(m));return L.find(here2)??L[0]??null};
  more.addEventListener('click',e=>{const m=next();if(!m)return;back=e.detail===0?$('#y'):null;if(here2(m)){H.tell('press',m.t);return}H.end('focus');approach(m.t);want={id:m.t.id,t:0}});
  for(const n of ['pointerdown','click','wheel'])box.addEventListener(n,e=>e.stopPropagation());shut.addEventListener('click',close);
  const draw=()=>{const l=open(),k=l?.value??null;if(k===page)return;page=k;document.body.classList.toggle('reading',!!k);if(!k){const inside=box.contains(document.activeElement);box.classList.remove('open');box.inert=true;if(inside){back?.focus({preventScroll:true});if(!back||document.activeElement!==back)$('#y').focus({preventScroll:true})}return}const T=TEXTS[k],p=s=>{const e=document.createElement('p');e.textContent=s;return e};box.querySelector('h2').textContent=T.title;box.querySelector('.by').textContent=T.by;box.querySelector('.lines').replaceChildren(...T.lines.map(p),...(T.note?[Object.assign(p(T.note),{className:'note'})]:[]));{const n=list.filter(seen).length,q=next(),h=HOUSES[S.y+'.'+S.p?.n];tally.textContent=list.length>1?`${n} of ${list.length} seen in ${h?.title?'“'+h.title+'”':'this house'}`:'';more.hidden=!q;if(q)more.textContent='Next: '+q.t.call}box.inert=false;box.classList.add('open');box.scrollTop=0;if(back)shut.focus({preventScroll:true})};
  return {H,press,close,open,things:()=>list,lamp:()=>lamp,seen,
    /** How much of this house one has seen: [seen, all]. */
    count:()=>[list.filter(seen).length,list.length],
    /** Something in this room one has not yet looked at. */
    todo:()=>S.r?list.find(m=>here2(m)&&!seen(m))??null:null,
    /** Somebody walks by himself: then the tour does not go on alone. */
    free(){want=null},
    /** What the look from o along d meets: the nearest thing in the room where one stands; from another room a wall could be between. */
    hit(o,d){let b=null;for(const m of list){if(m.k!==S.f||S.r?.id!==m.t.room)continue;if(m.kind!=='picture'){/* a thing, or the stand of a ceiling: a box that is turned to the eye; and the ceiling itself, if one looks well up */const [X,Y,Z,w,h]=m.kind==='vault'?[...m.stand,.9,.6]:[m.x,m.y,m.z,m.w,m.h],q=(X-o.x)*d.x+(Y-o.y)*d.y+(Z-o.z)*d.z;if(q>.3&&q<11&&(!b||q<b.t)&&Math.hypot(o.x+d.x*q-X,o.z+d.z*q-Z)<w/2&&Math.abs(o.y+d.y*q-Y)<h/2)b={...m,t:q,m};else if(m.kind==='vault'&&d.y>.45&&!b){const T=(m.y-.6-o.y)/d.y,[x,e]=toLocal(S.p,o.x+d.x*T,o.z+d.z*T),r=m.r.r;if(x>r[0]&&x<r[2]&&e>r[1]&&e<r[3])b={...m,t:T+4,m}}continue}const v=d.x*m.nx+d.z*m.nz;if(v>-.08)continue;const t=((m.x-o.x)*m.nx+(m.z-o.z)*m.nz)/v;if(t<.3||t>9||b&&t>b.t)continue;const x=o.x+d.x*t-m.x,y=o.y+d.y*t-m.y,z=o.z+d.z*t-m.z,e=.08;if(Math.abs(x*m.nz-z*m.nx)>m.w/2+e||Math.abs(y)>m.h/2+e)continue;b={...m,t,m}}return b},
    /** What one stands before. */
    near(){let b=null,bd=4.6;const c=Math.cos(S.b*PI/180),s=Math.sin(S.b*PI/180);for(const m of list){if(m.k!==S.f||S.r?.id!==m.t.room)continue;const V=m.kind==='vault',x=(V?m.stand[0]:m.x)-S.x,z=(V?m.stand[2]:m.z)-S.z,D=Math.hypot(x,z);if(D<(V?Math.min(bd,2.6):m.kind==='thing'?Math.min(bd,3.2):bd)&&(x*c+z*s)/D>(V?.72:.86)){b=m;bd=D}}return b},
    /** In every frame: what one has left ends, what has happened is done, and the page and the light follow. */
    step(dt){const at=S.on&&S.p&&!S.tr&&S.r?`${S.p.n}.${S.r.id}@${S.y}`:null;if(at!==here){if(here)H.end('room',here);here=at}find();H.drain();
      const l=open();if(l){const m=of(l.owner);if(!m||m.kind!=='vault'&&Math.hypot(m.x-S.x,m.z-S.z)>7.5&&!S.going?.())H.end('focus')}
      if(want){const m=of(want.id);if(!m)want=null;else if(here2(m)&&!S.going?.()){want=null;H.tell('press',m.t)}else if(!S.going?.()&&(want.t+=dt)>2)want=null}
      lamp=null;let best=0;for(const m of list){if(m.kind==='vault')continue;const v=H.glide('light',m.t.id,m.t.rest??0,dt,calm),D=Math.hypot(m.x-S.x,m.z-S.z),w=v/(1+D*.12);if(m.k===S.f&&D<14&&w>best){best=w;const q=.55+m.h*.42;if(m.kind==='thing'){const X=S.x-m.x,Z=S.z-m.z,l=Math.hypot(X,Z)||1;lamp=[m.x+X/l*.7,m.y+m.h*.5+.5,m.z+Z/l*.7,v*.7]}else lamp=[m.x+m.nx*q,m.y+m.h*.34,m.z+m.nz*q,v]}}draw()},
    /** When the stay is over: nothing stays open; what was seen is kept. */
    leave(){H.end('room');here=null;was=null;list=[];lamp=null;draw()}}}
