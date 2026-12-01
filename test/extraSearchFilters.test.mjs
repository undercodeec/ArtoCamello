import { test } from 'node:test';
import assert from 'node:assert/strict';
import { matchesBudgetRange, matchesMinimum, matchesRecentDays } from '../src/app/constants/extraSearchFilters.ts';

test('budget range includes boundaries and supports either limit', () => {
  assert.equal(matchesBudgetRange(100, '100', '200'), true);
  assert.equal(matchesBudgetRange(200, '100', '200'), true);
  assert.equal(matchesBudgetRange(99, '100', ''), false);
  assert.equal(matchesBudgetRange(201, '', '200'), false);
  assert.equal(matchesBudgetRange(100, '200', '50'), false);
  assert.equal(matchesBudgetRange(100, '', ''), true);
});

test('minimum rating or experience requires the selected threshold', () => {
  assert.equal(matchesMinimum(4.5, '4.5'), true);
  assert.equal(matchesMinimum(4, '4.5'), false);
  assert.equal(matchesMinimum(0, ''), true);
});

test('age filter uses rolling days and rejects invalid or future dates', () => {
  const now = Date.parse('2026-12-01T12:00:00Z');
  assert.equal(matchesRecentDays('2026-11-30T12:00:00Z', '1', now), true);
  assert.equal(matchesRecentDays('2026-11-30T11:59:59Z', '1', now), false);
  assert.equal(matchesRecentDays('invalid', '7', now), false);
  assert.equal(matchesRecentDays('2026-12-02T00:00:00Z', '7', now), false);
  assert.equal(matchesRecentDays('invalid', '', now), true);
});
