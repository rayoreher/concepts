// What rolls and what is carried through the street: a horse, a coach, a sedan chair.
import * as T from 'three';import {Geo,M} from './geo.js';
import {hash,mix} from './base.js';

const sides=[-1,1],pi=Math.PI,tau=2*pi,{sin,cos}=Math;
const hideC='#402c24',iron='#302f2c',black='#201f1e',steel='#777875',chrome='#c6c6b9',brass='#c69851',
  red='#8d3528',pine='#96683e',oak='#66462f',ivory='#f3dfb2',ruby='#ad2720';

const box=(g,x,y,z,l,h,w,c,k=4,o)=>g.box([x,y,z],[l,h,w],c,k,o);
const line=(g,a,b,r,c=iron,k=4,n=6)=>g.rod(a,b,r,c,k,n);
const lerp=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));

function face(g,p,c,k=4){
  const [a,b,,d]=p,[x,y,z]=b.map((v,i)=>v-a[i]),[u,v,w]=d.map((v,i)=>v-a[i]);
  const n=[y*w-z*v,z*u-x*w,x*v-y*u],l=Math.hypot(...n);
  g.quad(p,n.map(t=>t/l),c,k,undefined,.8,k===M.glass?[-.5,.5,.5,-.5]:0);
}

function cap(g,p,c,k){
  const mid=p.reduce((a,b)=>a.map((v,i)=>v+b[i]/p.length),[0,0,0]);
  for(let i=0;i<p.length;i+=2)face(g,[mid,p[i],p[i+1],p[(i+2)%p.length]],c,k);
}

function loft(g,rows,c,k=4){
  cap(g,rows[0].slice().reverse(),c,k);
  for(let j=1;j<rows.length;j++){
    const a=rows[j-1],b=rows[j];
    for(let i=0;i<a.length;i++){
      const t=(i+1)%a.length;
      face(g,[a[i],a[t],b[t],b[i]],c,k);
    }
  }
  cap(g,rows.at(-1),c,k);
}

// Turn an axial profile around x, y or z. Profile entries are distance and radius.
function turn(g,p,axis,profile,c,n=12,k=4,closed=true){
  const at=(u,h,r)=>{
    const a=p.slice();
    a[axis]+=h;
    a[(axis+1)%3]+=r*cos(tau*u);
    a[(axis+2)%3]+=r*sin(tau*u);
    return a;
  };
  for(let j=1;j<profile.length;j++){
    const [a,r]=profile[j-1],[b,s]=profile[j];
    g.sheet((u,v)=>at(u,mix(a,b,v),mix(r,s,v)),n,1,c,k);
  }
  if(closed)for(const s of sides)
    cap(g,Array.from({length:n},(_,i)=>at(s*i/n,...profile[s<0?0:profile.length-1])),c,k);
}

function cyl(g,p,axis,l,r,c,n=12,k=4){
  turn(g,p,axis,[[-l/2,r],[l/2,r]],c,n,k);
}

function oval(g,x,y,z,a,b,d,c,k=M.cloth,tilt=0,n=12){
  const point=(u,v)=>{
    const t=(pi-.22)*(v-.5),h=a*cos(t)*cos(tau*u),w=b*sin(t);
    return [x+h*cos(tilt)-w*sin(tilt),y+h*sin(tilt)+w*cos(tilt),z-d*cos(t)*sin(tau*u)];
  };
  g.sheet(point,n,8,c,k);
  for(const s of sides)cap(g,Array.from({length:n},(_,i)=>point(s*i/n,(s+1)/2)),c,k);
}

function wheel(g,x,z,r,w,spokes,c,wood=false){
  const p=[x,r,z],a=w/2,t=r*(wood?.91:.87),k=wood?M.wood:4;
  turn(g,p,2,[[-a,t],[-a,wood?r-.009:r],[a,wood?r-.009:r],[a,t],[-a,t]],wood?oak:steel,24,k,false);
  if(wood)turn(g,p,2,[[-a,r-.01],[-a,r],[a,r],[a,r-.01]],iron,24,4,false);
  if(spokes)for(let i=0;i<spokes;i++){
    const b=tau*i/spokes;
    line(g,p,[x+t*1.03*cos(b),r+t*1.03*sin(b),z],r*.044,c,k,5);
  }
  else cyl(g,p,2,w*.8,t*1.02,iron,16);
  cyl(g,p,2,w*1.65,r*.19,c,12,k);
  cyl(g,p,2,w*1.86,r*.09,iron,8);
}

