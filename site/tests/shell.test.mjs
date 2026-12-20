// Build-output check: the home page uses the shared kit shell (oriz-shell PageFrame).
// Run after `pnpm build`: `pnpm test`.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const html = readFileSync(new URL('../out/index.html', import.meta.url), 'utf8');
const header = html.match(/<header[\s\S]*?<\/header>/)?.[0] ?? '';
const footer = html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? '';

test('header has plain nav buttons: no pills, nothing sticky', () => {
  assert.ok(header.length > 0, 'header is rendered');
  assert.doesNotMatch(header, /rounded-full/);
  assert.doesNotMatch(header, /\bsticky\b/);
});

test('current page is marked in the header nav', () => {
  assert.match(header, /<a[^>]*href="\/travel\/"[^>]*aria-current="page"|<a[^>]*aria-current="page"[^>]*href="\/travel\/"/);
});

test('page uses the kit page frame', () => {
  assert.match(html, /data-oriz-frame-content/);
});

test('footer is the kit footer with AGPL-3.0-or-later and no MIT wording', () => {
  assert.match(footer, /AGPL-3\.0-or-later/);
  assert.doesNotMatch(html, /\bMIT\b/);
  assert.match(footer, />Cookies</);
  assert.doesNotMatch(footer, /Cookie policy/);
});
