export type DeviceTier = 'constrained' | 'balanced' | 'high';

export interface DeviceEnvironment {
  devicePixelRatio: number;
  hardwareConcurrency?: number;
  deviceMemory?: number;
  isTouchCoarse: boolean;
}

export interface DeviceProfile {
  tier: DeviceTier;
  webglDpr: number;
  isTouchCoarse: boolean;
}

export function resolveDeviceProfile(env: DeviceEnvironment): DeviceProfile {
  const rawDpr = Number.isFinite(env.devicePixelRatio) && env.devicePixelRatio > 0 ? env.devicePixelRatio : 1;
  const cores = env.hardwareConcurrency ?? 4;
  const memory = env.deviceMemory ?? 4;

  if (cores <= 4 || memory <= 2 || (env.isTouchCoarse && memory <= 4)) {
    return {
      tier: 'constrained',
      webglDpr: Math.min(rawDpr, 1.25),
      isTouchCoarse: env.isTouchCoarse,
    };
  }

  if (env.isTouchCoarse || cores <= 6 || memory <= 4) {
    return {
      tier: 'balanced',
      webglDpr: Math.min(rawDpr, 1.5),
      isTouchCoarse: env.isTouchCoarse,
    };
  }

  return {
    tier: 'high',
    webglDpr: Math.min(rawDpr, 1.5),
    isTouchCoarse: env.isTouchCoarse,
  };
}

export function getDeviceProfile(): DeviceProfile {
  const nav = navigator as Navigator & { deviceMemory?: number };
  const isTouchCoarse =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(pointer: coarse)').matches
      : false;

  return resolveDeviceProfile({
    devicePixelRatio: window.devicePixelRatio || 1,
    hardwareConcurrency: nav.hardwareConcurrency,
    deviceMemory: nav.deviceMemory,
    isTouchCoarse,
  });
}
