import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createTools, registerPortfolioTools } from '../src/lib/webmcp/tools.ts';

const sample = { locale: 'es', profile: { name: 'Pol' }, experience: {}, contact: {}, projects: [
  { slug: 'first', title: 'Aplicación', summary: 'Gestión', tags: ['React'], url: 'https://polgubau.com/es/projects/first' },
  { slug: 'second', title: 'Otro', summary: 'Ejemplo', tags: ['Astro'], url: 'https://polgubau.com/es/projects/second' },
], articles: [] };
const tools = createTools(async () => sample);
const call = async (name, args, context) => {
  const result = await tools.find((tool) => tool.name === name).execute(args, context);
  return { ...result, value: JSON.parse(result.content[0].text) };
};
test('six distinct read-only tools with closed schemas', () => {
  assert.equal(new Set(tools.map(t => t.name)).size, 6);
  for (const t of tools) { assert.equal(t.annotations.readOnlyHint, true); assert.equal(t.inputSchema.additionalProperties, false); }
});
test('profile, experience and contact read without mutating', async () => {
  assert.deepEqual((await call('get_profile', {})).value, sample.profile);
  assert.deepEqual((await call('get_experience', {})).value, sample.experience);
  assert.deepEqual((await call('get_contact_options', {})).value, sample.contact);
});
test('accent-insensitive multiword search, limit and total', async () => {
  const r = await call('search_projects', { query: 'gestion REACT' });
  assert.equal(r.value.total, 1); assert.equal(r.value.items[0].slug, 'first');
  const all = await call('search_projects', { limit: 1 });
  assert.equal(all.value.total, 2); assert.equal(all.value.items.length, 1);
});
test('unknown matches return an empty array, articles are English', async () => {
  assert.deepEqual((await call('search_projects', { query: 'none' })).value.items, []);
  assert.equal((await call('search_articles', {})).value.locale, 'en');
});
test('exact project slug; unknown slugs and arbitrary URLs refused', async () => {
  assert.equal((await call('get_project', { slug: 'first' })).value.title, 'Aplicación');
  for (const slug of ['missing', '../first', 'https://evil.example', '']) assert.equal((await call('get_project', { slug })).isError, true);
});
test('invalid arguments rejected', async () => {
  for (const args of [null, [], { query: 1 }, { limit: 0 }, { limit: 51 }, { limit: 1.5 }, { query: 'x'.repeat(121) }, { other: true }]) assert.equal((await call('search_projects', args)).isError, true);
});
test('cancellation and failed data fetch are structured errors', async () => {
  const controller = new AbortController(); controller.abort();
  assert.equal((await call('get_profile', {}, { signal: controller.signal })).isError, true);
  const [tool] = createTools(async () => { throw new Error('offline'); });
  assert.equal((await tool.execute({})).isError, true);
});
test('registers six with same lifetime, rolls back partial registration', async () => {
  const registered = []; const lifetime = new AbortController();
  await registerPortfolioTools({ registerTool(tool, { signal }) { assert.equal(signal, lifetime.signal); registered.push(tool.name); } }, tools, lifetime);
  assert.equal(registered.length, 6);
  const failed = new AbortController();
  await assert.rejects(registerPortfolioTools({ registerTool() { throw new Error('failed'); } }, tools, failed));
  assert.equal(failed.signal.aborted, true);
});
for (const locale of ['en', 'es', 'ca']) {
  test(`built ${locale} index only links to existing public pages`, () => {
    const data = JSON.parse(readFileSync(`dist/webmcp/${locale}.json`, 'utf8'));
    assert.equal(data.locale, locale);
    assert.ok(data.projects.length > 0 && data.articles.length > 0);
    for (const entry of [...data.projects, ...data.articles]) {
      const url = new URL(entry.url);
      assert.equal(url.origin, 'https://polgubau.com');
      assert.ok(existsSync(`dist${url.pathname}/index.html`), `Missing route ${entry.url}`);
    }
    assert.equal(new Set(data.projects.map(p => p.slug)).size, data.projects.length);
    console.log(`${locale}: ${data.projects.length} projects, ${data.articles.length} articles`);
  });
}
test('error pages are noindex and do not advertise a sitemap entry', () => {
  assert.match(readFileSync('dist/404.html', 'utf8'), /<meta[^>]+name="robots"[^>]+content="[^\"]*noindex/);
  assert.doesNotMatch(readFileSync('dist/sitemap-0.xml', 'utf8'), /\/webmcp\//);
});
