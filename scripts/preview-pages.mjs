import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';

const root = resolve('dist-pages');
const base = process.env.VITE_BASE_PATH || '/Landing-Page-APP153/';
const types = {'.html':'text/html; charset=utf-8', '.js':'text/javascript', '.css':'text/css', '.png':'image/png'};
createServer(async (request, response) => {
  const pathname = new URL(request.url, 'http://localhost').pathname;
  const file = resolve(root, pathname.slice(base.length) || 'index.html');
  if (!pathname.startsWith(base) || !file.startsWith(root + sep)) { response.writeHead(404).end(); return; }
  try {
    const content = await readFile(file);
    response.writeHead(200, {'Content-Type':types[extname(file)] || 'application/octet-stream'}).end(content);
  } catch { response.writeHead(404).end(); }
}).listen(4175, '127.0.0.1', () => console.log(`Public preview: http://127.0.0.1:4175${base}`));
