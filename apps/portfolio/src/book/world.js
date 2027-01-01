// The place around the book: an altar with lines of light, and stone servers standing in the mist.
// What stands where is in data/room.json. Here it is only built.
import { seeded } from '../engine/values.js'
import * as L from './light.js'
import { stones } from './stones.js'
import { things } from './things.js'
import { noise, crack } from './old.js'

/** Lines like on a circuit board. They start at `from`, go out in bends of 45 degrees, and end in a ring. Green keeps how far along they are. */
export function traces(g, paths, width, wide = 1) {
  for (const p of paths) { let all = 0, far = 0; for (let i = 1; i < p.length; i++) all += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])
    for (let i = 1; i < p.length; i++) { const [a, b] = [p[i - 1], p[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(l / 10)); for (let k = 0; k < n; k++) { const at = u => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; g.strokeStyle = `rgb(255,${Math.round((far + l * k / n) / all * 255)},0)`; g.lineWidth = width * wide; g.beginPath(); g.moveTo(...at(k / n)); g.lineTo(...at((k + 1) / n)); g.stroke() } far += l }
    const e = p.at(-1); g.strokeStyle = 'rgb(255,255,0)'; g.lineWidth = width; g.beginPath(); g.arc(e[0], e[1], width * 2.2, 0, 7); g.stroke() }
}
export function world(T, S, { paint, blots, grain, glow, U, mat, iron, around, A, room }) {
  const G = new T.Group(); S.add(G); S.fog = new T.FogExp2(room.air.fog, room.air.thick); S.background = new T.Color(room.air.back)
  // stone
  const stone = (seed, base) => paint(512, 512, (g, w, h) => { const rnd = seeded(seed); g.fillStyle = base; g.fillRect(0, 0, w, h); blots(g, w, h, rnd, 130, '0,0,0', 12, 90, .5); blots(g, w, h, rnd, 90, '120,140,146', 6, 50, .13); for (let i = 0; i < 26; i++) { let x = rnd() * w, y = rnd() * h; g.strokeStyle = `rgba(0,0,0,${.2 + rnd() * .5})`; g.lineWidth = .5 + rnd(); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 9; k++) g.lineTo(x += (rnd() - .5) * 50, y += (rnd() - .35) * 34); g.stroke() } grain(g, w, h, rnd, 22) })
  const made = k => stone(room.stone[k].seed, room.stone[k].color), S1 = made('table'), S2 = made('floor'), F = room.floor; S1.wrapS = S1.wrapT = S2.wrapS = S2.wrapT = T.RepeatWrapping
  const floor = new T.Mesh(new T.PlaneGeometry(F.size, F.size), mat({ map: S2, roughness: F.roughness })); S2.repeat.set(F.repeat, F.repeat); floor.position.z = F.high; G.add(floor)
  const S0 = stones(T, G, { paint, blots, grain, glow, U, mat, stone: S1, iron, around, A, room }); S0.dusk(floor.material, U)
  room.mist.forEach(({ at, size, strong }, i) => { const m = new T.Mesh(new T.PlaneGeometry(...size), glow(L.MIST, { uHow: { value: strong }, uSeed: { value: i * 3.7 } })); m.material.depthTest = true; m.rotation.x = Math.PI / 2; m.position.set(...at); m.renderOrder = 1; G.add(m) })
  // what depends on the shape of the screen: altar, lines, candles, cables
  const near = new T.Group(); G.add(near); let cables = [], flames = []; const runs = { uWarm: { value: 1 } }, put = things(T, { A, mat, glow, paint, stuff: room.stuff, warm: runs.uWarm })
  // the table after all that time: cracks, green copper, wax, and dust everywhere but where the book has lain
  const weather = (g, w, h, k, H) => { const rnd = seeded(83), X = x => w / 2 + x * k, Y = y => h / 2 - y * k; blots(g, w, h, rnd, 90, '10,10,10', 30, 170, .7); blots(g, w, h, rnd, 46, '54,98,84', 6, 40, .5)
    for (let i = 0; i < 30; i++) { const s = [rnd() * w, rnd() * h], a = rnd() * 6.3; g.strokeStyle = 'rgba(0,0,0,.95)'; g.lineWidth = 2 + rnd() * 5; let e = s; for (let j = 0; j < 3; j++) { e = crack(g, rnd, ...e, 9, 19, a + (rnd() - .5)); g.lineWidth *= .62 } }
    const d = document.createElement('canvas').getContext('2d'); d.canvas.width = w; d.canvas.height = h; d.fillStyle = 'rgba(96,90,78,.16)'; d.fillRect(0, 0, w, h); blots(d, w, h, rnd, 230, '132,124,108', 14, 110, .5); blots(d, w, h, rnd, 60, '60,52,42', 12, 80, .4); d.globalCompositeOperation = 'destination-out'
    d.filter = 'blur(5px)'; d.fillStyle = 'rgba(0,0,0,.93)'; d.save(); d.translate(X(.03), Y(-.02)); d.rotate(.018); d.fillRect(-1.05 * k, -(H / 2 + .04) * k, 2.1 * k, (H + .08) * k); d.restore(); d.filter = 'none'; blots(d, w, h, rnd, 50, '0,0,0', 10, 60, .8)
    // something small walked here, long ago
    for (let n = 0; n < 2; n++) { let x = n ? w * .97 : w * .04, y = h * (n ? .3 : .62), a = n ? 2.7 : .35; d.fillStyle = 'rgba(0,0,0,.7)'; for (let i = 0; i < 26; i++) { a += (rnd() - .5) * .35; x += Math.cos(a) * 13; y += Math.sin(a) * 13; const s = i % 2 ? 4.5 : -4.5; for (const t of [-.5, 0, .5]) { d.beginPath(); d.arc(x - Math.sin(a) * s + Math.cos(a + t) * 3, y + Math.cos(a) * s + Math.sin(a + t) * 3, 1.1, 0, 7); d.fill() } } }
    g.drawImage(d.canvas, 0, 0); blots(g, w, h, rnd, 90, '12,11,10', 16, 130, .85); blots(g, w, h, rnd, 700, '0,0,0', 1, 5, .9); for (let i = 0; i < 26; i++) { const wide = 2 + rnd() ** 2 * 6, a = rnd() * 6.3; let e = [rnd() * w, rnd() * h]; for (let j = 0; j < 4; j++) { const s = 7000 + i * 9 + j, from = e, t = a + (rnd() - .5) * 1.3; g.strokeStyle = 'rgba(8,8,8,.42)'; g.lineWidth = wide * 2.6 * (1 - j * .2); crack(g, seeded(s), ...from, 8, 20, t); g.strokeStyle = '#000'; g.lineWidth = 3 + wide * (1 - j * .2); e = crack(g, seeded(s), ...from, 8, 20, t) } }
    grain(g, w, h, rnd, 26) }
  // its edge has lost pieces
  const broken = (g, W, D) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), side = Math.max(Math.abs(x) - W / 2, Math.abs(y) - D / 2), n = noise(x * 2.3 + 9, y * 2.3, z * 2), c = Math.max(0, n - .42) * 1.1 * Math.max(0, 1 + side / .2); if (c > 0) { p.setX(i, x * (1 - c * .1)); p.setY(i, y * (1 - c * .1)); if (z > .3) p.setZ(i, z - c * .5) } } g.computeVertexNormals(); return g }
  function build(tall, H) {
    near.clear(); const t = room.tables[tall ? 'tall' : 'wide'], [W, D] = t.size, px = t.pixels, k = px / W, ph = Math.round(D * k), r = seeded(t.seed), bw = t.book.half, bh = H / 2 + .02
    const paths = []; for (let i = 0; i < t.lines; i++) { const side = r() < t.upward ? 1 : 0, sg = r() < .5 ? -1 : 1, p = side ? [(r() * 2 - 1) * bw * .95, sg * bh] : [sg * bw, (r() * 2 - 1) * bh * .95], out = side ? [0, sg] : [sg, 0], room = side ? D / 2 - bh : W / 2 - bw, a = room * (.12 + r() * .35), b = room * (.15 + r() * .3) * (r() < .5 ? -1 : 1), c = room * (.1 + r() * .3), q = [p]
      const go = (x, y) => q.push([q.at(-1)[0] + x, q.at(-1)[1] + y]); go(out[0] * a, out[1] * a); go(out[0] * Math.abs(b) + out[1] * b, out[1] * Math.abs(b) + out[0] * b); go(out[0] * c, out[1] * c); paths.push(q.map(([x, y]) => [(x + W / 2) * k, (D / 2 - y) * k])) }
    const top = paint(px, ph, (g, w, h) => { g.drawImage(S1.image, 0, 0, w, h); g.lineCap = g.lineJoin = 'round'; for (const [c, o, l] of [['rgba(0,0,0,.85)', -2, 7], ['rgba(196,142,70,.55)', 0, 3]]) { g.strokeStyle = c; g.lineWidth = l; for (const p of paths) { g.beginPath(); p.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x + o, y + o)); g.stroke(); const e = p.at(-1); g.beginPath(); g.arc(e[0] + o, e[1] + o, 7, 0, 7); g.stroke() } g.strokeRect(22 + o, 22 + o, w - 44, h - 44); g.strokeRect(34 + o, 34 + o, w - 68, h - 68) } weather(g, w, h, k, H) })
    const slab = new T.Mesh(broken(new T.BoxGeometry(W, D, 1.1, 48, 34, 4), W, D), [S1, S1, S1, S1, 0, S1].map(m => A.old(mat({ map: m || top, roughness: .95 }), m ? { film: .5 } : { dust: .22, film: .9 }))); slab.position.z = -.89; slab.receiveShadow = slab.castShadow = true; near.add(slab)
    const run = new T.Mesh(new T.PlaneGeometry(W, D), glow(L.TRACE, { uMap: { value: paint(px, ph, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.lineCap = 'round'; traces(g, paths, 3.2) }, false) }, uRest: { value: .1 } })); run.material.depthTest = true; run.position.z = -.335; near.add(run)
    ;({ flames, cables } = put(near, t.things, H)); A.litter(near, W, D, t.clear, H / 2 + .12, -.34, rubble); A.settle(near)
  }
  const rubble = A.old(mat({ map: S1, roughness: .95 }), { film: .5 }); put(G, room.things, 0); G.add(A.motes); A.settle(G)
  const q = new T.Vector3()
  return { build, draw(s, book, open, tall) {
    runs.uWarm.value = (1 - s.dim * .75) * (1 - s.charge * .5); S0.draw(s); G.children.forEach(c => { if (c !== near && c !== floor) c.visible = s.front < .97 })
    for (const f of flames) { const i = f.userData, n = Math.sin(s.time * 9 + i * 7) * Math.sin(s.time * 5.3 + i); f.scale.set(.25 + .016 * n, .5 + .07 * n, 1); f.material.opacity = (1 - s.dim * .45) * (1 - s.charge * .9) }
    for (const c of cables) { const x = !tall && c.x < -1 ? c.x * open + .04 * (1 - open) : c.x; book.localToWorld(c.u.uA.value.set(x, c.y, -.2)); book.localToWorld(q.set(x * 1.35 + (x ? 0 : c.u.uD.value.x * .1), c.y * 1.4, -.5)); c.u.uB.value.copy(q); c.u.uB.value.z = Math.max(q.z, -.2) } } }
}
