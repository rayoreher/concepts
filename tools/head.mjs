// What a page tells the browser, search engines and the apps where people share links. Everything comes from concept.json and release/site.json.
// The book shows its own eye as icon (apps/portfolio/src/icons, pictures of the real one); a story shows its own sigil, in its own light.
import { readFileSync } from 'node:fs'
import { json, released, site } from './concepts.mjs'
import { signSvg } from '../shared/engine/sign.js'
import { ownSigil } from '../shared/engine/runes.js'
const esc = s => String(s).replace(/[&<>"]/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[x])
const book = json('apps/portfolio/concept.json'), safe = o => JSON.stringify(o).replace(/</g, '\\u003c')
export const address = id => site().url && site().url + (id === 'portfolio' ? '' : id + '/')
/** Width and height of a jpg, read from the file itself. */
export function jpgSize(file) { const b = readFileSync(file); for (let i = 2; i < b.length;) { const m = b[i + 1]; if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; i += 2 + b.readUInt16BE(i + 2) } throw Error(file + ' is not a jpg') }
/** The tab icon of a story: its sigil burns in a dark disc with a brass rim. */
export function sigilIcon(c) {
  const light = c.light ?? '#ffd08a', lines = signSvg(c.sigil ?? ownSigil(c.title), 10, 10).replace(/^<svg[^>]*>|<\/svg>$/g, ''), sign = (w, o) => `<g fill="none" stroke="${light}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}" opacity="${o}" color="${light}">${lines}</g>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-3.4 -3.4 16.8 16.8"><defs><radialGradient id="d"><stop offset=".3" stop-color="#0c1215"/><stop offset=".86" stop-color="#05080a"/><stop offset="1" stop-color="#1a0f08"/></radialGradient></defs><circle cx="5" cy="5" r="8.3" fill="url(#d)"/><circle cx="5" cy="5" r="7.8" fill="none" stroke="#8f5527" stroke-width=".9"/><circle cx="5" cy="5" r="7.8" fill="none" stroke="#3a2212" stroke-width=".95" stroke-dasharray="1.1 3.4 2.3 1.9 .5 4.1 3 2.6"/><circle cx="5" cy="5" r="8" fill="none" stroke="#d99a52" stroke-width=".25" stroke-dasharray="5 7 2 11"/>${sign(2.5, .16)}${sign(1.5, .3)}${sign(.78, 1)}</svg>\n`
}
/** The manifest: what a phone needs to put the book on its home screen. */
export const manifest = () => JSON.stringify({ name: book.title, short_name: book.title, description: book.summary, id: '/', start_url: '/', scope: '/', display: 'standalone', background_color: book.theme, theme_color: book.theme, categories: ['entertainment', 'books', 'education'],
  icons: [['eye-192.png', 192], ['eye-512.png', 512], ['eye-mask-512.png', 512, 'maskable']].map(([f, n, purpose = 'any']) => ({ src: 'icons/' + f, sizes: `${n}x${n}`, type: 'image/png', purpose })) }, null, 1)
/** The lines for <head>. */
export function head(c, tags) {
  const home = c.id === 'portfolio', url = address(c.id), pic = url && url + 'cover.jpg', [w, h] = jpgSize(`apps/${c.id}/cover.jpg`), alt = c.coverAlt ?? [c.title, c.place].filter(Boolean).join('. ')
  const meta = (k, ...rows) => rows.filter(r => r[1]).map(([n, v]) => `<meta ${k}="${n}" content="${esc(v)}">`), link = (rel, href, more = '') => `<link rel="${rel}" href="${href}"${more}>`
  const about = c => ({ '@type': 'CreativeWork', name: c.title, url: address(c.id), description: c.summary, image: address(c.id) + 'cover.jpg', ...(c.tags?.length && { keywords: c.tags.map(t => tags[t]).join(', ') }), ...(c.place && { about: c.place }) }), whole = { '@type': 'WebSite', name: book.title, url: address('portfolio') }
  const data = url && { '@context': 'https://schema.org', ...(home ? { ...whole, description: c.summary, image: pic, inLanguage: 'en', hasPart: released().map(about) } : { ...about(c), inLanguage: 'en', isPartOf: whole }) }
  return [
    ...meta('name', ['description', c.summary], ['keywords', (c.tags ?? []).map(t => tags[t]).join(', ')], ['application-name', book.title], ['theme-color', book.theme], ['color-scheme', home && 'dark'], ['robots', 'max-image-preview:large']),
    url && link('canonical', url),
    ...(home ? [link('icon', 'favicon.ico', ' sizes="48x48"'), link('icon', 'icons/eye-96.png', ' type="image/png" sizes="96x96"'), link('apple-touch-icon', 'icons/eye-180.png'), link('manifest', 'site.webmanifest')] : [link('icon', 'icon.svg', ' type="image/svg+xml" sizes="any"'), link('apple-touch-icon', '../icons/eye-180.png')]),
    ...meta('property', ['og:site_name', book.title], ['og:locale', 'en_GB'], ['og:type', 'website'], ['og:title', c.title], ['og:description', c.summary], ['og:url', url], ['og:image', pic], ['og:image:type', pic && 'image/jpeg'], ['og:image:width', pic && w], ['og:image:height', pic && h], ['og:image:alt', pic && alt]),
    ...meta('name', ['twitter:card', 'summary_large_image'], ['twitter:title', c.title], ['twitter:description', c.summary], ['twitter:image', pic], ['twitter:image:alt', pic && alt]),
    data && `<script type="application/ld+json">${safe(data)}</script>`
  ].filter(Boolean).join('\n')
}
/** The list of pages for search engines. */
export const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['portfolio', ...released().map(c => c.id)].map(id => `<url><loc>${address(id)}</loc></url>`).join('\n')}\n</urlset>\n`
