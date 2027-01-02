// The name on the cover: letters of cast brass, nailed on, with a line of light in the thick strokes. A short line of the name has lines of a circuit on both sides.
// The word and all sizes are in data/book.json under "title", so another name needs no code.
import { seeded } from '../engine/values.js'
import { crack } from './old.js'
const DOT = 976, PAD = 60

/** D: lines of the name (wide: how wide, gap: space between the letters), between: space between two lines, lean: how crooked the letters sit, thick, layers, bitten: how many pieces are missing. x, y: its middle on the cover */
export function letters(T, D, { FONT, paint, blots, mat, around, A, brassMap, x, y }) {
  const rnd = seeded(D.lines.length * 31 + 4), g0 = document.createElement('canvas').getContext('2d'); g0.font = `100px ${FONT}`
  // one row for every line: how large it is, where it stands, and where its letters are, if a letter is 100 high
  let down = 0; const rows = D.lines.map(({ text, wide, gap }) => { let at = 0; const set = [...text.toUpperCase()].map(c => { const w = g0.measureText(c).width, q = { c, x: at + w / 2, turn: (rnd() - .5) * 2 * D.lean, off: (rnd() - .5) * 90 * D.lean }; at += w + gap * 100; return q }); at -= gap * 100; const size = wide / at, tall = 70 * size; down += tall + D.between; return { set, at, size, wide, tall, foot: down - D.between } })
  const all = down - D.between, most = Math.max(...rows.map(r => r.wide)), W = most + PAD * 2 / DOT, H = all + PAD * 2 / DOT
  /** Calls f for every letter, with the pen where the letter is; s: one hundredth of its height. dot: pixels for one unit, (cx, cy): the middle of the name in pixels. */
  const each = (g, dot, cx, cy, f) => { for (const r of rows) { const s = r.size * dot; for (const q of r.set) { g.save(); g.translate(cx + (q.x - r.at / 2) * s, cy + (r.foot - all / 2) * dot + q.off * s * .5); g.rotate(q.turn); g.font = `${100 * s}px ${FONT}`; g.textAlign = 'center'; g.lineJoin = 'round'; f(q.c, s); g.restore() } } }
  /** Beside a short line: lines of a circuit that end in a knot. */
  const bar = (g, dot, cx, cy) => { g.beginPath(); g.lineCap = 'butt'; for (const r of rows) { const room = (most - r.wide) / 2; if (room < .12) continue; const y = cy + (r.foot - r.tall * .5 - all / 2) * dot, u = dot * .01; for (const e of [-1, 1]) { const X = v => cx + e * (r.wide / 2 * dot + v), end = (room - .02) * dot; g.moveTo(X(9 * u), y); g.lineTo(X(13 * u), y); g.lineTo(X(15.5 * u), y - 4 * u); g.lineTo(X(end), y - 4 * u); g.moveTo(X(11 * u), y + 3 * u); g.lineTo(X(end - 5 * u), y + 3 * u); g.lineTo(X(end - 2 * u), y + 6.5 * u); g.moveTo(X(5 * u), y - 2.6 * u); g.lineTo(X(8 * u), y); g.lineTo(X(5 * u), y + 2.6 * u); g.lineTo(X(2.6 * u), y); g.closePath() } } }
  const pw = Math.round(W * DOT), ph = Math.round(H * DOT), cx = pw / 2, cy = ph / 2, u = DOT * .01; let face = null
  const sheet = f => paint(pw, ph, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); f(g, w, h) }, false)
  return {
    /** The leather under the letters: pressed down and black with old dirt. */
    bed(g, high, X, Y, dot) { for (const [q, c, l] of [[g, 'rgba(6,4,3,.16)', .3], [g, 'rgba(6,4,3,.22)', .2], [g, 'rgba(4,3,2,.5)', .11], [high, 'rgba(60,60,60,.5)', .22], [high, 'rgba(20,20,20,.8)', .1]]) { q.save(); q.strokeStyle = c; each(q, dot, X(x), Y(y), t => { q.lineWidth = l * dot * .3; q.strokeText(t, 0, 0) }); q.lineWidth = l * dot * .18; bar(q, dot, X(x), Y(y)); q.stroke(); q.restore() } },
    * make(put) {
      const shape = sheet((g, w, h) => { const r = seeded(77); g.fillStyle = g.strokeStyle = '#fff'; each(g, DOT, cx, cy, (c, s) => { g.lineWidth = 5 * s; g.fillText(c, 0, 0); g.strokeText(c, 0, 0) }); g.lineWidth = 1.5 * u; bar(g, DOT, cx, cy); g.stroke()
        // what broke off, and what is cracked right through
        blots(g, w, h, r, D.bitten, '0,0,0', 3, 15, 1.3); g.strokeStyle = '#000'; for (let i = 0; i < 26; i++) { g.lineWidth = 1 + r() * 2; crack(g, r, r() * w, r() * h, 6, 11) } }); yield
      const line = document.createElement('canvas'); line.width = pw; line.height = ph; { const g = line.getContext('2d'); each(g, DOT, cx, cy, (c, s) => { g.fillStyle = '#fff'; g.globalCompositeOperation = 'source-over'; g.fillText(c, 0, 0); g.globalCompositeOperation = 'destination-out'; g.lineWidth = 5.6 * s; g.strokeText(c, 0, 0) }) }
      const lit = sheet((g, w, h) => { const r = seeded(5); g.drawImage(line, 0, 0); blots(g, w, h, r, 120, '0,0,0', 8, 40, 1); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .12; for (const d of [3, 6, 10]) for (const [a, b] of [[d, 0], [-d, 0], [0, d], [0, -d]]) g.drawImage(line, a, b) }); yield
      const high = sheet((g, w, h) => { const r = seeded(9); each(g, DOT, cx, cy, (c, s) => { g.fillStyle = '#e6e6e6'; g.fillText(c, 0, 0); for (let i = 7; i >= 0; i--) { const v = 70 + i * 22; g.strokeStyle = `rgb(${v},${v},${v})`; g.lineWidth = Math.max(1, s + i * s * .95); g.strokeText(c, 0, 0) } }); for (const [l, v] of [[1.5, 120], [1, 180], [.45, 230]]) { g.strokeStyle = `rgb(${v},${v},${v})`; g.lineWidth = l * u; bar(g, DOT, cx, cy); g.stroke() }
        const dark = document.createElement('canvas'); dark.width = w; dark.height = h; const q = dark.getContext('2d'); q.drawImage(line, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#3a3a3a'; q.fillRect(0, 0, w, h); g.drawImage(dark, 0, 0); blots(g, w, h, r, 900, '0,0,0', 2, 9, .45); g.strokeStyle = 'rgba(0,0,0,.6)'; for (let i = 0; i < 90; i++) { g.lineWidth = .8 + r() * 1.6; crack(g, r, r() * w, r() * h, 5, 10) } }); yield
      // real thickness: the same shape several times, one over the other
      const geo = new T.PlaneGeometry(W, H), side = mat({ color: '#33200f', alphaMap: shape, alphaTest: .45, metalness: .5, roughness: .8, envMap: around, envMapIntensity: .4 }); for (let i = 0; i < D.layers; i++) put(geo, side, x, y, .006 + D.thick * i / D.layers).castShadow = i === D.layers - 1
      face = A.old(new T.MeshStandardMaterial({ ...brassMap, color: '#e0b070', alphaMap: shape, alphaTest: .45, bumpMap: high, bumpScale: 5, emissiveMap: lit, emissive: '#ffae50', envMap: around, envMapIntensity: .9 }), { kind: 'brass', rust: .35, dust: .35, film: .5 }); put(geo, face, x, y, .006 + D.thick)
    },
    light(c, k) { if (face) { face.emissive.copy(c); face.emissiveIntensity = k } }
  }
}
