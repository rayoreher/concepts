// What makes things old: uneven shapes, cracks, rust.
import { seeded } from '../engine/values.js'
const hash = (i, j, k) => { const s = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s) }, soft = f => f * f * (3 - 2 * f), mix = (a, b, k) => a + (b - a) * k
/** Smooth random numbers in space, 0 to 1. */
export function noise(x, y, z = 0) {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), u = soft(x - i), v = soft(y - j), w = soft(z - k), at = c => mix(mix(hash(i, j, c), hash(i + 1, j, c), u), mix(hash(i, j + 1, c), hash(i + 1, j + 1, c), u), v)
  return mix(at(k), at(k + 1), w)
}
/** Dents a shape a little, everywhere differently. */
export function worn(geo, much, fine = 5, seed = 0) {
  const p = geo.attributes.position
  for (let i = 0; i < p.count; i++) { const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)], n = q => (noise(x * fine + q + seed, y * fine + q, z * fine) - .5) * 2 * much; p.setXYZ(i, x + n(3), y + n(17), z + n(31)) }
  geo.computeVertexNormals(); return geo
}
/** Joins the corners that lie on the same spot, so that an edge looks rounded by time and not cut by a machine. */
export function weld(T, geo) {
  const p = geo.attributes.position, seen = new Map(), at = [], ix = [], old = geo.index?.array
  for (let i = 0; i < (old ?? p.array).length / (old ? 1 : 3); i++) { const q = old ? old[i] : i, v = [p.getX(q), p.getY(q), p.getZ(q)], k = v.map(n => Math.round(n * 1e5)).join(); if (!seen.has(k)) { seen.set(k, at.length / 3); at.push(...v) } ix.push(seen.get(k)) }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(at, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(at.flatMap((v, i) => i % 3 ? [] : [v, at[i + 1]]), 2)); g.setIndex(ix); g.computeVertexNormals(); return g
}
/** A line that does not know where it goes. */
export function crack(g, rnd, x, y, steps, step, way = rnd() * 6.3) {
  g.beginPath(); g.moveTo(x, y); for (let i = 0; i < steps; i++) { way += (rnd() - .5) * 1.5; g.lineTo(x += Math.cos(way) * step * (.5 + rnd()), y += Math.sin(way) * step * (.5 + rnd())) } g.stroke(); return [x, y]
}
/** Old metal: its colour, and where it is rough. */
export function metal(paint, blots, grain, base, spots, seed) {
  const map = paint(256, 256, (g, w, h) => { const rnd = seeded(seed); g.fillStyle = base; g.fillRect(0, 0, w, h); for (const s of spots) blots(g, w, h, rnd, ...s); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = .8; for (let i = 0; i < 30; i++) crack(g, rnd, rnd() * w, rnd() * h, 5, 9); g.strokeStyle = 'rgba(255,230,190,.25)'; for (let i = 0; i < 40; i++) { const x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - .5) * 46, y + (rnd() - .5) * 46); g.stroke() } grain(g, w, h, rnd, 26) })
  const how = paint(256, 256, (g, w, h) => { const rnd = seeded(seed); g.fillStyle = 'rgb(0,95,235)'; g.fillRect(0, 0, w, h); for (const s of spots) blots(g, w, h, rnd, s[0], '0,235,40', ...s.slice(2)) }, false)
  return { map, roughnessMap: how, metalnessMap: how, metalness: 1, roughness: 1 }
}
