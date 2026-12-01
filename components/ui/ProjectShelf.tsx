'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import type { ArchiveProjectItem, ProjectItem } from '@/data/types';
import { useMotionRuntime } from '@/components/motion/MotionProvider';
import { POINTER_CONFIG, RESPONSIVE_GATES } from '@/lib/motion/config';

interface ProjectShelfProps {
  projects: ProjectItem[];
  archiveProjects: ArchiveProjectItem[];
}

interface ShelfVolume {
  id: string;
  index: string;
  title: string;
  spineTitle: string;
  roleOrCategory: string;
  summary: string;
  badge: string;
  kind: 'featured' | 'archive';
  href: string;
  ariaLabel: string;
  spineScale?: number;
}

/**
 * Color variant sequence across the 8 volumes so adjacent spines contrast cleanly
 * and the final leaning volume (A4) carries the accent color like the reference.
 */
const TOME_VARIANTS = [
  '',
  'tome--2',
  'tome--3',
  'tome--4',
  'tome--3',
  '',
  'tome--4',
  'tome--2',
] as const;

const TOME_THICKNESS = [3.2, 3.55, 3.9, 3.2, 3.55, 3.2, 3.4, 3.55] as const;
const TOME_HEIGHT_SCALE = [0.99, 0.94, 1.04, 0.96, 1.02, 0.93, 0.98, 0.95] as const;

/**
 * Interactive 3D book-spine shelf (`ALSO ON THE SHELF`) and compact numbered
 * archive list (`A1`–`A4`), matching the reference's `.shelf` / `.tome` / `.row`
 * composition with cursor-proximity lift/lean response and synchronized row/book
 * hover highlighting.
 */
export function ProjectShelf({ projects, archiveProjects }: ProjectShelfProps) {
  const { motionEnabled } = useMotionRuntime();
  const [pulledId, setPulledId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const shelfRef = useRef<HTMLDivElement | null>(null);

  const volumes = useMemo<ShelfVolume[]>(() => {
    const featuredVolumes: ShelfVolume[] = projects.map((p) => ({
      id: p.slug,
      index: p.index,
      title: p.name,
      spineTitle: p.name,
      roleOrCategory: p.role.value ?? 'Project',
      summary: p.summary.value ?? p.summary.note ?? '',
      badge: p.badge.value ?? 'Volume',
      kind: 'featured',
      href: `/work/${p.slug}`,
      ariaLabel: `Open ${p.name} case study (Project ${p.index})`,
    }));

    const archiveVolumes: ShelfVolume[] = archiveProjects.map((a) => ({
      id: a.id,
      index: a.archiveNumber,
      title: a.title,
      spineTitle: a.shortTitle,
      roleOrCategory: a.category,
      summary: a.description,
      badge: 'GitHub Repo',
      kind: 'archive',
      href: a.githubUrl,
      ariaLabel: `Open ${a.fullName} GitHub repository in a new tab (Archive ${a.archiveNumber})`,
      spineScale: a.spineScale,
    }));

    return [...featuredVolumes, ...archiveVolumes];
  }, [projects, archiveProjects]);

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
  }, [motionEnabled, volumes.length]);

  const handleTomeClick = (id: string) => {
    setPulledId((prev) => (prev === id ? null : id));
    setActiveId(id);
  };

  const currentId = activeId ?? pulledId;
  const activeVolume = volumes.find((v) => v.id === currentId) ?? null;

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
            {volumes.map((volume, idx) => {
              const variantClass = TOME_VARIANTS[idx % TOME_VARIANTS.length];
              const isPulled = pulledId === volume.id || activeId === volume.id;
              const thickness = TOME_THICKNESS[idx % TOME_THICKNESS.length];
              const heightScale = TOME_HEIGHT_SCALE[idx % TOME_HEIGHT_SCALE.length];

              const tomeStyle = {
                '--t': thickness,
                '--k': heightScale,
                ...(volume.spineScale ? { '--s': volume.spineScale } : {}),
              } as React.CSSProperties;

              const tomeClassName = `tome ${variantClass}${isPulled ? ' is-pulled' : ''}`;

              const tomeInner = (
                <span className="tome__box">
                  <span className="tome__face tome__spine">
                    <span className="tome__title">{volume.spineTitle}</span>
                    <span className="tome__no">{volume.index}</span>
                  </span>
                  <span className="tome__face tome__cover">
                    <span className="tome__coverno">{volume.index}</span>
                    <span className="tome__covertitle">{volume.title}</span>
                    <span className="tome__line">{volume.roleOrCategory}</span>
                    <span className="tome__foot">{volume.badge}</span>
                  </span>
                  <span className="tome__face tome__side" aria-hidden="true" />
                  <span className="tome__face tome__top" aria-hidden="true" />
                </span>
              );

              return (
                <div key={volume.id} className="tome__place" data-reveal="drop">
                  <div className="tome__lean">
                    {volume.kind === 'featured' ? (
                      <Link
                        href={volume.href}
                        className={tomeClassName}
                        style={tomeStyle}
                        aria-label={volume.ariaLabel}
                        data-cursor="OPEN"
                        onPointerEnter={() => setActiveId(volume.id)}
                        onPointerLeave={() => setActiveId(null)}
                        onFocus={() => setActiveId(volume.id)}
                        onBlur={() => setActiveId(null)}
                        onClick={() => handleTomeClick(volume.id)}
                      >
                        {tomeInner}
                      </Link>
                    ) : (
                      <a
                        href={volume.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={tomeClassName}
                        style={tomeStyle}
                        aria-label={volume.ariaLabel}
                        data-cursor="OPEN"
                        onPointerEnter={() => setActiveId(volume.id)}
                        onPointerLeave={() => setActiveId(null)}
                        onFocus={() => setActiveId(volume.id)}
                        onBlur={() => setActiveId(null)}
                        onClick={() => handleTomeClick(volume.id)}
                      >
                        {tomeInner}
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <ol className="archive__rows" aria-label="Additional project archive">
        {archiveProjects.map((item) => {
          const isHighlighted = activeId === item.id || pulledId === item.id;
          return (
            <li
              key={item.id}
              className="archive__row"
              data-highlighted={isHighlighted ? 'true' : undefined}
              data-reveal="up"
            >
              <a
                href={item.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="archive__row-link"
                aria-label={`Open ${item.fullName} GitHub repository in a new tab (Archive ${item.archiveNumber})`}
                onPointerEnter={() => setActiveId(item.id)}
                onPointerLeave={() => setActiveId(null)}
                onFocus={() => setActiveId(item.id)}
                onBlur={() => setActiveId(null)}
              >
                <span className="archive__row-no label">{item.archiveNumber}</span>
                <span className="archive__row-title display">{item.title}</span>
                <span className="archive__row-desc">{item.description}</span>
                <span className="archive__row-action">
                  <span className="label">GITHUB REPO</span>
                  <span className="archive__row-arrow" aria-hidden="true">
                    &#x2197;
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ol>

      <div className="shelf__info" aria-live="polite">
        {activeVolume ? (
          <div className="shelf__info-inner">
            <span className="label">
              Vol. {activeVolume.index} &middot; {activeVolume.roleOrCategory}
            </span>
            <strong className="shelf__info-title display">{activeVolume.title}</strong>
            <span className="shelf__info-desc">{activeVolume.summary}</span>
            <span className="tag tag--accent">{activeVolume.badge}</span>
          </div>
        ) : (
          <div className="shelf__info-inner shelf__info-inner--idle">
            <span className="label">
              {volumes.length} Volumes Indexed &middot; Hover or focus a spine to inspect
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
