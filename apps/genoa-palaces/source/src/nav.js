// Where one can walk: three floors of cells over the whole street. 0 is the street, the gardens and the ground floors with the stairs that rise from them; 1 and 2 are the upper floors. Two floors touch only in the doorway at the head of a stair.
import {clamp,mix} from './base.js';import {ways,PAL} from './plan.js';import {land,WALKS,inPoly} from './land.js';import {TOWN} from './town.js';import {tight} from './tight.js';
export const C=.25,X0=-92,Z0=-70,NX=2256,NZ=984,NF=3,N=NX*NZ;const BODY=.27,S2=1.414;
export const ix=(x,z)=>{const i=Math.floor((x-X0)/C),j=Math.floor((z-Z0)/C);return i<1||j<1||i>=NX-1||j>=NZ-1?-1:j*NX+i};
/** The open ground outside: the street, the squares at both ends and the lanes as far as one can see into them. */
export const GROUND=[[1.2,-4.5,258,4.6],[26.3,4,29.2,30],[58.7,4.5,62.4,30],[58.4,-30,61.5,-4],[93,4.5,95.7,24],[93.1,-24,95.9,-4],[125.5,-26,130.8,-4],[193.3,-28,194.6,-4],[221.3,-24,224.1,-4],[222,4,228,24]];
// the upper floors lie only within the palaces
const J0=Math.round((-46-Z0)/C),J1=Math.round((74-Z0)/C),I0=Math.round((-2-X0)/C),I1=Math.round((262-X0)/C),G=new Float32Array(N*NF),from=new Int32Array(N*NF),stamp=new Int32Array(N*NF);let run=0;
/** Works out the ground of a year: long, and only lists, so it can be done beside the page. navOver makes it into something one can ask. */
export function survey(u){
  const flo=Array.from({length:NF},()=>new Float32Array(N).fill(-99)),wall=Array.from({length:NF},()=>new Uint8Array(N)),sw=Array.from({length:NF},()=>new Uint8Array(N));
  const cells=(r,f)=>{const i0=Math.max(1,Math.ceil((r[0]-X0)/C-.5)),i1=Math.min(NX-2,Math.floor((r[2]-X0)/C-.5)),j0=Math.max(1,Math.ceil((r[1]-Z0)/C-.5)),j1=Math.min(NZ-2,Math.floor((r[3]-Z0)/C-.5));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)f(j*NX+i,X0+(i+.5)*C,Z0+(j+.5)*C)};
  for(const r of GROUND)cells(r,k=>{flo[0][k]=0});
  for(const w of WALKS){if(w.a&&u<w.a)continue;const xs=w.p.map(p=>p[0]),zs=w.p.map(p=>p[1]);cells([Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)],(k,x,z)=>{if(flo[0][k]<-9&&inPoly(x,z,w.p))flo[0][k]=land(x,z)})}
  for(const q of TOWN)if(u>=q.b&&u<q.d)cells([q.x0,q.z0,q.x1,q.z1],(k,x,z)=>{if(flo[0][k]>-9&&!(x>1.2&&x<256&&Math.abs(z)<4.6)&&inPoly(x,z,q.r))flo[0][k]=-99});
  const late=[];
  ways((f,r,y,b,e,top)=>{if(u<b||u>=e)return;cells(r,(k,x,z)=>{flo[f][k]=y(x,z);if(top)wall[f][k]=0})},(f,r,b,e,now)=>{if(u<b||u>=e)return;if(now)cells(r,k=>{wall[f][k]=1;flo[f][k]=-99});else late.push([f,r])},(f,r,g,b=-9,e=99)=>u>=b&&u<e&&cells(r,(k,x,z)=>{if(!PAL)return;const up=g(x,z);sw[f][k]=up?2:1;sw[f+1][k]=up?2:1}),u);
  for(const [f,r] of late)cells(r,k=>{wall[f][k]=1});
  const D=[],free=[],need=Math.ceil((BODY/C+.35)*8);
  for(let f=0;f<NF;f++){const d=new Uint8Array(N),F=flo[f],w=wall[f],a0=f?J0:1,a1=f?J1:NZ-1,b0=f?I0:1,b1=f?I1:NX-1;for(let j=a0;j<a1;j++)for(let i=b0;i<b1;i++){const k=j*NX+i;let ok=!w[k]&&F[k]>-9;if(ok)for(const q of [k+1,k+NX])if(F[q]>-9&&Math.abs(F[q]-F[k])>.42){ok=false;break}d[k]=ok?72:0}
    for(let j=a0;j<a1;j++)for(let i=b0;i<b1;i++){const k=j*NX+i;if(d[k])d[k]=Math.min(d[k],d[k-1]+8,d[k-NX]+8,d[k-NX-1]+11,d[k-NX+1]+11)}for(let j=a1-1;j>=a0;j--)for(let i=b1-1;i>=b0;i--){const k=j*NX+i;if(d[k])d[k]=Math.min(d[k],d[k+1]+8,d[k+NX]+8,d[k+NX+1]+11,d[k+NX-1]+11)}D.push(d);free.push(new Uint8Array(N))}
  tight(u<5?1625:u<8?1893:2026).forEach((L,f)=>{for(const k of L)D[f][k]=0});
  // only what can be reached from the middle of the street
  {const s=ix(100.1,.1),Q=[[0,s]];free[0][s]=1;while(Q.length){const [f,k]=Q.pop();for(const d of [1,-1,NX,-NX]){const q=k+d;if(!free[f][q]&&D[f][q]>=need){free[f][q]=1;Q.push([f,q])}}for(const g of [f-1,f+1])if(g>=0&&g<NF&&sw[f][k]&&sw[g][k]&&!free[g][k]&&D[g][k]>=need&&Math.abs(flo[f][k]-flo[g][k])<.3){free[g][k]=1;Q.push([g,k])}}}
  return {free,flo,sw,D}}
