// The raised garden between the loggia of number 9 and number 11, and the gate between number 7 and the garden wall.
// Known: the wall along the street from x 205.9 to 228.4, the gate at x 120 (OpenStreetMap, 2 Jan 2027); balustrade, vases, shutters, chequered walk, box beds, eight-sided basin and the tall trees (photographs on Wikimedia Commons, museidigenova.it); the garden got its form after 1711.
// Guessed: how the wall and the garden looked before 1711, all exact heights, and since when the openings towards the street have shutters.
import {M} from './geo.js';import {rng,hash} from './base.js';
const S=M.stone,P=M.plaster,mb='#ddd6c8',X0=208.1,X1=228.4,Z=5.1,Z1=44.5,Y=3,NEW=5.72;
export function terrace(g,m,tree){const {A,K,B}=m,L=X1-X0,ochre='#c0a884';
  const old=NEW+.22,/* the old wall stands a little behind the new one until that is up */box=(x0,x1,y0,y1,z0,z1,c,k,o)=>B((x0+x1)/2,(y0+y1)/2,(z0+z1)/2,x1-x0,y1-y0,z1-z0,c,k,o),flat=(x0,x1,z0,z1,y,c,k=S,s=.4)=>g.quad([[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]],[0,1,0],c,k,[1,1,1,1],s);
  // --- the gate beside number 7
  g.when(2.3,99,9);g.at(122.45,0,5.1,2,()=>{const d=[1.35,0,3.55,2.8];m.wall(0,4.85,0,3.5,0,ochre,[d],.4);B(2.42,3.56,-.12,4.85,.14,.5,mb,S);for(const [a,b] of [[0,1.1],[3.8,4.85]])m.blocks(a,b,0,.9,0,'#8a867c',[],{w:1.1,h:.45,out:.08});K.reveal(d,0,.3,ochre,P,.4);K.trim(d,.03,.22,mb);for(const s of [0,1]){B(1.9+s*1.1,1.4,-.2,1.1,2.8,.08,'#3c4438',M.wood);for(const y of [.72,1.95])B(1.9+s*1.1,y,-.145,.78,y<1?.95:1.1,.03,'#465040',M.wood)}});
  // --- 1557 to 1711: a plain garden wall with fruit trees behind it
  g.when(2.3,old,9);g.at(X1,0,Z+.36,2,()=>{m.wall(0,L,0,3.9,0,'#b9a586',[],.6);B(L/2,3.96,-.14,L,.14,.5,mb,S);m.blocks(0,L,0,.95,0,'#8a867c',[],{w:1.6,h:.47,out:.08})});g.when(2.3,3.2,9);g.at(X0,0,Z+.36,2,()=>{m.wall(0,2.2,0,3.9,0,'#b9a586',[],.6);B(1.1,3.96,-.14,2.2,.14,.5,mb,S)});
  // --- the raised ground itself, in all years: behind the loggia it reaches to the side of number 9
  g.when(2.45,99,0);flat(X0,X1,Z+.5,Z1,Y,'#8f8468');flat(193.3,X0,11.1,Z1,Y,'#8f8468');g.quad([[193.3,0,11.1],[X0,0,11.1],[X0,Y,11.1],[193.3,Y,11.1]],[0,0,-1],'#a7a299',S,[.6,.6,.8,.8],.4);
  // the wall at its far end, grown over
  box(193.3,X1,Y-1,Y+4,Z1,Z1+.5,'#a89a80',P);{const R=rng(91);for(let i=0;i<1500;i++){const x=193.5+R()*34.7,y=Y+.05+R()*3.9*(.72+.28*Math.sin(x*.9)),l=.16+.16*R();g.quad([[x-l,y-l*.5,Z1-.05-.12*R()],[x+l,y-l*.3,Z1-.05-.12*R()],[x+l*.8,y+l*.6,Z1-.04],[x-l*.7,y+l*.5,Z1-.04]],[0,.3,-1],['#46582e','#54683a','#3b4c29','#63743f'][i%4],M.cloth,[.8,.8,1,1],R())}}
  g.when(2.45,NEW,0);for(const [x,z,s] of [[211,9,1.1],[215.5,9.6,1.0],[220,8.8,1.2],[225,9.4,1.0],[212.5,18,1.5],[223,19,1.6],[201,20,1.5],[217,30,1.8],[207,33,1.7]])g.at(0,Y,0,0,()=>tree(x,z,s,Math.round(x)));
  // --- after 1711: shutters below, a balustrade with vases above
  g.when(NEW,99,9);g.at(X1,0,Z,2,()=>{const n=6,w=L/n,H=Array.from({length:n},(_,i)=>[w*(i+.5)-1.05,0,w*(i+.5)+1.05,2.35]);m.wall(0,L,0,Y,0,'#b3aa98',H,.4,S);for(let i=0;i<=n;i++){const x=Math.min(L-.3,Math.max(.3,w*i));m.blocks(x-.3,x+.3,0,2.5,0,'#a49c8c',[],{w:.6,h:.5,out:.09})}for(const d of H)K.reveal(d,0,.3,'#a49c8c',S,.4);m.mould(0,L,2.55,0,[[.1,.1],[.3,.05],[.14,.24]],mb,{turn:0});A.rail(.1,L-.1,Y+.08,-.1,.95,mb,{post:w});for(let i=0;i<=n;i++){const x=Math.min(L-.25,Math.max(.25,w*i));A.turn(x,Y+1.02,-.1,[[0,.2],[.05,.1],[.14,.1],[.3,.34],[.46,.42],[.52,.42],[.5,.34]],mb,S,10)}});
  g.when(NEW+.13,99,0);flat(X0,X1,Z+.1,Z+.5,Y,'#8f8468');g.when(NEW,99,0);for(let i=0;i<=6;i++)g.at(X1-Math.min(L-.25,Math.max(.25,L/6*i)),Y+1.48,Z+.1,0,()=>{K.plant(0,0,0,1.9,hash(i,71),undefined);K.plant(.06,.02,.04,1.6,hash(i,72),undefined)});
  const doors=(a,b,c,old)=>{g.when(a,b,0);g.at(X1,0,Z,2,()=>{for(let i=0;i<6;i++){const x=L/6*(i+.5);B(x,1.17,-.22,2.1,2.34,.06,c,M.wood);if(old)for(const s of [-.52,.52])B(x+s,1.2,-.18,.8,1.9,.03,c,M.wood);else for(let j=0;j<9;j++)B(x,.18+j*.25,-.18,2.06,.03,.03,'#3c3f41',M.wood)}})};doors(NEW,6.72,'#4c4032',1);doors(6.7,99,'#26282a',0);
  // the walk along the balustrade, black and white
  g.when(NEW,99,0);{const q=.64,nx=Math.round((L-.3)/q),d=(L-.3)/nx;for(let i=0;i<nx;i++)for(let j=0;j<6;j++)flat(X0+.15+i*d,X0+.15+(i+1)*d,Z+.45+j*q,Z+.45+(j+1)*q,Y+.02,(i+j)%2?'#4f5254':'#d2ccbe',S,hash(i,j))}
  // four beds edged with box round an eight-sided basin
  const cx=(X0+X1)/2,cz=21.5,hedge=(x0,x1,z0,z1)=>box(x0,x1,Y,Y+.55,z0,z1,'#40522c',M.cloth);flat(X0+.1,X1-.1,9.5,Z1-.1,Y+.015,'#a59c8a',S,.6);
  for(const sx of [-1,1])for(const sz of [-1,1]){const a=cx+sx*1.0,b=cx+sx*9.2,c=cz+sz*4.4,d=cz+sz*11,[x0,x1]=a<b?[a,b]:[b,a],[z0,z1]=c<d?[c,d]:[d,c];flat(x0,x1,z0,z1,Y+.05,'#6f7f42',M.cloth,.5);hedge(x0,x1,z0,z0+.4);hedge(x0,x1,z1-.4,z1);hedge(x0,x0+.4,z0+.4,z1-.4);hedge(x1-.4,x1,z0+.4,z1-.4);
    const sxp=cx+sx*1.9,szp=cz+sz*5.2;box(sxp-.28,sxp+.28,Y,Y+1.1,szp-.28,szp+.28,mb,S);m.statue(sxp,Y+1.1,szp,1.5,'#d8d2c2',sx*sz>0?'woman':'stand',sx,0,{lod:1})}
  {const R=3.1,pt=(r,i)=>{const t=(i+.5)*Math.PI/4;return [cx+Math.cos(t)*r,cz+Math.sin(t)*r]};for(let i=0;i<8;i++){const [a,b]=pt(R,i),[c,d]=pt(R,i+1),[e,f]=pt(R-.38,i),[h,k]=pt(R-.38,i+1),nx=Math.cos((i+1)*Math.PI/4),nz=Math.sin((i+1)*Math.PI/4);g.quad([[c,Y,d],[a,Y,b],[a,Y+.62,b],[c,Y+.62,d]],[nx,0,nz],mb,S,[.6,.6,1,1],.3);g.quad([[a,Y+.62,b],[e,Y+.62,f],[h,Y+.62,k],[c,Y+.62,d]],[0,1,0],mb,S,[1,1,1,1],.3);g.quad([[e,Y,f],[h,Y,k],[h,Y+.62,k],[e,Y+.62,f]],[-nx,0,-nz],'#8f8a7c',S,[.5,.5,1,1],.3);g.quad([[cx,Y+.42,cz],[h,Y+.42,k],[e,Y+.42,f],[cx,Y+.42,cz]],[0,1,0],'#35483f',M.glass,[1,1,1,1],.5)}}
  box(cx-.45,cx+.45,Y,Y+1.7,cz-.45,cz+.45,mb,S);box(cx-.58,cx+.58,Y+1.7,Y+1.86,cz-.58,cz+.58,mb,S);m.statue(cx,Y+1.86,cz,1.25,'#cfc8b6','putto',1,0,{lod:1});
  // the trees: young ones first, the tall ones of the photographs later
  g.when(NEW,6.5,0);for(const [x,z,s] of [[223.6,13.2,1.9],[200.5,19,2.1],[224,38,2],[210,39,2]])g.at(0,Y,0,0,()=>tree(x,z,s,Math.round(x)));
  g.when(6.48,99,0);tall(224.2,13.4,14.5,4.4,7,['#4c6a2c','#5d7c36','#3f5a26','#6f8c40']);tall(200.6,20,12,4.6,8,['#48622f','#58733a','#3b5228','#667f45']);tall(222,38.5,10,3.6,9,['#3f5530','#4d6638','#344829','#5a7342']);
  /** A full-grown tree: top at h, crown of radius r. */
  function tall(x,z,h,r,i,cs){const R=rng(i*131+7),c=Y+h*.6,ry=h*.42;g.rod([x,Y-.1,z],[x+.2,c,z],.32,'#4a3d30',M.wood,9);for(let q=0;q<7;q++){const a=q*.9+R();g.rod([x+.1,Y+h*(.25+.05*q),z],[x+Math.cos(a)*r*.7,Y+h*(.42+.07*q),z+Math.sin(a)*r*.7],.11,'#4a3d30',M.wood,6)}
    for(let q=0;q<1500;q++){const a=R()*6.283,f=Math.acos(2*R()-1),d=.72+.3*R(),w=.86+.14*Math.sin(a*3+q%5)+.1*Math.sin(f*5),px=x+Math.cos(a)*Math.sin(f)*r*d*w,py=c+Math.cos(f)*ry*d,pz=z+Math.sin(a)*Math.sin(f)*r*d*w,l=.3+.28*R(),t=R()*6.283,dx=Math.cos(t)*l,dz=Math.sin(t)*l,v=(R()-.35)*l;g.quad([[px-dx,py,pz-dz],[px+dz*.5,py-v*.8,pz-dx*.5],[px+dx,py+v*.4,pz+dz],[px-dz*.5,py+v,pz+dx*.5]],[Math.cos(a)*Math.sin(f),Math.cos(f)*.8+.35,Math.sin(a)*Math.sin(f)],cs[(R()*4)|0],M.cloth,Array(4).fill(.55+.45*d*(.5+.5*(py-c+ry)/(2*ry))),R())}}
  g.when();
}
