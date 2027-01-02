// The place around the book: an altar with lines of light, and stone servers standing in the mist.
// What stands where is in data/room.json. Here it is only built.
import { join } from './join.js'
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
export function* world(T, S, { paint, blots, grain, glow, U, mat, iron, around, A, room, deep }) {
  const G = new T.Group(); S.add(G)
  // stone
  const stone = (seed, base) => paint(512, 512, (g, w, h) => { const rnd = seeded(seed); g.fillStyle = base; g.fillRect(0, 0, w, h); blots(g, w, h, rnd, 130, '0,0,0', 12, 90, .5); blots(g, w, h, rnd, 90, '120,140,146', 6, 50, .13); for (let i = 0; i < 26; i++) { let x = rnd() * w, y = rnd() * h; g.strokeStyle = `rgba(0,0,0,${.2 + rnd() * .5})`; g.lineWidth = .5 + rnd(); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 9; k++) g.lineTo(x += (rnd() - .5) * 50, y += (rnd() - .35) * 34); g.stroke() } grain(g, w, h, rnd, 22) })
  const made = k => stone(room.stone[k].seed, room.stone[k].color), S1 = made('table'); yield; const S2 = made('floor'), F = room.floor; S1.wrapS = S1.wrapT = S2.wrapS = S2.wrapT = T.RepeatWrapping
  const floor = new T.Mesh(new T.PlaneGeometry(F.size, F.size), mat({ map: S2, roughness: F.roughness })); S2.repeat.set(F.repeat, F.repeat); floor.position.z = F.high; G.add(floor)
  yield; const S0 = yield* stones(T, G, { paint, blots, grain, glow, U, mat, stone: S1, iron, around, A, room, deep }); S0.dusk(floor.material, U)
  room.mist.forEach(({ at, size, strong }, i) => { const m = new T.Mesh(new T.PlaneGeometry(...size), glow(L.MIST, { uHow: { value: strong }, uSeed: { value: i * 3.7 } })); m.material.depthTest = true; m.rotation.x = Math.PI / 2; m.position.set(...at); m.renderOrder = 1; G.add(m) })
  // what depends on the shape of the screen: altar, lines, candles, cables
  const near = new T.Group(); G.add(near); let cables = [], flames = []; const runs = { uWarm: { value: 1 } }, stuff = things(T, { A, mat, glow, stuff: room.stuff, warm: runs.uWarm, floor: room.floor.high, dark: room.air.fog })
  // the table is painted like a box that was unfolded: the top in the middle, the four sides around it. So a line that leaves the top goes on down the side
  const THICK = 1.1, HIGH = .55, smooth = (a, b, x) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u) }
  // after all that time: cracks, green copper, and dust everywhere but where the book has lain
  const weather = function* (g, w, h, k, H, W, D) { const rnd = seeded(83), X = x => w / 2 + x * k, Y = y => h / 2 - y * k; blots(g, w, h, rnd, 120, '10,10,10', 30, 170, .7); blots(g, w, h, rnd, 60, '54,98,84', 6, 40, .5)
    for (let i = 0; i < 38; i++) { const s = [rnd() * w, rnd() * h], a = rnd() * 6.3; g.strokeStyle = 'rgba(0,0,0,.95)'; g.lineWidth = 2 + rnd() * 5; let e = s; for (let j = 0; j < 3; j++) { e = crack(g, rnd, ...e, 9, 19, a + (rnd() - .5)); g.lineWidth *= .62 } } yield
    const d = document.createElement('canvas').getContext('2d'); d.canvas.width = w; d.canvas.height = h; d.fillStyle = 'rgba(96,90,78,.16)'; d.fillRect(X(-W / 2), Y(D / 2), W * k, D * k); blots(d, w, h, rnd, 260, '132,124,108', 14, 110, .5); blots(d, w, h, rnd, 70, '60,52,42', 12, 80, .4); d.globalCompositeOperation = 'destination-out'
    d.filter = 'blur(5px)'; d.fillStyle = 'rgba(0,0,0,.93)'; d.save(); d.translate(X(.03), Y(-.02)); d.rotate(.018); d.fillRect(-1.05 * k, -(H / 2 + .04) * k, 2.1 * k, (H + .08) * k); d.restore(); d.filter = 'none'; blots(d, w, h, rnd, 60, '0,0,0', 10, 60, .8); yield
    // something small walked here, long ago
    for (let n = 0; n < 2; n++) { let x = X(W * (n ? .47 : -.46)), y = Y(D * (n ? .2 : -.12)), a = n ? 2.7 : .35; d.fillStyle = 'rgba(0,0,0,.7)'; for (let i = 0; i < 26; i++) { a += (rnd() - .5) * .35; x += Math.cos(a) * 13; y += Math.sin(a) * 13; const s = i % 2 ? 4.5 : -4.5; for (const t of [-.5, 0, .5]) { d.beginPath(); d.arc(x - Math.sin(a) * s + Math.cos(a + t) * 3, y + Math.cos(a) * s + Math.sin(a + t) * 3, 1.1, 0, 7); d.fill() } } }
    g.drawImage(d.canvas, 0, 0); blots(g, w, h, rnd, 110, '12,11,10', 16, 130, .85); blots(g, w, h, rnd, 900, '0,0,0', 1, 5, .9); yield
    // water ran over the edge, and the edge itself is rubbed pale
    const [l, t, r, b] = [X(-W / 2), Y(D / 2), X(W / 2), Y(-D / 2)]; for (let i = 0; i < 150; i++) { const way = i % 4, u = rnd(), n = (.15 + rnd() * .85) * THICK * k, [x, y] = way < 2 ? [l + u * (r - l), way ? b : t] : [way > 2 ? r : l, t + u * (b - t)], [dx, dy] = [[0, -1], [0, 1], [-1, 0], [1, 0]][way], q = g.createLinearGradient(x, y, x + dx * n, y + dy * n), c = ['6,8,8', '96,50,22', '6,8,8', '70,104,88', '150,142,122'][i % 5], o = 3 + rnd() * 13; q.addColorStop(0, `rgba(${c},${.25 + rnd() * .4})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(Math.min(x, x + dx * n) - (dx ? 0 : o / 2), Math.min(y, y + dy * n) - (dy ? 0 : o / 2), dx ? n : o, dy ? n : o) }
    for (let i = 0; i < 260; i++) { const way = i % 4, u = rnd(), j = (rnd() - .5) * 9, n = 8 + rnd() * 46, [x, y] = way < 2 ? [l + u * (r - l), (way ? b : t) + j] : [(way > 2 ? r : l) + j, t + u * (b - t)]; g.strokeStyle = `rgba(${i % 3 ? '158,154,138' : '0,0,0'},${.15 + rnd() * .4})`; g.lineWidth = 1 + rnd() * 3; crack(g, rnd, x, y, 3, n / 3, way < 2 ? 0 : 1.57) }
    for (let i = 0; i < 30; i++) { const wide = 2 + rnd() ** 2 * 6, a = rnd() * 6.3; let e = [rnd() * w, rnd() * h]; for (let j = 0; j < 4; j++) { const s = 7000 + i * 9 + j, from = e, t = a + (rnd() - .5) * 1.3; g.strokeStyle = 'rgba(8,8,8,.42)'; g.lineWidth = wide * 2.6 * (1 - j * .2); crack(g, seeded(s), ...from, 8, 20, t); g.strokeStyle = '#000'; g.lineWidth = 3 + wide * (1 - j * .2); e = crack(g, seeded(s), ...from, 8, 20, t) } } yield
    grain(g, w, h, rnd, 26) }
  // its edge has lost pieces, but not where a candle stands. How much is gone at a place, 0 to 1:
  const gone = (x, y, z, W, D, feet) => { const side = Math.max(Math.abs(x) - W / 2, Math.abs(y) - D / 2), c = Math.max(0, noise(x * 2.3 + 9, y * 2.3, z * 2) - .42) * 1.1 * Math.max(0, 1 + side / .2); return c && feet.reduce((q, [a, b]) => q * smooth(.26, .55, Math.hypot(x - a, y - b)), c) }
  const block = (W, D, feet) => { const g = new T.BoxGeometry(W, D, THICK, 48, 34, 5), p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv, [w, d] = [W + 2 * THICK, D + 2 * THICK]
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), down = HIGH - z, nx = Math.round(n.getX(i)), ny = Math.round(n.getY(i)); uv.setXY(i, (x + nx * down) / w + .5, (y + ny * down) / d + .5); const c = gone(x, y, z, W, D, feet); if (c > 0) { p.setX(i, x * (1 - c * .1)); p.setY(i, y * (1 - c * .1)); if (z > .3) p.setZ(i, z - c * .5) } } g.computeVertexNormals(); return g }
  /** A line that reaches the edge bends over it and goes on down the side. It ends where it still has stone under it. */
  const over = (q, W, D, r) => { const half = [W / 2, D / 2]; for (let i = 1; i < q.length; i++) { const a = q[i - 1], b = q[i]; for (const k of [0, 1]) { const lim = half[k] - (i === q.length - 1 ? .16 : 0); if (Math.abs(b[k]) <= lim) continue; const s = Math.sign(b[k]), u = Math.abs(b[k] - a[k]) < .001 ? 0 : (s * half[k] - a[k]) / (b[k] - a[k]), o = 1 - k, side = a[o] + (b[o] - a[o]) * Math.max(0, Math.min(1, u))
      if (Math.abs(side) > half[o] - .3) { const t = Math.max(.05, Math.min(1, (half[k] - .22 - Math.abs(a[k])) / Math.max(.01, Math.abs(b[k] - a[k])))); return [...q.slice(0, i), [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t].map((v, n) => Math.sign(v) * Math.min(Math.abs(v), half[n] - .2))] }
      const jog = Math.max(.3 - half[o] - side, Math.min(half[o] - .3 - side, (r() < .5 ? -1 : 1) * (.06 + r() * .2))), d1 = .1 + r() * .24, d2 = d1 + Math.abs(jog), d3 = Math.min(THICK - .12, d2 + .08 + r() * .45), at = (d, e) => { const v = []; v[k] = s * (half[k] + d); v[o] = side + e; return v }; return [...q.slice(0, i), at(0, 0), at(d1, 0), at(d2, jog), at(d3, jog)] } } return q }
  function* build(tall, H) {
    near.clear(); const t = room.tables[tall ? 'tall' : 'wide'], [W, D] = t.size, [Wu, Du] = [W + 2 * THICK, D + 2 * THICK], px = t.pixels, k = px / Wu, ph = Math.round(Du * k), r = seeded(t.seed), bw = t.book.half, bh = H / 2 + .02, feet = t.things.filter(q => q.is === 'candle' || q.is === 'stump').map(q => q.at)
    const paths = []; for (let i = 0; i < t.lines; i++) { const side = r() < t.upward ? 1 : 0, sg = r() < .5 ? -1 : 1, p = side ? [(r() * 2 - 1) * bw * .95, sg * bh] : [sg * bw, (r() * 2 - 1) * bh * .95], out = side ? [0, sg] : [sg, 0], room = side ? D / 2 - bh : W / 2 - bw, a = room * (.12 + r() * .35), b = room * (.15 + r() * .3) * (r() < .5 ? -1 : 1), c = room * (.1 + r() * .3) + (r() < t.over ? room : 0), q = [p]
      const go = (x, y) => q.push([q.at(-1)[0] + x, q.at(-1)[1] + y]); go(out[0] * a, out[1] * a); go(out[0] * Math.abs(b) + out[1] * b, out[1] * Math.abs(b) + out[0] * b); go(out[0] * c, out[1] * c); paths.push(over(q, W, D, r).map(([x, y]) => [(x + Wu / 2) * k, (Du / 2 - y) * k])) }
    const top = yield* paint.slow(px, ph, function* (g, w, h) { const e = THICK * k; g.drawImage(S1.image, 0, 0, w, h); g.lineCap = g.lineJoin = 'round'; for (const [c, o, l] of [['rgba(0,0,0,.85)', -2, 7], ['rgba(196,142,70,.55)', 0, 3]]) { g.strokeStyle = c; g.lineWidth = l; for (const p of paths) { g.beginPath(); p.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x + o, y + o)); g.stroke(); const e = p.at(-1); g.beginPath(); g.arc(e[0] + o, e[1] + o, 7, 0, 7); g.stroke() } for (const q of [22, 34]) g.strokeRect(e + q + o, e + q + o, w - 2 * (e + q), h - 2 * (e + q)) } yield* weather(g, w, h, k, H, W, D) }); yield
    const shape = block(W, D, feet), slab = new T.Mesh(shape, A.old(stuff.near(mat({ map: top, roughness: .95, color: '#c4c6c6' })), { dust: .2, film: .7 })); slab.position.z = -.89; slab.receiveShadow = slab.castShadow = true; near.add(slab); yield
    // the light in the lines lies on the same broken stone, a hair above it
    const skin = shape.clone(), p = skin.attributes.position, n = skin.attributes.normal; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + n.getX(i) * .006, p.getY(i) + n.getY(i) * .006, p.getZ(i) + n.getZ(i) * .006)
    const run = new T.Mesh(skin, glow(L.TRACE, { uMap: { value: paint(px, ph, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.lineCap = 'round'; traces(g, paths, 3.2) }, false) }, uRest: { value: .16 } })); run.material.depthTest = true; run.position.z = -.89; near.add(run); yield
    ;({ flames, cables } = yield* stuff.put(near, t.things, H, t.size)); A.litter(near, W, D, t.clear, H / 2 + .12, -.34, rubble, (x, y) => Math.abs(x) < W / 2 - .1 && Math.abs(y) < D / 2 - .1 && [[0, 0], [.12, 0], [-.12, 0], [0, .12], [0, -.12]].every(([a, b]) => gone(x + a, y + b, HIGH, W, D, feet) < .012)); yield; join(T, near); A.settle(near)
  }
  const rubble = A.old(stuff.near(mat({ map: S1, roughness: .95 })), { film: .5 }); yield* stuff.put(G, room.things, 0); G.add(A.motes); join(T, G); A.settle(G); yield
  const q = new T.Vector3()
  return { G, near, build, draw(s, book, open, tall) {
    runs.uWarm.value = (1 - s.dim * .75) * (1 - s.charge * .5); S0.draw(s); G.children.forEach(c => { if (c !== near && c !== floor) c.visible = s.front < .97 })
    stuff.fire(flames, s.time, (1 - s.dim * .6) * (1 - s.charge * .9))
    // a cable stays in the spine or in the edge of the book. It never moves along with the cover: the cover comes down on it
    for (const c of cables) { const P = c.u.uP.value, left = !tall && c.x < -1, x = left ? -.13 : c.x, low = -.34 + c.u.uThick.value; book.localToWorld(P[0].set(x, c.y, -.2)); book.localToWorld(P[1].set(left ? -.8 : x + Math.sign(x) * .35 + (x ? 0 : c.dx * .35), c.y + c.dy * .35, -.3)); P[1].z = Math.max(P[1].z, low); c.u.uLong.value = P[0].distanceTo(P[2]) + 6.5 } } }
}
