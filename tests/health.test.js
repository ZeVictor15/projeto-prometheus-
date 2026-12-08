import assert from 'node:assert/strict';
import test from 'node:test';
import { getHealthStatus } from '../src/health.js';

test('returns a stable health payload', () => {
  const result = getHealthStatus({
    version: '1.2.3',
    now: new Date('2026-12-08T10:00:00.000Z'),
  });

  assert.deepEqual(result, {
    status: 'ok',
    version: '1.2.3',
    timestamp: '2026-12-08T10:00:00.000Z',
  });
});
