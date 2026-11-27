import { execFileSync } from 'node:child_process';
import { copyFileSync, lstatSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = join(root, 'dist');
const scripts = new Set([
  'app.js', 'content-motion.js', 'logos.js', 'photo-compare.js',
  'photo-index.js', 'photography.js', 'project-content.js', 'project-page.js',
  'project-view.js', 'projects.js', 'site-header.js',
]);
const media = new Set([
  '.gif', '.jpeg', '.jpg', '.m4a', '.mp4', '.pdf', '.png', '.svg', '.ttf',
]);
const tracked = execFileSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8' });

rmSync(output, { recursive: true, force: true });
mkdirSync(output);

for (const file of tracked.split('\0')) {
  const extension = extname(file);
  const publicPage = /^[\w-]+\.(html|css)$/.test(file) || scripts.has(file);
  const publicAsset = file.startsWith('assets/') && !file.split('/').some(part => part.startsWith('.'))
    && (media.has(extension) || file === 'assets/fonts/OFL-PatrickHand.txt');
  if (!publicPage && !publicAsset) continue;

  const source = join(root, file);
  if (!lstatSync(source).isFile()) throw new Error(`Expected a regular file: ${file}`);
  const destination = join(output, file);
  mkdirSync(dirname(destination), { recursive: true });
  copyFileSync(source, destination);
}

writeFileSync(join(output, '.nojekyll'), '');
console.log('Built static GitHub Pages site in dist/');
