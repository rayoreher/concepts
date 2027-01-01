// The visitor and the book: scroll is the clock, everything else follows it. All listeners and the only frame loop are here.
import { value, between } from '../engine/values.js'
import { player } from '../engine/sound.js'
import { runeSvg } from './runes.js'
import { scene } from './scene.js'
const $ = i => document.getElementById(i), KEEP = 'concepts.page'

export async function open(works, go) {
  const [D, sounds] = await Promise.all(['book', 'sound'].map(async n => (await fetch(`data/${n}.json`)).json())); await document.fonts.load('40px Marcellus')
  const B = scene($('stage'), works, D.light, D.spell), S = { t: 0 }, sound = player(sounds, S), events = [], K = D.keys; await B.start()
  const back = sessionStorage.getItem(KEEP); let at = Math.max(0, works.findIndex(w => w.id === back)), turning = null, since = back ? 9 : Infinity, gone = false, lean = [0, 0], want = [0, 0], from = performance.now(), on = true, buzz = 0
  history.scrollRestoration = 'manual'; $('way').style.height = D.scroll * 100 + 'vh'
  const far = () => document.documentElement.scrollHeight - innerHeight, seek = (t, smooth) => scrollTo({ top: t / 100 * far(), behavior: smooth ? 'smooth' : 'instant' })
  const marks = works.map((w, i) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = runeSvg((i * 7 + 3) % 26); b.ariaLabel = w.title; b.title = w.title; b.onclick = () => events.push(['turn', i]); $('marks').append(b); return b })
  function tell() { const w = works[at]; $('name').textContent = w.title; $('about').textContent = [D.spell[w.id], w.place, w.summary, w.length].filter(Boolean).join(' '); $('enter').href = go(w); marks.forEach((b, i) => b.ariaCurrent = i === at ? 'true' : null); document.body.style.setProperty('--light', D.light[w.id] ?? '#ffd08a'); $('ahead').href = go(w) }
  const does = {
    turn(to) { to = (to + works.length) % works.length; if (turning || to === at || gone) return; if (S.t < 22) { at = to; B.page(at); tell(); seek(D.rest, true); return } turning = { to, u: 0, way: to > at || (at === works.length - 1 && to === 0) ? 1 : -1 }; if (S.t > D.rest + 2) seek(D.rest, true); sound.hit('turn') },
    sound() { sound.on(!sound.playing()); $('sound').textContent = sound.playing() ? 'Sound is on' : 'Sound' },
    enter() { seek(100, true) },
    back() { gone = false; S.t = Math.min(S.t, D.rest); seek(D.rest) }
  }
  const send = (...e) => events.push(e)
  addEventListener('resize', () => send('size')); $('next').onclick = () => send('turn', at + 1); $('prev').onclick = () => send('turn', at - 1); $('sound').onclick = () => send('sound')
  $('enter').onclick = e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); send('enter') }
  addEventListener('keydown', e => { if (e.key === 'ArrowRight') send('turn', at + 1); if (e.key === 'ArrowLeft') send('turn', at - 1) })
  let finger; addEventListener('touchstart', e => { finger = [e.touches[0].clientX, e.touches[0].clientY] }, { passive: true }); addEventListener('touchend', e => { const x = e.changedTouches[0].clientX - finger[0], y = e.changedTouches[0].clientY - finger[1]; if (Math.abs(x) > 56 && Math.abs(x) > 2 * Math.abs(y)) send('turn', at + (x < 0 ? 1 : -1)) }, { passive: true })
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') want = [e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2] }, { passive: true })
  document.addEventListener('visibilitychange', () => sound.rest(document.hidden)); addEventListener('pageshow', e => { if (e.persisted) send('back') }); addEventListener('pagehide', () => sound.rest(true))

  does.size = () => B.size(); B.size(); B.page(at); tell(); if (back) { S.t = D.rest; seek(D.rest) }
  function frame(ms) {
    if (!on) return; requestAnimationFrame(frame); const dt = Math.min(.05, (ms - from) / 1000); B.pace(ms - from); from = ms
    for (const [e, x] of events.splice(0)) (does[e] ?? (() => { throw Error('no event is called ' + e) }))(x)
    const was = S.t, aim = between(0, 100, scrollY / Math.max(1, far()) * 100), d = aim - S.t, v = value(D.pace, S.t) * (d < 0 ? 3 : 1); if (!gone) S.t += Math.sign(d) * Math.min(Math.abs(d) * Math.min(1, dt * 7), v * dt); if (aim >= 99.5 && d < .6 && d > 0) S.t = aim
    let show = 1, turn = 0; since += dt
    if (turning) { const q = D.turn, u = turning.u += dt / q.seconds; turn = turning.way * between(.001, 1, u); show = u < q.swap ? between(0, 1, 1 - u / q.swap * 1.6) : 1; if (u >= q.swap && !turning.did) { turning.did = true; at = turning.to; B.page(at); tell(); since = -.28 } if (u >= 1) turning = null }
    const V = n => value(K[n], S.t), learn = between(0, 1, since / D.turn.read), by = Math.min(1, learn); lean = lean.map((l, i) => l + (want[i] - l) * Math.min(1, dt * 3))
    const charge = V('charge'); B.draw({ front: V('front'), open: V('open'), dim: V('dim'), read: Math.min(V('read'), by), picture: Math.min(V('picture'), between(0, 1, by * 1.6 - .6)), charge, through: V('through'), flash: V('flash'), show, turn, time: ms / 1000, lean, clock: S.t })
    sound.frame(was); if (charge > .08 && S.t > was && ms > buzz) { navigator.vibrate?.(18 + 50 * charge); buzz = ms + 420 - 330 * charge }
    const stage = S.t < 11 ? 'open' : S.t < 47 ? 'read' : S.t < 62 ? 'rest' : 'cast'; if (document.body.dataset.stage !== stage) { document.body.dataset.stage = stage; $('hint').textContent = D.words[stage] }
    if (S.t >= 99.5 && !gone) { gone = true; sessionStorage.setItem(KEEP, works[at].id); location.href = go(works[at]); setTimeout(() => events.push(['back']), 9000) }
  }
  requestAnimationFrame(frame)
  return { clock: S, stop() { on = false; sound.on(false) }, again() { if (!on) { on = true; from = performance.now(); B.size(); S.t = S.t > 20 ? D.rest : 0; seek(S.t); requestAnimationFrame(frame) } } }
}
