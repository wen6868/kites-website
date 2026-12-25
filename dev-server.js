// Máy chủ tĩnh để thử URL gọn tương tự Vercel.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
const port = Number(process.env.PORT || 8000);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.mp4': 'video/mp4'
};

http.createServer((req, res) => {
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(405, {Allow: 'GET, HEAD'}).end();
    return;
  }
  let url;
  try {
    url = new URL(req.url, 'http://localhost');
  } catch {
    res.writeHead(400).end();
    return;
  }
  const redirects = {'/index.html': '/'};
  if (redirects[url.pathname]) {
    res.writeHead(308, {Location: redirects[url.pathname] + url.search}).end();
    return;
  }
  let file;
  if (url.pathname === '/') file = path.join(root, 'index.html');
  else if (url.pathname === '/san-pham/dieu-bang-ung-4-day') file = path.join(root, 'product.html');
  else if (url.pathname === '/robots.txt' || url.pathname === '/sitemap.xml') file = path.join(root, url.pathname.slice(1));
  else if (url.pathname.startsWith('/assets/')) {
    try {
      file = path.resolve(root, '.' + decodeURIComponent(url.pathname));
    } catch {
      res.writeHead(400).end();
      return;
    }
    if (!file.startsWith(path.join(root, 'assets') + path.sep)) file = null;
  }
  if (!file) {
    res.writeHead(404).end();
    return;
  }
  fs.stat(file, (error, stat) => {
    if (error || !stat.isFile()) {
      res.writeHead(404).end();
      return;
    }
    const headers = {
      'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': 'no-store',
      'Accept-Ranges': 'bytes'
    };
    let start = 0;
    let end = stat.size - 1;
    let status = 200;
    if (req.headers.range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
      if (!match || (!match[1] && !match[2])) {
        res.writeHead(416, {'Content-Range': 'bytes */' + stat.size}).end();
        return;
      }
      if (match[1]) {
        start = Number(match[1]);
        if (match[2]) end = Math.min(Number(match[2]), end);
      } else {
        start = Math.max(0, stat.size - Number(match[2]));
      }
      if (start > end || start >= stat.size) {
        res.writeHead(416, {'Content-Range': 'bytes */' + stat.size}).end();
        return;
      }
      status = 206;
      headers['Content-Range'] = `bytes ${start}-${end}/${stat.size}`;
      headers['Content-Length'] = end - start + 1;
    }
    res.writeHead(status, headers);
    if (req.method === 'HEAD' || stat.size === 0) res.end();
    else fs.createReadStream(file, {start, end}).pipe(res);
  });
}).listen(port, '127.0.0.1', () => {
  console.log(`Xem website tại http://127.0.0.1:${port}`);
});
