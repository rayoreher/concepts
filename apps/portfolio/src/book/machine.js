// The eye of the cover and the machine it sits in. It is made before everything else: while the rest of the book comes, it sleeps alone in the dark.
import { worn } from './old.js'
import * as L from './light.js'
export const EYE_AT = [1.03, -.2, .33], SIZE = .7 // its middle on the cover, and half its width with the iron

/** A wheel with teeth. */
export const wheel = (T, r, n, deep, thick, bore) => { const f = new T.Shape(), k = n * 4; for (let i = 0; i < k; i++) { const a = i / k * 6.2832, q = i % 4 < 2 ? r : r - deep; f[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q) } f.closePath(); const b = new T.Path(); b.absarc(0, 0, bore, 0, 6.2832, true); f.holes.push(b); return new T.ExtrudeGeometry(f, { depth: thick, bevelSize: .004, bevelThickness: .004, bevelSegments: 1, curveSegments: 40 }) }
/** Many small heads of pins in one go: [x, y, z, size]. */
export const pins = (T, to, m, list) => { const I = new T.InstancedMesh(worn(new T.SphereGeometry(.026, 10, 7), .003, 40), m, list.length), M = new T.Matrix4(); list.forEach(([x, y, z, r], i) => I.setMatrixAt(i, M.makeScale(r, r, r * .8).setPosition(x, y, z))); I.castShadow = I.receiveShadow = true; I.frustumCulled = false; to.add(I); return I }

export function machine(T, { glow, mat, around, A, iron: ironMap, brass: brassMap }) {
  const iron = A.old(mat({ ...ironMap, envMap: around, envMapIntensity: 1.1 }), { kind: 'iron' }), brass = A.old(mat({ ...brassMap, envMap: around, envMapIntensity: 1.2 }), { kind: 'brass' }), copper = A.old(mat({ color: '#8a4a26', metalness: 1, roughness: .55, envMap: around, envMapIntensity: 1 }), { kind: 'copper' })
  const G = new T.Group(), at = (g, m, x, y, z = 0, turn = 0) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); q.rotation.z = turn; q.castShadow = q.receiveShadow = true; G.add(q); return q }, ring = (r, t, m, z) => at(worn(new T.TorusGeometry(r, t, 12, 90), .004, 10, r * 9), m, 0, 0, z)
  G.position.set(...EYE_AT); const big = at(wheel(T, .66, 44, .04, .022, .5), iron, 0, 0, .006), inner = at(wheel(T, .535, 60, .018, .016, .47), brass, 0, 0, .066); ring(.55, .05, iron, .03); ring(.475, .03, brass, .05); ring(.43, .016, copper, .075)
  const studs = [[], []], round = (n, r, z, size, m, off = 0) => { for (let i = 0; i < n; i++) { const a = i / n * 6.2832 + off; studs[m(i)].push([Math.cos(a) * r, Math.sin(a) * r, z, size]) } }
  round(9, .57, .075, .8, i => i % 2, .2); round(36, .612, .034, .32, () => 0, .09); round(24, .475, .083, .26, () => 1, .05)
  for (let i = 0; i < 3; i++) { const a = i / 3 * 6.2832 + .2; at(new T.BoxGeometry(.2, .085, .075), i % 2 ? iron : brass, Math.cos(a) * .62, Math.sin(a) * .62, .03, a); at(new T.CylinderGeometry(.018, .018, .2, 10).rotateZ(Math.PI / 2), copper, Math.cos(a) * .72, Math.sin(a) * .72, .04, a) }
  // claws that hold the glass
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.2832 + .62, c = new T.CatmullRomCurve3([[.53, .05], [.5, .115], [.45, .13], [.405, .105]].map(([r, z]) => new T.Vector3(r, 0, z))); at(worn(new T.TubeGeometry(c, 10, .016 + .004 * (i % 3), 7), .003, 30, i), i % 3 ? iron : copper, 0, 0, 0, a); studs[1].push([Math.cos(a) * .405, Math.sin(a) * .405, .105, .55]) }
  // the eye itself: a dome of glass over blades
  const d = new T.RingGeometry(.0001, .46, 72, 14), p = d.attributes.position, uv = d.attributes.uv; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / .46, y = p.getY(i) / .46; uv.setXY(i, x * .5 + .5, y * .5 + .5); p.setZ(i, .085 * Math.sqrt(Math.max(0, 1 - x * x - y * y))) }
  const eye = at(d, glow(L.EYE), 0, 0, .035); eye.castShadow = false; Object.assign(eye.material, { depthTest: true, depthWrite: true, transparent: false, blending: T.NormalBlending })
  studs.forEach((list, m) => pins(T, G, m ? brass : iron, list))
  return { G, iron, brass, copper, turn(time, wake) { big.rotation.z = -.16 * (time * .12 + wake * 2.2); inner.rotation.z = .3 * (time * .12 + wake * 2.2) } }
}
