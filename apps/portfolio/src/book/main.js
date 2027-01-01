// The visitor and the book. Scrolling turns the pages one after the other. A page whose seal is chosen does not turn any more: there, scrolling casts the spell.
// All listeners and the only frame loop are here. The clock S.t says where the book is: 0 closed, 20 open, 55 read, 100 inside the story.
import { value, between } from '../engine/values.js'
import { player } from '../engine/sound.js'
import { runeSvg } from './runes.js'
import { scene } from './scene.js'
const $ = i => document.getElementById(i), KEEP = 'concepts.page', OPEN = 20, FRESH = 22

export async function open(works, go, leave) {
  const [D, sounds] = await Promise.all(['book', 'sound'].map(async n => (await fetch(`data/${n}.json`)).json())); await document.fonts.load('40px Marcellus')
  const B = scene($('stage'), works, D.light, D.spell), S = { t: 0 }, sound = player(sounds, S), events = [], K = D.keys, Q = D.scroll, N = works.length, REST = D.rest; await B.start()
  const came = sessionStorage.getItem(KEEP); let at = Math.max(0, works.findIndex(w => w.id === came)), turning = null, chosen = null, since = came ? 9 : Infinity, gone = false, lean = [0, 0], want = [0, 0], from = performance.now(), on = true, buzz = 0, unit = 1, near = 0, over = false, pick = 0, kick = 0, spin = 0, lift = 0, told = ''
  history.scrollRestoration = 'manual'
  // the way: first the book opens, then every page has its stretch; a chosen page has a stretch of its own
  const length = () => { $('way').style.height = (chosen ? chosen.y + (Q.cast + 1) * unit : (Q.open + N * Q.page + 1) * unit) + 'px' }, seek = (y, smooth) => scrollTo({ top: y, behavior: smooth ? 'smooth' : 'instant' }), yOf = (i, f) => (Q.open + (i + f) * Q.page) * unit, far = () => document.documentElement.scrollHeight - innerHeight
  const place = () => { const p = scrollY / unit; if (p < Q.open) return { i: 0, f: 0, t: p / Q.open * OPEN }; const u = between(0, N - .001, (p - Q.open) / Q.page), i = Math.floor(u), f = u - i; return { i, f, t: Math.max(i ? FRESH : OPEN, OPEN + (REST - OPEN) * Math.min(1, f / Q.read)) } }
  const marks = works.map((w, i) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = runeSvg((i * 7 + 3) % 26); b.ariaLabel = w.title; b.title = w.title; b.onclick = () => send('turn', i); $('marks').append(b); return b })
  function tell() { const w = works[at]; $('name').textContent = w.title; $('about').textContent = [D.spell[w.id], w.place, w.summary, w.length].filter(Boolean).join(' '); $('enter').href = $('ahead').href = go(w); $('enter').ariaLabel = `Choose ${w.title}`; marks.forEach((b, i) => b.ariaCurrent = i === at ? 'true' : null); document.body.style.setProperty('--light', D.light[w.id] ?? '#ffd08a') }
  const drop = () => { chosen = null; length() }
  const does = {
    turn(to) { to = (to + N) % N; if (gone || turning) return; if (chosen) drop(); if (S.t < OPEN) { at = to; B.page(at); tell() } seek(yOf(to, .6)) },
    sound() { sound.on(!sound.playing()); $('sound').textContent = sound.playing() ? 'Sound is on' : 'Sound' },
    choose() { if (gone || turning || S.t < 46 || S.t > 60) return; if (chosen) return seek(far(), true); chosen = { y: scrollY }; length(); kick = 1; sound.hit('choose'); navigator.vibrate?.([25, 50, 70]) },
    /** Out of a story: the spell runs backwards, and the same page lies open. */
    back() { gone = false; S.t = 97; drop(); seek(yOf(at, .6)) },
    size() { const p = scrollY / unit, y = chosen && chosen.y / unit, was = unit; B.size(); unit = $('tall').offsetHeight || innerHeight; if (chosen) chosen.y = y * unit; length(); if (unit !== was) seek(p * unit) }
  }
  const send = (...e) => events.push(e)
  addEventListener('resize', () => send('size')); $('sound').onclick = () => send('sound')
  const e0 = $('enter'); e0.onclick = e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); send('choose') }; e0.onpointerenter = e => { over = e.pointerType === 'mouse' }; e0.onpointerleave = () => { over = false }; e0.onfocus = () => { over = e0.matches(':focus-visible') }; e0.onblur = () => { over = false }
  addEventListener('keydown', e => { if (e.key === 'ArrowRight') send('turn', at + 1); if (e.key === 'ArrowLeft') send('turn', at - 1); if (e.key === 'Escape' && chosen) { seek(chosen.y); drop() } })
  let finger; addEventListener('touchstart', e => { finger = [e.touches[0].clientX, e.touches[0].clientY] }, { passive: true }); addEventListener('touchend', e => { const x = e.changedTouches[0].clientX - finger[0], y = e.changedTouches[0].clientY - finger[1]; if (Math.abs(x) > 56 && Math.abs(x) > 2 * Math.abs(y)) send('turn', at + (x < 0 ? 1 : -1)) }, { passive: true })
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') want = [e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2] }, { passive: true })
  document.addEventListener('visibilitychange', () => sound.rest(document.hidden)); addEventListener('pageshow', e => { if (e.persisted) send('back') }); addEventListener('pagehide', () => sound.rest(true))

  does.size(); B.page(at); tell(); if (came) does.back()
  function frame(ms) {
    if (!on) return; requestAnimationFrame(frame); const dt = between(0, .05, (ms - from) / 1000); B.pace(ms - from); from = ms
    for (const [e, x] of events.splice(0)) (does[e] ?? (() => { throw Error('no event is called ' + e) }))(x)
    if (chosen && !gone && scrollY < chosen.y - .1 * unit) { drop(); seek(yOf(at, .6)) }
    const was = S.t, p = place(), toward = (k, d) => Math.min(1, dt * d) * k
    if (!chosen && !turning && !gone && p.i !== at && S.t <= REST + 1) { if (S.t < OPEN) { at = p.i; B.page(at); tell() } else { turning = { to: p.i, way: p.i > at ? 1 : -1, u: p.i > at ? lift : 0 }; lift = 0; sound.hit('turn') } }
    const aim = chosen ? REST + (100 - REST) * between(0, 1, (scrollY - chosen.y) / Math.max(1, far() - chosen.y - 2)) : p.i === at ? p.t : S.t, d = aim - S.t, v = value(D.pace, S.t) * (d < 0 ? 3 : 1); if (!gone && !turning) S.t += Math.sign(d) * Math.min(Math.abs(d) * Math.min(1, dt * 7), v * dt); if (chosen && aim >= 99.5 && d < .6 && d > 0) S.t = aim
    let show = 1, turn = 0; since += dt; const up = !turning && !chosen && p.i === at && at < N - 1 ? between(0, 1, (p.f - .78) / .22) * .17 : 0; lift += toward(up - lift, 8)
    if (turning) { const q = D.turn, u = turning.u += dt / q.seconds; turn = turning.way * between(.001, 1, u); show = u < q.swap ? between(0, 1, 1 - u / q.swap * 1.6) : 1; if (u >= q.swap && !turning.did) { turning.did = true; at = turning.to; B.page(at); tell(); since = -.28; S.t = turning.way > 0 ? FRESH : REST } if (u >= 1) turning = null } else if (lift > .004) turn = lift
    const V = n => value(K[n], S.t), by = between(0, 1, since / D.turn.read), ready = S.t > 47 && S.t < 60 && by > .8 && !turning
    near += toward((over && ready ? 1 : 0) - near, 7); pick += toward((chosen ? 1 : 0) - pick, 6); kick *= Math.exp(-dt * 2.6); spin += dt * (near * .35 + pick * 1.1 + kick * 5); lean = lean.map((l, i) => l + toward(want[i] - l, 3))
    const charge = V('charge'); B.draw({ front: V('front'), open: V('open'), dim: at || S.t > REST ? 1 : V('dim'), read: Math.min(V('read'), by), picture: Math.min(V('picture'), between(0, 1, by * 1.6 - .6)), charge, through: V('through'), flash: V('flash'), show, turn, time: ms / 1000, lean, clock: S.t, near, pick, kick, spin })
    sound.frame(was); if (charge > .08 && S.t > was && ms > buzz) { navigator.vibrate?.(18 + 50 * charge); buzz = ms + 420 - 330 * charge }
    // what the page says now
    const W = D.words, stage = S.t < 11 ? 'open' : S.t > 62 ? 'cast' : chosen ? 'chosen' : ready ? 'rest' : 'read', say = stage + (at === N - 1)
    if (told !== say) { told = say; document.body.dataset.stage = stage; $('hint').textContent = [W[stage]].flat().at(matchMedia('(hover:hover)').matches ? 0 : -1); $('more').textContent = stage === 'rest' ? (at === N - 1 ? W.last : W.turn) : stage === 'chosen' ? W.drop : '' }
    if (ready || chosen) { const [x, y, r] = B.where(); e0.style.cssText = `width:${2 * r}px!important;height:${2 * r}px;transform:translate(${x - r}px,${y - r}px)` }
    if (S.t >= 99.5 && !gone) { gone = true; sessionStorage.setItem(KEEP, works[at].id); leave(go(works[at]), () => send('back')) }
  }
  requestAnimationFrame(frame)
  return {
    clock: S, back: () => send('back'), stop() { on = false; sound.on(false) }, again() { if (!on) { on = true; from = performance.now(); does.size(); drop(); if (S.t > OPEN) { S.t = REST; seek(yOf(at, .6)) } requestAnimationFrame(frame) } },
    /** For tests and pictures: the book at a certain moment of a certain page. */
    look(t, id) { const i = id ? works.findIndex(w => w.id === id) : at; chosen = null; length(); if (i !== at) { at = i; B.page(at); tell() } since = 9; S.t = t; if (t < OPEN) seek(t / OPEN * Q.open * unit); else if (t <= REST) seek(yOf(at, (t - OPEN) / (REST - OPEN) * Q.read + .005)); else { seek(yOf(at, .6)); chosen = { y: scrollY }; length(); seek(chosen.y + (t - REST) / (100 - REST) * (far() - chosen.y)) } }
  }
}
