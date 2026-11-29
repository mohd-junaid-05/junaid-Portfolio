'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useMotionRuntime } from '@/components/motion/MotionProvider';
import { POINTER_CONFIG, RESPONSIVE_GATES } from '@/lib/motion/config';

interface TrailPoint {
  x: number;
  y: number;
  born: number;
}

const TRAIL_LIFETIME_MS = 340;
const MAX_TRAIL_POINTS = 28;

/**
 * Desktop-only custom accent cursor, smoothed Canvas 2D ink-brush trail,
 * and `[data-magnetic="true"]` button nudge. Automatically inactive on touch
 * devices, hidden tabs, and when motion is disabled.
 */
export function CursorFx() {
  const { motionEnabled } = useMotionRuntime();
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const cursorEl = cursorRef.current;
    const labelEl = labelRef.current;
    const canvas = canvasRef.current;
    if (!cursorEl || !labelEl || !canvas) return;

    const finePointer =
      typeof window.matchMedia === 'function' &&
      window.matchMedia(RESPONSIVE_GATES.hoverPointerQuery).matches;

    if (!motionEnabled || !finePointer) {
      cursorEl.classList.remove('is-on', 'is-link', 'is-label');
      cursorEl.style.removeProperty('transform');
      labelEl.textContent = '';
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    const ctx = canvas.getContext('2d');
    const points: TrailPoint[] = [];
    let rafId = 0;
    let activeMagnet: HTMLElement | null = null;
    let inkColor =
      getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#0a0a0a';

    const quickX = gsap.quickTo(cursorEl, 'x', { duration: 0.08, ease: 'power3.out' });
    const quickY = gsap.quickTo(cursorEl, 'y', { duration: 0.08, ease: 'power3.out' });

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };
    resizeCanvas();

    const syncThemeInk = () => {
      inkColor =
        getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#0a0a0a';
    };

    const themeObserver = new MutationObserver(syncThemeInk);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    const drawTrail = (now: number) => {
      rafId = 0;
      if (!ctx || document.hidden) return;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      while (points.length > 0 && now - points[0].born > TRAIL_LIFETIME_MS) {
        points.shift();
      }
      if (points.length < 2) return;

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = inkColor;

      for (let i = 1; i < points.length; i++) {
        const p0 = points[i - 1];
        const p1 = points[i];
        const age = (now - p1.born) / TRAIL_LIFETIME_MS;
        const life = Math.max(0, 1 - age);
        const midX = (p0.x + p1.x) * 0.5;
        const midY = (p0.y + p1.y) * 0.5;

        ctx.globalAlpha = life * 0.22;
        ctx.lineWidth = Math.max(0.75, life * 4.0);
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.quadraticCurveTo(p0.x, p0.y, midX, midY);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      if (points.length > 0) {
        rafId = window.requestAnimationFrame(drawTrail);
      }
    };

    const resetMagnet = () => {
      if (activeMagnet) {
        gsap.to(activeMagnet, {
          x: 0,
          y: 0,
          duration: 0.32,
          ease: 'expo.out',
          overwrite: 'auto',
          clearProps: 'transform',
        });
        activeMagnet = null;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const { clientX: x, clientY: y } = event;

      cursorEl.classList.add('is-on');
      quickX(x);
      quickY(y);

      const target = event.target instanceof Element ? event.target : null;
      const labelled = target?.closest<HTMLElement>('[data-cursor], [data-cursor-label]');
      const interactive = target?.closest<HTMLElement>('a, button, summary, [role="button"]');

      if (labelled) {
        const text = labelled.dataset.cursor || labelled.dataset.cursorLabel || 'Open';
        if (labelEl.textContent !== text) labelEl.textContent = text;
        cursorEl.classList.add('is-label');
        cursorEl.classList.remove('is-link');
      } else {
        if (labelEl.textContent) labelEl.textContent = '';
        cursorEl.classList.remove('is-label');
        cursorEl.classList.toggle('is-link', Boolean(interactive));
      }

      const magnet = target?.closest<HTMLElement>('[data-magnetic="true"]') ?? null;
      if (activeMagnet && activeMagnet !== magnet) {
        resetMagnet();
      }
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        const nx = (x - (r.left + r.width / 2)) / Math.max(1, r.width / 2);
        const ny = (y - (r.top + r.height / 2)) / Math.max(1, r.height / 2);
        const dx = Math.max(-1, Math.min(1, nx)) * POINTER_CONFIG.magnetMaxX;
        const dy = Math.max(-1, Math.min(1, ny)) * POINTER_CONFIG.magnetMaxY;
        gsap.to(magnet, {
          x: dx,
          y: dy,
          duration: 0.22,
          ease: 'power2.out',
          overwrite: 'auto',
        });
        activeMagnet = magnet;
      }

      const last = points[points.length - 1];
      if (!last || Math.hypot(x - last.x, y - last.y) > 4) {
        points.push({ x, y, born: performance.now() });
        if (points.length > MAX_TRAIL_POINTS) points.shift();
        if (!rafId) rafId = window.requestAnimationFrame(drawTrail);
      }
    };

    const onPointerLeave = () => {
      cursorEl.classList.remove('is-on', 'is-link', 'is-label');
      resetMagnet();
    };

    const onVisibilityChange = () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
        points.length = 0;
        ctx?.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', resizeCanvas, { passive: true });
    document.documentElement.addEventListener('mouseleave', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', resizeCanvas);
      document.documentElement.removeEventListener('mouseleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      cursorEl.classList.remove('is-on', 'is-link', 'is-label');
      gsap.killTweensOf(cursorEl);
      cursorEl.style.removeProperty('transform');
      resetMagnet();
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [motionEnabled]);

  return (
    <>
      <canvas ref={canvasRef} className="ink-trail" aria-hidden="true" />
      <div ref={cursorRef} className="cursor" aria-hidden="true">
        <span ref={labelRef} className="cursor__label" />
      </div>
    </>
  );
}
