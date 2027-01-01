/* Galveston walk, part 2: what stands where, what happens when, and the walk itself.
   T is the time axis that scrolling moves. Everything on screen is a function of T, so scrolling back undoes it.
   T: 0 1891 | 2-3.4 1899 | 4 storm, afternoon | 5-6 storm, night | 7 1901 | 9 1904 wall | 11.5 1905 stilts
      13 1906 pumping | 15 sand passes the lens | 17-18.4 1910 | 19 1915 | 20.6 today | 23 the old street */
'use strict';{
const $=i=>document.getElementById(i),END=23.6,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const track=k=>t=>{if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<k[i][0]){const a=k[i-1],b=k[i];return lerp(a[1],b[1],ss(a[0],b[0],t))}return k[k.length-1][1]};
const rand=rng(1900);

/* ---------- words ---------- */
const SAY=[
 [-1,1.35,'This street is less than two metres above the sea. The weatherman writes that a hurricane could never seriously harm the city.'],
 [1.9,3.35,'This is his own house. It is built to stand any storm anyone remembers.'],
 [3.75,4.75,'8 September, afternoon. About fifty people come here for shelter. The house looks like the safest on the street.'],
 [5.0,6.2,'That night the house falls. Isaac Cline saves his youngest daughter. His wife, Cora, drowns.'],
 [6.8,8.1,'The storm killed six thousand people or more. From here to the beach, almost nothing is left standing.'],
 [8.75,9.8,'A wall goes up, seventeen feet high. The city is safer, and the street has lost the sea.'],
 [10.7,12.1,'Now the city must be lifted too. Each owner pays to raise their own house.'],
 [12.6,14.2,'A ship sails in between the houses and pumps out the sea bed. The street begins to rise.'],
 [16.0,18.3,'The old street is now deeper than you are tall. From the new one, you can see the sea.'],
 [18.7,19.5,'Another great storm comes. The wall holds.'],
 [20.3,21.7,'The wall still holds. The wide beach did not last.'],
 [22.75,99,'The old street is still down there, under your feet.']];
const YEAR=track([[.9,1891],[1.9,1899],[3.4,1899],[3.7,1900],[6.2,1900],[6.7,1901],[7.9,1901],[8.9,1904],[9.9,1904],[10.6,1905],[12,1905],[12.5,1906],[14.4,1906],[15.9,1910],[18.3,1910],[18.7,1915],[19.5,1915],[20.3,2026]]);

/* ---------- camera: T, s (south), x (west), yaw (0 south, + west), pitch, eye height ---------- */
const CAM=[[0,2,-1,.02,.0],[1.3,42,-1.5,.0,0],[2.2,92,-4,.56,.05],[3.4,93,-4,.55,.05],[4.1,94,-3.5,.42,.02],[5,95,-3,.38,.03],[5.9,96,-2,.2,.02],[6.8,140,-1,.04,-.02],[7.9,196,0,-.08,-.02],[8.9,306,0,.06,.07],[9.6,307,0,.16,.08],
 [10.3,210,1,Math.PI-.1,0],[10.95,108,4,Math.PI-.62,.06],[11.25,104,4,Math.PI-.6,.07],[11.85,102,2,Math.PI+.98,.03],[12.05,101,1.6,Math.PI+.95,.03],[12.6,56,-4,.42,.03],[15.1,56,-4,.42,.03],[16,74,-2.6,.1,.0],[17.3,205,-2.6,.03,-.03],[18.1,281,-2.6,.0,-.03],[19.4,289,-3.5,.05,-.01],[20.4,298,-5.5,.14,.0],[21.2,318,-5,.2,.01],[21.75,319,-5,.16,0],[22.35,319,-5,.1,0],[22.351,3,-1,.02,0],[24,7,-1,.02,0]];
const camAt=i=>track(CAM.map(k=>[k[0],k[i]])),camS=camAt(1),camX=camAt(2),camY=camAt(3),camP=camAt(4);
const SWAP=22.35;                                   /* under the last sand, the world goes back to 1899 */

/* ---------- light, sky, water ---------- */
const sky=(zen,hor,sun,sI,hemi,az,el,fog,cloud,light,seaC,wave,lamp,wet)=>({zen:C(zen),hor:C(hor),sun:C(sun),sI,hemi,az,el,fog,cloud,light,seaC:C(seaC),wave,lamp,wet});
const SUMMER=sky('#4c83b8','#dbe6e2','#fff1d2',2.9,1.25,-.95,.95,.0023,.38,1,'#3f7f8b',.14,0,0),HAZE=sky('#5f90bb','#e6e6d6','#ffedc8',2.9,1.25,.9,.85,.0026,.5,1,'#47858c',.15,0,0);
const LIGHT=[[0,SUMMER],[1.4,SUMMER],[2.1,HAZE],[3.35,HAZE],[3.95,sky('#565c59','#9a9684','#cdbf9a',.5,1.15,.5,.5,.008,1,.62,'#5d6455',.3,.35,1)],[4.7,sky('#3c4446','#6b6d62','#a9a48e',.25,.8,.4,.4,.012,1,.42,'#434b45',.36,.8,1)],[5.1,sky('#131d23','#2e3b40','#9fb3c0',.34,.46,.5,.6,.012,1,.2,'#263436',.34,1,1)],[5.95,sky('#121b21','#2a373c','#9fb3c0',.34,.44,.5,.6,.012,1,.2,'#243234',.34,0,1)],
 [6.6,sky('#6d93b5','#dfe0d6','#ffe6c0',2.5,.95,-1.25,.27,.0024,.3,.95,'#5f8388',.16,0,.5)],[8.1,sky('#6f97b4','#e8e0cc','#ffe3b6',2.6,.9,-1.1,.36,.0023,.35,.97,'#54808a',.15,0,0)],[8.9,sky('#7d93a0','#d9d8cb','#f5e6c6',1.9,1.1,-.9,.6,.0033,.75,.9,'#5b7c80',.15,0,0)],
 [11,sky('#8095a0','#d8d6c6','#f7e6c2',1.9,1.15,-.8,.7,.004,.7,.9,'#6b7f78',.1,0,.3)],[14.6,sky('#7e939d','#d9d5c2','#f9e5bd',2.0,1.15,1.1,.62,.0042,.75,.9,'#6b7f78',.1,0,.4)],[15.3,sky('#4f8abf','#dfe9e4','#fff0cf',2.8,1.15,-1.15,.62,.0022,.45,1,'#3d7c89',.14,0,0)],[18.3,sky('#4f8abf','#dfe9e4','#fff0cf',2.8,1.15,-1.1,.7,.0022,.45,1,'#3d7c89',.14,0,0)],
 [18.9,sky('#4b5557','#8b8d82','#c0b799',.5,1.05,.4,.5,.007,1,.55,'#3f4a46',.6,.1,1)],[19.4,sky('#4b5557','#8b8d82','#c0b799',.5,1.05,.4,.5,.007,1,.55,'#3f4a46',.6,.1,1)],[20.3,sky('#3f6691','#f0c08c','#ffb26b',1.75,1.0,1.22,.17,.0021,.55,.82,'#41707f',.17,.9,0)],[22.2,sky('#33527c','#eeb080','#ffa05c',1.45,.95,1.25,.12,.0021,.55,.74,'#3a6273',.17,1,0)],[SWAP,SUMMER]];
const SEA=track([[3.3,0],[3.75,1.25],[4.3,2.15],[5.1,2.95],[5.9,3.02],[6.5,1.2],[6.8,0],[18.4,0],[18.85,3.9],[19.3,3.9],[19.9,0]]);
const LV=track([[12.25,1.3],[12.9,2.0],[13.2,2.05],[13.6,2.45],[13.75,2.5],[14.1,2.95],[14.2,3.0],[14.75,3.75]]);

/* ---------- renderer and the painter's pass ---------- */
const canvas=$('c'),R=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.outputColorSpace=THREE.LinearSRGBColorSpace;
const scene=new THREE.Scene,cam=new THREE.PerspectiveCamera(60,1,.12,1900);scene.fog=new THREE.FogExp2(0xffffff,.003);cam.rotation.order='YXZ';
const sun=new THREE.DirectionalLight(0xffffff,2),hemi=new THREE.HemisphereLight(0xffffff,0x8a7a5c,1);scene.add(sun,sun.target,hemi);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-62,right:62,top:62,bottom:-62,near:1,far:260});sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;
const RT=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:4});
const post=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{t:{value:RT.texture},px:{value:new THREE.Vector2},cy:{value:0},top:{value:-99},bot:{value:-999},pit:{value:0},tf:{value:.577},asp:{value:1},yaw:{value:0},flash:{value:0},pave:{value:0},uTime:U.time,uLight:U.Light},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`${GLSL.replace('uniform float uTime,uE,uLv,uCan;','uniform float uTime,uLight;').replace(/float gr0[\s\S]*$/,'')}
 uniform sampler2D t;uniform vec2 px;uniform float cy,top,bot,pit,tf,asp,yaw,flash,pave;varying vec2 v;
 vec3 oil(vec2 u){vec3 best=vec3(0.);float mv=1e9;float a=(vn(u*vec2(asp,1.)*26.)-.5)*2.4;mat2 m=mat2(cos(a),-sin(a),sin(a),cos(a));
  for(int q=0;q<4;q++){vec2 d=vec2(q==0||q==3?1.:-1.,q<2?1.:-1.);vec3 s=vec3(0.);float l2=0.,l1=0.;
   for(int i=0;i<3;i++)for(int j=0;j<3;j++){vec3 c=min(texture2D(t,u+m*(d*vec2(float(i),float(j))*vec2(1.5,.8))*px).rgb,vec3(6.));float l=sqrt(dot(c,vec3(.3,.6,.1)));s+=c;l1+=l;l2+=l*l;}
   float w=l2/9.-l1*l1/81.;if(w<mv){mv=w;best=s/9.;}}return best;}
 vec3 sand(vec2 q){ /* a cut through the pumped fill: thin dark and light layers */
  float y=q.y+.03*sin(q.x*2.1)+.05*fbm(vec2(q.x*1.7,q.y*3.));float b=vn(vec2(q.x*.35,y*17.)),b2=vn(vec2(q.x*.8+9.,y*46.));
  vec3 c=mix(vec3(.17,.15,.115),vec3(.50,.43,.29),smoothstep(.25,.75,b));c=mix(c,c*.62,smoothstep(.62,.8,b2));
  float g=h1(floor(q*210.));c*=.86+.28*g;vec2 sc=q*vec2(7.,11.);vec2 i=floor(sc),f=fract(sc)-h2(i)*.6-.2;c=mix(c,vec3(.72,.67,.56),step(.9,h1(i+4.))*smoothstep(.11,.07,length(f*vec2(.8,1.5))));
  c*=.8+.4*dab(q*9.).x;return c*(.45+.55*uLight);}
 void main(){vec3 c=oil(v);vec2 n=v*2.-1.;
  float D=.72;float yy=cy+D*tan(pit+atan(n.y*tf));float xx=n.x*tf*asp*D+yaw*2.;
  float e=.022*sin(xx*7.+uTime*1.6)*(1.-pave)+.03*(fbm(vec2(xx*5.,3.))-.5);
  if(top>-90.&&yy<top+e&&yy>bot+.04*fbm(vec2(xx*4.,8.))){vec3 s=sand(vec2(xx,yy));float d=top+e-yy;
   if(pave>.5){if(d<.14){s=vec3(.36,.35,.32)*(.8+.4*vn(vec2(xx,yy)*60.));if(d<.05)s*=.5;}}else s=mix(s*.45+vec3(.05),s,smoothstep(.0,.07,d));
   s*=smoothstep(0.,.05,yy-bot+.01)*.5+.5;c=s;}
  c+=flash*vec3(.22,.27,.33)*(.4+.6*v.y);
  float l=dot(c,vec3(.3,.59,.11));c*=mix(vec3(.93,.99,1.10),vec3(1.05,1.0,.93),smoothstep(.02,.5,l));
  c=c*(1.+c*.11)/(1.+c*.42)*1.22;float k=vn(v*vec2(asp,1.)*210.)*.5+vn(v*vec2(asp*60.,420.))*.5;c*=.965+.07*k;
  c=pow(max(c,0.),vec3(1./2.2));gl_FragColor=vec4(mix(c,c*c*(3.-2.*c),.22),1.);}`});
const quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),post),flat=new THREE.OrthographicCamera(-1,1,1,-1,0,1),pscene=new THREE.Scene;quad.frustumCulled=false;pscene.add(quad);

