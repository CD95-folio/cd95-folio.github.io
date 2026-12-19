import type { Lang } from '../types';
import {
  DINO_DUCK_H,
  DINO_H,
  DINO_W,
  DINO_X,
  GROUND_Y,
  WORLD_H,
  WORLD_W,
  createDinoState,
  startDinoRun,
  stepDinoState,
  type DinoObstacle,
  type DinoState,
} from './dinoEngine';
import { setScrollLocked } from './motion';
import { withViewTransition } from './transitions';

const DINO_BEST_KEY = 'dc-dino-best';

interface OpenDinoOptions {
  getLang: () => Lang;
  triggerEl?: HTMLElement | null;
}

interface DinoStrings {
  title: string;
  close: string;
  scoreLabel: string;
  bestLabel: string;
  startPrompt: string;
  startBtn: string;
  overTitle: string;
  retryBtn: string;
  hint: string;
  originNote: string;
  duckLabel: string;
  jumpLabel: string;
}

const COPY: Record<Lang, DinoStrings> = {
  it: {
    title: 'Pausa Dino',
    close: 'Chiudi',
    scoreLabel: 'PUNTI',
    bestLabel: 'RECORD',
    startPrompt: 'Premi Spazio o tocca per saltare',
    startBtn: 'Avvia',
    overTitle: 'Partita terminata',
    retryBtn: 'Rigioca',
    hint: 'Spazio / ↑ salta · ↓ / scorri giù abbassa · Esc chiudi',
    originNote:
      'Mini-runner originale in Canvas 2D ispirato ai classici giochi offline dei browser. Nessun tracciamento: l’eventuale record resta sul dispositivo solo se giochi.',
    duckLabel: 'Abbassa',
    jumpLabel: 'Salta',
  },
  en: {
    title: 'Dino Break',
    close: 'Close',
    scoreLabel: 'SCORE',
    bestLabel: 'BEST',
    startPrompt: 'Press Space or tap to jump',
    startBtn: 'Start',
    overTitle: 'Game over',
    retryBtn: 'Play again',
    hint: 'Space / ↑ jump · ↓ / swipe down duck · Esc close',
    originNote:
      'Original Canvas 2D mini-runner inspired by classic offline browser games. No tracking: an optional high score is saved on your device only if you play.',
    duckLabel: 'Duck',
    jumpLabel: 'Jump',
  },
};

interface DinoCamera {
  x: number;
  y: number;
  w: number;
  h: number;
  portraitCrop: boolean;
}

function getCamera(): DinoCamera {
  const portraitNarrow = window.innerWidth <= 620 && window.innerHeight >= window.innerWidth;
  if (portraitNarrow) {
    // Chrome-style responsive horizontal crop: keeps dino & obstacles big and readable on vertical phones
    return { x: 20, y: 18, w: 396, h: 176, portraitCrop: true };
  }
  return { x: 0, y: 0, w: WORLD_W, h: WORLD_H, portraitCrop: false };
}

function readBestSafely(): number {
  try {
    const raw = localStorage.getItem(DINO_BEST_KEY);
    if (!raw) return 0;
    const n = Number(raw);
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
  } catch {
    return 0;
  }
}

function saveBestOnPlay(score: number): void {
  if (score <= 0) return;
  try {
    localStorage.setItem(DINO_BEST_KEY, String(Math.floor(score)));
  } catch {
    // Ignore storage errors in private / restricted browsing contexts
  }
}

const DAY_BG: readonly [number, number, number] = [233, 231, 228]; // #E9E7E4
const NIGHT_BG: readonly [number, number, number] = [21, 25, 37]; // #151925
const DAY_ACCENT: readonly [number, number, number] = [49, 87, 213]; // #3157D5
const NIGHT_ACCENT: readonly [number, number, number] = [195, 210, 238]; // #C3D2EE
const STARS: readonly [number, number, number][] = [
  [54, 30, 2],
  [128, 48, 2],
  [198, 24, 3],
  [282, 42, 2],
  [356, 26, 2],
  [440, 52, 2],
  [526, 30, 3],
  [598, 46, 2],
];

