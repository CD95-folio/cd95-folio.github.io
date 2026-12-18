export interface PathLut {
  readonly steps: number;
  readonly xs: Float32Array;
  readonly ys: Float32Array;
}

export interface PathPoint {
  x: number;
  y: number;
}

/**
 * Pre-samples an SVG path once at initialization into a flat Float32Array LUT
 * so live scroll updates avoid synchronous SVG DOM geometry queries.
 */
export function buildPathLut(
  sampleAtLength: (distance: number) => PathPoint,
  totalLength: number,
  steps = 256,
): PathLut {
  const safeSteps = Math.max(2, Math.floor(steps));
  const xs = new Float32Array(safeSteps + 1);
  const ys = new Float32Array(safeSteps + 1);

  for (let i = 0; i <= safeSteps; i++) {
    const pt = sampleAtLength((i / safeSteps) * totalLength);
    xs[i] = pt.x;
    ys[i] = pt.y;
  }

  return { steps: safeSteps, xs, ys };
}

export function samplePathLut(lut: PathLut, progress: number): PathPoint {
  const clamped = progress <= 0 ? 0 : progress >= 1 ? 1 : progress;
  const exact = clamped * lut.steps;
  const idx = Math.min(lut.steps - 1, Math.floor(exact));
  const frac = exact - idx;

  return {
    x: lut.xs[idx] + (lut.xs[idx + 1] - lut.xs[idx]) * frac,
    y: lut.ys[idx] + (lut.ys[idx + 1] - lut.ys[idx]) * frac,
  };
}
