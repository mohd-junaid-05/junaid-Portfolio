export interface CameraKeyframe {
  progress: number;
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
}

/**
 * 6-act cinematic camera choreography:
 * - Act 01 (0.00): Low diagonal entrance emphasizing piece silhouettes
 * - Act 02 (0.20): Elevated strategic three-quarter view
 * - Act 03 (0.42): Controlled orbit across the bishop/knight diagonal
 * - Act 04 (0.64): Closer tactical framing on e5 / f3 / h5 tension
 * - Act 05 (0.84): Decisive angle framing e7 / f7 / d5 checkmate
 * - Act 06 (1.00): Smooth pullback preparing transition to Capabilities
 */
const DESKTOP_KEYFRAMES: readonly CameraKeyframe[] = [
  { progress: 0.0, position: [6.4, 2.9, 9.2], target: [-0.85, 0.45, 0.15], fov: 38 },
  { progress: 0.14, position: [5.4, 6.0, 8.6], target: [-0.85, 0.3, 0.0], fov: 38 },
  { progress: 0.34, position: [-3.2, 7.0, 8.4], target: [-0.6, 0.25, -0.2], fov: 37 },
  { progress: 0.56, position: [-4.6, 5.8, 6.8], target: [-0.4, 0.35, -0.5], fov: 36 },
  { progress: 0.78, position: [2.8, 5.4, 6.8], target: [-0.55, 0.35, -0.8], fov: 36 },
  { progress: 0.9, position: [3.2, 5.8, 7.4], target: [-0.65, 0.3, -0.7], fov: 37 },
  { progress: 1.0, position: [5.6, 7.6, 10.2], target: [-0.75, 0.2, -0.2], fov: 39 },
];

export interface CameraPose {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function evaluateCameraPose(progress: number, isCompactViewport: boolean): CameraPose {
  const p = Math.min(1, Math.max(0, progress));

  let a = DESKTOP_KEYFRAMES[0];
  let b = DESKTOP_KEYFRAMES[DESKTOP_KEYFRAMES.length - 1];

  for (let i = 0; i < DESKTOP_KEYFRAMES.length - 1; i++) {
    if (p >= DESKTOP_KEYFRAMES[i].progress && p <= DESKTOP_KEYFRAMES[i + 1].progress) {
      a = DESKTOP_KEYFRAMES[i];
      b = DESKTOP_KEYFRAMES[i + 1];
      break;
    }
  }

  const span = Math.max(0.0001, b.progress - a.progress);
  const t = smoothstep((p - a.progress) / span);

  // Pull camera slightly further back on narrow viewports so the full 8x8 board stays legible
  const distScale = isCompactViewport ? 1.32 : 1.0;

  return {
    position: [
      lerp(a.position[0], b.position[0], t) * distScale,
      lerp(a.position[1], b.position[1], t) * (isCompactViewport ? 1.18 : 1.0),
      lerp(a.position[2], b.position[2], t) * distScale,
    ],
    target: [
      lerp(a.target[0], b.target[0], t),
      lerp(a.target[1], b.target[1], t),
      lerp(a.target[2], b.target[2], t),
    ],
    fov: lerp(a.fov, b.fov, t) + (isCompactViewport ? 4 : 0),
  };
}
