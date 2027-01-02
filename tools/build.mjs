// Builds one app into build/<id>: its own src, files it borrows (shared/ or another app), and the tags in the page's head.
import { readdirSync, statSync, cpSync, rmSync, mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname } from 'node:path'
import { all, json, released, site } from './concepts.mjs'
import { signSvg } from '../shared/engine/sign.js'
import { RUNES, runeRing, ownSigil, runeOf } from '../shared/engine/runes.js'
const id = process.argv[2], c = all().find(a => a.id === id); if (!c) throw Error('No app called ' + id)
const out = `build/${id}`; rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true }); cpSync(`apps/${id}/src`, out, { recursive: true })
for (const f of c.shared ?? []) cpSync(`shared/${f}`, `${out}/${f}`)
for (const [to, from] of Object.entries(c.copy ?? {})) { const [app, ...rest] = from.split('/'); mkdirSync(dirname(`${out}/${to}`), { recursive: true }); cpSync(`apps/${app}/src/${rest.join('/')}`, `${out}/${to}`) }
if (existsSync(`apps/${id}/cover.jpg`)) cpSync(`apps/${id}/cover.jpg`, `${out}/cover.jpg`)
const esc = s => s.replace(/[&<>"]/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[x])
const names = json('release/tags.json'), base = site().url, url = base && base + (id === 'portfolio' ? '' : id + '/')
const meta = [['name', 'description', c.summary], ['name', 'keywords', (c.tags ?? []).map(t => names[t]).join(', ')], ['property', 'og:title', c.title], ['property', 'og:description', c.summary], ['property', 'og:type', 'website'], ['property', 'og:url', url],
  ['property', 'og:image', url && url + (c.cover ?? 'cover.jpg')]].filter(m => m[2]).map(([k, n, v]) => `<meta ${k}="${n}" content="${esc(v)}">`).join('\n')
const page = `${out}/index.html`; let h = readFileSync(page, 'utf8'); if (!h.includes('</title>')) throw Error(page + ' has no title')
h = h.replace(/<meta name="claude:search"[^>]*>\n?/, '').replace('</title>', '</title>\n' + meta)
if (id === 'portfolio') {
  const list = released().map(c => Object.fromEntries(['id', 'title', 'place', 'where', 'years', 'summary', 'spell', 'length', 'tags', 'words', 'light', 'sigil', 'focus', 'coverCredit'].map(k => [k, c[k]])))
  const used = Object.fromEntries(Object.entries(names).filter(([t]) => list.some(c => c.tags.includes(t))))
  h = h.replace('/*DATA*/', () => `const WORKS=${JSON.stringify(list).replace(/</g, '\\u003c')},TAGS=${JSON.stringify(used)}`)
  // the small eye at the start, with the runes of its own words; and the list of everything that can be fetched at the same time
  const words = [...'wakethebook']; h = h.replace('<!--RUNES-->', words.map((w, i) => signSvg(RUNES[runeOf(w)], 4, 6).replace('<svg', `<svg style="transform:rotate(${Math.round(i * 360 / words.length)}deg) translateY(-66px)"`)).join(''))
  const js = d => readdirSync(`${out}/${d}`).filter(f => f.endsWith('.js')).map(f => `${d}/${f}`); h = h.replace('/*PRELOAD*/[]', () => JSON.stringify([['modulepreload', 'script', [...js('book'), ...js('engine')]], ['preload', 'fetch', [...readdirSync(`apps/${id}/src/data`), 'first.json'].map(f => `data/${f}`)], ['preload', 'font', ['fonts/marcellus.woff2']]]))
  h = h.replace('/*THREE*/', statSync(`${out}/three.min.js`).size)
  mkdirSync(`${out}/covers`, { recursive: true }); for (const c of list) cpSync(`apps/${c.id}/cover.jpg`, `${out}/covers/${c.id}.jpg`)
}
if (id !== 'portfolio') { // the end of the spell, which hides the story until it is ready
  const story = { light: c.light, runes: runeRing(c.spell ?? c.title), sigil: signSvg(c.sigil ?? ownSigil(c.title), 10, 10), D: json('shared/engine/arrive.json') }
  const veil = `<script>{const STORY=${JSON.stringify(story).replace(/</g, '\\u003c')},READY=()=>(${c.ready ?? 'document.readyState==="complete"'})\n${readFileSync('shared/engine/arrive.js', 'utf8').replace(/^\/\/.*\n/gm, '')}}</script>`
  if (!/<body[^>]*>/.test(h)) throw Error(page + ' has no <body>'); h = h.replace(/<body[^>]*>/, m => m + veil)
  // the eye that leads back to the book
  const eye = `<script src="return.js" data-light="${c.light ?? ''}"${c.eye?.right ? ` data-right="${c.eye.right}"` : ''}></script>\n`, end = h.lastIndexOf('</body>'); cpSync('shared/engine/return.js', `${out}/return.js`); h = end < 0 ? h + eye : h.slice(0, end) + eye + h.slice(end)
}
if (id === 'portfolio') writeFileSync(`${out}/data/first.json`, '{}') // tools/site.mjs fills it, when all stories are built
writeFileSync(page, h); console.log('built', out)
