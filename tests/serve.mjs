// Serves docs/ under /gnl-website/, the same path GitHub Pages uses.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain', '.xml': 'application/xml' }
export const serve = (port = 4173, dir = 'docs') => new Promise((ok) => {
  const s = createServer(async (q, r) => {
    let p = decodeURIComponent(new URL(q.url, 'http://x').pathname)
    if (!p.startsWith('/gnl-website/')) { r.writeHead(404).end(); return }
    p = p.slice(12); if (p.endsWith('/')) p += 'index.html'
    try { const b = await readFile(dir + p); r.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' }).end(b) } catch { r.writeHead(404, { 'content-type': 'text/html; charset=utf-8' }).end(await readFile(dir + '/404.html')) }
  }).listen(port, () => ok(s))
})
if (process.argv[1].endsWith('serve.mjs')) serve().then(() => console.log('http://localhost:4173/gnl-website/'))
