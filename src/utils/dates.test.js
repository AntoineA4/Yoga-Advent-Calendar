import test from 'node:test';
import assert from 'node:assert/strict';
import { getCurrentDay, getDayStatus, getForcedDay, getOpenedCount } from './dates.js';

const at = (iso) => getCurrentDay({ year: 2026, now: new Date(iso) });

test('avant le 1er décembre : aucune case ouverte', () => {
  assert.equal(at('2026-11-30T12:00:00Z'), 0);
  assert.equal(at('2025-12-10T12:00:00Z'), 0);
});

test('le jour change à minuit à Paris, pas en UTC', () => {
  assert.equal(at('2026-11-30T22:59:59Z'), 0);
  assert.equal(at('2026-11-30T23:00:00Z'), 1);
  assert.equal(at('2026-12-08T22:59:59Z'), 8);
  assert.equal(at('2026-12-08T23:00:00Z'), 9);
});

test('après le 24 : tout est à revoir, y compris en janvier', () => {
  assert.equal(at('2026-12-24T12:00:00Z'), 24);
  assert.equal(at('2026-12-31T12:00:00Z'), 25);
  assert.equal(at('2027-01-05T12:00:00Z'), 25);
});

test('états des cases', () => {
  assert.deepEqual([7, 8, 9].map((day) => getDayStatus(day, 8)), ['past', 'today', 'locked']);
  assert.equal(getDayStatus(1, 0), 'locked');
  assert.equal(getDayStatus(24, 25), 'past');
});

test('mode test ?jour=', () => {
  assert.equal(getForcedDay('?jour=8'), 8);
  assert.equal(getForcedDay('?jour=0'), 0);
  assert.equal(getForcedDay('?jour=99'), 25);
  assert.equal(getForcedDay('?jour=abc'), null);
  assert.equal(getForcedDay(''), null);
});

test('nombre de cases ouvertes', () => {
  assert.equal(getOpenedCount(0, false), 0);
  assert.equal(getOpenedCount(0, true), 0);
  assert.equal(getOpenedCount(1, false), 0);
  assert.equal(getOpenedCount(1, true), 1);
  assert.equal(getOpenedCount(8, false), 7);
  assert.equal(getOpenedCount(8, true), 8);
  assert.equal(getOpenedCount(24, true), 24);
  assert.equal(getOpenedCount(25, false), 24);
});
