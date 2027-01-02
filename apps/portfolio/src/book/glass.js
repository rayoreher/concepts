// What the orbs look like: the glass that breaks, the sigils that crack, the words below. It is given places and numbers, and decides nothing.
// One unit is half the height of the screen; the middle of the screen is 0,0.
import { seeded, between } from '../engine/values.js'
import { drawSign } from '../engine/sign.js'
import { drawRune, runeOf, ownSigil } from './runes.js'
import { type } from './type.js'
import * as L from './light.js'
export const FAR = 3.5
const PASS = `varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`
const ORB = {
  vertex: `attribute vec3 mid;attribute vec2 piece;uniform float uBreak,uTime,uHot;varying vec3 vN,vV,vO;varying float vEdge,vRnd;
mat3 turn(vec3 a,float t){float c=cos(t),s=sin(t),o=1.-c;return mat3(o*a.x*a.x+c,o*a.x*a.y-a.z*s,o*a.z*a.x+a.y*s,o*a.x*a.y+a.z*s,o*a.y*a.y+c,o*a.y*a.z-a.x*s,o*a.z*a.x-a.y*s,o*a.y*a.z+a.x*s,o*a.z*a.z+c);}
void main(){float b=clamp(uBreak*1.25-piece.y*.25,0.,1.),e=1.-pow(1.-b,3.);mat3 m=turn(normalize(mid.yzx+.3),e*(2.+5.*piece.y));vec3 p=(position-mid)*(1.-b*b)+.0;p=m*p+mid*(1.+uHot*.035*(.4+piece.y)+e*(.9+1.3*piece.y));p.y-=b*b*.5;
vO=position;vN=normalize(normalMatrix*(m*position));vec4 v=modelViewMatrix*vec4(p,1.);vV=normalize(-v.xyz);vEdge=piece.x;vRnd=piece.y;gl_Position=projectionMatrix*v;}`,
  fragment: L.NOISE + `uniform vec3 uTint;uniform float uBreak,uTime,uHot,uShow,uSeed;varying vec3 vN,vV,vO;varying float vEdge,vRnd;
void main(){float f=1.-abs(dot(normalize(vN),vV));float rim=pow(f,2.6);float n=fbm(vO.xy*2.3+vec2(uTime*.07+uSeed,vO.z*2.-uTime*.05));
float crack=smoothstep(.022,0.,vEdge)*(pow(uHot,1.6)*(.3+.9*ns(vO.xy*4.+uTime*1.3))+uBreak*2.)+smoothstep(.1,0.,vEdge)*.16*pow(uHot,2.);float band=smoothstep(.035,.0,abs(abs(vO.y)-.34))*.12+smoothstep(.012,0.,abs(vO.y))*.25*step(.35,fract(atan(vO.x,vO.z)*3.82));
float face=step(0.,dot(normalize(vN),vV));if(face<.5)rim*=.25;vec3 c=uTint*(pow(f,3.4)*(.75+uHot*.5)*mix(.3,1.,face)+pow(n,3.)*.3*(.4+uHot)+crack*1.5+band*(1.-uBreak));vec3 l=normalize(vec3(-.5,.75,.55));c+=vec3(1.,.9,.75)*pow(max(0.,dot(normalize(vN),l)),60.)*.9;
float a=(.22+.2*rim)*(1.-uBreak);float s=uShow*(1.-uBreak*uBreak);gl_FragColor=vec4(c*s+vec3(.004,.01,.013)*a*s,a*s);}`
}
const SIGIL = {
  vertex: PASS,
  fragment: L.NOISE + `uniform sampler2D uMap,uAgain,uCover;uniform vec3 uTint;uniform vec2 uFocus,uSize;uniform float uTime,uShow,uNear,uCrack,uKick,uGo,uHas,uSeed;varying vec2 vP;
vec2 h22(vec2 p){return vec2(h2(p),h2(p+17.3));}mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
vec3 tex(sampler2D m,vec2 q){vec2 u=.5+q*.474;return texture2D(m,u).rgb+textureLod(m,u,3.2).rgb*.55;}
void main(){vec2 p=vP*1.3;
// pieces
vec2 g=p*2.3+uSeed*9.,ig=floor(g),fg=fract(g);float d1=9.,d2=9.;vec2 id=vec2(0.),mc=vec2(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y)),c=o+.15+.7*h22(ig+o)-fg;float d=dot(c,c);if(d<d1){d2=d1;d1=d;id=ig+o;mc=c;}else if(d<d2)d2=d;}
float e=(sqrt(d2)-sqrt(d1))/2.3;vec2 r2=h22(id+3.)-.5;vec2 mid=p+mc/2.3;float open=uCrack*(1.+uKick*1.6);vec2 q=mid+rot(r2.x*.5*open)*(p-mid)-normalize(mid+1e-3)*.05*open-r2*.05*open;
float r=length(q),a=atan(q.y,q.x);float gap=smoothstep(.028*open,.0,e)*step(.01,uCrack);
// rings and sigil
float seg=floor(fract(a/6.28318+.5)*9.);float t=uTime*.12*(uSeed>.5?1.:-1.);float jump=uKick*(h2(vec2(seg,2.))-.5)*3.;vec3 still=tex(uMap,q),ring=tex(uMap,rot(t+jump)*q),again=tex(uAgain,rot(-uTime*.16-jump)*q);
float outer=step(.74,r);float sweep=smoothstep(0.,.12,uNear*1.15-fract(a/6.28318+.25+uSeed));float words=mix(mix(ring.g,ring.b,sweep),again.r,smoothstep(.25,.9,uCrack));float line=still.r+words*outer*(.55+.45*uNear);
float R=length(p);float body=smoothstep(.985,.96,R);
// the picture waits behind
float ia=uSize.x/uSize.y;vec2 hf=ia>1.?vec2(.5/ia,.5):vec2(.5,.5*ia);vec3 pic=texture2D(uCover,clamp(uFocus,hf,1.-hf)+p/.72*hf*(1.-.1*uGo)).rgb*uHas;float inside=smoothstep(.735,.715,R);
float seen=inside*max(max(.13*uNear,uCrack*(.34+.66*gap)),smoothstep(0.,.5,uGo));
vec3 c=vec3(.006,.013,.017)*body+pic*seen+uTint*line*(.5+.75*uNear+uCrack*.5+uKick*2.)*(1.-smoothstep(.0,.6,uGo))*(1.-gap*.8);
c+=uTint*gap*body*(.9+2.2*uKick)*(.5+.5*ns(vec2(e*30.,uTime*3.)))*(1.-uGo);c+=uTint*smoothstep(.12,0.,abs(R-.99-uKick*.25))*(.1+.35*uNear+uKick);
float al=body*(.72+.28*max(uCrack,uGo));float s=uShow;gl_FragColor=vec4(c*s,al*s);}`
}
const DARK = { vertex: `void main(){gl_Position=vec4(position.xy*2.,0.,1.);}`, fragment: `uniform float uShow;void main(){gl_FragColor=vec4(0.,0.,0.,uShow);}` }

