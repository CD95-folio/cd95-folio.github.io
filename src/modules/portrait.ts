import { Mesh, Program, Renderer, Texture, Triangle } from 'ogl';
import { getDeviceProfile } from './deviceProfile';
import { prefersReducedMotion } from './transitions';

const REST_X = 0.5;
const REST_Y = 0.65;

const VERTEX_SHADER = `
attribute vec2 uv;
attribute vec2 position;
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;

uniform sampler2D tMap;
uniform vec2 uPointer;
uniform float uBlur;
uniform float uProgress;
uniform float uAspect;
varying vec2 vUv;

vec4 samplePremult(vec2 uv) {
  vec2 clamped = clamp(uv, 0.001, 0.999);
  vec4 tex = texture2D(tMap, clamped);
  float edgeMask = smoothstep(0.0, 0.016, uv.x) * smoothstep(1.0, 0.984, uv.x) *
                   smoothstep(0.0, 0.016, uv.y) * smoothstep(1.0, 0.984, uv.y);
  float a = tex.a * edgeMask;
  return vec4(tex.rgb * a, a);
}

void main() {
  // Smooth border damping so interactive 3D parallax never tears portrait borders
  float edgeFade = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x) *
                   smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.84, vUv.y);

  // Spherical head/torso relief weight: upper center projects forward, lower torso anchors softly
  float dxCenter = vUv.x - 0.5;
  float dyHead = vUv.y - 0.58;
  float radialRelief = exp(-(dxCenter * dxCenter * 5.0 + dyHead * dyHead * 3.5));
  float verticalWeight = mix(0.2, 1.18, smoothstep(0.06, 0.84, vUv.y));
  float depthLayer = mix(0.45, 1.35, radialRelief * verticalWeight);

  vec2 pointerDelta = vec2(uPointer.x - 0.5, uPointer.y - 0.65);
  vec2 baseUv = vUv - pointerDelta * 0.007 * edgeFade * depthLayer;

  // Halo-free premultiplied 9-tap blur driven by entry & scroll
  vec4 acc = samplePremult(baseUv) * 0.24;
  float radius = uBlur * 0.008;
  if (radius > 0.0002) {
    vec2 o1 = vec2(radius, 0.0);
    vec2 o2 = vec2(0.0, radius);
    vec2 o3 = vec2(radius * 0.707, radius * 0.707);
    vec2 o4 = vec2(radius * 0.707, -radius * 0.707);

    acc += samplePremult(baseUv + o1) * 0.11;
    acc += samplePremult(baseUv - o1) * 0.11;
    acc += samplePremult(baseUv + o2) * 0.11;
    acc += samplePremult(baseUv - o2) * 0.11;
    acc += samplePremult(baseUv + o3) * 0.08;
    acc += samplePremult(baseUv - o3) * 0.08;
    acc += samplePremult(baseUv + o4) * 0.08;
    acc += samplePremult(baseUv - o4) * 0.08;
  } else {
    acc = samplePremult(baseUv);
  }

  float alpha = clamp(acc.a, 0.0, 1.0);
  if (alpha < 0.003) {
    gl_FragColor = vec4(0.0);
    return;
  }

  vec3 color = acc.rgb / max(alpha, 0.0001);

  // Studio contour lighting: near-neutral inside, crisp sculpted light along the outer edge
  float aLeft = samplePremult(baseUv - vec2(0.014, 0.0)).a;
  float aRight = samplePremult(baseUv + vec2(0.014, 0.0)).a;
  float aUp = samplePremult(baseUv + vec2(0.0, 0.014)).a;
  vec2 rimNormal = vec2(aLeft - aRight, -aUp + alpha);
  float rimDir = clamp(dot(normalize(rimNormal + 0.0001), normalize(pointerDelta + vec2(0.001, 0.35))), 0.0, 1.0);
  float silhouetteBand = (1.0 - smoothstep(0.28, 0.98, alpha)) * smoothstep(0.05, 0.6, alpha);

  vec2 delta = (vUv - uPointer) * vec2(uAspect, 1.0);
  float dist = length(delta);
  float centerMask = 1.0 - radialRelief * 0.72;
  float keyLight = exp(-dist * dist * 4.0) * 0.028 * centerMask;
  float coolRim = silhouetteBand * (0.22 + 0.36 * rimDir);

  vec3 lit = color * (1.0 + keyLight)
    + vec3(0.92, 0.91, 0.89) * (keyLight * 0.08)
    + vec3(0.84, 0.88, 0.96) * coolRim;

  float fadeIn = mix(0.6, 1.0, uProgress);
  gl_FragColor = vec4(lit * alpha * fadeIn, alpha * fadeIn);
}
`;

