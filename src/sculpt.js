// Clay. A shape is a function that says how far a point is from it; this turns it into one smooth skin, with its shaded hollows and the bones each point follows.
import * as T from 'three';
import {clamp,mix} from './base.js';
export const len=(x,y,z)=>Math.sqrt(x*x+y*y+z*z);
export const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
export const smax=(a,b,k)=>-smin(-a,-b,k);
/** A limb: thick r1 at a, r2 at b. */
export const limb=(p,a,b,r1,r2)=>{const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],px=p[0]-a[0],py=p[1]-a[1],pz=p[2]-a[2],t=clamp((px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz));return len(px-bx*t,py-by*t,pz-bz*t)-mix(r1,r2,t)};
export const egg=(p,c,r)=>{const x=(p[0]-c[0])/r[0],y=(p[1]-c[1])/r[1],z=(p[2]-c[2])/r[2],k=len(x,y,z);return (k-1)*Math.min(r[0],r[1],r[2])*(k<1?1:1)};
/** Rings one above the other: [y, half width, half depth, forward]. */
export const loft=(R,wob)=>p=>{const y=p[1],n=R.length-1;let i=0;while(i<n-1&&y<R[i+1][0])i++;const a=R[i],b=R[i+1];let t=clamp((y-a[0])/(b[0]-a[0]));t=t*t*(3-2*t)*.5+t*.5;const rx=mix(a[1],b[1],t),rz=mix(a[2],b[2],t),x=p[0]/rx,z=(p[2]-mix(a[3]??0,b[3]??0,t))/rz,k=Math.hypot(x,z),d=(k-1)*Math.min(rx,rz)*.9+(wob?wob(p,Math.atan2(p[0],p[2])):0);return smax(d,Math.max(y-R[0][0],R[n][0]-y),.016)};
const hs=(x,y,z)=>{let h=Math.imul(x,374761393)^Math.imul(y,668265263)^Math.imul(z,2147483647-977);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
export const noise=(x,y,z)=>{const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),s=t=>t*t*(3-2*t),u=s(x-X),v=s(y-Y),w=s(z-Z),g=(i,j,k)=>hs(X+i,Y+j,Z+k);return mix(mix(mix(g(0,0,0),g(1,0,0),u),mix(g(0,1,0),g(1,1,0),u),v),mix(mix(g(0,0,1),g(1,0,1),u),mix(g(0,1,1),g(1,1,1),u),v),w)*2-1};
/** parts: {d:p=>distance, c:colour, k:softness of its joint, w:p=>[[bone,weight]..], rough}. Returns one skin. */
export function skin(parts,all,[x0,y0,z0],[x1,y1,z1],cell){
  const nx=Math.ceil((x1-x0)/cell)+1,ny=Math.ceil((y1-y0)/cell)+1,nz=Math.ceil((z1-z0)/cell)+1,F=new Float32Array(nx*ny*nz),q=[0,0,0];
  const mk=S=>(x,y,z)=>{q[0]=x;q[1]=y;q[2]=z;let d=9;for(const s of S){const e=s.d(q);d=s.cut?-smin(-d,e,s.k||1e-4):s.k?smin(d,e,s.k):Math.min(d,e)}return d},f=mk(parts),fa=mk(all);
  for(let k=0,o=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++,o++)F[o]=f(x0+i*cell,y0+j*cell,z0+k*cell);
  const id=new Int32Array(nx*ny*nz).fill(-1),P=[],I=[],dx=1,dy=nx,dz=nx*ny,E=[];for(let a=0;a<8;a++)for(const b of [1,2,4])if(!(a&b))E.push([a,a|b]);
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const o=i+j*dy+k*dz;let m=0;for(let a=0;a<8;a++)if(F[o+(a&1)+(a>>1&1)*dy+(a>>2)*dz]<0)m|=1<<a;if(!m||m===255)continue;let n=0,X=0,Y=0,Z=0;
    for(const [a,b] of E){if((m>>a&1)===(m>>b&1))continue;const A=F[o+(a&1)+(a>>1&1)*dy+(a>>2)*dz],B=F[o+(b&1)+(b>>1&1)*dy+(b>>2)*dz],t=A/(A-B);X+=mix(a&1,b&1,t);Y+=mix(a>>1&1,b>>1&1,t);Z+=mix(a>>2,b>>2,t);n++}
    id[o]=P.length/3;P.push(x0+(i+X/n)*cell,y0+(j+Y/n)*cell,z0+(k+Z/n)*cell);
    const quad=(a,b,c,d,flip)=>{if(a<0||b<0||c<0||d<0)return;flip?I.push(a,c,b,a,d,c):I.push(a,b,c,a,c,d)};
    if(j&&k){const s=F[o]<0;if(s!==F[o+dx]<0)quad(id[o-dy-dz],id[o-dz],id[o],id[o-dy],!s)}
    if(i&&k){const s=F[o]<0;if(s!==F[o+dy]<0)quad(id[o-dx-dz],id[o-dx],id[o],id[o-dz],!s)}
    if(i&&j){const s=F[o]<0;if(s!==F[o+dz]<0)quad(id[o-dx-dy],id[o-dy],id[o],id[o-dx],!s)}}
  const n=P.length/3,N=new Float32Array(n*3),C=new Float32Array(n*3),AO=new Float32Array(n),RO=new Float32Array(n),SI=new Uint16Array(n*4),SW=new Float32Array(n*4),col=parts.map(s=>new T.Color(typeof s.c==='string'?s.c:'#fff')),tc=new T.Color(),h=cell*.55;
  for(let v=0;v<n;v++){let x=P[v*3],y=P[v*3+1],z=P[v*3+2],gx,gy,gz;for(let r=0;r<2;r++){const d=f(x,y,z);gx=f(x+h,y,z)-f(x-h,y,z);gy=f(x,y+h,z)-f(x,y-h,z);gz=f(x,y,z+h)-f(x,y,z-h);const l=len(gx,gy,gz)||1,m=l/(2*h);gx/=l;gy/=l;gz/=l;if(!r){const s=clamp(d/Math.max(m,.4),-cell*.7,cell*.7);x-=gx*s;y-=gy*s;z-=gz*s}}
    P[v*3]=x;P[v*3+1]=y;P[v*3+2]=z;N[v*3]=gx;N[v*3+1]=gy;N[v*3+2]=gz;
    let ao=0,w=1;for(const s of [.02,.05,.11]){ao+=w*Math.max(0,s-Math.max(0,fa(x+gx*s,y+gy*s,z+gz*s)))/s;w*=.7}AO[v]=clamp(1-ao*.62,.12,1);
    q[0]=x;q[1]=y;q[2]=z;const ds=parts.map(s=>s.cut?9:s.d(q)),dm=Math.min(...ds),near=ds.indexOf(dm);if(typeof parts[near].c==='function')tc.set(parts[near].c(q));else tc.copy(col[near]);C[v*3]=tc.r;C[v*3+1]=tc.g;C[v*3+2]=tc.b;RO[v]=parts[near].rough??.86;
    const W={};parts.forEach((s,i)=>{if(!s.w)return;const e=Math.exp(-(ds[i]-dm)/.012);if(e<.02)return;for(const [b,k] of s.w(q))W[b]=(W[b]??0)+k*e});const L=Object.entries(W).sort((a,b)=>b[1]-a[1]).slice(0,4),sum=L.reduce((a,b)=>a+b[1],0)||1;L.forEach(([b,k],i)=>{SI[v*4+i]=+b;SW[v*4+i]=k/sum})}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('color',new T.BufferAttribute(C,3));g.setAttribute('ao',new T.BufferAttribute(AO,1));g.setAttribute('ro',new T.BufferAttribute(RO,1));g.setAttribute('skinIndex',new T.BufferAttribute(SI,4));g.setAttribute('skinWeight',new T.BufferAttribute(SW,4));g.setIndex(I);return g}
