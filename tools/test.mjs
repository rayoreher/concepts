// Opens real pages in Chromium. `test.mjs <id>` tests build/<id>, `test.mjs --site` tests the whole dist/.
import { existsSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { serve } from './serve.mjs'
import { groups, finder } from '../apps/portfolio/src/book/find.js'
import { all, json, released } from './concepts.mjs'
import { measure } from './measure.mjs'
import { own } from './own.mjs'
const arg = process.argv[2], whole = arg === '--site', s = await serve(whole ? 'dist' : `build/${arg}`), root = `http://127.0.0.1:${s.port}/`
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'] })
const fail = m => { throw Error(m) }
async function open(url, view, c = {}) {
  const x = await b.newContext({ viewport: view, reducedMotion: 'reduce' }), p = await x.newPage(), bad = []
  p.on('pageerror', e => bad.push('error: ' + e.message)); p.on('response', r => { if (r.status() >= 400 && r.url().startsWith(root) && !r.url().endsWith('favicon.ico')) bad.push(r.status() + ' ' + r.url()) })
  // when does the story say that it can be seen? Only what it asked for before that moment belongs in its first.json
  if (c.ready) await p.addInitScript(`{const t=setInterval(()=>{try{if(${c.ready}){window.__ready=performance.now();clearInterval(t)}}catch{}},10)}`)
  await p.goto(url, { waitUntil: 'load', timeout: 60000 })
  if (c.ready) { await p.waitForFunction('window.__ready', null, { timeout: 150000 })
    const files = await p.evaluate(root => { const later = new Set([...document.images].filter(i => i.loading === 'lazy').map(i => i.src)); return performance.getEntriesByType('resource').filter(r => r.startTime < window.__ready && r.name.startsWith(root) && !later.has(r.name)).map(r => decodeURIComponent(r.name.slice(root.length))) }, url)
    const list = json(`apps/${c.id}/first.json`), miss = files.filter(f => !list.includes(f) && !/^(index.html|favicon.ico)$/.test(f)), gone = list.filter(f => !existsSync(`build/${c.id}/${f}`)); if (process.env.SAY) console.log(c.id, files.length, 'asked before ready, not in the list:', miss.join(' ') || 'none')
    if (gone.length || miss.length > 1 + list.length * .25) bad.push(`first.json is old: ${[...gone, ...miss].slice(0, 6).join(', ')}. Run: node tools/first.mjs ${c.id}`) }
  // every icon and picture that the head of the page names must be there
  const named = await p.evaluate(() => [...document.head.querySelectorAll('link[rel~=icon],link[rel=apple-touch-icon],link[rel=manifest],meta[property="og:image"]')].map(e => e.getAttribute('href') ?? new URL(e.content).pathname.split('/').at(-1)))
  if (whole || url === root) for (const f of named) if (whole || !f.startsWith('../')) { const a = new URL(f, p.url()); if (!existsSync((whole ? 'dist' : `build/${arg}`) + a.pathname)) bad.push('the head names a file that is not there: ' + f) }
  if (named.length < 3) bad.push('the head has no icons or no picture')
  await p.waitForTimeout(800)
  const wide = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (wide > 1) bad.push('wider than the screen by ' + wide)
  if (bad.length) fail(url + '\n' + bad.join('\n')); return p
}
async function portfolio() {
  const works = released(), names = json('release/tags.json')
  // every story must be in every grouping, and must be the first answer to its own name
  const D = json('apps/portfolio/src/data/orbs.json'), find = finder(works, names, D.weight)
  for (const way of D.ways) { const in_ = groups(works, way).flatMap(g => g.of).sort((a, b) => a - b).join(); if (in_ !== works.map((w, i) => i).join()) fail(`${way.name}: the orbs hold ${in_}`) }
  works.forEach((w, i) => { if (find(w.title)?.[0] !== i) fail(`searching for "${w.title}" does not find it first`) })
  for (const view of [{ width: 1440, height: 860 }, { width: 1280, height: 760 }, { width: 820, height: 700 }, { width: 375, height: 812 }]) {
    const p = await open(root, view), shown = () => p.locator('.work:not([hidden])').evaluateAll(e => e.map(x => x.dataset.id))
    const same = (a, b, m) => JSON.stringify(a) === JSON.stringify(b) || fail(`${m}: ${a} instead of ${b}`)
    same(await shown(), works.map(w => w.id), 'all works')
    for (const t of Object.keys(names).filter(t => works.some(w => w.tags.includes(t)))) {
      await p.click(`[data-tag="${t}"]`); same(await shown(), works.filter(w => w.tags.includes(t)).map(w => w.id), 'tag ' + t)
      same(await p.evaluate(() => location.hash), '#' + t, 'address'); await p.click(`[data-tag="${t}"]`)
    }
    same(await shown(), works.map(w => w.id), 'after clearing')
    for (const w of works) { await p.focus(`[data-id="${w.id}"]`); const cut = await p.evaluate(() => [...document.querySelectorAll('.work')].filter(a => a.querySelector('h2').getBoundingClientRect().top < a.getBoundingClientRect().top + 8).map(a => a.dataset.id)); if (cut.length) fail(`title cut off at ${view.width} wide, looking at ${w.id}: ${cut}`) }
    const two = works.find(w => w.tags.length > 1).tags.slice(0, 2); await p.goto(root + '#' + two.join('.')); await p.waitForTimeout(200)
    same(await shown(), works.filter(w => two.every(t => w.tags.includes(t))).map(w => w.id), 'two tags from the address')
    const broken = await p.evaluate(() => [...document.images].filter(i => i.complete && !i.naturalWidth).length); if (broken) fail(broken + ' pictures missing')
    await p.context().close()
  }
}
/** Every load of the home page shows the closed book, whatever was open before and however much is scrolled while it loads. Escape closes it too. */
async function closed() {
  const x = await b.newContext({ viewport: { width: 400, height: 300 } }), p = await x.newPage(), up = () => p.waitForFunction("document.documentElement.dataset.book==='1'", null, { timeout: 90000 })
  await p.goto(root); await up(); await p.evaluate(id => theBook.look(55, id), released().at(-1).id); await p.waitForTimeout(500)
  if (!await p.evaluate(() => scrollY)) fail('the book did not open')
  await p.reload({ waitUntil: 'commit' }); await p.waitForFunction("document.body?.classList.contains('waking')"); const t = setInterval(() => p.evaluate(() => scrollBy(0, 400)).catch(() => {}), 200); await up(); clearInterval(t); await p.waitForTimeout(600)
  const at = await p.evaluate(() => [Math.round(scrollY), +theBook.clock.t.toFixed(1)]); if (at[0] || at[1]) fail(`after a reload the book is not closed: scrolled ${at[0]}, at moment ${at[1]}`)
  await p.evaluate(id => theBook.look(55, id), released().at(-1).id); await p.waitForTimeout(500); await p.keyboard.press('Escape'); await p.waitForFunction('theBook.clock.t < 1 && !scrollY', null, { timeout: 30000 }).catch(() => fail('Escape does not close the book')); await x.close()
}
try {
  if (whole || arg === 'portfolio') { await portfolio(); await closed() }
  for (const c of whole ? released() : all().filter(c => c.id === arg && arg !== 'portfolio')) { const p = await open(whole ? root + c.id + '/' : root, { width: 800, height: 500 }, c); await p.context().close(); console.log('opens:', c.title) }
  // One work at a time is also measured at the size of a phone, against release/limits.json, and its own tests run
  const one = !whole && all().find(c => c.id === arg)
  if (one) { own(arg); const { r, over, seen } = await measure(b, root, one); console.log('measured at', seen, 'places:', JSON.stringify(r)); if (over.length) fail('Over the limits of RULES.md\n' + over.join('\n')) }
  console.log('passed', arg)
} finally { await b.close(); s.close() }
