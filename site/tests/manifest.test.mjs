import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const manifest = JSON.parse(readFileSync(new URL('../../oriz.json', import.meta.url), 'utf8'));

test('travel catalog keeps its category entry without advertising filesystem placeholders', () => {
  assert.equal(manifest.name, 'Travel');
  assert.equal(manifest.path, '/travel/');
  assert.equal(manifest.category, 'travel');
  assert.equal(manifest.status, 'live');
  assert.ok(Array.isArray(manifest.items));
  assert.ok(manifest.items.every(item => item.name !== '.gitkeep' && !item.path.includes('/.gitkeep/')));
});
