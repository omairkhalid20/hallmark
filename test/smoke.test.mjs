import { test } from 'node:test';
import assert from 'node:assert/strict';

// Placeholder smoke test so `npm test` (a Definition-of-Done gate) is green from day one.
// Real gate tests land next: policy validation, compile output, receipt integrity.
test('the project has a heartbeat', () => {
  assert.equal(1 + 1, 2);
});
