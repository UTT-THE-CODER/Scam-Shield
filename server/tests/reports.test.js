import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanReport } from '../routes/reports.js';

test('reports are validated and masked', () => {
  const r = cleanReport({ category: 'otp', description: '<b>Caller</b> from 9876543210 asked for my code' });
  assert.ok(!r.description.includes('9876543210') && !r.description.includes('<b>'));
  assert.equal(cleanReport({ category: 'x', description: 'a'.repeat(30) }), null);
  assert.equal(cleanReport({ category: 'otp', description: 'short' }), null);
});