/* ---------- the street ---------- */
const gr=makeGround(),sea=makeSea(),dome=makeSky();scene.add(gr,sea,dome);
const houses=[],add=o=>{const h=house(o);h.position.set(o.x,0,-o.s);h.rotation.y=o.x>0?-Math.PI/2:Math.PI/2;scene.add(h);h.fate=o.fate;h.post=o.post||.75;h.at=o.at??(9.85+rand()*1.15);h.r=rand();houses.push(h);return h};
const lot=(side,s,o)=>{const d=o.d||8+rand()*2;return add({seed:rand()*1e6|0,w:7.6+rand()*1.8,d,fl:1+(rand()<.5),hip:rand()<.5,s,x:side*(14.9+2.3+d/2),...o})};
/* north of the line the storm stopped at: these live through everything and are lifted */
for(const s of[-24,-6,12,29])lot(1,s,{fate:'stay',gal:s==12,...(s==12?{fl:2}:{})});
lot(1,46,{fate:'stay',fl:1,hip:0,w:6,d:7.5,wall:'#e9e2cf'});
lot(1,94,{fate:'stay',fl:1,hip:0,w:7,d:9,wall:'#dfe0cb',shut:'#4f6a55',at:9.98});
lot(1,76,{fate:'stay',brick:1,fl:2,hip:1,w:10.4,d:10.4,gal:1,wall:'#e6e0cf',shut:'#4b5f58',at:9.9,seed:77});
for(const s of[-22,-4,14,32])lot(-1,s,{fate:'stay'});
/* in the way of the canal: moved aside, later moved back */
for(const s of[61,78,93])lot(-1,s,{fate:'canal'});
/* south of the line: taken in one night */
const cline=lot(1,118,{fate:'gone',fl:2,hip:1,w:11.6,d:11,gal:1,post:1.35,wall:'#f1ead8',shut:'#3f5c50',seed:5});
for(const s of[142,160,179,199,221,246])lot(1,s,{fate:'gone',post:1+rand()*.4});
for(const s of[112,130,149,167,188,210,234])lot(-1,s,{fate:'gone',post:1+rand()*.4});
/* built again after the storm */
for(const s of[104,124,150,181,214,252])lot(1,s,{fate:'new',gal:s==150,...(s==150?{fl:2}:{}),brick:1});
for(const s of[113,138,167,198,236,268])lot(-1,s,{fate:'new',brick:1});
const farOf=(a,b,n,seed)=>{const r=rng(seed),K=new Kit;for(let i=0;i<n;i++){const side=r()<.5?-1:1,x=side*(44+Math.pow(r(),1.3)*190),s=a+r()*(b-a);farHouse(K,x,s,r)}const m=K.mesh(false);m.receiveShadow=false;scene.add(m);return m};
const farN=farOf(-290,38,70,11),farNW=(()=>{const r=rng(4),K=new Kit;for(let i=0;i<15;i++)farHouse(K,44+r()*150,45+r()*45,r);const m=K.mesh(false);scene.add(m);return m})(),farNE=(()=>{const r=rng(8),K=new Kit;for(let i=0;i<14;i++)farHouse(K,-40-r()*150,57+r()*38,r);const m=K.mesh(false);scene.add(m);return m})();
const farS=farOf(106,262,52,23),farNew=farOf(112,272,44,31);

/* fences stand on the old ground, so the sand buries them */
const fences=[];for(const h of houses){if(h.fate=='new')continue;const o=h.o,K=new Kit,l=(o.w+5)/2;for(const u of[-1,1])K.quad([u*1.2,0,0],[u*l,0,0],[u*l,1.1,0],[u*1.2,1.1,0],'#efe9da',6);for(const u of[-l,-1.2,1.2,l])K.box(u,0,0,.13,1.25,.13,'#e6dfcd');
  const m=K.mesh();m.position.set(Math.sign(o.x)*11.7,g0(11.7,o.s,0),-o.s);m.rotation.y=h.rotation.y;m.fate=h.fate;m.s=o.s;scene.add(m);fences.push(m)}
const pump=new Kit().tube(0,0,0,.07,.07,1.1,'#3f5147').tube(0,1.05,0,.1,.07,.16,'#3f5147').box(0,.85,.2,.06,.06,.4,'#3f5147').box(0,1.15,-.25,.04,.04,.6,'#3f5147',0,0,.5).box(0,0,0,.9,.1,.9,'#9c8763').mesh();pump.position.set(12.9,g0(12.9,70.5,0),-70.5);scene.add(pump);

/* poles and wires */
const POLES=[];for(let s=-88;s<300;s+=32)POLES.push(s);
const pole=new Kit().tube(0,-1,0,.16,.11,10.5,'#6b5844',0,8).box(0,8.5,0,2.3,.12,.12,'#6b5844').box(0,7.8,0,1.8,.12,.12,'#6b5844').inst(POLES.length);scene.add(pole);
const wireOf=(a,b)=>{const K=new Kit;for(let p=a;p<b-1;p+=32)for(const[u,y]of[[-1,8.66],[1,8.66],[.75,7.96]])for(let i=0;i<6;i++){const s0=p+i*32/6,s1=p+(i+1)*32/6,sag=t=>-.7*(1-Math.pow(2*t-1,2)),y0=y+sag(i/6),y1=y+sag((i+1)/6);K.quad([u,y0,-s0],[u,y0+.03,-s0],[u,y1+.03,-s1],[u,y1,-s1],'#2b2a28').quad([u,y0,-s0],[u+.03,y0,-s0],[u+.03,y1,-s1],[u,y1,-s1],'#2b2a28')}const m=K.mesh(false);m.position.set(-9.9,0,0);scene.add(m);return m};
const wireN=wireOf(-88,73),wireS=wireOf(72,264);

/* trees: salt cedars and oleanders of the old street; saplings; the palms of today */
const bush=new Kit;{const r=rng(3);bush.tube(0,-.1,0,.12,.07,1.6,'#5d4b39',0,6).tube(.1,.6,0,.07,.04,1.4,'#5d4b39',0,5,.2,-.5).tube(-.1,.6,.05,.07,.04,1.4,'#5d4b39',0,5,-.3,.5);for(let i=0;i<15;i++)bush.ball((r()-.5)*2.7,1.1+r()*2.5,(r()-.5)*2.7,.45+r()*.6,.35+r()*.5,.45+r()*.6,C('#5b6b38').lerp(C('#7c8548'),r()),7,2);for(let i=0;i<14;i++)bush.ball((r()-.5)*3,1.8+r()*1.9,(r()-.5)*3,.12,.1,.12,'#d98f95',0,0)}
const OLD=[];{const r=rng(9);for(let s=-60;s<262;s+=13)for(const u of[-1,1])if(r()<.72&&!(u>0&&s>60&&s<84)&&!(u>0&&s>100&&s<120))OLD.push([u*(10.2+r()*.8),s+r()*5,.75+r()*.7,r()*6])}
const old=bush.inst(OLD.length);scene.add(old);
const sap=new Kit;sap.tube(0,0,0,.035,.02,2.3,'#6b5844',0,5).box(.22,0,0,.05,1.5,.05,'#b39a72');for(let i=0;i<4;i++)sap.ball(Math.sin(i*2)*.22,2+i*.17,Math.cos(i*2.4)*.22,.34,.28,.34,'#7f9a4c',7,1);
const SAP=[];for(let s=-40;s<292;s+=12)for(const u of[-1,1])SAP.push([u*9.6,s]);const saps=sap.inst(SAP.length);SAP.forEach(([x,s],i)=>put(saps,i,x,g1(s),-s,s,1));scene.add(saps);
const pk=new Kit;for(let i=0;i<9;i++)pk.tube(Math.sin(i*.35)*.12,i*.95,0,.2-.008*i,.17-.008*i,1,i%2?'#8b7860':'#7c6a54',0,8);for(let f=0;f<15;f++){const a=f*2.4,dr=.25+.9*(f/15);let px=0,py=0;for(let i=0;i<5;i++){const qx=px+.52*Math.cos(.9-dr*1.05-i*.42+.5),qy=py+.52*Math.sin(.9-dr*1.05-i*.42+.5),w=.34*(1-i/5.5),c=Math.cos(a),s=Math.sin(a),cc=C('#56733a').multiplyScalar(.75+.5*(i/5));
  pk.quad([px*c,8.5+py,px*s],[qx*c,8.5+qy,qx*s],[qx*c-w*s,8.5+qy-.18,qx*s+w*c],[px*c-w*s,8.5+py-.18,px*s+w*c],cc).quad([px*c,8.5+py,px*s],[qx*c,8.5+qy,qx*s],[qx*c+w*s,8.5+qy-.18,qx*s-w*c],[px*c+w*s,8.5+py-.18,px*s-w*c],cc);px=qx;py=qy}}
const PALM=[];for(let s=-20;s<290;s+=24)for(const u of[-1,1])PALM.push([u*9.6,s]);for(let x=-110;x<=110;x+=17)if(Math.abs(x)>12)PALM.push([x,298.2]);const palms=pk.inst(PALM.length);PALM.forEach(([x,s],i)=>put(palms,i,x,g1(s)-.1,-s,s+x,.85+.3*rand()));scene.add(palms);

/* ---------- the storm: boards, roofs, rain ---------- */
const wood=['#a48a66','#8c7455','#b9a27e','#75624a','#d8d0bc','#9aa08f'],NB=1500,NS=190;
const mkBoards=n=>{const m=new Kit().box(0,-.03,0,1,.06,.24,'#ffffff').inst(n);for(let i=0;i<n;i++)m.setColorAt(i,C(wood[rand()*wood.length|0]));return m};
const hill=mkBoards(NB),strewn=mkBoards(NS),HB=[];scene.add(hill,strewn);
for(let i=0;i<NB;i++){const g=(rand()+rand()+rand()-1.5)*1.35;HB.push({x:(rand()*2-1)*62,d:g*8,u:Math.pow(rand(),.6),l:1.2+rand()*4.2,a:rand()*6.3,b:(rand()-.5)*1.2,c:(rand()-.5)*1.1,p:rand()*6})}
for(let i=0;i<NS;i++){const x=(rand()*2-1)*55,s=100+rand()*190;put(strewn,i,x,g0(x,s,0)+.05,-s,rand()*6,.6+rand()*2.6,1,1,(rand()-.5)*.25,(rand()-.5)*.25)}
const bits=[];for(let i=0;i<11;i++){const K=new Kit,w=3+rand()*3,d=3+rand()*3;roofOn(K,w,d,0,1.6+rand(),0,ROOF[i%5],WALLS[i%10],.3);K.box(0,-1,-d/2,w,1.1,.15,WALLS[i%10],1);const m=K.mesh();m.q={x:(i%2?1:-1)*(7+rand()*44),d:(rand()-.5)*9,a:rand()*6,b:(rand()-.5)*.9,c:(rand()-.5)*.9};scene.add(m);bits.push(m)}
const HILLS=track([[4.75,330],[5.35,190],[6.05,101]]);
const rain=(()=>{const n=1500,p=[];for(let i=0;i<n;i++){const x=rand()*36-18,y=rand()*16,z=rand()*36-18,o=rand();p.push(x,y,z,o,0,x,y,z,o,1)}const g=new THREE.BufferGeometry,b=new THREE.InterleavedBuffer(new Float32Array(p),5);g.setAttribute('position',new THREE.InterleavedBufferAttribute(b,3,0));g.setAttribute('k',new THREE.InterleavedBufferAttribute(b,2,3));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uTime:U.time,a:{value:0},o:{value:new THREE.Vector3}},vertexShader:'uniform float uTime;uniform vec3 o;attribute vec2 k;varying float f;void main(){vec3 p=position;float y=mod(p.y-uTime*(13.+k.x*5.)-o.y,16.);p.x=mod(p.x-uTime*6.-o.x,36.)-18.;p.z=mod(p.z-o.z,36.)-18.;p.y=y-6.;p+=k.y*vec3(.20,.5,.0);f=k.y;gl_Position=projectionMatrix*viewMatrix*vec4(p+o,1.);}',fragmentShader:'uniform float a;varying float f;void main(){gl_FragColor=vec4(.62,.68,.68,a*(.15+.3*f));}'});
  const l=new THREE.LineSegments(g,m);l.frustumCulled=false;scene.add(l);return l})();

