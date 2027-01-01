/* Kolmanskop walk, part 2: the land. Sand heights, the ground, the sky, far hills and blowing sand.
   The height of the sand is worked out the same way here and in the shader, so feet and eyes rest on it. */
'use strict';

/* ---------- where the buildings stand: [x from, x to, s from, s to] ---------- */
const LOT = {
  house: [-20, -8.4, 24, 46], ice: [-21, -7.8, 56, 72], shops: [-17.5, -7.8, 82, 99], tower: [-20, -9, 109, 123], veranda: [-20.5, -9.4, 134, 149], row: [-16, -8.8, 161, 195],
  store: [7.8, 18, 26, 41], cube: [9, 20, 52, 66], bakery: [7.8, 17, 77, 92], hall: [7.8, 24, 102, 132], villa: [9.4, 20.5, 143, 158], doctor: [9, 20, 167, 181],
  gable: [2.4, 13, 209.5, 223], wing: [-42, 2.4, 214, 223]
};
const WARD_Y = 1.8, HOUSE_FLOOR = .95;          /* floors above the street */
const TEX = { x0: -64, x1: 64, s0: -32, s1: 256, w: 256, h: 512 };

/* ---------- broad shape of the land ---------- */
const streetY = s => 6.2 * ss(-6, 236, s);
function wide(x, s) {
  const ax = Math.abs(x), far = Math.min(1, ss(26, 130, ax) + ss(14, 90, -s) + ss(232, 330, s));
  const flat = 1 - (1 - ss(4, 22, Math.abs(s))) * .97, yard = ss(40, 52, x) * (1 - ss(96, 112, x)) * ss(80, 92, s) * (1 - ss(150, 165, s));
  const u = x * .017 + s * .0085 + .9 * Math.sin(s * .016 + x * .005), r = 1 - Math.abs(Math.sin(u));
  return streetY(s) + 15 * ss(238, 460, s) - 2.2 * ss(14, 130, -s) + far * flat * (1 - .9 * yard) * (6.5 * r * r + 1.1 * Math.sin(x * .047 + s * .029) - 1.6);
}
const WIDE_GLSL = `
float streetY(float s){return 6.2*smoothstep(-6.,236.,s);}
float wide(float x,float s){float ax=abs(x),far=min(1.,smoothstep(26.,130.,ax)+smoothstep(14.,90.,-s)+smoothstep(232.,330.,s));
 float flat_=1.-(1.-smoothstep(4.,22.,abs(s)))*.97,yard=smoothstep(40.,52.,x)*(1.-smoothstep(96.,112.,x))*smoothstep(80.,92.,s)*(1.-smoothstep(150.,165.,s));
 float u=x*.017+s*.0085+.9*sin(s*.016+x*.005),r=1.-abs(sin(u));
 return streetY(s)+15.*smoothstep(238.,460.,s)-2.2*smoothstep(14.,130.,-s)+far*flat_*(1.-.9*yard)*(6.5*r*r+1.1*sin(x*.047+s*.029)-1.6);}
`;

/* ---------- small shapes, worked out once into a picture of heights ----------
   red: the bare valley, green: the levelled street, blue: the sand of today, alpha: sand on the railway */
const noise2 = (() => { const h = (x, y) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
  return (x, y) => { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); return lerp(lerp(h(i, j), h(i + 1, j), f), lerp(h(i, j + 1), h(i + 1, j + 1), f), g); }; })();
