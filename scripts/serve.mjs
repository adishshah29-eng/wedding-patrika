/* Zero-dependency dev server that behaves like vercel.json: clean URLs, route rewrites, 404 page.
   node scripts/serve.mjs [port]   (default 5180) */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, normalize, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { routes } from '../data/routes.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const port = Number(process.argv[2] || process.env.PORT || 5180);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp' };
const ids = new Set(routes.map((r) => r.id));

createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (path.length > 1 && path.endsWith('/')) { res.writeHead(308, { location: path.slice(0, -1) }); return res.end(); }
  if (path === '/') path = '/index.html';
  else if (ids.has(path.slice(1))) path = `/routes/${path.slice(1)}/index.html`;
  const file = normalize(join(root, path));
  const inside = join(root, '.').replace(/[\\/]+$/, '') + sep;
  const blocked = !file.startsWith(inside) || /(^|[\\/])\./.test(path) || path.startsWith('/scripts/');
  try {
    if (blocked) throw new Error('blocked');
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': `${types[extname(file)] || 'application/octet-stream'}; charset=utf-8`, 'cache-control': 'no-store' });
    res.end(body);
  } catch {
    res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
    res.end(await readFile(join(root, '404.html')));
  }
}).listen(port, '127.0.0.1', () => console.log(`Shubh Patrika on http://localhost:${port}`));