function sections(g,z,rows,c,k=M.cloth,n=10){
  loft(g,rows.map(([y,x,a,b])=>Array.from({length:n},(_,i)=>
    [x+a*sin(tau*i/n),y,z+b*cos(tau*i/n)])),c,k);
}

function lamp(g,x,y,z,s,r,c=ivory){
  cyl(g,[x,y,z],0,r*.86,r,iron);cyl(g,[x+s*r*.44,y,z],0,r*.12,r*.88,brass);
}

/** A beast on four legs: walk(d, w) puts its feet down by the metres walked. */
function gait(body,legs,S){const r=new T.Group();r.add(body);const L=legs.map(q=>{const a=new T.Group(),b=new T.Group();a.position.set(q.hip[0],q.hip[1],0);q.u.position.set(-q.hip[0],-q.hip[1],0);a.add(q.u);if(q.l){b.position.set(q.kn[0]-q.hip[0],q.kn[1]-q.hip[1],0);q.l.position.set(-q.kn[0],-q.kn[1],0);b.add(q.l);a.add(b)}r.add(a);return {...q,a,b}});
  r.walk=(d,w=1)=>{for(const q of L){const f=((d/S+q.ph)%1+1)%1,on=.62,A=Math.asin(Math.min(.9,S*on/2/q.hip[1])),s=f<on?1-2*f/on:-1+2*((f-on)/(1-on))**.9,sw=f<on?0:sin(pi*(f-on)/(1-on));q.a.rotation.z=A*s*w;if(q.l)q.b.rotation.z=(q.hind?.75:-.95)*sw*w}body.position.y=.012*w*cos(4*pi*d/S)};r.walk(0,0);return r}
