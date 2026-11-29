'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import type { ProjectItem } from '@/data/types';
import { ContentStatus } from '@/components/ui/ContentStatus';
import { useMotionRuntime } from '@/components/motion/MotionProvider';
import { POINTER_CONFIG, RESPONSIVE_GATES } from '@/lib/motion/config';

interface ProjectCardProps {
  project: ProjectItem;
}

/**
 * Original monochrome geometric/editorial cover pattern per project index.
 * Avoids copying reference project screenshots while preserving the manga
 * grayscale + halftone + multiply composition until real screenshots are supplied.
 */
function ProjectCoverArt({ index, name }: { index: string; name: string }) {
  return (
    <div className="pcard__cover-art" aria-hidden="true">
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className="pcard__cover-svg"
      >
        <rect width="800" height="500" fill="var(--paper-2)" />
        {index === '01' && (
          <g stroke="var(--ink)" fill="none">
            <rect x="48" y="44" width="704" height="412" strokeWidth="3" />
            <line x1="48" y1="120" x2="752" y2="120" strokeWidth="2" />
            <circle cx="560" cy="285" r="115" strokeWidth="3" />
            <circle cx="560" cy="285" r="68" strokeWidth="2" strokeDasharray="8 8" />
            <path d="M96 380 L280 190 L390 300 L560 155" strokeWidth="4" />
            <rect x="96" y="165" width="140" height="24" fill="var(--ink)" />
          </g>
        )}
        {index === '02' && (
          <g stroke="var(--ink)" fill="none">
            <rect x="70" y="56" width="320" height="388" strokeWidth="3" />
            <rect x="420" y="56" width="310" height="180" strokeWidth="3" />
            <rect x="420" y="264" width="310" height="180" strokeWidth="3" />
            <line x1="70" y1="250" x2="390" y2="250" strokeWidth="2" />
            <line x1="230" y1="56" x2="230" y2="444" strokeWidth="2" />
            <polygon points="575,92 670,204 480,204" fill="var(--ink)" opacity="0.16" />
            <circle cx="575" cy="354" r="46" strokeWidth="3" />
          </g>
        )}
        {index === '03' && (
          <g stroke="var(--ink)" fill="none">
            <circle cx="400" cy="250" r="165" strokeWidth="3" />
            <circle cx="400" cy="250" r="110" strokeWidth="2" strokeDasharray="12 6" />
            <circle cx="400" cy="250" r="46" fill="var(--ink)" />
            <line x1="60" y1="250" x2="740" y2="250" strokeWidth="2" />
            <line x1="400" y1="30" x2="400" y2="470" strokeWidth="2" />
            <path d="M180 110 L620 390 M620 110 L180 390" strokeWidth="1.5" opacity="0.5" />
          </g>
        )}
        {index !== '01' && index !== '02' && index !== '03' && (
          <g stroke="var(--ink)" fill="none">
            <rect x="56" y="56" width="688" height="388" strokeWidth="3" />
            <path d="M360 120 H440 V210 H530 V290 H440 V380 H360 V290 H270 V210 H360 Z" strokeWidth="3" />
            <line x1="56" y1="150" x2="220" y2="150" strokeWidth="2" />
            <line x1="580" y1="350" x2="744" y2="350" strokeWidth="2" />
          </g>
        )}
      </svg>
      <span className="pcard__cover-word display">{name}</span>
    </div>
  );
}

/**
 * Manga-style project panel card (`.pcard`) with separated scroll-driven
 * parallax (`[data-parallax="6"]` on `.pcard__img`) and pointer-driven
 * thumbnail response (`.pcard__pointer` via `gsap.quickTo`).
 */
export function ProjectCard({ project }: ProjectCardProps) {
  const { motionEnabled } = useMotionRuntime();
  const cardRef = useRef<HTMLAnchorElement | null>(null);
  const pointerLayerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const card = cardRef.current;
    const pointerLayer = pointerLayerRef.current;
    if (!card || !pointerLayer) return;

    const finePointer =
      typeof window.matchMedia === 'function' &&
      window.matchMedia(RESPONSIVE_GATES.hoverPointerQuery).matches;

    if (!motionEnabled || !finePointer) {
      gsap.killTweensOf(pointerLayer);
      pointerLayer.style.removeProperty('transform');
      return;
    }

    const dur = POINTER_CONFIG.thumbSmoothingSec;
    const qx = gsap.quickTo(pointerLayer, 'x', { duration: dur, ease: 'power3.out' });
    const qy = gsap.quickTo(pointerLayer, 'y', { duration: dur, ease: 'power3.out' });
    const qs = gsap.quickTo(pointerLayer, 'scale', { duration: 0.38, ease: 'expo.out' });
    const qrx = gsap.quickTo(pointerLayer, 'rotateX', { duration: dur, ease: 'power3.out' });
    const qry = gsap.quickTo(pointerLayer, 'rotateY', { duration: dur, ease: 'power3.out' });

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const rect = card.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));

      qx(-nx * POINTER_CONFIG.thumbMaxTranslateX);
      qy(-ny * POINTER_CONFIG.thumbMaxTranslateY);
      qs(POINTER_CONFIG.thumbHoverScale);
      qrx(ny * POINTER_CONFIG.thumbTiltDeg);
      qry(-nx * POINTER_CONFIG.thumbTiltDeg);
    };

    const onPointerLeave = () => {
      qx(0);
      qy(0);
      qs(1);
      qrx(0);
      qry(0);
    };

    card.addEventListener('pointermove', onPointerMove, { passive: true });
    card.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      card.removeEventListener('pointermove', onPointerMove);
      card.removeEventListener('pointerleave', onPointerLeave);
      gsap.killTweensOf(pointerLayer);
      pointerLayer.style.removeProperty('transform');
    };
  }, [motionEnabled]);

  return (
    <Link
      ref={cardRef}
      id={`panel-${project.slug}`}
      href={`/work/${project.slug}`}
      className="pcard"
      data-reveal="clip"
      data-cursor="OPEN"
    >
      <div className="pcard__media">
        <div className="pcard__img" data-parallax="6">
          <div ref={pointerLayerRef} className="pcard__pointer">
            {project.coverImage ? (
              <div className="pcard__cover-art">
                <Image
                  src={project.coverImage}
                  alt={project.coverAlt ?? `${project.name} application screenshot`}
                  fill
                  sizes="(max-width: 899px) 100vw, 55vw"
                  className="pcard__cover-img"
                />
              </div>
            ) : (
              <ProjectCoverArt index={project.index} name={project.name} />
            )}
          </div>
        </div>
        <div className="pcard__tone tone" aria-hidden="true" />
        <span className="pcard__index display" aria-hidden="true">
          {project.index}
        </span>
      </div>

      <div className="pcard__body">
        <div className="pcard__meta">
          <span className="label">
            {project.role.value ?? 'Role TBD'}
          </span>
          {project.badge.value ? (
            <span className="tag tag--accent">{project.badge.value}</span>
          ) : (
            <ContentStatus status={project.summary.status} />
          )}
        </div>

        <h3 className="pcard__title display">{project.name}</h3>

        <p className="pcard__line">
          {project.summary.value ?? project.summary.note ?? 'Description pending owner verification.'}
        </p>

        <div className="pcard__foot label">
          <span>
            {project.stack.length > 0
              ? project.stack.slice(0, 4).join(' · ')
              : `Stack: ${project.stackStatus.toUpperCase()}`}
          </span>
          <span className="pcard__open">
            Read <span aria-hidden="true">&rarr;</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
