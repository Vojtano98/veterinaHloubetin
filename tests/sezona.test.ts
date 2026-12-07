// Testy sezónního štítku článků (src/lib/sezona.ts): npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { inSeason, todayMMDD } from '../src/lib/sezona.ts';

const at = (iso: string) => new Date(iso);

test('den podle času v Praze, ne UTC', () => {
  assert.equal(todayMMDD(at('2026-11-30T23:30:00Z')), '12-01');
});

test('zima přes přelom roku (12-01 až 02-29)', () => {
  const zima = (iso: string) => inSeason('12-01', '02-29', at(iso));
  assert.equal(zima('2026-11-30T22:59:00Z'), false); // 30. 11. 23:59 v Praze
  assert.equal(zima('2026-11-30T23:00:00Z'), true); // 1. 12. 0:00 v Praze
  assert.equal(zima('2027-01-15T12:00:00+01:00'), true);
  assert.equal(zima('2027-02-28T23:59:00+01:00'), true);
  assert.equal(zima('2027-03-01T00:00:00+01:00'), false);
  assert.equal(zima('2028-02-29T12:00:00+01:00'), true);
  assert.equal(zima('2027-07-01T12:00:00+02:00'), false);
});

test('období v rámci roku', () => {
  assert.equal(inSeason('04-01', '06-30', at('2027-05-10T12:00:00+02:00')), true);
  assert.equal(inSeason('04-01', '06-30', at('2027-07-01T12:00:00+02:00')), false);
});
