import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';

const port = 3200;
const files = new Map([
  ['/', ['index.html', 'text/html']],
  ['/game.js', ['game.js', 'text/javascript']],
  ['/connection.js', ['connection.js', 'text/javascript']],
  ['/style.css', ['style.css', 'text/css']],
]);

createServer(async (request, response) => {
  const file = files.get(new URL(request.url, 'http://127.0.0.1').pathname);
  if (request.method !== 'GET' || !file) {
    response.writeHead(404).end();
    return;
  }
  try {
    const body = await readFile(new URL('../public/' + file[0], import.meta.url));
    response.writeHead(200, {
      'Content-Type': file[1] + '; charset=utf-8',
      'Cache-Control': 'no-store',
    }).end(body);
  } catch {
    response.writeHead(500).end();
  }
}).listen(port, '127.0.0.1', () => {
  console.log('Игра «Теплосвязь»: http://127.0.0.1:' + port);
});
