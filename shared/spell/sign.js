// Signs as data: a line of text that says how to draw a rune or the sigil of a story.
// "o x,y,r" is a ring, ". x,y" a dot, "c" a curve through three points, and points alone are straight lines. Parts are divided by "; ".
/** A sign as a list: [kind, points]. */
export const parts = text => text.split('; ').map(part => { const kind = 'oc.'.includes(part[0]) && part[1] === ' ' ? part[0] : ''; return [kind, part.slice(kind ? 2 : 0).split(' ').map(q => q.split(',').map(Number))] })
/** The strokes of a sign as rows of points, `step` apart: for a pen that is worn, or a hand that shakes. */
export const strokes = (text, step) => parts(text).map(([kind, p]) => {
  const row = (long, at) => { const n = Math.max(2, Math.round(long / step)); return Array.from({ length: n + 1 }, (_, i) => at(i / n)) }
  if (kind === '.') return p
  if (kind === 'o') return row(p[0][2] * 6.28, t => [p[0][0] + Math.cos(t * 6.28) * p[0][2], p[0][1] + Math.sin(t * 6.28) * p[0][2]])
  if (kind === 'c') { const [a, b, c] = p, m = [0, 1].map(i => 2 * b[i] - (a[i] + c[i]) / 2); return row(Math.hypot(c[0] - a[0], c[1] - a[1]) * 1.3, t => [0, 1].map(i => (1 - t) ** 2 * a[i] + 2 * (1 - t) * t * m[i] + t * t * c[i])) }
  return p.slice(1).flatMap((b, i) => row(Math.hypot(b[0] - p[i][0], b[1] - p[i][1]), t => [0, 1].map(k => p[i][k] + (b[k] - p[i][k]) * t)))
})
/** Draws a sign: x,y is its top left, s the size of one field. */
export function drawSign(g, text, x, y, s) {
  for (const [kind, p] of parts(text)) {
    g.beginPath()
    if (kind === 'o') g.arc(x + p[0][0] * s, y + p[0][1] * s, p[0][2] * s, 0, 7)
    else if (kind === '.') { g.arc(x + p[0][0] * s, y + p[0][1] * s, g.lineWidth * .72, 0, 7); g.fill(); continue }
    else if (kind === 'c') { const [a, b, c] = p; g.moveTo(x + a[0] * s, y + a[1] * s); g.quadraticCurveTo(x + (2 * b[0] - (a[0] + c[0]) / 2) * s, y + (2 * b[1] - (a[1] + c[1]) / 2) * s, x + c[0] * s, y + c[1] * s) }
    else p.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](x + q[0] * s, y + q[1] * s))
    g.stroke()
  }
}
/** What is wrong with a sigil, or nothing. A sigil is drawn on a field of 10 by 10. */
export function sigilFault(text) {
  for (const [kind, p] of parts(text)) {
    const n = { o: 1, '.': 1, c: 3 }[kind], size = kind === 'o' ? 3 : 2
    if (n ? p.length !== n : p.length < 2) return `has a part with ${p.length} points: "${kind} ${p.join(' ')}"`
    if (p.some(q => q.length !== size || !q.every(Number.isFinite))) return `has a point that is no number: "${kind} ${p.join(' ')}"`
    if (kind !== 'c' && p.some(([x, y, r = 0]) => x - r < -.5 || y - r < -.5 || x + r > 10.5 || y + r > 10.5)) return `leaves its field of 10 by 10: "${kind} ${p.join(' ')}"`
  }
}
/** The sign as a small picture for a button. The field is w wide and h high. */
export function signSvg(text, w, h) {
  const c = []; const g = { lineWidth: h / 12, beginPath() { this.d = '' }, moveTo(x, y) { this.d += `M${x} ${y}` }, lineTo(x, y) { this.d += `L${x} ${y}` }, quadraticCurveTo(a, b, x, y) { this.d += `Q${a} ${b} ${x} ${y}` }, arc(x, y, r) { this.d += `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0` }, stroke() { c.push(`<path d="${this.d}"/>`) }, fill() { c.push(`<path d="${this.d}" fill="currentColor"/>`) } }
  drawSign(g, text, 0, 0, 1); return `<svg viewBox="-1 -1 ${w + 2} ${h + 2}" fill="none" stroke="currentColor" stroke-width="${h / 12}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${c.join('')}</svg>`
}
