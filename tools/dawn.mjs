// The first moment of the book as html: runes of light with a bad signal, and a small ember where the eye will be. The build puts it inside index.html, so it needs no download of its own.
// Sizes and words are in data/dawn.json.
import { readFileSync } from 'node:fs'
import { RUNES, runeOf } from '../shared/engine/runes.js'
import { signSvg } from '../shared/engine/sign.js'
const D = JSON.parse(readFileSync(new URL('../apps/portfolio/src/data/dawn.json', import.meta.url)))
const chance = n => { const x = Math.sin(n * 127.1 + D.seed * 311.7) * 43758.5453; return x - Math.floor(x) }
/** Each rune is cut in slices: some stand a little beside the others, one jumps, and a weak ghost follows. */
export function dawn() {
  const R = D.runes, [w, h] = [6, 8].map(x => x * R.size), near = (i, k) => chance(i * 9 + k) * 2 - 1, em = x => `${+x.toFixed(3)}em`, band = (a, b) => `${[[0, a], [100, a], [100, b], [0, b]].map(([x, y]) => `${x}% ${y.toFixed(0)}%`).join()}`
  const marks = [...R.words].map((c, i, all) => {
    const path = signSvg(RUNES[runeOf(c)], 4, 6).replace(/^<svg[^>]*>|<\/svg>$/g, ''), cut = 30 + chance(i + 20) * 28, thick = 9 + chance(i + 30) * 9, gap = R.gap, svg = (cls, clip, more = '') => `<svg class="${cls}" viewBox="-1 -1 6 8" style="clip-path:polygon(${clip});${more}"><use href="#r${i}"/></svg>`
    return `<b style="transform:rotate(${(i * 360 / all.length + near(i, 1) * R.lean).toFixed(1)}deg) translateY(${em(-R.far + near(i, 2) * R.out)});--late:${(-chance(i + 60) * 7).toFixed(2)}s;--beat:${(R.beat * (.7 + chance(i + 70) * .8)).toFixed(2)}s"><svg><defs><g id="r${i}">${path}</g></defs></svg>${svg('still', band(0, cut - gap))}${svg('still', band(cut + thick + gap, 100), `margin-left:${em(near(i, 3) * R.slip)}`)}${svg('torn', band(cut, cut + thick))}${svg('ghost', band(0, 100))}</b>` }).join('')
  return `<div class="all-runes" style="--w:${em(w)};--h:${em(h)}"><div class="glow" style="width:${em(D.glow)};height:${em(D.glow)};left:${em(-D.glow / 2)};top:${em(-D.glow / 2)}"></div><i class="ember"></i><div class="wheel">${marks}</div></div>`
}
