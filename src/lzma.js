// Unpacks what make/pack.mjs packed: four bytes of length, then a bare LZMA stream (lc 3, lp 0, pb 0). Packed this way the files are as small on any server and in any browser.
export function unlzma(src){
  const n=new DataView(src.buffer,src.byteOffset).getUint32(0,true),out=new Uint8Array(n),P=new Uint16Array(1846+768*8).fill(1024);
  // places in P: match 0, rep 192, rep0 204, rep1 216, rep2 228, rep0long 240, slots 432, far 688, align 802, length 818, replength 1332, literals 1846
  let ip=4,code=0,range=0xFFFFFFFF,op=0,st=0,r0=0,r1=0,r2=0,r3=0;ip++;for(let i=0;i<4;i++)code=(code<<8|src[ip++])>>>0;
  const bit=i=>{const p=P[i],b=(range>>>11)*p;if(code<b){range=b;P[i]=p+((2048-p)>>>5);if(range<16777216){range=range*256;code=(code<<8|src[ip++])>>>0}return 0}range-=b;code-=b;P[i]=p-(p>>>5);if(range<16777216){range=range*256;code=(code<<8|src[ip++])>>>0}return 1};
  const tree=(o,k)=>{let m=1;for(let i=0;i<k;i++)m=m<<1|bit(o+m);return m-(1<<k)},back=(o,k)=>{let m=1,v=0;for(let i=0;i<k;i++){const b=bit(o+m);m=m<<1|b;v|=b<<i}return v};
  const length=o=>bit(o)?bit(o+1)?16+tree(o+258,8):8+tree(o+130,3):tree(o+2,3);
  while(op<n){
    if(!bit(st*16)){const o=1846+768*(op?out[op-1]>>>5:0);let m=1;if(st>=7){let q=out[op-r0-1];do{const a=q>>>7&1;q<<=1;const b=bit(o+(1+a<<8)+m);m=m<<1|b;if(a!==b)break}while(m<256)}while(m<256)m=m<<1|bit(o+m);out[op++]=m;st=st<4?0:st<10?st-3:st-6;continue}
    let l;if(bit(192+st)){if(!bit(204+st)){if(!bit(240+st*16)){st=st<7?9:11;out[op]=out[op-r0-1];op++;continue}}else{let d;if(!bit(216+st))d=r1;else{if(!bit(228+st))d=r2;else{d=r3;r3=r2}r2=r1}r1=r0;r0=d}l=length(1332);st=st<7?8:11}
    else{r3=r2;r2=r1;r1=r0;l=length(818);st=st<7?7:10;const s=tree(432+Math.min(l,3)*64,6);if(s<4)r0=s;else{const k=(s>>1)-1;r0=(2|s&1)<<k;if(s<14)r0+=back(688+r0-s-1,k);else{let v=0;for(let i=0;i<k-4;i++){range=range>>>1;if(code>=range){code-=range;v=v<<1|1}else v<<=1;if(range<16777216){range=range*256;code=(code<<8|src[ip++])>>>0}}r0=(r0+v*16+back(802,4))>>>0;if(r0===0xFFFFFFFF)break}}}
    l+=2;if(r0>=op)throw Error('broken data');const d=r0+1;for(;l&&op<n;l--){out[op]=out[op-d];op++}}
  if(op!==n)throw Error('broken data');return out}
