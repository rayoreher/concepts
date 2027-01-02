// The heavy work, away from the page: walls and houses, noise and ground, and unpacking. Nothing with curved cut-outs is painted here: browsers give those jagged edges on a canvas outside the page.
import * as T from 'three';import {Geo,only,share} from './geo.js';import {clay} from './carve.js';import {fronts} from './front.js';import {street} from './street.js';import {town,squares} from './town.js';import {things} from './life.js';import {noise} from './matter.js';import {map} from './ground.js';import {unpack} from './skins.js';import {unlzma} from './lzma.js';
globalThis.document??={createElement:()=>new OffscreenCanvas(1,1)};
const m0=new T.MeshBasicMaterial(),get=async u=>{for(let i=0;;i++)try{const r=await fetch(u);if(!r.ok)throw Error(u+' '+r.status);return new Uint8Array(await r.arrayBuffer())}catch(e){if(i>2)throw e;await new Promise(r=>setTimeout(r,600*(i+1)))}};
/** Corners to come, in the opening and in all. */
const MANY={street:[302000,1573200],town:[1074000,2949000]};
const walls=(job,part,half=null)=>{const g=new Geo(MANY[job][part]*(half===null?1:.56)|0),lamps=[];let G;if(job==='street'){fronts(g);street(g,lamps);G=g.build(m0,18,m0)}else{town(g,lamps,half);if(half!==0){squares(g,lamps);things(g)}G=g.build(m0,32,m0,null,true)}
 const a=G.children[0].geometry.attributes,S=share(a.aT.array,a.aP.array,a.aK.array),A={p:a.position.array,n:a.normal.data.array,c:a.color.data.array,...S},M=G.children.map(m=>{const b=m.geometry.boundingBox;return {i:m.geometry.index.array,b:[...b.min.toArray(),...b.max.toArray()],u:m.userData}});
 postMessage({job,part:half===1?'0b':part,A,M,lamps},[...Object.values(A).map(x=>x.buffer),...M.map(m=>m.i.buffer)])};
/** One job after the other, in the order given, though their files are fetched all at once: the page closes this worker when the last is done. */
let line=Promise.resolve();onmessage=({data})=>{const file=data.url?get(data.url):null;file?.catch(()=>{});line=line.then(()=>work(data,file))};
const work=async({job,small,raw,part,until,half},file)=>{try{
 if(job==='street'||job==='town'){const B=unlzma(new Uint8Array(raw));clay(B);if(job==='street')postMessage({job:'clay',B},[B.buffer]);only(until);walls(job,0,half);if(half!==1){only(Infinity);walls(job,1)}}
 else if(job==='land'){const n=noise();postMessage({job:'noise',n},n.map(a=>a.buffer));const g=map(small);postMessage({job,g},g.map(a=>a[0].buffer))}
 else if(job==='folk'){const o=unpack(part,unlzma(raw?new Uint8Array(raw):await file));postMessage({job,part,o},Object.values(o).flatMap(b=>Object.values(b).map(a=>a.buffer)))}
 else if(job==='raw'){const B=unlzma(await file);postMessage({job,B},[B.buffer])}}catch(x){postMessage({job,part,bad:String(x?.stack??x)})}};
