// How the runes of the loading moment go: each one comes apart in its own time, into threads of sparks. The air takes them, and the eye breathes most of them in.
// The numbers are in data/book.json under "rise": "wisps".
import * as L from './light.js'
/** Where the strokes of the runes are on the screen right now: [[x, y, how far along], ...] for every rune. */
function strokes(D) {
  const wheel = document.querySelector('#dawn .wheel'); if (!wheel) return []; wheel.style.animationPlayState = 'paused'
  const dawn = document.getElementById('dawn'), c = wheel.getBoundingClientRect(), em = parseFloat(getComputedStyle(dawn).fontSize), turn = new DOMMatrix(getComputedStyle(wheel).transform)
  return [...wheel.children].map(b => { const m = turn.multiply(new DOMMatrix(getComputedStyle(b).transform)), k = parseFloat(getComputedStyle(b.querySelector('svg')).width) / 6 || em * .07, out = []
    for (const p of b.querySelectorAll('g .hot')) { const l = p.getTotalLength(), n = Math.max(3, Math.round(l * D.fine)); for (let i = 0; i < n; i++) { const q = p.getPointAtLength(l * (i + Math.random()) / n), w = m.transformPoint(new DOMPoint((q.x - 2) * k, (q.y - 3) * k)); out.push([c.left + w.x, c.top + w.y, (q.y + 1) / 8]) } } return { b, out } })
}
export function wisps(T, D, { U, glow, to }) {
  let all = null, t = 0
  return {
    /** Lets the runes go. at: where the eye is. */
    go([x, y, rx, ry]) {
      const p = [], s = [], signs = strokes(D), order = signs.map((_, i) => i).sort(() => Math.random() - .5); let when = 0
      order.forEach(n => { const { b, out } = signs[n], from = when, way = Math.random() < .5 ? 1 : -1; when += D.gap * Math.random() ** 1.5 * 2; b.style.transition = `opacity ${.25 + Math.random() * .4}s ease-in ${from + .05}s`; b.classList.add('gone')
        const free = Math.random() < .2 ? .8 : D.free; for (const [a, c, far] of out) { const late = from + D.melt * Math.max(0, (way > 0 ? far : 1 - far) * .8 + (Math.random() - .5) * .5), q = Math.random(), r = Math.random(), lost = Math.random() < free ? 1 : 0; for (let i = 0; i < D.tail; i++) { p.push((a - x + (Math.random() - .5) * 1.6) / rx, (y - c + (Math.random() - .5) * 1.6) / ry, (i + Math.random() * .9) / D.tail); s.push(late, q, r, lost) } } })
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('seed', new T.Float32BufferAttribute(s, 4)); t = 0; all = new T.Points(g, glow(L.WISP, { uT: { value: 0 }, uLife: { value: new T.Vector2(...D.life) }, uWind: { value: D.wind } })); all.frustumCulled = false; all.renderOrder = 9; to.add(all); this.end = when + D.melt * 1.1 + D.life[0] + D.life[1]
    },
    draw(dt) { if (!all) return; t += dt; all.material.uniforms.uT.value = t; if (t > this.end + .3) { to.remove(all); all.geometry.dispose(); all.material.dispose(); all = null } }
  }
}
