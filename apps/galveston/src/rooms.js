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
  if(cloth){b(0,y+h+.1,.17,w+.6,.03,.03,BRASS);for(const u of[-1,1])for(let i=0;i<5;i++)b(u*(w/2+.2-i*.075),y-.2+i*.02,.15+(i%2)*.035,i%2?.095:.08,h+.3-i*.02,.02,cloth,18)}}
function porchOn(K,w,d,gal){const pd=2.3,z0=d/2,zf=z0+pd,acc='#a9b39a';K.box(0,.02,z0+pd/2+.07,w,.2,pd,'#a99878',1).box(0,2.88,z0+pd/2,w-.1,.04,pd-.1,HAINT,1).box(0,2.92,z0+pd/2,w+.3,.2,pd+.3,'#e4ddcc');
  for(let i=0;i<5;i++){const x=(i/4-.5)*(w-.3);column(K,x,.2,zf-.15,2.72,1);if(i)fret(K,x-.1,2.55,zf-.15,-1,0,i%2?TRIM:acc);if(i<4){fret(K,x+.1,2.55,zf-.15,1,0,i%2?TRIM:acc);const L=(w-.3)/4;K.box(x+L/2,2.8,zf-.15,L,.1,.08,TRIM).box(x+L/2,2.5,zf-.15,L,.05,.06,TRIM);for(let q=1;q<L/.13;q++)K.turn(x+q*.13,2.55,zf-.15,[[.015,0],[.028,.07],[.012,.13],[.028,.19],[.015,.25]],TRIM,0,5)}}
  railing(K,K,-w/2+.2,-.95,.12,0,0,0,zf-.15);railing(K,K,.95,w/2-.2,.12,0,0,0,zf-.15);for(const u of[-1,1])railing(K,K,.15,pd-.3,.12,0,-Math.PI/2,u*(w/2-.15),z0);
  joinChair(K,-w*.3,.2,z0+1.1,.3);joinChair(K,-w*.3+.95,.2,z0+1.2,-.4);for(let i=0;i<3;i++){const x=w*(.28+.08*i),z=zf-.45-.3*(i%2);K.turn(x,.2,z,[[.09,0],[.13,.2],[.14,.24]],'#a5563a',0,12);for(let q=0;q<26;q++){const a=q*2.4,e=.05+.006*q;leafOn(K,x+Math.cos(a)*e,.5+(q*.37%1)*.35,z+Math.sin(a)*e,.13,[Math.cos(a),.7,Math.sin(a)],q%5?'#56733a':'#c9596a')}}}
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
  for(let i=0;i<12;i++){const z=4.05-i*.27;K.box(A-.62,FLOOR,z,1.1,.235*(i+1),.28,i%2?'#cfc6b2':'#d6cdb9').box(A-.62,FLOOR+.235*(i+1),z,1.14,.03,.31,OAK)}K.box(A-1.14,2.25,2.55,.07,.07,4.25,DARK,0,0,.716).tube(A-1.14,FLOOR,4.3,.07,.07,1.15,DARK,0,10).ball(A-1.14,1.48,4.3,.1,.1,.1,DARK,0,1);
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
  more1899(K,w,d);porchOn(K,w,d);return K}

