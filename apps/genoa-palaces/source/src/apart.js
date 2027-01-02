// Who is where on the ground, so that nobody and nothing ever stands in another. Plain numbers, no picture: it can be tested without a page.
import {clamp} from './base.js';const ease=q=>{q=clamp(q);return q*q*(3-2*q)};
/** The ground under a cart or a chair: box is half its length, half its width, and how far its middle lies ahead of x, z; h its direction. */
export const foot=([hl,hw,mx],x,z,h)=>{const c=Math.cos(h),s=Math.sin(h);return {x:x+mx*c,z:z+mx*s,c,s,hl,hw}};
/** Does this place lie on it, with m metres round it? */
export const within=(f,x,z,m=0)=>{const a=x-f.x,b=z-f.z;return Math.abs(a*f.c+b*f.s)<f.hl+m&&Math.abs(b*f.c-a*f.s)<f.hw+m};
/** Do two of them touch? */
export const touch=(f,g,m=0)=>{for(const [a,b] of [[f,g],[g,f]])for(let i=-4;i<=4;i++)for(const w of [-1,0,1]){const l=i/4*b.hl;if(within(a,b.x+l*b.c-w*b.hw*b.s,b.z+l*b.s+w*b.hw*b.c,m))return true}return false};
/** Somebody who walks along the street goes round it in good time: the z at which he passes. lim: how far to the side there is room. */
export const aside=(f,x,z,lim=4.2)=>{if(Math.abs(f.s)>.35)return z;const d=Math.abs(x-f.x)-f.hl;if(d>1.9)return z;const need=(f.hw+.4)*ease(1-d/1.9),q=z-f.z;if(Math.abs(q)>=need)return z;let k=q<0?-1:1;if(Math.abs(f.z+k*(f.hw+.4))>lim)k=-k;return f.z+k*need};
/** The same for one who walks any other way, or past a cart that stands across: how far he goes aside, as [x, z]. side: -1 or 1, by which side; left out, the one he is on. */
export const round=(f,x,z,side=0)=>{const a=x-f.x,b=z-f.z,l=a*f.c+b*f.s,q=b*f.c-a*f.s,d=Math.abs(l)-f.hl;if(d>1.9)return [0,0];const need=(f.hw+.4)*ease(1-d/1.9),k=side||(q<0?-1:1),g=q*k>=need?0:k*need-q;return [-f.s*g,f.c*g]};
/** The ground that wheels and chairs pass over, from all the places where one of them will ever be. Gives a function: for a place on it, the nearest place beside it. */
export const roads=feet=>{const C=new Map(),key=(x,z)=>Math.floor(x/2)+','+Math.floor(z/2),seen=new Set();for(const f of feet)for(const e of [-1,-.5,0,.5,1]){const x=f.x+e*f.hl*f.c,z=f.z+e*f.hl*f.s,id=Math.round(x*5)+','+Math.round(z*5)+','+f.hw;if(seen.has(id))continue;seen.add(id);const k=key(x,z);if(!C.has(k))C.set(k,[]);C.get(k).push([x,z,f.hw+.4])}
 return (x,z)=>{for(let i=0;i<30;i++){let b=null,bd=0;for(let a=-2;a<=2;a+=2)for(let c=-2;c<=2;c+=2)for(const q of C.get(key(x+a,z+c))??[]){const d=Math.hypot(x-q[0],z-q[1]);if(q[2]-d>bd){bd=q[2]-d;b=[q,d]}}if(!b||bd<.01)break;const [q,d]=b,g=(bd+.02)/(d||1);x+=(d?x-q[0]:0)*g;z+=(d?z-q[1]:1)*g}return [x,z]}};
