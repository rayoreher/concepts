// The shape of every kind of thing that data/room.json may name. Where they stand, and how many there are, is not decided here.
import { worn } from './old.js'
import { KINDS } from './room.js'
import * as L from './light.js'
const UP = Math.PI / 2, rad = d => d * Math.PI / 180, TOP = -.34 // the top of the table

export function things(T, { A, mat, glow, paint, stuff, warm }) {
  const { film, ...waxy } = stuff.wax, wax = A.old(mat(waxy), { film }), soot = mat(stuff.soot), mesh = (to, g, m, x, y, z) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); to.add(q); return q }, rod = (...a) => new T.CylinderGeometry(...a).rotateX(UP)
  const fire = paint(64, 128, (g, w, h) => { const q = g.createRadialGradient(w / 2, h * .68, 1, w / 2, h * .6, w * .5); q.addColorStop(0, '#fff6dc'); q.addColorStop(.25, '#ffc061'); q.addColorStop(.6, 'rgba(210,80,16,.45)'); q.addColorStop(1, 'rgba(120,20,0,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(w / 2, 2); g.bezierCurveTo(w * .62, h * .36, w * .95, h * .55, w * .8, h * .8); g.bezierCurveTo(w * .7, h, w * .3, h, w * .2, h * .8); g.bezierCurveTo(w * .05, h * .55, w * .38, h * .36, w / 2, 2); g.fill() })
  const hose = new T.PlaneGeometry(Math.PI * 2, 1, 9, 54); hose.translate(Math.PI, .5, 0)
  const make = {
    candle(to, { at: [x, y], high: h }, i, { flames }) {
      mesh(to, worn(rod(.085, .1, h, 18, 8), .012, 7, i), wax, x, y, TOP + h / 2).castShadow = true; mesh(to, worn(rod(.15, .23, .03, 24), .025, 5, i), wax, x, y, TOP + .01)
      for (let d = 0; d < 4; d++) { const a = i * 2 + d * 1.7; mesh(to, new T.CapsuleGeometry(.018, h * (.2 + .15 * d), 3, 6).rotateX(UP), wax, x + Math.cos(a) * .088, y + Math.sin(a) * .088, TOP + h * (.8 - .08 * d)) }
      const f = new T.Sprite(new T.SpriteMaterial({ map: fire, blending: T.AdditiveBlending, depthWrite: false, fog: false })); f.material.color.setRGB(...stuff.flame); f.position.set(x, y, TOP + h + .17); f.renderOrder = 3; f.userData = i; to.add(f); flames.push(f) },
    stump(to, { at: [x, y], high: h }) {
      mesh(to, worn(rod(.07, .12, h, 16, 3), .03, 7, x), wax, x, y, TOP + h / 2).castShadow = true; mesh(to, worn(rod(.16, .24, .025, 24), .03, 4, y), wax, x, y, TOP + .008).receiveShadow = true
      mesh(to, new T.CylinderGeometry(.006, .008, .06, 5).rotateX(UP + .5), soot, x, y, TOP + .02 + h) },
    web(to, { at, size, turn, tip, look }) { A.spin(to, ...at, size, rad(turn), rad(tip), look) },
    cable(to, { from: [x, y], to: [X, Y], over, thick }, i, { cables, H }) {
      const V = (...a) => ({ value: new T.Vector3(...a) }), u = { uA: V(), uB: V(), uC: V(X * .62, Y * .7, over), uD: V(X, Y, -1.3), uThick: { value: thick }, uSeed: { value: i * .37 % 1 }, uWarm: warm }, c = mesh(to, hose, glow(L.CABLE, u), 0, 0, 0)
      Object.assign(c.material, { transparent: false, depthWrite: true, depthTest: true, blending: T.NormalBlending }); c.frustumCulled = false; cables.push({ u, x, y: y * H }) }
  }
  for (const k in KINDS) if (!make[k]) throw Error(`things.js cannot make a "${k}"`)
  /** Puts a list of things into a group. Gives back what moves. */
  return (to, list, H) => { const moving = { flames: [], cables: [], H }, n = {}; for (const t of list) make[t.is](to, t, (n[t.is] = (n[t.is] ?? -1) + 1), moving); return moving }
}