/* spray thrown over the wall in 1915 */
const spray=(()=>{const n=2600,p=[];for(let i=0;i<n;i++){const k=i%13;p.push((k-6)*9+(rand()+rand()-1)*5,k/13+rand()*.06,rand()*6.283);p.push(.5+rand()*.8)}const b=new THREE.InterleavedBuffer(new Float32Array(p),4),g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.InterleavedBufferAttribute(b,3,0));g.setAttribute('k',new THREE.InterleavedBufferAttribute(b,1,3));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uTime:U.time,a:{value:0}},vertexShader:'uniform float uTime;attribute float k;varying float f;void main(){float q=fract(position.y*3.7+uTime*.23);float t=q*2.6;vec3 p=vec3(position.x+sin(position.z)*t*1.1,4.2+k*9.*t-4.6*t*t,-(333.+cos(position.z)*1.2-t*k*2.2));f=smoothstep(0.,.04,q)*smoothstep(.95,.45,q);vec4 v=viewMatrix*vec4(p,1.);gl_PointSize=(46.+70.*k)*(.6+t*1.5)/-v.z;gl_Position=projectionMatrix*v;}',fragmentShader:'uniform float a;varying float f;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(.50,.54,.52,a*f*.34*smoothstep(.5,.0,d));}'});
  const o=new THREE.Points(g,m);o.frustumCulled=false;scene.add(o);return o})();

/* ---------- the wall ---------- */
const WN=49,WL=6.2;{}
const wb=new Kit;{const pr=[[-.2,0],[-.2,4.4],[1.4,4.4],[3.0,2.4],[4.7,1.0],[5.1,0]].map(a=>[a[0],a[1]]),top=4.4,X=WL/2,c='#b3afa2';for(let i=0;i<pr.length-1;i++){const[a,b]=pr[i],[d,e]=pr[i+1];wb.quad([-X,b,-a],[X,b,-a],[X,e,-d],[-X,e,-d],c,5)}for(const u of[-X,X])for(let i=1;i<pr.length-1;i++)wb.tri([u,0,.2],[u,pr[i][1],-pr[i][0]],[u,pr[i+1][1],-pr[i+1][0]],c,5)}
const wall=wb.inst(WN);scene.add(wall);
const fk=new Kit;for(let i=0;i<7;i++)fk.box(0,i*.66,.34,WL,.6,.07,i%2?'#7f8d6c':'#74835f',1);for(let i=0;i<4;i++){const x=(i-1.5)*WL/4;fk.box(x,0,.5,.16,4.9,.16,'#97805c').box(x,1.1,1.7,.13,.13,3.1,'#97805c',0,0,.75)}const forms=fk.inst(WN);scene.add(forms);
const rk=new Kit().ball(0,0,0,.9,.6,.75,'#8f8676',0,1),RN=230,rocks=rk.inst(RN);for(let i=0;i<RN;i++)put(rocks,i,(rand()*2-1)*150,.55+rand()*.5,-(WALL+5.5+rand()*5),rand()*6,.7+rand()*.9,.7+rand()*.6,.8,rand(),rand());scene.add(rocks);
const derrick=(()=>{const K=new Kit,r='#7d4335';for(const a of[-1,1])for(const b of[-1,1])K.box(a*1.7,0,b*1.7,.26,6.6,.26,r,0,0,-b*.06,a*.06);for(const y of[1.8,4.2])for(const b of[-1,1]){K.box(0,y,b*1.65,3.3,.18,.18,r).box(b*1.65,y,0,.18,.18,3.3,r).box(0,y-1,b*1.6,4,.12,.12,r,0,0,0,.6*b)}K.box(0,6.5,0,3.8,.25,3.8,'#8f7556').box(.3,6.7,.3,2.2,1.9,2.2,'#8c5a45',1).tube(-.9,6.7,-.7,.32,.28,3,'#3b3733',0,10).box(0,-.1,0,8,.2,4,'#9c8763');
  const g=new THREE.Group;g.add(K.mesh());const J=new Kit().box(0,0,-5,.3,.3,11,r,0,0,.5).tube(0,-2.9,-9.8,.025,.025,5.6,'#2b2a28').box(0,-3.9,-9.8,1.1,1,1.1,'#55504a').mesh();J.position.set(0,7.2,0);g.add(J);g.jib=J;g.position.set(15,4.6+.5,-(WALL-3));scene.add(g);return g})();
const smoke=[];const puff=(x,y,z,sc,t0,t1)=>{for(let i=0;i<7;i++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshLambertMaterial({color:0x77746d,transparent:true,depthWrite:false}));scene.add(m);smoke.push({m,i,x,y,z,sc,t0,t1,on:()=>1})}};

/* ---------- 1905-06: canal, dredge, pipe, domes, boardwalk, jacks ---------- */
const ship=(()=>{const K=new Kit,hl='#33403f',N=14,half=i=>{const u=i/N;return 4.3*Math.min(1,Math.pow(u*5,.6),Math.pow((1-u)*3.2,.6))*1.0};for(let i=0;i<N;i++){const x0=-21+i*3,x1=x0+3,a=half(i),b=half(i+1);for(const q of[-1,1]){K.quad([x0,-1.5,q*a*.8],[x1,-1.5,q*b*.8],[x1,1.1,q*b],[x0,1.1,q*a],hl).quad([x0,1.1,q*a],[x1,1.1,q*b],[x1,1.9,q*b],[x0,1.9,q*a],'#d9d3c4').quad([x0,1.35,q*(a+.02)],[x1,1.35,q*(b+.02)],[x1,1.45,q*(b+.02)],[x0,1.45,q*(a+.02)],'#8c3f31')}K.quad([x0,1.5,-a],[x1,1.5,-b],[x1,1.5,b],[x0,1.5,a],'#9d8a6a')}
  K.box(7,1.5,0,13,2.5,5.4,'#e5dfd0',1).box(7,4,0,13.8,.18,6.2,'#6d6a62').box(10,4.1,0,4.5,2.2,4,'#e5dfd0',1).box(10,6.3,0,5.2,.16,4.8,'#6d6a62');for(let i=0;i<6;i++)for(const q of[-1,1])K.box(2+i*2,2.5,q*2.72,.8,.8,.06,'#26343a',4);
  K.tube(4.2,4,0,.95,.85,6.5,'#2d2b29',0,12).tube(4.2,9.2,0,.97,.95,.7,'#a5402f',0,12).tube(-12,1.5,0,.2,.13,13,'#87694a').tube(17,1.5,0,.18,.12,11,'#87694a').box(-15.5,7,0,8,.22,.22,'#87694a',0,0,0,.55).box(-6,1.5,0,5,1.8,3.5,'#8c6f4f',1).tube(-16,-1,3.8,.45,.45,9,'#4b4741',0,9,0,.85);
  const g=new THREE.Group;g.add(K.mesh());scene.add(g);return g})();
const PZ=78,pipe=(()=>{const K=new Kit;for(let x=-58;x<7;x+=5){K.tube(x+2.5,-2.5,0,.36,.36,5,'#4a4640',0,10,0,Math.PI/2).tube(x+.1,-.1,0,.44,.44,.2,'#3a3632',0,10,0,Math.PI/2);K.box(x+1,-2.4,-.4,.14,2.2,.14,'#97805c').box(x+1,-2.4,.4,.14,2.2,.14,'#97805c').box(x+1,-.52,0,.14,.14,1.2,'#97805c')}const m=K.mesh();m.position.z=-PZ;scene.add(m);return m})();
const fount=(x,s,h,w)=>{const pts=[];for(let i=0;i<=14;i++){const a=i/14;pts.push(new THREE.Vector2(.25+(w-.25)*Math.pow(a,.55),h*(1-Math.pow(a,2.4))))}
  const g=new THREE.LatheGeometry(pts,40),m=new THREE.ShaderMaterial({side:THREE.DoubleSide,transparent:false,uniforms:{uTime:U.time,uHor:U.Hor,uLight:U.Light,uFog:U.Fog,inner:{value:0},a:{value:1}},vertexShader:'varying vec2 u;varying vec3 w;varying vec3 n_;uniform float uTime;void main(){u=uv;vec3 p=position;float a=uv.x*6.283;p*=1.+.07*sin(a*7.+uTime*5.)*uv.y+.05*sin(a*3.-uTime*3.3);n_=normal;vec4 q=modelMatrix*vec4(p,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
   fragmentShader:`${GLSL.replace('uniform float uTime,uE,uLv,uCan;','uniform float uTime;').replace(/float gr0[\s\S]*$/,'')} uniform vec3 uHor;uniform float uLight,uFog,a;varying vec2 u;varying vec3 w,n_;void main(){float t=pow(u.y,1.3)*3.-uTime*2.3;float k=vn(vec2(u.x*64.,t))*.6+vn(vec2(u.x*150.,t*1.7))*.4;if(k<.22+.34*u.y*u.y)discard;float l=.55+.45*dot(normalize(n_),normalize(vec3(.5,.7,.5)));vec3 c=mix(vec3(.10,.085,.06),vec3(.40,.34,.245),smoothstep(.3,.75,k))*(.5+l*.8);c=mix(c,uHor*.8,smoothstep(.76,.92,k)*.4);c*=uLight*1.1;gl_FragColor=vec4(mix(c,uHor,1.-exp(-pow(length(w-cameraPosition)*uFog,2.))),1.);}`});
  const f=new THREE.Group;f.add(new THREE.Mesh(g,m));const core=new THREE.Mesh(g,m);core.scale.set(.78,.9,.78);f.add(core);f.position.set(x,0,-s);f.q={x,s,h};scene.add(f);return f};
const founts=[fount(2.6,74.5,3.0,2.7),fount(-4.6,77,2.1,1.9),fount(-10.5,79,1.3,1.1)];
const BW=3.3,walkway=(()=>{const K=new Kit;for(let s=2;s<98;s+=.34)K.box(8,BW-.06,-s,1.5+.12*Math.sin(s*9),.06,.29,C('#a98f69').multiplyScalar(.8+.35*rand()));for(const u of[-.55,.55])K.box(8+u,BW-.18,-50,.1,.12,96,'#8a7353');for(let s=3;s<98;s+=3.2)for(const u of[-.6,.6])K.box(8+u,.9,-s,.12,BW-1,.12,'#8a7353');for(let s=2;s<98;s+=3.2)K.box(8.72,BW,-s,.08,1,.08,'#8a7353');K.box(8.72,BW+.95,-50,.07,.09,96,'#a98f69');
  for(const h of houses)if(h.fate=='stay'&&h.o.x>0&&h.o.s>0)for(let i=0;i<20;i++)K.box(8.9+i*.3,BW-.05+i*.014,-h.o.s,.27,.05,1.1,C('#a98f69').multiplyScalar(.8+.35*rand()));const m=K.mesh();scene.add(m);return m})();
const JK=[];for(const h of houses)if(h.fate=='stay'&&h.o.s>20)for(const a of[-1,1])for(const b of[-1,0,1])JK.push({h,x:h.o.x+a*(h.o.d/2-.9),s:h.o.s+b*(h.o.w/2-.9)});
const jack=new Kit().box(0,0,0,.9,.18,.3,'#9c7b57').box(0,.18,0,.3,.18,.9,'#9c7b57').box(0,.36,0,.9,.18,.3,'#9c7b57').tube(0,.54,0,.16,.11,.35,'#3b3a37',0,9).box(0,.95,0,1.1,.05,.05,'#4a4640').inst(JK.length);scene.add(jack);
puff(0,0,0,1.25,10.4,15);smoke.forEach(p=>p.ship=1);puff(14,15,-(WALL-3),.7,8.1,10.3);

