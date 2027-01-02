// The sheet of shapes (distances to the edge) that lets a rune melt into a letter. The runes themselves are in spell/runes.js.
import { RUNES, runeOf, drawRune } from '../spell/runes.js'
export * from '../spell/runes.js'

const INF = 1e20
function edt(f, n) { // distance to the nearest filled point, along rows and then columns (Felzenszwalb and Huttenlocher)
  const v = new Uint16Array(n), z = new Float64Array(n + 1), line = new Float64Array(n)
  const one = (at, step) => { for (let q = 0; q < n; q++) line[q] = f[at + q * step]; let k = 0; v[0] = 0; z[0] = -INF; z[1] = INF
    for (let q = 1, s; q < n; q++) { do { const r = v[k]; s = (line[q] - line[r] + q * q - r * r) / (q - r) / 2 } while (s <= z[k] && --k > -1); k++; v[k] = q; z[k] = s; z[k + 1] = INF }
    for (let q = 0, k = 0; q < n; q++) { while (z[k + 1] < q) k++; const r = v[k]; f[at + q * step] = line[r] + (q - r) * (q - r) } }
  for (let x = 0; x < n; x++) one(x, n); for (let y = 0; y < n; y++) one(y * n, 1)
}
/** One sheet with every rune and every letter in `chars`. EM of a CELL is the size of the type. */
const REACH = 13; export const CELL = 96, EM = 60
export function* sheet(chars, font) {
  const all = [...chars], count = RUNES.length + all.length, cols = Math.ceil(Math.sqrt(count)), rows = Math.ceil(count / cols), W = cols * CELL, H = rows * CELL, out = new Uint8Array(W * H)
  const c = document.createElement('canvas'); c.width = c.height = CELL; const g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = g.strokeStyle = '#fff'; g.lineCap = g.lineJoin = 'round'; g.textAlign = 'center'; g.font = `${EM}px ${font}`
  for (let i = 0; i < count; i++) {
    if (i % 6 === 0) yield
    g.clearRect(0, 0, CELL, CELL); if (i < RUNES.length) { g.lineWidth = 4.2; const s = EM * .7 / 6; drawRune(g, i, CELL / 2 - 2 * s, CELL * .68 - 6 * s, s) } else g.fillText(all[i - RUNES.length], CELL / 2, CELL * .68)
    const d = g.getImageData(0, 0, CELL, CELL).data, n = CELL * CELL, far = new Float64Array(n), near = new Float64Array(n)
    for (let j = 0; j < n; j++) { const a = d[j * 4 + 3] / 255; far[j] = a === 1 ? 0 : a === 0 ? INF : Math.max(0, .5 - a) ** 2; near[j] = a === 1 ? INF : a === 0 ? 0 : Math.max(0, a - .5) ** 2 }
    edt(far, CELL); edt(near, CELL)
    const ox = i % cols * CELL, oy = (i / cols | 0) * CELL
    for (let y = 0; y < CELL; y++) for (let x = 0; x < CELL; x++) { const j = y * CELL + x; out[(oy + y) * W + ox + x] = Math.max(0, Math.min(255, 127.5 - (Math.sqrt(far[j]) - Math.sqrt(near[j])) / REACH * 127.5)) }
  }
  const at = i => [(i % cols) / cols, (i / cols | 0) / rows]
  return { data: out, W, H, cell: [1 / cols, 1 / rows], grid: [cols, rows], rune: runeOf, letter: ch => at(RUNES.length + all.indexOf(ch)) }
}
