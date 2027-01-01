// Plays data/sound.json. Every sound is made here, while you listen: there are no sound files.
import { value, between, seeded } from './values.js'

/** voices go on, and follow the clock. hits happen once, when the story passes their time going forward. */
export function player(data, S) {
  const voices = data.voices ?? [], hits = data.hits ?? [], rnd = seeded(3); let a, out, hall, loud = false, live = []
  const V = v => value(v, S.t, S), soft = (p, v, s = .08) => p.setTargetAtTime(v, a.currentTime, s)
  const gain = (v, to) => { const g = a.createGain(); g.gain.value = v; g.connect(to); return g }, pan = (p, to) => { const n = a.createStereoPanner(); n.pan.value = p ?? 0; n.connect(to); return n }
  const tone = (f, to, type = 'sine') => { const o = a.createOscillator(); o.type = type; o.frequency.value = f; o.connect(to); return o }
  let hiss; const noise = to => { if (!hiss) { hiss = a.createBuffer(1, a.sampleRate * 4, a.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = rnd() * 2 - 1 } const n = a.createBufferSource(); n.buffer = hiss; n.loop = true; n.connect(to); return n }

  const VOICES = {
    drone(v) { const g = gain(0, out); v.notes.forEach(([f, k, p], i) => { const e = gain(k, pan(p, g)), o = tone(f, e), slow = tone(.05 + i * .017, gain(f * .004, o.frequency)); o.start(); slow.start() }); return () => soft(g.gain, V(v.amount)) },
    choir(v) { const g = gain(0, out), low = a.createBiquadFilter(); low.frequency.value = 1400; low.connect(g); v.notes.forEach((f, i) => { const e = gain(1 / (1 + i * .22) / v.notes.length, pan(i % 2 ? .5 : -.5, low)); for (const d of [.997, 1, 1.0035]) { const o = tone(f * d, e), w = tone(4.6 + d, gain(f * .0016, o.frequency)); o.start(); w.start() } }); return () => soft(g.gain, V(v.amount), .2) },
    air(v) { const g = gain(0, out), f = a.createBiquadFilter(); f.type = v.type ?? 'lowpass'; f.frequency.value = v.note; f.Q.value = .4; f.connect(g); noise(f).start(); return () => soft(g.gain, V(v.amount), .12) },
    sweep(v) { const g = gain(0, out), o = tone(60, g); o.start(); return () => { soft(g.gain, V(v.amount)); soft(o.frequency, V(v.note)) } },
    heart(v) { let next = 0; return () => { const k = V(v.amount), t = a.currentTime; if (k <= .01) { next = 0; return } if (!next) next = t + .1; if (t + .06 >= next) { beat(next, k); beat(next + .24, k * .65); next = Math.max(t, next) + V(v.every) } } },
    ticks(v) { let next = 0; return () => { const k = V(v.amount), t = a.currentTime; if (k <= .01 || t < next) return; next = t + (.03 + rnd() * .3) / k; ring(t, 2200 + rnd() * 3000, .012, 9, rnd() * 1.4 - .7, [[1, 1]]) } }
  }
  function beat(t, k) { const g = gain(0, out), o = tone(112, g); o.frequency.setValueAtTime(112, t); o.frequency.exponentialRampToValueAtTime(46, t + .09); g.gain.setValueAtTime(k, t); g.gain.exponentialRampToValueAtTime(.0005, t + .34); o.start(t); o.stop(t + .36) }
  function ring(t, f, k, fade, p, parts = [[1, 1], [2.01, .5], [2.76, .32], [5.4, .14]]) { const to = pan(p, out); parts.forEach(([r, h], i) => { const g = gain(0, to), o = tone(f * r, g), d = 5 / (fade * (1 + .5 * i)); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(k * h, t + .005); g.gain.exponentialRampToValueAtTime(.00005, t + d); o.start(t); o.stop(t + d + .02) }) }
  const HITS = { bell: h => ring(a.currentTime + .01, h.note, h.loud, h.fade ?? 1.1, h.pan), thud: h => { const t = a.currentTime, g = gain(0, out), o = tone(84, g); o.frequency.setValueAtTime(84, t); o.frequency.exponentialRampToValueAtTime(34, t + .5); g.gain.setValueAtTime(h.loud, t); g.gain.exponentialRampToValueAtTime(.0005, t + 2.6); o.start(t); o.stop(t + 2.7) } }
  for (const v of voices) if (!VOICES[v.kind]) throw Error(`sound.json: no voice is called "${v.kind}"`)
  for (const h of hits) if (!HITS[h.kind]) throw Error(`sound.json: no hit is called "${h.kind}"`)

  function build() { // everything goes through one hall and one guard against too much
    a = new AudioContext(); const guard = a.createDynamicsCompressor(); guard.threshold.value = -12; guard.ratio.value = 8; guard.connect(a.destination); hall = gain(0, guard); out = gain(1, hall)
    const n = a.sampleRate * 2.6, room = a.createConvolver(), b = a.createBuffer(2, n, a.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (rnd() * 2 - 1) * Math.pow(1 - i / n, 3.2) } room.buffer = b; const wet = gain(data.hall ?? .3, hall); out.connect(room); room.connect(wet)
    live = voices.map(v => VOICES[v.kind](v)); api.ear = hall
  }
  const api = {
    wanted: undefined, playing: () => loud,
    on(yes) { api.wanted = yes; loud = yes; if (yes && !a) build(); if (!a) return; if (yes) a.resume(); soft(hall.gain, yes ? data.loud ?? .8 : 0, .25) },
    rest(hidden) { if (a) hidden ? a.suspend() : loud && a.resume() },
    hit(id) { if (loud) { const h = hits.find(h => h.id === id); if (!h) throw Error(`sound.json: no hit is called "${id}"`); HITS[h.kind](h) } },
    frame(from) { if (!loud) return; for (const f of live) f(); if (S.t > from && S.t - from < 1) for (const h of hits) if (h.at !== undefined && h.at > from && h.at <= S.t) HITS[h.kind](h) }
  }
  return api
}
