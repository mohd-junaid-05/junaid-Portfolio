'use client';

import dynamic from 'next/dynamic';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotionRuntime } from '@/components/motion/MotionProvider';
import { RESPONSIVE_GATES } from '@/lib/motion/config';
import { ensureGsapPlugins } from '@/lib/motion/gsapRegistry';
import { evaluateChessTimeline, NARRATIVE_ACTS } from '@/lib/chess/timeline';
import type { NarrativeAct } from '@/lib/chess/types';
import { ChessFallback } from './ChessFallback';
import { ChessOverlay } from './ChessOverlay';
import './chess.css';

const LazyChessScene = dynamic(() => import('./ChessScene'), {
  ssr: false,
  loading: () => <div className="strategy__loading" aria-hidden="true" />,
});

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

const emptySubscribe = () => () => {};

/**
 * The Grandmaster — Scroll-Driven 3D Chess Interlude (`#strategy`).
 * Positioned between Chapter 06 (Credentials) and the crossed marquee into Chapter 07 (Capabilities).
 */
export function ChessSection() {
  const { motionEnabled } = useMotionRuntime();
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef<number>(0);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const invalidateRef = useRef<(() => void) | null>(null);

  const progressBarRef = useRef<HTMLSpanElement | null>(null);
  const plyTextRef = useRef<HTMLSpanElement | null>(null);
  const sanTextRef = useRef<HTMLSpanElement | null>(null);

  const [shouldLoad3D, setShouldLoad3D] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [pointerEnabled, setPointerEnabled] = useState(false);

  const [act, setAct] = useState<NarrativeAct>(NARRATIVE_ACTS[0]);
  const [isCheckmate, setIsCheckmate] = useState(false);
  const lastActIdRef = useRef<number>(1);
  const lastMateRef = useRef<boolean>(false);

  const webglSupported = useSyncExternalStore(
    emptySubscribe,
    detectWebGLSupport,
    () => true
  );

  const isStaticMode = !motionEnabled || !webglSupported;

  // Responsive viewport & fine-pointer detection
  useEffect(() => {
    const updateMedia = () => {
      setIsCompact(window.innerWidth < 900);
      setPointerEnabled(
        motionEnabled &&
          typeof window.matchMedia === 'function' &&
          window.matchMedia(RESPONSIVE_GATES.hoverPointerQuery).matches
      );
    };

    updateMedia();
    window.addEventListener('resize', updateMedia, { passive: true });
    return () => window.removeEventListener('resize', updateMedia);
  }, [motionEnabled]);

  // Lazy-load 3D scene shortly before visitor scrolls into `#strategy`
  useEffect(() => {
    if (!webglSupported || shouldLoad3D) return;
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoad3D(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoad3D(true);
          observer.disconnect();
        }
      },
      { rootMargin: '1400px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [webglSupported, shouldLoad3D]);

  // When motion is disabled, hold the 3D board at the final checkmate frame (p = 1)
  useEffect(() => {
    if (!motionEnabled) {
      progressRef.current = 1;
      pointerRef.current.active = false;
      setAct(NARRATIVE_ACTS[5]);
      setIsCheckmate(true);
      invalidateRef.current?.();
    }
  }, [motionEnabled]);

  // Bind deterministic GSAP ScrollTrigger progress without pin-spacer reparenting
  useEffect(() => {
    if (isStaticMode) return;
    const section = sectionRef.current;
    if (!section) return;

    ensureGsapPlugins();

    const syncHud = (p: number) => {
      const frame = evaluateChessTimeline(p);
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${frame.progress.toFixed(4)})`;
      }
      if (plyTextRef.current) {
        plyTextRef.current.textContent = `${String(frame.currentPly).padStart(2, '0')} / 15`;
      }
      if (sanTextRef.current) {
        sanTextRef.current.textContent = frame.activeMove
          ? `${frame.activeMove.moveNumber}${frame.activeMove.color === 'b' ? '...' : '.'} ${frame.activeMove.san}`
          : 'START';
      }
      if (frame.act.id !== lastActIdRef.current) {
        lastActIdRef.current = frame.act.id;
        setAct(frame.act);
      }
      if (frame.isCheckmate !== lastMateRef.current) {
        lastMateRef.current = frame.isCheckmate;
        setIsCheckmate(frame.isCheckmate);
      }
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          syncHud(self.progress);
          invalidateRef.current?.();
        },
        onRefresh: (self) => {
          progressRef.current = self.progress;
          syncHud(self.progress);
          invalidateRef.current?.();
        },
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, [isStaticMode]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (!pointerEnabled || isStaticMode) return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
      pointerRef.current.active = true;
      invalidateRef.current?.();
    },
    [pointerEnabled, isStaticMode]
  );

  const handlePointerLeave = useCallback(() => {
    pointerRef.current.active = false;
    invalidateRef.current?.();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="strategy"
      aria-labelledby="strategy-title"
      className={`strategy on-ink${isStaticMode ? ' strategy--static' : ''}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="strategy__stage">
        <div className="strategy__backdrop" aria-hidden="true">
          <div className="strategy__speedlines" />
          <div className="strategy__vignette" />
        </div>

        {!webglSupported ? (
          <ChessFallback />
        ) : shouldLoad3D ? (
          <LazyChessScene
            progressRef={progressRef}
            pointerRef={pointerRef}
            invalidateRef={invalidateRef}
            isCompact={isCompact}
            pointerEnabled={pointerEnabled}
          />
        ) : (
          <div className="strategy__loading" aria-hidden="true" />
        )}

        <ChessOverlay
          act={act}
          isCheckmate={isCheckmate}
          progressBarRef={progressBarRef}
          plyTextRef={plyTextRef}
          sanTextRef={sanTextRef}
          isFallback={isStaticMode}
        />
      </div>
    </section>
  );
}
