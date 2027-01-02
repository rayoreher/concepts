// The name on the cover: letters of cast brass, nailed on, with a line of light in the thick strokes. The first and the last one are larger and hold a bar between them.
// The word and all sizes are in data/book.json under "title", so another name needs no code.
import { seeded } from '../engine/values.js'
import { crack } from './old.js'
const DOT = 976, PAD = 60

/** D: text, wide: how wide the whole name is, first: how much larger the first and last letter are, gap: space between letters, lean: how crooked they sit, thick, layers, bitten: how many pieces are missing. x, y: its middle on the cover */
export function letters(T, D, { FONT, paint, blots, mat, around, A, brassMap, x, y }) {
  const text = [...D.text.toUpperCase()], n = text.length, rnd = seeded(D.text.length * 31 + 4), g0 = document.createElement('canvas').getContext('2d'); g0.font = `100px ${FONT}`
  // where every letter stands, if a normal one is 100 high
  let at = 0; const big = i => (i === 0 || i === n - 1) && n > 3 ? D.first : 1, set = text.map((c, i) => { const w = g0.measureText(c).width * big(i), q = { c, k: big(i), x: at + w / 2, turn: (rnd() - .5) * 2 * D.lean, off: (rnd() - .5) * 90 * D.lean, w }; at += w + D.gap * 100; return q }); at -= D.gap * 100
  const size = D.wide / at, tall = 100 * size * .72, W = D.wide + PAD * 2 / DOT, H = tall * D.first * 1.25 + PAD * 2 / DOT, base = -tall / 2
  /** Calls f for every letter, with the pen where the letter is. dot: pixels for one unit, (cx, cy): the middle of the name in pixels. */
  const each = (g, dot, cx, cy, f) => { const s = size * dot; for (const q of set) { g.save(); g.translate(cx + (q.x - at / 2) * s, cy - base * dot + (q.k - 1) * 36 * s + q.off * s * .5); g.rotate(q.turn); g.font = `${100 * s * q.k}px ${FONT}`; g.textAlign = 'center'; g.lineJoin = 'round'; f(q.c); g.restore() } }
  /** The bar under the small letters: a line of a circuit, with a knot in the middle. */
  const bar = (g, dot, cx, cy) => { const s = size * dot, a = set[0].w * .86, b = at - set.at(-1).w * .86, l = cy - base * dot + 21 * s, X = v => cx + (v - at / 2) * s, m = (a + b) / 2; g.lineCap = 'butt'; g.beginPath(); g.moveTo(X(a), l); g.lineTo(X(m - 42), l); g.lineTo(X(m - 34), l + 7 * s); g.lineTo(X(m - 12), l + 7 * s); g.moveTo(X(m + 12), l + 7 * s); g.lineTo(X(m + 34), l + 7 * s); g.lineTo(X(m + 42), l); g.lineTo(X(b), l); g.stroke(); g.beginPath(); g.moveTo(X(m), l - 1 * s); g.lineTo(X(m + 9), l + 7 * s); g.lineTo(X(m), l + 15 * s); g.lineTo(X(m - 9), l + 7 * s); g.closePath() }
  const pw = Math.round(W * DOT), ph = Math.round(H * DOT), cx = pw / 2, cy = ph / 2, s = size * DOT, heavy = 5 * s, tops = []; let face = null
  const sheet = f => paint(pw, ph, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); f(g, w, h) }, false)
  return {
    /** The leather under the letters: pressed down and black with old dirt. */
    bed(g, high, X, Y, dot) { for (const [q, c, l] of [[g, 'rgba(6,4,3,.16)', .3], [g, 'rgba(6,4,3,.22)', .2], [g, 'rgba(4,3,2,.5)', .11], [high, 'rgba(60,60,60,.5)', .22], [high, 'rgba(20,20,20,.8)', .1]]) { q.save(); q.strokeStyle = c; each(q, dot, X(x), Y(y), t => { q.lineWidth = l * dot * .3; q.strokeText(t, 0, 0) }); q.lineWidth = l * dot * .22; bar(q, dot, X(x), Y(y)); q.stroke(); q.restore() } },
    * make(put) {
      const shape = sheet((g, w, h) => { const r = seeded(77); g.fillStyle = g.strokeStyle = '#fff'; each(g, DOT, cx, cy, c => { g.lineWidth = heavy; g.fillText(c, 0, 0); g.strokeText(c, 0, 0) }); g.lineWidth = 5.5 * s; bar(g, DOT, cx, cy); g.fill(); g.lineWidth = 3 * s; g.stroke()
        // what broke off, and what is cracked right through
        blots(g, w, h, r, D.bitten, '0,0,0', 3, 15, 1.3); g.strokeStyle = '#000'; for (let i = 0; i < 26; i++) { g.lineWidth = 1 + r() * 2; crack(g, r, r() * w, r() * h, 6, 11) } }); yield
      const line = document.createElement('canvas'); line.width = pw; line.height = ph; { const g = line.getContext('2d'); each(g, DOT, cx, cy, c => { g.fillStyle = '#fff'; g.globalCompositeOperation = 'source-over'; g.fillText(c, 0, 0); g.globalCompositeOperation = 'destination-out'; g.lineWidth = 5.6 * s; g.strokeText(c, 0, 0) }) }
      const lit = sheet((g, w, h) => { const r = seeded(5); g.drawImage(line, 0, 0); blots(g, w, h, r, 120, '0,0,0', 8, 40, 1); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .12; for (const d of [3, 6, 10]) for (const [a, b] of [[d, 0], [-d, 0], [0, d], [0, -d]]) g.drawImage(line, a, b) }); yield
      const high = sheet((g, w, h) => { const r = seeded(9); each(g, DOT, cx, cy, c => { g.fillStyle = '#e6e6e6'; g.fillText(c, 0, 0); for (let i = 7; i >= 0; i--) { const v = 70 + i * 22; g.strokeStyle = `rgb(${v},${v},${v})`; g.lineWidth = Math.max(1, heavy * .2 + i * s * .95); g.strokeText(c, 0, 0) } }); for (const [l, v] of [[5.5, 120], [3.4, 180], [1.5, 230]]) { g.strokeStyle = g.fillStyle = `rgb(${v},${v},${v})`; g.lineWidth = l * s; bar(g, DOT, cx, cy); g.fill(); g.stroke() }
        const dark = document.createElement('canvas'); dark.width = w; dark.height = h; const q = dark.getContext('2d'); q.drawImage(line, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#3a3a3a'; q.fillRect(0, 0, w, h); g.drawImage(dark, 0, 0); blots(g, w, h, r, 900, '0,0,0', 2, 9, .45); g.strokeStyle = 'rgba(0,0,0,.6)'; for (let i = 0; i < 90; i++) { g.lineWidth = .8 + r() * 1.6; crack(g, r, r() * w, r() * h, 5, 10) } }); yield
      // real thickness: the same shape several times, one over the other
      const geo = new T.PlaneGeometry(W, H), side = mat({ color: '#33200f', alphaMap: shape, alphaTest: .45, metalness: .5, roughness: .8, envMap: around, envMapIntensity: .4 }); for (let i = 0; i < D.layers; i++) put(geo, side, x, y, .006 + D.thick * i / D.layers).castShadow = i === D.layers - 1
      face = A.old(new T.MeshStandardMaterial({ ...brassMap, color: '#e0b070', alphaMap: shape, alphaTest: .45, bumpMap: high, bumpScale: 5, emissiveMap: lit, emissive: '#ffae50', envMap: around, envMapIntensity: .9 }), { kind: 'brass', rust: .35, dust: .35, film: .5 }); put(geo, face, x, y, .006 + D.thick)
    },
    light(c, k) { if (face) { face.emissive.copy(c); face.emissiveIntensity = k } }
  }
}
