export const WORLD_W = 640;
export const WORLD_H = 200;
export const GROUND_Y = 164;

export const DINO_X = 56;
export const DINO_W = 28;
export const DINO_H = 34;
export const DINO_DUCK_H = 21;

export const FLYER_MIN_SCORE = 120;
export const TRIPLE_MIN_SCORE = 260;
export const NIGHT_START_SCORE = 240;
export const NIGHT_CYCLE_SPAN = 420;
export const NIGHT_PHASE_LEN = 170;

const GRAVITY = 1950;
const JUMP_VELOCITY = -640;
const FAST_FALL_ACCEL = 2600;
const BASE_SPEED = 275;
const MAX_SPEED = 640;
const SPEED_RAMP = 10.5;
const JUMP_BUFFER_WINDOW = 0.11;
const COYOTE_WINDOW = 0.06;

export type DinoPhase = 'idle' | 'playing' | 'gameover';
export type ObstacleKind = 'single' | 'double' | 'triple' | 'tall' | 'flyer';

export interface DinoObstacle {
  id: number;
  x: number;
  y: number;
  w: number;
  h: number;
  kind: ObstacleKind;
  speedMult: number;
}

export interface DinoState {
  phase: DinoPhase;
  y: number;
  vy: number;
  onGround: boolean;
  ducking: boolean;
  speed: number;
  distance: number;
  score: number;
  best: number;
  hasPlayed: boolean;
  coyoteTimer: number;
  jumpBufferTimer: number;
  spawnTimer: number;
  nextObstacleId: number;
  obstacles: DinoObstacle[];
  runCycle: number;
  squashX: number;
  squashY: number;
  nightBlend: number;
}

export interface DinoInput {
  jumpPressed: boolean;
  jumpHeld: boolean;
  duckHeld: boolean;
}

const OBSTACLE_PRESETS: Record<ObstacleKind, { w: number; h: number }> = {
  single: { w: 18, h: 32 },
  double: { w: 32, h: 28 },
  triple: { w: 46, h: 31 },
  tall: { w: 20, h: 42 },
  flyer: { w: 32, h: 20 },
};

// Three Chrome-style flyer heights (baseline Y from top):
// - Low (GROUND_Y - 10): jump over
// - Mid (GROUND_Y - 24): head height — ducking underneath is fast & safe
// - High (GROUND_Y - 46): stay on ground underneath
const FLYER_HEIGHT_OFFSETS = [10, 24, 46] as const;

export function isNightScore(score: number): boolean {
  if (score < NIGHT_START_SCORE) return false;
  return (score - NIGHT_START_SCORE) % NIGHT_CYCLE_SPAN < NIGHT_PHASE_LEN;
}

export function createDinoState(storedBest = 0): DinoState {
  return {
    phase: 'idle',
    y: GROUND_Y,
    vy: 0,
    onGround: true,
    ducking: false,
    speed: BASE_SPEED,
    distance: 0,
    score: 0,
    best: Math.max(0, Math.floor(storedBest)),
    hasPlayed: false,
    coyoteTimer: 0,
    jumpBufferTimer: 0,
    spawnTimer: 0.75,
    nextObstacleId: 1,
    obstacles: [],
    runCycle: 0,
    squashX: 1,
    squashY: 1,
    nightBlend: 0,
  };
}

export function startDinoRun(state: DinoState): DinoState {
  return {
    ...createDinoState(state.best),
    phase: 'playing',
    hasPlayed: true,
  };
}

export function getDinoHitbox(state: DinoState): { x: number; y: number; w: number; h: number } {
  const height = state.ducking && state.onGround ? DINO_DUCK_H : DINO_H;
  const width = state.ducking && state.onGround ? DINO_W + 6 : DINO_W;
  // Forgiving inner hitbox (+5px horizontal, +4px vertical) for crisp arcade fairness
  return {
    x: DINO_X + 5,
    y: state.y - height + 4,
    w: width - 10,
    h: height - 8,
  };
}

