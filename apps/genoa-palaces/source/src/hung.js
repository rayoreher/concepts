// Finds where a thing of the museum is: a picture among the pictures as they really hang in a house, something that stands in a room, or a ceiling. The page and check-data.mjs ask it alike.
import {toLocal,toWorld} from './plan.js';
/** One step of a quarter turn: where the reader of a stand has his place. */
const TURN=[[0,-1],[1,0],[0,1],[-1,0]];
/** A: the pictures of the house: [name, x, z, height of the middle, width, height, and where it faces]. Of several with the name the largest counts, or the one nearest to at:[x,depth]. Gives {t,k,x,z,y,w,h}, and nx,nz where it faces; kind: picture, thing or vault; go: the good place to see it. */
export const hung=(p,t,A,u)=>{const r=p.rooms.find(r=>r.id===t.room&&u>=(r.b??-9)&&u<(r.e??99)),W=t.what;if(!r)return null;const M=(kind,x,d,o)=>{const [X,Z]=toWorld(p,x,d);return {t:{...t},kind,k:r.k,r,x:X,z:Z,...o}};
  if(W.vault){const [x,d,k]=W.vault,[a,b]=TURN[k],s=toWorld(p,x,d);return M('vault',(r.r[0]+r.r[2])/2,(r.r[1]+r.r[3])/2,{y:r.y+r.h-.3,w:r.r[2]-r.r[0],h:r.r[3]-r.r[1],stand:[s[0],r.y+1.02,s[1]],go:toWorld(p,x+a*.85,d+b*.85)})}
  if(W.thing)return M('thing',W.thing[0],W.thing[1],{y:r.y+W.y,w:W.size[0],h:W.size[1],go:W.from&&toWorld(p,...W.from)});
  let b=null,bs=0;for(const o of A){if(o[0]!==W.picture||o[3]<r.y||o[3]>r.y+r.h+1)continue;const [x,d]=toLocal(p,o[1],o[2]);if(x<r.r[0]-.4||x>r.r[2]+.4||d<r.r[1]-.4||d>r.r[3]+.4)continue;const s=W.at?1/(.01+Math.hypot(x-W.at[0],d-W.at[1])):o[4]*o[5];if(s>bs){b=o;bs=s}}return b&&{t:{...t},kind:'picture',k:r.k,r,x:b[1],z:b[2],y:b[3],w:b[4],h:b[5],nx:b[6],nz:b[7]}};