/* ---------- 1906: one room, two metres up ---------- */
const HATCH=[1.25,.75,.95,1.25]; /* centre x, z, width, depth of the hole in the floor */
/* small things of two households */
function vase(K,x,y,z,c,n=9){const r=rng(n+x*10|0);K.turn(x,y,z,[[.04,0],[.07,.05],[.06,.13],[.035,.17],[.05,.2]],c,0,16);for(let i=0;i<n;i++){const a=i*2.4,e=.05+.09*r(),h=.3+.14*r();K.rod([x,y+.18,z],[x+Math.cos(a)*e,y+h,z+Math.sin(a)*e],.004,'#5f7d3c',3).ball(x+Math.cos(a)*e,y+h,z+Math.sin(a)*e,.035,.028,.035,['#dc8f98','#f0e6d8','#eeb7ba'][i%3],0,1);leafOn(K,x+Math.cos(a+1)*e*.9,y+h-.09,z+Math.sin(a+1)*e*.9,.07,[Math.cos(a),.6,Math.sin(a)],'#56733a')}}
function cat(K,x,y,z,ry,c='#8a6a44',d='#5f4528'){const S=new Skin,col=(a,b,e)=>Math.sin(e*46+a*9)>.45?C(d):C(c);S.loft([[0,.07,-.20,.02,.02],[0,.085,-.14,.085,.075],[0,.09,0,.11,.085],[0,.085,.11,.085,.075],[0,.09,.18,.05,.05]],16,col,13).loft([[0,.11,.15,.03,.03],[0,.125,.20,.062,.055],[0,.115,.25,.055,.045],[0,.10,.29,.02,.018]],14,col,13).loft([[.03,.05,-.19,.022,.022],[.13,.04,-.16,.024,.024],[.17,.04,-.02,.022,.022],[.13,.04,.10,.012,.012]],8,col,13);for(const q of[-1,1])S.loft([[q*.035,.16,.205,.022,.012],[q*.045,.205,.205,.003,.003]],6,c);K.join(S,x,y,z,ry)}
function hatOnPeg(K,x,y,z,c,band){K.turn(x,y,z,[[.16,0],[.165,.008],[.09,.012],[.088,.085],[.075,.095],[.001,.096]],c,13,20).tube(x,y+.014,z,.092,.091,.026,band,0,18)}
function more1899(K,w,d){const A=w/2-.07,B=d/2-.07,P=-.9;
  /* picture rail, panels, rosette and a gas lamp of brass */
  for(const[L,x,z,al]of[[w-.2,0,B-.085,1],[w-.2,0,-B+.085,1],[w-.2,0,P+.085,1]])K.box(x,2.72,z,L,.05,.035,WHITE);for(const q of[-1,1])K.box(q*(A-.085),2.72,0,.035,.05,d-.2,WHITE);
  const gx=-.4,gz=2.5;for(let i=0;i<24;i++){const a=i/24*6.283;K.ball(gx+Math.cos(a)*.42,CEIL-.03,gz+Math.sin(a)*.42,.05,.03,.05,WHITE,0,0)}K.tube(gx,CEIL-.06,gz,.36,.40,.06,WHITE,0,28).rod([gx,CEIL-.05,gz],[gx,2.35,gz],.014,BRASS,8).ball(gx,2.34,gz,.055,.07,.055,BRASS,0,2);for(let i=0;i<4;i++){const a=i*1.571+.4,c=Math.cos(a),s=Math.sin(a);let p=[gx,2.36,gz];for(let k=1;k<=6;k++){const u=k/6,q=[gx+c*.36*u,2.36-.12*Math.sin(u*3.1),gz+s*.36*u];K.rod(p,q,.011,BRASS,6);p=q}K.turn(p[0],p[1],p[2],[[.03,0],[.075,.04],[.095,.11],[.08,.17],[.09,.2]],'#ffe9bd',8,14)}
  /* hats and coats by the door; umbrellas */
  const hx=3.1,hz=B-.14;K.box(hx,1.62,hz,.8,.12,.03,DARK);for(let i=0;i<4;i++)K.rod([hx-.3+i*.2,1.68,hz-.02],[hx-.3+i*.2,1.71,hz-.11],.012,BRASS,6);hatOnPeg(K,hx-.3,1.74,hz-.14,'#dfc98f','#232c3c');K.join(new Skin().loft([[0,1.66,0,.05,.03],[0,1.58,0,.17,.05],[0,1.2,0,.19,.065],[0,.86,0,.22,.07],[0,.85,0,.2,.05]],16,'#3f4650',13,{mod:(a,v)=>1+.09*v*Math.cos(a*6)}),hx+.12,0,hz-.12);K.turn(hx-.62,FLOOR,hz-.08,[[.1,0],[.11,.5],[.12,.52]],'#6f8a94',0,14).rod([hx-.64,FLOOR+.1,hz-.07],[hx-.56,1.16,hz-.12],.022,'#26282a',8).rod([hx-.6,FLOOR+.1,hz-.09],[hx-.68,1.1,hz-.05],.022,'#5a2a2a',8);
  /* a chart of the Gulf above the desk, his rulers and his ink */
  const mz=P+.09;
  const cx=-5.1,cy=1.5;K.box(cx,cy,mz,1.0,.8,.02,'#efe4c6').box(cx,cy-.03,mz+.01,1.06,.03,.03,DARK).box(cx,cy+.8,mz+.01,1.06,.03,.03,DARK);{const Z=mz+.014,y=cy+.05,coast=[[-.45,.45],[-.33,.50],[-.2,.47],[-.07,.52],[.03,.49],[.12,.54],[.22,.50],[.30,.42],[.33,.25],[.38,.16],[.42,.30]];for(let i=1;i<coast.length;i++)K.strip([cx+coast[i-1][0],y+coast[i-1][1],Z],[cx+coast[i][0],y+coast[i][1],Z],.02,'#7a5a34');for(const[a,b]of[[-.4,.2],[-.3,.08],[-.05,.02],[.15,.06]])K.strip([cx+a,y+b,Z],[cx+a+.14,y+b+.03,Z],.01,'#4b7a82');for(let i=1;i<9;i++)K.box(cx-.5+i*.111,cy+.02,Z-.002,.003,.76,.002,'#c9b88c');for(let i=1;i<7;i++)K.box(cx,cy+i*.114,Z-.002,.96,.003,.002,'#c9b88c')}
  K.box(-A+.72,1.012,.30,.03,.012,.42,BRASS,0,.3).rod([-A+.3,1.03,.25],[-A+.52,1.03,.34],.006,DARK,5).tube(-A+.28,1.01,.1,.028,.02,.045,'#7a2b26',0,10).ball(-A+.8,1.035,-.42,.05,.022,.035,'#a9a08a',0,1);
  /* sofa cushions, a shawl, a basket of wool, the toys on the rug, a sleeping cat */
  for(const[x,c]of[[-2.85,'#b5644a'],[-1.6,'#c9a25a']])K.join(new Skin().loft([[0,-.17,0,.02,.02],[0,-.14,0,.16,.05],[0,0,0,.18,.085],[0,.14,0,.16,.05],[0,.17,0,.02,.02]],14,c,13,{sq:.6}),x,.86,4.72,.1);for(let i=0;i<9;i++)K.box(-2.35+i*.06,.67+(i%2)*.006,4.55,.058,.016,.5,i%3?'#cdbfa0':'#7f5b58',13).box(-2.35+i*.06,.40,4.335,.058,.28,.014,i%3?'#cdbfa0':'#7f5b58',13);
  K.turn(.25,FLOOR,2.65,[[.12,0],[.17,.1],[.18,.2],[.16,.21]],'#a98250',13,18).ball(.2,.47,2.62,.075,.07,.075,'#7f5b58',13,2).ball(.32,.47,2.7,.07,.07,.07,'#4f6a75',13,2).ball(.24,.5,2.74,.06,.06,.06,'#c9a25a',13,2).rod([.15,.45,2.6],[.36,.66,2.78],.005,'#d8d0bc',4).rod([.3,.45,2.58],[.17,.68,2.76],.005,'#d8d0bc',4);
  cat(K,-1.75,FLOOR+.015,2.35,2.2);{const S=new Kit;S.box(0,.10,0,.07,.09,.2,'#a5653a').box(0,.16,.11,.05,.13,.06,'#a5653a',0,0,-.3).box(0,.27,.16,.045,.05,.11,'#a5653a',0,0,.3);for(const a of[-.03,.03])for(const b of[-.07,.07])S.box(a,.03,b,.02,.09,.02,'#8c5230');S.box(0,.015,0,.11,.018,.27,'#b5483a');for(const a of[-1,1])for(const b of[-.09,.09])S.ring(a*.06,.025,b,.028,.005,.012,'#26282a',10);K.join(S,-2.9,FLOOR+.015,2.2,.7)}for(let i=0;i<6;i++)K.box(-3.25+i%3*.11,FLOOR+.015+(i/3|0)*.09,1.75+(i%2)*.03,.085,.085,.085,['#b5483a','#4f6a75','#d8b15a','#5f7d3c','#e9e2d2','#7f5b58'][i],0,i);
  for(const q of[-1,1])for(let i=0;i<46;i++)K.box(-2.3+q*1.83,FLOOR+.003,1.37+i*.0585,.07,.006,.018,'#d9c9a0');
  vase(K,.35,.84,-3.2,'#4f6a75',12);vase(K,-3.72,.84,3.66,'#e9e2d2',8);
  /* lace on the table edge, cutlery, a cake under glass, the clock shelf, family pictures on the stairs */
  for(let i=0;i<40;i++)for(const q of[-1,1])K.disc(-1.16+i*.0595,.60,-3.2+q*.575,.03,.006,'#efe8d8',8);for(const u of[-.75,0,.75])for(const q of[-.33,.33])for(const e of[-.15,.15])K.box(u+e,.842,-3.2+q,.014,.004,.17,'#b9bdb9');K.turn(-.38,.84,-3.2,[[.07,0],[.02,.02],[.02,.07],[.14,.085]],'#dfe5e4',0,18).tube(-.38,.925,-3.2,.10,.10,.07,'#c98a4a',0,18).tube(-.38,.995,-3.2,.10,.095,.015,'#f0e6d8',0,18);
  for(let i=0;i<4;i++){const z=3.6-i*.72,y=1.85+i*.2;K.box(A-.09,y-.0,z,.03,.42-.06*(i%2),.34,DARK).box(A-.108,y+.04,z,.01,.34-.06*(i%2),.26,'#d9cdb0').ball(A-.112,y+.22,z,.008,.06,.045,'#7a6048',0,1).ball(A-.112,y+.11,z,.008,.07,.08,'#4a4038',0,1)}
  for(let i=0;i<11;i++){const z=4.05-i*.27;K.turn(A-1.14,FLOOR+.235*(i+1)+.0,z,[[.03,0],[.018,.1],[.032,.2],[.016,.4],[.03,.55],[.02,.8]],WHITE,0,8)}for(let i=0;i<12;i++){const z=4.05-i*.27;K.box(A-.62,FLOOR+.235*(i+1)+.03,z,.62,.008,.28,'#7c2f2a',11).box(A-.62,FLOOR+.235*i+.02,z+.146,.62,.215,.008,'#7c2f2a',11)}
  for(let j=0;j<4;j++)for(const u of[-.02,1])K.box(-4.44+u*1.7,FLOOR+.09+j*.43,P+.3,.03,.26,.2,book[(j*2+u*3|0)%6]);K.turn(-4.1,2.37,P+.28,[[.08,0],[.1,.02],[.03,.05],[.06,.1],[.1,.2],[.07,.28],[.04,.3]],'#4f6a75',0,16);K.box(-3.2,2.37,P+.28,.34,.2,.2,DARK).tri([-3.4,2.57,P+.38],[-3.0,2.57,P+.38],[-3.2,2.72,P+.38],DARK)}
