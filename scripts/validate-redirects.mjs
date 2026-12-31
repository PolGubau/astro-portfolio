import fs from 'node:fs';
import assert from 'node:assert/strict';
import path from 'node:path';

const redirects = JSON.parse(fs.readFileSync('scripts/seo-redirects.json', 'utf8'));
const { routes } = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
const hosts = new Set(['www.polgubau.com', 'ui.polgubau.com', 'github.com']);
for (const [source, target] of Object.entries(redirects)) {
  const match = routes.filter(r => r.status === 308 && r.src && new RegExp(r.src).test(source));
  assert.equal(match.length, 1, `Expected exactly one rule for ${source}`);
  assert.equal(match[0].headers.Location, target);
  assert(!redirects[target], `Redirect chain from ${source} to ${target}`);
  if (target.startsWith('/')) {
    assert(!fs.existsSync(path.join('dist', source, 'index.html')), `Redirect shadows an actual page: ${source}`);
    const dest = path.join('dist', target);
    assert(fs.existsSync(path.join(dest, 'index.html')) || fs.existsSync(dest + '.html'), `Missing redirect target: ${target}`);
  } else {
    const url = new URL(target);
    assert(url.protocol === 'https:' && hosts.has(url.hostname), `Unexpected destination: ${target}`);
  }
}
assert(routes.some(r => r.src === '^/sitemap\\.xml$' && r.dest === '/sitemap-index.xml'));
assert(fs.existsSync('dist/sitemap-index.xml'));
console.log(`✔ Validated ${Object.keys(redirects).length} historical redirects and stable sitemap alias.`);
