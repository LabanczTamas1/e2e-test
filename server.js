// Serves docs/ (the app, also published via GitHub Pages) on PORT (default 53995).
const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 53995;
const root = path.join(__dirname, 'docs');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };

http.createServer((req, res) => {
  const rel = req.url.split('?')[0].replace(/\/$/, '/index.html');
  const file = path.join(root, path.normalize(rel));
  if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404).end('not found'); return; }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'text/plain' }).end(data);
  });
}).listen(port, () => console.log(`app on http://localhost:${port}`));
