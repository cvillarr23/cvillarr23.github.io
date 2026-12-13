// Fails when public copy names internal systems, tickets, money or colleagues.
// Scans every tracked text file plus dist/. Run after `npm run build`.
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';
import { BLOCKED, findHits } from './public-copy-rules.mjs';

const TEXT = new Set([
  '.md', '.mdx', '.astro', '.ts', '.tsx', '.js', '.jsx', '.mjs', '.html', '.css',
  '.json', '.xml', '.txt', '.yml', '.yaml', '.svg',
]);
// The rules and their tests describe what is blocked, so they are not scanned.
const SKIP = new Set(['scripts/public-copy-rules.mjs', 'scripts/public-copy-rules.test.mjs', 'package-lock.json']);

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else yield path;
  }
}

const tracked = execFileSync('git', ['ls-files'], { encoding: 'utf8' }).split('\n').filter(Boolean);
const files = [...tracked, ...(existsSync('dist') ? walk('dist') : [])].filter(
  (f) => TEXT.has(extname(f).toLowerCase()) && !SKIP.has(f) && existsSync(f),
);

if (BLOCKED.size === 0) {
  console.warn('PUBLIC_COPY_BLOCKED is not set: checking ticket keys and money only.');
}

let count = 0;
for (const file of files) {
  readFileSync(file, 'utf8')
    .split('\n')
    .forEach((line, i) => {
      for (const hit of findHits(line)) {
        count++;
        console.log(`${file}:${i + 1}: ${hit}`);
      }
    });
}
process.exit(count ? 1 : 0);
