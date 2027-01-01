// Brings a story here while the spell runs. What a story needs stands in data/first.json: tools/first.mjs measured it, tools/site.mjs weighed it.
import { between } from '../engine/values.js'
export function loader(works, first, page, D, ask = (u, o) => fetch(u, o)) {
  const had = new Set(); let job = null, left = 0
  function begin(n) {
    const files = first[works[n].id] ?? [], stop = new AbortController(), j = job = { n, stop, got: 0, all: files.reduce((a, f) => a + f[1], 0), done: had.has(n) || !files.length, broken: false, last: performance.now() }; if (j.done) return
    const base = new URL(page(works[n]), location.href)
    const one = async ([file], again = D.again) => { let here = 0
      try { const r = await ask(file === 'index.html' ? base.href : new URL(file, base).href, { signal: stop.signal }), read = r.body?.getReader(); while (read) { const q = await read.read(); if (q.done) break; here += q.value.length; j.got += q.value.length; j.last = performance.now() } }
      catch { if (stop.signal.aborted) return; j.got -= here; if (again) return one([file], again - 1); j.broken = true } }
    Promise.all(files.map(f => one(f))).then(() => { if (!j.broken && !stop.signal.aborted) { had.add(n); j.done = true } })
  }
  return {
    /** Every frame: the story somebody is about to enter, or -1. Letting go for a moment does not throw away what is already here. */
    want(n, ms) { if (n < 0) { if (job && !job.done && ms - left > D.keep * 1000) { job.stop.abort(); job = null } return } left = ms; if (job?.n !== n) { job?.stop.abort(); begin(n) } },
    forget() { job?.stop.abort(); job = null },
    /** How much is here, 0 to 1. */
    get share() { return !job ? 0 : job.done ? 1 : between(0, .99, job.got / job.all) },
    get broken() { return !!job?.broken },
    /** It may open: all is here, or nothing has come for so long that the story had better ask for itself. */
    open(ms) { return !!job && (job.done || !job.broken && ms - job.last > D.patience * 1000) }
  }
}