export function horse(mat,colour='#835139',o={}){
  const g=new Geo(),legs=[],hair='#30241f',hide='#402c24';
  const strap=(a,b,r=.018)=>line(g,a,b,r,hide,M.cloth);

  oval(g,-.24,1.103,0,.79,.392,.339,colour,M.cloth,.04,20);
  oval(g,-.706,1.167,0,.38,.396,.351,colour);
  oval(g,.238,1.158,0,.351,.422,.326,colour);
  sections(g,0,[[1.04,.34,.19,.18],[1.33,.364,.326,.277],[1.52,.451,.312,.231],
    [1.73,.606,.243,.177],[1.884,.734,.164,.133],[1.97,.78,.103,.08]],colour,M.cloth,16);
  sections(g,0,[[1.35,1.077,.086,.084],[1.417,1.097,.137,.127],[1.504,1.074,.136,.116],
    [1.675,.938,.168,.132],[1.766,.845,.209,.168],[1.893,.823,.157,.149],
    [1.976,.784,.104,.082]],colour,M.cloth,14);
  oval(g,1.123,1.427,0,.118,.089,.126,hide);
  sections(g,0,[[.319,-1.117,.067,.048],[.64,-1.154,.092,.084],[1.027,-1.124,.077,.075],
    [1.323,-1.051,.077,.072],[1.421,-.937,.071,.061]],hair);
  for(let i=0;i<10;i++)oval(g,.135+.054*i,1.46+.049*i,.048,.083,.162,.092,hair,M.cloth,-.36,8);

  for(const s of sides){
    const z=.207*s,f=.296+.066*s,h=-.738-.085*s;
    sections(g,z,[[.94,.264,.06,.05],[1.124,.233,.196,.129],[1.331,.226,.139,.11]],colour);
    sections(g,z,[[.98,-.66,.10,.08],[1.177,-.71,.23,.145],[1.382,-.702,.154,.106]],colour);
    // each leg hangs from the body in two pieces
    for(const [x,up,lo,kn,ph] of [[f,[[.50,f+.012,.05,.045],[.58,f,.066,.062],[.75,.28,.085,.08],[.95,.262,.115,.105],[1.10,.25,.10,.08]],[[.069,f,.054,.056],[.18,f-.028,.06,.053],[.407,f,.046,.048],[.533,f+.015,.069,.061],[.60,f,.055,.05]],.56,s>0?.25:.75],
      [h,[[.48,h-.055,.05,.046],[.57,h-.06,.078,.066],[.735,-.686,.125,.099],[.92,-.64,.185,.13],[1.14,-.69,.15,.10]],[[.067,h,.058,.052],[.192,h-.031,.055,.048],[.448,h-.053,.059,.054],[.547,h-.068,.074,.063],[.60,h-.06,.06,.05]],.55,s>0?0:.5]]){
      const U=new Geo(),W=new Geo();sections(U,z,up,colour);sections(W,z,lo,colour);sections(W,z,[[0,x+.024,.092,.074],[.048,x+.019,.086,.071],[.114,x,.061,.057]],iron,M.stone);legs.push({u:U.build(mat),l:W.build(mat),hip:[x===f?.25:-.68,1.08],kn:[x+(x===f?.01:-.06),kn],hind:x!==f,ph})}
    sections(g,s*.089,[[1.88,.768,.062,.055],[2.013,.762,.049,.043],
      [2.109,.791,.011,.014]],colour);
    oval(g,.949,1.784,.13*s,.036,.03,.029,black,M.stone);
    oval(g,1.196,1.466,.085*s,.023,.02,.018,black);

    strap([.766,1.94,.131*s],[1.093,1.461,.133*s]);
    strap([1.101,1.462,.138*s],[.44,1.279,.339*s],.011);
    strap([.44,1.279,.339*s],[-.844,1.036,.355*s],.012);
    strap([.39,1.032,.302*s],[-.84,1.031,.355*s],.029);
    strap([-.83,1.031,.355*s],[-.89,1.286,.24*s]);
    cyl(g,[.419,1.222,s*.338],2,.055,.054,brass);
    cyl(g,[1.093,1.461,.143*s],2,.023,.034,brass);
  }

  if(o.pack){for(const s of sides){oval(g,-.28,1.16,.47*s,.36,.24,.17,'#a88a5a',M.cloth,0,12);strap([-.5,1.5,.1*s],[-.5,1.2,.52*s]);strap([-.05,1.5,.1*s],[-.05,1.2,.52*s])}box(g,-.28,1.62,0,.62,.30,.46,'#5a3a24',M.wood);box(g,-.28,1.60,0,.05,.34,.50,'#2e241c',M.cloth);box(g,-.28,1.46,0,.8,.06,.6,'#7a3a2c',M.cloth)}

  // Padded collar, belly band and noseband.
  for(const [x,y,a,b,r,t] of [[.389,1.302,.406,.335,.059,.32],
    [-.14,1.108,.397,.344,.028,0],[1.064,1.514,.14,.132,.016,.42]]){
    g.sheet((u,v)=>{
      const h=(a+r*cos(tau*u))*cos(tau*v),d=-r*sin(tau*u);
      return [x+d*cos(t)-h*sin(t),y+h*cos(t)+d*sin(t),(b+r*cos(tau*u))*sin(tau*v)];
    },8,24,hide,M.cloth);
  }
  return gait(g.build(mat),legs,o.stride??1.55);
}


/** A town coach of the 1800s: a dark box on springs, four wheels, a driver's seat, two lamps. It faces +x. */
export function coach(mat,c='#3a2026'){
  const g=new Geo(),WH=[];for(const s of sides){for(const [x,z,r,n] of [[-.95,s*.78,.56,12],[.95,s*.74,.43,10]]){const q=new Geo();wheel(q,0,z,r,.06,n,c,true);WH.push([q.build(mat),x,r])}for(const x of [-.95,.95])g.sheet((u,v)=>[x+(u-.5)*1.1,.56+.16*Math.abs(u-.5)*2+.02*v,s*(.56+.07*v)],8,1,iron,M.metal)}
  line(g,[-1,.55,0],[1,.45,0],.05,iron);line(g,[1,.45,0],[1.42,.47,0],.05,iron);line(g,[1.36,.50,-.40],[1.36,.50,.40],.04,oak,M.wood);for(const x of [-.95,.95])line(g,[x,x<0?.56:.43,-.8],[x,x<0?.56:.43,.8],.035,iron);
  const R=[[.62,.55],[.78,.78],[1.15,.86],[1.75,.84],[2.0,.80]];for(let i=0;i<R.length-1;i++){const [y0,a]=R[i],[y1,b]=R[i+1];for(const s of sides){const gl=i===2;face(g,s>0?[[-a,y0,s*.60],[a,y0,s*.60],[b,y1,s*.62],[-b,y1,s*.62]]:[[a,y0,s*.60],[-a,y0,s*.60],[-b,y1,s*.62],[b,y1,s*.62]],gl?'#22262a':c,gl?M.glass:M.cloth);face(g,s>0?[[a,y0,.60],[a,y0,-.60],[b,y1,-.62],[b,y1,.62]]:[[-a,y0,-.60],[-a,y0,.60],[-b,y1,.62],[-b,y1,-.62]],gl&&s>0?'#22262a':c,gl&&s>0?M.glass:M.cloth)}}
  for(const s of sides)for(const x of [-.84,-.30,.30,.84])box(g,x,1.45,s*.625,.06,.62,.03,black);box(g,0,2.03,0,1.78,.08,1.34,black);box(g,0,.62,0,1.2,.06,1.2,black);for(const s of sides)box(g,0,1.0,s*.625,.58,.62,.03,c,M.cloth);
  box(g,1.28,1.25,0,.5,.12,.95,hideC,M.cloth);box(g,1.10,1.5,0,.08,.46,.95,hideC,M.cloth);box(g,1.62,.95,0,.42,.05,.9,black);line(g,[1.4,.45,0],[1.3,1.2,0],.05,iron);for(const s of sides){lamp(g,.98,1.55,s*.72,1,.09);line(g,[1.3,.5,s*.35],[3.6,.95,s*.42],.03,oak,M.wood)}
  return rolling(g.build(mat),WH)}
