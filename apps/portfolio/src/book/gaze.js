// Where the eye of the book looks, and with it the camera: after the mouse; on a phone after the finger, or after you when you tilt the phone.
// When nothing of that happens, the eye looks around by itself. The numbers are in data/book.json under "gaze".
import { value, between } from '../engine/values.js'
const RAD = Math.PI / 180

/** Two turns of a phone, in degrees: how far its right side hangs down, and how far its top stands up, as the eyes see it, whichever way the screen is turned. */
export function turns(beta, gamma, screen = 0) {
  const b = beta * RAD, g = gamma * RAD, s = screen * RAD, x = Math.cos(b) * Math.sin(g), y = -Math.sin(b), z = -Math.cos(b) * Math.cos(g) // where down is, seen from the phone
  const X = x * Math.cos(s) - y * Math.sin(s), Y = y * Math.cos(s) + x * Math.sin(s); return [Math.asin(between(-1, 1, X)) / RAD, Math.atan2(-Y, -z) / RAD]
}
/** ask: must the phone be asked first? (An iPhone must, and only right after a touch.) */
export function gaze(D, still = matchMedia('(prefers-reduced-motion:reduce)').matches) {
  let way = 'none', point = [0, 0], left = 0, held = false, now = null, mid = null, seen = 0, want = [0, 0], spot = [0, 0], next = 0, t = 0
  const E = window.DeviceOrientationEvent, touch = matchMedia('(hover:none)').matches, at = (x, y) => [x / innerWidth * 2 - 1, 1 - y / innerHeight * 2]
  const hear = e => { if (e.beta === null || e.gamma === null) return; now = turns(e.beta, e.gamma, screen.orientation?.angle ?? window.orientation ?? 0); seen = t; api.ask = false }
  const listen = () => { removeEventListener('deviceorientation', hear); addEventListener('deviceorientation', hear) }
  const api = {
    ask: false,
    /** Asks the phone. Only from a click. Gives back whether it may be tilted. */
    async allow() { api.ask = false; try { const yes = await E.requestPermission() === 'granted'; if (yes) listen(); return yes } catch { return false } },
    /** Every frame. alone: may the eye look around by itself? Gives back x and y from -1 to 1. */
    frame(dt, alone) {
      t += dt; if (left > 0 && !held) left -= dt
      if (way === 'mouse') return point
      if (held || left > 0) { mid = null; return point }
      if (now && t - seen < D.lost) { // you hold the phone as you like: that is the middle, and the middle follows slowly
        mid ??= [...now]; const d = now.map((v, i) => { const q = v - mid[i]; return q > 180 ? q - 360 : q < -180 ? q + 360 : q }); mid = mid.map((v, i) => { const far = Math.max(0, Math.abs(d[i]) - D.tilt[i]); return v + d[i] * (1 - Math.exp(-dt / D.settle)) + Math.sign(d[i]) * far })
        // the eye keeps looking at you: when the right side goes down, you are on its left
        return [-between(-1, 1, d[0] / D.tilt[0]), between(-1, 1, d[1] / D.tilt[1])]
      }
      if (!touch || still || !alone) return [0, 0]
      if (t > next) { const a = Math.random() * 6.28, r = Math.random() < D.home ? 0 : .35 + .65 * Math.random(); spot = [Math.cos(a) * r, Math.sin(a) * r * .7]; next = t + value([[0, D.wander[0]], [1, D.wander[1]]], Math.random()) }
      return spot
    }
  }
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { way = 'mouse'; point = at(e.clientX, e.clientY) } }, { passive: true })
  const follow = e => { const q = e.touches[0]; if (!q) return; way = 'finger'; held = true; left = D.finger; point = at(q.clientX, q.clientY) }, go = e => { if (!e.touches.length) held = false }
  for (const n of ['touchstart', 'touchmove']) addEventListener(n, follow, { passive: true }); for (const n of ['touchend', 'touchcancel']) addEventListener(n, go, { passive: true })
  // most phones just tell how they are held. An iPhone says nothing until it was asked, and it may only be asked after a touch: then the eye must be touched first
  if (E && touch && !still) { listen(); if (typeof E.requestPermission === 'function') setTimeout(() => { api.ask = !now }, 1200) }
  return api
}
