import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DINO_X,
  FLYER_MIN_SCORE,
  GROUND_Y,
  NIGHT_CYCLE_SPAN,
  NIGHT_START_SCORE,
  TRIPLE_MIN_SCORE,
  createDinoState,
  isNightScore,
  startDinoRun,
  stepDinoState,
} from './dinoEngine';

test('dinoEngine boots idle without mutating score and enters playing on start', () => {
  const idle = createDinoState(12);
  assert.equal(idle.phase, 'idle');
  assert.equal(idle.best, 12);
  assert.equal(idle.hasPlayed, false);
  assert.equal(idle.nightBlend, 0);

  const stayedIdle = stepDinoState(idle, 0.016, { jumpPressed: true, jumpHeld: true, duckHeld: false });
  assert.equal(stayedIdle.phase, 'idle');
  assert.equal(stayedIdle.score, 0);

  const active = startDinoRun(idle);
  assert.equal(active.phase, 'playing');
  assert.equal(active.hasPlayed, true);
  assert.equal(active.best, 12);
});

test('dinoEngine jumps, clamps dt, falls cleanly back to ground, and counts score', () => {
  let state = startDinoRun(createDinoState(0));
  state = stepDinoState(state, 0.016, { jumpPressed: true, jumpHeld: true, duckHeld: false }, () => 0.2);

  assert.equal(state.onGround, false);
  assert.ok(state.vy < 0);
  assert.ok(state.y < GROUND_Y);

  // Huge frame hitch (e.g. tab switch 2.0s) must clamp cleanly to <= 0.05s
  const peakBefore = state.y;
  state = stepDinoState(state, 2.0, { jumpPressed: false, jumpHeld: true, duckHeld: false }, () => 0.2);
  assert.ok(Math.abs(state.y - peakBefore) < 50);

  // Advance physics until landed cleanly
  for (let i = 0; i < 60 && !state.onGround; i++) {
    state = stepDinoState(state, 0.016, { jumpPressed: false, jumpHeld: true, duckHeld: false }, () => 0.9);
  }
  assert.equal(state.onGround, true);
  assert.equal(state.y, GROUND_Y);
  assert.ok(state.score > 0);
});

test('dinoEngine detects obstacle collision -> gameover and updates best', () => {
  let state = startDinoRun(createDinoState(0));
  state.score = 42;
  state.distance = 1000;
  state.obstacles = [{ id: 1, x: DINO_X + 6, y: GROUND_Y, w: 18, h: 32, kind: 'single', speedMult: 1 }];

  state = stepDinoState(state, 0.016, { jumpPressed: false, jumpHeld: false, duckHeld: false });
  assert.equal(state.phase, 'gameover');
  assert.ok(state.best >= state.score);
});

test('dinoEngine spawns flyers after FLYER_MIN_SCORE, triple after TRIPLE_MIN_SCORE, and handles ducking/high clearance', () => {
  // Before threshold -> never spawns flyers even on high random roll
  let early = startDinoRun(createDinoState(0));
  early.spawnTimer = 0.001;
  early = stepDinoState(early, 0.016, { jumpPressed: false, jumpHeld: false, duckHeld: false }, () => 0.95);
  assert.equal(early.obstacles[0]?.kind, 'tall');

  // After FLYER_MIN_SCORE -> spawns flyer
  let unlocked = startDinoRun(createDinoState(0));
  unlocked.distance = (FLYER_MIN_SCORE + 10) / 0.045;
  unlocked.spawnTimer = 0.001;
  unlocked = stepDinoState(unlocked, 0.016, { jumpPressed: false, jumpHeld: false, duckHeld: false }, () => 0.85);
  assert.equal(unlocked.obstacles[0]?.kind, 'flyer');

  // After TRIPLE_MIN_SCORE -> spawns triple cluster in [0.5, 0.68)
  let tripleState = startDinoRun(createDinoState(0));
  tripleState.distance = (TRIPLE_MIN_SCORE + 15) / 0.045;
  tripleState.spawnTimer = 0.001;
  tripleState = stepDinoState(tripleState, 0.016, { jumpPressed: false, jumpHeld: false, duckHeld: false }, () => 0.58);
  assert.equal(tripleState.obstacles[0]?.kind, 'triple');

  // Mid flyer (GROUND_Y - 24): hits standing dino, clears safely when ducking
  let midDuck = startDinoRun(createDinoState(0));
  midDuck.distance = 3000;
  midDuck.obstacles = [{ id: 2, x: DINO_X + 6, y: GROUND_Y - 24, w: 32, h: 20, kind: 'flyer', speedMult: 1.07 }];
  midDuck = stepDinoState(midDuck, 0.016, { jumpPressed: false, jumpHeld: false, duckHeld: true });
  assert.equal(midDuck.phase, 'playing');

  let midStand = startDinoRun(createDinoState(0));
  midStand.distance = 3000;
  midStand.obstacles = [{ id: 3, x: DINO_X + 6, y: GROUND_Y - 24, w: 32, h: 20, kind: 'flyer', speedMult: 1.07 }];
  midStand = stepDinoState(midStand, 0.016, { jumpPressed: false, jumpHeld: false, duckHeld: false });
  assert.equal(midStand.phase, 'gameover');

  // High flyer (GROUND_Y - 46): passes safely above standing dino
  let highStand = startDinoRun(createDinoState(0));
  highStand.distance = 3000;
  highStand.obstacles = [{ id: 4, x: DINO_X + 6, y: GROUND_Y - 46, w: 32, h: 20, kind: 'flyer', speedMult: 1.07 }];
  highStand = stepDinoState(highStand, 0.016, { jumpPressed: false, jumpHeld: false, duckHeld: false });
  assert.equal(highStand.phase, 'playing');
});

test('dinoEngine smoothly cycles day and night across score thresholds', () => {
  assert.equal(isNightScore(0), false);
  assert.equal(isNightScore(NIGHT_START_SCORE), true);
  assert.equal(isNightScore(NIGHT_START_SCORE + NIGHT_CYCLE_SPAN - 10), false);

  let state = startDinoRun(createDinoState(0));
  state.distance = (NIGHT_START_SCORE + 5) / 0.045;
  for (let i = 0; i < 40; i++) {
    state = stepDinoState(state, 0.05, { jumpPressed: false, jumpHeld: false, duckHeld: false }, () => 0.1);
    state.obstacles = [];
  }
  assert.ok(state.nightBlend > 0.9);
});
