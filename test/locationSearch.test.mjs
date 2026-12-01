import { test } from 'node:test';
import assert from 'node:assert/strict';
import { matchesLocation } from '../src/app/constants/locationSearch.ts';

test('matches public cities and service zones without case or accent sensitivity', () => {
  assert.equal(matchesLocation(['Quito', 'Sangolquí - Norte'], 'sangolqui'), true);
  assert.equal(matchesLocation([null, 'Cuenca'], 'quito'), false);
  assert.equal(matchesLocation([null], ''), true);
  assert.equal(matchesLocation([null], 'quito'), false);
});
