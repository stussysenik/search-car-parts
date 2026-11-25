import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

process.env.PARTS_CACHE_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'fitment-test-'));
const core = await import('../packages/core/src/index.js');
const { partKey, queryKey, relevanceScore, seed, seedQueries } = core;

const q = seedQueries[0];

test('OEM number is one key across separators and regions', () => {
  assert.equal(partKey('04465-02220'), '0446502220');
  assert.equal(partKey('45022-TBA-A00'), partKey('45022tbaa00'));
});

test('query key is stable and region-sensitive', () => {
  const a = queryKey(q);
  assert.equal(a, queryKey({ ...q }));
  assert.notEqual(a, queryKey({ ...q, region: 'eu' }));
  assert.notEqual(a, queryKey({ ...q, part: '45022-TBA-A00' }));
});

test('image relevance rewards model, generation and year', () => {
  const good = relevanceScore(q, '2019 Toyota Corolla E210 sedan');
  const bad = relevanceScore(q, '2019 Toyota Prius');
  assert.ok(good >= 8, `expected >= 8, got ${good}`);
  assert.ok(bad < 6, `expected < 6, got ${bad}`);
});

test('seed carries real OEM numbers with traceable sources', () => {
  for (const sq of seedQueries) {
    const rec = seed[partKey(sq.part)];
    assert.ok(rec, `missing seed for ${sq.part}`);
    if (rec.fitment === 'catalogue') assert.ok(rec.source.startsWith('https://'));
  }
  assert.equal(seed[partKey('04465-02220')].oem, '04465-02220');
});

test('search goes miss, then hit, then stale after TTL', () => {
  core.clear();
  assert.equal(core.search(q).state, 'miss');
  assert.equal(core.pending().length, 1);

  core.putEntry(queryKey(q), { queryKey: queryKey(q), fetchedAt: new Date().toISOString(), assetIds: [] });
  assert.equal(core.search(q).state, 'hit');

  core.putEntry(queryKey(q), { queryKey: queryKey(q), fetchedAt: new Date(Date.now() - 9e7).toISOString(), assetIds: [] });
  assert.equal(core.search(q).state, 'stale');
  assert.equal(core.pending().length, 1); // one job per query, never queued twice
  assert.equal(core.pending()[0].id, queryKey(q));
});

test('identical image bytes write one file and count two references', () => {
  core.clear();
  const bytes = Buffer.from('real-photo-bytes');
  const a = core.writeAsset(bytes, 'jpg', { vehicleKey: 'toyota|corolla|2019' });
  const b = core.writeAsset(bytes, 'jpg', { vehicleKey: 'toyota|corolla|2019' });
  assert.equal(a.id, b.id);
  assert.equal(b.reused, true);
  assert.equal(core.stats().assets, 1);
  assert.equal(core.stats().assetRefs, 2);
  assert.equal(core.stats().dedupBytesSaved, bytes.length);
  assert.deepEqual(core.assetsForVehicle('toyota|corolla|2019'), [a.id]);
});

test('reused asset bytes read back from the content-addressed store', () => {
  const id = core.assetsForVehicle('toyota|corolla|2019')[0];
  assert.equal(core.readAsset(id).toString(), 'real-photo-bytes');
});
