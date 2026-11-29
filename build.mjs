// Build for Prisma Compute: the deploy runs this script and ships `dist/`.
// The Express server reads the static site from its own directory at run
// time, so the server, the Composer service declaration and every served
// asset are copied into the build output.
import { cpSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, 'dist');

const files = [
  'server.mjs',
  'service.mjs',
  'index.html',
  'player.html',
  'about.html',
  'watch.html',
  'manifest.json',
  'robots.txt',
  'service-worker.js',
  'VERSION.txt',
];

const dirs = ['api', 'css', 'image', 'js', 'libs'];

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

for (const name of [...files, ...dirs]) {
  cpSync(path.join(root, name), path.join(dist, name), { recursive: true });
}

console.log('Built dist/ for Prisma Compute.');
