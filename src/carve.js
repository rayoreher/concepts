// Every figure, mask and garland of the street, modelled beforehand (model.js) and here set in place.
import {HEAD,DATA} from './clay.js';import {clamp,hash} from './base.js';import {M} from './geo.js';
const S=M.stone,PI=Math.PI,sub=(a,b)=>a.map((v,i)=>v-b[i]),nrm=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)},shop=new Map();
export const SHAPES=Object.keys(HEAD).filter(k=>k.endsWith('0')).map(k=>k.slice(0,-1));
/** Unpacks the carved pieces; to be awaited once before anything is built. */
export async function clay(){const b=Uint8Array.from(atob(DATA),c=>c.charCodeAt(0)),B=new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
  const get=(C,at,len,s)=>{const a=new C(len),S=s*a.BYTES_PER_ELEMENT,o=new Uint8Array(a.buffer),n=o.length/S;for(let j=0;j<S;j++)for(let i=0,q=at+j*n;i<n;i++)o[i*S+j]=B[q+i];if(a.BYTES_PER_ELEMENT===2)for(let i=0;i<len;i++){const z=a[i]&65535;a[i]=(z>>>1)^-(z&1)}for(let i=s;i<len;i++)a[i]+=a[i-s];return a};
  for(const [k,h] of Object.entries(HEAD)){const n=h.n,q=get(Int16Array,h.p,n*3,3),p=new Float32Array(n*3),N=get(Int8Array,h.nn,n*4,4),nn=new Float32Array(n*3),ao=new Float32Array(n),i=get(Uint16Array,h.ix,h.m,3);for(let j=0;j<n*3;j++)p[j]=q[j]/2000;for(let j=0;j<n;j++){for(let e=0;e<3;e++)nn[j*3+e]=N[j*4+e]/120;ao[j]=N[j*4+3]/124}for(let j=0;j<h.m;j+=3){i[j+1]+=i[j];i[j+2]+=i[j+1]}shop.set(k,{p,n:nn,ao,i})}}
export const shape=(key,lod=1)=>shop.get(key+lod);
/** Puts carved pieces into a body of pieces g. */
export function carver(g,lod=1){
  const put=(key,x,y,z,s,col,{f=1,aux=0,lod:l=lod,turn=0,kind=S,map,sy=s}={})=>{const c=Math.cos(turn),n=Math.sin(turn);g.clay(shape(key,l),map??((p,q)=>{const X=p[0]*f*s,Z=p[2]*s;q[0]=x+X*c+Z*n;q[1]=y+p[1]*sy;q[2]=z-X*n+Z*c}),col,kind,{aux,flip:f<0,own:[x,y,z],seed:hash(x,y,z)})};
  return {put,
    mask:(x,y,z,s,col,lion=0,o={})=>put(lion?'lion':'mask',x,y,z,s*(lion?1.1:.92),col,o),
    statue:(x,y,z,h,col,pose='stand',f=1,aux=0,o={})=>{const k=pose==='stand'&&hash(x,y)<.45?'woman':pose;put(k,x,y,z+(k==='lie'?.05*h:0),h/(k==='hold'?1.75:k==='lie'?1.55:k==='putto'?1.0:1.80),col,{f,aux,...o})},
    bust:(x,y,z,s,col,o={})=>put(hash(x,z,y)<.5?'busto':'bustd',x,y,z,s,col,o),
    shield:(x,y,z,s,col,o={})=>put('arms',x,y,z,s*1.02,col,o),
    trophy:(x,y,z,s,col,o={})=>put('trophy',x,y,z,s,col,o),
    garland:(x0,x1,y,z,sag,col,n=11,r=.07,o={})=>{const L=Math.hypot(x1-x0,sag*1.6),N=Math.max(1,Math.round(L/(r*6.6))),sh=shape('fruit',o.lod??lod),C=t=>[x0+(x1-x0)*t,y-sag*Math.sin(t*PI)],T=t=>{const a=x1-x0,b=-sag*PI*Math.cos(t*PI),l=Math.hypot(a,b)||1;return [a/l,b/l]};for(let i=0;i<N;i++)g.clay(sh,(p,q,d)=>{const t=clamp((i+clamp(p[0]/6))/N),c=C(t),e=T(t),w=d?1:r*(.62+.58*Math.sin(t*PI));if(d){q[0]=p[0]*e[0]-p[1]*e[1];q[1]=p[0]*e[1]+p[1]*e[0];q[2]=p[2]}else{q[0]=c[0]-p[1]*w*e[1];q[1]=c[1]+p[1]*w*e[0];q[2]=z+.03+p[2]*w}},col,S,{aux:o.aux??0,own:[(x0+x1)/2,y-sag,z],seed:hash(x0,i,y),nmap:1,flip:x1<x0})},
    /** a garland between any two places */
    swag:(P0,P1,sag,r,col,o={})=>{const a=sub(P1,P0),L=Math.hypot(...a),N=Math.max(1,Math.round(L/(r*6.6))),sh=shape('fruit',o.lod??lod),h=nrm([a[2],0,-a[0]]),X=nrm(a);for(let i=0;i<N;i++)g.clay(sh,(p,q)=>{const t=clamp((i+clamp(p[0]/6))/N),w=r*(.62+.58*Math.sin(t*PI));for(let j=0;j<3;j++)q[j]=P0[j]+a[j]*t+h[j]*(p[2]-.3)*w+(j===1?p[1]*w-sag*Math.sin(t*PI):0)},col,S,{aux:o.aux??0,own:P0,seed:hash(P0[0],i,P0[2])})}}}
