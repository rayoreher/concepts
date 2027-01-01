import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { join, normalize, extname } from 'node:path'
const T = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', json: 'application/json', webp: 'image/webp', jpg: 'image/jpeg', txt: 'text/plain; charset=utf-8', csv: 'text/csv; charset=utf-8' }
/** Serves a folder under /concepts/, the address it has on GitHub Pages. */
export const serve = (root, port = 0) => new Promise(ok => { const s = createServer(async (q, r) => {
  try { let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (!p.startsWith('/concepts/')) { r.writeHead(302, { location: '/concepts/' }).end(); return }
    let f = join(root, normalize(p.slice(9))); if ((await stat(f)).isDirectory()) { if (!p.endsWith('/')) { r.writeHead(302, { location: p + '/' }).end(); return } f = join(f, 'index.html') }
    const b = await readFile(f); r.writeHead(200, { 'content-type': T[extname(f).slice(1)] ?? 'application/octet-stream' }).end(b)
  } catch { r.writeHead(404).end('Not found') } }).listen(port, '127.0.0.1', () => ok({ port: s.address().port, close: () => s.close() })) })
if (process.argv[1]?.endsWith('serve.mjs')) { const s = await serve(process.argv[2] ?? 'dist', +(process.argv[3] ?? 4300)); console.log(`http://127.0.0.1:${s.port}/concepts/`) }
