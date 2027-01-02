// The shape of every kind of thing that data/room.json may name. Where they stand, and how many there are, is not decided here.
import { candles } from './candles.js'
import { KINDS } from './room.js'
import * as L from './light.js'
const rad = d => d * Math.PI / 180

export function things(T, { A, mat, glow, stuff, warm }) {
  const wax = candles(T, { A, mat, glow, stuff, warm }), mesh = (to, g, m, x, y, z) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); to.add(q); return q }
  const hose = new T.PlaneGeometry(Math.PI * 2, 1, 9, 54); hose.translate(Math.PI, .5, 0)
  const make = {
    ...wax.make,
    web(to, { at, size, turn, tip, look }) { A.spin(to, ...at, size, rad(turn), rad(tip), look) },
    cable(to, { from: [x, y], to: [X, Y], over, thick }, i, { cables, H }) {
      const V = (...a) => ({ value: new T.Vector3(...a) }), u = { uA: V(), uB: V(), uC: V(X * .62, Y * .7, over), uD: V(X, Y, -1.3), uThick: { value: thick }, uSeed: { value: i * .37 % 1 }, uWarm: warm }, c = mesh(to, hose, glow(L.CABLE, u), 0, 0, 0)
      Object.assign(c.material, { transparent: false, depthWrite: true, depthTest: true, blending: T.NormalBlending }); c.frustumCulled = false; cables.push({ u, x, y: y * H }) }
  }
  for (const k in KINDS) if (!make[k]) throw Error(`things.js cannot make a "${k}"`)
  /** Puts a list of things into a group. Gives back what moves. */
  return { near: wax.near, fire: wax.draw, *put(to, list, H) { const moving = { flames: [], cables: [], H }, n = {}; for (const t of list) { make[t.is](to, t, (n[t.is] = (n[t.is] ?? -1) + 1), moving); yield } return moving } }
}
