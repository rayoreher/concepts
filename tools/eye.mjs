// Paints the small old eye of the first moment: apps/portfolio/src/dawn/*.webp, from data/dawn.json. The build puts the pictures inside index.html, so the eye needs no download of its own.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { RUNES, runeOf } from '../shared/engine/runes.js'
import { signSvg } from '../shared/engine/sign.js'
const D = JSON.parse(readFileSync(new URL('../apps/portfolio/src/data/dawn.json', import.meta.url))), OUT = new URL('../apps/portfolio/src/dawn/', import.meta.url)
const chance = n => { const x = Math.sin(n * 127.1 + D.seed * 311.7) * 43758.5453; return x - Math.floor(x) }
/** Where each rune stands on the band: never quite straight, never quite the same size. */
export const runes = [...D.words].map((w, i, all) => { const J = D.band.jitter, r = k => chance(i * 7 + k) * 2 - 1; return { paths: signSvg(RUNES[runeOf(w)], 4, 6).replace(/^<svg[^>]*>|<\/svg>$/g, ''), turn: i * 360 / all.length, lean: r(1) * J.turn, far: D.band.runes + r(2) * J.out, size: D.band.rune * (1 + r(3) * J.size) } })
/** The eye as html, with its pictures inside. */
export function eye() {
  const pic = n => `data:image/webp;base64,${readFileSync(new URL(n + '.webp', OUT)).toString('base64')}`, { band, ring, glow } = D.size, img = n => `<img class="${n}" alt="" src="${pic(n)}">`
  // the burning runes are one picture over the band; each rune is the slice of it where that rune stands
  const half = 180 / runes.length, point = a => `${(50 + 75 * Math.sin(a * Math.PI / 180)).toFixed(1)}% ${(50 - 75 * Math.cos(a * Math.PI / 180)).toFixed(1)}%`, marks = runes.map(r => `<i style="clip-path:polygon(50% 50%,${point(r.turn - half)},${point(r.turn + half)})"></i>`).join('')
  return `<div class="all-runes" style="--band:${band}px;--ring:${ring}px;--glow:${glow}px;--lit:url(${pic('lit')})"><div class="glow"></div><div class="wheel">${img('band')}${marks}</div></div><div class="ball" style="--ring:${ring}px"><div class="hole">${img('iris')}${img('lid')}${img('low')}</div>${img('ring')}</div>`
}
if (process.argv[1]?.endsWith('eye.mjs')) {
  const { chromium } = await import('playwright-core'), b = await chromium.launch({ executablePath: process.env.CHROME || undefined }), p = await b.newPage()
  const made = await p.evaluate(paint, { D, runes }); await b.close(); mkdirSync(OUT, { recursive: true }); let all = 0
  for (const [n, url] of Object.entries(made)) { const f = Buffer.from(url.split(',')[1], 'base64'); all += f.length; writeFileSync(new URL(n + '.webp', OUT), f); console.log(n, f.length) } console.log('all', all)
}
/** In the browser: every picture is a height, a colour and some light, point by point. */
function paint({ D, runes }) {
  const { min, max, sin, cos, abs, hypot, atan2, PI, floor, exp } = Math, TAU = 2 * PI, between = (a, b, x) => min(b, max(a, x)), step = (a, b, x) => { const t = between(0, 1, (x - a) / (b - a)); return t * t * (3 - 2 * t) }, mix = (a, b, t) => a + (b - a) * t, rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), blend = (a, b, t) => a.map((x, i) => mix(x, b[i], t))
  const M = Object.fromEntries(Object.entries(D.metal).map(([k, v]) => [k, rgb(v)])), F = Object.fromEntries(Object.entries(D.fire).map(([k, v]) => [k, rgb(v)]))
  const hash = (x, y) => { let n = (x * 374761393 + y * 668265263 + D.seed * 69069) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296 }
  const noise = (x, y) => { const i = floor(x), j = floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return mix(mix(hash(i, j), hash(i + 1, j), a), mix(hash(i, j + 1), hash(i + 1, j + 1), a), b) }
  const fbm = (x, y, o = 4) => { let s = 0, a = .5; for (let i = 0; i < o; i++) { s += a * noise(x, y); x = x * 2.03 + 17; y = y * 2.03 + 9; a *= .5 } return s / (1 - .5 ** o) }, apart = (a, b) => abs(((a - b) % TAU + TAU + PI) % TAU - PI)
  const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h }), save = c => c.toDataURL('image/webp', D.quality)
  /** look(x, y) gives { h: height, a: how solid, c: colour or null for old metal, wear, e: own light } */
  function draw(w, h, unit, mid, look) {
    const c = canvas(w, h), g = c.getContext('2d'), q = g.createImageData(w, h), P = [], at = (x, y) => P[min(h - 1, max(0, y)) * w + min(w - 1, max(0, x))]
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) P.push(look((x + .5 - mid[0]) / unit, (y + .5 - mid[1]) / unit))
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const o = at(x, y), k = (y * w + x) * 4; if (o.a <= 0) continue; const X = (x - mid[0]) / unit, Y = (y - mid[1]) / unit
      let col = o.c; if (o.metal) { const dx = (at(x + 1, y).h - at(x - 1, y).h) * unit * .5, dy = (at(x, y + 1).h - at(x, y - 1).h) * unit * .5, l = hypot(dx, dy, 1), lit = between(0, 1, (.5 * dx + .68 * dy + .55) / l), rust = step(.42, .68, fbm(X * 5 + 3, Y * 5)), flake = step(.55, .75, fbm(X * 17, Y * 17 + 5)), green = step(.6, .74, fbm(X * 4 + 40, Y * 4 + 8)), soot = step(.45, .8, fbm(X * 3 + 9, Y * 3 + 70))
        col = blend(blend(blend(M.iron, M.rust, rust), M.flake, rust * flake * .8), M.green, green * .6); col = blend(col, M.bare, between(0, 1, (o.wear ?? 0) * (1 - soot * .6) * (.35 + .65 * fbm(X * 24, Y * 24)))); col = blend(col, M.soot, between(0, .9, soot * .6 + (o.dark ?? 0))); col = col.map(v => v * (.18 + lit * 1.25) * (.72 + .5 * noise(X * 60, Y * 60)) + 55 * lit ** 12 * (1 - rust * .8) * (1 - soot)) }
      for (let i = 0; i < 3; i++) q.data[k + i] = between(0, 255, col[i]); q.data[k + 3] = o.a >= 1 ? 255 : Math.round(between(0, 1, o.a) * 20) / 20 * 255 }
    g.putImageData(q, 0, 0); return c }
  const out = {}, Z = D.sharp
  { // the iron band, in pieces, with the runes cut into it
    const s = Math.round(D.size.band * Z), B = D.band, m = canvas(s, s), g = m.getContext('2d'); g.translate(s / 2, s / 2); g.lineCap = g.lineJoin = 'round'; g.lineWidth = .75
    for (const r of runes) { g.save(); g.rotate(r.turn * PI / 180); g.translate(0, -r.far * s / 2); g.rotate(r.lean * PI / 180); g.scale(r.size * Z, r.size * Z); g.translate(-2, -3); for (const [, d] of r.paths.matchAll(/d="([^"]+)"/g)) g.stroke(new Path2D(d)); g.restore() }
    const cut = g.getImageData(0, 0, s, s).data, u = s / 2
    out.band = save(draw(s, s, u, [u, u], (x, y) => { const A = (atan2(x, -y) + TAU) % TAU, n = fbm(x * 9 + 2, y * 9, 4) - .5, part = B.gaps.findIndex(([a]) => A < a), i = part < 0 ? 0 : part, R = hypot(x, y) - B.slip[i % B.slip.length] + .006 * sin(A * 31)
      let hole = 9; for (const [a, w] of B.gaps) hole = min(hole, (apart(A, a) - w) * R); const edge = min(R - B.in - .02 * n, B.out - R + .11 * min(0, n + .12), hole + .09 * n), carved = cut[(floor((y + 1) * u) * s + floor((x + 1) * u)) * 4 + 3] / 255, pit = step(.62, .72, fbm(x * 21 + 4, y * 21)), eaten = step(.7, .76, fbm(x * 8 + 31, y * 8 + 3))
      const groove = exp(-(((R - B.in - .035) / .008) ** 2)) + exp(-(((B.out - R - .035) / .007) ** 2)) * .7, scratch = step(.985, 1, noise(x * 90 + y * 30, y * 4 - x * 3)); return { metal: 1, a: step(0, .012, edge) * (1 - eaten * step(.5, .7, abs(R - .83) * 9)), h: min(.045, max(0, edge) * 1.3) + .03 * n - carved * .03 - pit * .016 - groove * .012, wear: exp(-edge * 45) * .9 + scratch * .5, dark: carved * .85 + pit * .5 + groove * .3 } })) }
  { // the same runes, burning: uneven, as embers in the cuts, with a little light on the iron beside them
    const s = Math.round(D.size.band * Z), u = s / 2, m = canvas(s, s), g = m.getContext('2d'), L = D.ember; g.translate(u, u); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#fff'
    const cut = (w, blur) => { g.clearRect(-u, -u, s, s); g.filter = blur ? `blur(${blur}px)` : 'none'; g.lineWidth = w; for (const r of runes) { g.save(); g.rotate(r.turn * PI / 180); g.translate(0, -r.far * u); g.rotate(r.lean * PI / 180); g.scale(r.size * Z, r.size * Z); g.translate(-2, -3); for (const [, d] of r.paths.matchAll(/d="([^"]+)"/g)) g.stroke(new Path2D(d)); g.restore() } return g.getImageData(0, 0, s, s).data }
    const core = cut(L.width, .7), wide = cut(1.3, L.spread * Z), c = canvas(s, s), G = c.getContext('2d'), q = G.createImageData(s, s)
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) { const k = (y * s + x) * 4, X = x / u, Y = y / u, n = fbm(X * 7 + 60, Y * 7), cold = step(L.cold - .14, L.cold + .08, n), ash = step(.55, .7, fbm(X * 26, Y * 26 + 4)), a = core[k + 3] / 255 * (1 - ash * .75), heat = a * (1 - cold * .8), halo = wide[k + 3] / 255 * (1 - cold * .75) * L.halo, col = blend(blend(F.ember, F.flame, step(.2, .65, heat)), F.hot, step(.7, 1, heat) * (1 - step(.5, .62, n) * .8)), all = max(a * (.45 + .55 * heat), halo); for (let i = 0; i < 3; i++) q.data[k + i] = mix(F.ember[i], col[i], all ? between(0, 1, a / all) : 0); q.data[k + 3] = Math.round(between(0, 1, all) * 24) / 24 * 255 }
    G.putImageData(q, 0, 0); out.lit = save(c) }
  { // the ring that holds the glass, and what has happened to the glass
    const s = Math.round(D.size.ring * Z), u = s / 2, Q = D.ring, G = D.glass
    out.ring = save(draw(s, s, u, [u, u], (x, y) => { const A = (atan2(y, x) + TAU) % TAU, R = hypot(x, y) + .008 * sin(A * 5 + 1), n = fbm(x * 8 + 11, y * 8) - .5, [ba, bw, bd] = Q.bite, bite = bd * step(bw, bw * .3, apart(A, ba) + n * .25)
      const edge = min(R - Q.in - .012 * n, Q.out - R - bite + .05 * n); if (edge > 0) { const t = (R - Q.in) / (Q.out - Q.in); let h = .1 * sin(PI * between(0, 1, t)) ** .6 + .035 * n, dark = 0, wear = step(.06, 0, edge) * .9 + step(.25, .0, abs(t - .5)) * .35
          const lip = exp(-(((t - .3) / .05) ** 2)); h -= lip * .03; dark += lip * .5; Q.bolts.forEach((b, i) => { const d = hypot(x - cos(b) * .81, y - sin(b) * .81); if (Q.lost.includes(i)) { const k = step(.055, .03, d); h -= k * .07; dark += k * .9 } else { h += .035 * step(.062, .04, d); wear += step(.06, .03, d) * .4; dark += exp(-(((d - .068) / .012) ** 2)) * .8 } })
          const pit = step(.6, .7, fbm(x * 19, y * 19 + 8)); return { metal: 1, a: step(0, .02, edge), h: h - pit * .02, wear, dark: dark + pit * .45 + step(.05, 0, R - Q.in) * .5 } }
      if (R > Q.in + .03) return { a: 0, h: 0 }
      // soot in the corner of the glass, dust, and cracks from one blow
      const [hx, hy] = G.hit, dx = x - hx, dy = y - hy, far = hypot(dx, dy), a = atan2(dy, dx); let crack = 0; for (const [i, c] of G.cracks.entries()) { const long = G.long[i % G.long.length], off = apart(a, c + .5 * (noise(far * 7 + i * 7, i) - .5) + .22 * (noise(far * 23 + i, i + 9) - .5)) * far; crack = max(crack, exp(-((off / (.0045 + .006 * (1 - far / long))) ** 2)) * step(long, long * .45, far) * (.25 + .75 * step(.3, .6, noise(far * 11 + i * 3, 40)))) }; crack = max(crack, exp(-(((far - .13 - .05 * noise(a * 2 + 9, 3)) / .01) ** 2)) * step(.35, .6, noise(a * 3, 5)))
      crack *= .8; const dirt = G.dirt * (step(.25, Q.in, R) * .75 * (.5 + fbm(x * 6, y * 6 + 50)) + step(.5, .8, fbm(x * 7 + 5, y * 7)) * .55), smear = .16 * step(.5, .75, fbm(x * 3 + y * 5, y * 16 - x * 9)); const k = crack * .6; return { h: 0, a: between(0, 1, max(dirt, k, smear)), c: blend(blend(M.soot, [120, 98, 72], smear * 3), [214, 160, 104], k > dirt * .8 ? .85 : 0) } })) }
  { // the iris: burnt threads, with one dead side
    const s = Math.round(D.size.ring * Z * .72), u = s / 2, I = D.iris
    out.iris = save(draw(s, s, u, [u, u], (x, y) => { const X = x - I.pupil[0], Y = y - I.pupil[1], R = hypot(X, Y), A = atan2(Y, X) + PI, fold = TAU / I.blades, k = (A % fold) - fold / 2, hole = R * cos(k) - I.pupil[2] - .03 * (noise(A * 2.4, 2) - .5), thread = fbm(cos(A) * 9 + R * 2, sin(A) * 9 + R * 2, 3) * .5 + noise(A * 26, R * 3) * .5, burn = step(.5, .72, fbm(x * 4 + 21, y * 4 + 2)), dead = step(I.dead[1] + .25, I.dead[1] - .2, apart(A, I.dead[0]) + (fbm(x * 6, y * 6) - .5) * .7)
      let e = step(1, .12, R) * (.35 + 1.05 * thread) * (1 - burn * .7) * (1 - dead * .82); const seam = exp(-((abs(abs(k) - fold / 2) * R / .012) ** 2)) * step(.62, .3, R); e *= 1 - seam * .7; let c = e < .35 ? blend(F.deep, F.ember, e / .35) : e < .75 ? blend(F.ember, F.flame, (e - .35) / .4) : blend(F.flame, F.hot, min(1, (e - .75) / .4)); c = blend(c, M.soot, step(.02, -.01, hole)); c = blend(c, F.flame, exp(-((R / .035) ** 2)) * .8); return { h: 0, a: 1, c } })) }
  for (const [name, up] of [['lid', 1], ['low', 0]]) { // two rusty plates, bent, that do not close well any more
    const w = Math.round(D.size.ring * Z * .7), h = Math.round(w * .56), u = w / 2
    out[name] = save(draw(w, h, u, [u, up ? 0 : h], (x, y) => { const Y = up ? y : -y, n = fbm(x * 7 + (up ? 0 : 30), Y * 7) - .5, lip = (up ? 1.03 : 1) + .07 * n + .035 * sin(x * (up ? 3 : 4.3) + 1) - step(.13, .02, abs(x - (up ? .38 : -.3))) * .075, edge = lip - Y, seam = exp(-(((Y - .5 - .1 * x * x) / .018) ** 2)) + exp(-(((Y - .76 + .06 * x) / .014) ** 2)) * .7, run = step(.5, .8, noise(x * 24, Y * 1.6 + 3)), scratch = step(.975, 1, noise(x * 70 - Y * 40, Y * 5 + x * 3)), pit = step(.6, .7, fbm(x * 15 + 6, Y * 15))
      return { metal: 1, a: step(0, .03, edge), h: .1 * step(0, .5, Y) + .035 * n - seam * .035 - pit * .02, wear: exp(-edge * 22) + scratch * .5, dark: seam * .7 + run * .3 + pit * .4 + .25 } })) }
  return out
}