const fbm2 = (x, y) => noise2(x, y) * .55 + noise2(x * 2.1 + 3.7, y * 2.1) * .3 + noise2(x * 4.3, y * 4.3 + 9.2) * .15;
const DRIFT = { house: [1.35, 1.3], ice: [1.5, .9], shops: [1.5, .9], tower: [1.2, .8], veranda: [.9, .5], row: [2.1, 1.2], store: [1.9, 1.2], cube: [1.2, .8], bakery: [1.7, 1.1], hall: [1.3, .8], villa: [1, .6], doctor: [1.2, .7], gable: [1.0, .6], wing: [1.5, .7] };
function buryAt(x, s) {
  /* long low waves across the street, and a bank against every wall: tall and long behind it, short in front */
  let y = .30 + .62 * fbm2(x * .085 + 5, s * .06) * (1 - .25 * (1 - ss(2, 6, Math.abs(x)))) + .07 * Math.sin(s * .9 + 1.8 * noise2(x * .3, s * .2) + x * .25);
  y *= ss(6, 24, s) * (1 - ss(42, 60, Math.abs(x)));
  for (const k in DRIFT) { const [a, b, c, d] = LOT[k], [H, W] = DRIFT[k];
    const dx = Math.max(a - x, 0, x - b), ds = Math.max(c - s, 0, s - d), q = Math.hypot(dx, ds); if (q > 26) continue;
    const lee = s > d ? 1 : 0, wall = (.72 + .5 * fbm2(x * .21 + H * 9, s * .19));
    const h = lee ? H * wall * Math.exp(-ds / 8.5) * (1 - ss(1, 9, dx)) : W * wall * Math.exp(-q / 3.1);
    y = Math.max(y, h * .8) + h * .2; }
  /* the sand house: a long ramp at its south end that runs in at the window */
  const r = ss(-26, -17, x) * (1 - ss(-7.5, -2, x)) * ss(2, 21, s) * (1 - ss(23.5, 30, s)); y = Math.max(y, 2.05 * r * (.97 + .05 * Math.sin(x * 1.3)));
  /* at its door the sand comes up the steps; at the hospital it leaves the upper steps free */
  const g = (1 - ss(1.2, 4.2, Math.abs(s - 42.6))) * ss(-9.5, -8, x) * (1 - ss(-6.6, -1.2, x)); y = lerp(y, 1.02, g * .9);
  return y;
}
const HG = new Float32Array(TEX.w * TEX.h * 4);
function bakeLand() {
  const half = new Uint16Array(HG.length);
  for (let j = 0; j < TEX.h; j++) for (let i = 0; i < TEX.w; i++) {
    const x = lerp(TEX.x0, TEX.x1, i / (TEX.w - 1)), s = lerp(TEX.s0, TEX.s1, j / (TEX.h - 1)), k = (j * TEX.w + i) * 4, ax = Math.abs(x);
    const edge = (1 - ss(46, 62, ax)) * ss(-31, -20, s) * (1 - ss(244, 255, s)), rail = ss(1.6, 5, Math.abs(s));
    HG[k] = edge * rail * (.95 * fbm2(x * .07, s * .075) + .25 * Math.sin(s * .31 + 2 * noise2(x * .1, s * .1)) - .25);
    HG[k + 1] = edge * rail * (ss(5.6, 9, ax) * (.28 * fbm2(x * .13, s * .13) - .04)) - .035 * (1 - ss(4.6, 5.4, ax)) * ss(18, 24, s);
    HG[k + 2] = edge * Math.max(0, buryAt(x, s));
    const d = Math.abs(s), lump = fbm2(x * .19 + 40, s * .35 + 7);
    HG[k + 3] = ss(-31, -24, s) * (1 - ss(9, 17, d)) * (1 - ss(54, 62, ax)) * clamp(.02 + .62 * ss(.36, .68, lump) * (.6 + .4 * Math.cos(s * .5)), 0, 1);
  }
  for (let i = 0; i < HG.length; i++) half[i] = THREE.DataUtils.toHalfFloat(HG[i]);
  const t = new THREE.DataTexture(half, TEX.w, TEX.h, THREE.RGBAFormat, THREE.HalfFloatType);
  t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; U.Hmap.value = t;
}
const layer = [0, 0, 0, 0];
function layers(x, s) {
  const u = clamp((x - TEX.x0) / (TEX.x1 - TEX.x0)) * (TEX.w - 1), v = clamp((s - TEX.s0) / (TEX.s1 - TEX.s0)) * (TEX.h - 1), i = Math.min(TEX.w - 2, Math.floor(u)), j = Math.min(TEX.h - 2, Math.floor(v)), f = u - i, g = v - j, k = (j * TEX.w + i) * 4, r = TEX.w * 4;
  for (let c = 0; c < 4; c++) layer[c] = lerp(lerp(HG[k + c], HG[k + 4 + c], f), lerp(HG[k + r + c], HG[k + r + 4 + c], f), g); return layer;
}
/* height of the ground now */
function ground(x, s) {
  const l = layers(x, s), d = U.Dig.value, q = ((x - d.x) * (x - d.x) + (s - d.y) * (s - d.y)) / (d.w * d.w);
  return wide(x, s) + lerp(l[0], l[1], U.Built.value) + l[2] * U.Bury.value + l[3] * U.RailSand.value - d.z * Math.exp(-q);
}
const HEIGHT_GLSL = `
uniform sampler2D uHmap;uniform float uBuilt,uBury,uRailSand,uSoft,uSweep;uniform vec4 uDig;
${WIDE_GLSL}
vec4 lay(float x,float s){vec2 u=clamp(vec2((x-(${TEX.x0}.))/${TEX.x1 - TEX.x0}.,(s-(${TEX.s0}.))/${TEX.s1 - TEX.s0}.),0.,1.);return texture2D(uHmap,(u*vec2(${TEX.w - 1}.,${TEX.h - 1}.)+.5)/vec2(${TEX.w}.,${TEX.h}.));}
float softAt(float x,float s){return uSoft*(1.-smoothstep(5.1,5.5,abs(x)))*smoothstep(18.,24.,s)*(1.-smoothstep(207.,209.,s))*smoothstep(uSweep-.3,uSweep+.3,s+.3*sin(x*1.9)+.15*sin(x*5.3));}
float land(float x,float s){vec4 l=lay(x,s);vec2 q=(vec2(x,s)-uDig.xy)/uDig.w;
 return wide(x,s)+mix(l.r,l.g,uBuilt)+l.b*uBury+l.a*uRailSand-uDig.z*exp(-dot(q,q))+softAt(x,s)*.055;}
`;

