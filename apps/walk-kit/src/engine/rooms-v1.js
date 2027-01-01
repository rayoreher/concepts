/* Galveston walk, rooms: the weatherman's house in 1899 and a small house on stilts in 1906. Both are invented.
   Local places, as in house(): +z is the street side, x runs along the street, y is up from the house floor beams.
   The window openings are where house() paints its windows, and they are really open: the street outside is the street. */
'use strict';
const FLOOR=.26,CEIL=3.16;
const WHITE='#ded7c6',OAK='#7d5a3a',DARK='#4c3324',BRASS='#b08a42';
const joinTo=(K,S,x,y,z,ry=0)=>{const c=Math.cos(ry),s=Math.sin(ry);for(let i=0;i<S.k.length;i++){const a=S.p[i*3],b=S.p[i*3+2],e=S.n[i*3],g=S.n[i*3+2];K.p.push(x+a*c+b*s,y+S.p[i*3+1],z-a*s+b*c);K.n.push(e*c+g*s,S.n[i*3+1],-e*s+g*c);K.c.push(S.c[i*3],S.c[i*3+1],S.c[i*3+2]);K.k.push(S.k[i])}};
/* a wall with openings; each opening: [centre, width, bottom, height] */
function roomWall(K,alongX,at,a,b,ops,paper,dado,pk=9,dk=14){
  const box=(u0,u1,y0,y1,c,k)=>{if(u1-u0<.005||y1-y0<.005)return;const m=(u0+u1)/2,l=u1-u0;alongX?K.box(m,y0,at,l,y1-y0,.14,c,k):K.box(at,y0,m,.14,y1-y0,l,c,k)};
  const col=(u0,u1,y0,y1)=>{const s=1.0;if(y0<s)box(u0,u1,y0,Math.min(y1,s),dado,dk);if(y1>s)box(u0,u1,Math.max(y0,s),y1,paper,pk)};
  let u=a;for(const[c,w,y,h]of[...ops].sort((p,q)=>p[0]-q[0])){col(u,c-w/2,FLOOR,CEIL);col(c-w/2,c+w/2,FLOOR,y);col(c-w/2,c+w/2,y+h,CEIL);u=c+w/2}col(u,b,FLOOR,CEIL)}
function roomWindow(K,alongX,at,c,dir,cloth,w=.95,y=1.05,h=1.75){const b=(u,y0,o,du,dy,dz,col,k=0)=>alongX?K.box(c+u,y0,at+o*dir,du,dy,dz,col,k):K.box(at+o*dir,y0,c+u,dz,dy,du,col,k);
  for(const u of[-1,1])b(u*(w/2+.05),y-.05,.08,.12,h+.14,.06,WHITE);b(0,y+h,.08,w+.3,.14,.08,WHITE);b(0,y-.08,.13,w+.34,.07,.2,WHITE);
  b(0,y+h/2,0,w,.05,.05,WHITE);b(0,y,0,.04,h,.04,WHITE);
  if(cloth){b(0,y+h+.1,.17,w+.6,.03,.03,BRASS);for(const u of[-1,1])for(let i=0;i<5;i++)b(u*(w/2+.2-i*.075),y-.2+i*.02,.15+(i%2)*.035,.085,h+.3-i*.02,.02,cloth)}}
function porchOn(K,w,d,gal){const pd=2.3,z0=d/2;K.box(0,.02,z0+pd/2+.07,w,.2,pd,'#a99878',1);for(let i=0;i<5;i++){const x=(i/4-.5)*(w-.3);K.box(x,.2,z0+pd-.15,.17,2.75,.17,'#f3eee1');K.box(x,2.55,z0+pd-.15,.5,.12,.2,'#f3eee1')}
  for(const u of[-1,1]){K.box(u*w*.31,1.02,z0+pd-.15,w*.36,.08,.1,'#f3eee1');for(let i=0;i<w*1.2;i++)K.box(u*(w*.14+i/3.4*.98),.2,z0+pd-.15,.05,.85,.05,'#f3eee1')}K.box(0,2.92,z0+pd/2,w+.3,.2,pd+.3,'#e4ddcc')}
