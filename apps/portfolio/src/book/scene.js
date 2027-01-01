// The book itself: table, covers, pages, seal, picture, letters. It is given numbers every frame and decides nothing.
import { seeded, between } from '../engine/values.js'
import { sheet, drawRune, runeOf, CELL, EM } from './runes.js'
import * as L from './light.js'
const TOP = 52, FOOT = 100, FONT = 'Marcellus', INK = '#2c1a0c', dent = x => .1 * (1 - Math.exp(-x * 5)) - .018 * x

export function scene(canvas, works, lights) {
  const T = window.THREE, R = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.autoClear = true
  const S = new T.Scene(), C = new T.PerspectiveCamera(32, 1, .1, 40), col = c => new T.Color(c)
  const U = { uRead: { value: 0 }, uCharge: { value: 0 }, uTime: { value: 0 }, uShow: { value: 1 }, uDim: { value: 0 }, uLit: { value: 0 }, uPic: { value: 0 }, uGrow: { value: 0 }, uFlash: { value: 0 }, uLight: { value: col('#fff') }, uInk: { value: col(INK) }, uSeal: { value: new T.Vector3() }, uScreen: { value: new T.Vector2(1, 1) }, uCentre: { value: new T.Vector2(.5, .5) }, uPx: { value: 800 }, uWide: { value: 4 } }
  const glow = (s, more = {}) => new T.ShaderMaterial({ vertexShader: s.vertex, fragmentShader: s.fragment, uniforms: { ...U, ...more }, transparent: true, depthWrite: false, depthTest: false, blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor })
  S.background = col('#050b0b')

  // pictures made here: old paper, leather, table
  const paint = (w, h, f, srgb = true) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t }
  const blots = (g, w, h, rnd, n, colour, lo, hi, k) => { for (let i = 0; i < n; i++) { const x = rnd() * w, y = rnd() * h, r = lo + rnd() * hi, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${colour},${k * rnd()})`); q.addColorStop(1, `rgba(${colour},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r) } }
  const grain = (g, w, h, rnd, k) => { const d = g.getImageData(0, 0, w, h); for (let i = 0; i < d.data.length; i += 4) { const n = (rnd() - .5) * k; d.data[i] += n; d.data[i + 1] += n; d.data[i + 2] += n } g.putImageData(d, 0, 0) }
  const paper = seed => paint(512, 768, (g, w, h) => { const rnd = seeded(seed); g.fillStyle = '#cdb68a'; g.fillRect(0, 0, w, h); blots(g, w, h, rnd, 90, '92,58,22', 20, 130, .16); blots(g, w, h, rnd, 50, '246,228,186', 30, 120, .2); g.lineCap = 'round'
    for (let i = 0; i < 260; i++) { const x = rnd() * w, y = rnd() * h; g.strokeStyle = `rgba(80,50,20,${rnd() * .09})`; g.lineWidth = .6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - .5) * 30, y + (rnd() - .5) * 12); g.stroke() }
    for (const [a, b, c, d] of [[0, 0, 46, 0], [w, 0, w - 46, 0], [0, 0, 0, 46], [0, h, 0, h - 46]]) { const q = g.createLinearGradient(a, b, c, d); q.addColorStop(0, 'rgba(58,30,8,.55)'); q.addColorStop(1, 'rgba(58,30,8,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h) } grain(g, w, h, rnd, 14) })
  const P1 = paper(11), P2 = paper(29)
  const leather = paint(512, 512, (g, w, h) => { const rnd = seeded(5); g.fillStyle = '#1d4642'; g.fillRect(0, 0, w, h); blots(g, w, h, rnd, 120, '6,18,18', 10, 60, .35); blots(g, w, h, rnd, 60, '70,120,108', 8, 40, .2); grain(g, w, h, rnd, 26) })
  const pits = paint(256, 256, (g, w, h) => { const rnd = seeded(8); g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); blots(g, w, h, rnd, 900, '0,0,0', 2, 6, .6); blots(g, w, h, rnd, 700, '255,255,255', 2, 5, .5) }, false); pits.wrapS = pits.wrapT = T.RepeatWrapping; pits.repeat.set(3, 4)
  const wood = paint(1024, 1024, (g, w, h) => { const rnd = seeded(3); g.fillStyle = '#33291f'; g.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { const y = rnd() * h; g.strokeStyle = `rgba(${rnd() < .5 ? '8,6,4' : '96,74,52'},${rnd() * .2})`; g.lineWidth = .5 + rnd() * 2; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * .3, y + rnd() * 16 - 8, w * .6, y + rnd() * 16 - 8, w, y + rnd() * 8 - 4); g.stroke() } for (let y = 0; y < h; y += 256) { g.fillStyle = 'rgba(0,0,0,.7)'; g.fillRect(0, y, w, 4) } grain(g, w, h, rnd, 12) })
  const edges = paint(64, 128, (g, w, h) => { const rnd = seeded(9); g.fillStyle = '#b08f4e'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 2) { g.fillStyle = `rgba(50,28,8,${.15 + rnd() * .5})`; g.fillRect(x, 0, 1, h) } })
  const gold = { color: col('#e0b25c'), roughness: .38, metalness: .15 }

  // light: one candle up on the left, and the light of the spell
  const sky = new T.HemisphereLight('#8fb0b4', '#20140c', .5), candle = new T.SpotLight('#ffdcb4', 60, 20, .62, .7, 2), spell = new T.PointLight('#fff', 0, 9, 1.6); candle.position.set(-2.4, 2.6, 5.4); candle.castShadow = true; candle.shadow.mapSize.set(1024, 1024); candle.shadow.bias = -.0006; candle.shadow.normalBias = .02; candle.shadow.radius = 5; S.add(sky, candle, candle.target, spell)
  const table = new T.Mesh(new T.PlaneGeometry(16, 16), new T.MeshStandardMaterial({ map: wood, roughness: .75 })); table.position.z = -.34; table.receiveShadow = true; S.add(table)

  let tall, H, sealAt, sealR, bookG = new T.Group(), hinge, leaf, letters, seal, picture, sparks, now = null, atlas, sheetTex, cellU, stampM; S.add(bookG)
  const mat = (o, side) => new T.MeshStandardMaterial({ roughness: .9, side: side ?? T.FrontSide, ...o })
  const sheetGeo = (dir, z = 0) => { const g = new T.PlaneGeometry(1.96, H - .1, 28, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) + .98; p.setX(i, x * dir); p.setZ(i, dent(x) + z) } if (dir < 0) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) [ix[i], ix[i + 1]] = [ix[i + 1], ix[i]] } g.computeVertexNormals(); return g }
  const add = (to, g, m, x = 0, y = 0, z = 0) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); q.castShadow = q.receiveShadow = true; to.add(q); return q }

  function build(isTall) { // the book is taller on a phone, where one page fills the screen
    tall = isTall; H = tall ? 3.7 : 2.72; bookG.clear(); hinge = new T.Group(); hinge.position.z = 0; bookG.add(hinge)
    const skin = mat({ map: leather, bumpMap: pits, bumpScale: 2.2, roughness: .62 }), block = mat({ map: edges, roughness: .7 })
    add(bookG, new T.BoxGeometry(2.1, H + .1, .06), skin, 1.03, 0, -.3); add(bookG, new T.BoxGeometry(1.95, H - .12, .24), block, .98, 0, -.15); add(bookG, sheetGeo(1), mat({ map: P1 }))
    add(bookG, new T.CylinderGeometry(.15, .15, H + .1, 20), skin, 0, 0, -.18)
    const turned = new T.Group(); turned.rotation.y = Math.PI; hinge.add(turned) // built as it lies when open, then closed by the hinge
    add(turned, new T.BoxGeometry(2.1, H + .1, .06), skin, -1.03, 0, -.3); add(turned, new T.BoxGeometry(1.95, H - .12, .24), block, -.98, 0, -.15); add(turned, sheetGeo(-1), mat({ map: P2 }))
    const stamp = paint(1024, Math.round(512 * H), (g, w, h) => { g.strokeStyle = g.fillStyle = '#fff'; g.lineCap = g.lineJoin = 'round'; g.lineWidth = 5; g.strokeRect(46, 46, w - 92, h - 92); g.lineWidth = 2; g.strokeRect(62, 62, w - 124, h - 124)
      const y = h * .43; g.textAlign = 'center'; g.font = `196px ${FONT}`; g.fillText('Concepts', w / 2, y + 62); g.lineWidth = 3; for (const r of [392, 308]) { g.beginPath(); g.arc(w / 2, y, r, 3.5, 5.92); g.stroke(); g.beginPath(); g.arc(w / 2, y, r, .36, 2.78); g.stroke() }
      g.lineWidth = 4.5; for (let i = 0; i < 26; i++) { const a = (i + .5) / 26 * 2 * Math.PI; if (Math.abs(Math.sin(a)) < .44) continue; g.save(); g.translate(w / 2 + Math.cos(a) * 350, y + Math.sin(a) * 350); g.rotate(a + Math.PI / 2); drawRune(g, i, -16, -24, 8); g.restore() } })
    const face = new T.Mesh(new T.PlaneGeometry(2.1, H + .1), new T.MeshStandardMaterial({ ...gold, alphaMap: stamp, emissive: '#ffb45a', transparent: true, polygonOffset: true, polygonOffsetFactor: -2 })); face.position.set(1.03, 0, .334); stampM = face.material; hinge.add(face); face.receiveShadow = true
    leaf = new T.Mesh(new T.PlaneGeometry(1.96, H - .1, 28, 1), mat({ map: P1 }, T.DoubleSide)); leaf.castShadow = true; leaf.visible = false; leaf.frustumCulled = false; bookG.add(leaf)
    sealR = tall ? .74 : .93; sealAt = new T.Vector3(1.01, tall ? H / 2 - .88 : .02, dent(1)); U.uSeal.value.copy(sealAt).add(new T.Vector3(0, 0, .12)); U.uWide.value = tall ? 2.6 : 4.4; spell.position.set(sealAt.x, sealAt.y, .75)
    seal = [0, 1, 2].map(i => { const m = new T.Mesh(new T.PlaneGeometry(2 * sealR, 2 * sealR), glow(L.SEAL, { uMap: { value: null } })); m.position.copy(sealAt); m.position.z += .01 + i * .002; m.renderOrder = 2; bookG.add(m); return m })
    picture = new T.Mesh(new T.CircleGeometry(1, 72), glow(L.PICTURE, { uMap: { value: null }, uFocus: { value: new T.Vector2(.5, .5) }, uSize: { value: new T.Vector2(1, 1) } })); picture.renderOrder = 4; bookG.add(picture)
    if (sparks) S.remove(sparks); const n = tall ? 260 : 420, rnd = seeded(77), sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); sg.setAttribute('seed', new T.BufferAttribute(Float32Array.from({ length: n * 4 }, rnd), 4)); sparks = new T.Points(sg, glow(L.SPARKS)); sparks.frustumCulled = false; sparks.renderOrder = 5; S.add(sparks)
    letters = null
  }

  // writing
  const pen = document.createElement('canvas').getContext('2d')
  function write(w) {
    pen.font = `100px ${FONT}`; const out = [], wide = s => pen.measureText(s).width / 100, X = tall ? .19 : -1.8, W = tall ? 1.66 : 1.62, floor = .13 - H / 2; let k = 1
    const set = (text, size, lead, y, tone) => { size *= k; const lines = ['']; for (const word of text.split(' ')) { const t = (lines.at(-1) + ' ' + word).trim(); if (wide(t) * size > W && lines.at(-1)) lines.push(word); else lines[lines.length - 1] = t }
      for (const l of lines) { y -= size * lead; for (let i = 0; i < l.length; i++) if (l[i] !== ' ') out.push({ ch: l[i], x: X + (wide(l.slice(0, i + 1)) - wide(l[i]) / 2) * size, y, size, tone, thin: between(.5, 1, wide(l[i]) / .56) }) } return y }
    const all = top => { out.length = 0; let y = set(w.title, tall ? .225 : .25, 1.1, top, 1.08); y = set(w.place ?? '', tall ? .083 : .078, 1.5, y - .05, .74); y = set(w.summary, tall ? .104 : .1, 1.42, y - .09, .98); return set(w.length ?? '', tall ? .083 : .078, 1.5, y - .08, .74) }
    if (tall) { while (all(sealAt.y - sealR - .06) < floor && k > .75) k -= .03 } else { const h = -all(0); all(h / 2 + .02) }
    const n = out.length, g = new T.InstancedBufferGeometry(), q = new T.PlaneGeometry(1, 1), rnd = seeded(41); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv); g.instanceCount = n
    const A = (k, f) => { const a = new Float32Array(n * k); out.forEach((o, i) => a.set(f(o, i), i * k)); return new T.InstancedBufferAttribute(a, k) }, box = CELL / EM
    g.setAttribute('at', A(3, o => [o.x, o.y + o.size * box * .18, dent(Math.abs(o.x))])); g.setAttribute('thin', A(1, o => [o.thin])); g.setAttribute('size', A(1, o => [o.size * box])); g.setAttribute('rune', A(2, o => atlas.rune(o.ch))); g.setAttribute('letter', A(2, o => atlas.letter(o.ch))); g.setAttribute('how', A(3, (o, i) => [i / n, rnd(), o.tone]))
    if (letters) { bookG.remove(letters); letters.geometry.dispose() } letters = new T.Mesh(g, letters?.material ?? glow(L.LETTERS, { uSheet: { value: sheetTex }, uCell: { value: cellU } })); letters.frustumCulled = false; letters.renderOrder = 6; bookG.add(letters)
  }
  // the seal of a work: the same rings for everybody, but its own star, its own signs, its own name around it
  function rings(w, n) {
    const rnd = seeded(n * 7919 + 13), star = 5 + n % 5, skip = star > 6 ? 3 : 2, name = [...(w.title + ' ')].map(c => c === ' ' ? null : runeOf(c)), N = Math.max(26, name.length)
    const layer = f => paint(1024, 1024, g => { const go = blur => { g.save(); g.translate(512, 512); g.strokeStyle = g.fillStyle = blur ? '#00ff00' : '#ff0000'; if (blur) { g.shadowColor = '#00ff00'; g.shadowBlur = 26 } g.lineCap = g.lineJoin = 'round'; g.globalCompositeOperation = 'lighter'; f(g); g.restore() }; g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 1024); go(true); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#00ff00'; g.fillRect(0, 0, 1024, 1024); g.globalCompositeOperation = 'lighter'; go(false) }, false)
    const ring = (g, r, w = 3) => { g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke() }
    return [
      layer(g => { ring(g, 490, 4); ring(g, 402, 3); for (let i = 0; i < N; i++) { const s = name[i % name.length]; g.save(); g.rotate(i / N * 2 * Math.PI); if (s == null) { g.beginPath(); g.arc(0, -446, 6, 0, 7); g.fill() } else { g.lineWidth = 5; drawRune(g, s, -18, -473, 9) } g.restore() } }),
      layer(g => { ring(g, 392, 2); g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= star; i++) { const a = i * skip / star * 2 * Math.PI - Math.PI / 2; g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * 390, Math.sin(a) * 390) } g.stroke(); for (let i = 0; i < star; i++) { const a = i / star * 2 * Math.PI - Math.PI / 2; g.save(); g.translate(Math.cos(a) * 390, Math.sin(a) * 390); g.fillStyle = g.strokeStyle; g.beginPath(); g.arc(0, 0, 9, 0, 7); g.fill(); g.restore() } }),
      layer(g => { ring(g, 318, 4); ring(g, 300, 2); const k = 24 + Math.floor(rnd() * 5) * 6; for (let i = 0; i < k; i++) { g.save(); g.rotate(i / k * 2 * Math.PI); g.lineWidth = 3; g.beginPath(); g.moveTo(0, -318); g.lineTo(0, i % 3 ? -330 : -350); g.stroke(); g.restore() } })
    ]
  }
  const covers = new Map(), seals = new Map(), load = new T.TextureLoader()
  const cover = i => { if (!covers.has(i)) covers.set(i, load.loadAsync(works[i].cover ?? `covers/${works[i].id}.jpg`).then(t => { t.colorSpace = T.SRGBColorSpace; R.initTexture(t); return t })); return covers.get(i) }

  const target = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4 }), lastS = new T.Scene(), lastC = new T.Camera(); lastS.add(new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ vertexShader: L.LAST.vertex, fragmentShader: L.LAST.fragment, uniforms: { ...U, uMap: { value: target.texture } }, depthTest: false })))
  const v1 = new T.Vector3(), v2 = new T.Vector3(), eye = new T.Vector3(), look = new T.Vector3(), mix = (a, b, k) => a + (b - a) * k
  let ratio = Math.min(devicePixelRatio, 1.75), W = 0, Ht = 0, slow = 0
  const api = {
    async start() {
      const chars = new Set(works.flatMap(w => [...[w.title, w.place, w.summary, w.length].join('')])); chars.delete(' '); atlas = sheet(chars, FONT); sheetTex = new T.DataTexture(atlas.data, atlas.W, atlas.H, T.RedFormat); sheetTex.minFilter = sheetTex.magFilter = T.LinearFilter; sheetTex.unpackAlignment = 1; sheetTex.needsUpdate = true; cellU = new T.Vector2(...atlas.cell)
    },
    size() { W = innerWidth; Ht = innerHeight; R.setPixelRatio(ratio); R.setSize(W, Ht, false); const b = R.getDrawingBufferSize(new T.Vector2()); target.setSize(b.x, b.y); U.uScreen.value.copy(b); U.uPx.value = b.y; C.aspect = W / Ht; C.updateProjectionMatrix(); const t = C.aspect < .95; if (t !== tall) { build(t); if (now !== null) { const k = now; now = null; api.page(k) } } },
    async page(i) { if (now === i) return; now = i; const w = works[i]; U.uLight.value.set(lights[w.id] ?? '#ffd08a'); spell.color.copy(U.uLight.value); write(w); if (!seals.has(i)) seals.set(i, rings(w, i)); seals.get(i).forEach((t, k) => seal[k].material.uniforms.uMap.value = t)
      const m = picture.material.uniforms; m.uMap.value = null; picture.visible = false; const t = await cover(i); if (now !== i) return; m.uMap.value = t; m.uSize.value.set(t.image.width, t.image.height); const f = (w.focus ?? '50% 50%').split(' ').map(parseFloat); m.uFocus.value.set(f[0] / 100, 1 - f[1] / 100); picture.visible = true; cover((i + 1) % works.length) },
    /** s: front, open, dim, read, picture, charge, through, flash, show, turn (-1..1 or 0), time, lean */
    draw(s) {
      U.uTime.value = s.time; U.uRead.value = s.read; U.uCharge.value = s.charge; U.uShow.value = s.show * between(0, 1, s.open * 4 - 2.6); if (letters) letters.visible = sparks.visible = s.open > .6; seal.forEach(m => m.visible = s.open > .6); U.uDim.value = s.dim; U.uLit.value = between(0, 1, s.read * 1.15); U.uPic.value = s.picture; U.uGrow.value = s.through; U.uFlash.value = s.flash
      hinge.rotation.y = -Math.PI * s.open; stampM.emissiveIntensity = .3 + .2 * Math.sin(s.time * 1.1); const flick = 1 + .05 * Math.sin(s.time * 7.3) * Math.sin(s.time * 3.1) + .03 * Math.sin(s.time * 17)
      candle.intensity = mix(190, 9, s.dim) * (1 - s.charge * .8) * flick; sky.intensity = mix(1, .12, s.dim); spell.intensity = s.read * s.show * 1.1 + s.picture * s.show * 1.1 + s.charge * 16 * (1 + .12 * Math.sin(s.time * 23))
      seal.forEach((m, i) => { const k = s.charge, d = [1, -1.6, 2.3][i]; m.rotation.set(Math.sin(s.time * .9 + i * 2) * .5 * k * k, Math.cos(s.time * 1.1 + i * 2) * .5 * k * k, d * (s.time * .03 * s.dim + k * k * 5)); m.position.z = sealAt.z + .01 + i * .002 + k * (.12 + i * .13); m.scale.setScalar(1 + k * k * .12 * (3 - i) + s.through * 2.5) })
      // camera: first low over the table, then straight above the page
      const f = s.front, half = Math.tan(C.fov * Math.PI / 360), room = Math.max(.6, 1 - (TOP + FOOT) / Ht), fit = Math.max((H + .1) / 2 / half / room, (tall ? 1.02 : 2.16) / half / C.aspect), fit0 = Math.max((H + .25) / 2 / half / room, 1.4 / half / C.aspect), up = d => (FOOT - TOP) / Ht * half * d, cx = tall ? 1 : mix(1, 0, f), dist = mix(fit0, fit, f) * (1 - s.charge * .1) - .22 * s.through, a = mix(.62, 0, f)
      look.set(cx + (sealAt.x - cx) * s.charge * .35, -up(dist) * (1 - s.charge) + sealAt.y * s.charge * .4, 0); eye.set(look.x + s.lean[0] * .28 * (1 - s.through), look.y - Math.sin(a) * dist + s.lean[1] * .2 * (1 - s.through), Math.cos(a) * dist)
      const q = s.charge ** 3 * .022 * (1 - s.through); eye.x += Math.sin(s.time * 61) * q; eye.y += Math.sin(s.time * 73 + 1) * q; C.up.set(Math.sin(s.time * 47) * q * .5, 1, 0); C.position.copy(eye); C.lookAt(look.x, look.y, 0); C.updateMatrixWorld()
      // the picture, and the door it becomes
      const r = sealR * .585; v1.copy(sealAt); v1.z += .07 + s.picture * .07 + s.charge * .2; v2.copy(C.position).addScaledVector(C.getWorldDirection(new T.Vector3()), 1.1); const g = s.through; picture.position.lerpVectors(v1, v2, g); const need = 1.1 * half * Math.hypot(1, C.aspect) * 1.25; picture.scale.setScalar(mix(r * (1 + s.charge * .22 + .004 * Math.sin(s.time * 1.2)), need, g * g)); if (g > 0) picture.quaternion.copy(C.quaternion); else picture.rotation.set(0, 0, 0)
      v1.copy(picture.position).project(C); U.uCentre.value.set(v1.x / 2 + .5, v1.y / 2 + .5)
      leaf.visible = s.turn !== 0; if (leaf.visible) { const u = s.turn > 0 ? s.turn : 1 + s.turn, p = leaf.geometry.attributes.position, n = 29; for (let i = 0; i < n; i++) { const x = i / 28 * 1.96, e = between(0, 1, u * 1.35 - .35 * x / 1.96), an = Math.PI * e * e * (3 - 2 * e), px = Math.cos(an) * x, pz = Math.sin(an) * x * .8 + dent(x) + .015; for (const j of [i, i + n]) { p.setX(j, px); p.setZ(j, pz) } } p.needsUpdate = true; leaf.geometry.computeVertexNormals() }
      R.setRenderTarget(target); R.render(S, C); R.setRenderTarget(null); R.render(lastS, lastC)
    },
    /** Fewer pixels when a frame takes too long. */
    pace(ms) { slow = ms > 24 ? slow + 1 : Math.max(0, slow - .5); if (slow > 40 && ratio > .8) { ratio = Math.max(.8, ratio * .8); slow = 0; api.size() } }
  }
  return api
}