/* ---------- the ground ---------- */
const PRINT_GLSL = `
/* footprints along a path: x of the path is given, prints fall left and right of it */
float step_(vec2 p,float cx,float gap,float side,float len,float wid){float i=floor(p.y/gap);float d=0.;
 for(int a=0;a<=1;a++){float j=i+float(a);float sd=mod(j,2.)*2.-1.;vec2 q=p-vec2(cx+sd*side+(h1(vec2(j,3.))-.5)*.06,(j+.0)*gap+(h1(vec2(j,7.))-.5)*.1);q/=vec2(wid,len);float e=length(q);d=max(d,smoothstep(1.1,.75,e));d-=.45*smoothstep(.35,.0,abs(e-1.25))*step(d,.01);}return d;}
float paw(vec2 p,float cx,float gap){float i=floor(p.y/gap+.5);float sd=mod(i,2.)*2.-1.;vec2 q=p-vec2(cx+sd*.09,i*gap);float d=smoothstep(.05,.035,length(q*vec2(1.,1.25)));
 for(int a=0;a<4;a++){float t=(float(a)-1.5)*.62;d=max(d,smoothstep(.021,.013,length(q-vec2(sin(t)*.066,cos(t)*.072))));}return d;}
`;
function makeGround() {
  const xs = [], sv = [];
  for (let x = -760; x <= 760;) { xs.push(x); const a = Math.abs(x); x += a < 24 ? .75 : a < 48 ? 1.5 : a < 110 ? 5 : a < 260 ? 15 : 50; }
  for (let s = -620; s <= 760;) { sv.push(s); s += s < -220 ? 50 : s < -60 ? 16 : s < -14 ? 3 : s < 50 ? .75 : s < 232 ? 1 : s < 300 ? 5 : s < 460 ? 16 : 50; }
  const p = [], id = [], W = xs.length;
  for (const s of sv) for (const x of xs) p.push(x, 0, -s);
  for (let j = 0; j < sv.length - 1; j++) for (let i = 0; i < W - 1; i++) { const a = j * W + i, b = a + 1, c = a + W, d = c + 1; id.push(a, b, d, a, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(p.map((_, i) => i % 3 == 1 ? 1 : 0), 3)); g.setIndex(id);
  const m = new THREE.MeshLambertMaterial();
  m.onBeforeCompile = sh => {
    shareAll(sh);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\n${GLSL}${HEIGHT_GLSL}varying vec3 vW;`)
      .replace('#include <beginnormal_vertex>', `float s_=-position.z,x_=position.x,e_=max(.5,min(6.,length(position.xz-cameraPosition.xz)*.03));float y_=land(x_,s_);
        vec3 objectNormal=normalize(vec3(y_-land(x_+e_,s_),e_,-(y_-land(x_,s_+e_))));`)
      .replace('#include <begin_vertex>', 'vec3 transformed=vec3(x_,y_,position.z);vW=transformed;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\n${GLSL}${SAND_GLSL}${HEIGHT_GLSL}${PRINT_GLSL}varying vec3 vW;
        uniform vec4 uCut[4];uniform vec3 uHor,uSunC,uSunD;uniform float uWind,uLight,uLamp,uLampS,uPrints;vec3 bump_;`)
      .replace('#include <color_fragment>', `float x=vW.x,s=-vW.z,ax=abs(x);
        for(int i=0;i<4;i++)if(x>uCut[i].x&&x<uCut[i].y&&s>uCut[i].z&&s<uCut[i].w)discard;
        float dist_=length(vViewPosition),near_=clamp(1.-dist_/34.,0.,1.),close_=clamp(1.-dist_/11.,0.,1.);vec4 l=lay(x,s);vec2 p=vec2(x,s);
        float deep=l.b*uBury,street=uBuilt*(1.-smoothstep(5.1,5.5,ax))*smoothstep(18.,25.,s)*(1.-smoothstep(206.,209.,s));
        float soft=softAt(x,s),cover=clamp(soft*1.1+smoothstep(.0,.07,deep)+(1.-street),0.,1.),hard=1.-cover;
        float r=ripple(p*1.6);vec3 c=sandColour(p,close_,r*near_);
        /* stony ground of the valley, blown clear of sand */
        float st=smoothstep(.50,.64,fbm(p*.045+20.))*(1.-smoothstep(.1,.5,deep))*smoothstep(7.,14.,ax+abs(s)*.0+(1.-uBuilt)*3.);
        float sc=fbm(p*1.9);vec3 stone=mix(vec3(.36,.29,.21),vec3(.52,.43,.31),sc);stone*=mix(1.,.62+.7*vn(p*13.),near_*.7);
        float band=sin((x*.8+s*.35+1.5*vn(p*.4))*5.);stone=mix(stone,mix(vec3(.20,.20,.21),vec3(.50,.47,.42),smoothstep(-.2,.5,band)),smoothstep(.62,.72,fbm(p*.045+20.))*.8);
        c=mix(c,stone,st*.85);
        /* the swept street: packed gravel with wheel lines, and the fans left by brooms */
        vec3 h=mix(vec3(.40,.335,.255),vec3(.50,.425,.325),fbm(p*.7));h*=1.+(h1(floor(p*34.))-.5)*.35*close_;float ru=smoothstep(.34,.05,abs(abs(x-1.9)-.95))+smoothstep(.3,.05,abs(abs(x+2.3)-.7));h*=1.-.14*ru*(.6+.8*vn(p*.5));
        vec2 b=vec2(mod(x+6.,1.7)-.85,mod(s,1.1));float fan=sin(length(b-vec2(0.,-.5))*46.+vn(p*3.)*3.);h*=1.+.06*fan*near_*smoothstep(0.,.5,uBuilt)*(.4+.6*smoothstep(14.,0.,abs(s-uSweep)));
        h*=1.-.22*smoothstep(4.6,5.3,ax);c=mix(c,h,hard);
        /* sand snakes: thin streams of blown sand */
        vec2 w=vec2(p.x*.9-p.y*.35,p.y*.9+p.x*.35);float sn=vn(vec2(w.x*.55+.8*vn(w*.12),w.y*.07-uTime*.55))*vn(vec2(w.x*1.9,w.y*.16-uTime*1.3));
        c=mix(c,mix(vec3(.80,.63,.43),uHor,.35),smoothstep(.34,.62,sn)*uWind*.62);
        bump_=vec3(0.);float soft_=cover*(1.-.8*st);
        bump_+=vec3(ripple(p*1.6+vec2(.06,0.))-r,0.,-(ripple(p*1.6+vec2(0.,.06))-r))*1.15*near_*soft_*(1.-.35*uBuilt*(1.-uBury));
        float q=vn(p*.9),q2=vn(p*6.);bump_+=vec3(vn(p*.9+vec2(.2,0.))-q,0.,-(vn(p*.9+vec2(0.,.2))-q))*.65+vec3(vn(p*6.+vec2(.3,0.))-q2,0.,-(vn(p*6.+vec2(0.,.3))-q2))*(.25+.5*hard+st)*near_;
        /* visitors' feet */
        if(uPrints>.01&&dist_<22.){float d=step_(p,-3.2+1.6*sin(s*.09),.68,.12,.145,.055)+step_(p+vec2(0.,.3),1.5+1.9*sin(s*.06+2.),.72,.13,.15,.06)+step_(p.yx,-9.+.8*sin(x*.2),.68,.12,.14,.055)*step(-30.,x);d*=uPrints*smoothstep(.05,.2,deep);c*=1.-.30*max(d,0.)*(1.-dist_/22.);c*=1.-.12*min(d,0.);}
        diffuseColor.rgb=painted(c,p*1.5,.55);`)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=normalize(normal+(viewMatrix*vec4(bump_,0.)).xyz);')
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        if(uLamp>.01&&ax<40.){float i_=clamp(floor((s-${LAMP_0}.)/${LAMP_D}.+.5),0.,${LAMP_N - 1}.);for(int j=-1;j<=1;j++){float ls=${LAMP_0}.+${LAMP_D}.*(i_+float(j));if(ls>uLampS||ls<20.)continue;
          vec3 d=vec3(${(LAMP_X + .9).toFixed(2)},streetY(ls)+${LAMP_H.toFixed(2)},-ls)-vW;float L=dot(d,d);reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.62,.28)*uLamp*9.*(d.y/sqrt(L))/(3.+L);}}`);
  };
  const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true; mesh.frustumCulled = false; return mesh;
}

/* ---------- sky ---------- */
function makeSky() {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: {},
    vertexShader: 'varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader: `${GLSL}uniform vec3 uZen,uHor,uSunC,uSunD;uniform float uCloud,uLight,uStar,uFogD;varying vec3 vD;
    void main(){vec3 d=normalize(vD);float u=max(d.y,0.);vec3 c=mix(uHor,uZen,pow(smoothstep(0.,.7,u),.60));
     float sd=max(0.,dot(d,uSunD)),hz=clamp(uFogD*55.,0.,1.);c+=uSunC*(pow(sd,900.)*4.*(1.-hz*.7)+pow(sd,40.)*.16+pow(sd,7.)*.10);
     vec2 p=d.xz/(u+.20);vec2 mv=vec2(uTime*.004,uTime*.0015);float f=fbm(p*vec2(.9,1.5)+mv)*.68+fbm(p*3.1-mv)*.32;
     float cl=smoothstep(.78-uCloud*.42,.95-uCloud*.25,f)*smoothstep(.02,.16,u);float li=smoothstep(.3,.75,fbm(p*1.1+mv+uSunD.xz*.16)*.9);
     vec3 cc=mix(mix(uHor,uSunC,.35)*1.1,mix(uZen,uHor,.5)*.86,li);c=mix(c,cc,cl*.75);
     c=mix(c,uHor,hz*smoothstep(.55,.0,u)*.9);
     if(uStar>.01){vec2 q=vec2(atan(d.x,-d.z)*62.,d.y*80.);vec2 i=floor(q);float n=h1(i);c+=vec3(.9,.92,1.)*step(.955,n)*smoothstep(.17,.02,length(fract(q)-h2(i)*.7-.15))*uStar*smoothstep(.05,.3,u)*(.12+1.1*pow(h1(i+5.),3.));}
     vec3 b=dab(vec2(atan(d.x,-d.z)*6.,d.y*11.)),b2=dab(vec2(atan(d.x,-d.z)*17.,d.y*26.));c*=1.+(b.x-.5)*.03+(b2.x-.5)*.03;c+=c*vec3(.025,.0,-.025)*(b.y-.5);gl_FragColor=vec4(c,1.);}` });
  shareAll(m); const k = new THREE.Mesh(new THREE.SphereGeometry(900, 40, 24), m); k.frustumCulled = false; k.renderOrder = -2; return k;
}
/* low blue hills all round, far away */
function makeHills() {
  const P = []; const n = 220;
  for (const [R, H, base, sd] of [[860, 52, -8, 3], [800, 24, -10, 11]]) for (let i = 0; i < n; i++) { const h = k => { const a = k / n * TAU; return base + H * Math.pow(fbm2(Math.cos(a) * 5 + sd + 20, Math.sin(a) * 5 + sd + 20), 1.6) * (1 + .5 * noise2(Math.cos(a) * 22 + 30, Math.sin(a) * 22 + 30)); }, at = (k, y) => { const a = k / n * TAU; return [Math.sin(a) * R, y, -Math.cos(a) * R - 100]; };
    const A = at(i, -30), B = at(i + 1, -30), C0 = at(i + 1, h(i + 1)), D = at(i, h(i)); P.push(...A, ...B, ...C0, ...A, ...C0, ...D); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: {}, vertexShader: 'varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
    fragmentShader: `${GLSL}uniform vec3 uHor,uSunC;uniform float uLight,uFogD;varying vec3 w;void main(){float a=atan(w.x,-w.z-100.);vec3 c=mix(vec3(.17,.175,.25),vec3(.36,.29,.25),fbm(vec2(a*60.,w.y*.16)))*uLight;c*=.9+.3*dab(vec2(a*40.,w.y*.2)).x;
     gl_FragColor=vec4(mix(c,uHor,clamp(.36+uFogD*75.-w.y*.002,0.,1.)),1.);}` });
  shareAll(m); const k = new THREE.Mesh(g, m); k.frustumCulled = false; return k;
}
/* sand in the air */
function makeDust() {
  const n = 1400, r = rng(77), p = []; for (let i = 0; i < n; i++) p.push(r() * 44 - 22, r(), r() * 44 - 22);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { o: { value: new THREE.Vector3() }, a: { value: 0 } },
    vertexShader: `uniform float uTime;uniform vec3 o;varying float f;void main(){vec3 p=position;float h=p.y;p.x=mod(p.x+uTime*(2.2+h*3.)-o.x,44.)-22.;p.z=mod(p.z-uTime*(4.5+h*5.)-o.z,44.)-22.;p.y=-1.6+h*h*4.2+.2*sin(uTime*2.+p.x*3.);
      vec4 v=viewMatrix*vec4(p+o,1.);f=(1.-h*.7)*smoothstep(22.,9.,length(p.xz));gl_PointSize=clamp((26.+50.*fract(h*37.))/-v.z,1.,9.);gl_Position=projectionMatrix*v;}`,
    fragmentShader: 'uniform vec3 uHor;uniform float a,uLight;varying float f;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(mix(vec3(.74,.56,.36),uHor,.4)*uLight,a*f*.55*smoothstep(.5,.1,d));}' });
  shareAll(m); const q = new THREE.Points(g, m); q.frustumCulled = false; q.renderOrder = 5; return q;
}
