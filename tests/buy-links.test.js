import test from 'node:test';
import assert from 'node:assert/strict';
import { buyLinks } from '../apps/web/src/data/buy-links.ts';

test('US links carry the exact OEM number to two marketplaces', () => {
  const links = buyLinks('04465-02220', 'us');
  assert.equal(links.length, 2);
  assert.deepEqual(links.map((l) => l.label), ['eBay US', 'Amazon US']);
  assert.ok(links.every((l) => l.url.includes('04465-02220')));
});

test('EU links switch marketplace and currency notes', () => {
  const links = buyLinks('5Q0698151', 'eu');
  assert.deepEqual(links.map((l) => l.label), ['eBay DE', 'eBay UK']);
  assert.ok(links.every((l) => l.url.includes('ebay.') && l.note.includes('VAT')));
});

test('an OEM number with symbols is encoded, not spliced', () => {
  const [link] = buyLinks('FL3Z-2V001-A / front', 'us');
  assert.ok(link.url.endsWith('FL3Z-2V001-A%20%2F%20front'));
});
