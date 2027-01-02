// Mist around the feet of the signs on the ring: thick where a story stands, almost nothing between them. It takes the light of the story it lies on,
// stays behind when the ring turns, and rises where a sign is in front. Small painted clouds, so it costs next to nothing.
import { seeded, between } from '../engine/values.js'
import { noise } from './old.js'
const W = 96, H = 48

/** One cloud in one colour, with holes in it. */
function cloud(colour, seed) {
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = W; c.height = H; g.fillStyle = colour; g.fillRect(0, 0, W, H); const d = g.getImageData(0, 0, W, H)
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const u = x / W * 2 - 1, v = y / H * 2 - 1, r = Math.hypot(u, v), n = noise(u * 2.2 + seed, v * 1.5, seed) * .55 + noise(u * 5 + seed, v * 3.4, 3) * .3 + noise(u * 11, v * 7 + seed, 7) * .15; d.data[(y * W + x) * 4 + 3] = 255 * between(0, 1, (1 - r) * 1.5) ** 1.5 * between(0, 1, n * 2.6 - .75) }
  g.putImageData(d, 0, 0); return c
}
/** home: the element of the ring, colours: one for each story, F: numbers from data/book.json under "ring": "fog" */
export function fog(home, colours, F) {
  const cv = home.appendChild(document.createElement('canvas')), g = cv.getContext('2d'), rnd = seeded(12), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, own = colours.map((c, i) => cloud(c, i * 3.7)), grey = [1, 2, 3].map(i => cloud('#9db4b8', i * 11.3)), puffs = colours.flatMap((_, i) => Array.from({ length: F.puffs }, (_, k) => ({ i, k, t: rnd() * F.life, a: rnd(), b: rnd(), way: rnd() < .5 ? -1 : 1 }))), thin = Array.from({ length: F.thin }, (_, i) => ({ at: i / F.thin, a: rnd(), n: i % 3 })); cv.className = 'fog'
  let wind = 0, time = 0, wait = 0, still = false
  return (dt, { w, h, at, feet, speed }) => {
    time += calm ? 0 : dt; wind += (speed - wind) * Math.min(1, dt * 3); if ((wait -= dt) > 0 || calm && still === w) return; wait = 1 / 40; still = w
    const q = Math.min(1.5, devicePixelRatio || 1), up = cv.offsetHeight - h >> 1, side = cv.offsetWidth - w >> 1; if (cv.width !== Math.round(cv.offsetWidth * q) || cv.height !== Math.round(cv.offsetHeight * q)) { cv.width = Math.round(cv.offsetWidth * q); cv.height = Math.round(cv.offsetHeight * q) }
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.globalCompositeOperation = 'lighter'
    const put = (c, x, y, s, k, turn = 1) => { if (k < .01) return; g.globalAlpha = Math.min(1, k); g.setTransform(q * turn, 0, 0, q, (x + side) * q, (y + up) * q); g.drawImage(c, -s / 2, -s * .22, s, s * .44) }
    // a thin veil that runs along the whole ring
    for (const p of thin) { const a = (p.at + time * .006 * (1 + p.a)) * 2 * Math.PI, [x, y, near] = at(Math.sin(a), Math.cos(a)); put(grey[p.n], x, y - 2, F.size * (.5 + near) * (.8 + .5 * p.a), F.rest * (.35 + near) * (.6 + .4 * Math.sin(time * .7 + p.a * 20))) }
    // thick mist where a story stands
    for (const p of puffs) { const f = feet[p.i], t = ((time + p.t) / F.life + p.k / F.puffs) % 1, live = Math.sin(t * Math.PI), s = F.size * f.big * (.55 + .75 * t) * (.8 + .4 * p.b); put(p.k % 2 ? grey[p.k % 3] : own[p.i], f.x + ((p.a - .5) * 30 + p.way * t * 13 + Math.sin(time * .8 + p.b * 9) * 3) * f.big - wind * t * 9, f.y + 2 - t * t * F.high * f.big * (f.front ? 1.5 : 1) + (p.b - .5) * 4, s, F.strong * live * (.25 + .75 * f.near) * (f.front ? 1.25 : .8), p.way) }
  }
}
