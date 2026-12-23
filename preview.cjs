const http = require('node:http');
const path = require('node:path');
const fs = require('node:fs');
const { createReadStream } = fs;
const root = path.resolve(__dirname,'public');
const port = Number(process.env.SAMED_PORT || 4173);
const types = {
  '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8',
  '.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp',
  '.mp4':'video/mp4','.woff2':'font/woff2','.json':'application/json; charset=utf-8','.xml':'application/xml','.txt':'text/plain; charset=utf-8'
};
const routes = {'/':'/index.html','/internacional':'/internacional.html'};
const aliases = {'/redes':'/#rede','/redes/':'/#rede','/parceirodc':'https://start.redesamed.com.br/parceirodc','/parceirodc/':'https://start.redesamed.com.br/parceirodc'};
const redirects = {'/index.html':'/','/internacional/':'/internacional','/internacional.html':'/internacional'};
http.createServer((request,response) => {
  let url;
  let relative;
  try {
    url = new URL(request.url,'http://localhost');
    relative = decodeURIComponent(url.pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }
  if (aliases[relative]) {
    const destination = new URL(aliases[relative],url.origin);
    destination.search = url.search;
    const location = destination.origin === url.origin ? destination.pathname + destination.search + destination.hash : destination.href;
    response.writeHead(302,{Location:location}).end();
    return;
  }
  if (redirects[relative]) {
    response.writeHead(301,{Location:redirects[relative] + url.search}).end();
    return;
  }
  if (relative === '/gtm-noscript.php') {
    response.writeHead(204).end();
    return;
  }
  const file = path.resolve(root,'.' + (routes[relative] || relative));
  const contentType = types[path.extname(file)];
  const meta = file.startsWith(root + path.sep) && contentType && fs.statSync(file,{throwIfNoEntry:false});
  if (!meta?.isFile()) {
    response.writeHead(404).end('Página não encontrada.');
    return;
  }
  const headers = {'Content-Type':contentType,'Content-Length':meta.size,'Accept-Ranges':'bytes'};
  let start = 0;
  let end = meta.size - 1;
  let status = 200;
  if (request.headers.range) {
    const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range);
    if (range && (range[1] || range[2])) {
      start = range[1] ? Number(range[1]) : Math.max(0,meta.size - Number(range[2]));
      end = range[1] && range[2] ? Math.min(end,Number(range[2])) : end;
    } else start = meta.size;
    if (start > end || start >= meta.size) {
      response.writeHead(416,{'Content-Range':'bytes */' + meta.size}).end();
      return;
    }
    headers['Content-Range'] = 'bytes ' + start + '-' + end + '/' + meta.size;
    headers['Content-Length'] = end - start + 1;
    status = 206;
  }
  response.writeHead(status,headers);
  if (request.method === 'HEAD') response.end();
  else createReadStream(file,{start,end}).pipe(response);
}).listen(port,'127.0.0.1',() => console.log('Prévia local em http://127.0.0.1:' + port));