export function glass(T, works, { U, glow, sheetOf, cover, around, FONT }) {
  const S = new T.Scene(), C = new T.PerspectiveCamera(2 * Math.atan(1 / FAR) * 180 / Math.PI, 1, .1, 30), N = (k, v) => ({ [k]: { value: v } }); C.position.z = FAR
  const own = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, { value: v }])), put = (to, g, m) => { const q = new T.Mesh(g, m); q.frustumCulled = false; to.add(q); return q }
  const dark = put(S, new T.PlaneGeometry(1, 1), glow(DARK, own({ uShow: 0 }))); dark.renderOrder = -99
  // one ball in pieces, for all the orbs
  const ball = (() => { const g = new T.IcosahedronGeometry(1, 17).toNonIndexed(), p = g.attributes.position, n = p.count, rnd = seeded(31), seeds = Array.from({ length: 46 }, () => { const z = rnd() * 2 - 1, a = rnd() * 6.283, r = Math.sqrt(1 - z * z); return [new T.Vector3(Math.cos(a) * r, Math.sin(a) * r, z), rnd()] }), mid = new Float32Array(n * 3), piece = new Float32Array(n * 2), v = new T.Vector3(), c = new T.Vector3()
    for (let i = 0; i < n; i += 3) { c.set(0, 0, 0); for (let j = 0; j < 3; j++) c.add(v.fromBufferAttribute(p, i + j)); c.normalize(); let best = seeds[0]; for (const s of seeds) if (c.distanceToSquared(s[0]) < c.distanceToSquared(best[0])) best = s
      for (let j = 0; j < 3; j++) { v.fromBufferAttribute(p, i + j); let near = 9; const d = v.distanceTo(best[0]); for (const s of seeds) if (s !== best) near = Math.min(near, v.distanceTo(s[0])); mid.set(best[0].toArray(), (i + j) * 3); piece.set([Math.max(0, near - d), best[1]], (i + j) * 2) } }
    g.setAttribute('mid', new T.BufferAttribute(mid, 3)); g.setAttribute('piece', new T.BufferAttribute(piece, 2)); return g })()
  const metal = new T.MeshStandardMaterial({ color: '#e0a862', metalness: .9, roughness: .3, envMap: around, envMapIntensity: 1.7, transparent: true, depthTest: false, depthWrite: false }), hoops = [[1.09, .022], [1.2, .009], [1.14, .014]].map(([r, w]) => new T.TorusGeometry(r, w, 8, 90))
  // pictures of the signs: red the sigil and its rings, green the name in runes, blue the name in letters
  const P = 768, M = P / 2, SCALE = P * .474, sign = f => { const c = document.createElement('canvas'); c.width = c.height = P; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, P, P); g.globalCompositeOperation = 'lighter'; g.translate(M, M); g.lineCap = g.lineJoin = 'round'; f(g); const t = new T.CanvasTexture(c); t.anisotropy = 4; return t }
  const around1 = (g, text, colour, size) => { g.font = `${size}px ${FONT}`; g.fillStyle = colour; g.textAlign = 'center'; const unit = text + '  ·  ', wide = [...unit].map(c => g.measureText(c).width + size * .06), all = wide.reduce((a, b) => a + b, 0), R = SCALE * .815, times = Math.max(1, Math.round(2 * Math.PI * R / all)), k = 2 * Math.PI / (all * times); let a = -all * k / 2; for (let n = 0; n < times; n++) [...unit].forEach((c, i) => { a += wide[i] * k / 2; g.save(); g.rotate(a); g.fillText(c, 0, -R); g.restore(); a += wide[i] * k / 2 }) }
  const picture = w => sign(g => { g.strokeStyle = g.fillStyle = '#f00'; const ring = (r, w) => { g.lineWidth = w; g.beginPath(); g.arc(0, 0, r * SCALE, 0, 7); g.stroke() }; ring(.965, 4); ring(.765, 3); ring(.735, 1.5)
    for (let i = 0; i < 48; i++) { g.save(); g.rotate(i / 48 * 2 * Math.PI); g.lineWidth = i % 4 ? 1.5 : 4; g.beginPath(); g.moveTo(0, -.735 * SCALE); g.lineTo(0, -(i % 4 ? .715 : .69) * SCALE); g.stroke(); g.restore() }
    g.lineWidth = 11; const s = SCALE * .094; drawSign(g, w.sigil ?? ownSigil(w.title), -5 * s, -5 * s, s)
    g.strokeStyle = g.fillStyle = '#0f0'; g.lineWidth = 4; const name = [...w.title.replace(/[^a-z]/gi, '')].map(runeOf), n = 30; for (let i = 0; i < n; i++) { g.save(); g.rotate(i / n * 2 * Math.PI); drawRune(g, name[i % name.length], -11, -.93 * SCALE, 5.6); g.restore() }
    around1(g, w.title, '#00f', 50) })
  const again = sign(g => around1(g, 'again to enter', '#f00', 50))
  const blank = new T.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); blank.needsUpdate = true
  const mixed = of => { const c = new T.Color(0, 0, 0), q = new T.Color(); for (const i of of) c.add(q.set(works[i].light ?? '#ffd08a')); return c.multiplyScalar(1 / of.length) }
  let seals = null, orbs = new Map(), words = null, sheet = null
  const begin = () => { if (seals) return; sheet = sheetOf(); const plane = new T.PlaneGeometry(2, 2)
    seals = works.map((w, i) => { const f = (w.focus ?? '50% 50%').split(' ').map(parseFloat), m = put(S, plane, glow(SIGIL, { ...own({ uMap: picture(w), uAgain: again, uCover: blank, uTint: new T.Color(w.light ?? '#ffd08a'), uFocus: new T.Vector2(f[0] / 100, 1 - f[1] / 100), uSize: new T.Vector2(1, 1), uShow: 0, uNear: 0, uCrack: 0, uKick: 0, uGo: 0, uHas: 0, uSeed: (i * .618) % 1 }) })); return m }) }
  let fetched = false; const wake = () => { begin(); if (fetched) return; fetched = true; seals.forEach((m, i) => cover(i).then(t => { const u = m.material.uniforms; u.uCover.value = t; u.uSize.value.set(t.image.width, t.image.height); u.uHas.value = 1 })) }
  const pen = document.createElement('canvas').getContext('2d'), wide = s => pen.measureText(s).width / 100
  /** lines: [{ text, size, tone, gap }], each in the middle, folded at the width. Returns the letters and the height. */
  const centred = (lines, W) => { pen.font = `100px ${FONT}`; const out = []; let y = 0
    for (const { text, size, tone, gap = 0 } of lines) { if (!text) continue; const rows = ['']; for (const word of text.split(' ')) { const t = (rows.at(-1) + ' ' + word).trim(); if (wide(t) * size > W && rows.at(-1)) rows.push(word); else rows[rows.length - 1] = t }
      y -= gap; for (const l of rows) { y -= size * (size > .07 ? 1.15 : 1.42); const x0 = -wide(l) * size / 2; for (let i = 0; i < l.length; i++) if (l[i] !== ' ') out.push({ ch: l[i], x: x0 + (wide(l.slice(0, i + 1)) - wide(l[i]) / 2) * size, y, size, tone, thin: between(.5, 1, wide(l[i]) / .56) }) } }
    return [out, -y] }
  const lettering = (out, tint) => { const m = put(S, type(T, sheet.atlas, out), glow(L.LETTERS, { uSheet: { value: sheet.tex }, uCell: { value: sheet.cell }, uGrid: { value: new T.Vector2(...sheet.atlas.grid) }, ...own({ uRead: 0, uShow: 0, uCharge: 0, uHinge: 0, uLight: tint }) })); m.renderOrder = 900; return m }
  const away = m => { S.remove(m); m.geometry.dispose(); m.material.dispose() }
  return {
    /** begin makes the signs, wake also fetches the pictures behind them. */
    begin, wake,
    /** An orb for a group of stories. It is made once, when it is first needed. */
    orb(key, name, of, size) { let o = orbs.get(key); if (o && o.size !== size) { S.remove(o.group); away(o.label); o = null } if (!o) { const tint = mixed(of), group = new T.Group(), skin = put(group, ball, glow(ORB, own({ uTint: tint, uBreak: 0, uHot: 0, uShow: 0, uSeed: orbs.size * 3.7 }))); skin.material.side = T.DoubleSide; const rings = hoops.map(h => put(group, h, metal.clone())); S.add(group)
      const label = lettering(centred([{ text: name, size, tone: 1.15 }, { text: of.length + (of.length === 1 ? ' story' : ' stories'), size: size * .6, tone: .75, gap: .012 }], 9)[0], tint); o = { group, skin, rings, label, size }; orbs.set(key, o) } return o },
    /** The words about one story, or nothing. Returns their height. */
    tell(w, size, W, most) { if (words) { away(words); words = null } if (!w) return 0; let k = 1, out, h; do { [out, h] = centred([{ text: w.title, size: size * 1.65 * k, tone: 1.1 }, { text: w.place, size: size * .86 * k, tone: .78, gap: .008 }, { text: w.summary, size: size * k, tone: .98, gap: size * .5 }, { text: w.length, size: size * .86 * k, tone: .74, gap: size * .3 }], W); k -= .05 } while (h > most && k > .75); if (h > most) [out, h] = centred([{ text: w.title, size: size * 1.5, tone: 1.1 }, { text: w.place, size: size * .86, tone: .78, gap: .008 }], W)
      words = lettering(out, new T.Color(w.light ?? '#ffd08a')); return h },
    /** v: aspect, time, dark, seals [{x,y,z,r,show,near,crack,kick,go}], orbs [[key, {x,y,z,r,show,hot,brk,read,spin}]], words { x, y, read, show } */
    render(R, target, v) {
      if (!seals) return; C.aspect = v.aspect; C.updateProjectionMatrix(); dark.material.uniforms.uShow.value = v.dark; const u = (m, o) => { for (const k in o) m.material.uniforms[k].value = o[k] }, used = new Set()
      v.seals.forEach((s, i) => { const m = seals[i]; m.visible = s.show > .004 && s.r > .002; if (!m.visible) return; m.position.set(s.x, s.y, s.z); m.scale.setScalar(s.r * 1.3); m.rotation.z = Math.sin(v.time * .7 + i * 2) * .03 - (s.turn ?? 0); m.renderOrder = 400 + s.z * 90 + (s.near > .5 ? 200 : 0) + (s.go > 0 ? 600 : 0); u(m, { uShow: s.show, uNear: s.near, uCrack: s.crack, uKick: s.kick, uGo: s.go }) })
      for (const [key, o] of v.orbs) { const q = orbs.get(key); used.add(key); const on = q.group.visible = o.show > .004 && o.brk < .999; q.label.visible = o.show * o.read > .01 && o.brk < .5; if (q.label.visible) { q.label.position.set(o.x, o.y - o.r * 1.24, o.z); u(q.label, { uRead: o.read, uShow: o.show * (1 - o.brk * 2) }) } if (!on) continue
        q.group.position.set(o.x, o.y, o.z); q.group.scale.setScalar(o.r); q.skin.rotation.set(.2, o.spin, .1); q.skin.renderOrder = 410 + o.z * 90; u(q.skin, { uShow: o.show, uHot: o.hot, uBreak: o.brk }); q.rings.forEach((m, i) => { m.rotation.set(1.1 + .25 * Math.sin(v.time * .3 + i * 2), 0, i * 1.05 + .4 + o.spin * [.16, -.24, .2][i], 'ZXY'); m.scale.setScalar(1 + o.brk * (1.5 + i)); m.material.opacity = o.show * Math.max(0, 1 - o.brk * 1.6); m.renderOrder = 411 + o.z * 90 }) }
      for (const [key, q] of orbs) if (!used.has(key)) q.group.visible = q.label.visible = false
      if (words) { words.position.set(v.words.x, v.words.y, .0); u(words, { uRead: v.words.read, uShow: v.words.show }) }
      const clear = R.autoClear; R.autoClear = false; R.setRenderTarget(target); R.clearDepth(); R.render(S, C); R.autoClear = clear
    }
  }
}
