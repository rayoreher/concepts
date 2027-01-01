// The engine for works made of painted pictures. A work is data; this runs it.
// core.js: the clock, what the visitor does, events, words and buttons. paint.js draws. sound.js plays.
import { value, between, hex } from './values.js'
import { painter } from './paint.js'
import { player } from './sound.js'

const $ = (tag, more = {}, ...inside) => { const e = Object.assign(document.createElement(tag), more); e.append(...inside); return e }
const load = async name => { const r = await fetch(`data/${name}.json`); if (!r.ok) throw Error(`data/${name}.json is missing`); try { return await r.json() } catch (e) { throw Error(`data/${name}.json: ${e.message}`) } }
/* every event there is. A new name is added here first. */
const WHEN = ['time.reached', 'button.pressed', 'hold.done'], DO = ['stop', 'go', 'sound']

/** Reads src/data/{story,pictures,shots,words,sound}.json and runs the work. */
export async function start() {
  const body = document.body, root = document.documentElement
  try { await run(body, root) } catch (e) { body.append($('p', { className: 'trouble', textContent: 'This work could not start. ' + e.message })); throw e }
}
async function run(body, root) {
  const [story, pictures, shots, words, sound] = await Promise.all(['story', 'pictures', 'shots', 'words', 'sound'].map(load))
  const events = story.events ?? [], buttons = words.buttons ?? []
  for (const e of events) {
    if (!WHEN.includes(e.when)) throw Error(`story.json: no event is called "${e.when}"`)
    if (!DO.includes(e.do)) throw Error(`story.json: "${e.do}" is not something that can be done`)
    if (e.id && !buttons.some(b => b.id === e.id)) throw Error(`story.json: no button is called "${e.id}"`)
  }
  const still = matchMedia('(prefers-reduced-motion: reduce)'), scrolls = story.moves === 'scroll'
  // `t` is the time of the story, `life` the seconds somebody has been here. Everything you see comes from these.
  const S = { t: 0, life: 0, hold: 0, calm: still.matches, playing: false, holding: null }

  const canvas = $('canvas', { ariaHidden: 'true' }), stage = $('div', { id: 'stage' }, canvas), lines = $('div', { id: 'words' }), hands = $('div', { id: 'hands' }), say = $('div', { id: 'say' }); say.setAttribute('aria-live', 'polite')
  const nav = $('nav'), film = $('main', { id: 'film' }, stage); stage.append(lines, hands, say, nav); body.prepend(film); body.className = story.moves
  const tool = (id, text) => { const b = $('button', { id, type: 'button', textContent: text }); nav.append(b); return b }
  const bWatch = scrolls && tool('watch', 'Watch'), bSound = tool('sound', 'Sound'), bAbout = tool('about', 'About')
  bSound.setAttribute('aria-pressed', 'false')
  const about = $('section', { id: 'after' }, ...(story.after ?? []).map(a => { const d = $('div', { className: a.look ?? 'text' }); if (a.title) d.append($(a.main ? 'h2' : 'h3', { textContent: a.title })); for (const p of a.text ?? []) d.append($('p', { textContent: p })); return d }))
  let box; if (scrolls) body.append(about); else { box = $('dialog', {}, $('button', { type: 'button', id: 'shut', textContent: 'Close' }), about); body.append(box) }
  if (scrolls) film.style.height = `calc(${story.length * story.pace}px + 100svh)`

  for (const w of words.lines) { w.at = $(w.main ? 'h1' : 'p', { className: 'line ' + (w.place ?? 'low'), textContent: w.text }); lines.append(w.at) }
  for (const b of buttons) { b.at = $('button', { type: 'button', id: b.id, className: b.hold ? 'hold' : '' }, $('span', { textContent: b.text })); b.at.dataset.hand = b.id; hands.append(b.at) }

  const paint = painter(canvas, pictures, shots, S), play = player(sound, S)

  /* ---- events: collected, then handed out once in each frame ---- */
  const queue = [], log = new URLSearchParams(location.search).has('events') && $('pre', { id: 'log' }); if (log) body.append(log)
  const tell = e => queue.push(e)
  const does = { stop: () => { S.playing = false }, go: e => { S.t = e.to; S.hold = 0; S.playing = true }, sound: e => play.hit(e.hit) }
  function handOut() {
    for (const e of queue.splice(0)) {
      if (log) log.textContent = [`${S.t.toFixed(2)}  ${e.when}  ${e.id ?? e.at ?? ''}`, ...log.textContent.split('\n')].slice(0, 50).join('\n')
      for (const r of events) if (r.when === e.when && (r.id === undefined || r.id === e.id) && (r.at === undefined || r.at === e.at)) does[r.do](r)
      if (e.id === story.go) { play.on(true); if (scrolls) watch(true) }
    }
  }

  /* ---- what the visitor does. Only here does a work listen to the browser. ---- */
  const top = () => film.offsetTop
  function watch(on) { S.playing = on; if (on && S.t >= story.length - .5) S.t = 0 }
  const press = b => b.hold ? 0 : tell({ when: 'button.pressed', id: b.id })
  const hand = e => { const k = e.target.closest?.('[data-hand]'); return k && buttons.find(b => b.id === k.dataset.hand) }
  addEventListener('click', e => {
    const b = hand(e), id = e.target.closest?.('button')?.id
    if (b) { if (b.hold && !e.detail) S.holding = { b, alone: true }; else press(b) } // a key or a screen reader does not have to hold
    else if (id === 'watch') { play.on(play.wanted ?? true); watch(!S.playing) } else if (id === 'sound') play.on(!play.playing())
    else if (id === 'about') { if (box) box.showModal(); else about.scrollIntoView({ behavior: S.calm ? 'auto' : 'smooth' }) } else if (id === 'shut') box.close()
  })
  addEventListener('pointerdown', e => { const b = hand(e); if (b?.hold) { S.holding = { b }; e.target.setPointerCapture?.(e.pointerId) } else if (scrolls && !e.target.closest?.('button') && e.pointerType !== 'mouse') S.playing = false })
  for (const k of ['pointerup', 'pointercancel']) addEventListener(k, () => { if (S.holding && !S.holding.alone) S.holding = null })
  addEventListener('contextmenu', e => { if (hand(e)?.hold) e.preventDefault() })
  if (scrolls) { addEventListener('wheel', () => { S.playing = false }, { passive: true }); addEventListener('keydown', e => { if (/^(Arrow|Page|Home|End)/.test(e.key) || (e.key === ' ' && !e.target.closest?.('button'))) S.playing = false }) }
  still.addEventListener('change', () => { S.calm = still.matches })
  document.addEventListener('visibilitychange', () => { play.rest(document.hidden); last = 0 })

  /* ---- one frame ---- */
  let last = 0, spoken = '', wasPlaying = null, away = false
  function frame(now) {
    const dt = last ? Math.min(.1, (now - last) / 1000) : 0, from = S.t; last = now; if (!S.calm) S.life += dt
    if (scrolls) {
      if (S.playing) { S.t = Math.min(story.length, S.t + dt); scrollTo(0, top() + S.t * story.pace); if (S.t >= story.length) S.playing = false }
      else { const want = between(0, story.length, (scrollY - top()) / story.pace); S.t += (want - S.t) * (S.calm ? 1 : 1 - Math.exp(-dt * 8)); if (Math.abs(want - S.t) < .002) S.t = want }
    } else if (S.playing) S.t = Math.min(story.length, S.t + dt)
    if (S.holding) { const h = S.holding; S.hold = Math.min(1, S.hold + dt / h.b.hold); if (S.hold >= 1) { S.holding = null; tell({ when: 'hold.done', id: h.b.id }) } } else S.hold = Math.max(0, S.hold - dt * .8)
    for (const e of events) if (e.when === 'time.reached' && S.t >= e.at && from < e.at) { if (e.do === 'stop') S.t = e.at; tell({ when: e.when, at: e.at }) }
    const gone = scrolls && scrollY > top() + story.length * story.pace + innerHeight * .8; if (gone !== away) { away = gone; play.rest(gone) } // reading below the film: silence
    handOut(); play.frame(from); paint.frame(dt)

    let now_ = ''
    for (const w of words.lines) { const a = value(w.show, S.t, S); w.at.style.opacity = a; w.at.style.visibility = a > .01 ? 'visible' : 'hidden'; if (a > .5) now_ = w.text }
    if (now_ !== spoken) { spoken = now_; if (now_) say.textContent = now_ }
    for (const b of buttons) { const on = S.t >= b.from && S.t <= b.to; if (on !== b.on) { b.on = on; b.at.hidden = !on } if (b.hold && on) b.at.style.setProperty('--held', S.hold) }
    if (bWatch && S.playing !== wasPlaying) { wasPlaying = S.playing; bWatch.textContent = S.playing ? 'Pause' : 'Watch' }
    const loud = play.playing(); if (loud !== bSound.on) { bSound.on = loud; bSound.setAttribute('aria-pressed', loud); bSound.textContent = loud ? 'Sound is on' : 'Sound is off' }
    requestAnimationFrame(frame)
  }
  S.t = scrolls ? between(0, story.length, (scrollY - top()) / story.pace) : 0
  await paint.first(); root.style.setProperty('--accent', hex(story.accent ?? '#8fdcdf')); requestAnimationFrame(frame); root.dataset.ready = '1'
  await paint.rest()
}
