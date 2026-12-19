import { copyFile, mkdir, writeFile } from 'node:fs/promises';

const source = new URL('../public/', import.meta.url);
const target = new URL('../dist/', import.meta.url);

await mkdir(target, { recursive: true });
for (const name of ['index.html', 'style.css', 'game.js', 'connection.js']) {
  await copyFile(new URL(name, source), new URL(name, target));
}
await writeFile(new URL('.nojekyll', target), '');