function mixRgb(
  a: readonly [number, number, number],
  b: readonly [number, number, number],
  t: number,
  alpha = 1,
): string {
  const r = Math.round(a[0] + (b[0] - a[0]) * t);
  const g = Math.round(a[1] + (b[1] - a[1]) * t);
  const bl = Math.round(a[2] + (b[2] - a[2]) * t);
  return alpha >= 1 ? `rgb(${r},${g},${bl})` : `rgba(${r},${g},${bl},${alpha.toFixed(3)})`;
}

function drawDinoSprite(
  ctx: CanvasRenderingContext2D,
  state: DinoState,
  fgColor: string,
  accentColor: string,
): void {
  const ducking = state.ducking && state.onGround;
  const h = ducking ? DINO_DUCK_H : DINO_H;
  const w = ducking ? DINO_W + 6 : DINO_W;

  ctx.save();
  ctx.translate(DINO_X + w * 0.5, state.y);
  ctx.scale(state.squashX, state.squashY);

  ctx.fillStyle = fgColor;

  if (ducking) {
    // Low aerodynamic body
    ctx.fillRect(-w * 0.5, -h, w - 6, h - 5);
    ctx.fillRect(w * 0.5 - 10, -h + 2, 10, 10);
  } else {
    // Tail
    ctx.fillRect(-w * 0.5, -h + 15, 7, 9);
    // Torso
    ctx.fillRect(-w * 0.5 + 5, -h + 10, 14, h - 16);
    // Neck + Head
    ctx.fillRect(-w * 0.5 + 10, -h, 16, 13);
    ctx.fillRect(-w * 0.5 + 14, -h + 3, 14, 7);
    // Tiny arm
    ctx.fillRect(-w * 0.5 + 19, -h + 16, 5, 3);
  }

  // Eye highlight
  ctx.fillStyle =
    state.phase === 'gameover'
      ? state.nightBlend > 0.5
        ? '#E88358'
        : '#B85D38'
      : accentColor;
  const eyeX = ducking ? w * 0.5 - 6 : -w * 0.5 + 19;
  const eyeY = ducking ? -h + 4 : -h + 3;
  ctx.fillRect(eyeX, eyeY, 3, 3);

  // Animated legs when running
  ctx.fillStyle = fgColor;
  if (!state.onGround) {
    ctx.fillRect(-w * 0.5 + 7, -6, 4, 6);
    ctx.fillRect(-w * 0.5 + 14, -6, 4, 6);
  } else if (state.phase === 'playing') {
    const stride = Math.sin(state.runCycle) > 0;
    ctx.fillRect(-w * 0.5 + 7, stride ? -7 : -4, 4, stride ? 7 : 4);
    ctx.fillRect(-w * 0.5 + 14, stride ? -4 : -7, 4, stride ? 4 : 7);
  } else {
    ctx.fillRect(-w * 0.5 + 7, -6, 4, 6);
    ctx.fillRect(-w * 0.5 + 14, -6, 4, 6);
  }

  ctx.restore();
}

