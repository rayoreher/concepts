// Builds one app into build/<id>: its own src, files it borrows (shared/ or another app), and the tags in the page's head.
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname } from 'node:path'
import { all, json, released, site } from './concepts.mjs'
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
  const list = released().map(({ id, title, place, summary, tags, length, focus, coverCredit }) => ({ id, title, place, summary, tags, length, focus, coverCredit }))
  const used = Object.fromEntries(Object.entries(names).filter(([t]) => list.some(c => c.tags.includes(t))))
  h = h.replace('/*DATA*/', () => `const WORKS=${JSON.stringify(list).replace(/</g, '\\u003c')},TAGS=${JSON.stringify(used)}`)
  mkdirSync(`${out}/covers`, { recursive: true }); for (const c of list) cpSync(`apps/${c.id}/cover.jpg`, `${out}/covers/${c.id}.jpg`)
}
if (id !== 'portfolio') { // the eye that leads back to the book
  const eye = `<script src="return.js" data-light="${json('apps/portfolio/src/data/book.json').light[id] ?? ''}"${c.eye?.right ? ` data-right="${c.eye.right}"` : ''}></script>\n`, end = h.lastIndexOf('</body>'); cpSync('shared/engine/return.js', `${out}/return.js`); h = end < 0 ? h + eye : h.slice(0, end) + eye + h.slice(end)
}
writeFileSync(page, h); console.log('built', out)
