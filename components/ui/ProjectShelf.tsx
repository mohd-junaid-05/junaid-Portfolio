'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import type { ProjectItem } from '@/data/types';
import { useMotionRuntime } from '@/components/motion/MotionProvider';
import { POINTER_CONFIG, RESPONSIVE_GATES } from '@/lib/motion/config';

interface ProjectShelfProps {
  projects: ProjectItem[];
}

const TOME_VARIANTS = ['', 'tome--2', 'tome--3', 'tome--4'] as const;

/**
 * Interactive 3D book-spine shelf (`ALSO ON THE SHELF`) matching the reference's
 * `.shelf` / `.tome` pattern (`E-013`, `E-034`) with Phase 18 cursor-proximity
 * lift/lean response and synchronized project info readout.
 */
export function ProjectShelf({ projects }: ProjectShelfProps) {
  const { motionEnabled } = useMotionRuntime();
  const [pulledSlug, setPulledSlug] = useState<string | null>(null);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const shelfRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const shelf = shelfRef.current;
    if (!shelf) return;

    const leanWrappers = Array.from(shelf.querySelectorAll<HTMLElement>('.tome__lean'));
    if (leanWrappers.length === 0) return;

    const finePointer =
      typeof window.matchMedia === 'function' &&
      window.matchMedia(RESPONSIVE_GATES.hoverPointerQuery).matches;

    if (!motionEnabled || !finePointer) {
      leanWrappers.forEach((el) => {
        gsap.killTweensOf(el);
        el.style.removeProperty('transform');
      });
      return;
    }

    const dur = POINTER_CONFIG.shelfSmoothingSec;
    const controllers = leanWrappers.map((el) => ({
      el,
      qy: gsap.quickTo(el, 'y', { duration: dur, ease: 'power3.out' }),
      qrot: gsap.quickTo(el, 'rotation', { duration: dur, ease: 'power3.out' }),
    }));

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const pointerX = event.clientX;
      const radius = POINTER_CONFIG.shelfProximityRadiusPx;

      for (const ctrl of controllers) {
        const rect = ctrl.el.getBoundingClientRect();
        const centerX = rect.left + rect.width * 0.5;
        const delta = centerX - pointerX;
        const absDist = Math.abs(delta);

        if (absDist >= radius) {
          ctrl.qy(0);
          ctrl.qrot(0);
          continue;
        }

        const proximity = 1 - absDist / radius;
        const eased = proximity * proximity;
        const lift = -eased * POINTER_CONFIG.shelfMaxLiftPx;
        // Part books gently away from cursor while keeping bottom grounded
        const lean =
          absDist < 8 ? 0 : Math.sign(delta) * eased * POINTER_CONFIG.shelfMaxLeanDeg;

        ctrl.qy(lift);
        ctrl.qrot(lean);
      }
    };

    const onPointerLeave = () => {
      for (const ctrl of controllers) {
        ctrl.qy(0);
        ctrl.qrot(0);
      }
    };

    shelf.addEventListener('pointermove', onPointerMove, { passive: true });
    shelf.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      shelf.removeEventListener('pointermove', onPointerMove);
      shelf.removeEventListener('pointerleave', onPointerLeave);
      for (const ctrl of controllers) {
        gsap.killTweensOf(ctrl.el);
        ctrl.el.style.removeProperty('transform');
      }
    };
  }, [motionEnabled]);

  const handleTomeClick = (slug: string) => {
    setPulledSlug((prev) => (prev === slug ? null : slug));
    setActiveSlug(slug);
  };

  const activeProject =
    projects.find((p) => p.slug === (activeSlug ?? pulledSlug)) ?? null;

  return (
    <div className="archive">
      <div className="archive__head">
        <div>
          <p className="archive__title label" data-reveal="up">
            Also on the shelf
          </p>
          <p className="archive__hint serif" data-reveal="up">
            Every project as a volume. <em>Pull one out.</em>
          </p>
        </div>

        <div ref={shelfRef} className="shelf" role="region" aria-label="Project volumes shelf">
          <div className="shelf__row" data-turn="7">
            {projects.map((project, idx) => {
              const variantClass = TOME_VARIANTS[idx % TOME_VARIANTS.length];
              const isPulled = pulledSlug === project.slug;
              const thickness = 3.2 + (idx % 3) * 0.35;
              const heightScale = 0.94 + ((idx + 1) % 3) * 0.05;

              return (
                <div key={project.slug} className="tome__place" data-reveal="drop">
                  <div className="tome__lean">
                    <Link
                      href={`/work/${project.slug}`}
                      className={`tome ${variantClass}${isPulled ? ' is-pulled' : ''}`}
                      style={
                        {
                          '--t': thickness,
                          '--k': heightScale,
                        } as React.CSSProperties
                      }
                      aria-label={`Open ${project.name} case study (Project ${project.index})`}
                      data-cursor="OPEN"
                      onPointerEnter={() => setActiveSlug(project.slug)}
                      onPointerLeave={() => setActiveSlug(null)}
                      onFocus={() => setActiveSlug(project.slug)}
                      onBlur={() => setActiveSlug(null)}
                      onClick={() => handleTomeClick(project.slug)}
                    >
                      <span className="tome__box">
                        <span className="tome__face tome__spine">
                          <span className="tome__title">{project.name}</span>
                          <span className="tome__no">{project.index}</span>
                        </span>
                        <span className="tome__face tome__cover">
                          <span className="tome__coverno">{project.index}</span>
                          <span className="tome__covertitle">{project.name}</span>
                          <span className="tome__line">
                            {project.role.value ?? 'Role TBD'}
                          </span>
                          <span className="tome__foot">
                            {project.badge.value ?? 'Volume'}
                          </span>
                        </span>
                        <span className="tome__face tome__side" aria-hidden="true" />
                        <span className="tome__face tome__top" aria-hidden="true" />
                      </span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="shelf__info" aria-live="polite">
        {activeProject ? (
          <div className="shelf__info-inner">
            <span className="label">
              Vol. {activeProject.index} &middot; {activeProject.role.value ?? 'Project'}
            </span>
            <strong className="shelf__info-title display">{activeProject.name}</strong>
            <span className="shelf__info-desc">
              {activeProject.summary.value ?? activeProject.summary.note ?? ''}
            </span>
            {activeProject.badge.value ? (
              <span className="tag tag--accent">{activeProject.badge.value}</span>
            ) : null}
          </div>
        ) : (
          <div className="shelf__info-inner shelf__info-inner--idle">
            <span className="label">
              {projects.length} Volumes Indexed &middot; Hover or focus a spine to inspect
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
