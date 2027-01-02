// The eye of the cover and the machine it sits in. It is made before everything else: while the rest of the book comes, it sleeps alone in the dark.
import { seeded } from '../engine/values.js'
import { worn, weld } from './old.js'
import * as L from './light.js'
export const EYE_AT = [1.03, -.2, .33], SIZE = .7 // its middle on the cover, and half its width with the iron

/** A wheel with teeth. hurt: how many of them are broken or worn down, 0 to 1. */
export const wheel = (T, r, n, deep, thick, bore, hurt = 0, seed = 1) => {
  const f = new T.Shape(), rnd = seeded(seed), b = new T.Path(), step = 6.2832 / n
  for (let i = 0; i < n; i++) { const lost = rnd() < hurt * .16, low = () => r - deep * (lost ? .7 + rnd() * .35 : hurt * rnd() ** 2 * .6), foot = () => r - deep * (1 - hurt * .25 * (rnd() - .3)), put = (a, q) => f[i || a ? 'lineTo' : 'moveTo'](Math.cos((i + a) * step) * q, Math.sin((i + a) * step) * q), off = () => hurt * (rnd() - .5) * .1; put(0, foot()); put(.06 + off(), low()); put(.25 + off(), low()); put(.44 + off(), low()); put(.52, foot()); put(.76, foot()) }
  f.closePath(); b.absarc(0, 0, bore, 0, 6.2832, true); f.holes.push(b); const e = hurt ? .007 : .004; return weld(T, new T.ExtrudeGeometry(f, { depth: thick, bevelSize: e, bevelThickness: e, bevelSegments: hurt ? 2 : 1, curveSegments: 40 }))
}
/** Many small heads of pins in one go: [x, y, z, size]. */
export const pins = (T, to, m, list) => { const I = new T.InstancedMesh(worn(new T.SphereGeometry(.026, 10, 7), .003, 40), m, list.length), M = new T.Matrix4(); list.forEach(([x, y, z, r], i) => I.setMatrixAt(i, M.makeScale(r, r, r * .8).setPosition(x, y, z))); I.castShadow = I.receiveShadow = true; I.frustumCulled = false; to.add(I); return I }

export function machine(T, { glow, mat, around, A, iron: ironMap, brass: brassMap, hurt, tick }) {
  const iron = A.old(mat({ ...ironMap, envMap: around, envMapIntensity: .7 }), { kind: 'iron' }), brass = A.old(mat({ ...brassMap, envMap: around, envMapIntensity: .8 }), { kind: 'brass' }), copper = A.old(mat({ color: '#8a4a26', metalness: 1, roughness: .55, envMap: around, envMapIntensity: .7 }), { kind: 'copper' })
  const G = new T.Group(), at = (g, m, x, y, z = 0, turn = 0) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); q.rotation.z = turn; q.castShadow = q.receiveShadow = true; G.add(q); return q }, ring = (r, t, m, z) => at(worn(new T.TorusGeometry(r, t, 12, 120), .004 + .005 * hurt, 13, r * 9), m, 0, 0, z)
  G.position.set(...EYE_AT); const big = at(wheel(T, .66, 44, .04, .022, .5, hurt, 5), iron, 0, 0, .006), inner = at(wheel(T, .535, 60, .018, .016, .47, hurt, 9), brass, 0, 0, .066); ring(.55, .05, iron, .03); ring(.475, .03, brass, .05); ring(.43, .016, copper, .075)
  big.userData.moves = inner.userData.moves = true
  const studs = [[], []], round = (n, r, z, size, m, off = 0) => { for (let i = 0; i < n; i++) { const a = i / n * 6.2832 + off; studs[m(i)].push([Math.cos(a) * r, Math.sin(a) * r, z, size]) } }
  round(9, .57, .075, .8, i => i % 2, .2); round(36, .612, .034, .32, () => 0, .09); round(24, .475, .083, .26, () => 1, .05)
  // three arms that once held the eye in its place. Each has broken off somewhere else
  const rnd = seeded(31), tube = (pts, r, n, dent = .003) => worn(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q => new T.Vector3(...q))), n, r, 8), dent, 26, r * 90)
  for (let i = 0; i < 3; i++) { const a = i / 3 * 6.2832 + .2, far = [.84, .735, .79][i], c = Math.cos(a), s = Math.sin(a); at(worn(new T.BoxGeometry(.19 - .02 * i, .088, .07, 12, 7, 5), .006 + .009 * hurt, 15, i * 3), i % 2 ? iron : brass, c * .62, s * .62, .03, a + .06 * (i - 1)); at(tube([[.6, 0, .04], [.7, .004, .042], [far - .03, .012 * (i - 1), .04], [far, .026 * (i - 1), .032]], .017, 10, .005), copper, 0, 0, 0, a); studs[i % 2].push([c * .655, s * .655, .068, .62], [c * .585 - s * .02, s * .585 + c * .02, .068, .5]) }
  // wire, wound around the ring where it had cracked
  for (const [from, turns] of [[1.05, 9], [3.5, 6], [5.3, 4]]) { const n = turns * 10, pts = Array.from({ length: n + 1 }, (_, i) => { const k = i / 10 * 6.2832, a = from + i / 10 * .024 + .006 * Math.sin(i), q = .053 + rnd() * .004; return [Math.cos(a) * (.55 + Math.cos(k) * q), Math.sin(a) * (.55 + Math.cos(k) * q), .03 + Math.sin(k) * q] }); at(tube(pts, .0055, n * 2, .001), copper, 0, 0, 0) }
  // claws that hold the glass
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.2832 + .62, c = new T.CatmullRomCurve3([[.53, .05], [.5, .115], [.45, .13], [.405, .105]].map(([r, z]) => new T.Vector3(r, 0, z))); at(worn(new T.TubeGeometry(c, 10, .015 + .005 * (i % 3), 8), .003 + .004 * hurt, 30, i), i % 3 ? iron : copper, 0, 0, 0, a); studs[1].push([Math.cos(a) * .405, Math.sin(a) * .405, .105, .55]) }
  // the eye itself: a dome of glass over blades
  const d = new T.RingGeometry(.0001, .46, 72, 14), p = d.attributes.position, uv = d.attributes.uv; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / .46, y = p.getY(i) / .46; uv.setXY(i, x * .5 + .5, y * .5 + .5); p.setZ(i, .085 * Math.sqrt(Math.max(0, 1 - x * x - y * y))) }
  const eye = at(d, glow(L.EYE), 0, 0, .035); eye.castShadow = false; Object.assign(eye.material, { depthTest: true, depthWrite: true, transparent: false, blending: T.NormalBlending })
  studs.forEach((list, m) => pins(T, G, m ? brass : iron, list))
  // the wheels do not glide, they tick: half a tooth, a small jump back, then rest
  return { G, iron, brass, copper, turn(time, wake) { const t = time / tick, f = Math.min(1, (t % 1) * 5), n = Math.floor(t) + f * f * (3 - 2 * f) + .22 * Math.sin(f * 3.1416) * f; big.rotation.z = -n * 3.1416 / 44 - wake * .36; inner.rotation.z = n * 3.1416 / 60 + wake * .66 } }
}