/* ---------- today: pier, lamps, cars, hotels ---------- */
const now=new THREE.Group;scene.add(now);{const K=new Kit,px=26,L=150,z0=WALL+2;for(let s=z0;s<z0+L;s+=6)for(const u of[-9,-3,3,9])K.tube(px+u,-4,-s,.32,.32,10.4,'#8a867c',0,7);K.box(px,6.2,-(z0+L/2),21,.5,L,'#9b958a',5);for(const u of[-10.3,10.3]){K.box(px+u,7.6,-(z0+L/2),.07,.07,L,'#e9e6de');for(let s=z0;s<z0+L;s+=3)K.box(px+u,6.7,-s,.07,.9,.07,'#e9e6de')}
  for(let s=z0+6;s<z0+L;s+=12)for(const u of[-10.1,10.1])K.tube(px+u,6.7,-s,.06,.05,4,'#d8d5cc',0,6).ball(px+u,10.8,-s,.24,.24,.24,'#ffe2a6',8,1);
  const b=[['#b9523f',12,8,16,20],['#d9a648',9,6,38,-5],['#4f8c94',9,7,40,6],['#e8dfcc',13,6,128,0]];for(const[c,w,h,s,u]of b){const x=px+(s==16?0:u);K.box(x,6.7,-(z0+s),w,h*.75,9,c,1);roofOn2(K,x,6.7+h*.75,-(z0+s),w,10,2.2,'#4e6a74');for(let i=-1;i<=1;i++)K.box(x+i*w/3.4,7.6,-(z0+s)+4.56,1.8,2.4,.1,'#ffd58a',8)}
  for(let i=0;i<5;i++){const a=i*9;K.tube(px-6+a*.0,6.7,-(z0+58+a),.14,.1,7+4*Math.sin(i*1.3),'#d7d9d4',0,6)}
  let pp=null;for(let i=0;i<=70;i++){const u=i/70*Math.PI*2,x=px-1+7.5*Math.sin(u),s=z0+106+15*Math.cos(u),y=10+4.5*Math.sin(u*2+1)+3*Math.cos(u*3);if(pp){K.quad([pp[0],pp[1],-pp[2]],[x,y,-s],[x,y+.35,-s],[pp[0],pp[1]+.35,-pp[2]],'#c24b3a');if(i%3==0)K.tube(x,6.7,-s,.1,.1,y-6.7,'#e4e2da',0,5)}pp=[x,y,s]}
  now.add(K.mesh());
  const W=new Kit,RR=12;for(let i=0;i<48;i++){const a=i/48*6.2832,b=(i+1)/48*6.2832;for(const q of[-.7,.7])W.quad([RR*Math.cos(a),RR*Math.sin(a),q],[RR*Math.cos(b),RR*Math.sin(b),q],[(RR-.3)*Math.cos(b),(RR-.3)*Math.sin(b),q],[(RR-.3)*Math.cos(a),(RR-.3)*Math.sin(a),q],'#eceae2');W.ball(RR*Math.cos(a),RR*Math.sin(a),.78,.16,.16,.1,i%4<2?'#ffd98c':'#ff9d7a',8,0);if(i%3==0){W.box(RR/2*Math.cos(a),RR/2*Math.sin(a)-.05,0,RR,.1,.1,'#dcdad2',0,0,0,a);for(const k of[.35,.55,.75])W.ball(RR*k*Math.cos(a),RR*k*Math.sin(a),.1,.11,.11,.1,'#ffe7ba',8,0)}}
  const wh=new THREE.Group;wh.add(W.mesh());const cab=new Kit().box(0,-1.7,0,1.3,1.1,1.2,'#3f7f8b').box(0,-.35,0,1.5,.12,1.4,'#e9e6de').tube(0,-.7,0,.04,.04,.8,'#dcdad2').inst(16);wh.add(cab);wh.cab=cab;wh.position.set(px-1,20.3,-(z0+76));now.add(wh);now.wheel=wh;
  now.add(new Kit().quad([px-7,6.7,-(z0+75)],[px-6.5,6.7,-(z0+75)],[px-.8,20.4,-(z0+75)],[px-1.2,20.4,-(z0+75)],'#e9e6de').quad([px+5,6.7,-(z0+75)],[px+4.5,6.7,-(z0+75)],[px-1.2,20.4,-(z0+75)],[px-.8,20.4,-(z0+75)],'#e9e6de').mesh());
  const S=new Kit;for(let x=-132;x<=132;x+=24){S.tube(x,5,-318.5,.1,.07,7.5,'#4d5557',0,7).box(x,12.4,-317.4,.1,.08,2.3,'#4d5557').ball(x,12.3,-316.4,.34,.12,.34,'#ffe2a6',8,1)}for(let x=-150;x<150;x+=2.6)S.box(x,5.1,-(WALL-1.2),.09,1,.09,'#dfe0da');S.box(0,6.1,-(WALL-1.2),300,.08,.08,'#dfe0da').box(0,5.6,-(WALL-1.2),300,.05,.05,'#dfe0da');
  for(const[x,w,h,c]of[[-46,30,17,'#e2d8c6'],[52,26,13,'#d9b79a'],[-92,34,11,'#cfd8d6'],[96,40,21,'#e9e2d4']]){S.box(x,3,-283,w,h+2,15,c,5);for(let f=0;f<h/3.2-1;f++)for(let i=0;i<w/3.4-1;i++){S.box(x-w/2+2.6+i*3.4,6.2+f*3.2,-291.1+.55,1.9,1.9,.12,'#2b3b43',4);S.box(x-w/2+2.6+i*3.4,5.6+f*3.2,-291.3,2.7,.85,.1,'#f1ece0')}}
  now.add(S.mesh())}
function roofOn2(K,x,y,z,w,d,h,c){K.quad([x-w/2-.5,y,z+d/2],[x+w/2+.5,y,z+d/2],[x+w/2+.5,y+h,z],[x-w/2-.5,y+h,z],c,2).quad([x+w/2+.5,y,z-d/2],[x-w/2-.5,y,z-d/2],[x-w/2-.5,y+h,z],[x+w/2+.5,y+h,z],c,2)}
const cars=['#a63b32','#e8e6df','#3d5d73','#2f3336','#c9a24a','#7f8b8b'].map((c,i)=>{const K=new Kit;K.box(0,.35,0,4.4,.62,1.8,c).box(-.2,.95,0,2.5,.6,1.62,'#26343a',0).box(-.2,1.5,0,2.1,.06,1.55,c);for(const a of[-1.4,1.4])for(const b of[-.88,.88])K.tube(a,.22,b,.34,.34,.2,'#1d1d1d',0,12,Math.PI/2);K.box(2.2,.62,.6,.05,.16,.35,'#fff0c8',8).box(2.2,.62,-.6,.05,.16,.35,'#fff0c8',8).box(-2.2,.66,.6,.05,.14,.35,'#d83a2a',8).box(-2.2,.66,-.6,.05,.14,.35,'#d83a2a',8);const m=K.mesh(),e=i%2?-1:1;m.rotation.y=e>0?0:Math.PI;m.q={e,x:-120+i*43,v:6+i*.5,s:e>0?313.5:304.5};scene.add(m);return m});
const lamp10=new Kit().tube(0,0,0,.09,.06,3.3,'#2f3b38',0,8).ball(0,3.5,0,.2,.25,.2,'#ffe7b5',8,1),LMP=[];for(let s=-30;s<296;s+=27)for(const u of[-1,1])LMP.push([u*9,s+u*6]);const lamps=lamp10.inst(LMP.length);LMP.forEach(([x,s],i)=>put(lamps,i,x,g1(s),-s));scene.add(lamps);
/* bathhouse and bathing wagons on the old wide beach */
const bath=(()=>{const K=new Kit;for(let x=-16;x<=16;x+=4)for(const z of[-6,0,6])K.tube(x,-3,z,.16,.16,7,'#7f6a4e',0,6);K.box(0,3.6,0,36,.3,16,'#a98f69').box(0,3.9,0,28,3.4,10,'#efe6cf',1).box(0,7.3,0,12,3.4,9,'#efe6cf',1);roofOn2(K,0,7.3,0,28,11,2.2,'#8a4f42');roofOn2(K,0,10.7,0,12,10,2.6,'#8a4f42');for(const u of[-14,14]){K.box(u,3.9,0,4.4,6.5,4.4,'#e7dcc0',1);K.add(new THREE.ConeGeometry(3.6,3.6,4),new THREE.Matrix4().makeRotationY(Math.PI/4).setPosition(u,12.1,0),'#8a4f42',2);K.box(u,13.8,0,.06,2.2,.06,'#6b5844').box(u+.7,15.2,0,1.4,.7,.04,'#b5483a')}for(let i=-4;i<=4;i++)K.box(i*2.8,4.6,5.06,1,1.8,.1,'#2a373c',4);K.box(0,3.7,42,2.6,.2,70,'#a98f69');for(let z=10;z<76;z+=5)for(const u of[-1.1,1.1])K.tube(u,-1,z,.1,.1,4.8,'#7f6a4e',0,5);const m=K.mesh();m.position.set(44,0,-415);scene.add(m);return m})();

/* ---------- people: [from T, to T, kind, looks, path] ---------- */
const folk=[],walkers=(t0,t1,k,o,a,b,v=1.1,e={})=>{const g=person(k,{...o,skin:SKIN[folk.length*5%6]});scene.add(g);folk.push(Object.assign(g,{t0,t1,a,b,v,ph:rand()*50,...e}));return g},stand=(t0,t1,k,o,x,s,ry,e={})=>walkers(t0,t1,k,o,[x,s],null,0,{ry,...e});
const M1={a:'#e9e2cf',b:'#77706a',hat:'straw'},M2={a:'#5a5f63',b:'#3e4246',hat:'felt'},MW={a:'#c9c0a8',b:'#5e5140',hat:'felt'},F1={a:'#f0e8d8',b:'#dfe3e0',hat:'wide'},F2={a:'#b9c9cf',b:'#8fa6ae',hat:'wide',parasol:'#f1e6cc'},F3={a:'#d8b7a0',b:'#a86f5c',hat:'wide',hc:'#d9c08e'},LA={a:'#8c9aa0',b:'#56626b',apron:1,basket:1};
/* 1891-99 */
walkers(-1,3.55,'man',M1,[-3,16],[-4.5,110],1.1);walkers(-1,3.55,'woman',F2,[-2.1,15],[-3.7,109],1.1);walkers(-1,3.5,'woman',LA,[9.3,70],[9.6,-10],1);walkers(-1,3.5,'child',{a:'#c95f4a',b:'#454d58',size:.68,hat:'straw',bare:1},[3,26],[2,100],1.9);walkers(-1,3.5,'man',M2,[6.5,150],[6,20],1.2);walkers(-1,3.5,'woman',F3,[-8.9,140],[-9.1,30],1);
walkers(1.2,3.5,'man',{...M1,towel:1},[1.5,98],[2.5,190],1);walkers(1.2,3.5,'girl',{a:'#33465e',b:'#33465e',short:1,bare:1,size:.78,hat:'straw',towel:1},[2.6,99],[3.5,191],1);walkers(1.2,3.5,'woman',{...F1,towel:1},[3.5,98],[4.5,190],1);
/* the storm: neighbours wade to the porch */
for(const[x,s,k,o,t]of[[-5,108,'man',M2,3.6],[-3,110,'woman',{...F3,hat:0},3.6],[1,104,'man',{...MW,hat:0},3.7],[2.4,105,'girl',{a:'#7d8a8a',b:'#566063',short:1,bare:1,size:.75},3.7],[4,122,'woman',{...LA,basket:0},3.75],[6,121,'man',MW,3.75],[7.5,107,'man',{...M1,hat:0},3.8]]){const g=stand(3.55,4.72,k,{...o,hold:1},x,s,0);g.wade=[x,s,t]}
for(let i=0;i<4;i++)stand(3.75,5,i%2?'woman':'man',i%2?{...F3,hat:0}:{...M2,hat:0},15.9,113.6+i*2.9,-Math.PI/2,{on:cline});
/* 1901 */
stand(6.6,8.6,'worker',{...MW,work:1},6.2,163,2.6,{dig:1});stand(6.6,8.6,'worker',{...MW,b:'#454038',work:1},7.9,165,-1.6,{dig:1});stand(6.5,8.5,'woman',{a:'#4c4a4d',b:'#353437',hat:'wide',hc:'#2e2c2f'},-9.4,186,1.2);stand(6.5,8.5,'child',{a:'#6f6a60',b:'#45423d',size:.66},-9,187,1.1);walkers(6.5,8.6,'man',M2,[2,290],[3,214],.9);
/* 1904: the wall gang */
for(let i=0;i<7;i++)stand(8.2+i*.06,10.4,'worker',{...MW,a:['#c9c0a8','#8a9a9a','#b0896a'][i%3],b:['#5e5140','#3f454c'][i%2],work:1},-17+i*5.4,WALL-5-(i%3)*3,i*1.9,{dig:i%2});walkers(8.4,10.4,'man',M2,[-7,300],[8,304],.8);
/* 1905-06 */
for(const[x,s,r]of[[14.3,69.2,1.2],[14.3,82.6,1.9],[14.4,42.8,1.3]])stand(9.8,12.35,'worker',{...MW,work:1},x,s,r,{turn:1});stand(9.8,12.35,'man',{...M2,hat:'straw'},10.4,76,1.57);
walkers(10.2,15,'woman',{...F1,basket:1},[8,90],[8,8],.9,{h:BW});walkers(10.2,15,'man',M2,[8,20],[8,92],1,{h:BW});
for(const[x,z]of[[-7.1,0],[-6.4,1],[-5.7,2]])stand(12.2,14.6,'child',{a:['#b8a98a','#7f8f95','#a0614c'][z],b:'#54493c',bare:1,size:.7,hat:z==1?'straw':0},x,PZ-.1,Math.PI-.3,{sit:1});
stand(12.1,14.6,'worker',{...MW,a:'#8a9a9a'},-8.6,PZ-1.1,.4,{onpipe:1,turn:1});
/* 1910 */
walkers(15.2,19,'man',M2,[-10,70],[-10,200],1);walkers(15.2,19,'woman',F2,[-10.7,69],[-10.7,199],1);walkers(15.2,19,'woman',F1,[10.2,205],[10.2,80],1);walkers(15.2,19,'child',{a:'#eee6d6',b:'#3e4a5c',size:.7,hat:'straw',bare:1},[10.9,204],[10.9,79],1);walkers(15.2,19,'man',{...M1,b:'#e4dcc8'},[10,110],[10.3,250],1.1);stand(16,18.6,'woman',F3,-9.8,214,-.1);stand(16,18.6,'man',M2,-9.1,214.3,.1);walkers(15.2,18.6,'man',MW,[3,300],[6,120],1.1);
/* today */
const T1={a:'#d55f45',b:'#39485a',bareArm:1},T2={a:'#f0efe9',b:'#2f3b48',bareArm:1},T3={a:'#3c8088',b:'#c9bda3',bareArm:1};
for(const[k,o,a,b,v]of[['man',T1,[-30,322],[18,323],1.2],['man',T2,[22,321],[-36,322],1.3],['girl',{a:'#e5b04c',b:'#4b6a86',short:1,bareArm:1},[-29,321],[19,322],1.2],['man',T3,[-60,324],[60,324],2.9],['child',{a:'#e06a4e',b:'#33465e',size:.66,bareArm:1},[21.3,321.4],[-36.7,322.5],1.3]])walkers(19.9,SWAP,k,o,a,b,v);
stand(20,SWAP,'man',T2,4.6,326.9,Math.PI);stand(20,SWAP,'girl',{a:'#c45a74',b:'#e8e2d6',short:1,bareArm:1},5.3,327,Math.PI);
const gull=new Kit().tri([0,0,.25],[0,0,-.2],[.85,.14,.05],'#f2f0ea').tri([0,0,.25],[0,0,-.2],[-.85,.14,.05],'#f2f0ea').tri([.85,.14,.05],[0,0,-.1],[1.3,.02,-.12],'#6f7678').tri([-.85,.14,.05],[0,0,-.1],[-1.3,.02,-.12],'#6f7678').inst(14,false);scene.add(gull);

