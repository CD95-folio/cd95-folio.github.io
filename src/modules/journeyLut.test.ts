import assert from 'node:assert/strict';
import test from 'node:test';
import { buildPathLut, samplePathLut } from './journeyLut';

test('buildPathLut and samplePathLut interpolate smoothly and clamp bounds', () => {
  const lut = buildPathLut((d) => ({ x: d * 2, y: 85 + d }), 100, 10);

  const start = samplePathLut(lut, -0.5);
  assert.equal(start.x, 0);
  assert.equal(start.y, 85);

  const mid = samplePathLut(lut, 0.25);
  assert.ok(Math.abs(mid.x - 50) < 0.01);
  assert.ok(Math.abs(mid.y - 110) < 0.01);

  const end = samplePathLut(lut, 1.5);
  assert.equal(end.x, 200);
  assert.equal(end.y, 185);
});
