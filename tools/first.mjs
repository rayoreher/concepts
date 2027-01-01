// What a story downloads before it is ready. The book fetches exactly these files while the spell runs (apps/portfolio/src/book/load.js).
// `node tools/first.mjs [ids]` opens the built stories, writes apps/<id>/first.json. tools/test.mjs says when a list is out of date.
import { writeFileSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { serve } from './serve.mjs'
import { all } from './concepts.mjs'

/** Collects the files of its own that a page asks for. Stop it when the page is ready. */
export function watch(page, root) { const seen = new Set(), hear = r => { const u = r.url(); if (u.startsWith(root)) { const f = decodeURIComponent(new URL(u).pathname.slice(new URL(root).pathname.length)); if (f && f !== 'favicon.ico') seen.add(f) } }; page.on('request', hear); return () => { page.off('request', hear); return [...seen].sort() } }

if (process.argv[1]?.endsWith('first.mjs')) {
  const ids = process.argv.slice(2), b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'] })
  for (const c of all().filter(c => c.id !== 'portfolio' && (!ids.length || ids.includes(c.id)))) {
    const s = await serve(`build/${c.id}`), root = `http://127.0.0.1:${s.port}/`, x = await b.newContext({ viewport: { width: 390, height: 700 } }), p = await x.newPage(), stop = watch(p, root), t = Date.now()
    await p.goto(root, { waitUntil: 'commit' }); await p.waitForFunction(c.ready, null, { timeout: 150000 }); const files = stop()
    writeFileSync(`apps/${c.id}/first.json`, JSON.stringify(files, null, 1) + '\n'); console.log(c.id, files.length, 'files, ready after', ((Date.now() - t) / 1000).toFixed(1), 's here'); await x.close(); s.close()
  }
  await b.close()
}
