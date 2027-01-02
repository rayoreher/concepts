// The sheets of pictures as the page knows them. They are painted beside the page (plates.js, in rooms.js) and come over in pieces; the page only lays the pieces into the texture, a little in every frame.
import * as T from 'three';
const made=globalThis.__made=new Map(),up=[];let rd=null,ask=()=>{},no=0;
/** To be given once: the renderer, and the way to the painter. */
export const painter=(r,send)=>{rd=r;ask=send};
/** How many sheets are not yet finished. */
export const unpainted=()=>{let n=0;for(const o of made.values())n+=!o.all;return n};
/** When the painter is gone nobody has to wait for it any more. */
export const noPainter=()=>{for(const o of made.values())o.all=o.big=o.done=true};
/** A piece from the painter: {id,key,x,y,w,h,d}, or {id,key,big} when the large pictures are ready, {id,key,all} when everything is. */
export const piece=m=>{const o=made.get(m.key);if(!o||o.id!==m.id)return;if(m.all)o.all=true;up.push([o,m])};
/** Lays in what has come, for about ms milliseconds, at least one piece. */
export function layOn(ms=Infinity){if(!up.length)return;const t0=performance.now(),gl=rd.getContext(),fresh=new Set();do{const [o,m]=up.shift();if(made.get(o.key)!==o)continue;if(m.big||m.all){if(m.big)o.big=true;else o.done=true;fresh.add(o);continue}rd.state.bindTexture(gl.TEXTURE_2D,rd.properties.get(o.t).__webglTexture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.texSubImage2D(gl.TEXTURE_2D,0,m.x,o.H-m.y-m.h,m.w,m.h,gl.RGBA,gl.UNSIGNED_BYTE,m.d)}while(up.length&&performance.now()-t0<ms);
  for(const o of fresh){rd.state.bindTexture(gl.TEXTURE_2D,rd.properties.get(o.t).__webglTexture);gl.generateMipmap(gl.TEXTURE_2D)}rd.state.unbindTexture()}
export function sheet(key,small,H=4096){let o=made.get(key);if(o)return o;const s=small?.5:1,W=4096*s,h=H*s,t=new T.DataTexture(null,W,h);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.generateMipmaps=false;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.source.dataReady=false;t.mipmaps=[];
  o={t,key,id:++no,H:h,big:false,done:false,all:false,/** Begins once more with the painting. */again(){if(!o.all)ask({paint:key,id:o.id})},drop(){made.delete(key);ask({drop:key});t.dispose()}};made.set(key,o);
  /* room for it, with all its smaller copies, and bare plaster to begin with */t.generateMipmaps=true;t.needsUpdate=true;rd.initTexture(t);t.generateMipmaps=false;{const gl=rd.getContext(),G=rd.state,x=rd.properties.get(t).__webglTexture,f=gl.createFramebuffer();G.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,x,0);G.disable(gl.SCISSOR_TEST);G.buffers.color.setMask(true);gl.clearBufferfv(gl.COLOR,0,[.686,.604,.456,1]);G.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(f);G.bindTexture(gl.TEXTURE_2D,x);gl.generateMipmap(gl.TEXTURE_2D);G.unbindTexture()}
  ask({paint:key,id:o.id});return o}
