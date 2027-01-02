// The first moment of the book as html: runes of light with a bad signal, and a small ember where the eye will be. The build puts it inside index.html, so it needs no download of its own.
// Sizes and words are in data/dawn.json.
import { readFileSync } from 'node:fs'
import { RUNES, runeOf } from '../shared/engine/runes.js'
import { parts } from '../shared/engine/sign.js'
const D = JSON.parse(readFileSync(new URL('../apps/portfolio/src/data/dawn.json', import.meta.url)))
const chance = n => { const x = Math.sin(n * 127.1 + D.seed * 311.7) * 43758.5453; return x - Math.floor(x) }
/** The line of a stroke as points, one after the other. */
function points([kind, p]) {
  const k = 'oc.'.includes(kind) ? kind : '', line = (a, b) => { const n = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) * 2.8)); return Array.from({ length: n }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]) }
  if (k === 'o') { const [[x, y, r]] = p, n = Math.round(r * 17), from = chance(x * 7 + y) * 6.28; return Array.from({ length: n + 1 }, (_, i) => [x + Math.cos(from + i / n * 6.1) * r, y + Math.sin(from + i / n * 6.1) * r]) }
  if (k === 'c') { const [a, b, c] = p, m = [0, 1].map(i => 2 * b[i] - (a[i] + c[i]) / 2); return Array.from({ length: 19 }, (_, i) => { const t = i / 18, u = 1 - t; return [0, 1].map(i => u * u * a[i] + 2 * u * t * m[i] + t * t * c[i]) }) }
  return p.slice(1).flatMap((b, i) => line(p[i], b)).concat([p.at(-1)])
}
/** A stroke that time has eaten: its sides are uneven, its ends are worn off, here and there a piece is missing. wide: half its width, eaten: how much is gone, 0 to 1. */
function eaten([kind, p], seed, wide, eaten) {
  const num = x => String(+x.toFixed(2)).replace(/^(-?)0\./, '$1.'), shape = q => q.length < 3 ? '' : 'M' + q.map(([x, y], i) => i ? [x, y].map((v, k) => num(+v.toFixed(2) - +q[i - 1][k].toFixed(2))) : [num(x), num(y)]).map(([x, y], i) => (i === 1 ? 'l' : i ? ' ' : '') + x + (y[0] === '-' ? '' : ' ') + y).join('') + 'z'
  if (kind === '.') { const [[x, y]] = p; return shape(Array.from({ length: 11 }, (_, i) => { const r = wide * 1.7 * (1 - eaten * .8 * chance(seed + i)); return [x + Math.cos(i * .571) * r, y + Math.sin(i * .571) * r] })) }
  const q = points([kind, p]), n = q.length, out = []; let left = [], right = []; const end = () => { out.push(shape([...left, ...right.reverse()])); left = []; right = [] }
  q.forEach(([x, y], i) => {
    const a = q[Math.max(0, i - 1)], b = q[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, tip = Math.min(1, .35 + Math.min(i, n - 1 - i) * .4), c = k => chance(seed + i * 3.7 + k), slow = .75 + .35 * Math.sin(i * .55 + seed)
    if (left.length > 2 && n - i > 2 && c(9) < eaten * .2) return end()
    const s = (c(1) - .5) * .22 * eaten; left.push([x + nx * (wide * tip * slow * (1 - eaten * c(2) ** 2) + s), y + ny * (wide * tip * slow * (1 - eaten * c(2) ** 2) + s)]); right.push([x - nx * (wide * tip * slow * (1 - eaten * c(3) ** 2) - s), y - ny * (wide * tip * slow * (1 - eaten * c(3) ** 2) - s)])
  }); end(); return out.join('')
}
/** Each rune is cut in slices: some stand a little beside the others, one jumps, and a weak ghost follows. */
export function dawn() {
  const R = D.runes, [w, h] = [6, 8].map(x => x * R.size), near = (i, k) => chance(i * 9 + k) * 2 - 1, em = x => `${+x.toFixed(3)}em`, band = (a, b) => `${[[0, a], [100, a], [100, b], [0, b]].map(([x, y]) => `${x}% ${y.toFixed(0)}%`).join()}`
  const marks = [...R.words].map((c, i, all) => {
    const own = parts(RUNES[runeOf(c)]), draw = (k, wide, much) => own.map((q, n) => eaten(q, i * 31 + n * 7 + k, wide, much)).join(''), path = `<path class="old" d="${draw(0, R.wide, R.eaten)}"/><path class="hot" d="${draw(5, R.wide * .5, Math.min(1, R.eaten * 1.5))}"/>`, cut = 30 + chance(i + 20) * 28, thick = 9 + chance(i + 30) * 9, gap = R.gap, svg = (cls, clip, more = '') => `<svg class="${cls}" viewBox="-1 -1 6 8" style="clip-path:polygon(${clip});${more}"><use href="#r${i}"/></svg>`
    return `<b style="transform:rotate(${(i * 360 / all.length + near(i, 1) * R.lean).toFixed(1)}deg) translateY(${em(-R.far + near(i, 2) * R.out)});--late:${(-chance(i + 60) * 7).toFixed(2)}s;--beat:${(R.beat * (.7 + chance(i + 70) * .8)).toFixed(2)}s"><svg><defs><g id="r${i}">${path}</g></defs></svg>${svg('still', band(0, cut - gap))}${svg('still', band(cut + thick + gap, 100), `margin-left:${em(near(i, 3) * R.slip)}`)}${svg('torn', band(cut, cut + thick))}${svg('ghost', band(0, 100))}</b>` }).join('')
  return `<div class="all-runes" style="--w:${em(w)};--h:${em(h)}"><div class="glow" style="width:${em(D.glow)};height:${em(D.glow)};left:${em(-D.glow / 2)};top:${em(-D.glow / 2)}"></div><i class="ember"></i><div class="wheel">${marks}</div></div>`
}