function drawObstacle(
  ctx: CanvasRenderingContext2D,
  obs: DinoObstacle,
  distance: number,
  fgColor: string,
  accentColor: string,
): void {
  const topY = obs.y - obs.h;
  ctx.fillStyle = fgColor;

  if (obs.kind === 'flyer') {
    const wingUp = Math.floor(distance * 0.085 + obs.id) % 2 === 0;
    // Beak & head pointing left
    ctx.fillRect(obs.x, topY + 7, 7, 4);
    ctx.fillRect(obs.x + 5, topY + 5, 7, 6);
    // Streamlined body & tail
    ctx.fillRect(obs.x + 10, topY + 7, 13, 5);
    ctx.fillRect(obs.x + 23, topY + 8, 6, 3);
    // Flapping geometric wing
    if (wingUp) {
      ctx.fillRect(obs.x + 11, topY, 9, 7);
      ctx.fillRect(obs.x + 14, topY - 2, 4, 3);
    } else {
      ctx.fillRect(obs.x + 11, topY + 12, 9, 6);
    }
    // Cobalt / moonlight eye & crest accent
    ctx.fillStyle = accentColor;
    ctx.fillRect(obs.x + 6, topY + 6, 2, 2);
    return;
  }

  if (obs.kind === 'single') {
    ctx.fillRect(obs.x + 6, topY, 6, obs.h);
    ctx.fillRect(obs.x + 1, topY + 9, 5, 4);
    ctx.fillRect(obs.x + 1, topY + 5, 3, 6);
    ctx.fillRect(obs.x + 12, topY + 12, 5, 4);
    ctx.fillRect(obs.x + 14, topY + 8, 3, 6);
    ctx.fillStyle = accentColor;
    ctx.fillRect(obs.x + 6, topY, 6, 3);
  } else if (obs.kind === 'double') {
    ctx.fillRect(obs.x + 4, topY + 3, 6, obs.h - 3);
    ctx.fillRect(obs.x + 20, topY, 6, obs.h);
    ctx.fillRect(obs.x, topY + 11, 5, 4);
    ctx.fillRect(obs.x + 26, topY + 9, 5, 4);
    ctx.fillStyle = accentColor;
    ctx.fillRect(obs.x + 20, topY, 6, 3);
  } else if (obs.kind === 'triple') {
    ctx.fillRect(obs.x + 4, topY + 7, 5, obs.h - 7);
    ctx.fillRect(obs.x + 19, topY, 6, obs.h);
    ctx.fillRect(obs.x + 35, topY + 5, 5, obs.h - 5);
    ctx.fillRect(obs.x, topY + 13, 4, 4);
    ctx.fillRect(obs.x + 15, topY + 10, 4, 4);
    ctx.fillRect(obs.x + 25, topY + 12, 4, 4);
    ctx.fillRect(obs.x + 40, topY + 11, 4, 4);
    ctx.fillStyle = accentColor;
    ctx.fillRect(obs.x + 19, topY, 6, 3);
    ctx.fillRect(obs.x + 35, topY + 5, 5, 3);
  } else {
    // Tall pylon barrier
    ctx.fillRect(obs.x + 6, topY, 8, obs.h);
    ctx.fillRect(obs.x + 1, topY + 11, 5, 5);
    ctx.fillRect(obs.x + 14, topY + 14, 5, 5);
    ctx.fillStyle = accentColor;
    ctx.fillRect(obs.x + 6, topY, 8, 4);
  }
}

