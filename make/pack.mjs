// Takes the ready-made bodies, sculptures and painters' models out of the code: src/{baked,clay,wax}.js become small lists of places, the numbers themselves go to data/*.bin. Runs once; round4/ holds the files it starts from.
import f from 'fs';import z from 'zlib';import {execFileSync} from 'child_process';
const read=(n,H,D)=>{const s=f.readFileSync(`round4/${n}.js`,'utf8'),g=(k)=>{const i=s.indexOf('export const '+k+'=')+14+k.length;return i};const hs=g(H),he=s.indexOf(';\nexport const '+D)>0?s.indexOf(';\nexport const '+D):s.indexOf(';export const '+D);const ds=g(D)+1,q=s[ds-1],de=s.indexOf(q,ds);return [JSON.parse(s.slice(hs,he)),z.inflateRawSync(Buffer.from(s.slice(ds,de),'base64'))]};
const who=JSON.parse(f.readFileSync('out/who.json')).first,late={lime:1,strozzi:1,centurione:1,ladyv:2};
const [H,B]=read('baked','HEAD','DATA'),names=Object.keys(H),order=names.map(k=>H[k].p).concat(B.length),parts=[[],[],[],[]],off=[0,0,0,0],head=[{},{},{},{}];
names.forEach((k,i)=>{const b=k.replace(/_$/,''),a=who[b],g=a===undefined?late[b]??3:a<2.4?0:a<5?1:a<8?2:3,h=H[k],sub=B.subarray(h.p,order[i+1]),n={};if(order[i+1]<=h.p)throw Error('order');for(const q in h)n[q]=q==='n'||q==='m'?h[q]:h[q]-h.p+off[g];head[g][k]=n;parts[g].push(sub);off[g]+=sub.length});
parts.forEach((p,i)=>f.writeFileSync(`data/folk${i}.raw`,Buffer.concat(p)));f.writeFileSync('src/baked.js','// Where each body lies in data/folk0..3.bin, by the time at which it is first needed. Made by make/pack.mjs.\nexport const HEADS='+JSON.stringify(head)+';\n');
const [HC,BC]=read('clay','HEAD','DATA');f.writeFileSync('data/clay.raw',BC);f.writeFileSync('src/clay.js','export const HEAD='+JSON.stringify(HC)+';\n');
const [HW,BW]=read('wax','WAX','WDATA');f.writeFileSync('data/wax.raw',BW);f.writeFileSync('src/wax.js','export const WAX='+JSON.stringify(HW)+';\n');
const L=['folk0','folk1','folk2','folk3','clay','wax'];console.log(head.map(h=>Object.keys(h).join(' ')).join('\n'));
