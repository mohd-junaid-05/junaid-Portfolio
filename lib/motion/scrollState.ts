import { MARQUEE_CONFIG } from './config';

export interface ScrollStateSnapshot {
  y: number;
  prevY: number;
  /** 1 = scrolling down, -1 = scrolling up, 0 = idle */
  direction: 1 | -1 | 0;
  /** Instantaneous signed scroll velocity in px/sec */
  velocity: number;
  /** Smoothed, clamped signed scroll velocity in px/sec */
  smoothedVelocity: number;
  /** True when smoothedVelocity is near zero */
  isIdle: boolean;
}

const state: ScrollStateSnapshot = {
  y: 0,
  prevY: 0,
  direction: 0,
  velocity: 0,
  smoothedVelocity: 0,
  isIdle: true,
};

const IDLE_THRESHOLD_PX_PER_SEC = 4;

/**
 * Updates the shared scroll velocity state once per frame from the single
 * `gsap.ticker` loop. Never triggers React re-renders.
 */
export function updateScrollState(currentY: number, dtSeconds: number): ScrollStateSnapshot {
  const safeDt = Math.max(0.001, Math.min(dtSeconds, 0.1));
  const deltaY = currentY - state.y;

  state.prevY = state.y;
  state.y = currentY;

  const rawVel = deltaY / safeDt;
  const clampedVel = Math.max(
    -MARQUEE_CONFIG.maxScrollVelocityPx,
    Math.min(MARQUEE_CONFIG.maxScrollVelocityPx, rawVel)
  );
  state.velocity = clampedVel;

  if (Math.abs(deltaY) > 0.25) {
    state.direction = deltaY > 0 ? 1 : -1;
    // Frame-rate independent exponential smoothing toward current scroll velocity
    const alpha = 1 - Math.exp(-12 * safeDt);
    state.smoothedVelocity += (clampedVel - state.smoothedVelocity) * alpha;
  } else {
    // Smoothly decay toward zero when scrolling stops
    const decay = Math.exp(-MARQUEE_CONFIG.idleDecayPerSec * safeDt);
    state.smoothedVelocity *= decay;
    if (Math.abs(state.smoothedVelocity) < IDLE_THRESHOLD_PX_PER_SEC) {
      state.smoothedVelocity = 0;
      state.direction = 0;
    }
  }

  state.isIdle = Math.abs(state.smoothedVelocity) < IDLE_THRESHOLD_PX_PER_SEC;
  return state;
}

export function getScrollState(): Readonly<ScrollStateSnapshot> {
  return state;
}

export function resetScrollState(y = 0): void {
  state.y = y;
  state.prevY = y;
  state.direction = 0;
  state.velocity = 0;
  state.smoothedVelocity = 0;
  state.isIdle = true;
}

export type FrameListener = (dtSeconds: number, scroll: Readonly<ScrollStateSnapshot>) => void;

const frameListeners = new Set<FrameListener>();

/**
 * Registers a frame callback driven by MotionProvider's single `gsap.ticker` loop.
 */
export function subscribeScrollFrame(listener: FrameListener): () => void {
  frameListeners.add(listener);
  return () => {
    frameListeners.delete(listener);
  };
}

export function tickScrollFrame(currentY: number, dtSeconds: number): void {
  const snapshot = updateScrollState(currentY, dtSeconds);
  const safeDt = Math.max(0.001, Math.min(dtSeconds, 0.05));
  for (const listener of frameListeners) {
    listener(safeDt, snapshot);
  }
}