const chair=(c=OAK,rock=0)=>{const K=new Kit;for(const a of[-.19,.19]){K.box(a,0,.19,.04,.44,.04,c).box(a,0,-.19,.045,1.02,.045,c,0,0,-.07);if(rock)for(let i=-3;i<=3;i++)K.box(a*1.1,.005+i*i*.007,i*.12,.04,.04,.14,c,0,0,-i*.1)}K.box(0,.43,0,.46,.04,.45,c);for(let i=-2;i<=2;i++)K.box(i*.07,.5,-.21,.025,.44,.02,c,0,0,-.07);K.box(0,.93,-.25,.46,.11,.03,c,0,0,-.07);return K};
const lampOn=(K,x,y,z,shade='#ffdf9c')=>K.turn(x,y,z,[[.09,0],[.1,.02],[.03,.07],[.03,.1],[.085,.16],[.08,.22],[.03,.25]],BRASS,0,12).turn(x,y+.25,z,[[.035,0],[.055,.06],[.035,.14],[.025,.24]],shade,8,10);
const book=['#6d2f27','#2f4a4a','#7a6236','#39394f','#5b4a33','#8a8068'];
function table(K,x,z,w,d,c,cloth){K.box(x,.78,z,w,.05,d,c);for(const a of[-1,1])for(const b of[-1,1])K.tube(x+a*(w/2-.09),FLOOR,z+b*(d/2-.09),.035,.05,.52,c,0,8);if(cloth){K.box(x,.825,z,w+.08,.012,d+.08,cloth);for(const a of[-1,1]){K.box(x+a*(w/2+.045),.62,z,.012,.21,d+.1,cloth);K.box(x,.62,z+a*(d/2+.045),w+.1,.21,.012,cloth)}}}
function picture(K,at,y,c,dir,alongX,w,h,sky,seac,land){const b=(u,y0,o,du,dy,dz,col)=>alongX?K.box(c+u,y0,at+o*dir,du,dy,dz,col):K.box(at+o*dir,y0,c+u,dz,dy,du,col);b(0,y,.09,w+.14,h+.14,.03,BRASS);b(0,y+.07+h*.42,.11,w,h*.58,.02,sky);b(0,y+.07+h*.2,.112,w,h*.23,.02,seac);b(0,y+.07,.114,w,h*.21,.02,land);b(w*.15,y+.07+h*.38,.125,w*.03,h*.3,.01,'#40362c');b(w*.2,y+.07+h*.44,.125,w*.1,h*.2,.01,'#f0e8d6')}

