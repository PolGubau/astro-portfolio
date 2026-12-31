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
// Legacy case-only aliases must run after static files: Vercel can match
// route regexes case-insensitively, which would otherwise redirect a page to itself.
const filesystemIndex = routes.findIndex(r => r.handle === 'filesystem');
for (const [source, target] of Object.entries(redirects)) {
  if (source.toLowerCase() === target.toLowerCase()) {
    const ruleIndex = routes.findIndex(r => r.status === 308 && r.headers?.Location === target);
    assert(filesystemIndex >= 0 && ruleIndex > filesystemIndex, `Case alias must follow filesystem: ${source}`);
  }
}
// Keep old public image URLs working, but replace stale artwork with the current portrait.
for (const source of ["/profile-photo.webp", "/thumbnail.webp", "/thumbnail.png"]) {
  const matches = routes.filter(r => r.status === 308 && r.src && new RegExp(r.src, 'i').test(source));
  assert.equal(matches.length, 1, `Expected one portrait redirect for ${source}`);
  assert.equal(matches[0].headers.Location, "/pol-gubau-amores.webp");
  assert(!fs.existsSync(path.join('dist', source)), `Retired image still published: ${source}`);
}
assert(fs.existsSync('dist/pol-gubau-amores.webp'));
assert(!routes.some(r => r.status === 308 && r.src && new RegExp(r.src, 'i').test('/pol-gubau-amores.webp')), 'Portrait target must not redirect');
assert(routes.some(r => r.src === '^/sitemap\\.xml$' && r.dest === '/sitemap-index.xml'));
assert(fs.existsSync('dist/sitemap-index.xml'));
console.log(`✔ Validated ${Object.keys(redirects).length} historical redirects and stable sitemap alias.`);
