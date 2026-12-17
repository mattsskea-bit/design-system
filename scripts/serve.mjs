import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
const root = resolve('.');
const mime = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.png': 'image/png' };
createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (path === '/') { res.writeHead(302, { Location: '/demo/index.html' }).end(); return; }
    if (path.startsWith('/media/')) path = '/demo' + path;
    const file = resolve(root, '.' + path);
    if (!['demo', 'src', 'dist'].some(dir => file.startsWith(resolve(root, dir) + sep)) || !mime[extname(file)]) { res.writeHead(404).end(); return; }
    res.writeHead(200, {
      'Content-Type': mime[extname(file)], 'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer', 'Content-Security-Policy': "default-src 'self'; style-src 'self'; script-src 'self'; img-src 'self'; frame-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'"
    });
    res.end(await readFile(file));
  } catch { if (!res.headersSent) res.writeHead(404); res.end(); }
}).listen(4173, '127.0.0.1', () => console.log('Component gallery: http://localhost:4173'));