/* ---------- 1899: the weatherman's house ---------- */
function room1899(w,d){const K=new Kit,A=w/2-.07,B=d/2-.07,pap='#b9bfa4',dd=WHITE,P=-.9;
  K.box(0,FLOOR-.14,0,w,.14,d,'#96704a',10).box(0,CEIL,0,w,.12,d,'#d9d2c0').box(-2.3,FLOOR,2.7,3.6,.015,2.7,'#7c2f2a',11).box(0,FLOOR,-3.2,4.4,.015,2.8,'#35525a',11);
  const f=[-1.5,-.5,1.5].map(i=>[i*w/4,.95,1.05,1.75]);roomWall(K,true,B,-A,A,[...f,[w/8,.95,FLOOR,2.2]],pap,dd);for(const q of f)roomWindow(K,true,B,q[0],-1,'#e9e0c8');
  const side=[-1,0,1].map(i=>[i*d/3.1,.95,1.05,1.75]);for(const q of[-1,1]){const use=q>0?[side[0]]:side;roomWall(K,false,q*A,-B,B,use,pap,dd);for(const o of use)roomWindow(K,false,q*A,o[0],-q,'#e9e0c8')}
  const bk=[-1.5,.5,1.5].map(i=>[i*w/4,.95,1.05,1.75]);roomWall(K,true,-B,-A,A,bk,'#c0a98a',dd);for(const q of bk)roomWindow(K,true,-B,q[0],1,'#dcd6c6');
  /* wide opening between front room and dining room */
  roomWall(K,true,P,-A,A,[[-.6,2.8,FLOOR,2.35]],pap,dd);for(const u of[-2.04,.84])K.box(u,FLOOR,P,.16,2.4,.24,WHITE);K.box(-.6,2.58,P,3.1,.16,.26,WHITE);
  for(const z of[B-.09,P+.09,P-.09,-B+.09])K.box(0,CEIL-.12,z,w-.2,.12,.07,WHITE);for(const x of[-A+.09,A-.09])K.box(x,CEIL-.12,0,.07,.12,d-.2,WHITE);
  /* front door, open, with its screen */
  const dx=w/8;K.box(dx+.5,FLOOR,B-.5,.05,2.15,.9,'#3f5c50',0,.12);for(const u of[-.54,.54])K.box(dx+u,FLOOR,B-.08,.12,2.3,.06,WHITE);K.box(dx,2.46,B-.08,1.3,.14,.08,WHITE);
  /* stairs along the north wall */
  for(let i=0;i<12;i++){const z=4.05-i*.27;K.box(A-.62,FLOOR,z,1.1,.235*(i+1),.28,i%2?'#cfc6b2':'#d6cdb9').box(A-.62,FLOOR+.235*(i+1),z,1.14,.03,.31,OAK).box(A-1.14,FLOOR+.235*(i+1),z,.04,.82,.04,WHITE)}K.box(A-1.14,2.25,2.55,.07,.07,4.25,DARK,0,0,.716).tube(A-1.14,FLOOR,4.3,.07,.07,1.15,DARK,0,10).ball(A-1.14,1.48,4.3,.1,.1,.1,DARK,0,1);
  /* the desk by the sea window */
  K.box(-A+.55,.96,0,.85,.05,1.9,DARK);for(const q of[-.68,.68])K.box(-A+.55,FLOOR,q,.78,.7,.48,DARK).box(-A+.96,.45,q,.02,.16,.36,OAK).box(-A+.96,.7,q,.02,.16,.36,OAK).ball(-A+.98,.53,q,.02,.02,.02,BRASS).ball(-A+.98,.78,q,.02,.02,.02,BRASS);
  lampOn(K,-A+.35,1.01,-.72);K.box(-A+.58,1.012,-.15,.34,.02,.5,'#efe8d4',0,.1).box(-A+.6,1.034,-.16,.3,.004,.44,'#4d4a44',0,.1).box(-A+.6,1.036,-.16,.28,.004,.40,'#f4eedc',0,.1).box(-A+.5,1.012,.42,.26,.05,.34,'#6d2f27',0,-.1).box(-A+.5,1.062,.42,.24,.04,.32,'#2f4a4a',0,.15).tube(-A+.78,1.01,.16,.03,.025,.05,'#1e2430',0,10).box(-A+.78,1.05,.17,.006,.2,.006,'#efe9da',0,0,0,.4);
  K.turn(-A+.36,1.01,.72,[[.09,0],[.03,.03],[.02,.1]],BRASS,0,12).ball(-A+.36,1.24,.72,.14,.14,.14,'#6f8f8c',0,2).ball(-A+.38,1.27,.75,.125,.11,.12,'#a89a68',0,1);joinTo(K,chair(DARK),-A+1.35,FLOOR,0,-Math.PI/2);
  /* barometer and clock on the inner wall, bookshelf */
  K.box(2.15,1.5,P+.1,.2,1.0,.05,DARK).tube(2.15,2.06,P+.14,.17,.17,.05,BRASS,0,20,Math.PI/2).tube(2.15,2.065,P+.155,.14,.14,.045,'#f3ecd8',0,20,Math.PI/2).box(2.15,1.56,P+.135,.04,.42,.02,'#c9d3d0');
  K.box(-3.55,FLOOR,P+.1,1.9,2.1,.05,DARK);for(const u of[-4.5,-2.6])K.box(u,FLOOR,P+.28,.05,2.1,.36,DARK);const r=rng(14);for(let j=0;j<5;j++){K.box(-3.55,FLOOR+.05+j*.43,P+.28,1.9,.035,.36,DARK);if(j<4)for(let u=-4.44;u<-2.7;){const t=.03+r()*.04,h=.22+r()*.12;if(r()<.9)K.box(u+t/2,FLOOR+.086+j*.43,P+.3,t,h,.2,book[r()*6|0]);u+=t+.004}}
  /* settee, rocking chair, small table, pictures */
  K.box(-2.2,FLOOR+.2,4.65,1.7,.2,.62,'#45615a').box(-2.2,FLOOR+.3,4.92,1.7,.55,.14,'#45615a');for(const u of[-3.02,-1.38])K.box(u,FLOOR,4.68,.12,.62,.66,DARK);K.box(-2.2,FLOOR+.84,4.93,1.74,.07,.12,DARK);joinTo(K,chair(OAK,1),-.5,FLOOR,2.2,2.2);table(K,-3.9,3.5,.6,.6,DARK,'#efe7d5');lampOn(K,-3.9,.84,3.5);
  picture(K,P,1.62,3.3,1,true,.8,.5,'#b9cdd0','#4b7a82','#cdbb8c');
  /* dining room */
  table(K,0,-3.2,2.3,1.05,DARK,'#efe8d8');for(const u of[-.75,0,.75]){joinTo(K,chair(),u,FLOOR,-2.42,Math.PI);joinTo(K,chair(),u,FLOOR,-3.98,0)}for(const u of[-.75,0,.75])for(const q of[-.33,.33])K.turn(u,.84,-3.2+q,[[.02,0],[.07,.004],[.115,.02]],'#dfe5e4',0,14).tube(u+.2,.84,-3.2+q*.6,.03,.035,.1,'#a9c0c0',0,8);K.turn(0,.84,-3.2,[[.1,0],[.17,.05],[.2,.11]],'#9fb1b5',0,14);for(let i=0;i<7;i++)K.ball(Math.sin(i*2.1)*.09,.93+(i%3)*.03,-3.2+Math.cos(i*2.1)*.09,.045,.045,.045,i%2?'#c97b35':'#d8b448',0,1);
  K.box(A-.3,FLOOR,-1.9,.5,.95,1.3,DARK).box(A-.17,1.2,-1.9,.22,1.3,1.3,DARK);for(let j=0;j<2;j++)for(let i=0;i<4;i++)K.tube(A-.32,1.55+j*.5,-2.38+i*.32,.11,.11,.015,i%2?'#dfe5e4':'#8fa8b4',0,14,0,Math.PI/2);picture(K,-A,1.55,-1.72+.02,1,false,.55,.42,'#d4c9a8','#7c9a94','#8f7a50');
  K.tube(0,2.55,-3.2,.012,.012,.6,BRASS,0,5).turn(0,2.28,-3.2,[[.2,.0],[.1,.16],[.03,.28]],'#f0e0b8',8,16);
  porchOn(K,w,d);return K}

