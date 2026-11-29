/**
 * Motion tokens, intensity levels, and responsive feature gates derived from
 * `docs/design-system.md`, reference probes (`E-013`, `E-036`, `E-039`),
 * and Phase 18 motion architecture.
 */
export const MOTION_TOKENS = {
  f2: 0.083,
  f6: 0.25,
  f12: 0.5,
  // GSAP approximation of cubic-bezier(0.16, 1, 0.3, 1) and cubic-bezier(0.76, 0, 0.24, 1)
  easeSlam: 'expo.out',
  easeCut: 'power3.inOut',
  revealDistancePx: 28,
} as const;

export const MOTION_INTENSITY = {
  subtle: {
    duration: 0.35,
    distancePx: 12,
    parallaxRange: 6,
  },
  standard: {
    duration: 0.5,
    distancePx: 28,
    stagger: 0.06,
  },
  cinematic: {
    duration: 0.85,
    distancePx: 42,
    stagger: 0.09,
  },
} as const;

export const MARQUEE_CONFIG = {
  /** Signed baseline speeds in px/sec for paired opposite strips */
  trackASpeedPx: -58,
  trackBSpeedPx: 46,
  /** How strongly normalized scroll velocity pushes marquee speed */
  scrollInfluenceFactor: 0.42,
  /** Maximum absolute speed (px/sec) to prevent unreadable blur on fast flicks */
  maxSpeedPx: 420,
  /** Smoothing factor per frame (at 60Hz) for velocity interpolation */
  velocityLerp: 0.12,
  /** Decay factor per second when scrolling stops */
  idleDecayPerSec: 4.5,
  /** Scroll velocity clamp in px/sec */
  maxScrollVelocityPx: 3200,
} as const;

export const POINTER_CONFIG = {
  /** Project thumbnail cursor-responsive limits */
  thumbMaxTranslateX: 14,
  thumbMaxTranslateY: 9,
  thumbHoverScale: 1.05,
  thumbTiltDeg: 1.8,
  thumbSmoothingSec: 0.24,
  /** Bookshelf proximity limits */
  shelfProximityRadiusPx: 180,
  shelfMaxLiftPx: 14,
  shelfMaxLeanDeg: 5.5,
  shelfSmoothingSec: 0.28,
  /** Magnetic button pull */
  magnetMaxX: 10,
  magnetMaxY: 5,
} as const;

export const RESPONSIVE_GATES = {
  desktopNavMinWidth: 900,
  railMinWidth: 1024,
  stickyStackMinHeight: 620,
  hoverPointerQuery: '(hover: hover) and (pointer: fine)',
  reducedMotionQuery: '(prefers-reduced-motion: reduce)',
} as const;

export const LENIS_OPTIONS = {
  lerp: 0.1,
  smoothWheel: true,
  wheelMultiplier: 1,
  autoRaf: false,
  respectReducedMotion: true,
} as const;