export function boxesOverlap(
  a: { x: number; y: number; w: number; h: number },
  b: { x: number; y: number; w: number; h: number },
): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export function stepDinoState(
  state: DinoState,
  rawDt: number,
  input: DinoInput,
  randomFn: () => number = Math.random,
): DinoState {
  if (state.phase !== 'playing') {
    return state;
  }

  const dt = Math.min(Math.max(rawDt, 0), 0.05);
  const next: DinoState = {
    ...state,
    obstacles: state.obstacles.map((o) => ({ ...o })),
  };

  if (input.jumpPressed) {
    next.jumpBufferTimer = JUMP_BUFFER_WINDOW;
  } else {
    next.jumpBufferTimer = Math.max(0, next.jumpBufferTimer - dt);
  }

  if (next.onGround) {
    next.coyoteTimer = COYOTE_WINDOW;
  } else {
    next.coyoteTimer = Math.max(0, next.coyoteTimer - dt);
  }

  next.ducking = input.duckHeld;

  if (next.jumpBufferTimer > 0 && next.coyoteTimer > 0) {
    next.vy = JUMP_VELOCITY;
    next.onGround = false;
    next.ducking = false;
    next.coyoteTimer = 0;
    next.jumpBufferTimer = 0;
    next.squashX = 0.86;
    next.squashY = 1.16;
  }

  if (!input.jumpHeld && next.vy < -180) {
    next.vy *= 0.58;
  }

  if (!next.onGround) {
    const accel = input.duckHeld ? GRAVITY + FAST_FALL_ACCEL : GRAVITY;
    next.vy += accel * dt;
    next.y += next.vy * dt;

    if (next.y >= GROUND_Y) {
      next.y = GROUND_Y;
      next.vy = 0;
      next.onGround = true;
      next.squashX = 1.18;
      next.squashY = 0.82;
    }
  }

  // Smooth spring back to neutral scale
  const damp = 1 - Math.exp(-16 * dt);
  next.squashX += (1 - next.squashX) * damp;
  next.squashY += (1 - next.squashY) * damp;

  const elapsedSec = next.distance / BASE_SPEED;
  next.speed = Math.min(MAX_SPEED, BASE_SPEED + elapsedSec * SPEED_RAMP);
  next.distance += next.speed * dt;
  next.score = Math.floor(next.distance * 0.045);
  next.runCycle += next.speed * dt * 0.055;

  // Smooth day <-> night transition
  const targetNight = isNightScore(next.score) ? 1 : 0;
  const nightDamp = 1 - Math.exp(-3.4 * dt);
  next.nightBlend += (targetNight - next.nightBlend) * nightDamp;
  if (Math.abs(targetNight - next.nightBlend) < 0.002) {
    next.nightBlend = targetNight;
  }

  // Move and cull obstacles
  for (const obs of next.obstacles) {
    obs.x -= next.speed * obs.speedMult * dt;
  }
  next.obstacles = next.obstacles.filter((obs) => obs.x + obs.w > -28);

  // Spawn next obstacle with fair spacing scaled to speed & score
  next.spawnTimer -= dt;
  if (next.spawnTimer <= 0) {
    const r = randomFn();
    let kind: ObstacleKind;
    if (next.score >= FLYER_MIN_SCORE && r >= 0.68) {
      kind = 'flyer';
    } else if (next.score >= TRIPLE_MIN_SCORE && r >= 0.5 && r < 0.68) {
      kind = 'triple';
    } else if (r < 0.36) {
      kind = 'single';
    } else if (r < 0.66) {
      kind = 'double';
    } else {
      kind = 'tall';
    }

    const preset = OBSTACLE_PRESETS[kind];
    let y = GROUND_Y;
    let speedMult = 1;
    let spawnedTier = -1;
    if (kind === 'flyer') {
      const tierRoll = randomFn();
      // Slightly favor mid-height flyers at higher scores so ducking stays rewarding
      const midCutoff = next.score >= 400 ? 0.78 : 0.72;
      spawnedTier = tierRoll < 0.28 ? 0 : tierRoll < midCutoff ? 1 : 2;
      y = GROUND_Y - FLYER_HEIGHT_OFFSETS[spawnedTier];
      speedMult = next.score >= 450 ? 1.14 : 1.07;
    }

    next.obstacles.push({
      id: next.nextObstacleId++,
      x: WORLD_W + 24,
      y,
      w: preset.w,
      h: preset.h,
      kind,
      speedMult,
    });

    // Tighter rhythmic gaps at higher scores (always staying solvable)
    const speedRatio = (next.speed - BASE_SPEED) / (MAX_SPEED - BASE_SPEED);
    const scoreBonus = Math.min(0.11, next.score / 18000);
    const minGap = Math.max(0.52, 1.02 - speedRatio * 0.42 - scoreBonus);
    const gapVariance = Math.max(0.24, 0.44 - speedRatio * 0.16) * randomFn();
    // Slight tighter follow-up after a mid/high flyer encourages ducking / staying low instead of long jumps
    next.spawnTimer = spawnedTier >= 1 ? Math.max(0.48, minGap * 0.88 + gapVariance * 0.65) : minGap + gapVariance;
  }

  // Check collisions
  const dinoBox = getDinoHitbox(next);
  for (const obs of next.obstacles) {
    const padX = obs.kind === 'flyer' ? 4 : 3;
    const padTop = obs.kind === 'flyer' ? 3 : 4;
    const padBottom = obs.kind === 'flyer' ? 2 : 0;
    const obsBox = {
      x: obs.x + padX,
      y: obs.y - obs.h + padTop,
      w: obs.w - padX * 2,
      h: obs.h - padTop - padBottom,
    };
    if (boxesOverlap(dinoBox, obsBox)) {
      next.phase = 'gameover';
      if (next.score > next.best) {
        next.best = next.score;
      }
      break;
    }
  }

  return next;
}
