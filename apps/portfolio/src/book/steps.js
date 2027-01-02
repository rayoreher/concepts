// Long work in small steps, so that what is already on the screen keeps moving. The work is a generator that says `yield` wherever it may rest.
/** Does all the work at once. */
export const whole = work => { let r; while (!(r = work.next()).done); return r.value }
/** Does the work a few milliseconds at a time; breath() gives a promise for the next frame. Where a frame takes long, the steps grow with it, or the work would never end. */
export async function slowly(work, breath, ms = 9) {
  for (let most = ms; ;) { const from = performance.now(); let r; do r = work.next(); while (!r.done && performance.now() - from < most); if (r.done) return r.value; const rest = performance.now(); await breath(); most = Math.max(ms, (performance.now() - rest) * 1.5 - 20) }
}
