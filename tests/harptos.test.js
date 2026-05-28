import test from 'node:test';
import assert from 'node:assert/strict';

import { dayOfYearToHarptos, formatHarptosDate, gregorianToHarptos } from '../src/harptos.js';

test('maps regular day to Harptos month/day', () => {
  const result = dayOfYearToHarptos(1, 1491);
  assert.equal(result.month, 'Hammer');
  assert.equal(result.day, 1);
  assert.equal(result.festival, null);
});

test('maps festival day correctly', () => {
  const result = dayOfYearToHarptos(122, 1491);
  assert.equal(result.festival, 'Greengrass');
  assert.equal(formatHarptosDate(result), 'Greengrass, 1491 DR');
});

test('supports leap-year Shieldmeet', () => {
  const result = dayOfYearToHarptos(214, 1492);
  assert.equal(result.festival, 'Shieldmeet');
});

test('maps gregorian UTC date to Harptos date', () => {
  const result = gregorianToHarptos(new Date('2026-01-01T00:00:00Z'), 1491);
  assert.equal(formatHarptosDate(result), '1 Hammer, 1491 DR');
});