/* ---------- a day in one year ---------- */
/* each person: hour, x, s, and what they say in that hour */
const DAY={1899:{T:2.9,at:[-4,86,.4],lim:[-10.8,10.8,-20,300],who:[
  ['man',{a:'#e9e2cf',b:'#565a5e',hat:'straw'},'Weather observer',[[0,13.4,113,'The lamp is low. He writes up the day’s figures.'],[6,11.6,108,'First reading of the day: wind, rain, the height of the barometer.'],[9,8,96,'He walks his numbers to the telegraph.'],[12,9.5,60,'“Ninety in the shade. Nothing unusual.”'],[15,7,104,'He looks at the sky over the Gulf for a long time.'],[19,11.6,110,'Last reading. He taps the glass twice, out of habit.']]],
  ['woman',LA,'Laundress',[[0,-9.4,36,'The street is quiet. She sleeps behind the kitchen.'],[5,-9.4,40,'She is up before the sun. The first tub is already warm.'],[8,-8.8,74,'“Six houses on Monday, five on Tuesday.”'],[12,-9.3,112,'Sheets dry fast in the sea wind, and taste of salt.'],[16,-8.6,66,'She carries the clean shirts back between the yards.'],[20,-9.4,38,'She counts the coins on the step.']]],
  ['girl',{a:'#33465e',b:'#33465e',short:1,bare:1,size:.78,hat:'straw',towel:1},'Girl with a towel',[[0,-10.4,130,'Asleep, with sand in the bed.'],[7,-6,112,'“Is it time yet?”'],[10,2,190,'The sand is too hot, so she runs.'],[13,5,288,'The water is warm as a bath and very shallow.'],[17,1,160,'Her wool suit weighs more than she does.'],[20,-8,124,'She falls asleep on the porch steps.']]],
  ['man',MW,'Ice seller',[[0,6,-14,'He sleeps near the ice house.'],[6,4,10,'The blocks are wrapped in sacks and sawdust.'],[9,5.6,70,'“Ice! Ice!” The children follow for the splinters.'],[12,5,140,'Half of the load is water by noon.'],[15,2,60,'He goes back for a second load.'],[19,6,-10,'He washes the sawdust off his arms.']]]]},
 1906:{T:13.15,at:[8,36,.25],lim:[7.5,8.35,3,97],who:[
  ['worker',{...MW,work:1},'Pipe man',[[0,-8.6,PZ-1.1,'The pump stops at night. He sits by the valve and listens.'],[6,-8.6,PZ-1.1,'He opens the valve. The pipe shakes before anything comes.'],[11,-8.6,PZ-1.1,'“One part sand, the rest water. You wait, and the water leaves.”'],[16,-8.6,PZ-1.1,'He finds a fish from the bay in the grey mud.'],[20,-8.6,PZ-1.1,'He closes the valve. In the quiet you hear the water drain.']]],
  ['woman',{...F1,basket:1},'Mother on the boardwalk',[[0,8,46,'The house stands on sticks. It moves a little in the wind.'],[7,8,48,'She tells the children: stay on the boards.'],[9,8,20,'Shopping means half a mile on planks.'],[12,8,70,'“My garden is under there. And my fig tree.”'],[16,8,50,'She sweeps grey sand from the porch, again.'],[20,8,47,'She pulls up the last plank behind her.']]],
  ['worker',{...MW,a:'#8a9a9a',work:1},'Jack man',[[0,10.6,82,'He sleeps in a tent by the canal.'],[6,10.6,79,'Every man takes hold of his screw.'],[10,10.6,73,'“On the shout, a quarter turn. All together, or the walls crack.”'],[15,10.6,79,'The house has come up a hand’s width since morning.'],[19,10.6,82,'He puts a glass of water on the sill. Level.']]],
  ['child',{a:'#a0614c',b:'#54493c',bare:1,size:.7,hat:'straw'},'Barefoot boy',[[0,8,30,'Asleep.'],[7,8,60,'He races his brother along the planks.'],[10,8,76,'He puts his ear on the pipe. It sounds like a train.'],[14,8,88,'“There are shells in it!”'],[18,8,34,'He is grey to the knees. He will be washed outside.']]]]}};
for(const y in DAY)for(const w of DAY[y].who){const g=person(w[0],{...w[1],skin:SKIN[(w[2].length*3)%6]});g.visible=false;scene.add(g);w.g=g}
const DIR=new THREE.Vector3;let mode=0,hour=10,me={x:0,s:0},goal=null,keys={};
/* who is out of doors only between these hours, because they are seen indoors at the others */
DAY[1899].who[0][4]=[6,20];DAY[1906].who[3][4]=[7,18];
/* the two rooms. Places are local: x along the street, z towards it. who: [kind, looks, name, from hour, to hour, x, z, turn, lines] */
const IN={1899:{h:cline,build:room1899,ask:'Go into the weatherman’s house',start:[1.45,3.9,2.45],lamp:[-5.3,1.5,-.72],
   solid:[[-5.75,-4.4,-1.1,1.1],[3.85,5.8,.7,4.5],[-4.65,-2.45,-.95,-.45],[-3.2,-1.25,4.2,5.4],[-4.3,-3.5,3.1,3.9],[-.95,-.1,1.75,2.65],[-1.5,1.5,-4.4,-2.1],[5,5.8,-2.7,-1.1],[-5.8,-2,-1.05,-.75],[.8,5.8,-1.05,-.75]],
   things:[[-5.15,1.05,-.16,'Newspaper, 1891','His own article. It says a hurricane could never seriously harm the city.'],[2.15,1.95,-.75,'Barometer','When the needle falls fast, the weather is turning.'],[-5.7,1.95,1.9,'Sea window','Nothing stands between this glass and the Gulf. Only sand.'],[4.6,1.4,2.6,'Stairs','Next September, when the water comes in, the only way will be up.'],[0,.95,-3.2,'Table','Laid for six. In one year, about fifty people will come to this house for shelter.'],[-5.3,1.25,.72,'Globe','He has marked the Gulf with a pencil.'],[-3.5,1.4,-.6,'Books','Storms, tides, law and medicine.'],[-.5,.8,2.2,'Rocking chair','The sea wind moves it a little, even when it is empty.']],
   who:[['man',{a:'#e9e2cf',b:'#565a5e',work:1,hold:1},'Weather observer',20,6,-4.15,.05,-Math.PI/2,[[20,'He writes up the day’s figures by lamplight.'],[24,'“A quiet night. Wind from the south-east, light.”']]],['child',{a:'#a0614c',b:'#3e4a5c',bare:1,size:.72},'Boy from next door',9,18,1.75,.15,-2.7,[[9,'He may look at the barometer, but not touch it.'],[13,'“It hasn’t moved all day. Is it broken?”']]]]},
  1906:{h:houses.find(h=>h.o.s==46&&h.o.x>0),build:room1906,ask:'Go into a house on stilts',start:[-.25,2.75,-2.75],lamp:[-1.45,1.35,1.3],
   solid:[[.7,2.0,.05,1.45],[1.3,3,-3.7,-2.45],[-2.75,-1.2,-3.7,-1.45],[-1.9,-.5,.9,1.8],[-2.6,-2.05,1.1,1.65],[1.75,2.9,2.7,3.7],[-1.5,-.9,.35,.9],[-1.5,-1,1.85,2.4]],
   things:[[1.25,0,.75,'Hole in the floor','Two boards are up. Grey sand and water run below, a little higher each day.'],[2.77,1.1,2.62,'Glass of water','If the water lies level, the house is level.'],[2.77,1.66,-1.95,'Fig jam','The last jars from the tree in the garden. The tree is under the sand.'],[1.9,1.1,-2.7,'Stove','Supper as always, only two metres higher.'],[-1.95,.85,-2.3,'Bed','Everything they own is on the bed, or under it.'],[2.2,.5,3,'Buckets','Clean water, carried in along the planks.'],[.54,1,3.6,'Pencil marks','One line for each layer of sand.'],[-2.9,1.9,0,'Sea side','The pumps, the grey water, and the wall at the end of the street.']],
   who:[['woman',{a:'#6f7f86',b:'#4d5258',apron:1,work:1,hold:1},'Grandmother',5,21,1.0,-2.15,2.75,[[5,'“Coffee first. Then we see how high the sand is.”'],[10,'“Mind the hole.”'],[15,'“I have lived at two heights now, and never moved house.”'],[19,'She puts the chairs by the hole, so nobody falls in at night.']]],['child',{a:'#a0614c',b:'#54493c',bare:1,size:.7},'Barefoot boy',18,7,.45,1.1,1.6,[[18,'He drops a cork through the hole and watches it go.'],[22,'He listens to the water under the floor.']]]]}};
for(const y in IN){const D=IN[y],o=D.h.o,K=D.build(o.w,o.d),m=K.mesh();m.material=inner;const g=D.g=new THREE.Group;g.add(m);g.rotation.y=D.h.rotation.y;g.visible=false;scene.add(g);D.fix=m;
  for(const w of D.who){const p=w.g=person(w[0],{...w[1],skin:y==1899?SKIN[0]:SKIN[3]});p.traverse(q=>{if(q.isMesh)q.material=inner});p.position.set(w[5],FLOOR,w[6]);p.rotation.y=w[7];g.add(p)}}