/* ---------- 1906: one room, two metres up ---------- */
const HATCH=[1.25,.75,.95,1.25]; /* centre x, z, width, depth of the hole in the floor */
function room1906(w,d){const K=new Kit,A=w/2-.07,B=d/2-.07,pap='#c8bd9f',dd='#8fa096',[hx,hz,hw,hd]=HATCH;
  for(const[x0,x1,z0,z1]of[[-w/2,hx-hw/2,-d/2,d/2],[hx+hw/2,w/2,-d/2,d/2],[hx-hw/2,hx+hw/2,-d/2,hz-hd/2],[hx-hw/2,hx+hw/2,hz+hd/2,d/2]])K.box((x0+x1)/2,FLOOR-.1,(z0+z1)/2,x1-x0,.1,z1-z0,'#a68460',10);
  K.box(hx,FLOOR-.3,hz-hd/2-.05,hw+.3,.2,.1,'#7f6446').box(hx,FLOOR-.3,hz+hd/2+.05,hw+.3,.2,.1,'#7f6446');for(let i=0;i<4;i++)K.box(hx+hw/2+.3+i*.05,FLOOR+.005+i*.032,hz-.1+i*.07,.15,.03,1.3,'#a68460',0,.1+i*.22);
  K.box(0,CEIL,0,w,.1,d,'#cfc5ab',1);const f=[-1,1].map(i=>[i*w/3,.95,1.05,1.75]);roomWall(K,true,B,-A,A,[...f,[0,.95,FLOOR,2.2]],pap,dd,1);for(const q of f)roomWindow(K,true,B,q[0],-1,'#d9cdb0');
  const side=[-1,0,1].map(i=>[i*d/3.1,.95,1.05,1.75]);roomWall(K,false,-A,-B,B,side,pap,dd,1);for(const o of side)roomWindow(K,false,-A,o[0],1,'#d9cdb0');roomWall(K,false,A,-B,B,[side[2],side[1]],pap,dd,1);for(const o of[side[2],side[1]])roomWindow(K,false,A,o[0],-1,'#d9cdb0');
  const bk=[[-w/3,.95,1.05,1.75]];roomWall(K,true,-B,-A,A,bk,pap,dd,1);roomWindow(K,true,-B,-w/3,1,'#d9cdb0');
  K.box(-.52,FLOOR,B-.5,.05,2.15,.9,'#5f6f4f',1,-.12);for(const u of[-.54,.54])K.box(u,FLOOR,B-.08,.12,2.3,.06,WHITE);K.box(0,2.46,B-.08,1.3,.14,.08,WHITE);for(let i=0;i<8;i++)K.box(.54,.5+i*.115+(i%3)*.02,B-.12,.09+(i%2)*.03,.012,.01,'#2c2a28');
  /* stove */
  const sx=1.9,sz=-2.9;K.box(sx,.5,sz,1.0,.62,.62,'#2f2e2c').box(sx,1.12,sz,1.1,.04,.7,'#3a3936').box(sx-.18,.66,sz+.32,.4,.3,.03,'#3a3936').box(sx-.18,.8,sz+.345,.16,.03,.03,BRASS).box(sx+.3,.72,sz+.315,.18,.14,.02,'#e07a35',8);for(const a of[-.42,.42])for(const b of[-.24,.24])K.box(sx+a,FLOOR,sz+b,.06,.26,.06,'#2f2e2c');K.tube(sx+.3,1.16,sz-.1,.085,.085,2.0,'#35342f',0,12).turn(sx-.2,1.16,sz+.05,[[.13,0],[.15,.08],[.1,.17],[.05,.19]],'#6f8a94',0,14).box(sx-.2,1.38,sz+.05,.2,.02,.02,'#35342f').turn(sx+.05,1.16,sz-.14,[[.15,0],[.16,.13]],'#3b3a37',0,14);
  /* bed with a quilt, lifted on bricks with the boxes under it */
  const bx=-1.95,bz=-2.55;K.box(bx,.62,bz,1.3,.2,2.0,'#e6dfcc').box(bx,.76,bz+.22,1.38,.1,1.6,'#a33',12).box(bx,.5,bz+1.0,1.38,.3,.03,'#a33',12).box(bx,.82,bz-.78,1.0,.13,.38,'#efe9da');for(const q of[-1.03,1.03]){for(const a of[-.66,.66])K.tube(bx+a,FLOOR,bz+q,.022,.022,q<0?1.15:.85,'#2e2d2b',0,7).ball(bx+a,FLOOR+(q<0?1.18:.88),bz+q,.045,.045,.045,BRASS,0,1);K.box(bx,FLOOR+(q<0?1.1:.8),bz+q,1.32,.025,.025,'#2e2d2b');for(let i=-3;i<=3;i++)K.box(bx+i*.17,.7,bz+q,.016,q<0?.68:.38,.016,'#2e2d2b')}
  K.box(bx-.1,FLOOR,bz-.1,.6,.28,.5,'#8c6f4f',1).box(bx+.1,FLOOR,bz+.6,.7,.25,.4,'#7c5f42',1);
  /* table, washing, shelf, water */
  table(K,-1.2,1.35,1.25,.8,OAK,'#b6c4bd');joinTo(K,chair(),-1.2,FLOOR,.62,0);joinTo(K,chair(),-1.25,FLOOR,2.1,Math.PI);joinTo(K,chair(OAK),-2.3,FLOOR,1.35,Math.PI/2);lampOn(K,-1.45,.84,1.3);K.turn(-.95,.84,1.45,[[.05,0],[.11,.04],[.14,.09]],'#e3ddcd',0,14).turn(-1.1,.84,1.1,[[.02,0],[.075,.005],[.12,.02]],'#dfe5e4',0,14).ball(-1.1,.9,1.1,.09,.045,.06,'#b98a50',0,1);
  K.box(A-.16,1.55,-1.95+.0,.24,.03,1.0,OAK);for(let i=0;i<5;i++)K.tube(A-.16,1.58,-2.35+i*.2,.06,.06,.16,['#5d3a3f','#8c5a2e','#5d3a3f','#a88f4a','#6a4a50'][i],0,10).tube(A-.16,1.74,-2.35+i*.2,.063,.063,.025,'#b9b4a4',0,10);
  for(const[x,z]of[[2.35,2.9],[2.0,3.15]])K.turn(x,FLOOR,z,[[.12,0],[.155,.28]],'#9aa09c',0,14).tube(x,FLOOR+.22,z,.145,.145,.004,'#6f8d92',0,14);
  K.tube(A-.02-.14,.995+.035,d/3.1+.2,.032,.038,.13,'#cfdedd',0,12).tube(A-.16,.995+.035,d/3.1+.2,.03,.034,.08,'#8fb0b5',0,12);
  for(let i=0;i<22;i++)K.box(-2.9+i*.265,2.62-.25*Math.sin(i/21*Math.PI),-1.05,.27,.012,.012,'#cbbf9f');for(const[u,c,h,q]of[[-1.6,'#e9e3d4',.7,.55],[-.85,'#9db0b5',.55,.5],[-.15,'#c98f74',.5,.45]])K.box(u,2.42-h,-1.05,q,h,.02,c).box(u,2.42-h-.01,-1.03,q*.7,h,.01,c);
  K.box(hx-.72,FLOOR,hz+.35,.3,.07,.12,'#7c5f42').tri([hx-.72,FLOOR+.07,hz+.35],[hx-.72,FLOOR+.34,hz+.35],[hx-.56,FLOOR+.09,hz+.35],'#efe9da');
  porchOn(K,w,d);return K}
