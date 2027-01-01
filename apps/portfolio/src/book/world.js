// The place around the book: an altar with lines of light, cables, candles, and stone servers standing in the mist.
import { seeded } from '../engine/values.js'
import * as L from './light.js'
import { stones } from './stones.js'

/** Lines like on a circuit board. They start at `from`, go out in bends of 45 degrees, and end in a ring. Green keeps how far along they are. */
export function traces(g, paths, width, wide = 1) {
  for (const p of paths) { let all = 0, far = 0; for (let i = 1; i < p.length; i++) all += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])
    for (let i = 1; i < p.length; i++) { const [a, b] = [p[i - 1], p[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(l / 10)); for (let k = 0; k < n; k++) { const at = u => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; g.strokeStyle = `rgb(255,${Math.round((far + l * k / n) / all * 255)},0)`; g.lineWidth = width * wide; g.beginPath(); g.moveTo(...at(k / n)); g.lineTo(...at((k + 1) / n)); g.stroke() } far += l }
    const e = p.at(-1); g.strokeStyle = 'rgb(255,255,0)'; g.lineWidth = width; g.beginPath(); g.arc(e[0], e[1], width * 2.2, 0, 7); g.stroke() }
}
export function world(T, S, { paint, blots, grain, glow, U, mat, iron, around }) {
  const G = new T.Group(); S.add(G); S.fog = new T.FogExp2('#060c10', .05); S.background = new T.Color('#04080b')
  // stone
  const stone = (seed, base) => paint(512, 512, (g, w, h) => { const rnd = seeded(seed); g.fillStyle = base; g.fillRect(0, 0, w, h); blots(g, w, h, rnd, 130, '0,0,0', 12, 90, .5); blots(g, w, h, rnd, 90, '120,140,146', 6, 50, .13); for (let i = 0; i < 26; i++) { let x = rnd() * w, y = rnd() * h; g.strokeStyle = `rgba(0,0,0,${.2 + rnd() * .5})`; g.lineWidth = .5 + rnd(); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 9; k++) g.lineTo(x += (rnd() - .5) * 50, y += (rnd() - .35) * 34); g.stroke() } grain(g, w, h, rnd, 22) })
  const S1 = stone(3, '#2b3134'), S2 = stone(7, '#1c2224'); S1.wrapS = S1.wrapT = S2.wrapS = S2.wrapT = T.RepeatWrapping
  const floor = new T.Mesh(new T.PlaneGeometry(60, 60), mat({ map: S2, roughness: .55 })); S2.repeat.set(10, 10); floor.position.z = -1.5; G.add(floor)
  const S0 = stones(T, G, { paint, blots, grain, glow, U, mat, stone: S1, iron, around }); S0.dusk(floor.material, U)
  const mist = [[19, 46, 13, 4, 2.3], [9, 26, 6, 2, .8], [5, 15, 3, .6, .4]].map(([y, w, h, z, how], i) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), glow(L.MIST, { uHow: { value: how }, uSeed: { value: i * 3.7 } })); m.material.depthTest = true; m.rotation.x = Math.PI / 2; m.position.set(0, y, z); m.renderOrder = 1; G.add(m); return m })
  // what depends on the shape of the screen: altar, lines, candles, cables
  const near = new T.Group(); G.add(near); let cables = [], flames = [], runs
  const fire = paint(64, 128, (g, w, h) => { const q = g.createRadialGradient(w / 2, h * .68, 1, w / 2, h * .6, w * .5); q.addColorStop(0, '#fff6dc'); q.addColorStop(.25, '#ffc061'); q.addColorStop(.6, 'rgba(210,80,16,.45)'); q.addColorStop(1, 'rgba(120,20,0,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(w / 2, 2); g.bezierCurveTo(w * .62, h * .36, w * .95, h * .55, w * .8, h * .8); g.bezierCurveTo(w * .7, h, w * .3, h, w * .2, h * .8); g.bezierCurveTo(w * .05, h * .55, w * .38, h * .36, w / 2, 2); g.fill() })
  function build(tall, H) {
    near.clear(); const W = tall ? 3.5 : 7.2, D = tall ? 5.6 : 4.5, px = 1280, k = px / W, ph = Math.round(D * k), r = seeded(tall ? 31 : 17), bw = tall ? 1.02 : 2.1, bh = H / 2 + .02
    const paths = []; for (let i = 0; i < (tall ? 26 : 46); i++) { const side = r() < (tall ? .7 : .5) ? 1 : 0, sg = r() < .5 ? -1 : 1, p = side ? [(r() * 2 - 1) * bw * .95, sg * bh] : [sg * bw, (r() * 2 - 1) * bh * .95], out = side ? [0, sg] : [sg, 0], room = side ? D / 2 - bh : W / 2 - bw, a = room * (.12 + r() * .35), b = room * (.15 + r() * .3) * (r() < .5 ? -1 : 1), c = room * (.1 + r() * .3), q = [p]
      const go = (x, y) => q.push([q.at(-1)[0] + x, q.at(-1)[1] + y]); go(out[0] * a, out[1] * a); go(out[0] * Math.abs(b) + out[1] * b, out[1] * Math.abs(b) + out[0] * b); go(out[0] * c, out[1] * c); paths.push(q.map(([x, y]) => [(x + W / 2) * k, (D / 2 - y) * k])) }
    const top = paint(px, ph, (g, w, h) => { g.drawImage(S1.image, 0, 0, w, h); g.lineCap = g.lineJoin = 'round'; for (const [c, o, l] of [['rgba(0,0,0,.85)', -2, 7], ['rgba(196,142,70,.55)', 0, 3]]) { g.strokeStyle = c; g.lineWidth = l; for (const p of paths) { g.beginPath(); p.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x + o, y + o)); g.stroke(); const e = p.at(-1); g.beginPath(); g.arc(e[0] + o, e[1] + o, 7, 0, 7); g.stroke() } g.strokeRect(22 + o, 22 + o, w - 44, h - 44); g.strokeRect(34 + o, 34 + o, w - 68, h - 68) } })
    const slab = new T.Mesh(new T.BoxGeometry(W, D, 1.1), [S1, S1, S1, S1, 0, S1].map(m => mat({ map: m || top, roughness: .5, metalness: m ? 0 : .12 }))); slab.position.z = -.89; slab.receiveShadow = slab.castShadow = true; near.add(slab)
    const run = new T.Mesh(new T.PlaneGeometry(W, D), glow(L.TRACE, { uMap: { value: paint(px, ph, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.lineCap = 'round'; traces(g, paths, 3.2) }, false) }, uRest: { value: .1 } })); run.material.depthTest = true; run.position.z = -.335; near.add(run)
    // candles
    flames = []; const wax = mat({ color: '#b9a888', roughness: .5, emissive: '#5a2408', emissiveIntensity: .35 }), spots = tall ? [[-1.5, 2.45, .5], [-1.28, 2.6, .3], [1.5, 2.5, .42], [-1.52, -2.5, .22]] : [[-2.75, 1.7, .62], [-2.45, 1.92, .36], [-3.05, 1.35, .28], [2.95, 1.75, .5], [2.68, 1.98, .26], [3.15, -1.6, .34], [-3.1, -1.7, .2]]
    spots.forEach(([x, y, h], i) => { const c = new T.Mesh(new T.CylinderGeometry(.085, .1, h, 14).rotateX(Math.PI / 2), wax); c.position.set(x, y, -.34 + h / 2); c.castShadow = true; const pool = new T.Mesh(new T.CylinderGeometry(.13, .19, .03, 18).rotateX(Math.PI / 2), wax); pool.position.set(x, y, -.33); for (let d = 0; d < 4; d++) { const drip = new T.Mesh(new T.CapsuleGeometry(.018, h * (.2 + .15 * d), 3, 6).rotateX(Math.PI / 2), wax), a = i * 2 + d * 1.7; drip.position.set(x + Math.cos(a) * .088, y + Math.sin(a) * .088, -.34 + h * (.8 - .08 * d)); near.add(drip) }
      const f = new T.Sprite(new T.SpriteMaterial({ map: fire, blending: T.AdditiveBlending, depthWrite: false, fog: false })); f.material.color.setRGB(3.2, 2.3, 1.5); f.position.set(x, y, -.34 + h + .17); f.renderOrder = 3; f.userData = i; near.add(c, pool, f); flames.push(f) })
    // cables: [from the book, corner or spine] to [far on the floor]
    const tube = new T.PlaneGeometry(Math.PI * 2, 1, 9, 54); tube.translate(Math.PI, .5, 0); const B = tall ? 1 : 2, ends = tall ? [[0, .5, -2.4, 4], [0, .2, -3, 2.4], [2, .5, 2.6, 4.4], [2, -.42, 2.8, -3.8], [0, -.45, -2.6, -4]] : [[-2, .36, -5.5, 3.6], [-2, .2, -6.5, 1.6], [-2, -.3, -5.6, -2.8], [2, .4, 5.4, 4], [2, .1, 6.6, .8], [2, -.36, 5.4, -3], [.1, .5, .9, 5.5], [-.12, .5, -1.4, 6], [0, -.5, .5, -4.6]]
    cables = ends.map(([x, y, fx, fy], i) => { const u = { uA: { value: new T.Vector3() }, uB: { value: new T.Vector3() }, uC: { value: new T.Vector3(fx * .62, fy * .7, -.1 + (i % 3) * .14) }, uD: { value: new T.Vector3(fx, fy, -1.3) }, uThick: { value: [.06, .038, .05, .03][i % 4] }, uSeed: { value: i * .37 % 1 }, uWarm: runs.uWarm }, c = new T.Mesh(tube, glow(L.CABLE, u)); Object.assign(c.material, { transparent: false, depthWrite: true, depthTest: true, blending: T.NormalBlending }); c.frustumCulled = false; near.add(c); return { u, x, y: y * H } })
  }
  runs = { uWarm: { value: 1 } }; const p = new T.Vector3(), q = new T.Vector3()
  return { build, draw(s, book, open, tall) {
    runs.uWarm.value = (1 - s.dim * .75) * (1 - s.charge * .5); S0.draw(s); G.children.forEach(c => { if (c !== near && c !== floor) c.visible = s.front < .97 })
    for (const f of flames) { const i = f.userData, n = Math.sin(s.time * 9 + i * 7) * Math.sin(s.time * 5.3 + i); f.scale.set(.25 + .016 * n, .5 + .07 * n, 1); f.material.opacity = (1 - s.dim * .45) * (1 - s.charge * .9) }
    for (const c of cables) { const x = !tall && c.x < -1 ? c.x * open + .04 * (1 - open) : c.x; book.localToWorld(c.u.uA.value.set(x, c.y, -.2)); book.localToWorld(q.set(x * 1.35 + (x ? 0 : c.u.uD.value.x * .1), c.y * 1.4, -.5)); c.u.uB.value.copy(q); c.u.uB.value.z = Math.max(q.z, -.2) } } }
}
