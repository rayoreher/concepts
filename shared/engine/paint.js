// Draws the shots of data/shots.json on one canvas. All places and sizes in the data are in the units of the picture.
import { value, between, seeded, rgb } from './values.js'

const rnd = seeded(7), turn = Math.PI * 2, sheet = (w, h) => { const k = document.createElement('canvas'); k.width = w; k.height = h; return [k, k.getContext('2d')] }
const dots = Array.from({ length: 420 }, () => ({ a: rnd() * turn, r: Math.sqrt(rnd()), s: .12 + rnd() * .35, w: rnd() * turn, z: .5 + rnd() * 1.3 }))
const stars = Array.from({ length: 520 }, () => ({ a: rnd() * turn, d: rnd(), s: .5 + rnd(), h: rnd() }))

/* A cloud of numbers from 0 to 1, which says in what order a picture is woven away. */
const MW = 512, MH = 288; let cloud
function clouds() {
  if (cloud) return cloud; cloud = new Float32Array(MW * MH)
  for (const [s, a] of [[40, .5], [16, .28], [6, .14], [2, .08]]) {
    const gw = Math.ceil(MW / s) + 2, gh = Math.ceil(MH / s) + 2, g = Array.from({ length: gw * gh }, rnd)
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { const u = x / s, v = y / s, i = u | 0, j = v | 0, f = u - i, k = v - j, F = f * f * (3 - 2 * f), G = k * k * (3 - 2 * k); cloud[y * MW + x] += a * ((g[j * gw + i] * (1 - F) + g[j * gw + i + 1] * F) * (1 - G) + (g[(j + 1) * gw + i] * (1 - F) + g[(j + 1) * gw + i + 1] * F) * G) }
  }
  let lo = 9, hi = -9; for (const v of cloud) { lo = Math.min(lo, v); hi = Math.max(hi, v) } for (let i = 0; i < cloud.length; i++) cloud[i] = (cloud[i] - lo) / (hi - lo)
  return cloud
}

