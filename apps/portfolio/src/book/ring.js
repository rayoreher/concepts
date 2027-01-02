// The ring under the book: every story stands on it as its sigil, the open one in front, the others smaller and darker towards the back.
// It is dragged, thrown, or turned with the wheel. When it comes to rest, the story in front is the one it asks for. main.js turns the page.
import { between } from '../engine/values.js'
import { signSvg } from '../engine/sign.js'
import { ownSigil } from './runes.js'
import { fog } from './fog.js'
const TAU = 2 * Math.PI, TICKS = 6

/** home: an empty element; name: the element that says which story is in front; works: all that stands on it, a story or something else with a title, a sigil, a light and maybe a least size; R: numbers from data/book.json; hit: makes a sound; go(i): a symbol was chosen with the keyboard */
export function ring(home, name, works, R, hit, go) {
  const N = works.length, cv = home.appendChild(document.createElement('canvas')), g = cv.getContext('2d'), wrap = d => d - N * Math.round(d / N)
  let pos = 0, speed = 0, held = null, rest = 0, wish = null, front = 0, point = null, focus = null, shown = false, half = 0, drawn = ''
  const signs = works.map((w, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.innerHTML = signSvg(w.sigil ?? ownSigil(w.title), 10, 10); b.ariaLabel = w.title; b.style.color = w.light ?? '#ffd08a'; home.append(b)
    b.onclick = e => { if (!e.detail) { wish = i; go(i) } } // a click with the mouse or a finger is seen by the ring itself
    b.onpointerenter = e => { if (e.pointerType === 'mouse') point = i }; b.onpointerleave = () => { point = null }; b.onfocus = () => { if (b.matches(':focus-visible')) focus = i }; b.onblur = () => { focus = null }
    return b })
  const mist = fog(home, works.map(w => w.light ?? '#ffd08a'), R.fog); let last = 0, run = 0, shape = null
  // stories near the front get more room than those at the sides, so that they can be read
  const where = d => { const a = d / N * TAU, b = a - R.warp * Math.sin(2 * a); return [Math.sin(b), Math.cos(b)] }, per = () => half * TAU / N * (1 - 2 * R.warp)
  home.onpointerdown = e => { if (e.button) return; held = { x: e.clientX, t: e.timeStamp, far: 0, on: signs.findIndex(b => b.contains(e.target)) }; speed = 0; wish = null; try { home.setPointerCapture(e.pointerId) } catch { } }
  home.onpointermove = e => { if (!held) return; const d = (held.x - e.clientX) / per(), dt = Math.max(.004, (e.timeStamp - held.t) / 1000); held.far += Math.abs(held.x - e.clientX); if (held.far > 5) { pos += d; speed = speed * .6 + d / dt * .4 } held.x = e.clientX; held.t = e.timeStamp }
  const loose = e => { if (!held) return; const h = held; held = null; if (e.type === 'pointerup' && h.far <= 5) { speed = 0; if (h.on >= 0) wish = h.on; return } if (h.far <= 5) return; if (e.timeStamp - h.t > 90) speed = 0; speed = between(-R.fast, R.fast, speed); rest = .02 }
  home.onpointerup = home.onpointercancel = loose
  home.addEventListener('wheel', e => { e.preventDefault(); wish = null; speed = 0; pos += between(-1, 1, (e.deltaY + e.deltaX) * (e.deltaMode ? 33 : 1) * R.wheel); rest = R.wait }, { passive: false })

  function draw() {
    const w = home.clientWidth, h = home.clientHeight, q = Math.min(2, devicePixelRatio || 1), size = between(R.small, R.big, w / 15), key = [pos.toFixed(3), w, h, front, point].join(); if (!w || key === drawn) return; const feet = []; drawn = key
    if (cv.width !== w * q) { cv.width = w * q; cv.height = h * q } half = w / 2 - size * .6
    const deep = (h - size * 1.45 - 8) / 2, mid = h - deep - 6, at = (s, c, k = 1) => [w / 2 + s * half * k, mid + c * deep * k]
    g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, w, h); g.lineCap = 'round'
    for (const [k, width] of [[1, 1.4], [.9, .8]]) for (let i = 0; i < 64; i++) { const a = i / 64 * TAU, b = (i + 1) / 64 * TAU, near = (1 + Math.cos(a)) / 2; g.strokeStyle = `rgba(224,158,92,${.12 + .6 * near * near})`; g.lineWidth = width; g.beginPath(); g.moveTo(...at(Math.sin(a), Math.cos(a), k)); g.lineTo(...at(Math.sin(b), Math.cos(b), k)); g.stroke() }
    for (let i = 0; i < N * TICKS; i++) { const [s, c] = where(wrap(i / TICKS - pos)), near = (1 + c) / 2, long = i % TICKS === 0; g.strokeStyle = `rgba(255,214,150,${(.1 + .7 * near * near) * (long ? 1 : .55)})`; g.lineWidth = long ? 2 : 1; g.beginPath(); g.moveTo(...at(s, c, 1)); g.lineTo(...at(s, c, long ? .88 : .94)); g.stroke() }
    signs.forEach((b, i) => { const [s, c] = where(wrap(i - pos)), near = Math.max((1 + c) / 2, works[i].least ?? 0), big = (size * (.42 + .58 * near) * (i === front ? 1.18 : 1)) / 30, [x, y] = at(s, c); feet.push({ x, y, near, big, front: i === front || i === point }); b.style.transform = `translate(${(x - 22).toFixed(1)}px,${(y - 22 - 15 * big - 3).toFixed(1)}px) scale(${big.toFixed(3)})`; b.style.opacity = i === front || i === point ? 1 : (.3 + .5 * near * near).toFixed(2); b.style.zIndex = Math.round(near * 20) }); shape = { w, h, feet, at: (s, c) => [...at(s, c, .97), (1 + c) / 2] }
  }
  return {
    /** Something outside the ring means sign i: it lights up as if it were touched. null: no longer. */
    mean(i) { point = i },
    /** at: the open story; lift: how far the corner of the page is lifted; free: the book can turn; open: the book shows its pages. Gives back the story the ring asks for, or null. */
    frame(dt, at, lift, free, open) {
      if (open && !shown) { pos = at - R.enter; wish = null } shown = open; if (!open) return null
      let ask = null
      if (wish !== null) { if (wish === at) wish = null; else if (free) ask = wish }
      if (!held) {
        if (Math.abs(speed) > .8) { pos += speed * dt; speed *= Math.exp(-dt * R.brake); rest = .02 }
        else if (rest > 0) { speed = 0; if ((rest -= dt) <= 0) wish = (Math.round(pos) % N + N) % N }
        else { const to = wish ?? focus ?? at; pos += (wrap(to - pos) + (to === at ? lift * 1.6 : 0)) * (1 - Math.exp(-dt * R.pull)) }
      }
      const now = (Math.round(pos) % N + N) % N, moves = held?.far > 5 || rest > 0 || wish !== null || focus !== null; if (now !== front) { front = now; if (moves) { hit('tick'); navigator.vibrate?.(6) } }
      const say = moves ? front : point; if (name.dataset.of !== String(say)) { name.dataset.of = say; document.body.classList.toggle('ringing', say !== null); if (say !== null) { name.textContent = works[say].title; name.style.setProperty('--own', works[say].light ?? '#ffd08a') } }
      signs.forEach((b, i) => { const c = i === at ? 'true' : null; if (b.ariaCurrent !== c) b.ariaCurrent = c }); draw(); run += ((pos - last) / Math.max(.004, dt) - run) * Math.min(1, dt * 8); last = pos; if (shape && home.clientWidth) mist(dt, { ...shape, speed: run }); return ask
    }
  }
}
