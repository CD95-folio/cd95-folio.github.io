import { Mesh, Program, Renderer, Texture, Triangle } from 'ogl';
import { prefersReducedMotion } from './transitions';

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
  float edgeMask = smoothstep(0.0, 0.015, uv.x) * smoothstep(1.0, 0.985, uv.x) *
                   smoothstep(0.0, 0.015, uv.y) * smoothstep(1.0, 0.985, uv.y);
  float a = tex.a * edgeMask;
  return vec4(tex.rgb * a, a);
}

void main() {
  // Smooth border damping so parallax never clips portrait edges
  float edgeFade = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x) *
                   smoothstep(0.0, 0.12, vUv.y) * smoothstep(1.0, 0.86, vUv.y);

  // Modest 2.5D portrait depth weight: upper head/shoulders respond slightly more than lower base
  float centerWeight = 1.0 - smoothstep(0.0, 0.55, abs(vUv.x - 0.5));
  float verticalDepth = mix(0.25, 1.0, smoothstep(0.08, 0.85, vUv.y));
  float depthLayer = mix(0.55, 1.15, centerWeight * verticalDepth);

  vec2 pointerDelta = (uPointer - 0.5);
  vec2 baseUv = vUv - pointerDelta * 0.016 * edgeFade * depthLayer;

  // Halo-free premultiplied 9-tap blur driven by uBlur
  vec4 acc = samplePremult(baseUv) * 0.24;
  float radius = uBlur * 0.0075;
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

  // Analytic silhouette soft rim & directional studio key light
  float aLeft = samplePremult(baseUv - vec2(0.012, 0.0)).a;
  float aRight = samplePremult(baseUv + vec2(0.012, 0.0)).a;
  float aUp = samplePremult(baseUv + vec2(0.0, 0.012)).a;
  vec2 rimNormal = vec2(aLeft - aRight, -aUp + alpha);
  float rimDir = clamp(dot(normalize(rimNormal + 0.0001), normalize(pointerDelta + vec2(0.001, 0.35))), 0.0, 1.0);
  float silhouetteBand = (1.0 - smoothstep(0.38, 0.96, alpha)) * smoothstep(0.08, 0.55, alpha);

  vec2 delta = (vUv - uPointer) * vec2(uAspect, 1.0);
  float dist = length(delta);
  float keyLight = exp(-dist * dist * 3.8) * 0.095 * depthLayer;
  float coolRim = silhouetteBand * rimDir * 0.14;

  vec3 lit = color * (1.0 + keyLight) + vec3(0.91, 0.91, 0.89) * (keyLight * 0.12) + vec3(0.76, 0.82, 0.93) * coolRim;
  float fadeIn = mix(0.65, 1.0, uProgress);
  gl_FragColor = vec4(lit * alpha * fadeIn, alpha * fadeIn);
}
`;

export interface PortraitController {
  setScrollBlur: (blurAmount: number, scaleAmount: number) => void;
  destroy: () => void;
}

export function initPortraitWebGL(
  stage: HTMLElement,
  fallbackImg: HTMLImageElement,
): PortraitController {
  const noop: PortraitController = {
    setScrollBlur: () => {},
    destroy: () => {},
  };

  if (prefersReducedMotion()) {
    return noop;
  }

  let renderer: Renderer;
  try {
    renderer = new Renderer({
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
      dpr: Math.min(window.devicePixelRatio || 1, 2),
    });
  } catch {
    return noop;
  }

  const gl = renderer.gl;
  if (!gl) {
    return noop;
  }

  const canvas = gl.canvas as HTMLCanvasElement;
  canvas.className = 'me me-gl';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.transformOrigin = '50% 100%';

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
      uPointer: { value: [0.5, 0.65] },
      uBlur: { value: 1.0 },
      uProgress: { value: 0.0 },
      uAspect: { value: 1.0 },
    },
  });

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const geometry = new Triangle(gl);
  const mesh = new Mesh(gl, { geometry, program });

  let rafId = 0;
  let destroyed = false;
  let isVisible = true;
  let imageReady = false;
  let entryStart = 0;

  const targetPointer = { x: 0.5, y: 0.65 };
  const currentPointer = { x: 0.5, y: 0.65 };
  let scrollBlur = 0;
  let scrollScale = 1;

  const resize = () => {
    if (destroyed) return;
    // Measure fallbackImg so CSS aspect-ratio: 1 & height: 64%/66% always govern without squashing
    const rect = fallbackImg.getBoundingClientRect();
    const size = Math.max(1, Math.round(rect.height || rect.width || 512));
    renderer.setSize(size, size);
    // Clear OGL inline CSS pixel dimensions so CSS rules keep exact 1:1 proportions across resizes
    canvas.style.width = '';
    canvas.style.height = '';
    program.uniforms.uAspect.value = 1.0;
  };

  const renderFrame = (now: number) => {
    rafId = 0;
    if (destroyed || !isVisible || !imageReady) return;

    if (entryStart === 0) entryStart = now;
    const elapsed = Math.min(1, (now - entryStart) / 950);
    const easedEntry = 1 - Math.pow(1 - elapsed, 3);

    currentPointer.x += (targetPointer.x - currentPointer.x) * 0.08;
    currentPointer.y += (targetPointer.y - currentPointer.y) * 0.08;

    program.uniforms.uPointer.value = [currentPointer.x, currentPointer.y];
    program.uniforms.uProgress.value = easedEntry;

    const entryBlur = (1 - easedEntry) * 1.25;
    program.uniforms.uBlur.value = Math.max(entryBlur, scrollBlur);

    renderer.render({ scene: mesh });

    const settled =
      elapsed >= 1 &&
      Math.abs(targetPointer.x - currentPointer.x) < 0.001 &&
      Math.abs(targetPointer.y - currentPointer.y) < 0.001;

    if (!settled) {
      rafId = requestAnimationFrame(renderFrame);
    }
  };

  const scheduleRender = () => {
    if (!destroyed && isVisible && imageReady && !rafId) {
      rafId = requestAnimationFrame(renderFrame);
    }
  };

  const onPointerMove = (e: PointerEvent) => {
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, 1 - (e.clientY - rect.top) / rect.height));
    targetPointer.x = nx;
    targetPointer.y = ny;
    stage.style.setProperty('--x', `${(nx * 100).toFixed(2)}%`);
    stage.style.setProperty('--y', `${((1 - ny) * 100).toFixed(2)}%`);
    scheduleRender();
  };

  const onPointerLeave = () => {
    targetPointer.x = 0.5;
    targetPointer.y = 0.65;
    scheduleRender();
  };

  stage.addEventListener('pointermove', onPointerMove, { passive: true });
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

  const activateCanvas = () => {
    if (destroyed || imageReady) return;
    texture.image = fallbackImg;
    imageReady = true;
    fallbackImg.insertAdjacentElement('afterend', canvas);
    resize();
    ro.observe(fallbackImg);
    ro.observe(stage);
    io.observe(stage);
    stage.classList.add('webgl-ready');
    scheduleRender();
  };

  if (fallbackImg.complete && fallbackImg.naturalWidth > 0) {
    activateCanvas();
  } else {
    fallbackImg.addEventListener('load', activateCanvas, { once: true });
  }

  return {
    setScrollBlur(blurAmount: number, scaleAmount: number) {
      scrollBlur = Math.max(0, blurAmount);
      scrollScale = Math.max(1, scaleAmount);
      canvas.style.transform = `scale(${scrollScale.toFixed(4)})`;
      scheduleRender();
    },
    destroy() {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
      canvas.remove();
      stage.classList.remove('webgl-ready');
    },
  };
}