/** Puts wheels under a body; walk(d) turns each by the metres rolled. */
function rolling(body,WH){const r=new T.Group();r.add(body);const L=WH.map(([m,x,R])=>{const a=new T.Group();a.position.set(x,R,0);m.position.y=-R;a.add(m);r.add(a);return [a,R]});r.walk=d=>{for(const [a,R] of L)a.rotation.z=-d/R};return r}
/** A cart of the building years: two high wheels, a bed of boards, blocks of stone on it. It is drawn by an ox and faces +x. */
export function cart(mat,load='stone'){const g=new Geo(),WH=[];for(const s of sides){const q=new Geo();wheel(q,0,s*.74,.66,.09,8,oak,true);WH.push([q.build(mat),-.1,.66]);box(g,-.1,1.16,s*.60,2.3,.28,.05,pine,M.wood);line(g,[1.0,.86,s*.34],[3.2,1.12,s*.16],.045,oak,M.wood,6)}line(g,[-.1,.66,-.78],[-.1,.66,.78],.05,oak,M.wood,6);for(const s of sides)box(g,-.1,.78,s*.45,.20,.20,.14,oak,M.wood);box(g,-.1,.92,0,2.4,.10,1.22,pine,M.wood);box(g,-1.26,1.16,0,.05,.28,1.2,pine,M.wood);
  if(load==='stone')for(let i=0;i<7;i++)box(g,-.95+(i%4)*.56+(i>3?.12:0),1.16+(i>3?.36:0),(i%2?-.24:.24),.52,.36,.44,'#b9b3a4',M.stone,{rot:[0,.16*(hash(i,3)-.5),0]});else for(let i=0;i<8;i++)oval(g,-.95+(i%4)*.55,1.2+(i>3?.3:0),i>3?0:(i%2?-.26:.26),.34,.17,.22,'#b8a47c',M.cloth,0,10);
  line(g,[3.15,1.22,-.34],[3.15,1.22,.34],.06,oak,M.wood,6);return rolling(g.build(mat),WH)}
/** An ox before the cart. */
export function ox(mat,c='#a88a68'){const g=new Geo(),legs=[],dk='#4a3a2c';oval(g,-.15,1.02,0,.95,.42,.38,c,M.cloth,.02,16);oval(g,.55,1.10,0,.40,.42,.32,c,M.cloth,0,14);oval(g,-.80,1.08,0,.36,.38,.33,c);oval(g,.95,1.12,0,.34,.25,.19,c,M.cloth,-.15,12);oval(g,1.34,1.04,0,.27,.15,.13,c,M.cloth,-.75,12);oval(g,1.50,.86,0,.10,.10,.11,dk);line(g,[-1.13,1.2,0],[-1.18,.55,0],.022,c,M.cloth,5);oval(g,-1.18,.48,0,.05,.10,.05,dk);
  for(const s of sides){line(g,[1.24,1.18,s*.10],[1.26,1.26,s*.30],.032,'#d8cba8',M.stone,6);line(g,[1.26,1.26,s*.30],[1.34,1.46,s*.36],.02,'#d8cba8',M.stone,6);oval(g,1.18,1.13,s*.20,.05,.04,.09,c);oval(g,1.38,1.10,s*.115,.022,.022,.016,black);
    for(const [x,h,ph] of [[.50,0,s>0?.25:.75],[-.82,1,s>0?0:.5]]){const U=new Geo(),W=new Geo(),z=s*.22;sections(U,z,[[.42,x-.01,.055,.05],[.52,x,.075,.07],[.72,x+.02,.11,.10],[1.0,x,.15,.11]],c);sections(W,z,[[.09,x,.05,.05],[.25,x-.01,.045,.045],[.42,x,.06,.055],[.50,x,.05,.05]],c);sections(W,z,[[0,x+.02,.085,.07],[.10,x+.01,.06,.06]],dk,M.stone);legs.push({u:U.build(mat),l:W.build(mat),hip:[x,.95],kn:[x,.46],hind:h,ph})}}
  return gait(g.build(mat),legs,1.15)}
