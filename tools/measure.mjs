// Opens a work at the size of a phone and counts what it downloads and what it asks of the graphics card.
// The counts do not depend on how fast this computer is, so they mean the same here and on GitHub.
import { gzipSync } from 'node:zlib'
import { json } from './concepts.mjs'
import { limit } from './rules.mjs'

const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }
const PLACES = [0, .2, .4, .6, .8, 1], PATIENCE = 60000

/* runs inside the page, before its own code */
function probe() {
  const P = window.__probe = { calls: 0, tris: 0, maxCalls: 0, maxTris: 0, frames: 0, programs: 0, size: new Map(), at: {} }
  const wrap = (o, k, f) => { const was = o[k]; if (was) o[k] = function (...a) { f(a); return was.apply(this, a) } }
  const tri = (mode, n) => mode === 4 ? n / 3 : mode > 4 ? Math.max(0, n - 2) : 0, draw = (mode, n, times = 1) => { P.calls++; P.tris += tri(mode, n) * times }
  const WIDE = { 34842: 8, 34836: 16, 33321: 1, 33323: 2, 33189: 2, 33326: 4, 33325: 2, 36168: 1 }
  const keep = (kind, part, bytes) => { const o = P.at[kind]; if (!o) return; const m = P.size.get(o) ?? new Map(); m.set(part, bytes); P.size.set(o, m) }
  for (const g of [WebGL2RenderingContext.prototype, WebGLRenderingContext.prototype]) {
    wrap(g, 'drawElements', a => draw(a[0], a[1])); wrap(g, 'drawArrays', a => draw(a[0], a[2])); wrap(g, 'drawRangeElements', a => draw(a[0], a[3]))
    wrap(g, 'drawElementsInstanced', a => draw(a[0], a[1], a[4])); wrap(g, 'drawArraysInstanced', a => draw(a[0], a[2], a[3])); wrap(g, 'linkProgram', () => P.programs++)
    wrap(g, 'bindBuffer', a => { P.at['b' + a[0]] = a[1] }); wrap(g, 'bindTexture', a => { P.at.t = a[1] }); wrap(g, 'bindRenderbuffer', a => { P.at.r = a[1] })
    wrap(g, 'bufferData', a => keep('b' + a[0], 0, typeof a[1] === 'number' ? a[1] : a[1]?.byteLength ?? 0))
    wrap(g, 'texStorage2D', a => keep('t', a[0], a[3] * a[4] * (WIDE[a[2]] ?? 4) * (a[1] > 1 ? 4 / 3 : 1)))
    wrap(g, 'texImage2D', a => keep('t', a[0] + ',' + a[1], (a.length > 6 ? a[3] * a[4] : (a[5]?.width ?? 0) * (a[5]?.height ?? 0)) * (WIDE[a[2]] ?? 4)))
    wrap(g, 'texImage3D', a => keep('t', a[0] + ',' + a[1], a[3] * a[4] * a[5] * (WIDE[a[2]] ?? 4)))
    wrap(g, 'renderbufferStorage', a => keep('r', 0, a[2] * a[3] * (WIDE[a[1]] ?? 4))); wrap(g, 'renderbufferStorageMultisample', a => keep('r', 0, a[1] * a[3] * a[4] * (WIDE[a[2]] ?? 4)))
    for (const k of ['deleteBuffer', 'deleteTexture', 'deleteRenderbuffer']) wrap(g, k, a => P.size.delete(a[0]))
  }
  const next = window.requestAnimationFrame
  window.requestAnimationFrame = f => next.call(window, t => { const c = P.calls, n = P.tris; f(t); if (P.calls > c) { P.frames++; P.maxCalls = Math.max(P.maxCalls, P.calls - c); P.maxTris = Math.max(P.maxTris, P.tris - n) } })
}
const numbers = () => { const P = window.__probe; let gpu = 0; for (const m of P.size.values()) for (const b of m.values()) gpu += b
  const c = [...document.querySelectorAll('canvas')].sort((a, b) => b.width * b.height - a.width * a.height)[0]
  return { drawCalls: P.maxCalls, trianglesK: Math.ceil(P.maxTris / 1000), shaders: P.programs, gpuMB: Math.ceil(gpu / 1e6), pixelRatio: c?.clientWidth ? Math.round(c.width / c.clientWidth * 100) / 100 : 0 } }

/** Measures build/<id>, served at root. Gives what was measured and what is over the limit. */
export async function measure(browser, root, c) {
  const x = await browser.newContext(PHONE), p = await x.newPage(), got = [], outside = []
  p.on('request', r => { const u = r.url(); if (/^(https?|wss?):/.test(u) && !u.startsWith(new URL(root).origin)) outside.push(u) })
  p.on('response', r => { if (r.url().startsWith(root)) got.push(r.body().then(b => /\.(js|json|html|css|txt|csv)$|\/$/.test(new URL(r.url()).pathname) ? gzipSync(b).length : b.length, () => 0)) })
  await p.addInitScript(probe); await p.goto(root, { waitUntil: 'load', timeout: 60000 })
  if (c.ready) await p.waitForFunction(c.ready, null, { timeout: 150000 })
  await p.waitForTimeout(1500); const firstLoadKB = Math.ceil((await Promise.all(got)).reduce((a, b) => a + b, 0) / 1000)
  if (c.start) { await p.click(c.start); await p.waitForTimeout(5000) }
  const t0 = Date.now(), frame = () => p.evaluate(() => window.__probe.frames); let seen = 0
  if (await frame()) for (const at of PLACES) { // two frames at each place along the scroll, as far as time allows
    if (Date.now() - t0 > PATIENCE) break
    const f = await frame(); await p.evaluate(a => scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * a), at)
    await p.waitForTimeout(1500); await p.waitForFunction(f => window.__probe.frames > f + 1, f, { timeout: 60000 }).catch(() => {}); seen++
    if (await p.evaluate(() => document.documentElement.scrollHeight <= innerHeight + 1)) break
  }
  const r = { firstLoadKB, outside: new Set(outside.map(u => new URL(u).host)).size, ...await p.evaluate(numbers) }, L = json('release/limits.json'); await x.close()
  const over = Object.keys(L.whenOpen).filter(k => r[k] > limit(c.id, k, L) * (k === 'pixelRatio' ? 1.01 : 1.1)).map(k => `${c.id}: ${L.whenOpen[k]}: ${r[k]}, the limit is ${limit(c.id, k, L)}`)
  if (r.outside > limit(c.id, 'outside', L)) over.push('  ' + [...new Set(outside)].slice(0, 3).join(' '))
  return { r, over, seen }
}
if (process.argv[1]?.endsWith('measure.mjs')) {
  const { chromium } = await import('playwright-core'), { serve } = await import('./serve.mjs'), { all } = await import('./concepts.mjs')
  const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'] })
  for (const id of process.argv.slice(2)) { const s = await serve(`build/${id}`), { r, over, seen } = await measure(b, `http://127.0.0.1:${s.port}/concepts/`, all().find(c => c.id === id)); console.log(id, JSON.stringify(r), `places ${seen}`, over.length ? '\n  ' + over.join('\n  ') : 'within limits'); s.close() }
  await b.close()
}
