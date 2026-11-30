import Image from 'next/image';
import type { PortfolioContent } from '@/data/types';

type OffThePage = PortfolioContent['offThePage'];

interface PolaroidStripProps {
  items: OffThePage;
}

/**
 * PolaroidStrip — RSC
 *
 * Renders the "OFF THE PAGE" Polaroid photo-card strip below the story panels.
 * Layout:
 *   - 4 Polaroid frames in a responsive strip (2-col mobile <700px, 4-col desktop ≥700px)
 *   - Alternating tilt: -1.2deg / +1.4deg
 *   - Hover: un-tilt to 0deg (0.25s ease-slam)
 *   - Uniform 16:9 landscape photo frames inside white Polaroid card + 3px ink border
 */
const TILTS = ['-1.2deg', '1.4deg', '-1.2deg', '1.4deg'];

export function PolaroidStrip({ items }: PolaroidStripProps) {
  return (
    <section className="snaps" aria-labelledby="snaps-title">
      <p id="snaps-title" className="snaps__label label" data-reveal="up">
        OFF THE PAGE
      </p>
      <ul className="snaps__row" role="list">
        {items.map((slot, idx) => (
          <li
            key={slot.id}
            className="snap"
            data-reveal="deal"
            style={{ '--tilt': TILTS[idx % TILTS.length] } as React.CSSProperties}
          >
            <figure className="snap__fig">
              <div className="snap__photo">
                <Image
                  src={slot.src}
                  alt={slot.alt}
                  width={slot.width}
                  height={slot.height}
                  sizes="(max-width: 699px) 46vw, 23vw"
                  className="snap__img"
                  style={slot.objectPosition ? { objectPosition: slot.objectPosition } : undefined}
                />
              </div>
              <figcaption className="snap__cap label">
                {slot.caption.value ?? slot.alt}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
