import { test, expect } from 'vitest';
import { calculateStreak } from './helpers';

test('returns 0 when no habits have been completed', () => {
  expect(calculateStreak([])).toBe(0);
});

test('returns 1 when the habit was completed today', () => {
  expect(calculateStreak(['2026-07-28'])).toBe(1);
});

test('returns 0 when the streak is broken', () => {
  expect(calculateStreak(['2026-07-27'])).toBe(0);
});

test('returns the current streak when consecutive days include today', () => {
  expect(calculateStreak(['2026-07-28', '2026-07-27', '2026-07-26'])).toBe(3);
});
