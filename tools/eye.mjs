// The eye of the first moment is the eye of the book. `node tools/eye.mjs` opens the built book, holds the eye still and takes its pictures: apps/portfolio/src/dawn/*.webp.
// The build puts them inside index.html, so the eye needs no download of its own. Sizes, runes and restless sleep are in data/dawn.json.
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { RUNES, runeOf } from '../shared/engine/runes.js'
import { signSvg } from '../shared/engine/sign.js'
const D = JSON.parse(readFileSync(new URL('../apps/portfolio/src/data/dawn.json', import.meta.url))), OUT = new URL('../apps/portfolio/src/dawn/', import.meta.url)
const chance = n => { const x = Math.sin(n * 127.1 + D.seed * 311.7) * 43758.5453; return x - Math.floor(x) }
/** The eye as html: its pictures, and around it the runes as light, with a bad signal. Each rune is cut in slices: some stand a little beside the others, one jumps, and a weak ghost follows. */
export function eye() {
  const pic = n => existsSync(new URL(n + '.webp', OUT)) ? `data:image/webp;base64,${readFileSync(new URL(n + '.webp', OUT)).toString('base64')}` : '', R = D.runes, [w, h] = [6, 8].map(x => x * R.size), near = (i, k) => chance(i * 9 + k) * 2 - 1, many = D.glass.frames.length, em = x => `${+x.toFixed(3)}em`, box = (r, wide = .945) => `width:${em(2 * r)};height:${em(2 * r * wide)};left:${em(-r)};top:${em(-r * wide)}`
  const band = (a, b) => `${[[0, a], [100, a], [100, b], [0, b]].map(([x, y]) => `${x}% ${y.toFixed(0)}%`).join()}`, go = k => `transform:translateY(${(-100 * k / many).toFixed(2)}%)`
  const marks = [...R.words].map((c, i, all) => {
    const path = signSvg(RUNES[runeOf(c)], 4, 6).replace(/^<svg[^>]*>|<\/svg>$/g, ''), cut = 30 + chance(i + 20) * 28, thick = 9 + chance(i + 30) * 9, gap = R.gap, svg = (cls, clip, more = '') => `<svg class="${cls}" viewBox="-1 -1 6 8" style="clip-path:polygon(${clip});${more}"><use href="#r${i}"/></svg>`
    return `<b style="transform:rotate(${(i * 360 / all.length + near(i, 1) * R.lean).toFixed(1)}deg) translateY(${em(-R.far + near(i, 2) * R.out)});--late:${(-chance(i + 60) * 7).toFixed(2)}s;--beat:${(R.beat * (.7 + chance(i + 70) * .8)).toFixed(2)}s"><svg><defs><g id="r${i}">${path}</g></defs></svg>${svg('still', band(0, cut - gap))}${svg('still', band(cut + thick + gap, 100), `margin-left:${em(near(i, 3) * R.slip)}`)}${svg('torn', band(cut, cut + thick))}${svg('ghost', band(0, 100))}</b>` }).join('')
  return `<style>@keyframes stir{${D.stir.frames.map(([t, k]) => `${t}%{${go(k)}}`).join('')}}@keyframes shut{${[4, 2, 1, 0].map((k, i) => `${i * 30}%{${go(k)}}`).join('')}}</style><div class="all-runes" style="--w:${em(w)};--h:${em(h)}"><div class="glow" style="${box(D.glow / 2, 1)}"></div><div class="wheel">${marks}</div></div><div class="ball"><img alt="" src="${pic('metal')}" style="${box(D.metal.reach)}"><div class="glass" style="${box(D.glass.reach)}"><img alt="" src="${pic('glass')}" style="animation-duration:${D.stir.seconds}s"></div></div>`
}
if (process.argv[1]?.endsWith('eye.mjs')) {
  const { chromium } = await import('playwright-core'), { serve } = await import('./serve.mjs'), s = await serve('build/portfolio'), b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 620, height: 620 }, deviceScaleFactor: 2 })
  await p.goto(`http://127.0.0.1:${s.port}/`); await p.waitForFunction("document.documentElement.dataset.book==='1'", null, { timeout: 60000 }); await p.addStyleTag({ content: '#book>:not(#stage){display:none!important}' })
  // the picture is taken from the canvas itself, in the same moment in which the book has drawn it
  const look = ([open, power], r) => p.evaluate(([open, power, r]) => new Promise(ok => { const [x, y, rx, ry] = theBook.pose({ dawn: 1, open, power, surge: 0, sway: 0, gaze: [0, 0], time: 4 }); let n = 0
    const f = () => { if (++n < 3) return requestAnimationFrame(f); const q = document.getElementById('stage'), k = q.width / innerWidth, c = Object.assign(document.createElement('canvas'), { width: 2 * r * rx * k, height: 2 * r * ry * k }); c.getContext('2d').drawImage(q, (x - r * rx) * k, (y - r * ry) * k, c.width, c.height, 0, 0, c.width, c.height); ok(c.toDataURL().split(',')[1]) }; requestAnimationFrame(f) }), [open, power, r])
  const M = D.metal, G = D.glass, metal = await look(G.frames[0], M.reach), glass = []; for (const f of G.frames) glass.push(await look(f, G.reach))
  const made = await p.evaluate(async ({ M, G, metal, glass }) => {
    const put = async (list, pixels, quality, soft) => { const pics = await Promise.all(list.map(async d => { const i = new Image(); i.src = 'data:image/png;base64,' + d; await i.decode(); return i })), h = Math.round(pixels * pics[0].height / pics[0].width), c = Object.assign(document.createElement('canvas'), { width: pixels, height: h * pics.length }), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; pics.forEach((i, k) => g.drawImage(i, 0, k * h, pixels, h))
      if (soft) { const q = g.getImageData(0, 0, pixels, h); for (let y = 0; y < h; y++) for (let x = 0; x < pixels; x++) { const e = Math.hypot((x + .5) / pixels * 2 - 1, (y + .5) / h * 2 - 1) * soft, t = Math.max(0, Math.min(1, (e - 1) / .12)); q.data[(y * pixels + x) * 4 + 3] = 255 * (1 - t * t * (3 - 2 * t)) } g.putImageData(q, 0, 0) }
      return c.toDataURL('image/webp', quality).split(',')[1] }
    return { metal: await put([metal], M.pixels, M.quality, M.reach), glass: await put(glass, G.pixels, G.quality, 0) } }, { M, G, metal, glass })
  await b.close(); s.close(); mkdirSync(OUT, { recursive: true }); for (const [n, d] of Object.entries(made)) { const f = Buffer.from(d, 'base64'); writeFileSync(new URL(n + '.webp', OUT), f); console.log(n, f.length) }
}
