// The book's own alphabet, and the sheet of shapes (distances to the edge) that lets a rune melt into a letter.
// Each rune is drawn on a field 4 wide and 6 high. "o x,y,r" is a ring, ". x,y" a dot, "c" a curve through three points.
const RUNES = [
  '2,0 2,6; c 0,1 2,3 4,1', '1,0 1,6; o 2.9,1.6,1.1', '2,1.5 2,6; o 2,.9,.9; 0,4 4,4', '0,6 2,0 4,6; . 2,4.2', 'c 0,0 4,3 0,6; . 3.6,.6', '1,0 1,6; 1,1 4,0; 1,3.4 3.4,2.5',
  'o 2,2,2; 2,4 2,6; 1,5 3,5', '0,0 4,0; 2,0 2,6; c .2,5 2,3.4 3.8,5', 'c 4,0 0,3 4,6; 0,3 2.6,3', '0,0 0,6; 4,0 4,6; c 0,2 2,4 4,2', '2,0 2,6; . .5,1.5; . 3.5,4.5; 1,3 3,3', '0,1 2,3 4,1; 2,3 2,6; . 2,.6',
  'o 2,4.3,1.7; 2,0 2,2.6; 1,1 3,1', '0,0 4,6; o 3.1,1.1,1; . .7,5', '1,0 1,6; c 1,1 4.6,3 1,5', '0,6 0,2; c 0,2 2,-1.4 4,2; 4,2 4,6', '0,3 4,3; o 2,3,1.5; 2,0 2,1.5', '3,0 3,6; 3,1 0,3 3,5',
  'c 0,0 2,4 4,0; c 0,6 2,2 4,6', '2,0 0,3 2,6 4,3 2,0; . 2,3', '0,0 4,0 1,3 4,6', '1,0 1,4; c 1,4 2.6,7.4 4,4; . 3.6,1.4', '2,0 2,6; 0,5 2,3.4 4,5; . .6,1; . 3.4,1', 'o 1.5,1.5,1.4; c 1.5,3 2,6 4,6', '0,2 4,0; 0,4.4 4,2.4; 2,1 2,6', '4,0 0,2 4,4 0,6'
]
export const runeOf = ch => (ch.toLowerCase().charCodeAt(0) * 11 + 5) % RUNES.length
/** Draws rune n in a box: x,y is its top left, s the size of one field. */
export function drawRune(g, n, x, y, s) {
  for (const part of RUNES[n].split('; ')) {
    const kind = 'oc.'.includes(part[0]) ? part[0] : '', p = part.slice(kind ? 2 : 0).split(' ').map(q => q.split(',').map(Number))
    g.beginPath()
    if (kind === 'o') g.arc(x + p[0][0] * s, y + p[0][1] * s, p[0][2] * s, 0, 7)
    else if (kind === '.') { g.arc(x + p[0][0] * s, y + p[0][1] * s, g.lineWidth * .72, 0, 7); g.fill(); continue }
    else if (kind === 'c') { const [a, b, c] = p; g.moveTo(x + a[0] * s, y + a[1] * s); g.quadraticCurveTo(x + (2 * b[0] - (a[0] + c[0]) / 2) * s, y + (2 * b[1] - (a[1] + c[1]) / 2) * s, x + c[0] * s, y + c[1] * s) }
    else p.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](x + q[0] * s, y + q[1] * s))
    g.stroke()
  }
}
/** The same rune as a small picture for a button. */
export function runeSvg(n) {
  const c = []; const g = { lineWidth: .5, beginPath() { this.d = '' }, moveTo(x, y) { this.d += `M${x} ${y}` }, lineTo(x, y) { this.d += `L${x} ${y}` }, quadraticCurveTo(a, b, x, y) { this.d += `Q${a} ${b} ${x} ${y}` }, arc(x, y, r) { this.d += `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0` }, stroke() { c.push(`<path d="${this.d}"/>`) }, fill() { c.push(`<path d="${this.d}" fill="currentColor"/>`) } }
  drawRune(g, n, 0, 0, 1); return `<svg viewBox="-1 -1 6 8" fill="none" stroke="currentColor" stroke-width=".5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${c.join('')}</svg>`
}

const INF = 1e20
function edt(f, n) { // distance to the nearest filled point, along rows and then columns (Felzenszwalb and Huttenlocher)
  const v = new Uint16Array(n), z = new Float64Array(n + 1), line = new Float64Array(n)
  const one = (at, step) => { for (let q = 0; q < n; q++) line[q] = f[at + q * step]; let k = 0; v[0] = 0; z[0] = -INF; z[1] = INF
    for (let q = 1, s; q < n; q++) { do { const r = v[k]; s = (line[q] - line[r] + q * q - r * r) / (q - r) / 2 } while (s <= z[k] && --k > -1); k++; v[k] = q; z[k] = s; z[k + 1] = INF }
    for (let q = 0, k = 0; q < n; q++) { while (z[k + 1] < q) k++; const r = v[k]; f[at + q * step] = line[r] + (q - r) * (q - r) } }
  for (let x = 0; x < n; x++) one(x, n); for (let y = 0; y < n; y++) one(y * n, 1)
}
/** One sheet with every rune and every letter in `chars`. EM of a CELL is the size of the type. */
export const CELL = 96, EM = 60, REACH = 13
export function sheet(chars, font) {
  const all = [...chars], count = RUNES.length + all.length, cols = Math.ceil(Math.sqrt(count)), rows = Math.ceil(count / cols), W = cols * CELL, H = rows * CELL, out = new Uint8Array(W * H)
  const c = document.createElement('canvas'); c.width = c.height = CELL; const g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = g.strokeStyle = '#fff'; g.lineCap = g.lineJoin = 'round'; g.textAlign = 'center'; g.font = `${EM}px ${font}`
  for (let i = 0; i < count; i++) {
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