function more1906(K,w,d){const A=w/2-.07,B=d/2-.07;
  /* pans over the stove, a plate rack, a broom, wood for the fire */
  K.rod([.9,2.32,-3.52],[2.75,2.32,-3.52],.012,'#35342f',6);[['#3b3a37',.17],['#8a5a3a',.13],['#3b3a37',.15],['#9aa09c',.11]].forEach(([c,R],i)=>{const x=1.1+i*.45;K.rod([x,2.32,-3.52],[x,2.02,-3.5],.011,c,5).rod([x,2.02-R,-3.54],[x,2.02-R,-3.47],R,c,20).rod([x,2.02-R,-3.465],[x,2.02-R,-3.46],R*.86,SHADE(c),20)});
  for(let j=0;j<2;j++){K.box(-.35,1.55+j*.42,-B+.16,1.15,.03,.2,OAK);for(let i=0;i<5;i++)K.rod([-.8+i*.22,1.70+j*.42,-B+.17],[-.8+i*.22,1.715+j*.42,-B+.12],.095,['#dfe5e4','#8fa8b4','#e9e0cc'][(i+j)%3],18).rod([-.8+i*.22,1.712+j*.42,-B+.185],[-.8+i*.22,1.714+j*.42,-B+.18],.06,'#c3cfd0',16)}for(let i=0;i<5;i++)K.rod([-.8+i*.22,1.53,-B+.2],[-.8+i*.22,1.49,-B+.2],.008,BRASS,4).tube(-.8+i*.22,1.40,-B+.2,.035,.04,.08,['#8fa8b4','#dfe5e4'][i%2],0,12);
  K.rod([2.7,FLOOR,-.9],[2.84,1.75,-.95],.016,OAK,6);K.join(new Skin().loft([[0,.0,0,.16,.045],[0,.16,0,.11,.035],[0,.30,0,.03,.03]],12,'#c9a85a',13),2.72,FLOOR,-.9,1.3);K.box(2.65,FLOOR,-3.0,.4,.3,.55,'#7c5f42',1);for(let i=0;i<6;i++)K.rod([2.5+(i%3)*.14,FLOOR+.3+(i/3|0)*.11,-3.25],[2.5+(i%3)*.14,FLOOR+.3+(i/3|0)*.11,-2.78],.055,['#9a7a55','#86684a'][i%2],7);
  /* boots by the door, caked with grey; oilskins; a lantern; a calendar; flour */
  for(const[x,r]of[[.82,.1],[1.0,-.2]])K.join(new Skin().loft([[0,.04,.13,.03,.03],[0,.055,.07,.05,.05],[0,.07,-.01,.052,.07],[0,.2,-.03,.055,.065],[0,.38,-.03,.062,.072],[0,.385,-.03,.05,.06]],12,(a,y)=>y<.15?C('#8d8674'):C('#3b2f26'),0),x,FLOOR,3.45,r+Math.PI);K.join(new Skin().loft([[0,1.72,0,.04,.03],[0,1.62,0,.17,.05],[0,1.2,0,.2,.06],[0,.95,0,.23,.07]],14,'#b59a3c',13,{mod:(a,v)=>1+.1*v*Math.cos(a*5)}),1.05,0,B-.16);K.rod([1.05,1.72,B-.08],[1.05,1.75,B-.17],.012,BRASS,5);
  K.turn(-2.72,FLOOR,2.5,[[.08,0],[.09,.03],[.06,.05],[.075,.1],[.085,.17],[.05,.25],[.055,.28]],'#8c3f31',0,14).turn(-2.72,FLOOR+.07,2.5,[[.065,0],[.08,.09],[.05,.16]],'#ffe3a8',8,12).ring(-2.72,FLOOR+.3,2.5,.09,.08,.01,IRON,14);K.box(-A+.085,1.5,1.55+.0,.012,.42,.3,'#efe4c6').box(-A+.093,1.75,1.55,.008,.14,.26,'#6f8f8c');for(let j=0;j<4;j++)for(let i=0;i<6;i++)K.box(-A+.094,1.54+j*.045,1.45+i*.04,.004,.018,.018,'#5a4a3a');
  K.join(new Skin().loft([[0,.0,0,.17,.14],[0,.14,0,.2,.16],[0,.34,0,.17,.14],[0,.42,0,.07,.06],[0,.5,0,.10,.07]],14,'#e4dcc6',13,{mod:(a,v)=>1+.05*Math.cos(a*4)}),2.55,FLOOR,-2.1);for(let i=0;i<3;i++)K.box(2.37,FLOOR+.17+i*.045,-2.1,.008,.02,.15,'#4f6a75');
  cat(K,-1.75,.865,-2.1,1.1,'#4a4640','#2b2825');vase(K,-1.2,.84,1.35,'#b9b4a4',5);K.box(-.9,.842,1.62,.2,.02,.14,'#6d2f27',0,.2).box(-1.62,.842,1.62,.22,.006,.15,'#efe8d4',0,-.2);
  /* a rag rug, a trunk, the wash tub and board, a shelf with the Bible and a shell */
  for(let i=6;i>0;i--)K.turn(-.35,FLOOR+.002*(7-i),-.45+.0,[[.001,.006],[i*.11,.006],[i*.11+.005,0]],['#7f5b58','#c9b48c','#4f6a75','#a5653a','#8a8f7c','#c9a25a'][i%6],13,26);T_.trunk(K,-2.35,FLOOR,.25,Math.PI/2,'#5f4630');K.turn(-2.3,FLOOR,2.95,[[.26,0],[.34,.28],[.36,.29]],'#9aa09c',0,18);{const S=new Kit;S.box(0,0,0,.36,.62,.03,OAK);for(let i=0;i<9;i++)S.box(0,.12+i*.04,.02,.28,.02,.015,'#a9b0ad');K.join(S,-2.3,FLOOR+.05,2.98,.5)}
}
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
  more1906(K,w,d);porchOn(K,w,d);return K}