/** A goat of the hillside, or with other colours a dog. */
export function goat(mat,c='#cfc4ac',dog=0){const g=new Geo(),legs=[],k=dog?.62:1,dk='#4a4034';const o=(x,y,z,a,b,d,col=c,t=0)=>oval(g,x*k,y*k,z*k,a*k,b*k,d*k,col,M.cloth,t,10);o(-.05,.62,0,.40,.17,.15);o(.24,.64,0,.18,.18,.14);o(.44,.80,0,.19,.09,.07,c,.9);o(.58,.93,0,.15,.07,.06,c,-.5);o(.69,.87,0,.05,.04,.045,dk);if(dog)line(g,[-.42*k,.68*k,0],[-.62*k,.88*k,0],.018,c,M.cloth,5);else{o(-.47,.74,0,.08,.04,.04,c,-.6);o(.62,.78,0,.03,.09,.03)}
  for(const s of sides){o(.50,.95,s*.10,.05,.025,.07);if(!dog){line(g,[.52,.99,s*.03],[.44,1.14,s*.06],.016,'#8a7a5c',M.stone,5);line(g,[.44,1.14,s*.06],[.33,1.18,s*.08],.010,'#8a7a5c',M.stone,5)}for(const [x,h,ph] of [[.24,0,s>0?.25:.75],[-.34,1,s>0?0:.5]]){const U=new Geo();sections(U,s*.085*k,[[0,x*k,.028*k,.028*k],[.05*k,x*k,.022*k,.024*k],[.30*k,x*k,.028*k,.026*k],[.42*k,(x-.01*h)*k,.055*k,.04*k],[.60*k,x*k,.08*k,.05*k]],c,M.cloth,8);legs.push({u:U.build(mat),hip:[x*k,.58*k],hind:h,ph})}}
  return gait(g.build(mat),legs,.62*k)}
