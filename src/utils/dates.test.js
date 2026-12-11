import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getCellState,
  getCurrentDay,
  getDayStatus,
  getForcedDay,
  getProgress,
} from './dates.js';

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

test('progression : cases ouvertes et à rattraper', () => {
  const none = new Set();
  const all = new Set(Array.from({ length: 24 }, (_, i) => i + 1));
  assert.deepEqual(getProgress(0, all), { opened: 0, missed: 0 });
  assert.deepEqual(getProgress(1, none), { opened: 0, missed: 0 });
  assert.deepEqual(getProgress(1, new Set([1])), { opened: 1, missed: 0 });
  assert.deepEqual(getProgress(8, none), { opened: 0, missed: 7 });
  // Jours 2 et 8 ouverts : 1, 3, 4, 5, 6, 7 à rattraper ; le jour 8 ne compte jamais comme manqué.
  assert.deepEqual(getProgress(8, new Set([2, 8])), { opened: 2, missed: 6 });
  // Une case future dans le stockage (mode test ?jour=) n'est pas comptée.
  assert.deepEqual(getProgress(3, new Set([10])), { opened: 0, missed: 2 });
  assert.deepEqual(getProgress(25, all), { opened: 24, missed: 0 });
  assert.deepEqual(getProgress(25, none), { opened: 0, missed: 24 });
});

test('état affiché des cases', () => {
  assert.equal(getCellState(5, 8, false), 'missed');
  assert.equal(getCellState(5, 8, true), 'seen');
  assert.equal(getCellState(8, 8, false), 'today');
  assert.equal(getCellState(8, 8, true), 'seen');
  assert.equal(getCellState(9, 8, true), 'locked');
});
