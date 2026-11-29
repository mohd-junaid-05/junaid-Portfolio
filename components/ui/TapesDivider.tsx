'use client';

import { useEffect, useRef } from 'react';
import { useMotionRuntime } from '@/components/motion/MotionProvider';
import { MARQUEE_CONFIG } from '@/lib/motion/config';
import { subscribeScrollFrame } from '@/lib/motion/scrollState';

interface TapesDividerProps {
  variant?: 'ink-paper' | 'ink-accent' | 'paper-ink';
  trackA: string[];
  trackB: string[];
}

function TapeRun({ items }: { items: string[] }) {
  // Repeat sequence twice inside a single run so modular [-runWidth, 0) wrapping loops seamlessly.
  const sequence = [...items, ...items];
  return (
    <span className="tape__run">
      {sequence.map((item, idx) => (
        <span key={`${item}-${idx}`} className="tape__item">
          {item}
          <span className="tape__star">✦</span>
        </span>
      ))}
    </span>
  );
}

/**
 * Crossed X-shaped marquee divider with scroll-velocity-responsive engine.
 * - Idle: Strip A and Strip B move continuously in opposite default directions.
 * - Scrolling down/up: Scroll velocity smoothly accelerates or reverses strip direction.
 * - Scroll stop: Smoothly decays scroll influence back to default direction and baseline speed
 *   without snapping, restarting, or interrupting continuous movement.
 */
export function TapesDivider({
  variant = 'ink-paper',
  trackA,
  trackB,
}: TapesDividerProps) {
  const { motionEnabled } = useMotionRuntime();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const trackARef = useRef<HTMLDivElement | null>(null);
  const trackBRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const elA = trackARef.current;
    const elB = trackBRef.current;
    if (!root || !elA || !elB) return;

    if (!motionEnabled) {
      elA.style.removeProperty('transform');
      elB.style.removeProperty('transform');
      return;
    }

    let runWidthA = elA.querySelector<HTMLElement>('.tape__run')?.offsetWidth || 1200;
    let runWidthB = elB.querySelector<HTMLElement>('.tape__run')?.offsetWidth || 1200;
    let posA = 0;
    let posB = -runWidthB * 0.5;
    let velA: number = MARQUEE_CONFIG.trackASpeedPx;
    let velB: number = MARQUEE_CONFIG.trackBSpeedPx;
    let isVisible = true;

    const measure = () => {
      const wA = elA.querySelector<HTMLElement>('.tape__run')?.offsetWidth;
      const wB = elB.querySelector<HTMLElement>('.tape__run')?.offsetWidth;
      if (wA && wA > 0) runWidthA = wA;
      if (wB && wB > 0) runWidthB = wB;
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);

    let fontsCancelled = false;
    document.fonts?.ready.then(() => {
      if (!fontsCancelled) measure();
    });

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: '120px 0px' }
    );
    io.observe(root);

    const wrap = (pos: number, width: number) => {
      if (width <= 0) return 0;
      return (((pos % width) + width) % width) - width;
    };

    const unsubscribe = subscribeScrollFrame((dt, scroll) => {
      if (!isVisible || document.hidden) return;

      const rawPush = scroll.smoothedVelocity * MARQUEE_CONFIG.scrollInfluenceFactor;
      const clampedPush = Math.max(
        -MARQUEE_CONFIG.maxSpeedPx,
        Math.min(MARQUEE_CONFIG.maxSpeedPx, rawPush)
      );

      // Opposite default directions: A moves left (-58), B moves right (+46).
      // Downward scroll (clampedPush > 0) pushes A faster left & B faster right;
      // Upward scroll (clampedPush < 0) smoothly reverses both strips.
      const targetVelA = Math.max(
        -MARQUEE_CONFIG.maxSpeedPx,
        Math.min(MARQUEE_CONFIG.maxSpeedPx, MARQUEE_CONFIG.trackASpeedPx - clampedPush)
      );
      const targetVelB = Math.max(
        -MARQUEE_CONFIG.maxSpeedPx,
        Math.min(MARQUEE_CONFIG.maxSpeedPx, MARQUEE_CONFIG.trackBSpeedPx + clampedPush)
      );

      const alpha = 1 - Math.exp(-8.5 * dt);
      velA += (targetVelA - velA) * alpha;
      velB += (targetVelB - velB) * alpha;

      posA = wrap(posA + velA * dt, runWidthA);
      posB = wrap(posB + velB * dt, runWidthB);

      elA.style.transform = `translate3d(${posA.toFixed(2)}px, 0, 0)`;
      elB.style.transform = `translate3d(${posB.toFixed(2)}px, 0, 0)`;
    });

    return () => {
      fontsCancelled = true;
      unsubscribe();
      ro.disconnect();
      io.disconnect();
      elA.style.removeProperty('transform');
      elB.style.removeProperty('transform');
    };
  }, [motionEnabled]);

  return (
    <div ref={rootRef} className={`tapes tapes--${variant}`} aria-hidden="true">
      <div className="tape tape--a display">
        <div className="tape__shift" data-tape-shift="-1">
          <div ref={trackARef} className="tape__track">
            <TapeRun items={trackA} />
            <TapeRun items={trackA} />
          </div>
        </div>
      </div>
      <div className="tape tape--b display">
        <div className="tape__shift" data-tape-shift="1">
          <div ref={trackBRef} className="tape__track">
            <TapeRun items={trackB} />
            <TapeRun items={trackB} />
          </div>
        </div>
      </div>
    </div>
  );
}
