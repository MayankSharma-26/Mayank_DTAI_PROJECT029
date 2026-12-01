import http from 'node:http';
import { readFile } from 'node:fs/promises';

const types = { html: 'text/html; charset=utf-8', js: 'application/javascript', css: 'text/css', svg: 'image/svg+xml', jpg: 'image/jpeg' };
const assets = new Set([
  'globe.html', 'globe/globe.css', 'globe/globe.js', 'globe/atlas.js', 'globe/d3.min.js', 'index.html', 'auth.html', 'calculator.html', 'impact-dashboard.html', 'research.html',
  'methodology.html', 'actions.html', 'calculator-steps.js', 'dashboard.js', 'eco-effects.js',
  'styles.css', 'trace.css', 'trace.svg', 'terrain.svg', 'landscape.jpg', 'data/researchData.js'
]);
const port = Number(process.env.PORT || 4175);
const server = http.createServer(async (request, response) => {
  const file = new URL(request.url, 'http://localhost').pathname.slice(1) || 'index.html';
  if (!assets.has(file)) { response.writeHead(404).end(); return; }
  try {
    const body = await readFile(new URL(file, import.meta.url));
    response.writeHead(200, { 'Content-Type': types[file.split('.').pop()] });
    response.end(body);
  } catch {
    response.writeHead(500).end('This resource could not be loaded.');
  }
});
server.listen(port, '127.0.0.1', () => console.log('TRACE preview at http://127.0.0.1:' + port));
