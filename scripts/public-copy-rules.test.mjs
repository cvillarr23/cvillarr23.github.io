import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findHits, hashToken } from './public-copy-rules.mjs';

test('flags ticket and incident keys in any spacing', () => {
  for (const s of ['see ABC-123', 'ABC 4567 shipped', 'XY-12']) {
    assert.ok(findHits(s).length > 0, s);
  }
});

test('flags money in any common form', () => {
  for (const s of ['$5', '$ 5', '$.5', 'USD 5,000', '5k dollars', 'one dollar', '&#36;5', '&#036;9']) {
    assert.ok(findHits(s).length > 0, s);
  }
});

test('flags a hashed term alone, joined, split, plural or punctuated', () => {
  // "zqxw vfob" is a made-up decoy term registered only in the test list.
  const extra = new Set([hashToken('zqxwvfob')]);
  for (const s of ['zqxwvfob', 'Zqxw Vfob', 'zqxw_vfob', 'zqxw-vfob', 'zqxwvfobs', '(Zqxwvfob)']) {
    assert.ok(findHits(s, extra).length > 0, s);
  }
});

test('does not flag ordinary copy', () => {
  for (const s of [
    'a scenario in Corcoran',
    'Inc formation filings',
    'OAuth 2.0 and private_key_jwt',
    'a 2.3% card fee',
    '25 → 2 min',
    'Jun 2023',
    'M0 0 L10 5 L0 10 z',
    '40–60% faster',
  ]) {
    assert.deepEqual(findHits(s), [], s);
  }
});
