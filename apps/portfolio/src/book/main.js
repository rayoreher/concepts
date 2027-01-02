// The visitor and the book. Scrolling turns the pages one after the other. A page whose seal is chosen does not turn any more: there, scrolling casts the spell.
// A click on an empty place, or a typed letter, brings up the orbs: orbs.js says what is where.
// All listeners and the only frame loop are here. The clock S.t says where the book is: 0 closed, 20 open, 55 read, 100 inside the story.
import { value, between } from '../engine/values.js'
import { player } from '../engine/sound.js'
import { ring } from './ring.js'
import { orbs } from './orbs.js'
import { scene } from './scene.js'
import { loader } from './load.js'
import { gaze } from './gaze.js'
import { first as guess, judge, saved, save } from './quality.js'
const $ = i => document.getElementById(i), FROM = 'concepts.orbs', OPEN = 20, FRESH = 22

/**
 * At first there is only the eye, asleep, while everything else is made around it. Then the runes come apart, the eye takes them and wakes, and the world comes out of it.
 * note hears how far the loading is, 0 to 1; while the eye is there it also hears where (x, y, half width, half height). At 1 the runes are on their way, and at 2 the eye follows the mouse.
 */
export async function open(works, tags, go, leave, note = () => {}) {
  note(.3); sessionStorage.removeItem(FROM)
  const [D, sounds, DO, hall, first, gate, V0] = await Promise.all(['data/book', 'data/sound', 'data/orbs', 'data/room', 'data/first', 'engine/arrive', 'data/device'].map(async n => (await fetch(n + '.json')).json())), type = document.fonts.load('40px Marcellus'); note(.36)
  let pinned = false; const from0 = performance.now(), J = judge(V0, guess(V0, { touch: matchMedia('(hover:none)').matches, memory: navigator.deviceMemory, saved: saved() }), devicePixelRatio, n => { B.level(V0.levels[n]); save(V0.levels[n].id) })
  const B = scene($('stage'), works, D.age, hall, D.rise, D.title, gate, V0.levels[J.level], ms => { J.work(ms); meter?.work(ms) }), S = { t: 0 }, sound = player(sounds, S), events = [], K = D.keys, Q = D.scroll, N = works.length, REST = D.rest, I = D.rise, Z = I.sleep, O = orbs(works, tags, DO, B.orbs, id => sound.hit(id))
  let at = 0, turning = null, chosen = null, since = Infinity, gone = false, lean = [0, 0], from = performance.now(), on = true, buzz = 0, unit = 1, near = 0, over = false, pick = 0, kick = 0, spin = 0, lift = 0, told = '', drawn = 0, rise = -1, pose = null, fixed = false, told0 = 0, wait = 0, sorry = 0, flying = false, beat = 0, home = null, closing = false, seen = { read: 0, picture: 0 }
  // asleep: how long already, how much is made, and what the eye did in its last moment
  let made = false, slept = 0, share = .4, rest = null, last = null, sat = '', dream = null
  const asleep = t => { const u = t % Z.seconds, v = n => value(Z[n], u); return { dawn: 0, out: between(0, 1, t / Z.out), near: 1, doze: 1, surge: 0, sway: 1, open: v('open'), power: v('power'), gaze: [v('left'), v('up')], nod: [v('tip'), v('turn'), v('roll')] } }
  const mixed = (a, b, k) => { const q = {}; for (const n in b) q[n] = Array.isArray(b[n]) ? b[n].map((v, i) => a[n][i] + (v - a[n][i]) * k) : a[n] + (b[n] - a[n]) * k; return q }
  const sleeping = ms => { if (B.stale) B.measure(); const eye = B.sleep({ time: ms / 1000, rise: last = asleep(dream ?? slept) }), key = eye.map(Math.round).join(); if (key !== sat) { sat = key; note(share, eye) } }
  // the way: first the book opens, then every page has its stretch; a chosen page has a stretch of its own
  const length = () => { $('way').style.height = (chosen ? chosen.y + (Q.cast + 1) * unit : (Q.open + N * Q.page + 1) * unit) + 'px' }, seek = (y, smooth) => scrollTo({ top: y, behavior: smooth ? 'smooth' : 'instant' }), yOf = (i, f) => (Q.open + (i + f) * Q.page) * unit, far = () => document.documentElement.scrollHeight - innerHeight
  const place = () => { const p = scrollY / unit; if (p < Q.open) return { i: 0, f: 0, t: p / Q.open * OPEN }; const u = between(0, N - .001, (p - Q.open) / Q.page), i = Math.floor(u), f = u - i; return { i, f, t: Math.max(i ? FRESH : OPEN, OPEN + (REST - OPEN) * Math.min(1, f / Q.read)) } }
  const dial = ring($('marks'), $('which'), [...works, D.shut], D.ring, id => sound.hit(id), i => send('pick', i)) // the closed book stands between the last story and the first
  function tell() { const w = works[at]; $('name').textContent = w.title; $('about').textContent = [w.spell, w.place, w.summary, w.length].filter(Boolean).join(' '); $('enter').href = $('ahead').href = go(w); $('enter').ariaLabel = `Choose ${w.title}`; document.body.style.setProperty('--light', w.light ?? '#ffd08a') }
  const drop = () => { chosen = null; length() }
  const ways = O.ways.map((w, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = w.name; b.onclick = () => send('way', i); $('ways').append(b); return b }), word = $('seek'); word.placeholder = DO.say.seek; word.ariaLabel = DO.say.seek
  let keys = 0, mouse = matchMedia('(hover:hover)').matches
  const room = () => { const h = innerHeight, phone = innerWidth < 800; O.size(innerWidth, h, [h < 480 ? 46 : phone ? 104 : 74, $('foot').offsetHeight + keys]) }, sign = () => { ways.forEach((b, i) => b.ariaCurrent = !O.query && O.keep().way === i ? 'true' : null); document.documentElement.style.overflow = O.on ? 'hidden' : ''; if (O.on) document.body.dataset.stage = 'orbs'; told = '' }
  const does = {
    /** The orbs rise out of the book. */
    orbs() { if (gone || turning || chosen || O.on) return; B.orbs.wake(); O.show(); word.value = ''; sign(); sound.hit('burst'); if (mouse) word.focus({ preventScroll: true }) },
    book() { O.hide(); word.value = ''; word.blur(); sign() },
    way(i) { word.value = ''; O.way(i); sign(); if (mouse) word.focus({ preventScroll: true }) },
    seek() { O.seek(word.value); sign() },
    up() { const r = O.up(); if (r === 'clear') word.value = ''; if (r === 'out') does.book(); else sign() },
    /** A sign of the ring: a story, or after the last one the cover. */
    pick(i) { if (i === N) does.close(); else does.turn(i) },
    /** Shuts the book from any page. Scrolling down stops it. */
    close() { if (gone || turning || closing || home || O.busy || S.t < OPEN) return; drop(); closing = true; seek(0); sound.hit('turn') },
    turn(to) { if (to < 0 && S.t >= OPEN) return does.close(); to = (to + N) % N; if (gone || turning || closing) return; if (chosen) drop(); if (S.t < OPEN) { at = to; B.page(at); tell() } seek(yOf(to, .6)) },
    sound() { sound.on(!sound.playing()); $('sound').textContent = sound.playing() ? 'Sound is on' : 'Sound' },
    choose() { if (gone || turning || closing || S.t < 46 || S.t > 60) return; if (chosen) return seek(far(), true); home = null; chosen = { y: scrollY }; length(); kick = 1; sound.hit('choose'); navigator.vibrate?.([25, 50, 70]) },
    /** The seal from the orbs has struck the page: the book casts the spell by itself. */
    land() { const keep = O.keep(); O.land(); word.value = ''; word.blur(); sign(); chosen = { y: scrollY, keep }; length(); beat = DO.beat; kick = 1; sound.hit('burst'); navigator.vibrate?.([40, 40, 90]) },
    /** Out of a story, when the page was kept: the spell runs backwards, and the same page lies open. Whoever came from the orbs goes on to them. */
    back() { gone = flying = false; drop(); seek(yOf(at, .6)); S.t = 99.4; home = JSON.parse(sessionStorage.getItem(FROM)); if (home) B.orbs.wake() },
    size() { const p = scrollY / unit, y = chosen && chosen.y / unit, was = unit; B.size(); unit = $('tall').offsetHeight || innerHeight; if (chosen) chosen.y = y * unit; length(); if (unit !== was) seek(p * unit); room() }
  }
  const look = gaze(D.gaze), load = loader(works, first, go, D.load), send = (...e) => events.push(e)
  addEventListener('resize', () => send('size')); $('sound').onclick = () => send('sound')
  const e0 = $('enter'); e0.onclick = e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); send('choose') }; e0.onpointerenter = e => { over = e.pointerType === 'mouse' }; e0.onpointerleave = () => { over = false }; e0.onfocus = () => { over = e0.matches(':focus-visible') }; e0.onblur = () => { over = false }
  // the orbs: the wheel and the finger turn them, a click or a touch means something, letters look for stories
  const cv = $('stage'); let wasOn = false, moved = 0, lit = false
  const onEdge = e => !O.on && !gone && !turning && !chosen && S.t > REST - 20 && S.t < REST + 3 && B.edge(e.clientX, e.clientY, D.shut.edge), rim = yes => { if (yes === lit) return; lit = yes; dial.mean(yes ? N : null); cv.style.cursor = yes ? 'pointer' : '' }; cv.onpointerleave = () => rim(false)
  cv.onpointerdown = e => { wasOn = O.on; mouse = e.pointerType === 'mouse'; if (!O.on || e.button) return; cv.setPointerCapture(e.pointerId); O.grab(e.clientX, e.clientY); moved = e.timeStamp }
  cv.onpointermove = e => { if (!O.on) { if (e.pointerType === 'mouse') rim(onEdge(e)); return } if (!O.drag(e.clientX, e.clientY, (e.timeStamp - moved) / 1000) && e.pointerType === 'mouse') cv.style.cursor = O.move(e.clientX, e.clientY) ? 'pointer' : ''; moved = e.timeStamp }
  cv.onpointerup = e => { if (!wasOn || !O.on || e.button || O.drop()) return; if (O.tap(e.clientX, e.clientY, mouse) === 'out') does.book(); else { if (!O.query) word.value = ''; sign() } }; cv.onpointercancel = () => O.drop()
  // an iPhone must be asked before it tells how it is held, and only after a touch: that touch is for the eye
  const onEye = e => { const [x, y, rx, ry] = B.eye(); return S.t < 3 && Math.hypot((e.clientX - x) / rx, (e.clientY - y) / ry) < 1.15 }
  cv.onclick = e => { if (!wasOn && look.ask && onEye(e)) { look.allow().then(yes => { told = ''; if (yes) { sound.hit('crack'); navigator.vibrate?.(30) } }); return } const edge = !wasOn && onEdge(e); rim(false); cv.style.cursor = ''; if (!wasOn) send(edge ? 'close' : 'orbs') }; $('call').onclick = () => send(O.on ? 'book' : 'orbs'); word.oninput = () => send('seek')
  addEventListener('wheel', e => { if (!O.on) return; e.preventDefault(); O.roll(between(-.6, .6, (e.deltaY + e.deltaX) * (e.deltaMode ? 33 : 1) / 150)) }, { passive: false })
  visualViewport?.addEventListener('resize', () => { const v = visualViewport, k = Math.max(0, Math.round(innerHeight - v.height - v.offsetTop)); keys = k > 80 ? k : 0; $('foot').style.bottom = keys + 'px'; document.body.classList.toggle('typing', keys > 0); room() })
  addEventListener('keydown', e => {
    if (!document.body.classList.contains('book')) return; const letter = e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey, free = e.target === document.body || e.target === word
    if (!O.on) { if (letter && !chosen && !turning && !gone && S.t <= REST + 1) { does.orbs(); word.focus({ preventScroll: true }) } return }
    const n = { ArrowDown: 1, ArrowUp: -1, ...(word.value ? {} : { ArrowRight: 1, ArrowLeft: -1 }) }[e.key]; if (n) { e.preventDefault(); O.turn(n) } else if (e.key === 'Enter' && free) { e.preventDefault(); O.act(); word.blur() } else if (e.key === 'Escape') { e.preventDefault(); send('up') } else if (letter && e.target !== word) word.focus({ preventScroll: true })
  })
  addEventListener('keydown', e => { if (O.on) return; if (e.key === 'ArrowRight') send('turn', at + 1); if (e.key === 'ArrowLeft') send('turn', at - 1); if (e.key === 'Escape') { if (chosen) { seek(chosen.y); drop() } else send('close') } })
  let finger; addEventListener('touchstart', e => { finger = O.on || $('marks').contains(e.target) ? null : [e.touches[0].clientX, e.touches[0].clientY] }, { passive: true }); addEventListener('touchend', e => { if (!finger) return; const x = e.changedTouches[0].clientX - finger[0], y = e.changedTouches[0].clientY - finger[1]; if (Math.abs(x) > 56 && Math.abs(x) > 2 * Math.abs(y)) send('turn', at + (x < 0 ? 1 : -1)) }, { passive: true })
  document.addEventListener('visibilitychange', () => sound.rest(document.hidden)); addEventListener('pageshow', e => { if (e.persisted) send('back') }); addEventListener('pagehide', () => sound.rest(true))

  function frame(ms) {
    if (!on) return; requestAnimationFrame(frame); const real = between(0, .2, (ms - from) / 1000)
    if (!made || rise < 0) { // the eye sleeps. When all is ready the whole book is drawn a few times behind it, so that nothing stops later
      slept += Math.min(real, .05); from = ms; if (made && slept > Z.least && dream === null) { if (drawn++ < 3) { const r = asleep(slept); B.draw({ ...seen, rise: last = r, old: null, front: 0, open: 0, dim: 0, charge: 0, through: 0, flash: 0, show: 1, turn: 0, time: ms / 1000, lean, clock: 0, near, pick, kick, spin }, null) } else { rise = 0; B.free(); document.body.classList.add('rising'); note(1); events.length = 0; does.size(); seek(0) } } else sleeping(ms)
      if (rest) { const r = rest; rest = null; setTimeout(r) } if (rise < 0) return }
    if (!fixed && rise < I.say && scrollY) seek(0) // every load starts with the closed book, whatever was scrolled before or during it
    const dt = between(0, .05, (ms - from) / 1000); if (!fixed && rise < I.end) { const was = rise, by = real * (S.t > 3 ? 5 : 1); rise += by; if (was < I.say && rise >= I.say) document.body.classList.remove('rising'); if (rise >= I.end) note(2) } if (pinned === false) J.frame(ms - from, rise >= I.end && !turning && !closing && !gone && S.t < REST + 4 && Math.abs(S.t - told0) < .01); told0 = S.t; meter?.frame(ms - from); from = ms
    for (const [e, x] of events.splice(0)) (does[e] ?? (() => { throw Error('no event is called ' + e) }))(x)
    if (chosen && !gone && scrollY < chosen.y - .1 * unit) { drop(); seek(yOf(at, .6)) }
    const was = S.t, p = place(), toward = (k, d) => Math.min(1, dt * d) * k
    if (closing && (S.t <= D.shut.asleep || scrollY > .3 * unit)) { closing = false; if (S.t <= D.shut.asleep) { sound.hit('shut'); navigator.vibrate?.(60) } }
    if (!chosen && !turning && !gone && !closing && p.i !== at && S.t <= REST + 1) { if (S.t < OPEN) { at = p.i; B.page(at); tell() } else { const way = p.i > at ? 1 : -1; turning = { way, u: way > 0 ? lift : 0, old: { read: seen.read, picture: seen.picture } }; B.next(at = p.i); B.page(at); tell(); since = -9; S.t = way > 0 ? FRESH : REST; lift = 0; sound.hit('turn') } }
    // while the story is on its way the spell only goes as far as the story has come: what you see grow is the download
    load.want(gone ? at : chosen ? at : O.on ? O.ahead : -1, ms); const free = gone || load.open(ms), cap = free ? 100 : value(D.load.cap, load.share), asked = chosen?.keep ? beat > 0 ? REST : 100 : chosen ? REST + (100 - REST) * between(0, 1, (scrollY - chosen.y) / Math.max(1, far() - chosen.y - 2)) : 0
    if (load.broken && !gone) { load.forget(); O.stop(); sorry = ms + 7000; if (chosen) { drop(); seek(yOf(at, .6)) } }
    const aim = chosen ? Math.min(asked, cap) : p.i === at ? p.t : S.t, d = aim - S.t, v = value(D.pace, S.t) * (d < 0 ? 3 : flying ? DO.hurry : chosen?.keep ? value(DO.cast, S.t) : 1); if (beat > 0) beat -= dt; if (closing) S.t = Math.max(0, S.t - value(D.shut.pace, S.t) * dt); else if (!gone && !turning) S.t += Math.sign(d) * Math.min(Math.abs(d) * Math.min(1, dt * 7), v * dt); if (chosen && aim >= 99.5 && d < .6 && d > 0) S.t = aim
    let turn = 0; since += dt; const up = !turning && !chosen && p.i === at && at < N - 1 ? between(0, 1, (p.f - .78) / .22) * .17 : 0; lift += toward(up - lift, 8)
    if (turning) { const q = D.turn, u = turning.u += dt / q.seconds; turn = turning.way * between(.001, 1, u); if (u >= q.wake && since < 0) since = 0; if (u >= 1) turning = null } else if (lift > .004) { turn = lift; B.next(at + 1) }
    const V = n => value(K[n], S.t), by = between(0, 1, since / D.turn.read), ready = S.t > 47 && S.t < 60 && by > .8 && !turning
    near += toward((over && ready ? 1 : 0) - near, 7); pick += toward((chosen ? 1 : 0) - pick, 6); kick *= Math.exp(-dt * 2.6); spin += dt * (near * .35 + pick * 1.1 + kick * 5); const want = look.frame(dt, S.t < 11 && !O.on); lean = lean.map((l, i) => l + toward(want[i] - l, 3))
    const ask = dial.frame(dt, at, lift, !turning && !gone && !closing, S.t >= 11 && !O.on && !gone); if (ask !== null) does.pick(ask)
    const orb = O.frame(dt, ms / 1000, S.t > REST - 5 ? B.where() : null), deep = orb?.deep ?? 0, charge = V('charge'); seen = { read: Math.min(V('read'), by, 1 - deep * 1.02), picture: Math.min(V('picture'), between(0, 1, by * 1.6 - .6), 1 - deep) }; const at0 = k => value(I[k], rise), awake = rise >= I.end, follow = awake ? 1 : at0('follow'), see = lean.map(l => l * follow), calm = [0, 0, 0], up1 = pose ?? (awake ? null : mixed(last, { dawn: at0('dawn'), out: 1, near: at0('near'), doze: at0('doze'), surge: at0('surge'), sway: 1, open: at0('open'), power: at0('power'), gaze: [see[0] + at0('look'), see[1]], nod: [at0('tip'), 0, 0] }, value([[0, 0], [I.blend, 1]], rise))); B.draw({ ...seen, rise: up1, old: turning?.old ?? null, front: V('front') * (1 - .55 * deep), open: V('open'), dim: at || S.t > REST ? 1 : V('dim'), charge, through: V('through'), flash: V('flash'), show: 1, turn, time: pose?.time ?? ms / 1000, lean: see, clock: S.t, near, pick, kick, spin }, orb)
    sound.frame(was); if (charge > .08 && S.t > was && ms > buzz) { navigator.vibrate?.(18 + 50 * charge); buzz = ms + 420 - 330 * charge }
    // what the page says now
    wait = !free && !gone && chosen && asked > cap && S.t > cap - 2 ? wait + dt : 0; const held = wait > D.load.say; if (document.body.classList.toggle('held', held)) { $('hint').textContent = D.words.held; $('more').textContent = Math.round(load.share * 100) + ' %'; told = '' }
    // from the orbs: the book turns to the story while its seal is still in the air
    if (flying !== O.busy && (flying = O.busy)) { since = 9; if (at !== O.ahead) { at = O.ahead; B.page(at); tell() } seek(yOf(at, .6)) }
    if (orb?.enter >= 0) does.land()
    if (home && !chosen && !turning && S.t < REST + 3) { O.back(at, home, B.where()); home = null; word.value = O.query; sign(); sound.hit('burst') }
    if (held) return
    if (O.on) { const [hint, more, heard] = O.say().map((s, i) => i === 1 && ms < sorry ? D.words.broken : s); if (told !== hint + more + heard) { told = hint + more + heard; document.body.dataset.stage = O.busy ? 'cast' : 'orbs'; $('hint').textContent = hint; $('more').textContent = more; $('said').textContent = heard; $('call').ariaLabel = 'Back to the book'; room() } if (O.busy !== (document.body.dataset.stage === 'cast')) told = ''; return }
    const W = D.words, stage = S.t < 11 ? 'open' : closing || S.t > 62 || chosen?.keep || home ? 'cast' : chosen ? 'chosen' : ready ? 'rest' : 'read', bad = ms < sorry, say = stage + (at === N - 1) + bad + look.ask
    if (told !== say) { told = say; document.body.dataset.stage = stage; $('call').ariaLabel = DO.say.call; $('hint').textContent = [W[stage]].flat().at(matchMedia('(hover:hover)').matches ? 0 : -1); $('more').textContent = bad ? W.broken : stage === 'rest' ? (at === N - 1 ? $('marks').offsetParent ? W.again : W.last : W.turn) : stage === 'chosen' ? W.drop : stage === 'open' && look.ask ? W.eye : '' }
    if (ready || chosen) { const [x, y, r] = B.where(); e0.style.cssText = `width:${2 * r}px!important;height:${2 * r}px;transform:translate(${x - r}px,${y - r}px)` }
    if (S.t >= 99.5 && !gone) { gone = true; if (chosen?.keep) sessionStorage.setItem(FROM, JSON.stringify(chosen.keep)); else sessionStorage.removeItem(FROM); leave(go(works[at]), () => send('back')) }
  }
  // the speed meter: ?speed at the end of the address
  let meter = null; if (new URLSearchParams(location.search).has('speed') || window.SPEED) import('./meter.js').then(m => { meter = m.meter(V0, { cost: () => B.cost, level: () => pinned === false ? J.level : pinned, hold(n) { pinned = n; B.level(V0.levels[n === false ? J.level : n]) }, made: () => woke }) })
  let woke = 0; await B.begin(); note(share); from = performance.now(); requestAnimationFrame(frame); await type
  await B.make(() => new Promise(r => { rest = r; setTimeout(r, 300) }), n => { share = .4 + n * .58; note(share) })
  does.size(); B.page(at); tell(); seek(0); made = true; woke = performance.now() - from0; (window.requestIdleCallback ?? setTimeout)(() => B.orbs.begin(), { timeout: 4000 }); await new Promise(r => { const f = () => rise < 0 && dream === null ? setTimeout(f, 30) : r(); f() })
  return {
    clock: S, orbs: O, back: () => send('back'), stop() { on = false; sound.on(false) }, again() { if (!on) { on = true; from = performance.now(); does.size(); drop(); if (S.t > OPEN) { S.t = REST; seek(yOf(at, .6)) } requestAnimationFrame(frame) } },
    /** For pictures: the waking held still at t; the eye as it sleeps, at t. */
    rise(t) { dream = null; rise = t; fixed = true; document.body.classList.toggle('rising', t < I.say) }, sleep(t) { dream = t; rise = -1 }, free() { B.free() },
    /** For pictures: the sheet to the next story (way 1) or to the one before (-1), held still at u. */
    leaf(u, way) { if (!turning) { turning = { way, u, old: { ...seen } }; B.next(at += way); B.page(at); tell(); S.t = way > 0 ? FRESH : REST } since = -9; D.turn.seconds = 1e9; turning.u = u },
    /** For tests and pictures: the book at a certain moment of a certain page. */
    look(t, id) { const i = id ? works.findIndex(w => w.id === id) : at; chosen = null; length(); if (i !== at) { at = i; B.page(at); tell() } since = 9; if (rise < I.end) { rise = Infinity; document.body.classList.remove('rising'); note(2) } S.t = t; if (t < OPEN) seek(t / OPEN * Q.open * unit); else if (t <= REST) seek(yOf(at, (t - OPEN) / (REST - OPEN) * Q.read + .005)); else { seek(yOf(at, .6)); chosen = { y: scrollY }; length(); seek(chosen.y + (t - REST) / (100 - REST) * (far() - chosen.y)) } }
  }
}
