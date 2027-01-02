// The way of everything on wheels, and of chairs and mules: data only, so that a test can hold it against what stands in the squares.
import {clamp} from './base.js';import {rail} from './nav.js';
/** zA, zB: the two sides of the street. Up the street, round the eastern square, back, and round the western one. */
export const WAY=(zA,zB)=>[[0,zA],[60,zA],[125,zA],[190,zA],[244,zA],[251,zA],[257.5,zA+1],[264,2.6],[270,6],[272.8,9.6],[271,12.6],[266.5,12.8],[262.6,9.8],[260.2,6.4],[256.6,zB+.9],[251.5,zB+.1],[246,zB],[190,zB],[125,zB],[60,zB],[2,zB],[-6,zB-.8],[-12.5,-2.2],[-17,-6.6],[-17.6,-11],[-14.2,-13],[-10,-10.8],[-5.5,-5]];
/** Who goes on it: the two sides and the footprint (half length, half width, how far its middle lies ahead). */
export const GOERS={cart:[-1.35,1.5,[3.1,1.05,1.35]],chair:[-2,1.7,[1.75,.5,0]],chair18:[-1.5,1.3,[1.75,.5,0]],mule:[-1.6,1.7,[1.5,.95,.1]],coach:[-1.25,2.55,[2.95,.95,1.6]]};
/** One closed way: nothing has to appear or vanish on it. */
export const ring=(zA,zB)=>{const P=WAY(zA,zB),n=P.length,o=[];for(let i=0;i<n;i++){const a=P[(i+n-1)%n],b=P[i],c=P[(i+1)%n],d=P[(i+2)%n],m=Math.max(1,Math.round(Math.hypot(c[0]-b[0],c[1]-b[1])/1.5));for(let j=0;j<m;j++){const t=j/m,f=k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t),str=Math.abs(b[1]-c[1])<.01;o.push([f(0),str?b[1]:f(1),0])}}o.push([...o[0]]);const r=rail(o);return (sp,ph)=>(u,t)=>{const q=((t*sp+ph)%r.len+r.len)%r.len,[x,z]=r.at(q);const a=r.at(clamp(q+1.2,0,r.len)),b=r.at(clamp(q-1.2,0,r.len));return [x,0,z,Math.atan2(a[1]-b[1],a[0]-b[0])]}};
/** When each of them is about. */
export const ABOUT={cart:[1,3.35],chair:[3.36,5.55],mule:[3.36,5.55],chair18:[5.56,6.45],coach:[6.66,7.42]};
/** Who stands in the street from a to b stands beside the roadway, or what comes would wait for him for ever. r: how wide a group is. */
export const kerb=(a,b,x,z,r=0)=>{if(x<-2||x>250||Math.abs(z)>4.4)return z;let d=Math.abs(z);const k=z<0?-1:1;for(const [w,[t0,t1]] of Object.entries(ABOUT)){if(b<=t0||a>=t1)continue;const [zA,zB,[,hw]]=GOERS[w];d=Math.max(d,Math.min(3.95,(k<0?-zA:zB)+hw+.35+r))}return k*d};
