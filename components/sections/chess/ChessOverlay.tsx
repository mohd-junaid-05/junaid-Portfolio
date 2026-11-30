'use client';

import type { RefObject } from 'react';
import type { NarrativeAct } from '@/lib/chess/types';

interface ChessOverlayProps {
  act: NarrativeAct;
  isCheckmate: boolean;
  progressBarRef: RefObject<HTMLSpanElement | null>;
  plyTextRef: RefObject<HTMLSpanElement | null>;
  sanTextRef: RefObject<HTMLSpanElement | null>;
  isFallback: boolean;
}

export function ChessOverlay({
  act,
  isCheckmate,
  progressBarRef,
  plyTextRef,
  sanTextRef,
  isFallback,
}: ChessOverlayProps) {
  return (
    <div className="strategy__overlay">
      <div className="strategy__top">
        <div className="strategy__head">
          <p className="label strategy__eyebrow">
            <span className="strategy__dot" aria-hidden="true" />
            INTERLUDE // THE ART OF STRATEGY
          </p>
          <h2 id="strategy-title" className="strategy__title display">
            EVERY <span className="accent">MOVE</span> MATTERS.
          </h2>
          <p className="strategy__lede serif">Think ahead. Act deliberately.</p>
          <p className="strategy__desc">
            Engineering, like chess, is about understanding the system, anticipating
            consequences, and making the right move at the right moment.
          </p>
        </div>

        <a className="strategy__skip label" href="#capabilities">
          Skip to Capabilities <span aria-hidden="true">↓</span>
        </a>
      </div>

      <div className="strategy__bottom">
        <div className="strategy__act">
          <span className="label strategy__act-code">
            STRATEGY / 0{act.id} &mdash; {act.label}
          </span>
          <p className="strategy__caption">{act.caption}</p>
        </div>

        <div className="strategy__hud" aria-live="off">
          <div className="strategy__meta">
            <span ref={plyTextRef} className="label strategy__ply">
              {isFallback ? '15 / 15' : '00 / 15'}
            </span>
            <span ref={sanTextRef} className="label strategy__san">
              {isFallback ? '8. Nd5#' : 'START'}
            </span>
            {(isCheckmate || isFallback) && (
              <span className="strategy__mate label">CHECKMATE</span>
            )}
          </div>
          <div className="strategy__track" aria-hidden="true">
            <span
              ref={progressBarRef}
              className="strategy__bar"
              style={{ transform: isFallback ? 'scaleX(1)' : 'scaleX(0)' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
