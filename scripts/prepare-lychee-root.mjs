#!/usr/bin/env node
/**
 * Build a Lychee root directory for root-relative MDX links.
 *
 * Next.js routes are not files on disk, so `/destination/savannah-ga` cannot be
 * checked as a local path. After `next build`, this script copies public assets
 * and prerendered HTML into `.lychee-root`, using the request path as the file
 * stem. Lychee can then resolve `/destination/savannah-ga` to
 * `.lychee-root/destination/savannah-ga.html` and still fail when that page or
 * asset was not produced by the build.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const appDir = path.join(root, '.next/server/app');
const publicDir = path.join(root, 'public');
const outDir = path.join(root, '.lychee-root');

function fail(message) {
  console.error(message);
  process.exit(1);
}

function copyPublic(from, to) {
  if (!fs.existsSync(from)) return;
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const source = path.join(from, entry.name);
    const target = path.join(to, entry.name);
    if (entry.isDirectory()) {
      copyPublic(source, target);
    } else if (entry.isFile()) {
      fs.copyFileSync(source, target);
    }
  }
}

function copyBuiltPages(from, to) {
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const source = path.join(from, entry.name);
    if (entry.isDirectory()) {
      copyBuiltPages(source, path.join(to, entry.name));
      continue;
    }
    if (!entry.isFile() || !entry.name.endsWith('.html')) continue;
    if (entry.name.startsWith('_') || entry.name.includes('[')) continue;

    fs.mkdirSync(to, { recursive: true });
    fs.copyFileSync(source, path.join(to, entry.name));
  }
}

if (!fs.existsSync(appDir)) {
  fail('No production build found. Run npm run build before preparing the Lychee root.');
}

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });
copyPublic(publicDir, outDir);
copyBuiltPages(appDir, outDir);

console.log(`Prepared Lychee root at ${path.relative(root, outDir)}`);
