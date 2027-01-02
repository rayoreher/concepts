// Builds one app into build/<id>: its own src, files it borrows (shared/ or another app), and the tags in the page's head.
import { readdirSync, statSync, cpSync, rmSync, mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname } from 'node:path'
import { all, json, released, site } from './concepts.mjs'
import { parts, strokes } from '../shared/engine/sign.js'
import { gateCss, gateOpens } from '../shared/engine/gate.js'
import { dawn } from './dawn.mjs'
import { runeRow, ownSigil } from '../shared/engine/runes.js'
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
  // the runes at the start, and the list of everything that can be fetched at the same time
  h = h.replaceAll('<!--NAME-->', () => c.title).replace('<!--EYE-->', () => dawn()); rmSync(`${out}/data/dawn.json`, { force: true })
  const js = d => readdirSync(`${out}/${d}`).filter(f => f.endsWith('.js')).map(f => `${d}/${f}`); h = h.replace('/*PRELOAD*/[]', () => JSON.stringify([['modulepreload', 'script', [...js('book'), ...js('engine')]], ['preload', 'fetch', [...readdirSync(`apps/${id}/src/data`).filter(f => f !== 'dawn.json'), 'first.json'].map(f => `data/${f}`).concat('engine/arrive.json')], ['preload', 'font', ['fonts/marcellus.woff2']]]))
  h = h.replace('/*THREE*/', statSync(`${out}/three.min.js`).size)
  mkdirSync(`${out}/covers`, { recursive: true }); for (const c of list) cpSync(`apps/${c.id}/cover.jpg`, `${out}/covers/${c.id}.jpg`)
}
if (id !== 'portfolio') { // the end of the spell, which hides the story until it is ready
  const D = json('shared/engine/arrive.json'), gate = gateCss(c.light, D), story = { light: c.light, runes: runeRow(c.spell ?? c.title), sigil: c.sigil ?? ownSigil(c.title), gate, D }
  const veil = `<script>{const parts=${parts},strokes=${strokes},opens=${JSON.stringify(gateOpens(D))},STORY=${JSON.stringify(story).replace(/</g, '\\u003c')},READY=()=>(${c.ready ?? 'document.readyState==="complete"'})\n${readFileSync('shared/engine/arrive.js', 'utf8').replace(/^\/\/.*\n/gm, '')}}</script>`
  if (!/<body[^>]*>/.test(h)) throw Error(page + ' has no <body>'); h = h.replace(/<body[^>]*>/, m => m + veil)
  // the eye that leads back to the book
  const eye = `<script src="return.js" data-light="${c.light ?? ''}" data-gate="${gate}"${c.eye?.right ? ` data-right="${c.eye.right}"` : ''}></script>\n`, end = h.lastIndexOf('</body>'); cpSync('shared/engine/return.js', `${out}/return.js`); h = end < 0 ? h + eye : h.slice(0, end) + eye + h.slice(end)
}
if (id === 'portfolio') writeFileSync(`${out}/data/first.json`, '{}') // tools/site.mjs fills it, when all stories are built
writeFileSync(page, h); console.log('built', out)