export function painter(canvas, pictures, shots, S) {
  const c = canvas.getContext('2d', { alpha: false }), img = {}; let W = 0, H = 0, ratio = Math.min(devicePixelRatio || 1, 1.75), slow = 0
  const size = () => { const r = canvas.getBoundingClientRect(); const w = Math.round(r.width * ratio), h = Math.round(r.height * ratio); if (w !== canvas.width || h !== canvas.height) { canvas.width = w; canvas.height = h } W = w; H = h }
  const KINDS = { weave, picture, reflect, dust, glow, flood, rush, ring, fall, embers, shade }
  const need = s => [s.picture, ...(s.layers ?? []).map(l => l.picture)].filter(Boolean)
  for (const s of shots) { for (const p of need(s)) if (!pictures[p]) throw Error(`shots.json, shot "${s.id}": no picture is called "${p}"`); for (const l of s.layers ?? []) if (!KINDS[l.kind]) throw Error(`shots.json, shot "${s.id}": no layer is called "${l.kind}"`) }
  const fetchOne = n => img[n] ??= new Promise((ok, no) => { const i = new Image(); i.onload = () => { img[n] = i; ok() }; i.onerror = () => { no(Error(`${pictures[n].file} is missing`)) }; i.src = pictures[n].file })
  const here = n => img[n] instanceof Image

  const V = v => value(v, S.t, S), oval = ([x, y, rx, ry], more = 0) => { c.beginPath(); c.ellipse(x, y, rx + more, ry + more, 0, 0, turn) }
  const put = n => { if (here(n)) c.drawImage(img[n], 0, 0, pictures[n].w, pictures[n].h) }
  const light = () => { c.globalCompositeOperation = 'screen' }
  const whole = () => c.setTransform(1, 0, 0, 1, 0, 0)

  /* ---- the layers a shot can have ---- */
  function picture(l) { c.globalAlpha *= V(l.amount); put(l.picture) }
  /* One picture replaces another thread by thread, with a glowing edge. Worked out again only when it moved. */
  function weave(l) {
    const p = V(l.amount), P = pictures[l.picture]; if (p <= 0 || !here(l.picture)) return; if (p >= 1) return put(l.picture)
    c.save(); c.beginPath(); c.rect(0, 0, P.w, P.h); c.ellipse(...l.inside, 0, 0, turn); c.clip('evenodd'); c.globalAlpha *= p; put(l.picture); c.restore()
    const m = l.made ??= { at: -1, out: sheet(P.w, P.h), mask: sheet(MW, MH), edge: sheet(MW, MH), order: order(l, P) }
    if (Math.abs(m.at - p) > .0015) {
      m.at = p; const a = m.a ??= m.mask[1].createImageData(MW, MH), e = m.e ??= m.edge[1].createImageData(MW, MH), T = p * 1.25 - .1, [r, g, b] = rgb(l.color).split(',').map(Number), glow = 150 * Math.min(1, 4 * p * (1 - p) + .2)
      for (let i = 0; i < m.order.length; i++) { const d = (T - m.order[i]) / .1, o = i * 4; a.data[o + 3] = 255 * between(0, 1, d + .5); e.data[o] = r; e.data[o + 1] = g; e.data[o + 2] = b; e.data[o + 3] = d > 1.2 || d < -1.2 ? 0 : glow * .8 * Math.exp(-d * d * 4) }
      m.mask[1].putImageData(a, 0, 0); m.edge[1].putImageData(e, 0, 0)
      const o = m.out[1]; o.globalCompositeOperation = 'source-over'; o.clearRect(0, 0, P.w, P.h); o.drawImage(m.mask[0], 0, 0, P.w, P.h); o.globalCompositeOperation = 'source-in'; o.drawImage(img[l.picture], 0, 0, P.w, P.h)
    }
    oval(l.inside); c.clip(); c.drawImage(m.out[0], 0, 0); light(); c.globalAlpha *= .55; c.drawImage(m.edge[0], 0, 0, P.w, P.h)
  }
  function order(l, P) { // "anywhere", "from-outside", or "from-left"
    const n = clouds(), [x, y, rx, ry] = l.inside; if (!l.order || l.order === 'anywhere') return n
    return n.map((v, i) => { const X = i % MW * P.w / MW, Y = (i / MW | 0) * P.h / MH; return l.order === 'from-left' ? between(0, 1, .25 * v + .75 * (X - x + rx) / (2 * rx)) : between(0, 1, .3 * v + .7 * (1 - Math.min(1, Math.hypot((X - x) / rx, (Y - y) / ry)))) })
  }
  /* Something outside passes over the glass. */
  function reflect(l) {
    const k = V(l.amount); if (k <= 0 || k >= 1 || !here(l.picture)) return; const [x, y] = l.inside, w = l.wide, h = w * pictures[l.picture].h / pictures[l.picture].w
    oval(l.inside); c.clip(); light(); c.globalAlpha *= l.bright * Math.sin(Math.PI * k); c.drawImage(img[l.picture], x - w / 2 + (k - .5) * l.passes, y - h / 2, w, h)
  }
  /* Specks of light that live inside an oval. */
  function dust(l) {
    const n = between(0, 1, V(l.amount)) * (l.many ?? dots.length), [x, y, rx, ry] = l.inside, t = S.life + S.t; if (n < 1) return; oval(l.inside); c.clip(); light(); c.fillStyle = `rgb(${rgb(l.color)})`; const all = c.globalAlpha
    for (let i = 0; i < n; i++) { const b = dots[i], a = b.a + t * b.s * (l.speed ?? 1), r = b.r * (.82 + .18 * Math.sin(t * .7 + b.w)); c.globalAlpha = all * .75 * (.35 + .65 * Math.abs(Math.sin(t * 1.7 + b.w))); c.beginPath(); c.arc(x + Math.cos(a) * r * rx * .96, y + Math.sin(a * 1.13 + b.w * .2) * r * ry * .96, b.z * (l.size ?? .8), 0, turn); c.fill() }
  }
  function spot(x, y, r, color, a) { if (a <= 0 || r <= 0) return; c.save(); light(); c.globalAlpha *= between(0, 1, a); const g = c.createRadialGradient(x, y, 0, x, y, r), k = rgb(color); g.addColorStop(0, `rgba(${k},1)`); g.addColorStop(.18, `rgba(${k},.45)`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore() }
  function glow(l) { const b = l.beat ? 1 + l.beat[0] * Math.sin((S.life + S.t) * turn * l.beat[1]) : 1; spot(...l.at, V(l.size) * b, l.color, V(l.amount) * (b + 1) / 2) }
  function flood(l) { const a = between(0, 1, V(l.amount)); if (!a) return; whole(); c.globalAlpha *= a; c.fillStyle = l.color; c.fillRect(0, 0, W, H) }
  /* Lines of light that fly past while a mind goes home. */
  function rush(l) {
    const a = V(l.amount); if (a <= 0) return; c.setTransform(1, 0, 0, 1, W / 2, H / 2); light(); const k = Math.max(W, H) / 1280, t = S.calm ? 0 : S.t + S.life * .35, cold = rgb(l.color), warm = rgb(l.warm); if (S.calm) c.globalAlpha *= .4
    for (const s of stars) { let d = (s.d - t * l.speed * s.s) % 1; if (d < 0) d++; const r = (40 + d * d * 900) * k, q = r + (20 + d * 260) * k; c.strokeStyle = `rgba(${s.h > .82 ? warm : cold},${a * d * .85})`; c.lineWidth = (.6 + d * 2.2) * k; c.beginPath(); c.moveTo(Math.cos(s.a) * r, Math.sin(s.a) * r); c.lineTo(Math.cos(s.a) * q, Math.sin(s.a) * q); c.stroke() }
  }
  /* A ring that opens on the ground. */
  function ring(l) { const r = V(l.amount); if (r <= 0 || r >= 1) return; light(); c.strokeStyle = `rgba(${rgb(l.color)},${.8 * (1 - r)})`; c.lineWidth = 5 * (1 - r) + 1; c.beginPath(); c.ellipse(...l.at, 30 + r * l.wide, (30 + r * l.wide) * (l.flat ?? .3), 0, 0, turn); c.stroke() }
  /* A small light falls, on a thread that breaks. */
  function fall(l) { const f = V(l.amount), a = V(l.show), [x, y] = l.from, X = x + (l.to[0] - x) * f, Y = y + (l.to[1] - y) * f; if (a <= 0) return; light(); c.strokeStyle = `rgba(${rgb(l.color)},${.5 * (1 - f) * a})`; c.lineWidth = .9; c.beginPath(); c.moveTo(x, y); c.lineTo(X, Y); c.stroke(); spot(X, Y, 26 * (1 - .72 * f), l.color, a) }
  /* Small lights that rise. */
  function embers(l) { const a = V(l.amount), [x, y, w, h] = l.inside; if (a <= 0) return; for (let i = 0; i < l.many; i++) { const b = dots[i], up = ((S.life + S.t) * 27 * b.s + b.w * 90) % h; spot(x + b.r * w * (i % 2 ? 1 : .7), y + h - up, 3 + b.z * 2, l.color, a * .5 * Math.sin(Math.PI * up / h)) } }
  /* Darkness with a soft edge. */
  function shade(l) { const a = between(0, 1, V(l.amount)); if (!a) return; const [x, y, rx, ry] = l.inside; c.globalAlpha *= a; c.translate(x, y); c.scale(1, ry / rx); const g = c.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, 'rgba(6,9,11,1)'); g.addColorStop(.55, 'rgba(6,9,11,.8)'); g.addColorStop(1, 'rgba(6,9,11,0)'); c.fillStyle = g; c.fillRect(-rx, -rx, 2 * rx, 2 * rx) }

  /* ---- one shot: the picture fills the screen, but what must be seen ("keep") is never cut off ---- */
  function shot(s) {
    const a = V(s.amount ?? [[s.from, 0], [s.from + (s.in ?? 0), 1], [s.to - (s.out ?? 0), 1], [s.to, 0]]); if (a <= 0) return
    if (s.picture) {
      const P = pictures[s.picture], [x, y] = s.at, k = s.keep ?? [0, 0, 0, 0], cover = Math.max(W / P.w, H / P.h), k1 = Math.min(cover, k[2] ? W / k[2] : cover, k[3] ? H / k[3] : cover)
      const z = S.calm ? 1 + (V(s.zoom) - 1) * .15 : V(s.zoom), place = (screen, all, at, mid) => all >= screen ? between(screen - all, 0, screen * mid - at) : (screen - all) * (mid === .5 ? .5 : .36)
      const lx = s.look?.x ? V(s.look.x) : x, ly = s.look?.y ? V(s.look.y) : y // on a screen that cannot show it all, the camera slides
      const ox = place(W, P.w * k1, lx * k1, .5) + x * k1 * (1 - z), oy = place(H, P.h * k1, ly * k1, .45) + y * k1 * (1 - z), K = k1 * z
      c.save(); c.globalAlpha = a; c.setTransform(K, 0, 0, K, ox, oy); put(s.picture); const all = c.getTransform()
      for (const l of s.layers ?? []) { c.save(); c.setTransform(all); KINDS[l.kind](l); c.restore() }
      // on a tall screen the picture ends before the screen does: let it end in the dark
      const up = oy, down = oy + P.h * K; whole(); c.globalAlpha = a
      for (const [edge, dir] of [[up, 1], [down, -1]]) if (dir > 0 ? edge > 1 : edge < H - 1) { const far = edge + dir * P.h * K * .2, g = c.createLinearGradient(0, edge, 0, far); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, Math.min(edge, far) - 1, W, Math.abs(far - edge) + 2); c.fillStyle = '#000'; if (dir > 0) c.fillRect(0, 0, W, edge); else c.fillRect(0, edge, W, H - edge) }
      c.restore()
    } else for (const l of s.layers) { c.save(); c.globalAlpha = a; KINDS[l.kind](l); c.restore() }
  }
  const now = s => S.t >= s.from && S.t <= s.to
  function frame(dt) {
    size(); whole(); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.fillStyle = '#000'; c.fillRect(0, 0, W, H)
    for (const s of shots) if (now(s)) shot(s)
    whole(); const g = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .45, W / 2, H / 2, Math.hypot(W, H) * .56); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.5)'); c.fillStyle = g; c.fillRect(0, 0, W, H)
    // too slow for this screen: fewer pixels, and never back up
    if (dt > 1 / 32) { if (++slow > 50 && ratio > .9) { ratio *= .8; slow = 0 } } else slow = Math.max(0, slow - .5)
  }
  const list = [...new Set(shots.flatMap(need))]
  return { frame, first: () => Promise.all(need(shots.find(now) ?? shots[0]).slice(0, 1).map(fetchOne)), rest: async () => { for (const n of list) await fetchOne(n) } }
}