export interface PortraitController {
  ready: Promise<void>;
  startEntry: () => void;
  setScrollBlur: (blurAmount: number, scaleAmount: number) => void;
  destroy: () => void;
}

export function initPortraitWebGL(
  stage: HTMLElement,
  fallbackImg: HTMLImageElement,
): PortraitController {
  const noop: PortraitController = {
    ready: Promise.resolve(),
    startEntry: () => {},
    setScrollBlur: () => {},
    destroy: () => {},
  };

  if (prefersReducedMotion()) {
    return noop;
  }

  const titleSpans = Array.from(stage.querySelectorAll<HTMLElement>('h1 span'));

  let activeLayer: HTMLElement = fallbackImg;
  const targetPointer = { x: REST_X, y: REST_Y };
  const currentPointer = { x: REST_X, y: REST_Y };
  let scrollBlur = 0;
  let scrollScale = 1;
  let rafId = 0;
  let destroyed = false;
  let isVisible = true;

  const applyLayerTransform = (px: number, py: number) => {
    const dx = px - REST_X;
    const dy = py - REST_Y;

    // Barely perceptible, restrained 3D parallax driven strictly by pointer/touch & scroll
    const tiltY = dx * 1.2;
    const tiltX = -dy * 0.8;
    const shiftX = dx * 2.5;
    const shiftY = dy * 1.5;
    activeLayer.style.transform = `perspective(1000px) translate3d(${shiftX.toFixed(2)}px, ${shiftY.toFixed(2)}px, 0) rotateY(${tiltY.toFixed(2)}deg) rotateX(${tiltX.toFixed(2)}deg) scale(${scrollScale.toFixed(4)})`;

    titleSpans.forEach((span, idx) => {
      const layerBoost = idx === 0 ? 1 : 1.12;
      const hShiftX = -dx * 3.0 * layerBoost;
      const hShiftY = -dy * 1.8 * layerBoost;
      span.style.transform = `perspective(900px) translate3d(${hShiftX.toFixed(2)}px, ${hShiftY.toFixed(2)}px, 0) rotateY(${(-dx * 0.8).toFixed(2)}deg) rotateX(${(dy * 0.5).toFixed(2)}deg)`;
    });
  };

  let renderer: Renderer | null = null;
  const deviceProfile = getDeviceProfile();
  try {
    renderer = new Renderer({
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
      dpr: deviceProfile.webglDpr,
    });
  } catch {
    renderer = null;
  }

  const gl = renderer?.gl;
  if (!renderer || !gl) {
    return noop;
  }

  const canvas = gl.canvas as HTMLCanvasElement;
  canvas.className = 'me me-gl';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.transformOrigin = '50% 100%';
  activeLayer = canvas;

  const texture = new Texture(gl, {
    generateMipmaps: false,
    minFilter: gl.LINEAR,
    magFilter: gl.LINEAR,
    wrapS: gl.CLAMP_TO_EDGE,
    wrapT: gl.CLAMP_TO_EDGE,
    premultiplyAlpha: false,
  });

  const program = new Program(gl, {
    vertex: VERTEX_SHADER,
    fragment: FRAGMENT_SHADER,
    transparent: true,
    uniforms: {
      tMap: { value: texture },
      uPointer: { value: [REST_X, REST_Y] },
      uBlur: { value: 1.0 },
      uProgress: { value: 0.0 },
      uAspect: { value: 1.0 },
    },
  });

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const geometry = new Triangle(gl);
  const mesh = new Mesh(gl, { geometry, program });

  let imageReady = false;
  let entryStarted = false;
  let entryStart = 0;
  let resolveReady!: () => void;
  const ready = new Promise<void>((resolve) => {
    resolveReady = resolve;
  });

  const resize = () => {
    if (destroyed) return;
    const rect = fallbackImg.getBoundingClientRect();
    const size = Math.max(1, Math.round(rect.height || rect.width || 512));
    renderer.setSize(size, size);
    canvas.style.width = '';
    canvas.style.height = '';
    program.uniforms.uAspect.value = 1.0;
  };

  let lastGlowX = '';
  let lastGlowY = '';

  const renderFrame = (now: number) => {
    rafId = 0;
    if (destroyed || !isVisible || !imageReady) return;

    let elapsed = 0;
    if (entryStarted) {
      if (entryStart === 0) entryStart = now;
      elapsed = Math.min(1, (now - entryStart) / 900);
    }
    const easedEntry = 1 - Math.pow(1 - elapsed, 3);

    const dx = targetPointer.x - currentPointer.x;
    const dy = targetPointer.y - currentPointer.y;
    const pointerSettled = Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001;

    if (pointerSettled) {
      currentPointer.x = targetPointer.x;
      currentPointer.y = targetPointer.y;
    } else {
      currentPointer.x += dx * 0.14;
      currentPointer.y += dy * 0.14;
    }

    applyLayerTransform(currentPointer.x, currentPointer.y);

    program.uniforms.uPointer.value = [currentPointer.x, currentPointer.y];
    program.uniforms.uProgress.value = easedEntry;

    const nextGlowX = `${(currentPointer.x * 100).toFixed(2)}%`;
    const nextGlowY = `${((1 - currentPointer.y) * 100).toFixed(2)}%`;
    if (nextGlowX !== lastGlowX) {
      lastGlowX = nextGlowX;
      stage.style.setProperty('--x', nextGlowX);
    }
    if (nextGlowY !== lastGlowY) {
      lastGlowY = nextGlowY;
      stage.style.setProperty('--y', nextGlowY);
    }

    const entryBlur = (1 - easedEntry) * 1.4;
    program.uniforms.uBlur.value = Math.max(entryBlur, scrollBlur);

    renderer.render({ scene: mesh });

    // Stop loop cleanly once entry focus and pointer motion settle
    if (entryStarted && (elapsed < 1 || !pointerSettled)) {
      rafId = requestAnimationFrame(renderFrame);
    } else if (!pointerSettled) {
      rafId = requestAnimationFrame(renderFrame);
    }
  };

  const scheduleRender = () => {
    if (!destroyed && isVisible && imageReady && !rafId) {
      rafId = requestAnimationFrame(renderFrame);
    }
  };

  const updatePointerFromClient = (clientX: number, clientY: number) => {
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    targetPointer.x = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    targetPointer.y = Math.min(1, Math.max(0, 1 - (clientY - rect.top) / rect.height));
    scheduleRender();
  };

  const onPointerMove = (e: PointerEvent) => {
    updatePointerFromClient(e.clientX, e.clientY);
  };

  const onTouchMove = (e: TouchEvent) => {
    const t = e.touches[0];
    if (t) updatePointerFromClient(t.clientX, t.clientY);
  };

  const onPointerLeave = () => {
    targetPointer.x = REST_X;
    targetPointer.y = REST_Y;
    scheduleRender();
  };

  stage.addEventListener('pointermove', onPointerMove, { passive: true });
  stage.addEventListener('touchmove', onTouchMove, { passive: true });
  stage.addEventListener('pointerleave', onPointerLeave, { passive: true });

  const ro = new ResizeObserver(() => {
    resize();
    scheduleRender();
  });

  const io = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      isVisible = Boolean(entry?.isIntersecting);
      if (isVisible) {
        scheduleRender();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
    { threshold: 0.01 },
  );

  const activateCanvas = async () => {
    if (destroyed || imageReady) return;
    if (typeof fallbackImg.decode === 'function') {
      await fallbackImg.decode().catch(() => {});
    }
    if (destroyed || imageReady) return;

    texture.image = fallbackImg;
    imageReady = true;
    fallbackImg.insertAdjacentElement('afterend', canvas);
    resize();

    // Silent warm-up draw: compiles GLSL program and uploads 1024x1024 texture before reveal frame 1
    program.uniforms.uProgress.value = 0.0;
    program.uniforms.uBlur.value = 1.4;
    applyLayerTransform(currentPointer.x, currentPointer.y);
    renderer.render({ scene: mesh });

    ro.observe(fallbackImg);
    ro.observe(stage);
    io.observe(stage);
    stage.classList.add('webgl-ready');
    resolveReady();
    if (entryStarted) {
      scheduleRender();
    }
  };

  if (fallbackImg.complete && fallbackImg.naturalWidth > 0) {
    void activateCanvas();
  } else {
    fallbackImg.addEventListener(
      'load',
      () => {
        void activateCanvas();
      },
      { once: true },
    );
    fallbackImg.addEventListener('error', () => resolveReady(), { once: true });
  }

  return {
    ready,
    startEntry() {
      if (destroyed || entryStarted) return;
      entryStarted = true;
      entryStart = 0;
      scheduleRender();
    },
    setScrollBlur(blurAmount: number, scaleAmount: number) {
      scrollBlur = Math.max(0, blurAmount);
      scrollScale = Math.max(1, scaleAmount);
      applyLayerTransform(currentPointer.x, currentPointer.y);
      scheduleRender();
    },
    destroy() {
      destroyed = true;
      resolveReady();
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('touchmove', onTouchMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
      titleSpans.forEach((span) => {
        span.style.transform = '';
      });
      canvas.remove();
      stage.classList.remove('webgl-ready');
    },
  };
}