export const navFor=u=>navOver(survey(u));
export function navOver({free,flo,sw,D}){
  const at=(x,z,f=0)=>{const k=ix(x,z);return k>=0&&free[f][k]===1},open=(x,z,f=0)=>{const k=ix(x,z);return k>=0&&flo[f][k]>-9},floor=(x,z,f=0)=>{const k=ix(x,z);return k>=0&&flo[f][k]>-9?flo[f][k]:0},
  /** Which floor one is on after a step to x,z. */
  level=(x,z,f)=>{const k=ix(x,z);if(k<0||!sw[f][k])return f;const other=f+1<NF&&sw[f+1][k]&&Math.abs(flo[f+1][k]-flo[f][k])<.3?f+1:f>0&&sw[f-1][k]&&Math.abs(flo[f-1][k]-flo[f][k])<.3?f-1:-1;if(other<0)return f;const t=sw[f][k]===2?Math.max(f,other):Math.min(f,other);return free[t][k]?t:f},
  /** The other floor at a stair head, if one steps onto it here. */
  hop=(x,z,f)=>{const k=ix(x,z);if(k<0)return -1;for(const g of [f+1,f-1])if(g>=0&&g<NF&&free[g][k]&&(sw[f][k]||sw[g][k]))return g;return -1},
  near=(x,z,max=14,f=0)=>{if(at(x,z,f))return [x,z,f];for(let r=C;r<max;r+=C){let b=null,bd=1e9;for(let a=0;a<6.28;a+=C/r*.9){const X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r;if(at(X,Z,f)){const d=Math.abs(Z-z)+Math.abs(X-x);if(d<bd){bd=d;b=[X,Z,f]}}}if(b)return b}return null},
  see=(a,b)=>{const f=a[2]??0;if(f!==(b[2]??0))return false;const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/.12);for(let i=1;i<n;i++)if(!at(mix(a[0],b[0],i/n),mix(a[1],b[1],i/n),f))return false;return true};
  const way=(a,b)=>{a=near(a[0],a[1],14,a[2]??0);b=near(b[0],b[1],14,b[2]??0);if(!a||!b)return null;if(see(a,b)&&Math.hypot(a[0]-b[0],a[1]-b[1])<9)return [a,b];run+=2;const s0=ix(a[0],a[1])+a[2]*N,e=ix(b[0],b[1])+b[2]*N,ec=e%N,ex=ec%NX,ez=ec/NX|0,H=[],F=[];
    const push=(k,f)=>{let i=H.length;H.push(k);F.push(f);while(i){const p=i-1>>1;if(F[p]<=f)break;H[i]=H[p];F[i]=F[p];i=p}H[i]=k;F[i]=f},pop=()=>{const r=H[0],k=H.pop(),f=F.pop(),n=H.length;if(n){let i=0;for(;;){let c=2*i+1;if(c>=n)break;if(c+1<n&&F[c+1]<F[c])c++;if(F[c]>=f)break;H[i]=H[c];F[i]=F[c];i=c}H[i]=k;F[i]=f}return r};
    const h=k=>{k%=N;const dx=Math.abs(k%NX-ex),dz=Math.abs((k/NX|0)-ez);return Math.max(dx,dz)+.414*Math.min(dx,dz)},NB=[[1,1],[-1,1],[NX,1],[-NX,1],[NX+1,S2],[NX-1,S2],[-NX+1,S2],[-NX-1,S2]];G[s0]=0;stamp[s0]=run;from[s0]=-1;push(s0,h(s0));let ok=false;
    while(H.length){const k=pop();if(k===e){ok=true;break}if(stamp[k]===run+1)continue;stamp[k]=run+1;const f=k/N|0,c0=k%N,fr=free[f],dd=D[f],step=(q,w)=>{const c=G[k]+w;if(stamp[q]===run+1)return;if(stamp[q]!==run||c<G[q]){stamp[q]=run;G[q]=c;from[q]=k;push(q,c+h(q))}};for(const [d,w] of NB){const q=c0+d;if(fr[q])step(f*N+q,w*(1+Math.max(0,32-dd[q])*.0375))}if(sw[f][c0])for(const g of [f-1,f+1])if(g>=0&&g<NF&&sw[g][c0]&&free[g][c0]&&Math.abs(flo[f][c0]-flo[g][c0])<.3)step(g*N+c0,.5)}
    if(!ok)return null;const p=[];for(let k=e;k>=0;k=from[k]){const c=k%N;p.push([X0+(c%NX+.5)*C,Z0+((c/NX|0)+.5)*C,k/N|0])}p.reverse();p[0]=a;p[p.length-1]=b;const o=[p[0]];let i=0;while(i<p.length-1){let j=Math.min(p.length-1,i+44);while(j>i+1&&!see(p[i],p[j]))j--;o.push(p[j]);i=j}return o};
  return {free,flo,sw,hop,at,open,near,see,way,floor,level,ix}}
/** A way with its lengths, so that anyone can be put anywhere along it. */
export const rail=p=>{const L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const len=L[L.length-1],at=s=>{s=clamp(s,0,len);let i=1;while(i<L.length-1&&L[i]<s)i++;const k=L[i]>L[i-1]?(s-L[i-1])/(L[i]-L[i-1]):0;return [mix(p[i-1][0],p[i][0],k),mix(p[i-1][1],p[i][1],k),k<.5?p[i-1][2]??0:p[i][2]??0]},soft=s=>{const a=at(s-.35),b=at(s),c=at(s+.35);return [(a[0]+b[0]*2+c[0])/4,(a[1]+b[1]*2+c[1])/4,b[2]]};return {len,pts:p,at:p.length>1?soft:()=>[p[0][0],p[0][1],p[0][2]??0],dir:s=>{const a=at(s-.4),b=at(s+.4);return Math.atan2(b[0]-a[0],b[1]-a[1])}}};
