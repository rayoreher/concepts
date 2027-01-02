// Which body is first needed when, in the time of the walk. Everybody else belongs to the days one stays.
import * as T from 'three';import {crowd} from '../src/crowd.js';
const V=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==='then'?undefined:V(),apply:()=>V(),construct:()=>V(),set:()=>true});
const first={},see=(k,a)=>{first[k]=Math.min(first[k]??99,a)};const made=[];
const mk=k=>{const g=()=>new T.Group(),p={k,root:g(),b:new Proxy({},{get:()=>g()}),hold(){},lod(){},pose(){},show:{x:0,y:0},mesh:{material:{}}};made.push(p);return p};
const {FOLK,RO}=crowd({mk,mat:new T.MeshBasicMaterial(),sack:g1(),par:g1(),add(){}});function g1(){return new T.Group()}
const out=new Set();for(const f of FOLK){see(f.p.k,f.a);out.add(f.p)}for(const [m,a] of RO)for(const d of m.userData.riders??[]){see(d.k,a);out.add(d)}console.log(JSON.stringify({first,lost:made.filter(p=>!out.has(p)).map(p=>p.k)}));
