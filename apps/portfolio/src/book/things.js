// The shape of every kind of thing that data/room.json may name. Where they stand, and how many there are, is not decided here.
import { candles } from './candles.js'
import { KINDS } from './room.js'
import * as L from './light.js'
const rad = d => d * Math.PI / 180

export function things(T, { A, mat, glow, stuff, warm, floor, dark }) {
  const wax = candles(T, { A, mat, glow, stuff, warm }), mesh = (to, g, m, x, y, z) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); to.add(q); return q }
  const hose = new T.PlaneGeometry(Math.PI * 2, 1, 9, 84); hose.translate(Math.PI, .5, 0)
  const make = {
    ...wax.make,
    web(to, { at, size, turn, tip, look }) { A.spin(to, ...at, size, rad(turn), rad(tip), look) },
    cable(to, { from: [x, y], to: [X, Y], over, thick }, i, { cables, H, size: [W, D] }) {
      const P = Array.from({ length: 7 }, () => new T.Vector3()), u = { uP: { value: P }, uLong: { value: 9 }, uDark: { value: new T.Color(dark) }, uThick: { value: thick }, uSeed: { value: i * .37 % 1 }, uWarm: warm }, c = mesh(to, hose, glow(L.CABLE, u), 0, 0, 0)
      Object.assign(c.material, { transparent: true, depthWrite: true, depthTest: true, blending: T.NormalBlending }); c.frustumCulled = false
      // from the book to the edge of the table, over it, down, and along the floor into the dark
      const far = Math.hypot(X, Y), dx = X / far, dy = Y / far, k = Math.min(W / 2 / Math.abs(dx), D / 2 / Math.abs(dy)), up = -.34 + thick, low = floor + thick, bend = (i % 2 ? 1 : -1) * .5
      P[2].set(dx * (k - .12), dy * (k - .12), up + over * .2 + .03); P[3].set(dx * (k + .2), dy * (k + .2), up - .42); P[4].set(dx * (k + .75) - dy * bend * .3, dy * (k + .75) + dx * bend * .3, low); P[5].set(dx * (k + 2.4) + dy * bend, dy * (k + 2.4) - dx * bend, low); P[6].set(dx * (k + 5.2) - dy * bend, dy * (k + 5.2) + dx * bend, low)
      cables.push({ u, x, y: y * H, dx, dy }) }
  }
  for (const k in KINDS) if (!make[k]) throw Error(`things.js cannot make a "${k}"`)
  /** Puts a list of things into a group. Gives back what moves. */
  return { near: wax.near, fire: wax.draw, *put(to, list, H, size = [1, 1]) { const moving = { flames: [], cables: [], H, size }, n = {}; for (const t of list) { make[t.is](to, t, (n[t.is] = (n[t.is] ?? -1) + 1), moving); yield } return moving } }
}
