// The one place for events. Something happens to a thing ("press"); the thing says in its data what follows; here it is done, in order, once in each frame.
// Two kinds of memory are kept. Facts: what the visitor has done; they stay. Layers: what is different for a while (a light, a text); each has an end, and under it lies what the story says.
/** How long a change lasts: until one turns to something else, until one leaves the room (or its year), until the visit is over. */
export const LIVES=['focus','room','visit'];
/** What an effect may be asked first. */
export const IFS={seen:(facts,id)=>facts.has(id+':seen'),unseen:(facts,id)=>!facts.has(id+':seen')};
const self=(id,t)=>id===undefined||id==='self'?t.id:id;
/**
 * effects: by name, {life, prop, value} for a change that lasts, {once:true} for what is done and over, {fact:true} for what is remembered.
 * perform: does what is done and over.
 */
export function happenings({effects,perform=()=>{},log=null}){
  const queue=[],layers=[],facts=new Set(),shown=new Map(),last=[],note=(...a)=>{last.unshift(a.join('  '));last.length=Math.min(last.length,50);log?.(last)};
  const drop=test=>{for(let i=layers.length;i--;)if(test(layers[i])){note('ends',layers[i].owner,layers[i].prop);layers.splice(i,1)}};
  const todo=(t,e)=>{const L=t.on?.[e.when]??[],go=L.filter(a=>!a.if||Object.entries(a.if).every(([k,id])=>IFS[k](facts,self(id,t))));
    if(go.some(a=>(a.life??effects[a.do].life)==='focus'))drop(l=>l.life==='focus'&&l.owner!==t.id);
    for(const a of go){const E=effects[a.do];note(e.when,t.id,a.do);if(E.fact)facts.add(t.id+':'+a.fact);else if(E.once)perform(a,t);else{const target=E.target??self(a.target,t),l={owner:t.id,prop:E.prop,target,value:E.value(a),over:a.over??0,life:a.life??E.life,place:t.place};const i=layers.findIndex(q=>q.owner===l.owner&&q.prop===l.prop&&q.target===target);if(i>=0)layers.splice(i,1);layers.push(l)}}};
  return {facts,layers,last,
    /** Says that something happened. Nothing follows before the next frame. */
    tell:(when,thing)=>queue.push({when,thing}),
    /** Once in each frame. */
    drain:()=>{for(const e of queue.splice(0))todo(e.thing,e)},
    /** Ends what lasts only so long. 'focus'; 'room' with the place one has left, or nothing for all; 'visit'. */
    end:(life,place)=>{const n=LIVES.indexOf(life);drop(l=>LIVES.indexOf(l.life)<=n&&(place===undefined||l.place===place))},
    /** What holds now: the newest change, or what the story says. */
    top:(prop,target)=>{for(let i=layers.length;i--;)if(layers[i].prop===prop&&layers[i].target===target)return layers[i];return null},
    /** Forgets how far the numbers had come: what they belonged to is gone. */
    settle:()=>shown.clear(),
    /** The same for a number, which goes there in its own time. */
    glide(prop,target,base,dt,calm=false){const k=prop+' '+target,l=this.top(prop,target),to=l?l.value:base;let s=shown.get(k);if(!s){if(to===base)return base;shown.set(k,s={at:base,to:base,rate:0,over:0})}if(s.to!==to){s.over=l?l.over:s.over;s.to=to;s.rate=s.over&&!calm?Math.abs(to-s.at)/s.over:Infinity}s.at+=Math.sign(to-s.at)*Math.min(Math.abs(to-s.at),s.rate===Infinity?Infinity:s.rate*dt);const v=s.at;if(!l&&v===base)shown.delete(k);return v}}}