const hands=[.17,.24].map((l,i)=>{const h=new Kit().box(0,0,0,.018-.006*i,l*.62,.008,'#1f1c19').mesh(false);h.material=inner;return h});
{const K=new Kit().tube(.35,1.98,-.79,.24,.24,.07,DARK,0,24,Math.PI/2).tube(.35,1.98,-.765,.2,.2,.05,'#f0e8d2',0,24,Math.PI/2);for(let i=0;i<12;i++)K.box(.35+.165*Math.sin(i*.5236),2.01+.165*Math.cos(i*.5236),-.735,.012,.03,.006,'#1f1c19',0,0,0,-i*.5236);const m=K.mesh();m.material=inner;m.position.set(1.0,.1,0);hands.forEach(h=>{h.position.set(.35,2.015,-.73);m.add(h)});IN[1899].g.add(m)}
let room=null;
const toLocal=(D,x,s)=>[D.h.o.s-s,D.h.o.x-x],toWorld=(D,a,b)=>[D.h.o.x-b,D.h.o.s-a];
function goRoom(y){const D=IN[y],o=D.h.o;room=D;world(DAY[y].T,true);D.y=D.h.body.position.y;D.g.position.set(o.x,D.y,-o.s);D.g.visible=true;D.g.updateMatrixWorld(true);U.Hole.value.set(o.x,-o.s,o.d/2,o.w/2);
  ROOM.c.value.set(o.x,D.y+1.7,-o.s);ROOM.h.value.set(o.d/2,1.5,o.w/2);ROOM.lamp.value.set(...D.lamp).applyMatrix4(D.g.matrixWorld);
  const W=o.w>8?[[-1.5*o.w/4,o.d/2],[-.5*o.w/4,o.d/2],[1.5*o.w/4,o.d/2],[-o.w/2,-o.d/3.1],[-o.w/2,0],[-o.w/2,o.d/3.1],[-1.5*o.w/4,-o.d/2],[1*o.w/4,-o.d/2]]:[[-o.w/3,o.d/2],[o.w/3,o.d/2],[-o.w/2,-o.d/3.1],[-o.w/2,0],[-o.w/2,o.d/3.1],[o.w/2,0],[o.w/2,o.d/3.1],[-o.w/3,-o.d/2]];
  W.forEach((q,i)=>ROOM.win.value[i].set(q[0],1.95,q[1]).applyMatrix4(D.g.matrixWorld));
  [me.x,me.s]=toWorld(D,D.start[0],D.start[1]);me.yaw=Math.PI/2+D.start[2]+Math.PI;me.t=tm;goal=null;look.y=look.p=0}
function outRoom(){if(!room)return;const o=room.h.o;room.g.visible=false;room=null;U.Hole.value.set(0,0,0,0);last=-9;const D=DAY[mode];if(D){me.x=clamp(o.x-12,D.lim[0],D.lim[1]);me.s=o.s-(mode==1899?0:0);me.yaw=-Math.PI/2+(mode==1906?.9:.6);me.t=tm}goal=null;look.y=look.p=0}
const R_BODY=.27,blocked=(D,x,s)=>{const[a,b]=toLocal(D,x,s),o=D.h.o;if(Math.abs(a)>o.w/2-.4||Math.abs(b)>o.d/2-.4)return true;if(D.who.some(w=>w.g.visible&&Math.hypot(a-w[5],b-w[6])<.62))return true;return D.solid.some(q=>a>q[0]-R_BODY&&a<q[1]+R_BODY&&b>q[2]-R_BODY&&b<q[3]+R_BODY)};
const LATE={n:sky('#10192b','#26344a','#a9bfd8',.95,.75,.4,.8,.003,.3,.24,'#152636',.12,1,0),d:sky('#5d7fae','#f3b98a','#ffb877',1.5,.8,0,.1,.0028,.4,.7,'#55798a',.13,.6,0)};

/* ---------- where things are at time T ---------- */
const V=new THREE.Vector3,L0=sky('#000','#000','#000',0,0,0,0,0,0,0,'#000',0,0,0);
function mix(a,b,k){for(const q in L0)L0[q].isColor?L0[q].copy(a[q]).lerp(b[q],k):L0[q]=lerp(a[q],b[q],k);return L0}
function light(T){let i=1;while(i<LIGHT.length-1&&T>=LIGHT[i][0])i++;const a=LIGHT[i-1],b=LIGHT[i];if(T>=b[0])return mix(b[1],b[1],0);
  let l=mix(a[1],b[1],ss(a[0],b[0],T));if(mode){const el=Math.sin((hour-6)/12*Math.PI),day=mode==1899?HAZE:LIGHT[11][1];l=el>.25?mix(LATE.d,day,ss(.25,.55,el)):mix(LATE.n,LATE.d,ss(-.25,.2,el));l.az=lerp(-1.5,1.5,(hour-6)/12);l.el=el>-.08?Math.max(.05,el*1.05):.8;if(el<=-.08)l.az=.4;if(mode==1906)l.wet=.4}return l}
let last=-9,lastHold=-1,held=0;
function world(T,force){
  if(T>SWAP)T=.4;const w=held,old19=T<3.4;
  U.E.value=ss(18.6,19.6,T);U.Salt.value=.8*ss(5,6,T);U.Sea.value=SEA(T);U.Can.value=ss(9.9,10.9,T)*(T<14.75?1:0);
  let lv=T<12.25?-9:T<14.75?LV(T):9;if(w>0&&lv>8)lv=lerp(5.3,1.2,w);U.Lv.value=lv;U.Pave.value=T>14.75&&w<.02?1:0;U.Mod.value=T>19.6?1:0;
  if(Math.abs(T-last)<1e-4&&!force&&w==lastHold)return;last=T;lastHold=w;
  const up=T>14.75;
  for(const h of houses){const o=h.o,f=h.fate,y0=g0(o.x,o.s,0);let on=true,lift=0,k=0;
    if(f=='stay'||f=='canal'){const q=clamp((T-h.at)/1.25)*16,i=Math.floor(q);lift=(i+ss(.1,.7,q-i))/16*(g1(o.s)-1.6);if(f=='canal'){on=T<9.75||up;if(up)lift=g1(o.s)-1.6}}
    if(f=='gone'){k=ss(h===cline?5.45:4.75+(250-o.s)/190,h===cline?6:5.35+(250-o.s)/190,T);on=k<1}
    if(f=='new'){on=up;lift=g1(o.s)-1.6}
    h.visible=on||f=='gone'&&T<8.7;h.body.visible=on;if(h.cross)h.cross.visible=on&&lift>.35;if(!h.visible)continue;
    const fl=y0+h.post+lift;h.position.y=0;h.body.position.y=fl-k*6.5;h.body.rotation.set(-k*.34*(h.r-.2),0,k*.3*(h.r-.5));
    const lo=y0-.3;h.legs.position.y=lo;h.legs.scale.y=fl-lo;if(k>=1)h.legs.scale.y=.45+h.r*.5;if(h.cross){h.cross.position.y=lo;h.cross.scale.y=fl-lo}
    const gy=up&&w<.02?ground(o.x-Math.sign(o.x)*9,o.s)-.02:y0;h.steps.position.y=gy;h.steps.scale.y=k>=1?h.post:Math.max(.2,fl+.05-gy);h.steps.visible=true}
  const lf=ss(9.9,11.3,T)*2;farN.position.y=1.9+lf;farNW.position.y=1.7+lf;farNE.visible=T<9.75||up;farNE.position.y=1.7+lf;farS.visible=T<5.2;farS.position.y=1.9-5*ss(4.7,5.2,T);farNew.visible=up;farNew.position.y=4.6;
  for(const f of fences){f.visible=f.fate=='stay'?(!up||w>0):f.fate=='canal'?T<9.75||w>0:T<5.2;if(f.fate=='gone')f.position.y=g0(11.7,f.s,0)-1.4*ss(4.5,5.1,T)}
  pump.visible=!up||w>0;
  POLES.forEach((s,i)=>{const gone=s>96&&T>5.15&&T<10.4,e=s>96?ss(4.75,5.15,T)*(T<10.4?1:0):0;put(pole,i,-9.9,gone?-30:(up?g1(s)-.3:g0(-9.9,s,0)),-s,0,T>19.7?0:1,T>19.7?0:1,T>19.7?0:1,0,e*1.3)});pole.instanceMatrix.needsUpdate=true;
  wireN.visible=T<19.7;wireN.position.y=up?3.2:1.5;wireS.visible=T<4.8||up&&T<19.7;wireS.position.y=up?3.5:1.5;
  OLD.forEach(([x,s,z,a],i)=>{const g=s>90?1-ss(4.6,5.2,T):1,cn=x<0&&s>46&&s<106&&T>9.75,d=g*(up&&!w?0:1)*(cn?0:1)*(T>11?.85:1);put(old,i,x,g0(x,s,0),-s,a,Math.max(d*z,1e-4))});old.instanceMatrix.needsUpdate=true;
  saps.visible=lamps.visible=up&&w<.02&&T<19.7;palms.visible=T>19.7;
  /* storm wreckage */
  const hs=HILLS(T),out=1-ss(8.1,8.8,T),hv=T>4.75&&T<8.8;hill.visible=hv;strewn.visible=T>6&&T<8.9;strewn.position.y=-.5*ss(8.1,8.8,T);
  const grow=ss(4.75,5.5,T)*out,cx=camX(T),sea_=U.Sea.value;if(hv){for(let i=0;i<NB;i++){const b=HB[i],s=hs+b.d,low=.16+.84*ss(3.2,9,Math.abs(b.x-cx)),H=4.3*grow*Math.exp(-(b.d*b.d)/85)*low,y=Math.max(g0(b.x,s,0),sea_)+H*b.u+.05,fl=T<6.1?Math.sin(T*26+b.p)*.12:0;put(hill,i,b.x,y,-s,b.a,b.l,1,1,b.b*low+fl,b.c*low-fl)}hill.instanceMatrix.needsUpdate=true}
  for(const m of bits){m.visible=hv&&T>5;const s=hs+m.q.d;m.position.set(m.q.x,Math.max(g0(m.q.x,s,0),sea_)+2.3*grow-2.5*(1-out),-s);m.rotation.set(m.q.b,m.q.a,m.q.c)}
  /* wall: blocks close in from both sides */
  wall.visible=T>7.9;forms.visible=T>7.9&&T<10.8;for(let i=0;i<WN;i++){const u=i-(WN-1)/2,a=1-Math.abs(u)/((WN-1)/2),t=7.95+a*.82,k=ss(t,t+.13,T),F=ss(t-.12,t-.02,T)*(1-ss(t+.22,t+.4+a*.3,T)),x=u*WL;put(wall,i,x,.8,-WALL,0,1,k>.01?k:1e-4,1);put(forms,i,x,.8,-(WALL-.25),0,1,Math.max(F,1e-4),F>0?1:1e-4)}wall.instanceMatrix.needsUpdate=forms.instanceMatrix.needsUpdate=true;
  rocks.visible=T>8.9;derrick.visible=T>8.1&&T<10.6;derrick.position.x=Math.max(15,(1-clamp((T-8.2)/.82))*150+6);
  /* canal years */
  const c6=T>10.2&&T<14.75;ship.visible=c6;ship.position.set(lerp(-190,-44,ss(10.5,11.7,T)),0,-75);
  pipe.visible=T>11.9&&!up;walkway.visible=T>10.1&&!up;jack.visible=T>9.7&&T<12.3;if(jack.visible){JK.forEach((j,i)=>put(jack,i,j.x,g0(j.x,j.s,0),-j.s,clamp((T-j.h.at)/1.25)*16*1.57,1,1,1));jack.instanceMatrix.needsUpdate=true}
  now.visible=T>19.7;for(const c of cars)c.visible=T>19.7;bath.visible=T<5;
  for(const g of folk)g.visible=T>g.t0&&T<g.t1&&!mode;
}
function surf(x,s){return Math.max(ground(x,s),s>WALL-.3?-9:-9)}
const WHEEL_N=16;
function alive(T,t,dt){ /* things that move by the clock */
  if(T>SWAP)T=.4;
  for(const g of folk){if(!g.visible)continue;let x,s,ry,ph=0,am=0,y;
    if(g.b){const dx=g.b[0]-g.a[0],ds=g.b[1]-g.a[1],L=Math.hypot(dx,ds),d=(t*g.v+g.ph*7)%(2*L),bk=d>L,k=(bk?2*L-d:d)/L;x=g.a[0]+dx*k;s=g.a[1]+ds*k;ry=Math.atan2(dx,-ds)+(bk?Math.PI:0);ph=t*g.v*4.6+g.ph;am=1;if(Math.hypot(x-cam.position.x,s+cam.position.z)<1.3)x+=1.3*(x>cam.position.x?1:-1)}
    else{[x,s]=g.a;ry=g.ry}
    if(g.wade){const k=ss(g.wade[2],g.wade[2]+.85,T);x=lerp(g.wade[0],13.4,k);s=lerp(g.wade[1],118+(g.wade[1]-112)*.12,k);ry=Math.atan2(13.4-g.wade[0],-(118-g.wade[1]));ph=T*26;am=k>0&&k<1?.7:.1;y=ground(x,s)+(cline.legs.scale.y-.3)*ss(.75,1,k)}
    y=g.h??y??(g.on?cline.body.position.y+.25:ground(x,s));if(g.onpipe)y=ground(x,s);if(g.sit){y=pipe.position.y+.36-.62;g.L[0].rotation.x=g.L[1].rotation.x=-1.15+.12*Math.sin(t*2+x*3);}
    if(g.dig){g.A[0].rotation.x=g.A[1].rotation.x=-.75+.35*Math.sin(t*2.4+x);g.rotation.x=.16+.1*Math.sin(t*2.4+x)}if(g.turn){g.A[0].rotation.x=-1.1+.2*Math.sin(t*1.7);g.A[1].rotation.x=-1.1-.2*Math.sin(t*1.7)}
    if(!g.sit)stride(g,ph,am);g.position.set(x,y+(am?Math.abs(Math.sin(ph))*.03:0),-s);g.rotation.y=ry}
  derrick.jib.rotation.y=2.6+.7*Math.sin(t*.16);now.wheel.rotation.z=t*.06;for(let i=0;i<WHEEL_N;i++){const a=i/WHEEL_N*6.2832;put(now.wheel.cab,i,12*Math.cos(a),12*Math.sin(a),0,0,1,1,1,0,-t*.06)}now.wheel.cab.instanceMatrix.needsUpdate=true;
  const f0=ground(2,76);pipe.position.y=Math.max(f0,1.6)+.95;const flow=mode==1906&&(hour<6||hour>20)?0:1;for(const f of founts){f.visible=T>12.2&&T<14.78&&flow>0;f.position.y=f0-.05;const q=ss(12.2,12.55,T);f.scale.set(q,q*(1+.07*Math.sin(t*3+f.q.x)),q)}
  for(const p of smoke){const m=p.m;m.visible=p.ship?ship.visible:derrick.visible;if(!m.visible)continue;const k=(t*.13+p.i/7)%1,x=p.ship?ship.position.x+4.2:derrick.position.x-.9,z=p.ship?-75:p.z,y=p.ship?10.8:p.y;m.position.set(x+k*9*p.sc,y+k*7*p.sc,z+k*2);m.scale.setScalar((.5+k*2.4)*p.sc);m.material.opacity=.42*(1-k)*ss(0,.1,k)}
  if(now.visible){const cross=Math.abs(-cam.position.z-309)<9;for(const c of cars){const q=c.q,nx=q.x+q.e*q.v*dt,a=(cam.position.x-nx)*q.e;if(!(cross&&a>0&&a<9))q.x=nx;if(q.x*q.e>140)q.x=-140*q.e;c.position.set(q.x,ground(0,q.s)+.02,-q.s)}}
  const gs=T>3.6&&T<6.3||T>18.6&&T<19.6?0:1;for(let i=0;i<14;i++){const a=t*(.12+.02*(i%5))+i*2.1,r=14+i*4;put(gull,i,Math.sin(a)*r+4,14+i%4*3+Math.sin(a*2)*2,-(-cam.position.z+55+Math.cos(a)*r),-a+Math.PI/2+Math.PI,gs,gs*(1+.9*Math.sin(t*5+i)),gs)}gull.instanceMatrix.needsUpdate=true;
}

