// node --test study/wilson.test.mjs
import assert from 'node:assert/strict';
import test from 'node:test';

const { wilson } = await import('./wilson.mjs');
test('0 of 500', () => {
  const [lo, hi] = wilson(0, 500);
  assert.equal(lo, 0);
  assert.ok(Math.abs(hi - 0.00762) < 0.0001, String(hi));
});
test('1 of 500', () => {
  const [, hi] = wilson(1, 500);
  assert.ok(Math.abs(hi - 0.01124) < 0.0001, String(hi));
});
test('5 of 100 (textbook: 2.15% – 11.18%)', () => {
  const [lo, hi] = wilson(5, 100);
  assert.ok(Math.abs(lo - 0.0215) < 0.0002 && Math.abs(hi - 0.1118) < 0.0002, `${lo} ${hi}`);
});
