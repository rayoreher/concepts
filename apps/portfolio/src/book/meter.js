// The speed meter. It is only loaded with ?speed at the end of the address: how many pictures in a second, after how long one is done, and what one costs.
// "Measure" goes through all levels and writes down what each one gives, so that one photo of the screen says everything.
const middle = a => a.length ? [...a].sort((x, y) => x - y)[a.length >> 1] : 0, one = n => n ? n.toFixed(1) : '–'
export function meter(D, { cost, level, hold, made }) {
  const box = document.body.appendChild(document.createElement('div')), text = box.appendChild(document.createElement('pre')), button = box.appendChild(document.createElement('button')); box.id = 'speed'; button.textContent = 'Measure all levels'
  box.style.cssText = 'display:block!important;position:fixed;left:8px;top:8px;z-index:60;padding:8px 10px;background:#000c;color:#cfe;font:12px/1.45 ui-monospace,monospace;border-radius:6px;max-width:calc(100vw - 16px)'; text.style.cssText = 'margin:0;white-space:pre-wrap'; button.style.cssText = 'margin-top:6px;padding:6px 10px;font:inherit;color:#012;background:#8fd;border:0;border-radius:4px'
  let times = [], works = [], rows = [], shown = 0, run = null; const now = () => { const t = middle(times), c = cost(); return { t, w: middle(works), worst: Math.max(0, ...times), c } }
  button.onclick = () => { rows = []; run = { n: 0, left: 3.2, skip: .8 }; times = []; works = []; button.hidden = true; hold(0) }
  return { work(ms) { works.push(ms) }, frame(ms) {
    if (ms > 1500) return; if (run) { run.left -= ms / 1000; if ((run.skip -= ms / 1000) > 0) { times = []; works = [] } }
    times.push(ms); if (!run && times.length > 90) times.shift(); if (!run && works.length > 15) works.shift()
    if (run && run.left < 0 && times.length > 8) { const q = now(); rows.push(`${D.levels[run.n].id.padEnd(6)}${(1000 / q.t).toFixed(0).padStart(4)}/s  done after ${one(q.w).padStart(5)} ms  worst ${q.worst.toFixed(0).padStart(3)}  ${q.c.size.join('x')}`); times = []; works = []; if (++run.n < D.levels.length) { run.left = 3.2; run.skip = .8; hold(run.n) } else { run = null; button.hidden = false; hold(false) } }
    if ((shown += ms) < 500) return; shown = 0; const { t, w, c } = now()
    text.textContent = `${t ? (1000 / t).toFixed(0) : '–'} pictures a second, done after ${one(w)} ms\nlevel ${D.levels[level()].id}${run ? ' (measuring)' : ''}, ${c.size.join('x')} of ${Math.round(innerWidth * devicePixelRatio)}x${Math.round(innerHeight * devicePixelRatio)}\n${c.draws} things, ${Math.round(c.triangles / 1000)} thousand triangles\nready after ${(made() / 1000).toFixed(1)} s\n${c.card}${rows.length ? '\n\n' + rows.join('\n') : ''}`
  } }
}