/** From the coachman's hands through the rings of the collar to the bit; the horse stands 3.2 m ahead. */
export function reins(mat){const g=new Geo();for(const s of sides)for(const [a,b] of [[[1.655,1.544,s*.10],[3.59,1.625,s*.275]],[[3.59,1.625,s*.275],[4.293,1.461,s*.15]],[[1.655,1.544,s*.10],[1.60,1.40,s*.05]]])line(g,a,b,.011,'#402c24',M.cloth,5);return g.build(mat)}
/** The rope from the mule's bit to the hand of the one who leads it. */
export function halter(mat){const g=new Geo(),P=[[.918,1.227,.13],[.99,1.13,.22],[1.07,1.08,.33],[1.15,1.10,.43],[1.16,.98,.44],[1.14,.80,.45]];for(let i=1;i<P.length;i++)line(g,P[i-1],P[i],.013,'#b8a070',M.cloth,5);return g.build(mat)}
/** The belt of a chairman: over the shoulders and down to the poles, so that the back carries and not the hands. */
export function straps(mat){const g=new Geo();for(const s of sides){const P=[[0,1.455,-.105],[s*.10,1.465,-.045],[s*.155,1.425,.055],[s*.24,1.27,.125],[s*.43,.875,.115]];for(let i=1;i<P.length;i++)line(g,P[i-1],P[i],.017,'#6a4a2e',M.cloth,5)}return g.build(mat)}
/** What people carry between them or on their backs. */
export function trunk(mat){const g=new Geo();box(g,0,.62,0,.95,.42,.5,'#5a3a24',M.wood);g.sheet((u,v)=>[(u-.5)*.97,.83+.13*sin(v*pi),(v-.5)*.52],2,7,'#4a2e1a',M.wood);for(const x of [-.36,0,.36]){box(g,x,.62,.255,.05,.43,.02,iron);box(g,x,.62,-.255,.05,.43,.02,iron)}for(const z of sides)line(g,[-1.28,.805,z*.30],[1.28,.805,z*.30],.022,oak,M.wood,6);return g.build(mat)}
export function yoke(mat){const g=new Geo();line(g,[-.66,1.44,-.10],[.66,1.44,-.10],.026,oak,M.wood,6);for(const s of sides){for(const a of [-.13,.13])line(g,[s*.63,1.43,-.10],[s*.63+a,.80,-.10],.007,'#b8a070',M.cloth,4);turn(g,[s*.63,.50,-.10],1,[[0,.13],[.30,.16]],pine,12,M.wood);turn(g,[s*.63,.50,-.10],1,[[.05,.142],[.09,.146]],iron,12);turn(g,[s*.63,.50,-.10],1,[[.24,.158],[.28,.162]],iron,12);cap(g,Array.from({length:12},(_,i)=>[s*.63+.15*cos(-tau*i/12),.785,-.10+.15*sin(-tau*i/12)]),'#4f7078',M.glass)}return g.build(mat)}
export function picture(mat,q,w=1.5,h=1.15){const g=new Geo(),y=.62;for(const s of sides)g.quad(s>0?[[-w/2,y,.03],[w/2,y,.03],[w/2,y+h,.03],[-w/2,y+h,.03]]:[[w/2,y,-.03],[-w/2,y,-.03],[-w/2,y+h,-.03],[w/2,y+h,-.03]],[0,0,s],s>0?'#555':'#8a744e',s>0?M.fresco:M.wood,[1,1,1,1],s>0?q.map(t=>t[0]):.4,s>0?q.map(t=>t[1]):0);for(const s of sides){box(g,s*w/2,y+h/2,0,.10,h+.1,.09,'#a87a2c',M.cloth);box(g,0,y+h/2+s*h/2,0,w+.1,.10,.09,'#a87a2c',M.cloth)}return g.build(mat)}
/** A sedan chair of 1625, for two men to carry. It faces +x; its foot hangs a hand's breadth above the ground. */
export function chair(mat,c='#7a2430'){
  const g=new Geo(),y=.16;box(g,0,y+.03,0,.86,.06,.70,oak,M.wood);for(const s of sides){face(g,s>0?[[-.42,y,.35],[.42,y,.35],[.42,y+.78,.35],[-.42,y+.78,.35]]:[[.42,y,-.35],[-.42,y,-.35],[-.42,y+.78,-.35],[.42,y+.78,-.35]],c,M.cloth);face(g,s>0?[[-.42,y+.78,.34],[.42,y+.78,.34],[.42,y+1.5,.34],[-.42,y+1.5,.34]]:[[.42,y+.78,-.34],[-.42,y+.78,-.34],[-.42,y+1.5,-.34],[.42,y+1.5,-.34]],'#5a1a24',M.cloth);for(const x of [-.42,0,.42])box(g,x,y+.76,s*.36,.045,1.54,.045,brass,M.cloth);for(const q of [.02,.78,1.5])box(g,0,y+q,s*.36,.88,.05,.045,brass,M.cloth);line(g,[-1.55,y+.715,s*.43],[1.55,y+.715,s*.43],.030,oak,M.wood,7)}
  for(const s of sides){face(g,s>0?[[.43,y,.35],[.43,y,-.35],[.43,y+1.5,-.35],[.43,y+1.5,.35]]:[[-.43,y,-.35],[-.43,y,.35],[-.43,y+1.5,.35],[-.43,y+1.5,-.35]],c,M.cloth);for(const q of [.02,.78,1.5])box(g,s*.435,y+q,0,.03,.05,.72,brass,M.cloth)}
  g.sheet((u,v)=>[(u-.5)*1.0,y+1.54+.22*Math.sin(u*pi)*Math.sin(v*pi),(v-.5)*.82],8,8,'#2a2024',M.cloth);for(const a of sides)for(const b of sides)cyl(g,[a*.42,y+1.64,b*.35],1,.16,.035,brass,8);
  return g.build(mat)}
