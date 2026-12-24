// Local preview: node serve.mjs, then open http://127.0.0.1:4173
import http from 'node:http';
import { readFile } from 'node:fs/promises';
const FILES = { '/': 'index.html', '/index.html': 'index.html', '/styles.css': 'styles.css', '/art.js': 'art.js', '/scooter.js': 'scooter.js', '/app.js': 'app.js', '/tokens.css': 'tokens.css', '/credits.html': 'credits.html' };
const TYPE = { html: 'text/html', css: 'text/css', js: 'text/javascript', webp: 'image/webp' };
http.createServer(async (req, res) => {
  const p = req.url.split('?')[0], f = FILES[p] || (/^\/img\/(cut\/)?\w+\.webp$/.test(p) && p.slice(1));
  if (!f) { res.writeHead(404).end(); return; }
  let body; try { body = await readFile(new URL(f, import.meta.url)); } catch { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': TYPE[f.split('.').pop()] + (f.endsWith('webp') ? '' : '; charset=utf-8'), 'cache-control': 'no-store' });
  res.end(body);
}).listen(4173, '127.0.0.1');
