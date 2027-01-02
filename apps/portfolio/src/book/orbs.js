// The orbs: every story is a seal, and the seals gather in orbs by place, by time, by truth, or around the words somebody types.
// Here is only what is where, and what a touch means. glass.js draws it, main.js listens. All sizes here are pixels until the end of frame().
import { seeded, between } from '../engine/values.js'
import { groups, finder } from './find.js'
import { FAR } from './glass.js'
const mix = (a, b, k) => a + (b - a) * k, mod = (a, n) => ((a % n) + n) % n, TAU = 2 * Math.PI

export function orbs(works, tags, D, draw, hear) {
  const ways = D.ways.map(w => ({ ...w, groups: groups(works, w).map(g => ({ ...g, key: w.id + ':' + g.name })) })), seek = finder(works, tags, D.weight), rnd = seeded(97), N = works.length
  const seals = works.map(() => ({ x: 0, y: -.6, z: -1, r: .01, show: 0, near: 0, crack: 0, kick: 0, go: 0, own: rnd(), held: 0, home: '' })), balls = new Map(ways.flatMap(w => w.groups.map(g => [g.key, { x: 0, y: -.5, z: -1, r: .01, show: 0, hot: 0, brk: 1, read: 0, spin: rnd() * 6, way: w, g }])))
  let on = false, deep = 0, way = 0, open = null, pos = 0, aim = 0, focus = 0, query = '', list = [], cracked = -1, going = -1, rising = 0, strike = 0, struck = 0, stay = 0, over = -1, fresh = null, hand = null, told = '', read = 0, high = 0, W = 1, H = 1, area = [90, 120], idle = 0, push = 0, touch = false
  const level = () => open === null ? 'orbs' : 'seals', here = () => open === null ? ways[way].groups : list, count = () => here().length
  const front = () => count() ? mod(Math.round(aim), count()) : 0, quiet = () => { cracked = -1; stay = 0; over = -1 }
  const look = i => { if (i === focus) return; focus = i; quiet(); hear('touch') }
  /** Turn the wheel so that i comes to the front, the short way. */
  const bring = i => { const n = count(); let d = mod(i - aim, n); if (d > n / 2) d -= n; aim = Math.round(aim + d); look(i) }
  const wheel = (o, at = 0) => { open = o; pos = aim = at; focus = at; quiet(); fresh = null }
  const burst = i => { const g = ways[way].groups[i]; list = g.of; wheel(i); hear('burst') }
  const layout = () => { const port = W < H * .95, top = area[0], foot = H - area[1], A = foot - top, side = !port && A < 330, c = level() === 'orbs', size = side ? 15 : port ? 17 : 18
    const R = c ? Math.min(W * (port ? .235 : .125), A * (side ? .27 : .27), 170) : Math.min(W * (port ? .3 : .13), A * (side ? .4 : port ? H < 640 ? .17 : .21 : .25), 175), cx = !c && side ? W * .22 : W / 2, cy = c ? top + A * (side ? .38 : .45) : side ? top + A * .5 : top + R * 1.25 + A * .05
    return { port, side, size, R, cx, cy, Rx: !c && side ? W * .12 : port ? W * (c ? .56 : .5) : Math.min(W * .36, 600), tilt: A * (side ? .06 : c ? .1 : between(.1, .26, (count() - 3) * .05)), tx: !c && side ? W * .73 : W / 2, ty: cy + R * 1.16, most: side ? A : foot - cy - R * 1.16 - 12, wide: side ? W * .48 : Math.min(W - 44, 640) } }
  const spot = (i, n, L) => { let a = n > 1 ? mod((i - pos) / n + .5, 1) * 2 - 1 : 0; a = Math.sign(a) * Math.abs(a) ** (n > 4 ? .72 : 1) * Math.PI; const b = (1 - Math.cos(a)) / 2; return { x: L.cx + Math.sin(a) * L.Rx, y: L.cy - b * L.tilt, z: -b * 2.3, r: L.R * mix(1, .78, b), far: b } }
  const px = o => { const k = FAR / (FAR - o.z), u = H / 2; return [W / 2 + o.x * k * u, H / 2 - o.y * k * u, o.r * k * u] }
  const hit = (x, y) => { let best = -1, near = -99; here().forEach((g, i) => { const o = open === null ? balls.get(g.key) : seals[g], [a, b, r] = px(o); if (Math.hypot(x - a, y - b) < r * 1.04 && o.z > near) { near = o.z; best = i } }); return best }
  const api = {
    /** The story somebody is about to enter: its seal is cracked, or it is on its way into the book. */
    get ahead() { return going >= 0 ? going : cracked }, stop() { going = -1; quiet() },
    get on() { return on }, get deep() { return deep }, get busy() { return going >= 0 }, get query() { return query }, ways,
    show() { if (on) return; on = true; touch = false; if (deep < .02) { wheel(null); query = ''; for (const s of seals) Object.assign(s, { x: 0, y: -.6, z: -1, r: .01, show: 0, home: '' }); for (const b of balls.values()) Object.assign(b, { brk: 1, show: 0, read: 0 }) } },
    hide() { on = false; going = -1; quiet() },
    way(i) { if (i === way && open === null) return; query = ''; way = mod(i, ways.length); wheel(null); hear('burst') },
    seek(text) { const was = query; query = text; const found = seek(text); if (!found) { if (was && open === 'found') wheel(null); return } if (open === 'found' && found.join() === list.join()) return; list = found; wheel('found'); hear('touch') },
    /** Scrolling: a little is a turn of the wheel, and it always stops with one in front. */
    roll(d) { if (going >= 0 || count() < 2) return; push = d; idle = 0; aim += d; stay = 0; over = -1; const f = front(); if (f !== focus) look(f) },
    turn(n) { if (going < 0 && count()) bring(mod(front() + n, count())) },
    grab(x, y) { hand = { x, y, at: aim, v: 0, moved: false } }, 
    drag(x, y, dt) { if (!hand || going >= 0) return false; const dx = x - hand.x, dy = y - hand.y; if (!hand.moved && Math.hypot(dx, dy) < 9) return false; if (!hand.moved) { hand.moved = true; hand.flat = Math.abs(dx) >= Math.abs(dy); cracked = -1 } const a = hand.at - (hand.flat ? dx : dy) / (W < H ? W * .42 : 260); hand.v = mix(hand.v, (a - aim) / Math.max(dt, .004), .4); aim = a; stay = 0; const f = front(); if (f !== focus) look(f); return true },
    drop() { const h = hand; hand = null; if (h?.moved) { aim = Math.round(aim + between(-1.4, 1.4, h.v * .16)); look(front()); return true } return false },
    /** The mouse moves. Touch has no such thing: there, the one in front is the one you look at. */
    move(x, y) { if (going >= 0 || hand?.moved) return; fresh ??= [x, y]; if (Math.hypot(x - fresh[0], y - fresh[1]) < 14 && fresh[2] !== 1) return; fresh[2] = 1; const i = hit(x, y); if (i >= 0) look(i); if (i !== over) stay = 0; over = i; return i >= 0 },
    /** A click or a touch. Returns 'out' if it was a touch of the dark with nothing left to close. */
    tap(x, y, mouse) { if (going >= 0) return; touch = !mouse; const i = hit(x, y); if (i < 0) return api.up(); if (!mouse && i !== focus) return bring(i); if (mouse) look(i); api.act() },
    act() { if (going >= 0 || !count()) return; if (open === null) return burst(focus); const s = list[focus]; if (cracked === s) { going = s; rising = strike = struck = 0; hear('choose') } else { cracked = s; seals[s].kick = 1; hear('crack') } },
    up() { if (going >= 0) return; if (cracked >= 0) { cracked = -1; return } if (query) { query = ''; wheel(null); return 'clear' } if (open !== null) { wheel(null, open === 'found' ? 0 : open); return } return 'out' },
    /** The seal is in the book now, and the book does the rest. */
    land() { on = false; deep = 0; going = -1; quiet() },
    /** Coming home from a story that was entered here: its seal lifts out of the page. at: where it is, in pixels. */
    back(i, keep, [x, y, r]) { const t = touch; on = false; deep = 0; going = -1; api.show(); touch = t; way = keep.way ?? 0; query = keep.query ?? ''; if (query) { list = seek(query) ?? []; open = 'found' } else { open = Math.max(0, ways[way].groups.findIndex(g => g.of.includes(i))); list = ways[way].groups[open].of } pos = aim = focus = Math.max(0, list.indexOf(i)); quiet(); const u = H / 2; Object.assign(seals[i], { x: (x - W / 2) / u, y: (H / 2 - y) / u, z: 0, r: r / u, show: 1, near: 1, kick: .6 }) },
    keep: () => ({ way, query }),
    size(w, h, a) { if (w !== W || h !== H) told = ''; W = w; H = h; if (a[1] !== area[1] || a[0] !== area[0]) told = ''; area = a },
    say() { const i = touch || !matchMedia('(hover:hover)').matches ? 1 : 0, s = D.say; if (open !== null && !count()) return [s.none[i], '', s.none[i]]; if (open === null) { const g = here()[focus]; return [s.orbs[i], s.back[i], `${g.name}, ${g.of.length} ${g.of.length === 1 ? 'story' : 'stories'}`] } const w = works[list[focus]]; return [cracked === list[focus] ? s.cracked[i] : s.seals[i], s.back[i], [w.title, w.place, w.summary, w.length].join('. ')] },
    /** seal: where the seal of the open page is on the screen, or null while the book is not open yet. The chosen seal rises, waits for the book, and strikes into it. */
    frame(dt, time, seal) {
      deep = between(0, 1, deep + (on ? 1 : -1) * dt / .9); if (!deep) return null
      const L = layout(), u = H / 2, X = x => (x - W / 2) / u, Y = y => (H / 2 - y) / u, ease = (o, k, v, r) => { o[k] += (v - o[k]) * (1 - Math.exp(-dt * r)) }, D2 = deep * deep * (3 - 2 * deep)
      idle += dt; if (!hand?.moved && idle > .13 && aim !== Math.round(aim)) aim = push > 0 ? Math.ceil(aim - .18) : push < 0 ? Math.floor(aim + .18) : Math.round(aim); pos += (aim - pos) * (1 - Math.exp(-dt * 8))
      if (open === null && over >= 0 && over === focus && going < 0) { stay += dt / D.stay; if (stay >= 1) burst(focus) }
      if (going >= 0) { rising = Math.min(1, rising + dt / D.rise); if (rising === 1 && seal) { if (!strike) { seals[going].kick = 1; hear('crack') } strike = Math.min(1, strike + dt / D.strike) } if (strike === 1) struck++ }
      const soft = k => k * k * (3 - 2 * k), G = going >= 0 ? soft(rising) : 0, K = going >= 0 ? strike ** 2.4 : 0, D3 = D2 * (1 - .35 * G) * (1 - soft(going >= 0 ? strike : 0))
      // the orbs
      const now = ways[way], n = now.groups.length
      for (const b of balls.values()) { const i = b.way === now ? now.groups.indexOf(b.g) : -1, live = i >= 0 && on && open !== 'found' && open !== i; b.brk = between(0, 1, b.brk + (live ? -1 : 1) * dt / (live ? 1 : .85)); if (i < 0 || b.brk === 1 && !live) { if (b.brk === 1) b.show = b.read = 0; continue }
        const p = spot(i, n, open === null ? L : { ...L, cx: W / 2, cy: H * .36, Rx: W * .62, tilt: 0, R: L.R * .8 }), back = open !== null, f = back ? 0 : i === focus ? 1 : 0, first = b.show < .01; const z = back ? p.z * .4 - 2.6 : p.z, k = back ? 1 - z / FAR : 1, x = X(p.x) * k, y = Y(p.y) * k + Math.sin(time * .8 + i * 2) * .012
        if (first) { b.x = x * .3; b.y = -.5; b.z = z } ease(b, 'x', x, 9); ease(b, 'y', y, 7); ease(b, 'z', z, 9); ease(b, 'r', p.r / u * (1 + .07 * f), 7); ease(b, 'show', (back ? .2 : 1 - .45 * p.far) * D2 * (1 - G), 5); ease(b, 'hot', back ? 0 : f * (.3 + .7 * stay), 9); b.read = between(0, 1, b.read + (back || p.far > (L.port ? .3 : .8) ? -2 : b.brk < .3 ? 1 : 0) * dt / 1.3); b.spin += dt * (.12 + f * .3 + stay * 1.4) }
      // the seals
      const place = new Map(list.map((s, i) => [s, i])), inside = new Map(now.groups.flatMap(g => g.of.map((s, j) => [s, [balls.get(g.key), j, g.of.length]])))
      seals.forEach((s, i) => { let x, y, z, r, show, home, near = 0; const at = open === null ? undefined : place.get(i), [b, j, m] = inside.get(i)
        if (at !== undefined) { const p = spot(at, list.length, L), f = at === focus; home = 'wheel' + open; x = X(p.x); y = Y(p.y); z = p.z + (f ? .05 : 0); r = p.r / u * (f ? 1.06 : .9); show = f ? 1 : 1 - .6 * p.far; near = f ? 1 : 0 }
        else if (open === 'found') { const a = i / N * TAU + time * .04; home = 'dark'; z = -2.6; x = Math.cos(a) * W / H * 1.6; y = Math.sin(a) * 1.1; r = .14; show = .1 }
        else { const a = j * 2.4 + time * .18, d = m > 1 ? .66 * Math.sqrt((j + .5) / m) : 0; home = b.g.key; x = b.x + Math.cos(a) * d * b.r; y = b.y + Math.sin(a) * d * b.r; z = b.z; r = b.r * Math.min(.56, .66 / Math.sqrt(m)); show = open === null ? 1 - .5 * (i === -1 ? 0 : between(0, 1, -b.z / 2.3)) : b.show }
        if (s.home !== home) { s.home = home; s.held = 0 } s.held = Math.min(1, s.held + dt / 1.5); const q = 1 - Math.exp(-dt * mix(2.6 + 3 * s.own, 26, s.held ** 3)), dx = x - s.x, dy = y - s.y, swirl = (1 - s.held) * dt * 2.2 * (s.own > .5 ? 1 : -1)
        s.x += dx * q - dy * swirl; s.y += dy * q + dx * swirl; s.z += (z - s.z) * q; s.r += (r - s.r) * q; const mine = going === i
        ease(s, 'show', mine ? 1 : show * D2 * (1 - between(0, 1, G * 1.6)) * (on ? 1 : 0), on ? 6 : 9); ease(s, 'near', near, 6); ease(s, 'crack', cracked === i ? 1 : 0, cracked === i ? 9 : 4); s.kick *= Math.exp(-dt * 3); s.go = mine ? G * .34 : 0 })
      // the words
      const w = open !== null && count() ? works[list[focus]] : null, key = w ? w.id + L.size + Math.round(L.wide) + Math.round(L.most) : ''; if (key !== told) { told = key; read = 0; high = draw.tell(w, L.size / u, L.wide / u, L.most / u) } read = Math.min(1, read + dt / 1.1)
      for (const b of balls.values()) if (b.brk < 1 || b.show > 0) draw.orb(b.g.key, b.g.name, b.g.of, (L.port ? 23 : 24) / u)
      // the chosen one comes up to you, shakes, and goes down into the page
      const out = seals.map((s, i) => { if (going !== i) return s; const q = G ** 3 * (1 - K) * .012, up = { x: mix(s.x, 0, G * .8) + Math.sin(time * 57) * q, y: mix(s.y, .04, G * .8) + Math.sin(time * 71) * q, r: s.r * (1 + .32 * G) }, to = seal ? [X(seal[0]), Y(seal[1]), seal[2] / u] : [up.x, up.y, up.r]; return { ...s, x: mix(up.x, to[0], K), y: mix(up.y, to[1], K), z: mix(s.z, 0, G), r: mix(up.r, to[2], K), turn: G * G * .5 + K * 5.5, show: s.show * (1 - between(0, 1, K * 5 - 4)) } })
      return { aspect: W / H, time, dark: .6 * D3, seals: out, orbs: [...balls].filter(([, b]) => b.brk < 1 && b.show > 0), words: { x: X(L.tx), y: L.side ? Y(L.cy) + high / 2 : Y(L.ty), read: read, show: D2 * (1 - between(0, 1, G * 2)) * (on ? 1 : deep) }, deep: D3, enter: struck === 1 ? going : -1 }
    }
  }
  return api
}
