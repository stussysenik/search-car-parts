import test from 'node:test';
import assert from 'node:assert/strict';
import { axes, base, eras, resolveTokens, selectStyle, scoreStyles, toNativeTokens } from '../packages/core/src/styles/eras.js';

test('every era resolves every token with no gaps', () => {
  for (const era of eras) {
    const t = resolveTokens(era.id);
    for (const [key, value] of Object.entries(base)) {
      assert.ok(t[key] !== undefined, `${era.id} missing ${key}`);
    }
    assert.ok(era.years && era.note && era.label, `${era.id} lacks editorial metadata`);
  }
});

test('switching no axes leaves the base look intact', () => {
  const t = resolveTokens('geocities', []);
  assert.deepEqual(t, base);
});

test('axes gate independently', () => {
  const paletteOnly = resolveTokens('terminal', ['palette']);
  assert.equal(paletteOnly.paper, '#071108');
  assert.equal(paletteOnly.cursor, base.cursor);
  const cursorOnly = resolveTokens('terminal', ['cursor']);
  assert.equal(cursorOnly.paper, base.paper);
  assert.ok(cursorOnly.cursor.startsWith('crosshair'));
});

test('visual algorithm scores region and screen', () => {
  assert.equal(selectStyle({ region: 'eu', screen: 'pitch' }), 'editorial');
  assert.equal(selectStyle({ region: 'us', screen: 'parts' }), 'tool');
  assert.equal(selectStyle({ region: 'us', screen: 'offers', motionReduced: true }), 'tool');
  assert.ok(scoreStyles({ motionReduced: true }).geocities < scoreStyles({}).geocities);
});

test('native bridge maps every value', () => {
  const n = toNativeTokens(resolveTokens('dark'));
  for (const [key, value] of Object.entries(n)) {
    if (key === 'animation') continue;
    assert.ok(value !== undefined, `native token ${key} undefined`);
  }
  assert.equal(n.tint, '#7c5cff');
  assert.equal(n.cornerRadius, '10px');
});
