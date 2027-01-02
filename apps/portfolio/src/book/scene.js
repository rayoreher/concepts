// The book itself: pages, seal, picture, letters. It is given numbers every frame and decides nothing.
import { seeded, between } from '../engine/values.js'
import { sheet, drawRune, runeOf } from './runes.js'
import { type } from './type.js'
import { glass } from './glass.js'
import * as L from './light.js'
import { world, traces } from './world.js'
import { cover as skinOf } from './cover.js'
import { metal, crack } from './old.js'
import { age } from './age.js'
import { machine, EYE_AT, SIZE } from './machine.js'
import { wisps } from './wisps.js'
import { whole, slowly } from './steps.js'
import { join } from './join.js'
import { points, watch } from './quality.js'
import { gateGlsl } from '../engine/gate.js'
const FONT = 'Marcellus', INK = '#2c1a0c', dent = x => .1 * (1 - Math.exp(-x * 5)) - .018 * x

/** At once there is only the eye, asleep. make() builds everything else around it, in small steps. */
export function scene(canvas, works, aged, room, rise, name, gate, level, tell) {
  const T = window.THREE, R = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.autoClear = true
  const S = new T.Scene(), C = new T.PerspectiveCamera(32, 1, .1, 40), col = c => new T.Color(c)
  const U = { uAlone: { value: null }, uOut: { value: 0 }, uSeed: { value: new T.Vector2(Math.random() * 40, Math.random() * 40) }, uOpen: { value: 1 }, uPower: { value: 1 }, uDawn: { value: 99 }, uEye: { value: new T.Vector4(.5, .5, .1, .1) }, uRead: { value: 0 }, uHinge: { value: 0 }, uCharge: { value: 0 }, uPull: { value: 0 }, uKick: { value: 0 }, uTime: { value: 0 }, uShow: { value: 1 }, uDim: { value: 0 }, uLit: { value: 0 }, uPic: { value: 0 }, uGrow: { value: 0 }, uFlash: { value: 0 }, uLight: { value: col('#fff') }, uInk: { value: col(INK) }, uSeal: { value: new T.Vector3() }, uScreen: { value: new T.Vector2(1, 1) }, uCentre: { value: new T.Vector2(.5, .5) }, uPx: { value: 800 }, uGaze: { value: new T.Vector2() }, uWake: { value: 0 }, uWide: { value: 4 } }
  const glow = (s, more = {}) => new T.ShaderMaterial({ vertexShader: s.vertex, fragmentShader: s.fragment, uniforms: { ...U, ...more }, transparent: true, depthWrite: false, depthTest: false, blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor })

  const mat = (o, side) => new T.MeshStandardMaterial({ roughness: .9, side: side ?? T.FrontSide, ...o })
  // pictures made here: old skin, leather, the edges of the pages
  const paint = (w, h, f, srgb = true) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t }
  paint.slow = function* (w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; yield* f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t }
  const blots = (g, w, h, rnd, n, colour, lo, hi, k) => { for (let i = 0; i < n; i++) { const x = rnd() * w, y = rnd() * h, r = lo + rnd() * hi, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${colour},${k * rnd()})`); q.addColorStop(1, `rgba(${colour},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r) } }
  const grain = (g, w, h, rnd, k) => { const d = g.getImageData(0, 0, w, h); for (let i = 0; i < d.data.length; i += 4) { const n = (rnd() - .5) * k; d.data[i] += n; d.data[i + 1] += n; d.data[i + 2] += n } g.putImageData(d, 0, 0) }
  const paper = seed => paint(512, 768, (g, w, h) => { const rnd = seeded(seed); g.fillStyle = '#a8967a'; g.fillRect(0, 0, w, h); blots(g, w, h, rnd, 110, '42,28,18', 20, 130, .3); blots(g, w, h, rnd, 40, '206,196,170', 30, 110, .2); blots(g, w, h, rnd, 90, '64,30,10', 2, 9, .7); blots(g, w, h, rnd, 14, '40,20,8', 20, 70, .5); g.lineCap = 'round'; g.strokeStyle = 'rgba(40,20,8,.5)'; for (let i = 0; i < 26; i++) { const a = rnd() * 4 | 0, q = rnd(); g.lineWidth = .6 + rnd(); crack(g, rnd, a < 2 ? a * w : q * w, a < 2 ? q * h : (a - 2) * h, 7, 9) }
    for (let i = 0; i < 260; i++) { const x = rnd() * w, y = rnd() * h; g.strokeStyle = `rgba(80,50,20,${rnd() * .09})`; g.lineWidth = .6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - .5) * 30, y + (rnd() - .5) * 12); g.stroke() }
    for (const [a, b, c, d] of [[0, 0, 46, 0], [w, 0, w - 46, 0], [0, 0, 0, 46], [0, h, 0, h - 46]]) { const q = g.createLinearGradient(a, b, c, d); q.addColorStop(0, 'rgba(58,30,8,.55)'); q.addColorStop(1, 'rgba(58,30,8,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h) } grain(g, w, h, rnd, 14) })
  let P1, P2, leather, pits, edges; const papers = function* () {
    P1 = paper(11); yield; P2 = paper(29); yield
    leather = paint(512, 512, (g, w, h) => { const rnd = seeded(5); g.fillStyle = '#20272a'; g.fillRect(0, 0, w, h); blots(g, w, h, rnd, 120, '4,7,8', 10, 60, .45); blots(g, w, h, rnd, 60, '96,110,112', 8, 40, .2); grain(g, w, h, rnd, 26) }); yield
    pits = paint(256, 256, (g, w, h) => { const rnd = seeded(8); g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); blots(g, w, h, rnd, 900, '0,0,0', 2, 6, .6); blots(g, w, h, rnd, 700, '255,255,255', 2, 5, .5) }, false); pits.wrapS = pits.wrapT = T.RepeatWrapping; pits.repeat.set(3, 4); yield
    edges = paint(64, 128, (g, w, h) => { const rnd = seeded(9); g.fillStyle = '#4a3a28'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 3) { g.fillStyle = rnd() < .3 ? '#b87a3c' : `rgba(8,8,8,${.3 + rnd() * .6})`; g.fillRect(x, 0, 2, h) } }); yield
  }

  // light: one candle up on the left, and the light of the spell
  const light0 = room.light, sky = new T.HemisphereLight(light0.sky.up, light0.sky.down, .5), fire = light0.candle, candle = new T.SpotLight(fire.color, 60, fire.reach, fire.angle, fire.soft, 2), spell = new T.PointLight('#fff', 0, 9, 1.6), moon = new T.DirectionalLight(light0.moon.color, light0.moon.power); candle.position.set(...fire.at); moon.position.set(...light0.moon.at)
  candle.castShadow = true; candle.shadow.mapSize.set(level.shadow, level.shadow); candle.shadow.bias = -.0006; candle.shadow.normalBias = .02; candle.shadow.radius = 5; S.fog = new T.FogExp2(room.air.fog, room.air.thick); S.background = new T.Color(room.air.back)
  // light that lives down between the stones; it stays on with no strength, because switching it off would cost a stop
  const deep = light0.deep.map(l => { const own = l.color === 'story', q = new T.PointLight(own ? '#fff' : l.color, 0, 9, 1.5); q.position.set(...l.at); q.userData = { own, power: l.power }; return q }); S.add(sky, candle, candle.target, moon, ...deep)

  const around = (() => { const q = new T.Scene(), put = ({ color, power, at, size }) => { const m = new T.Mesh(new T.BoxGeometry(...size), new T.MeshBasicMaterial({ color: col(color).multiplyScalar(power) })); m.position.set(...at); q.add(m) }; q.background = col('#07090a'); light0.mirror.forEach(put); const p = new T.PMREMGenerator(R), t = p.fromScene(q, .03).texture; p.dispose(); return t })()
  const old = { iron: metal(paint, blots, grain, '#3c4346', [['12,14,15', 60, 10, 50, .7], ['112,52,20', 46, 5, 34, .85], ['150,160,160', 20, 4, 20, .3]], 15), brass: metal(paint, blots, grain, '#8f6a3c', [['24,14,6', 80, 10, 50, .85], ['58,120,102', 34, 5, 30, .8], ['255,214,140', 20, 4, 20, .35]], 19) }
  const A = age(T, aged, { paint, blots, mat, glow, U }); let place = null, built = ''
  let calm = false, skin0, low = false, TOP = 52, FOOT = 100, arcs, margins = [], tall, H, sealAt, sealR, bookG = new T.Group(), hinge, leaf, cur, other, sparks, light = null, now = null, atlas, sheetTex, cellU; S.add(bookG)
  // the eye is there first. What is on layer 1 can be drawn while the rest is still missing
  const eyeM = machine(T, { glow, mat, around, A, hurt: aged.hurt, tick: aged.eye.tick, ...old }); hinge = new T.Group(); hinge.add(eyeM.G); bookG.add(hinge, spell); join(T, eyeM.G); A.settle(bookG); S.traverse(q => q.layers.enable(1))
  
  const sheetGeo = (dir, z = 0) => { const g = new T.PlaneGeometry(1.96, H - .1, 28, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) + .98; p.setX(i, x * dir); p.setZ(i, dent(x) + z) } if (dir < 0) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) [ix[i], ix[i + 1]] = [ix[i + 1], ix[i]] } g.computeVertexNormals(); return g }
  const add = (to, g, m, x = 0, y = 0, z = 0) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); q.castShadow = q.receiveShadow = true; to.add(q); return q }

  function* build() { // the book is taller on a phone, where one page fills the screen
    built = `${tall} ${H} ${low}`; bookG.clear(); hinge = new T.Group(); hinge.layers.enable(1); hinge.add(eyeM.G); bookG.add(hinge, spell)
    yield* place.build(tall, H); yield; const skin = A.old(mat({ map: leather, bumpMap: pits, bumpScale: 2.2, roughness: .7 }), { film: .7 }), block = A.old(mat({ map: edges, roughness: .8, metalness: .2 }), { film: .5 }); skin0 = yield* skinOf(T, hinge, H, { paint, blots, grain, glow, U, mat, around, A, ...old, FONT, M0: eyeM, name }); yield; const { iron, brass } = skin0
    add(bookG, new T.BoxGeometry(2.1, H + .1, .06), skin, 1.03, 0, -.3); add(bookG, new T.BoxGeometry(1.95, H - .12, .24), block, .98, 0, -.15); add(bookG, sheetGeo(1), mat({ map: P1 }))
    add(bookG, new T.CylinderGeometry(.15, .15, H + .1, 20), skin, 0, 0, -.18); for (let i = 0; i < 26; i++) { const y = (i / 25 - .5) * (H - .3); if (i % 6 < 4) add(bookG, new T.CylinderGeometry(.172, .172, .028, 24), iron, 0, y, -.18) } for (const e of [-1, 1]) { add(bookG, new T.CylinderGeometry(.18, .18, .1, 24), brass, 0, e * (H / 2 + .03), -.18); add(bookG, new T.CylinderGeometry(.1, .1, .08, 20), iron, 0, e * (H / 2 + .11), -.18) }
    const turned = new T.Group(); turned.rotation.y = Math.PI; hinge.add(turned) // built as it lies when open, then closed by the hinge
    add(turned, new T.BoxGeometry(2.1, H + .1, .06), skin, -1.03, 0, -.3); add(turned, new T.BoxGeometry(1.95, H - .12, .24), block, -.98, 0, -.15); add(turned, sheetGeo(-1), mat({ map: P2 }))
    yield
    // lines of copper in the margins; the words stay free
    const lines = seed => { const r = seeded(seed), out = [], X = 1000, Y = Math.round(500 * H); for (let c = 0; c < 4; c++) { const fx = c % 2, fy = c > 1, n = 4; for (let i = 0; i < n; i++) { const a = 20 + i * 12, l = 60 + r() * 170, m = 40 + r() * 190, q = [[a, 30 + m + l], [a, 30 + a * .6 + 30], [a + 24, a * .6 + 36], [a + 30 + l * 1.2, a * .6 + 36]]; out.push(q.map(([x, y]) => [fx ? X - x : x, fy ? Y - y : y])) } } return [out, X, Y] }
    const lines2 = []; margins = [[bookG, 1, 5], [turned, -1, 9]].map(([to, dir, seed]) => { const [p, X, Y] = lines(seed), ink = paint(X, Y, (g, w, h) => { g.lineCap = g.lineJoin = 'round'; g.fillStyle = '#000'; g.fillRect(0, 0, w, h); traces(g, p, 2.6) }, false), lit = new T.Mesh(sheetGeo(dir, .006), glow(L.TRACE, { uMap: { value: ink }, uRest: { value: .03 } })), dark = new T.Mesh(sheetGeo(dir, .003), mat({ color: '#2a1508', alphaMap: paint(X, Y, (g, w, h) => { g.lineCap = 'round'; g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.strokeStyle = '#fff'; for (const q of p) { g.lineWidth = 2.6; g.beginPath(); q.forEach((e, i) => g[i ? 'lineTo' : 'moveTo'](...e)); g.stroke(); g.beginPath(); g.arc(...q.at(-1), 6, 0, 7); g.stroke() } }, false), transparent: true })); lit.material.depthTest = true; dark.receiveShadow = true; to.add(dark, lit); lines2.push(dark.material); return lit })
    yield
    // the sheet that turns: on its front what lies on the right page, on its back what lies on the left one
    leaf = new T.Group(); const sheetG = new T.PlaneGeometry(1.96, H - .1, 48, 12), sides = [[P1, lines2[0], T.FrontSide], [P2, lines2[1], T.BackSide]]; for (const [map, ink, side] of sides) { const paper = new T.Mesh(sheetG, mat({ map }, side)), copper = new T.Mesh(sheetG, ink.clone()); Object.assign(copper.material, { side, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); paper.castShadow = paper.receiveShadow = copper.receiveShadow = true; paper.frustumCulled = copper.frustumCulled = false; leaf.add(paper, copper) } leaf.visible = false; bookG.add(leaf)
    yield; U.uSeal.value.copy(sealAt).add(new T.Vector3(0, 0, .12)); U.uWide.value = tall ? 2.6 : 4.4; arcs = new T.Mesh(new T.PlaneGeometry(5.2, 5.2), glow(L.ARCS)); arcs.position.copy(sealAt); arcs.position.z += .2; arcs.renderOrder = 3; bookG.add(arcs)
    for (const g of [turned, hinge, bookG]) join(T, g); A.settle(bookG); yield; sets(); light = null
    const n = tall ? 260 : 420, rnd = seeded(77), sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); sg.setAttribute('seed', new T.BufferAttribute(Float32Array.from({ length: n * 4 }, rnd), 4)); sparks = new T.Points(sg, glow(L.SPARKS)); sparks.frustumCulled = false; sparks.renderOrder = 5; bookG.add(sparks)
  }
  // What is written on the pages: letters, seal and picture of one story. There are two of them, because while a sheet turns two stories lie in the book.
  function sets() {
    [cur, other] = [0, 1].map(() => { const u = Object.fromEntries(['uRead', 'uLit', 'uPic', 'uOn', 'uTurn', 'uLie', 'uGrow'].map(k => [k, { value: 0 }])); u.uShow = { value: 1 }; u.uLight = { value: col('#fff') }; u.uTall = { value: H - .1 }; u.uBook = { value: bookG.matrixWorld }; const own = (to, g, m, order) => { const q = new T.Mesh(g, m); m.uniforms.uLocal = { value: q.matrix }; q.frustumCulled = false; q.renderOrder = order; to.add(q); return q }, all = new T.Group(), put = { all, u, i: null, letters: null }
      const disc = new T.PlaneGeometry(2 * sealR, 2 * sealR, 36, 36), side = (...k) => { const v = { ...u, ...Object.fromEntries(k.map(n => [n, { value: 0 }])) }; return v }
      put.right = side('uOn'); put.left = side('uOn'); put.seal = [0, 1, 2].map(i => { const m = own(all, disc, glow(L.SEAL, { ...put.right, uMap: { value: null } }), 2); m.position.copy(sealAt); m.position.z += .01 + i * .002; return m })
      put.picture = own(all, new T.RingGeometry(0, 1, 72, 18), glow(L.PICTURE, { ...put.right, uMap: { value: null }, uFocus: { value: new T.Vector2(.5, .5) }, uSize: { value: new T.Vector2(1, 1) } }), 4); bookG.add(all); return put })
    other.all.visible = false
  }

  // writing
  const pen = document.createElement('canvas').getContext('2d')
  function write(w, set1) {
    pen.font = `100px ${FONT}`; const out = [], wide = s => pen.measureText(s).width / 100, X = tall ? .24 : -1.77, W = tall ? 1.55 : 1.58, floor = .28 - H / 2; let k = low ? 1.3 : 1
    const set = (text, size, lead, y, tone) => { size *= k; const lines = ['']; for (const word of text.split(' ')) { const t = (lines.at(-1) + ' ' + word).trim(); if (wide(t) * size > W && lines.at(-1)) lines.push(word); else lines[lines.length - 1] = t }
      for (const l of lines) { y -= size * lead; for (let i = 0; i < l.length; i++) if (l[i] !== ' ') out.push({ ch: l[i], x: X + (wide(l.slice(0, i + 1)) - wide(l[i]) / 2) * size, y, size, tone, thin: between(.5, 1, wide(l[i]) / .56) }) } return y }
    const all = top => { out.length = 0; let y = set(w.spell ?? '', tall ? .1 : .098, 1.4, top, 2); y = set(w.title, tall ? .215 : .24, 1.1, y - .11, 1.08); y = set(w.place ?? '', tall ? .083 : .078, 1.5, y - .05, .74); y = set(w.summary, tall ? .104 : .1, 1.42, y - .09, .98); return set(w.length ?? '', tall ? .083 : .078, 1.5, y - .08, .74) }
    if (tall) { while (all(sealAt.y - sealR - .06) < floor && k > .75) k -= .03 } else { while (-all(0) > H - (low ? .46 : .5) && k > .75) k -= .03; const h = -all(0); all(h / 2 + .02) }
    const g = type(T, atlas, out, x => dent(Math.abs(x)))
    const old = set1.letters; if (old) { set1.all.remove(old); old.geometry.dispose() } const m = set1.letters = new T.Mesh(g, old?.material ?? glow(L.LETTERS, { ...(tall ? set1.right : set1.left), uCharge: U.uPull, uSheet: { value: sheetTex }, uCell: { value: cellU }, uGrid: { value: new T.Vector2(...atlas.grid) } })); m.frustumCulled = false; m.renderOrder = 6; set1.all.add(m)
  }
  // the seal of a work: the same rings for everybody, but its own star, its own signs, its own name around it
  function* rings(w, n) {
    const rnd = seeded(n * 7919 + 13), star = 5 + n % 5, skip = star > 6 ? 3 : 2, name = [...(w.title + ' ')].map(c => c === ' ' ? null : runeOf(c)), N = Math.max(26, name.length)
    const layer = f => paint(1024, 1024, g => { const go = blur => { g.save(); g.translate(512, 512); g.strokeStyle = g.fillStyle = blur ? '#00ff00' : '#ff0000'; if (blur) { g.shadowColor = '#00ff00'; g.shadowBlur = 26 } g.lineCap = g.lineJoin = 'round'; g.globalCompositeOperation = 'lighter'; f(g); g.restore() }; g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 1024); go(true); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#00ff00'; g.fillRect(0, 0, 1024, 1024); g.globalCompositeOperation = 'lighter'; go(false) }, false)
    const ring = (g, r, w = 3) => { g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke() }
    const out = []; out.push(layer(g => { ring(g, 490, 4); ring(g, 402, 3); for (let i = 0; i < N; i++) { const s = name[i % name.length]; g.save(); g.rotate(i / N * 2 * Math.PI); if (s == null) { g.beginPath(); g.arc(0, -446, 6, 0, 7); g.fill() } else { g.lineWidth = 5; drawRune(g, s, -18, -473, 9) } g.restore() } })); yield; out.push(layer(g => { ring(g, 392, 2); g.lineWidth = 2.4; const b = star * 4; for (let i = 0; i < b; i++) { if (i % 4 === 0) continue; g.save(); g.rotate(i / b * 2 * Math.PI); const s = i % 2 ? 1 : -1, d = 336 + rnd() * 22; g.beginPath(); g.moveTo(0, -392); g.lineTo(0, -d - 20); g.lineTo(s * 16, -d); g.lineTo(s * 16, -326); g.stroke(); g.beginPath(); g.arc(s * 16, -d + 2, 4, 0, 7); g.fill(); g.restore() } g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= star; i++) { const a = i * skip / star * 2 * Math.PI - Math.PI / 2; g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * 390, Math.sin(a) * 390) } g.stroke(); for (let i = 0; i < star; i++) { const a = i / star * 2 * Math.PI - Math.PI / 2; g.save(); g.translate(Math.cos(a) * 390, Math.sin(a) * 390); g.fillStyle = g.strokeStyle; g.beginPath(); g.arc(0, 0, 9, 0, 7); g.fill(); g.restore() } })); yield; out.push(layer(g => { ring(g, 318, 4); ring(g, 300, 2); const k = 24 + Math.floor(rnd() * 5) * 6; for (let i = 0; i < k; i++) { g.save(); g.rotate(i / k * 2 * Math.PI); g.lineWidth = 3; g.beginPath(); g.lineWidth = i % 3 ? 5 : 9; g.moveTo(0, -306); g.lineTo(0, i % 3 ? -318 : -330); g.stroke(); g.restore() } })); return out
  }
  const covers = new Map(), seals = new Map(), load = new T.TextureLoader()
  const cover = i => { if (!covers.has(i)) covers.set(i, load.loadAsync(works[i].cover ?? `covers/${works[i].id}.jpg`).then(t => { t.colorSpace = T.SRGBColorSpace; R.initTexture(t); return t })); return covers.get(i) }

  const finish = L.LAST(gateGlsl(gate)), picture0 = () => new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: level.smooth, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter }), target = picture0(), lastS = new T.Scene(), lastC = new T.Camera(); lastS.add(new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ vertexShader: finish.vertex, fragmentShader: finish.fragment, uniforms: { ...U, uMap: { value: target.texture }, uAlone: U.uAlone } , depthTest: false }))); let alone = picture0(); U.uAlone.value = alone.texture; const dust = wisps(T, rise.wisps, { U, glow, to: lastS })
  const v1 = new T.Vector3(), v2 = new T.Vector3(), eye = new T.Vector3(), look = new T.Vector3(), mix = (a, b, k) => a + (b - a) * k
  let last = 0, W = 0, Ht = 0, step = 0; const clock = watch(R.getContext(), tell); R.info.autoReset = false
  const orbs = glass(T, works, { U, glow, cover, around, FONT, sheetOf: () => ({ atlas, tex: sheetTex, cell: cellU }) })
  let soon = 0; const ringsOf = i => { if (!seals.has(i)) seals.set(i, whole(rings(works[i], i))); return seals.get(i) }
  async function fill(s, i) { s.i = i; const w = works[i]; s.u.uLight.value.set(w.light ?? '#ffd08a'); write(w, s); ringsOf(i).forEach((t, k) => s.seal[k].material.uniforms.uMap.value = t); const m = s.picture.material.uniforms; m.uMap.value = null; s.has = false; const t = await cover(i); if (s.i !== i) return; m.uMap.value = t; m.uSize.value.set(t.image.width, t.image.height); const f = (w.focus ?? '50% 50%').split(' ').map(parseFloat); m.uFocus.value.set(f[0] / 100, 1 - f[1] / 100); s.has = true }
  /** Where the book, its eye, the light and the camera are. */
  function stance(s) {
      const was0 = last, pace = between(0, .1, s.time - last); U.uTime.value = s.time; if (light) U.uLight.value.lerp(light, 1 - Math.exp(-pace * 4)); last = s.time; spell.color.copy(U.uLight.value); dust.draw(between(0, .2, s.time - was0))
      const settle = 1 - s.front, sway = s.rise?.sway ?? 1, doze = s.rise?.doze ?? 0; bookG.position.set(tall ? -1 : s.open - 1, settle * .25, settle * (1.05 + .05 * sway * Math.sin(s.time * .9))); bookG.rotation.set(settle * (.86 + .02 * sway * Math.sin(s.time * .7)), settle * .03 * sway * Math.sin(s.time * .5), 0); bookG.updateMatrixWorld(true); const gaze = s.rise?.gaze ?? s.lean; U.uGaze.value.set(gaze[0], gaze[1]); U.uWake.value = between(0, 1, Math.max(s.clock / 8, s.rise?.surge ?? 0)); U.uOpen.value = s.rise?.open ?? 1; U.uPower.value = s.rise?.power ?? 1; eyeM.G.rotation.set(...(s.rise?.nod ?? [0, 0, 0])); eyeM.turn(s.time, U.uWake.value); hinge.rotation.y = -Math.PI * s.open; U.uHinge.value = Math.PI * (1 - s.open);
      // while it sleeps a small light goes around it, so that the metal is seen to be metal
      spell.position.set(mix(sealAt.x, EYE_AT[0] + .95 * Math.cos(s.time * .8), doze), mix(mix(-.2, sealAt.y, s.front), EYE_AT[1] + .8 * Math.sin(s.time * .8), doze), mix(mix(1, .75, s.front), .95, doze)); spell.intensity = 1.6 + 3 * U.uWake.value + doze * 3.2
      const flick = 1 + .05 * Math.sin(s.time * 7.3) * Math.sin(s.time * 3.1) + .03 * Math.sin(s.time * 17)
      candle.intensity = mix(mix(fire.closed, fire.open, s.front), fire.dim, s.dim) * (1 - s.charge * .8) * flick; sky.intensity = mix(light0.sky.lit, light0.sky.dim, s.dim);
      // camera: first low over the table, then straight above the page
      const f = s.front, half = Math.tan(C.fov * Math.PI / 360), room = Math.max(.6, 1 - (TOP + FOOT) / Ht), fit = Math.max((H + .1) / 2 / half / room, (tall ? 1.02 : 2.16) / half / C.aspect), fit0 = Math.max((H + .25) / 2 / half / room, 1.4 / half / C.aspect) * (tall ? 1.12 : 1.22), up = d => (FOOT - TOP) / Ht * half * d, cx = 0, sx = sealAt.x + bookG.position.x, dist = mix(fit0, fit, f) * (1 - s.charge * .1) - .22 * s.through, a = mix(1.2, 0, f)
      look.set(cx + sx * s.charge * .35, -up(dist) * (1 - s.charge) + sealAt.y * s.charge * .4, 0); look.y = mix(.3, look.y, f); look.z = mix(1.12, 0, f) - up(dist) * (1 - f) * .9; eye.set(look.x + s.lean[0] * mix(.5, .28, f) * (1 - s.through), look.y - Math.sin(a) * dist + s.lean[1] * .2 * (1 - s.through), look.z + Math.cos(a) * dist)
      const q = s.charge ** 3 * .022 * (1 - s.through); eye.x += Math.sin(s.time * 61) * q; eye.y += Math.sin(s.time * 73 + 1) * q; C.up.set(Math.sin(s.time * 47) * q * .5, 1, 0); C.position.copy(eye); C.lookAt(look); if (s.rise?.near) { hinge.updateWorldMatrix(true, false); hinge.localToWorld(v1.set(...EYE_AT)); C.position.lerp(v1, s.rise.near * (1 - 1 / rise.zoom[tall ? 'tall' : 'wide'])) } C.updateMatrixWorld()
      if (s.rise && s.rise.dawn < 1) { const [x, y, rx, ry] = api.eye(); U.uEye.value.set(x / W, 1 - y / Ht, rx / W, ry / Ht); const far = Math.hypot(Math.max(x, W - x) / rx, Math.max(y, Ht - y) / ry); U.uOut.value = s.rise.out ?? 1; U.uDawn.value = -3 + s.rise.dawn * (far * 1.8 + 9) } else U.uDawn.value = 99
  }
  const api = {
    orbs,
    /** The shaders of the eye, before its first picture. */
    async begin() { api.measure(); light = col(works[0].light ?? '#ffd08a'); U.uLight.value.copy(light); C.layers.set(1); R.setRenderTarget(target); const done = R.compileAsync(hinge, C, S); R.setRenderTarget(null); await Promise.race([done, new Promise(r => setTimeout(r, 4000))]) },
    /** Everything else, a few milliseconds at a time. breath(): a promise for the next frame. tell(share): how far it is, 0 to 1. */
    async make(breath, tell) {
      await slowly((function* () {
        yield* papers(); tell(.15); place = yield* world(T, S, { paint, blots, grain, glow, U, mat, iron: old.iron, around, A, room, deep }); tell(.4)
        const chars = new Set([...'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', ...works.flatMap(w => [...[w.spell, w.title, w.place, w.where, w.summary, w.length].join('')])]); chars.delete(' '); atlas = yield* sheet(chars, FONT); sheetTex = new T.DataTexture(atlas.data, atlas.W, atlas.H, T.RedFormat); sheetTex.minFilter = sheetTex.magFilter = T.LinearFilter; sheetTex.unpackAlignment = 1; sheetTex.needsUpdate = true; cellU = new T.Vector2(...atlas.cell); yield; tell(.5)
        do yield* build(); while (built !== `${tall} ${H} ${low}`); tell(.75); seals.set(0, yield* rings(works[0], 0)); yield; api.page(0); yield
        // pictures go to the graphics card one by one, not all in the first frame
        const pics = new Set(), take = v => { if (v?.isTexture && v.image && !v.isRenderTargetTexture) pics.add(v) }; S.traverse(q => { for (const m of [q.material].flat()) if (m) { Object.values(m).forEach(take); if (m.uniforms) Object.values(m.uniforms).forEach(u => take(u.value)) } }); for (const t of pics) { R.initTexture(t); yield }
      })(), breath); tell(.85)
      // the shaders, thing by thing. Where the card can make several at once, nobody waits for them
      const jobs = [], many = R.extensions.has('KHR_parallel_shader_compile'); await slowly((function* () { for (const g of [...bookG.children, ...place.G.children.filter(q => q !== place.near), ...place.near.children]) { R.setRenderTarget(target); if (many) jobs.push(R.compileAsync(g, C, S)); else R.compile(g, C, S); R.setRenderTarget(null); yield } })(), breath); await Promise.race([Promise.all(jobs), new Promise(r => setTimeout(r, 8000))]); tell(.97)
    },
    /** The eye alone, in its sleep. Gives back where it is. */
    sleep(s) { if (!alone) { alone = picture0(); U.uAlone.value = alone.texture; api.measure() } C.layers.set(1); stance({ front: 0, open: 0, dim: 0, charge: 0, through: 0, near: 0, pick: 0, kick: 0, lean: [0, 0], show: 1, clock: 0, ...s }); R.shadowMap.autoUpdate = true; R.setRenderTarget(alone); R.render(S, C); R.setRenderTarget(null); R.render(lastS, lastC); return api.eye() },
    /** The runes of the loading moment come apart; the eye takes most of them. */
    free() { dust.go(api.eye()) },
    /** True when the window has another size than the last picture. */
    get stale() { return W !== innerWidth || Ht !== innerHeight },
    measure() { const before = W; W = innerWidth; Ht = innerHeight; R.setPixelRatio(points(level, devicePixelRatio)); R.setSize(W, Ht, false); const b = R.getDrawingBufferSize(new T.Vector2()); target.setSize(b.x, b.y); alone?.setSize(b.x, b.y); U.uScreen.value.copy(b); U.uPx.value = b.y; C.aspect = W / Ht; C.updateProjectionMatrix(); const t = C.aspect < .95, small = t && Ht < 600, same = W === before && t && tall; low = !t && Ht < 480; [TOP, FOOT] = low ? [10, 58] : small ? [46, 56] : [52, 100]; if (!same) H = between(...room.tables[t ? 'tall' : 'wide'].book.high, Math.round((Ht - TOP - FOOT) / W * 20.4) / 10); tall = t; sealR = tall ? .74 - (3.7 - H) * .45 : .93; sealAt = new T.Vector3(1.01, tall ? H / 2 - sealR - .14 : .02, dent(1)) },
    size() { api.measure(); if (built !== `${tall} ${H} ${low}`) { whole(build()); if (now !== null) { const i = now; now = null; api.page(i) } } },
    /** Story i lies open. If it was already written on the other side of the sheet, the two change places. */
    page(i) { if (cur.i === i) return; if (other.i === i) [cur, other] = [other, cur]; else fill(cur, i); now = i; const w = works[i], c = U.uLight.value; if (!light) c.set(w.light ?? '#ffd08a'); light = col(w.light ?? '#ffd08a'); cover((i + 1) % works.length); clearTimeout(soon); soon = setTimeout(() => { for (const k of [i + 1, i - 1]) if (works[k]) ringsOf(k) }, 600) },
    /** The story that waits under the sheet. */
    next(i) { if (other.i !== i) fill(other, i) },
    /** s: front, open, dim, read, picture, charge, through, flash, show, turn (-1..1 or 0), old: { read, picture } of the story that leaves, or null while the corner only lifts, time, lean. v: the orbs in front of the book, or null */
    draw(s, v) {
      clock.start(); R.info.reset()
      C.layers.set(0); stance(s); const flat = s.show * between(0, 1, s.open * 4 - 2.6), moving = s.turn !== 0, back = s.turn < 0, go = back ? 1 + s.turn : s.turn, far = back ? -s.turn : s.turn, left = s.old && moving ? other : cur, coming = left === cur ? other : cur; const glowOf = k => Math.max(s[k], s.old ? s.old[k] * between(0, 1, 1 - far * 1.4) : 0), readNow = glowOf('read'), pictureNow = glowOf('picture'); U.uRead.value = readNow; U.uCharge.value = Math.max(s.charge, s.kick * .5); U.uPull.value = s.charge; U.uKick.value = s.kick; U.uShow.value = flat; sparks.visible = cur.all.visible = s.open > .6; other.all.visible = moving && cur.all.visible && other.i !== null; U.uDim.value = s.dim; U.uLit.value = between(0, 1, s.read * 1.15); U.uPic.value = s.picture; U.uGrow.value = s.through; U.uFlash.value = s.flash
      place.draw(s, bookG, s.open, tall); arcs.visible = s.charge > .2; margins.forEach(m => m.visible = s.open > .3); if (s.open < 1) skin0.draw(s); spell.intensity = (1 - s.front) * (1.6 + 3 * U.uWake.value + (s.rise?.doze ?? 0) * 3.2) + (readNow + pictureNow) * s.show * 1.1 + s.near * 1.6 + s.pick * 3.2 + s.kick * 12 + s.charge * 16 * (1 + .12 * Math.sin(s.time * 23))
      for (const q of [cur, other]) { // on the sheet go the right page that leaves and the left page that comes; when turning back, the other two
        const leaves = q === left, e = q.u, had = q === cur ? s : s.old ?? { read: 0, picture: 0 }; e.uRead.value = had.read; e.uLit.value = between(0, 1, had.read * 1.15); e.uPic.value = had.picture; e.uGrow.value = q === cur ? s.through : 0; e.uShow.value = flat * (moving && leaves ? 1 - .3 * between(0, 1, far * 1.5) : 1); e.uTurn.value = go; const lie = moving && leaves ? between(0, 1, far * 4) : 0; e.uLie.value = lie * lie * (3 - 2 * lie)
        q.right.uOn.value = moving && leaves !== back ? 1 : 0; q.left.uOn.value = moving && leaves === back ? 1 : 0; q.picture.visible = !!q.has; for (const m of [...q.seal, q.picture, q.letters]) if (m) m.material.depthTest = moving || s.open < 1
      }
      for (const q of moving ? [cur, other] : [cur]) q.seal.forEach((m, i) => { const k = s.charge, d = [1, -1.6, 2.3][i]; m.rotation.set(Math.sin(s.time * .9 + i * 2) * .5 * k * k, Math.cos(s.time * 1.1 + i * 2) * .5 * k * k, d * (s.time * .03 * s.dim + k * k * 5 + s.spin)); m.position.z = sealAt.z + .01 + i * .002 + k * (.12 + i * .13) + (s.near * .02 + s.pick * .05) * (i + 1); m.scale.setScalar(1 + s.near * .02 + s.pick * .035 + s.kick * .1 * (3 - i) + k * k * .12 * (3 - i) + s.through * 2.5) })
      // the picture, and the door it becomes
      const r = sealR * .585, { picture } = cur; other.picture.position.copy(sealAt); other.picture.position.z += .07; other.picture.scale.setScalar(r); if (s.old) other.picture.position.z += s.old.picture * .07; v1.copy(sealAt); v1.z += .07 + s.picture * .07 + s.charge * .2; v2.copy(C.position).addScaledVector(C.getWorldDirection(new T.Vector3()), 1.1); bookG.worldToLocal(v2); const g = s.through; picture.position.lerpVectors(v1, v2, g); const need = 1.1 * Math.tan(C.fov * Math.PI / 360) * Math.hypot(1, C.aspect) * 1.25; picture.scale.setScalar(mix(r * (1 + s.near * .05 + s.pick * .1 + s.kick * .12 + s.charge * .22 + .004 * Math.sin(s.time * 1.2)), need, g * g)); if (g > 0) picture.quaternion.copy(C.quaternion); else picture.rotation.set(0, 0, 0)
      bookG.localToWorld(v1.copy(picture.position)).project(C); U.uCentre.value.set(v1.x / 2 + .5, v1.y / 2 + .5)
      leaf.visible = moving; if (moving) { const g = leaf.children[0].geometry, p = g.attributes.position, n = 49; for (let j = 0; j < p.count; j++) { const [x, z] = L.sheet(j % n / 48 * 1.96, 1 - (j / n | 0) / 12, go); p.setX(j, x); p.setZ(j, z) } p.needsUpdate = true; g.computeVertexNormals() }
      const still = s.front === 1 && s.open === 1 && !leaf.visible; R.shadowMap.autoUpdate = (!still || !calm) && (s.rise?.dawn < 1 || still || step++ % level.every === 0); calm = still; if (s.rise && s.rise.dawn < 1 && alone) { C.layers.set(1); R.setRenderTarget(alone); R.render(S, C); C.layers.set(0) } else if (!s.rise && alone) { alone.dispose(); alone = null; U.uAlone.value = target.texture } R.setRenderTarget(target); R.render(S, C); if (v) orbs.render(R, target, v); R.setRenderTarget(null); R.render(lastS, lastC); clock.stop()
    },
    /** Where the eye of the cover is on the screen: x, y, half its width, half its height. */
    eye() { const [x, y, z] = EYE_AT, r = SIZE, p = (a, b) => { hinge.localToWorld(v1.set(x + a, y + b, z)).project(C); return [(v1.x / 2 + .5) * W, (.5 - v1.y / 2) * Ht] }, [l, t0] = p(-r, 0), [r1, t1] = p(r, 0), up = p(0, r)[1], down = p(0, -r)[1]; return [(l + r1) / 2, (up + down) / 2, (r1 - l) / 2, (down - up) / 2] },
    /** True when x, y is on the edge of the open book, give or take so many pixels. */
    edge(x, y, near) { const w = 2.08, h = H / 2 + .05, at = (a, b) => { bookG.localToWorld(v1.set(a, b, 0)).project(C); return [(v1.x / 2 + .5) * W, (.5 - v1.y / 2) * Ht] }, [l, t0] = at(tall ? -.1 : -w, h), [r, d] = at(w, -h), out = Math.max(l - x, x - r, t0 - y, y - d); return Math.abs(out) < near },
    /** Where the seal is on the screen: x, y, radius. */
    where() { bookG.localToWorld(v1.copy(sealAt)).project(C); bookG.localToWorld(v2.copy(sealAt).add(new T.Vector3(sealR, 0, 0))).project(C); return [(v1.x / 2 + .5) * W, (.5 - v1.y / 2) * Ht, Math.abs(v2.x - v1.x) / 2 * W] },
    /** Another level of data/device.json: points, smooth edges, shadows. */
    level(L) { const other = L.smooth !== level.smooth; level = L; for (const t of [target, alone]) if (t && other) { t.dispose(); t.samples = L.smooth } if (candle.shadow.mapSize.x !== L.shadow) { candle.shadow.mapSize.set(L.shadow, L.shadow); candle.shadow.map?.dispose(); candle.shadow.map = null; calm = false } step = 0; api.measure() },
    /** What one picture costs, for the speed meter. */
    get cost() { const g = R.getContext(), x = g.getExtension('WEBGL_debug_renderer_info'), b = R.getDrawingBufferSize(new T.Vector2()); return { draws: R.info.render.calls, triangles: R.info.render.triangles, size: [b.x, b.y], card: g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER) } }
  }
  return api
}
