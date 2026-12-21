import { readdir, writeFile, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const blank = '<!doctype html><html><head><meta charset="utf-8"><title></title></head><body></body></html>';
const files = await readdir('dist', { recursive: true, withFileTypes: true });
const pages = files.filter(f => f.isFile() && /\.html?$/i.test(f.name)).map(f => join(f.parentPath, f.name));
assert(pages.includes('dist/index.html'));
for (const path of pages) {
  await writeFile(path, blank);
  assert.equal(await readFile(path, 'utf8'), blank);
}
await writeFile('dist/sitemap.xml', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"/>');
await writeFile('dist/robots.txt', 'User-agent: *\nDisallow: /\n');
console.log('Site paused:', pages.length, 'blank HTML files');
