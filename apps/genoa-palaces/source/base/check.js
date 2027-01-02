// Reads the data before anybody else does, and says in plain words what is wrong with it.
import {LIVES,IFS} from './events.js';
const near=(a,L)=>{const d=(a,b)=>{const m=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=m[0];m[0]=i;for(let j=1;j<=b.length;j++){const q=m[j];m[j]=Math.min(q+1,m[j-1]+1,p+(a[i-1]!==b[j-1]));p=q}}return m[b.length]};const b=[...L].sort((x,y)=>d(a,x)-d(a,y))[0];return b&&d(a,b)<=3?` Do you mean "${b}"?`:''};
/** things: the list; effects: as in events.js, each with needs: {name: list of what it may be, or a test} and perhaps lives, the only ones it can have; whens: what can happen to a thing; more(thing, say): what only this story knows. */
export function check(things,{effects,whens,more=()=>{}}){
  const bad=[],seen=new Set(),ids=new Set(),names=Object.keys(effects);
  for(const t of things){const say=s=>bad.push(`${t.id??'a thing without a name'}: ${s}`);if(!t.id){say('it needs an id');continue}for(const y of t.years??['']){if(seen.has(t.id+'@'+y))say('two things have this id');seen.add(t.id+'@'+y)}ids.add(t.id);
    try{if(JSON.stringify(t)!==JSON.stringify(JSON.parse(JSON.stringify(t)))||Object.values(t).some(v=>typeof v==='function'))say('there is code in it; only names, numbers and words may be')}catch{say('it cannot be written down as plain data')}}
  for(const t of things){if(!t.id)continue;const say=s=>bad.push(`${t.id}: ${s}`);
    for(const [w,L] of Object.entries(t.on??{})){if(!whens.includes(w)){say(`nothing called "${w}" can happen to it.${near(w,whens)}`);continue}if(!Array.isArray(L)){say(`"${w}" needs a list`);continue}
      for(const a of L){const E=effects[a.do];if(!E){say(`there is no effect "${a.do}".${near(String(a.do),names)}`);continue}
        if(a.life&&!LIVES.includes(a.life))say(`${a.do}: "${a.life}" is not one of ${LIVES.join(', ')}`);if(a.life&&E.lives&&!E.lives.includes(a.life))say(`${a.do}: it can only last as ${E.lives.join(' or ')}`);if(a.life&&(E.once||E.fact))say(`${a.do} is over at once, it has no life`);if(a.target&&a.target!=='self'&&!ids.has(a.target))say(`${a.do}: there is no thing "${a.target}".${near(a.target,ids)}`);if(a.over!==undefined&&!(a.over>=0))say(`${a.do}: over must be a number of seconds`);
        for(const [k,v] of Object.entries(a.if??{})){if(!IFS[k])say(`${a.do}: one cannot ask "${k}".${near(k,Object.keys(IFS))}`);else if(v!=='self'&&!ids.has(v))say(`${a.do}: there is no thing "${v}".${near(v,ids)}`)}
        for(const [k,ok] of Object.entries(E.needs??{})){const v=a[k];if(typeof ok==='function'?!ok(v):!ok.includes(v))say(`${a.do}: ${k} cannot be ${JSON.stringify(v)}.${typeof ok!=='function'&&typeof v==='string'?near(v,ok):''}`)}
        for(const k of Object.keys(a))if(!['do','if','life','target','over',...Object.keys(E.needs??{})].includes(k))say(`${a.do}: nobody reads "${k}"`)}}
    more(t,say)}
  return bad}
