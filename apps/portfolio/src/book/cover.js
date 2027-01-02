// The cover: dry skin over a machine. Where the skin has split you see what is inside.
import { seeded, between } from '../engine/values.js'
import { drawRune } from './runes.js'
import { traces } from './world.js'
import { noise, worn, crack } from './old.js'
import { EYE_AT, wheel, pins } from './machine.js'
import { letters } from './title.js'
import * as L from './light.js'
const DOT = 488, W = 2.1

export function* cover(T, hinge, H, { paint, blots, grain, glow, U, mat, around, A, brass: brassMap, FONT, M0, name }) {
  const hh = H / 2 + .05, hw = W / 2, eyeY = EYE_AT[1], Z = EYE_AT[2], { iron, brass, copper } = M0, pw = Math.round(W * DOT), ph = Math.round((H + .1) * DOT), X = x => (x + hw) * DOT, Y = y => (hh - y) * DOT, tall = H > 2.8, rnd = seeded(61)
  const black = A.old(mat({ color: '#101315', roughness: .6, metalness: .2, envMap: around, envMapIntensity: .4 }), { film: .6 }), rubber = A.old(mat({ color: '#1b1b19', roughness: .9 }), { film: .8 }), red = A.old(mat({ color: '#3f150e', roughness: .85 }), { film: .8 }), lamp = new T.MeshBasicMaterial()
  const at = (g, m, x, y, z = 0, turn = 0) => { const q = new T.Mesh(g, m); q.position.set(hw - .02 + x, y, Z + z); q.rotation.z = turn; q.castShadow = q.receiveShadow = true; hinge.add(q); return q }
  // where the skin is open: x, y, half width, half height
  const open = [[-.7, eyeY - .5, .25, .19], [.72, eyeY + .5, .24, .17], [.62, -hh + .2, .34, .1]]; const room = H > 3.45; const above = hh - .66 > eyeY + name.high + .28; if (above) open.push([-.5, hh - .4, .36, .2]); if (room) open.push([.1, -hh + .42, .5, .2])
  const edge = open.map(([x, y, a, b], n) => Array.from({ length: 34 }, (_, i) => { const t = i / 34 * 6.2832, r = .68 + .62 * noise(Math.cos(t) * 2.1 + n * 9, Math.sin(t) * 2.1, n) + (i % 3 ? 0 : .12 * (rnd() - .3)); return [x + Math.cos(t) * a * r, y + Math.sin(t) * b * r] }))
  const hole = (g, n) => { g.beginPath(); edge[n].forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](X(x), Y(y))); g.closePath() }
  // lines that start at the eye and go to the edges
  const ways = []; for (let i = 0; i < 22; i++) { const s = i % 2 ? 1 : -1, t = (i / 21 - .5) * 2.1, x0 = s * .66 * Math.cos(t), y0 = eyeY + .66 * Math.sin(t), up = Math.sign(t || 1) * (.03 + rnd() * .1), x1 = x0 + s * (.02 + rnd() * .05), end = s * (.84 + rnd() * .12), q = [[x0, y0], [x1, y0], [x1 + s * Math.abs(up), y0 + up], [end, y0 + up]]; if (Math.abs(q[2][0]) > Math.abs(end)) continue; if (i % 3 === 0) q.push([end, y0 + up + Math.sign(up) * (.12 + rnd() * .5)]); ways.push(q.map(([x, y]) => [X(x), Y(Math.max(-hh + .12, Math.min(hh - .12, y)))])) }
  // the skin: colour, height, and where it is metal, painted at the same time
  const sheet = (w, h, fill) => { const g = document.createElement('canvas').getContext('2d'); g.canvas.width = w; g.canvas.height = h; g.fillStyle = fill; g.fillRect(0, 0, w, h); g.lineCap = g.lineJoin = 'round'; return g }, tex = g => paint(g.canvas.width, g.canvas.height, q => q.drawImage(g.canvas, 0, 0), false)
  const high = sheet(pw, ph, '#808080'), how = sheet(pw, ph, 'rgb(0,175,0)'), lit = sheet(pw, ph, '#000')
  const title = letters(T, name, { FONT, paint, blots, mat, around, A, brassMap, x: 0, y: eyeY + name.high })
  const skin = yield* paint.slow(pw, ph, function* (g, w, h) {
    g.fillStyle = '#2a211b'; g.fillRect(0, 0, w, h); g.lineCap = g.lineJoin = 'round'; blots(g, w, h, rnd, 190, '5,6,7', 20, 130, .55); blots(g, w, h, rnd, 90, '104,72,44', 12, 90, .32); blots(g, w, h, rnd, 26, '52,74,70', 20, 90, .3); blots(high, w, h, rnd, 2600, '0,0,0', 2, 7, .35); blots(high, w, h, rnd, 1900, '255,255,255', 2, 6, .3)
    for (const [a, b, c, d] of [[0, 0, 110, 0], [w, 0, w - 110, 0], [0, 0, 0, 110], [0, h, 0, h - 110]]) { const q = g.createLinearGradient(a, b, c, d); q.addColorStop(0, 'rgba(122,84,50,.5)'); q.addColorStop(1, 'rgba(122,84,50,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h) }
    yield; for (let i = 0; i < 420; i++) { const s = seeded(1000 + i), k = s(), a = [s() * w, s() * h, 5 + s() * 13, 7 + s() * 9, s() * 6.3], big = k < .07; for (const [q, c, l, o] of [[g, `rgba(150,112,74,${big ? .5 : .22})`, big ? 3 : 1.3, 2], [g, 'rgba(2,2,2,.85)', big ? 3.4 : 1.3, 0], [high, '#1c1c1c', big ? 5 : 2, 0]]) { q.strokeStyle = c; q.lineWidth = l; crack(q, seeded(5000 + i), a[0] + o, a[1] + o, big ? a[2] * 2 : a[2], a[3], a[4]) } }
    { const q = g.createRadialGradient(w / 2, Y(eyeY + 1), 20, w / 2, Y(eyeY + 1), 400); q.addColorStop(0, 'rgba(12,9,7,.72)'); q.addColorStop(1, 'rgba(12,9,7,0)'); g.save(); g.translate(0, Y(eyeY + 1) * .62); g.scale(1, .38); g.fillStyle = q; g.fillRect(0, 0, w, h); g.restore() }
    for (let i = 0; i < 24; i++) { const x = rnd() * w, y = rnd() * h, a = rnd() * 6.3, r = 20 + rnd() * 150; for (const [q, c] of [[g, 'rgba(172,138,100,.3)'], [high, '#4a4a4a']]) { q.strokeStyle = c; q.lineWidth = 1 + (i % 3); q.beginPath(); q.moveTo(x, y); q.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); q.stroke() } }
    yield
    // rust and dirty water ran down from every piece of iron; mould, dust in the cracks, rings where something wet stood
    const run = (x, y, l, c, o) => { const q = g.createLinearGradient(0, y, 0, y + l); q.addColorStop(0, `rgba(${c},${o})`); q.addColorStop(.3, `rgba(${c},${o * .6})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; const a = 2 + rnd() * 9; g.beginPath(); g.moveTo(x - a, y); g.quadraticCurveTo(x - a * .4, y + l * .5, x - 1 + (rnd() - .5) * 5, y + l); g.lineTo(x + 1, y + l); g.quadraticCurveTo(x + a * .5, y + l * .5, x + a, y); g.fill() }
    for (const [y, n] of [[eyeY + .71, 46], [eyeY - .82, 34], [hh - .07, 30]]) for (let i = 0; i < n; i++) run(rnd() * w, Y(y), 30 + rnd() ** 2 * 260, i % 4 ? '126,54,18' : '30,18,10', .35 + rnd() * .5); for (let i = 0; i < 40; i++) { const a = Math.PI * (1 + rnd()), q = .6; run(X(Math.cos(a) * q), Y(eyeY + Math.sin(a) * q), 30 + rnd() * 190, i % 3 ? '120,50,16' : '52,92,78', .3 + rnd() * .5) }
    yield; blots(g, w, h, rnd, 200, '150,140,118', 14, 90, .42); blots(g, w, h, rnd, 420, '170,160,134', 1, 7, .6); blots(g, w, h, rnd, 50, '74,92,66', 5, 34, .55)
    for (let i = 0; i < 5; i++) { const x = rnd() * w, y = rnd() * h, q = 30 + rnd() * 70; g.strokeStyle = 'rgba(8,5,3,.5)'; g.lineWidth = 2 + rnd() * 5; g.beginPath(); for (let a = 0; a < 6.4; a += .25) g.lineTo(x + Math.cos(a) * q * (.9 + .25 * noise(Math.cos(a) * 2 + i, Math.sin(a) * 2)), y + Math.sin(a) * q * (.85 + .25 * noise(Math.cos(a) * 2, Math.sin(a) * 2 + i))); g.stroke() }
    for (let i = 0; i < 300; i++) { g.strokeStyle = `rgba(160,146,118,${.15 + rnd() * .35})`; g.lineWidth = 1 + rnd() * 1.8; const q = seeded(5000 + i), k = seeded(1000 + i); k(); const x = k() * w, y = k() * h, l = 5 + k() * 13, e = 7 + k() * 9; crack(g, q, x + 1, y + 1, l, e, k() * 6.3) }
    for (const [a, b, c, d] of [[0, 0, 90, 0], [w, 0, w - 90, 0], [0, 0, 0, 90], [0, h, 0, h - 120]]) { const q = g.createLinearGradient(a, b, c, d); q.addColorStop(0, 'rgba(10,7,4,.75)'); q.addColorStop(1, 'rgba(10,7,4,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h) }
    yield
    title.bed(g, high, X, Y, DOT); yield
    // grooves for the lines
    for (const p of ways) for (const [q, c, l] of [[high, '#101010', 9], [g, '#0a0806', 8], [g, '#8a5526', 3.4], [how, 'rgb(0,110,210)', 3.4]]) { q.strokeStyle = c; q.lineWidth = l; q.beginPath(); p.forEach((e, i) => q[i ? 'lineTo' : 'moveTo'](...e)); q.stroke() }
    open.forEach(([cx, cy, a, b], n) => { // inside
      for (const [q, c, l] of [[g, '#0b0705', 30], [g, '#7c5a3a', 15], [high, '#f4f4f4', 19]]) { q.strokeStyle = c; q.lineWidth = l; hole(q, n); q.stroke() }
      for (const [q, c] of [[g, '#0a1413'], [high, '#1a1a1a'], [how, 'rgb(0,120,120)']]) { q.fillStyle = c; hole(q, n); q.fill() }
      for (const q of [g, high, how, lit]) { q.save(); hole(q, n); q.clip() }
      for (let v = Y(cy + b * 1.4); v < Y(cy - b * 1.4); v += 11) { let u = X(cx - a * 1.4); const j = (rnd() - .5) * 60, on = rnd() < .3; for (const [q, c] of [[g, '#a06430'], [how, 'rgb(0,90,230)'], [high, '#3c3c3c'], ...(on ? [[lit, `rgba(255,255,255,${.3 + rnd() * .5})`]] : [])]) { q.strokeStyle = c; q.lineWidth = 3; q.beginPath(); q.moveTo(u, v); q.lineTo(X(cx) + j, v); q.lineTo(X(cx) + j + 24, v + 22); q.lineTo(X(cx + a * 1.5), v + 22); q.stroke() } }
      for (let i = 0; i < 30; i++) { const u = X(cx + (rnd() * 2 - 1) * a * 1.2), v = Y(cy + (rnd() * 2 - 1) * b * 1.2), s = 5 + rnd() * 17, on = rnd() < .3; g.fillStyle = on ? '#caa070' : ['#050707', '#14201e', '#3a2a1a'][i % 3]; g.fillRect(u, v, s, s * .6); high.fillStyle = '#585858'; high.fillRect(u, v, s, s * .6); if (on) { lit.fillStyle = '#fff'; lit.fillRect(u, v, s * .5, s * .5) } }
      for (const q of [g, high, how, lit]) q.restore(); g.save(); hole(g, n); g.clip(); g.strokeStyle = 'rgba(0,0,0,.35)'; for (const l of [46, 30, 15]) { g.lineWidth = l; hole(g, n); g.stroke() } g.restore()
    }); yield; grain(g, w, h, rnd, 20)
  })
  yield; const face = at(new T.PlaneGeometry(W, H + .1), A.old(new T.MeshStandardMaterial({ map: skin, bumpMap: tex(high), bumpScale: 3.6, roughnessMap: tex(how), metalnessMap: null, roughness: 1, envMap: around, envMapIntensity: .5, emissiveMap: tex(lit), emissive: '#fff' }), { dust: 1, film: .9 }), 0, 0, .003); face.material.metalnessMap = face.material.roughnessMap; face.material.metalness = 1; face.castShadow = false
  yield; const flow = at(new T.PlaneGeometry(W, H + .1), glow(L.TRACE, { uMap: { value: paint(pw, ph, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.lineCap = 'round'; traces(g, ways, 2.6) }, false) }, uRest: { value: .12 }, uRead: { value: .6 } }), 0, 0, .006); flow.castShadow = false; flow.material.depthTest = true
  yield
  yield* title.make(at); yield
  // gold runes, rubbed by many hands
  const stamp = paint(pw, ph, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.strokeStyle = g.fillStyle = '#fff'; g.lineCap = g.lineJoin = 'round'; g.textAlign = 'center'; g.lineWidth = 4.5; for (let i = 0; i < 12; i++) drawRune(g, (i * 5 + 2) % 26, w / 2 + (i - 5.5) * 54 - 14 - (tall ? 0 : 90), Y(eyeY - .9), 7); g.globalCompositeOperation = 'multiply'; blots(g, w, h, rnd, 420, '0,0,0', 4, 22, 1); g.strokeStyle = 'rgba(0,0,0,.85)'; for (let i = 0; i < 170; i++) { g.lineWidth = .8 + rnd() * 1.6; crack(g, rnd, rnd() * w, rnd() * h, 7, 11) } }, false)
  const gold = at(new T.PlaneGeometry(W, H + .1), A.old(new T.MeshStandardMaterial({ ...brassMap, color: '#ffe2a8', metalness: .55, alphaMap: stamp, emissive: '#ffae50', emissiveIntensity: .3, transparent: true, envMap: around, envMapIntensity: 1.2 }), { kind: 'brass', rust: .35, dust: .5, film: .5 }), 0, 0, .008); gold.castShadow = false
  yield
  // rivets and pins, all in one go; a few are lost
  const studs = [[], []], stud = (x, y, z, r = 1, m = 0) => studs[m].push([x, y, z, r])
  // frame: beaten, never straight
  for (const e of [-1, 1]) { at(worn(new T.BoxGeometry(W + .01, .075, .055, 34, 2, 2), .009, 9, e), iron, 0, e * (hh - .035)); at(worn(new T.BoxGeometry(.075, H + .1, .055, 2, 44, 2), .009, 9, e + 5), iron, e * (hw - .035), 0) }
  // four corners by four smiths; one broke
  for (const [x, y, s, broke] of [[-1, 1, .48], [1, 1, .3, 1], [-1, -1, .4], [1, -1, .5]]) { const f = new T.Shape(); f.moveTo(0, 0); f.lineTo(s, 0); if (broke) { f.lineTo(s * .8, s * .2); f.lineTo(s * .86, s * .34); f.lineTo(s * .5, s * .4); f.lineTo(s * .46, s * .66); f.lineTo(s * .2, s * .7) } else { f.quadraticCurveTo(s * .7, s * .16, s * .58, s * .3); f.lineTo(s * .44, s * .32); f.lineTo(s * .44, s * .44); f.lineTo(s * .32, s * .44); f.lineTo(s * .3, s * .58); f.quadraticCurveTo(s * .16, s * .7, 0, s) } f.lineTo(0, 0); at(new T.ExtrudeGeometry(f, { depth: .03, bevelSize: .008, bevelThickness: .012, bevelSegments: 2 }), brass, x * (hw + .012), y * (hh + .012), .012, (x < 0 ? (y < 0 ? 0 : -Math.PI / 2) : y < 0 ? Math.PI / 2 : Math.PI) + (rnd() - .5) * .03); for (const [a, b] of [[.2, .2], [.72, .1], [.1, .72]]) if (rnd() < .8) stud(x * (hw - a * s), y * (hh - b * s), .055) }
  // bands: one whole, one that broke and was screwed on again
  const low = eyeY - .76, band = (x, y, w, turn) => { at(worn(new T.BoxGeometry(w, .12, .035, 20, 2, 1), .007, 8, x + y), iron, x, y, .004, turn); for (let i = 0; i < w / .2; i++) { const d = (i + .5) * .2 - w / 2; if (rnd() < .78 && Math.abs(x + d) < hw - .07) stud(x + Math.cos(turn) * d, y + Math.sin(turn) * d, .026, .9 + rnd() * .3, rnd() < .7 ? 1 : 0) } }
  band(0, eyeY + .77, 2.06, .004); band(-.62, low, .82, .012); band(.56, low - .02, .96, -.02); for (const s of [0, .05]) at(new T.BoxGeometry(.3, .022, .02), copper, -.08, low + s - .03, .03, .1 - s * 3)
  yield
  // wheels that turn in the upper hole
  const [gx, gy] = open[1], gears = [[gx - .06, gy + .01, .1, 14, 1], [gx + .085, gy + .045, .07, 10, -1.4], [gx + .04, gy - .085, .055, 8, -1.75]].map(([x, y, r, n, v], i) => { const m = at(wheel(T, r, n, .018, .018, r * .3), [brass, copper, iron][i], x, y, .004 + i * .004); m.userData = v; stud(x, y, .03, r * 9, i % 2); return m })
  // chips on legs in the other holes
  const legs = []
  for (const [x, y, w, h, t] of [[-.74, eyeY - .48, .17, .12, .1], [-.57, eyeY - .55, .08, .08, -.2], [.56, -hh + .2, .15, .09, .03], [.78, -hh + .19, .09, .07, -.1], ...(above ? [[-.6, hh - .42, .22, .15, .06], [-.32, hh - .38, .1, .1, -.1]] : []), ...(room ? [[-.1, -hh + .42, .2, .13, -.05], [.26, -hh + .44, .13, .13, .12]] : [])]) { at(new T.BoxGeometry(w, h, .035), black, x, y, .024, t); at(new T.CircleGeometry(.012, 10), lamp, x + w * .3, y + h * .2, .043).castShadow = false; for (let i = 0; i < w / .025; i++) for (const s of [-1, 1]) legs.push([x + Math.cos(t) * ((i + .5) * .025 - w / 2) - Math.sin(t) * s * (h / 2 + .012), y + Math.sin(t) * ((i + .5) * .025 - w / 2) + Math.cos(t) * s * (h / 2 + .012), t]) }
  { const I = new T.InstancedMesh(new T.BoxGeometry(.009, .03, .012), copper, legs.length), M = new T.Matrix4(); legs.forEach(([x, y, t], i) => I.setMatrixAt(i, M.makeRotationZ(t).setPosition(hw - .02 + x, y, Z + .014))); I.frustumCulled = false; I.receiveShadow = true; hinge.add(I) }
  // staples that hold the skin together
  edge.forEach((e, n) => e.forEach(([x, y], i) => { if (i % 6 !== n % 3) return; const [cx, cy] = open[n]; at(new T.BoxGeometry(.1, .014, .016), i % 4 ? iron : copper, x, y, .018, Math.atan2(y - cy, x - cx) + (rnd() - .5) * .5) }))
  yield
  // wires over the skin
  const wire = (m, r, ...p) => at(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q => new T.Vector3(...q))), 36, r, 7), m, 0, 0), plug = (x, y, turn) => at(new T.CylinderGeometry(.026, .032, .09, 12).rotateZ(Math.PI / 2), brass, x, y, .035, turn)
  wire(rubber, .02, [-.5, eyeY - .3, .05], [-.62, eyeY - .34, .09], [-.72, eyeY - .42, .06], [-.76, eyeY - .5, .03]); wire(red, .012, [-.46, eyeY - .36, .05], [-.52, eyeY - .5, .1], [-.6, eyeY - .52, .04]); wire(copper, .009, [-.42, eyeY - .4, .05], [-.5, eyeY - .6, .07], [-.66, eyeY - .6, .03])
  wire(rubber, .022, [.48, eyeY + .32, .05], [.6, eyeY + .36, .1], [.66, eyeY + .46, .03]); wire(red, .011, [.52, eyeY + .24, .05], [.7, eyeY + .28, .09], [.84, eyeY + .44, .02]); wire(rubber, .026, [-.5, eyeY + .28, .05], [-.68, eyeY + .4, .1], [-.86, eyeY + .36, .07], [-1.07, eyeY + .44, .02], [-1.16, eyeY + .46, -.12]); wire(copper, .01, [-.52, eyeY + .22, .05], [-.7, eyeY + .3, .08], [-.9, eyeY + .28, .06], [-1.08, eyeY + .33, .02], [-1.15, eyeY + .34, -.12])
  wire(rubber, .018, [.4, eyeY - .42, .05], [.5, eyeY - .62, .11], [.52, low - .1, .07], [.58, -hh + .24, .03]); plug(-.52, eyeY - .31, .5); plug(.5, eyeY + .33, .5); plug(-.52, eyeY + .29, 2.5)
  // a glass tube with the same light in it, strapped on
  const gl = [-.87, eyeY - .02], glass = mat({ color: '#9fc4c8', transparent: true, opacity: .22, roughness: .08, envMap: around, envMapIntensity: 2.4 }), juice = at(new T.CapsuleGeometry(.022, .34, 4, 10), new T.MeshBasicMaterial(), ...gl, .05); at(new T.CapsuleGeometry(.045, .38, 6, 14), glass, ...gl, .05).castShadow = false; for (const d of [-.2, .2, .05]) at(new T.TorusGeometry(.048, .012, 6, 20).rotateX(Math.PI / 2), brass, gl[0], gl[1] + d, .05)
  // spiders found it a good place
  for (const [x, y, size, turn, n] of [[-hw + .07, hh - .07, .66, 0, 0], [hw - .07, eyeY + .7, .46, -1.5708, 1], [-hw + .07, low + .07, .4, 1.5708, 2], [.42, eyeY - .4, .5, 0, 1]]) { const m = A.spin(hinge, hw - .02 + x, y, Z + .075, size, turn, 0, n); m.castShadow = false }
  // lock, and small lamps beside it
  at(worn(new T.BoxGeometry(.24, .34, .11, 4, 5, 2), .01, 6), iron, hw - .02, eyeY - .05); at(new T.CylinderGeometry(.075, .075, .04, 20).rotateX(Math.PI / 2), brass, hw - .03, eyeY, .06); at(new T.BoxGeometry(.018, .07, .01), black, hw - .03, eyeY, .083); for (const [a, b] of [[-.09, .09], [.07, .09], [-.09, -.19]]) stud(hw - .02 + a, eyeY + b, .058, .7, 1)
  const lamps = [0, 1, 2, 3, 4].map(i => { const m = at(new T.BoxGeometry(.026, .03, .02), new T.MeshBasicMaterial(), .79 + i * .042, low + .115, .012); m.castShadow = false; return m }); at(new T.BoxGeometry(.25, .06, .016), black, .874, low + .115, .008)
  studs.forEach((list, m) => pins(T, hinge, m ? brass : iron, list.map(([x, y, z, r]) => [hw - .02 + x, y, Z + z, r])))
  return { iron, brass, draw(s) {
    const c = U.uLight.value, wake = U.uWake.value, beat = .5 + .5 * Math.sin(s.time * 1.6); hinge.visible = true; title.light(c, .55 + 1.5 * wake + .35 * beat); gold.material.emissiveIntensity = .75 + .2 * Math.sin(s.time * 1.1); face.material.emissive.copy(c); face.material.emissiveIntensity = .7 + 1.3 * wake + .5 * beat; flow.material.uniforms.uRead.value = .5 + wake; lamp.color.copy(c).multiplyScalar(.5 + 1.6 * beat); juice.material.color.copy(c).multiplyScalar(.9 + .5 * beat + wake); gears.forEach(g => { g.rotation.z = g.userData * s.time * (.12 + .0) + g.userData * wake * 2.2 }); lamps.forEach((m, i) => m.material.color.copy(c).multiplyScalar(Math.sin(s.time * (2 + i * 1.3) + i * 9) > .1 ? 2.2 : .12)) } }
}
