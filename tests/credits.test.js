import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { parseCredits, creditsToTS } from '../packages/core/src/credits.js';

const read = (f) => fs.readFileSync(new URL(f, import.meta.url), 'utf8');

test('every shipped image has a parsed credit with source and licence', () => {
  const cars = parseCredits(read('../apps/web/assets/cars/CREDITS.md'));
  const parts = parseCredits(read('../apps/web/assets/parts/CREDITS.md'));
  assert.equal(cars.length, 5);
  assert.equal(parts.length, 8);
  for (const c of [...cars, ...parts]) {
    assert.ok(c.license && c.author && c.source.startsWith('https://commons.wikimedia.org/'));
  }
});

test('generated module carries both kinds and no skipped rows', () => {
  const ts = creditsToTS(read('../apps/web/assets/cars/CREDITS.md'), read('../apps/web/assets/parts/CREDITS.md'));
  assert.match(ts, /"kind": "car"/);
  assert.match(ts, /"kind": "part"/);
  assert.doesNotMatch(ts, /no licensed match/);
  assert.equal((ts.match(/"source":/g) ?? []).length, 13);
});
