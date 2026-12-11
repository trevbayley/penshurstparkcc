#!/usr/bin/env node
/*
 * Local preview server with clean-URL support (python -m http.server cannot do this).
 * Addresses such as /history/ fall back to index.html, as they do on the live site.
 *
 * Usage:  node scripts/dev-server.js [port]     then open http://localhost:8080/
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const port = Number(process.argv[2]) || 8080;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml',
  '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json', '.ico': 'image/x-icon' };

http.createServer((req, res) => {
  let file = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file)) {
    if (path.extname(file)) { res.writeHead(404); return res.end('Not found'); }
    // clean URL such as /history/: serve index.html with a base so its relative links still resolve
    const page = fs.readFileSync(path.join(root, 'index.html'), 'utf8')
      .replace(/(<meta name="viewport"[^>]*>)/, '$1\n<base href="/">');
    res.writeHead(200, { 'Content-Type': types['.html'], 'Cache-Control': 'no-store' });
    return res.end(page);
  }
  res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(file).pipe(res);
}).listen(port, () => console.log(`Preview: http://localhost:${port}/  (Ctrl+C to stop)`));
