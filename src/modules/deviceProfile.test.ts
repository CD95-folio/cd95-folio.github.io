import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveDeviceProfile } from './deviceProfile';

test('resolveDeviceProfile adapts WebGL DPR cleanly per hardware tier', () => {
  // Low-core / low-memory smartphone capped cleanly at 1.25x
  const phone = resolveDeviceProfile({
    devicePixelRatio: 3,
    hardwareConcurrency: 4,
    deviceMemory: 4,
    isTouchCoarse: true,
  });
  assert.equal(phone.tier, 'constrained');
  assert.equal(phone.webglDpr, 1.25);

  // Capable desktop keeps up to 1.5x without forcing wasteful 2x-3x 9-tap shading
  const desktop = resolveDeviceProfile({
    devicePixelRatio: 2,
    hardwareConcurrency: 12,
    deviceMemory: 8,
    isTouchCoarse: false,
  });
  assert.equal(desktop.tier, 'high');
  assert.equal(desktop.webglDpr, 1.5);

  // Standard 1080p 1x monitor stays sharp at 1x
  const stdMonitor = resolveDeviceProfile({
    devicePixelRatio: 1,
    hardwareConcurrency: 8,
    deviceMemory: 8,
    isTouchCoarse: false,
  });
  assert.equal(stdMonitor.webglDpr, 1);
});
