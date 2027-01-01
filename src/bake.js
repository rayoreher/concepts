// Runs once in node: sculpts the people and packs them small.
import {sculpt} from './people.js';import {CAST} from './cast.js';import fs from 'fs';import zlib from 'zlib';
const out=[],head={};let off=0;
/** Differences from the point before, folded so small ones are small, and like bytes laid beside like. */
const add=(a,s)=>{for(let i=a.length-1;i>=s;i--)a[i]-=a[i-s];if(a.BYTES_PER_ELEMENT===2){const z=new Uint16Array(a.length),I=new Int16Array(a.buffer,a.byteOffset,a.length);for(let i=0;i<a.length;i++)z[i]=(I[i]<<1)^(I[i]>>15);a=z}const b=Buffer.from(a.buffer,a.byteOffset,a.byteLength),S=s*a.BYTES_PER_ELEMENT,n=b.length/S,o=Buffer.alloc(b.length);for(let i=0;i<n;i++)for(let j=0;j<S;j++)o[j*n+i]=b[i*S+j];out.push(o);const at=off;off+=o.length;return at};
// each look twice: k for near by, k_ with a third of the points for far away
for(const [k,L] of Object.entries(CAST).flatMap(([k,L])=>[[k,L],[k+'_',L]])){const g=sculpt(L,k.endsWith('_')?3.3:1.95),A=g.attributes,n=A.position.count,p=new Int16Array(n*3).map((_,i)=>Math.round(A.position.array[i]*2000)),nn=new Int8Array(n*4),c=new Uint8Array(n*4),si=new Uint8Array(A.skinIndex.array),sw=new Uint8Array(A.skinWeight.array.map(v=>Math.round(v*15)*17));for(let i=0;i<n;i++){for(let j=0;j<3;j++){nn[i*4+j]=Math.round(A.normal.array[i*3+j]*15)*8;c[i*4+j]=Math.round(Math.sqrt(A.color.array[i*3+j])*255)}nn[i*4+3]=Math.round(A.ao.array[i]*31)*4;c[i*4+3]=Math.round(A.ro.array[i]*255)}
  for(let i=0;i<n;i++)for(let j=0;j<4;j++)if(!sw[i*4+j])si[i*4+j]=0;
  const T=[];for(let i=0;i<g.index.count;i+=3){let [a,b,d]=[0,1,2].map(j=>g.index.array[i+j]);while(a>b||a>d)[a,b,d]=[b,d,a];T.push([a,b,d])}T.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const ix=new Uint16Array(T.flat());for(let i=0;i<ix.length;i+=3){ix[i+2]-=ix[i+1];ix[i+1]-=ix[i]}
  if(n>65535)throw k;head[k]={n,m:ix.length,p:add(p,3),nn:add(nn,4),c:add(c,4),si:add(si,4),sw:add(sw,4),ix:add(ix,3)};console.log(k,n,'points',ix.length/3,'triangles')}
const z=zlib.deflateRawSync(Buffer.concat(out),{level:9});fs.writeFileSync(process.argv[2],'export const HEAD='+JSON.stringify(head)+';export const DATA="'+z.toString('base64')+'";');console.log('packed',z.length);
