import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { join, normalize, extname } from 'node:path'
const T = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', json: 'application/json', webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png', svg: 'image/svg+xml', ico: 'image/x-icon', xml: 'application/xml', webmanifest: 'application/manifest+json', txt: 'text/plain; charset=utf-8', csv: 'text/csv; charset=utf-8' }
/** Serves a folder the way Cloudflare does: from the top of the address. */
export const serve = (root, port = 0) => new Promise(ok => { const s = createServer(async (q, r) => {
  try { let p = decodeURIComponent(new URL(q.url, 'http://x').pathname);
    let f = join(root, normalize(p)); if ((await stat(f)).isDirectory()) { if (!p.endsWith('/')) { r.writeHead(302, { location: p + '/' }).end(); return } f = join(f, 'index.html') }
    const b = await readFile(f); r.writeHead(200, { 'content-type': T[extname(f).slice(1)] ?? 'application/octet-stream', 'cache-control': 'public, max-age=120' }).end(b)
  } catch { r.writeHead(404).end('Not found') } }).listen(port, '127.0.0.1', () => ok({ port: s.address().port, close: () => s.close() })) })
if (process.argv[1]?.endsWith('serve.mjs')) { const s = await serve(process.argv[2] ?? 'dist', +(process.argv[3] ?? 4300)); console.log(`http://127.0.0.1:${s.port}/`) }