/* ---------- one frame ---------- */
const look={y:0,p:0},shown={};let T=0,target=0,tm=0,flash=0,nextFlash=3,quality=1;
function setText(i,v){if(shown[i]!==v){shown[i]=v;$(i).textContent=v}}
let lineNow=null,lineTimer=0;function setLine(v){if(v===lineNow)return;lineNow=v;const e=$('line');e.style.opacity=0;clearTimeout(lineTimer);lineTimer=setTimeout(()=>{e.textContent=v;e.style.opacity=1},still?0:260)}
function draw(dt){
  tm+=dt;U.time.value=tm;const TT=mode?DAY[mode].T:T;
  held+=((holding&&TT>15.6&&TT<18.5?1:0)-held)*(still?1:1-Math.exp(-dt*3.2));if(held<.004)held=0;
  world(TT);const l=light(TT);
  U.Zen.value.copy(l.zen);U.Hor.value.copy(l.hor);U.SunC.value.copy(l.sun).multiplyScalar(Math.min(1,l.sI));U.SunD.value.set(Math.sin(l.az)*Math.cos(l.el),Math.sin(l.el),-Math.cos(l.az)*Math.cos(l.el));
  U.Fog.value=l.fog;U.Cloud.value=l.cloud;U.Light.value=l.light;U.SeaC.value.copy(l.seaC);U.Wave.value=l.wave*(TT>10&&TT<15?.25:1);U.Lamp.value=l.lamp;U.Wet.value=l.wet;
  scene.fog.color.copy(l.hor);scene.fog.density=l.fog;sun.color.copy(l.sun);sun.intensity=l.sI*1.15;hemi.color.copy(l.zen).lerp(l.hor,.55);hemi.groundColor.copy(l.hor).multiply(C('#c9b489')).multiplyScalar(.75);hemi.intensity=l.hemi*1.5;
  /* camera */
  let s,x,y,yaw,pit;
  if(mode){const D=DAY[mode],fw=(keys.f||0),st=(keys.r||0),a=me.yaw+look.y;let vx=0,vs=0;if(fw||st){goal=null;vs=Math.cos(a)*fw-Math.sin(a)*st;vx=Math.sin(a)*fw+Math.cos(a)*st}else if(goal){vx=goal.x-me.x;vs=goal.s-me.s;const d=Math.hypot(vx,vs);if(d<.3)goal=null;else{vx/=d;vs/=d}}
    if(room){const nx=me.x+vx*dt*1.9,ns=me.s+vs*dt*1.9;let ok=0;if(vx&&!blocked(room,nx,me.s)){me.x=nx;ok=1}if(vs&&!blocked(room,me.x,ns)){me.s=ns;ok=1}if(!ok)goal=null}
    else{me.x=clamp(me.x+vx*dt*3.2,D.lim[0],D.lim[1]);me.s=clamp(me.s+vs*dt*3.2,D.lim[2],D.lim[3])}x=me.x;s=me.s;y=(room?room.y+FLOOR:mode==1906?BW:ground(x,s))+1.62+(vx||vs?Math.sin(tm*8)*.02:0);yaw=me.yaw;pit=0}
  else{s=camS(T);x=camX(T);yaw=camY(T);pit=camP(T);const q=T>SWAP?g0(x,s,0):ground(x,s);y=q+1.62;
    if(T<SWAP){if(T>3.5&&T<6.9)y=Math.max(y,lerp(y,3.55,ss(3.9,4.9,T)*(1-ss(6.1,6.8,T)))+(still?0:Math.sin(tm*.9)*.03*ss(4,5,T)));
      const e6=g0(x,s,0)+1.62;if(T>12.2&&T<14.75)y=e6;if(T>=14.75&&T<15.6)y=lerp(e6,g1(s)+1.62,ss(14.95,15.55,T));
      if(T>18.6&&T<19.7)y=Math.max(y,g1(s)+1.62);if(T>21.7)y=lerp(y,3.9,ss(21.75,SWAP,T))}
    else y=lerp(y+.75,y,ss(SWAP,22.85,T))}
  const asp=cam.aspect;if(asp<1&&!mode)pit+=.07;cam.position.set(x,y,-s);cam.rotation.set(pit+look.p,-(yaw+look.y),0);
  /* the cut through the sand */
  const u=post.uniforms;u.top.value=-99;u.bot.value=-999;u.pave.value=0;if(!mode){if(T>12.9&&T<15.8)u.top.value=ground(x,s);if(T>21.7){u.pave.value=1;if(T<=SWAP)u.top.value=5.12;else{u.top.value=90;u.bot.value=y+lerp(-.75,.85,ss(SWAP+.06,22.95,T));if(T>22.95)u.top.value=-99}}}
  u.cy.value=y;u.pit.value=pit+look.p;u.yaw.value=yaw+look.y;u.tf.value=Math.tan(cam.fov*Math.PI/360);u.asp.value=asp;
  /* sun follows the walker */
  V.set(x-Math.sin(-yaw)*24,2,-s-Math.cos(yaw)*24);if(room)V.set(room.h.o.x,room.y+1,-room.h.o.s);const sz=room?13:62;if(sun.shadow.camera.right!=sz){Object.assign(sun.shadow.camera,{left:-sz,right:sz,top:sz,bottom:-sz});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=room?.012:.05}
  sun.target.position.copy(V);sun.position.copy(V).addScaledVector(U.SunD.value,130);
  /* storm */
  const st=mode||T>SWAP?0:Math.max(ss(3.7,4.4,T)*(1-ss(6,6.45,T)),.8*ss(18.55,18.85,T)*(1-ss(19.35,19.7,T)));rain.visible=st>.01;const sp=mode?0:ss(18.7,18.95,T)*(1-ss(19.3,19.55,T));spray.visible=sp>.01;spray.material.uniforms.a.value=sp;rain.material.uniforms.a.value=st;rain.material.uniforms.o.value.copy(cam.position);
  if(!still&&!mode&&T>4.85&&T<6.05){nextFlash-=dt;if(nextFlash<0){flash=.9;nextFlash=4+Math.random()*4}}flash*=Math.exp(-dt*2.6);u.flash.value=flash;if(flash>.01){hemi.intensity+=flash*2.4;U.Light.value+=flash*.45}
  alive(TT,tm,dt);if(mode)people(dt);if(room)room.h.body.visible=room.h.steps.visible=false;
  R.setRenderTarget(RT);R.render(scene,cam);R.setRenderTarget(null);R.render(pscene,flat);
  /* words */
  if(mode){setText('year',String(mode));const h=Math.floor(hour),m=Math.floor((hour%1)*6)*10;setLine(`${h}:${String(m).padStart(2,'0')}`)}
  else{setText('year',T>SWAP?'':T>20.1?'Today':String(Math.round(YEAR(T))));const q=SAY.find(a=>T>=a[0]&&T<a[1]);setLine(q?q[2]:'');setText('low',T<.35?'Scroll to walk. Drag to look around.':'')}
  const Y=T>2.05&&T<3.4?1899:T>12.55&&T<14?1906:0;if(Y)setText('stay',`Stay in ${Y} for a day`);$('stay').classList.toggle('open',!!Y&&!mode);$('hold').classList.toggle('open',T>15.9&&T<18.4&&!mode);$('notes').classList.toggle('open',T>23.1&&!mode);
  sound(TT,st);
}
function people(dt){if(!sunDrag)hour=(hour+dt/14)%24;let best=null,bd=7.5;const D=DAY[mode],during=(a,b)=>a<b?hour>=a&&hour<b:hour>=a||hour<b;setText('in',room?'Go back outside':IN[mode].ask);
  for(const w of D.who){const q=w[3],g=w.g;let i=q.length-1;while(i>0&&q[i][0]>hour)i--;g.visible=!w[4]||during(...w[4]);const a=q[i],b=q[(i+1)%q.length],t1=b[0]>a[0]?b[0]:24,left=t1-hour,go=clamp(1-left/1.4),mv=go>0&&go<1&&(a[1]!=b[1]||a[2]!=b[2]);const x=lerp(a[1],b[1],go),s=lerp(a[2],b[2],go);
    const ry=mv?Math.atan2(b[1]-a[1],-(b[2]-a[2])):Math.atan2(cam.position.x-x,cam.position.z+s);g.position.set(x,mode==1906&&x>6&&x<9.5?BW:ground(x,s)+(mode==1906&&x>9.5?0:0),-s);g.rotation.y=ry;stride(g,tm*6,mv?1:0);
    const d=Math.hypot(x-me.x,s-me.s);const to=Math.atan2(x-me.x,s-me.s)-(me.yaw+look.y),off=Math.abs(Math.atan2(Math.sin(to),Math.cos(to)));if(!room&&g.visible&&d<(mode==1906?24:13)&&off<.75&&d*(1+off)<bd*3){bd=d*(1+off)/3;best=[w[2],a[3]]}}
  if(room){let bo=1e9;const see=(x,y,z,name,text,reach,bonus)=>{V.set(x,y,z).applyMatrix4(room.g.matrixWorld).sub(cam.position);const d=V.length();V.normalize();const off=V.angleTo(cam.getWorldDirection(DIR)),sc=off-bonus;if(d<reach&&off<.42+.12/d&&sc<bo){bo=sc;best=[name,text]}};
    for(const q of room.things)see(...q,4.2,0);
    for(const w of room.who){const on=w.g.visible=during(w[3],w[4]);if(!on)continue;const h=hour<w[3]?hour+24:hour;let t=w[8][0][1];for(const l of w[8])if(h>=l[0])t=l[1];see(w[5],1.2,w[6],w[2],t,5.5,.32);if(w[1].hold)for(const a of w.g.A)a.rotation.x=-.95+.06*Math.sin(tm*1.6)}
    if(mode==1899){hands[0].rotation.z=-hour/12*Math.PI*2;hands[1].rotation.z=-(hour%1)*Math.PI*2}}
  setText('low',best?`${best[0]}. ${best[1]}`:tm-me.t<9?(room?'Tap the floor to walk. Look closely at things.':'Tap the ground to walk. Look at someone to hear their day.'):'');arc()}