function drawScene(ctx: CanvasRenderingContext2D, state: DinoState, cam: DinoCamera): void {
  const n = state.nightBlend;
  const bgColor = mixRgb(DAY_BG, NIGHT_BG, n);
  const fgColor = mixRgb(NIGHT_BG, DAY_BG, n);
  const accentColor = mixRgb(DAY_ACCENT, NIGHT_ACCENT, n);

  ctx.fillStyle = bgColor;
  ctx.fillRect(cam.x, cam.y, cam.w, cam.h);

  // Night stars & geometric crescent moon fading smoothly with nightBlend
  if (n > 0.04) {
    const starOffset = (state.distance * 0.08) % WORLD_W;
    ctx.fillStyle = mixRgb(DAY_ACCENT, NIGHT_ACCENT, 1, n * 0.72);
    for (const [sx, sy, sz] of STARS) {
      const px = (sx - starOffset + WORLD_W) % WORLD_W;
      ctx.fillRect(Math.round(px), sy + (cam.portraitCrop ? 10 : 0), sz, sz);
    }

    const moonSpan = cam.w + 40;
    const moonX = Math.round(
      cam.x + (((cam.w - 48 - state.distance * 0.04) % moonSpan) + moonSpan) % moonSpan - 20,
    );
    const moonY = cam.portraitCrop ? 42 : 34;
    ctx.fillStyle = mixRgb(DAY_ACCENT, NIGHT_ACCENT, 1, n * 0.85);
    ctx.beginPath();
    ctx.arc(moonX, moonY, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = bgColor;
    ctx.beginPath();
    ctx.arc(moonX - 3.5, moonY - 2, 7.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle decorative horizontal helix dashes in background
  ctx.fillStyle = mixRgb(DAY_ACCENT, NIGHT_ACCENT, n, 0.14 + n * 0.04);
  const cloudShift = (state.distance * 0.22) % 320;
  for (let i = -1; i < 3; i++) {
    const cx = i * 320 - cloudShift + 140;
    ctx.fillRect(cx, cam.portraitCrop ? 48 : 38, 38, 3);
    ctx.fillRect(cx + 95, cam.portraitCrop ? 68 : 58, 22, 2);
  }

  // Ground line & parallax ticks
  ctx.fillStyle = fgColor;
  ctx.fillRect(cam.x, GROUND_Y, cam.w, 2);

  ctx.fillStyle = mixRgb(NIGHT_BG, DAY_BG, n, 0.26);
  const groundOffset = state.distance % 48;
  for (let gx = cam.x - groundOffset; gx < cam.x + cam.w + 48; gx += 48) {
    ctx.fillRect(Math.round(gx), GROUND_Y + 7, 10, 2);
    ctx.fillRect(Math.round(gx + 22), GROUND_Y + 12, 4, 2);
  }

  for (const obs of state.obstacles) {
    drawObstacle(ctx, obs, state.distance, fgColor, accentColor);
  }

  drawDinoSprite(ctx, state, fgColor, accentColor);
}

let dialogController: { dlg: HTMLDialogElement; prepareOpen: () => void } | null = null;
let lastTriggerEl: HTMLElement | null = null;
let currentGetLang: (() => Lang) | null = null;

export function openDinoGame(options: OpenDinoOptions): void {
  currentGetLang = options.getLang;
  lastTriggerEl =
    options.triggerEl ??
    (document.activeElement instanceof HTMLElement ? document.activeElement : null);

  if (!dialogController) {
    dialogController = createDinoDialog();
    document.body.appendChild(dialogController.dlg);
  }

  syncDialogCopy(dialogController.dlg, currentGetLang());
  dialogController.prepareOpen();
  setScrollLocked(true);

  const dlg = dialogController.dlg;
  if (!dlg.open) {
    withViewTransition(() => {
      if (!dlg.open) dlg.showModal();
    });
  }
}

function syncDialogCopy(dlg: HTMLDialogElement, lang: Lang): void {
  const c = COPY[lang];
  const titleEl = dlg.querySelector<HTMLElement>('.dino-title');
  const closeX = dlg.querySelector<HTMLButtonElement>('.dino-x');
  const scoreLbl = dlg.querySelector<HTMLElement>('.dino-score-lbl');
  const bestLbl = dlg.querySelector<HTMLElement>('.dino-best-lbl');
  const hintEl = dlg.querySelector<HTMLElement>('.dino-hint');
  const originEl = dlg.querySelector<HTMLElement>('.dino-origin');
  const duckBtn = dlg.querySelector<HTMLButtonElement>('.dino-pad-duck');
  const jumpBtn = dlg.querySelector<HTMLButtonElement>('.dino-pad-jump');
  if (titleEl) titleEl.textContent = c.title;
  if (closeX) closeX.setAttribute('aria-label', c.close);
  if (scoreLbl) scoreLbl.textContent = c.scoreLabel;
  if (bestLbl) bestLbl.textContent = c.bestLabel;
  if (hintEl) hintEl.textContent = c.hint;
  if (originEl) originEl.textContent = c.originNote;
  if (duckBtn) duckBtn.setAttribute('aria-label', c.duckLabel);
  if (jumpBtn) jumpBtn.setAttribute('aria-label', c.jumpLabel);
}

function createDinoDialog(): { dlg: HTMLDialogElement; prepareOpen: () => void } {
  const dlg = document.createElement('dialog');
  dlg.id = 'dino-dlg';
  dlg.className = 'doc-confirm dino-dlg';
  dlg.dataset.theme = 'site';
  dlg.setAttribute('aria-labelledby', 'dino-dlg-title');

  dlg.innerHTML = `
    <div class="doc-confirm-head dino-head">
      <div class="dino-head-brand">
        <svg class="dino-badge-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M11 3h8v4h-3v2h2v2h-5v3h2v3h-2v4h-2.5v-3.5H8V21H5.5v-5.5L3 13v-2.5h3v2h2.5V8H11V3Zm3.5 1.5v1.8h1.8V4.5h-1.8Z"/>
        </svg>
        <h3 id="dino-dlg-title" class="dino-title"></h3>
      </div>
      <div class="dino-head-right">
        <div class="dino-hud" aria-live="off">
          <span class="dino-stat"><span class="dino-score-lbl"></span> <strong id="dino-score-val">0000</strong></span>
          <span class="dino-stat dino-best-wrap" hidden><span class="dino-best-lbl"></span> <strong id="dino-best-val">0000</strong></span>
        </div>
        <button type="button" class="doc-confirm-x dino-x">×</button>
      </div>
    </div>
    <div class="dino-stage-wrap">
      <canvas class="dino-canvas" width="${WORLD_W}" height="${WORLD_H}" tabindex="0"></canvas>
      <div class="dino-overlay">
        <p class="dino-overlay-msg"></p>
        <button type="button" class="btn main dino-start-btn" data-start="true"></button>
      </div>
    </div>
    <div class="dino-touch-pad" aria-hidden="false">
      <button type="button" class="dino-pad-btn dino-pad-duck">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M6 9l6 6 6-6"/></svg>
      </button>
      <button type="button" class="dino-pad-btn dino-pad-jump">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M6 15l6-6 6 6"/></svg>
      </button>
    </div>
    <p class="dino-hint"></p>
    <p class="dino-origin"></p>
  `;

  const canvas = dlg.querySelector<HTMLCanvasElement>('.dino-canvas')!;
  const ctx = canvas.getContext('2d')!;
  const overlay = dlg.querySelector<HTMLElement>('.dino-overlay')!;
  const overlayMsg = dlg.querySelector<HTMLElement>('.dino-overlay-msg')!;
  const startBtn = dlg.querySelector<HTMLButtonElement>('.dino-start-btn')!;
  const scoreVal = dlg.querySelector<HTMLElement>('#dino-score-val')!;
  const bestWrap = dlg.querySelector<HTMLElement>('.dino-best-wrap')!;
  const bestVal = dlg.querySelector<HTMLElement>('#dino-best-val')!;
  const closeX = dlg.querySelector<HTMLButtonElement>('.dino-x')!;
  const duckBtn = dlg.querySelector<HTMLButtonElement>('.dino-pad-duck')!;
  const jumpBtn = dlg.querySelector<HTMLButtonElement>('.dino-pad-jump')!;

  let state = createDinoState(readBestSafely());
  let cam = getCamera();
  let rafId = 0;
  let lastTime = 0;
  let jumpHeld = false;
  let duckHeld = false;
  let jumpQueued = false;
  let tapHoldTimer = 0;
  let bestSavedThisRun = false;
  let listenersAttached = false;
  let previousBodyState: string | undefined;

  const configureHiDpiCanvas = () => {
    cam = getCamera();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cam.w * dpr);
    canvas.height = Math.round(cam.h * dpr);
    canvas.style.aspectRatio = `${cam.w} / ${cam.h}`;
    ctx.setTransform(dpr, 0, 0, dpr, -cam.x * dpr, -cam.y * dpr);
  };

  const syncHud = () => {
    const lang = currentGetLang?.() ?? 'it';
    const c = COPY[lang];
    scoreVal.textContent = String(state.score).padStart(4, '0');
    if (state.best > 0) {
      bestWrap.hidden = false;
      bestVal.textContent = String(state.best).padStart(4, '0');
    } else {
      bestWrap.hidden = true;
    }

    document.body.dataset.dinoState = state.phase;

    if (state.phase === 'idle') {
      overlay.hidden = false;
      overlayMsg.textContent = c.startPrompt;
      startBtn.textContent = c.startBtn;
    } else if (state.phase === 'gameover') {
      overlay.hidden = false;
      overlayMsg.textContent = c.overTitle;
      startBtn.textContent = c.retryBtn;
    } else {
      overlay.hidden = true;
    }
  };

  const stopLoop = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    jumpHeld = false;
    duckHeld = false;
    jumpQueued = false;
    tapHoldTimer = 0;
  };

  const beginRun = () => {
    state = startDinoRun(state);
    bestSavedThisRun = false;
    jumpQueued = false;
    tapHoldTimer = 0;
    lastTime = performance.now();
    syncHud();
    startBtn.blur();
    canvas.focus({ preventScroll: true });
    if (!rafId) {
      rafId = requestAnimationFrame(tick);
    }
  };

  const tick = (now: number) => {
    if (!dlg.open) {
      rafId = 0;
      return;
    }

    const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
    lastTime = now;

    if (state.phase === 'playing') {
      const prevScore = state.score;
      const effectiveJumpHeld = jumpHeld || tapHoldTimer > 0;
      if (tapHoldTimer > 0) {
        tapHoldTimer = Math.max(0, tapHoldTimer - dt);
      }

      state = stepDinoState(state, dt, {
        jumpPressed: jumpQueued,
        jumpHeld: effectiveJumpHeld,
        duckHeld,
      });
      jumpQueued = false;

      if (state.score !== prevScore) {
        scoreVal.textContent = String(state.score).padStart(4, '0');
      }

      if (state.phase === 'gameover') {
        if (!bestSavedThisRun && state.hasPlayed && state.score > 0 && state.score >= state.best) {
          saveBestOnPlay(state.best);
          bestSavedThisRun = true;
        }
        syncHud();
      }
    }

    drawScene(ctx, state, cam);

    if (state.phase === 'playing') {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = 0;
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (!dlg.open) return;

    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
      e.preventDefault();
      if (state.phase !== 'playing') {
        beginRun();
        jumpQueued = true;
        jumpHeld = true;
        return;
      }
      if (!e.repeat) {
        jumpQueued = true;
      }
      jumpHeld = true;
    } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
      e.preventDefault();
      duckHeld = true;
      tapHoldTimer = 0;
    } else if (e.code === 'Enter' && state.phase !== 'playing') {
      e.preventDefault();
      beginRun();
    }
  };

  const handleKeyUp = (e: KeyboardEvent) => {
    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
      jumpHeld = false;
    } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
      duckHeld = false;
    }
  };

  const handleBlur = () => {
    jumpHeld = false;
    duckHeld = false;
    jumpQueued = false;
    tapHoldTimer = 0;
  };

  const handleResize = () => {
    if (!dlg.open) return;
    configureHiDpiCanvas();
    drawScene(ctx, state, cam);
  };

  // Touch swipe state: prevents accidental jump before swipe-down duck!
  let touchPointerId: number | null = null;
  let touchStartY = 0;
  let touchGesture: 'pending' | 'duck' | 'jump' = 'pending';

  const handleCanvasPointerDown = (e: PointerEvent) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    if (e.pointerType === 'touch') {
      if (state.phase !== 'playing') {
        beginRun();
        return;
      }
      touchPointerId = e.pointerId;
      touchStartY = e.clientY;
      touchGesture = 'pending';
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture issues on synthetic pointers
      }
      return;
    }

    // Mouse / pen click jumps immediately
    if (state.phase !== 'playing') {
      beginRun();
      jumpQueued = true;
      jumpHeld = true;
      return;
    }
    jumpQueued = true;
    jumpHeld = true;
  };

  const handleCanvasPointerMove = (e: PointerEvent) => {
    if (touchPointerId !== e.pointerId || touchGesture !== 'pending') return;
    const dy = e.clientY - touchStartY;
    if (dy >= 16) {
      touchGesture = 'duck';
      jumpHeld = false;
      tapHoldTimer = 0;
      duckHeld = true;
    } else if (dy <= -14) {
      touchGesture = 'jump';
      jumpQueued = true;
      jumpHeld = true;
    }
  };

  const handleCanvasPointerUp = (e: PointerEvent) => {
    if (touchPointerId === e.pointerId) {
      if (touchGesture === 'pending' && state.phase === 'playing') {
        // Crisp short tap jump with brief hold so arc isn't prematurely cut
        jumpQueued = true;
        tapHoldTimer = 0.16;
      } else if (touchGesture === 'duck') {
        duckHeld = false;
      } else if (touchGesture === 'jump') {
        jumpHeld = false;
      }
      touchPointerId = null;
      touchGesture = 'pending';
      return;
    }
    jumpHeld = false;
  };

  const handlePadJumpDown = (e: PointerEvent) => {
    e.preventDefault();
    if (state.phase !== 'playing') {
      beginRun();
      return;
    }
    jumpQueued = true;
    jumpHeld = true;
    tapHoldTimer = 0;
    try {
      jumpBtn.setPointerCapture(e.pointerId);
    } catch {
      // Ignore capture issues
    }
  };

  const handlePadJumpUp = () => {
    jumpHeld = false;
  };

  const handlePadDuckDown = (e: PointerEvent) => {
    e.preventDefault();
    if (state.phase !== 'playing') return;
    jumpHeld = false;
    tapHoldTimer = 0;
    duckHeld = true;
    try {
      duckBtn.setPointerCapture(e.pointerId);
    } catch {
      // Ignore capture issues
    }
  };

  const handlePadDuckUp = () => {
    duckHeld = false;
  };

  const closeModal = () => {
    if (dlg.open) {
      withViewTransition(() => {
        if (dlg.open) dlg.close();
      });
    }
  };

  startBtn.addEventListener('click', beginRun);
  closeX.addEventListener('click', closeModal);
  canvas.addEventListener('pointerdown', handleCanvasPointerDown);
  canvas.addEventListener('pointermove', handleCanvasPointerMove);
  canvas.addEventListener('pointerup', handleCanvasPointerUp);
  canvas.addEventListener('pointercancel', handleCanvasPointerUp);

  jumpBtn.addEventListener('pointerdown', handlePadJumpDown);
  jumpBtn.addEventListener('pointerup', handlePadJumpUp);
  jumpBtn.addEventListener('pointercancel', handlePadJumpUp);
  duckBtn.addEventListener('pointerdown', handlePadDuckDown);
  duckBtn.addEventListener('pointerup', handlePadDuckUp);
  duckBtn.addEventListener('pointercancel', handlePadDuckUp);

  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) closeModal();
  });

  const prepareOpen = () => {
    previousBodyState = document.body.dataset.dinoState;
    state = createDinoState(readBestSafely());
    configureHiDpiCanvas();
    syncHud();
    drawScene(ctx, state, cam);
    if (!listenersAttached) {
      listenersAttached = true;
      window.addEventListener('keydown', handleKeyDown);
      window.addEventListener('keyup', handleKeyUp);
      window.addEventListener('blur', handleBlur);
      window.addEventListener('resize', handleResize);
    }
  };

  dlg.addEventListener('close', () => {
    stopLoop();
    if (listenersAttached) {
      listenersAttached = false;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('resize', handleResize);
    }
    if (previousBodyState === undefined) {
      delete document.body.dataset.dinoState;
    } else {
      document.body.dataset.dinoState = previousBodyState;
    }
    setScrollLocked(false);
    lastTriggerEl?.focus();
    lastTriggerEl = null;
  });

  return { dlg, prepareOpen };
}