/* ---------- day dial ---------- */
const ac=$('arc'),ax=ac.getContext('2d');let sunDrag=false,arcKey='';
function arc(){const w=ac.clientWidth,h=ac.clientHeight,k=`${w} ${Math.round(hour*12)}`;if(k===arcKey||!w)return;arcKey=k;const r=Math.min(devicePixelRatio,2);ac.width=w*r;ac.height=h*r;ax.scale(r,r);const cx=w/2,cy=h*.8,rx=w*.42,ry=h*.62;
  for(const[c,lw]of[['#1f2422',5],['#fbf6ea',2]]){ax.strokeStyle=c;ax.lineWidth=lw;ax.beginPath();ax.ellipse(cx,cy,rx,ry,0,Math.PI,2*Math.PI);ax.moveTo(4,cy);ax.lineTo(w-4,cy);ax.stroke()}
  const d=hour>=6&&hour<18,a=Math.PI+(d?(hour-6)/12:((hour+6)%24)/12)*Math.PI;ax.beginPath();ax.arc(cx+rx*Math.cos(a),cy+ry*Math.sin(a),h*.11,0,7);ax.fillStyle=d?'#f6c65b':'#dfe6ee';ax.fill();ax.lineWidth=2;ax.strokeStyle='#1f2422';ax.stroke();ac.setAttribute('aria-valuenow',hour.toFixed(1));ac.setAttribute('aria-valuetext',`${Math.floor(hour)} o’clock`)}
const setHour=e=>{const b=ac.getBoundingClientRect(),a=clamp((e.clientX-b.left-b.width*.08)/(b.width*.84));hour=(hour>=6&&hour<18||sunDrag=='d')?6+a*11.98:(18+a*11.98)%24};
ac.addEventListener('pointerdown',e=>{e.stopPropagation();ac.setPointerCapture(e.pointerId);sunDrag=hour>=6&&hour<18?'d':'n';setHour(e)});ac.addEventListener('pointermove',e=>{if(sunDrag)setHour(e)});for(const q of['pointerup','pointercancel'])ac.addEventListener(q,()=>sunDrag=false);
ac.addEventListener('keydown',e=>{const d={ArrowRight:.5,ArrowUp:.5,ArrowLeft:-.5,ArrowDown:-.5}[e.key];if(d){hour=(hour+d+24)%24;e.preventDefault();e.stopPropagation()}});

/* ---------- hands ---------- */
const stage=$('stage');let drag=null,holding=false,scrollAt=0;
const fit=()=>{const w=stage.clientWidth,h=stage.clientHeight,r=Math.min(devicePixelRatio||1,w<700?1.5:1.4)*quality;R.setPixelRatio(r);R.setSize(w,h,false);canvas.style.width=w+'px';canvas.style.height=h+'px';const W=Math.round(w*r),H=Math.round(h*r);RT.setSize(W,H);post.uniforms.px.value.set(1/W,1/H).multiplyScalar(Math.max(1,H/760));cam.aspect=w/h;cam.fov=w<h?74:58;cam.updateProjectionMatrix()};
const unit=()=>innerHeight*1.15,len=$('len'),size=()=>{const k=target;len.style.height=END*unit()+innerHeight+'px';fit();return k};
addEventListener('resize',()=>{const k=size();if(!mode)scrollTo(0,k*unit())});
addEventListener('scroll',()=>{if(!mode){target=clamp(scrollY/unit(),0,END);scrollAt=performance.now()}},{passive:true});
stage.addEventListener('pointerdown',e=>{if(e.target.closest('button,#arc'))return;drag={x:e.clientX,y:e.clientY,a:look.y,p:look.p,far:0};stage.classList.add('held')});
addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.far=Math.max(drag.far,Math.hypot(dx,dy));look.y=drag.a-dx*.0042;look.p=clamp(drag.p+(e.pointerType=='touch'&&!mode?0:dy*.0032),-.8,.9)});
const ray=new THREE.Raycaster;
const drop=e=>{if(drag&&mode&&drag.far<7&&e.type=='pointerup'){ray.setFromCamera({x:e.clientX/stage.clientWidth*2-1,y:1-e.clientY/stage.clientHeight*2},cam);const d=ray.ray.direction,o=ray.ray.origin,fy=room?room.y+FLOOR:mode==1906?BW:1.6;if(d.y<-.02){const k=Math.min((o.y-fy)/-d.y,45);goal={x:o.x+d.x*k,s:-(o.z+d.z*k)}}}drag=null;stage.classList.remove('held')};
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
const KEY={ArrowUp:['f',1],w:['f',1],ArrowDown:['f',-1],s:['f',-1],d:['r',1],a:['r',-1]};
addEventListener('keydown',e=>{if(!mode||e.target.closest('button,#arc,dialog'))return;if(e.key=='ArrowLeft')look.y-=.09;else if(e.key=='ArrowRight')look.y+=.09;else if(KEY[e.key])keys[KEY[e.key][0]]=KEY[e.key][1];else if(e.key=='Escape')room?door():leave();else return;e.preventDefault()});addEventListener('keyup',e=>{if(KEY[e.key])keys[KEY[e.key][0]]=0});
const hb=$('hold');hb.addEventListener('pointerdown',e=>{holding=true;hb.setPointerCapture(e.pointerId)});for(const q of['pointerup','pointercancel','blur'])hb.addEventListener(q,()=>holding=false);hb.addEventListener('contextmenu',e=>e.preventDefault());hb.addEventListener('keydown',e=>{if(e.key==' '||e.key=='Enter'){holding=true;e.preventDefault()}});hb.addEventListener('keyup',()=>holding=false);
function enter(y){mode=y;const D=DAY[y];hour=10;goal=null;keys={};me={x:D.at[0],s:D.at[1],yaw:D.at[2],t:tm};look.y=look.p=0;document.body.classList.add('stay');document.documentElement.style.overflow='hidden';for(const w of D.who)w.g.visible=true;last=-9;arcKey='';shown.low=null;$('out').focus({preventScroll:true})}
function leave(){if(!mode)return;outRoom();const D=DAY[mode];for(const w of D.who)w.g.visible=false;mode=0;look.y=look.p=0;document.body.classList.remove('stay');document.documentElement.style.overflow='';last=-9;scrollTo(0,T*unit());target=T}
let doorBusy=0;function door(){if(doorBusy||!mode)return;doorBusy=1;$('dip').style.opacity=1;setTimeout(()=>{if(mode)room?outRoom():goRoom(mode);requestAnimationFrame(()=>{$('dip').style.opacity=0;doorBusy=0})},still?0:470)}
$('in').onclick=door;
$('stay').onclick=()=>enter(T<5?1899:1906);$('out').onclick=leave;$('notes').onclick=()=>$('sheet').showModal();$('shut').onclick=()=>$('sheet').close();

/* ---------- sound, made from noise; starts only on a click ---------- */
let A=null;const G={};
$('sound').onclick=()=>{if(!A){A=new(window.AudioContext||webkitAudioContext);const n=A.sampleRate*3,b=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0);let z=0;for(let i=0;i<n;i++){z=z*.96+(Math.random()*2-1)*.04;d[i]=(Math.random()*2-1)*.35+z*3.2}
    const ch=(k,type,f,q,rate=1)=>{const s=A.createBufferSource();s.buffer=b;s.loop=true;s.playbackRate.value=rate;const F=A.createBiquadFilter();F.type=type;F.frequency.value=f;F.Q.value=q;const g=A.createGain();g.gain.value=0;s.connect(F).connect(g).connect(A.destination);s.start(0,Math.random()*2);G[k]={g:g.gain,f:F.frequency}};
    ch('surf','lowpass',650,.4);ch('wind','bandpass',380,2.2);ch('water','lowpass',300,.5,.7);ch('pipe','lowpass',950,.3,1.3);ch('town','lowpass',170,.4,.6);A.on=true}
  else{A.on=!A.on;A.on?A.resume():A.suspend()}$('sound').textContent='Sound: '+(A.on?'on':'off')};
let tick=0;function blip(f0,f1,d,v,type='sine'){const o=A.createOscillator(),g=A.createGain(),n=A.currentTime;o.type=type;o.frequency.setValueAtTime(f0,n);o.frequency.exponentialRampToValueAtTime(f1,n+d);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.02);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g).connect(A.destination);o.start(n);o.stop(n+d)}
function sound(t,st){if(!A||!A.on)return;const n=A.currentTime,set=(k,v,f)=>{G[k].g.setTargetAtTime(v,n,.35);if(f)G[k].f.setTargetAtTime(f,n,.4)},s=-cam.position.z,under=post.uniforms.top.value>cam.position.y?.25:room?.42:1,walled=ss(8,8.9,t)*(1-ss(15.5,17.5,t));
  set('surf',(.05+.11*ss(40,320,s))*(.65+.35*Math.sin(tm*.55))*under*(1-.6*walled),lerp(700,170,walled));set('wind',(.02+.34*st)*under,330+160*Math.sin(tm*.43)+90*Math.sin(tm*1.1));set('water',.34*st);const pm=t>12.2&&t<14.8&&!(mode==1906&&(hour<6||hour>20));set('pipe',(pm?.22:0)*under,under<1?240:950);set('town',t>19.7&&t<SWAP?.16:0);
  tick-=1/60;if(room&&mode==1899){if(tick<0){tick=1;blip(1700,900,.03,.03,'square')}return}if(tick<0){tick=.7+Math.random()*2.4;if(t>9.9&&t<11.8){tick=.42;blip(900,500,.05,.05,'square')}else if(st<.2&&!(t>10&&t<15)&&under==1&&!(mode&&(hour<6||hour>20))){const f=1150+Math.random()*350;blip(f,f*.72,.28,.018,'triangle');if(Math.random()<.6)setTimeout(()=>A.on&&blip(f*1.05,f*.7,.24,.014,'triangle'),300)}}}

/* ---------- go ---------- */
let prev=0,slow=0,frames=0;
function loop(n){const dt=Math.min(.05,(n-prev)/1000||.016);const real=n-prev;prev=n;
  if(!mode){const d=target-T;T+=still?d:d*(1-Math.exp(-dt*4.2));if(Math.abs(d)<1e-4)T=target;if(!drag&&n-scrollAt<250){look.y*=Math.exp(-dt*2.4);look.p*=Math.exp(-dt*2.4)}}
  if(!document.hidden)draw(dt);
  if(++frames>40&&real<400){slow+=real>30?1:-.5;slow=Math.max(0,slow);if(slow>45&&quality>.5){quality*=.82;slow=0;fit();if(quality<.7){sun.shadow.mapSize.set(1024,1024);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}}}
  requestAnimationFrame(loop)}
history.scrollRestoration='manual';size();
window.walk={set(t,o={}){T=target=t;if(o.mode!=null){mode=0;if(o.mode)enter(o.mode)}if(o.hour!=null)hour=o.hour;if(o.room){goRoom(mode);if(o.at){[me.x,me.s]=toWorld(room,o.at[0],o.at[1]);me.yaw=Math.PI/2+o.at[2]+Math.PI;look.p=o.at[3]||0}}holding=!!o.hold;held=holding?1:0;last=-9;scrollTo(0,t*unit())},draw,get T(){return T},R};
requestAnimationFrame(()=>{draw(.016);$('wait').remove();if(!new URLSearchParams(location.search).has('test'))requestAnimationFrame(loop)});
}
