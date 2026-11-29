import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION_TOKENS } from './config';

let pluginsRegistered = false;

export function ensureGsapPlugins(): void {
  if (pluginsRegistered || typeof window === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({
    ignoreMobileResize: true,
  });
  pluginsRegistered = true;
}

/**
 * Registers all ScrollTrigger pipelines inside a single `gsap.context`
 * so repeated mounts/unmounts, route transitions, and motion toggles
 * revert cleanly without duplicated triggers or listeners.
 */
export function setupScrollInfrastructure(scope: HTMLElement): gsap.Context {
  ensureGsapPlugins();

  return gsap.context((self) => {
    const topbar = document.querySelector<HTMLElement>('.topbar');
    if (topbar) {
      ScrollTrigger.create({
        start: 24,
        end: 'max',
        onEnter: () => topbar.classList.add('is-stuck'),
        onLeaveBack: () => topbar.classList.remove('is-stuck'),
      });
    }

    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (st) => {
        document.documentElement.style.setProperty(
          '--scroll-progress',
          st.progress.toFixed(4)
        );
      },
    });

    // Chapter 01 — Opening hero multi-layer parallax & slash scrub
    // Note: Do not apply `transform` to `.hero__stage` itself, as creating a stacking
    // context on `.hero__stage` would lift `.hero__slash` (`z-index: -2`) above `.hero__art` (`z-index: -1`).
    const heroSection = scope.querySelector<HTMLElement>('#opening');
    const heroArt = heroSection?.querySelector<HTMLElement>('.hero__art');
    const heroSlash = heroSection?.querySelector<SVGSVGElement>('.hero__slash');
    const heroTone = heroSection?.querySelector<HTMLElement>('.hero__tone');

    if (heroSection && heroArt) {
      gsap.fromTo(
        heroArt,
        { scale: 1, y: 0 },
        {
          scale: 1.08,
          y: 30,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }

    if (heroSection && heroSlash) {
      gsap.fromTo(
        heroSlash,
        { rotation: 0, y: 0 },
        {
          rotation: -3,
          y: 120,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }

    if (heroSection && heroTone) {
      gsap.fromTo(
        heroTone,
        { y: 0 },
        {
          y: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }

    // Marquee tape horizontal shift scrub across seam boundaries
    const tapeShifts = gsap.utils.toArray<HTMLElement>('[data-tape-shift]', scope);
    for (const shiftEl of tapeShifts) {
      const dir = Number(shiftEl.dataset.tapeShift ?? '1') || 1;
      const container = shiftEl.closest('.tapes') ?? shiftEl;
      gsap.fromTo(
        shiftEl,
        { xPercent: -4.5 * dir },
        {
          xPercent: 4.5 * dir,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }

    // Vertical parallax (`[data-parallax]`)
    const parallaxTargets = gsap.utils.toArray<HTMLElement>('[data-parallax]', scope);
    for (const el of parallaxTargets) {
      const amount = Number(el.dataset.parallax ?? '0');
      if (!Number.isFinite(amount) || amount === 0) continue;

      gsap.fromTo(
        el,
        { yPercent: -amount },
        {
          yPercent: amount,
          ease: 'none',
          scrollTrigger: {
            trigger: el.closest('article, .pcard, .xp__item, .statement, section') ?? el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }

    // Horizontal parallax (`[data-parallax-x]`) — e.g. running wanderer Story panel
    const parallaxXTargets = gsap.utils.toArray<HTMLElement>('[data-parallax-x]', scope);
    for (const el of parallaxXTargets) {
      const amount = Number(el.dataset.parallaxX ?? '0');
      if (!Number.isFinite(amount) || amount === 0) continue;

      gsap.fromTo(
        el,
        { xPercent: -amount },
        {
          xPercent: amount,
          ease: 'none',
          scrollTrigger: {
            trigger: el.closest('li, article, section') ?? el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }

    // Scroll-zoom (in or out) for framed statement & background artwork
    const zoomTargets = gsap.utils.toArray<HTMLElement>('[data-zoom]', scope);
    for (const el of zoomTargets) {
      const scaleFrom = Number(el.dataset.zoomFrom ?? '1');
      const scaleTo = Number(el.dataset.zoom ?? '1.16');
      if (!Number.isFinite(scaleFrom) || !Number.isFinite(scaleTo) || scaleFrom === scaleTo) {
        continue;
      }

      gsap.fromTo(
        el,
        { scale: scaleFrom },
        {
          scale: scaleTo,
          ease: 'none',
          scrollTrigger: {
            trigger: el.closest('.statement, .spanel, section') ?? el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }

    // Horizontal scrub for statement display banner
    const scrubXTargets = gsap.utils.toArray<HTMLElement>('[data-scrub-x]', scope);
    for (const el of scrubXTargets) {
      const endX = Number(el.dataset.scrubX ?? '-52');
      if (!Number.isFinite(endX)) continue;

      gsap.fromTo(
        el,
        { xPercent: 6 },
        {
          xPercent: endX,
          ease: 'none',
          scrollTrigger: {
            trigger: el.closest('.statement, section') ?? el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }

    // Sequential ink-wash fill scrub across statement spans
    const inkFillTargets = gsap.utils.toArray<HTMLElement>('[data-inkfill="true"]', scope);
    const inkFillSpans: HTMLElement[] = [];
    for (const el of inkFillTargets) {
      const spans = Array.from(el.querySelectorAll<HTMLElement>(':scope > span'));
      if (spans.length === 0) continue;
      inkFillSpans.push(...spans);

      ScrollTrigger.create({
        trigger: el.closest('.statement, section') ?? el,
        start: 'top 78%',
        end: 'bottom 28%',
        scrub: true,
        onUpdate: (st) => {
          const total = spans.length;
          const scaled = st.progress * total;
          for (let i = 0; i < total; i += 1) {
            const local = Math.min(1, Math.max(0, scaled - i));
            spans[i].style.setProperty('--f', local.toFixed(3));
          }
        },
      });
    }

    // Bookshelf row subtle 3D scroll turn (`[data-turn]`)
    const turnTargets = gsap.utils.toArray<HTMLElement>('[data-turn]', scope);
    for (const el of turnTargets) {
      const deg = Number(el.dataset.turn ?? '7') || 7;
      gsap.fromTo(
        el,
        { transformPerspective: 1000, rotateY: deg * 0.6 },
        {
          transformPerspective: 1000,
          rotateY: -deg,
          ease: 'none',
          scrollTrigger: {
            trigger: el.closest('.shelf, .archive') ?? el,
            start: 'top 90%',
            end: 'bottom 20%',
            scrub: true,
          },
        }
      );
    }

    // Work panel subtle scroll-perspective settle (`[data-tilt="true"]`)
    const tiltPanels = gsap.utils.toArray<HTMLElement>('[data-tilt="true"]', scope);
    for (const panel of tiltPanels) {
      gsap.fromTo(
        panel,
        { transformPerspective: 1400, rotateX: 2.5 },
        {
          transformPerspective: 1400,
          rotateX: -1.5,
          ease: 'none',
          scrollTrigger: {
            trigger: panel,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }

    // Footer 3D manga volume subtle scroll lean
    const volumeLean = document.querySelector<HTMLElement>('footer.credits .volume__lean');
    if (volumeLean) {
      gsap.fromTo(
        volumeLean,
        { rotateY: -12, rotateX: 15 },
        {
          rotateY: 4,
          rotateX: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: volumeLean.closest('footer.credits') ?? volumeLean,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      );
    }

    // Technology stack layer pill staggered entrance
    const stackLayers = gsap.utils.toArray<HTMLElement>('#stack .layer', scope);
    for (const layer of stackLayers) {
      const pills = layer.querySelectorAll<HTMLElement>('.layer__tech li');
      if (pills.length === 0) continue;
      ScrollTrigger.create({
        trigger: layer,
        start: 'top 82%',
        once: true,
        onEnter: () => {
          gsap.fromTo(
            pills,
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.36,
              stagger: 0.03,
              ease: MOTION_TOKENS.easeSlam,
              clearProps: 'transform,opacity',
            }
          );
        },
      });
    }

    // Helper for immediate visibility check above/at fold
    const viewportThreshold = window.innerHeight * 0.96;
    const isAboveFold = (el: HTMLElement) =>
      el.getBoundingClientRect().top <= viewportThreshold;

    // 1) Clip & slit reveals (`data-reveal="clip"` / `"slit"`)
    const revealTargets = gsap.utils.toArray<HTMLElement>('[data-reveal]', scope);
    const clipTargets = revealTargets.filter(
      (el) => el.dataset.reveal === 'slit' || el.dataset.reveal === 'clip'
    );
    for (const el of clipTargets) {
      const fromClip =
        el.dataset.reveal === 'slit'
          ? 'inset(50% 0%)'
          : 'inset(0% 100% 0% 0%)';
      const runClip = () => {
        el.classList.add('is-in');
        gsap.fromTo(
          el,
          { clipPath: fromClip },
          {
            clipPath: 'inset(0% 0%)',
            duration: MOTION_TOKENS.f12,
            ease: MOTION_TOKENS.easeCut,
            clearProps: 'clipPath',
          }
        );
      };
      if (isAboveFold(el)) {
        runClip();
      } else {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',
          once: true,
          onEnter: runClip,
        });
      }
    }

    // 2) Editorial chapter title line reveals (`data-reveal="lines"`)
    const lineTargets = revealTargets.filter((el) => el.dataset.reveal === 'lines');
    for (const el of lineTargets) {
      const runLines = () => {
        el.classList.add('is-in');
        gsap.fromTo(
          el,
          { y: 24, opacity: 0, rotate: 0.8 },
          {
            y: 0,
            opacity: 1,
            rotate: 0,
            duration: 0.56,
            ease: MOTION_TOKENS.easeSlam,
            clearProps: 'transform,opacity',
          }
        );
      };
      if (isAboveFold(el)) {
        runLines();
      } else {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 90%',
          once: true,
          onEnter: runLines,
        });
      }
    }

    // 3) 3D character reveal (`data-reveal="chars"`, e.g. `.contact__email`)
    const charTargets = revealTargets.filter((el) => el.dataset.reveal === 'chars');
    const charRestorers: Array<() => void> = [];
    for (const el of charTargets) {
      const originalText = el.textContent ?? '';
      if (!originalText) continue;
      if (!el.getAttribute('aria-label')) {
        el.setAttribute('aria-label', originalText);
      }
      el.textContent = '';
      const charSpans: HTMLElement[] = [];
      for (const ch of Array.from(originalText)) {
        const span = document.createElement('span');
        span.textContent = ch === ' ' ? '\u00A0' : ch;
        span.style.display = 'inline-block';
        span.style.transformOrigin = '50% 100%';
        span.setAttribute('aria-hidden', 'true');
        el.appendChild(span);
        charSpans.push(span);
      }
      charRestorers.push(() => {
        el.textContent = originalText;
      });

      const runChars = () => {
        el.classList.add('is-in');
        gsap.fromTo(
          charSpans,
          {
            transformPerspective: 420,
            rotateX: -45,
            yPercent: 30,
            opacity: 0,
          },
          {
            transformPerspective: 420,
            rotateX: 0,
            yPercent: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.018,
            ease: MOTION_TOKENS.easeSlam,
            clearProps: 'transform,opacity',
          }
        );
      };
      if (isAboveFold(el)) {
        runChars();
      } else {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 90%',
          once: true,
          onEnter: runChars,
        });
      }
    }

    // 4) Shelf book drop reveal (`data-reveal="drop"`)
    const dropTargets = revealTargets.filter((el) => el.dataset.reveal === 'drop');
    if (dropTargets.length > 0) {
      const dropBatch = (batch: Element[]) => {
        batch.forEach((el) => el.classList.add('is-in'));
        gsap.fromTo(
          batch,
          { y: -32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.46,
            stagger: 0.045,
            ease: MOTION_TOKENS.easeSlam,
            clearProps: 'transform,opacity',
          }
        );
      };
      ScrollTrigger.batch(dropTargets, {
        start: 'top 90%',
        once: true,
        onEnter: dropBatch,
        onEnterBack: dropBatch,
      });
    }

    // 5) Polaroid deal reveal (`data-reveal="deal"`)
    const dealTargets = revealTargets.filter((el) => el.dataset.reveal === 'deal');
    if (dealTargets.length > 0) {
      const dealBatch = (batch: Element[]) => {
        batch.forEach((el) => el.classList.add('is-in'));
        gsap.fromTo(
          batch,
          { y: 26, rotation: -5, opacity: 0 },
          {
            y: 0,
            rotation: 0,
            opacity: 1,
            duration: 0.52,
            stagger: 0.075,
            ease: MOTION_TOKENS.easeSlam,
            clearProps: 'transform,opacity',
          }
        );
      };
      ScrollTrigger.batch(dealTargets, {
        start: 'top 88%',
        once: true,
        onEnter: dealBatch,
        onEnterBack: dealBatch,
      });
    }

    // 6) Receipt paper fold reveal (`data-reveal="fold"`)
    const foldTargets = revealTargets.filter((el) => el.dataset.reveal === 'fold');
    if (foldTargets.length > 0) {
      const foldBatch = (batch: Element[]) => {
        batch.forEach((el) => el.classList.add('is-in'));
        gsap.fromTo(
          batch,
          {
            transformPerspective: 900,
            transformOrigin: '50% 0%',
            rotateX: -16,
            y: 18,
            opacity: 0,
          },
          {
            transformPerspective: 900,
            rotateX: 0,
            y: 0,
            opacity: 1,
            duration: 0.54,
            stagger: 0.06,
            ease: MOTION_TOKENS.easeSlam,
            clearProps: 'transform,opacity',
          }
        );
      };
      ScrollTrigger.batch(foldTargets, {
        start: 'top 90%',
        once: true,
        onEnter: foldBatch,
        onEnterBack: foldBatch,
      });
    }

    // 7) Receipt stamp slam (`data-reveal="stamp"`) — scales down without clobbering CSS rotation
    const stampTargets = revealTargets.filter((el) => el.dataset.reveal === 'stamp');
    if (stampTargets.length > 0) {
      const stampBatch = (batch: Element[]) => {
        batch.forEach((el) => el.classList.add('is-in'));
        gsap.fromTo(
          batch,
          { scale: 2.1, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.38,
            delay: 0.14,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'scale,opacity',
          }
        );
      };
      ScrollTrigger.batch(stampTargets, {
        start: 'top 90%',
        once: true,
        onEnter: stampBatch,
        onEnterBack: stampBatch,
      });
    }

    // 8) Standard fade-up reveals (`data-reveal="up"` / `"fade"`)
    const handledTypes = new Set([
      'slit',
      'clip',
      'lines',
      'chars',
      'drop',
      'deal',
      'fold',
      'stamp',
    ]);
    const fadeUpTargets = revealTargets.filter(
      (el) => !handledTypes.has(el.dataset.reveal ?? '')
    );

    if (fadeUpTargets.length > 0) {
      const revealBatch = (batch: Element[]) => {
        batch.forEach((el) => el.classList.add('is-in'));
        gsap.fromTo(
          batch,
          { y: MOTION_TOKENS.revealDistancePx, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: MOTION_TOKENS.f12,
            ease: MOTION_TOKENS.easeSlam,
            stagger: 0.06,
            overwrite: 'auto',
            clearProps: 'transform,opacity',
          }
        );
      };

      const alreadyVisible: HTMLElement[] = [];
      const pendingBatch: HTMLElement[] = [];
      for (const el of fadeUpTargets) {
        if (isAboveFold(el)) {
          alreadyVisible.push(el);
        } else {
          pendingBatch.push(el);
        }
      }
      if (alreadyVisible.length > 0) {
        revealBatch(alreadyVisible);
      }

      if (pendingBatch.length > 0) {
        ScrollTrigger.batch(pendingBatch, {
          start: 'top 88%',
          once: true,
          onEnter: revealBatch,
          onEnterBack: revealBatch,
        });
      }
    }

    // Case study hero cover 3D perspective tilt scrub (`.case__cover[data-screen="true"]`)
    const caseCovers = gsap.utils.toArray<HTMLElement>('.case__cover[data-screen="true"]', scope);
    for (const cover of caseCovers) {
      const frame = cover.querySelector<HTMLElement>('.case__frame');
      if (!frame) continue;
      gsap.fromTo(
        frame,
        {
          transformPerspective: 1400,
          rotateX: 16,
          scale: 0.9,
          transformOrigin: '50% 35%',
        },
        {
          transformPerspective: 1400,
          rotateX: 0,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: cover,
            start: 'top 95%',
            end: 'center center',
            scrub: true,
          },
        }
      );
    }

    // Case study next-project 3D volume pull scrub (`.nextvol__turn[data-pull="true"]`)
    const nextVols = gsap.utils.toArray<HTMLElement>('.nextvol__turn[data-pull="true"]', scope);
    for (const vol of nextVols) {
      gsap.fromTo(
        vol,
        { x: 70 },
        {
          x: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: vol.closest('.case__next') ?? vol,
            start: 'top bottom',
            end: 'center center',
            scrub: true,
          },
        }
      );
    }

    scope.setAttribute('data-motion-triggers', String(ScrollTrigger.getAll().length));

    self.add(() => () => {
      topbar?.classList.remove('is-stuck');
      document.documentElement.style.removeProperty('--scroll-progress');
      scope.removeAttribute('data-motion-triggers');
      for (const span of inkFillSpans) {
        span.style.removeProperty('--f');
      }
      for (const restore of charRestorers) {
        restore();
      }
    });
  }, scope);
}

export function revealAllImmediately(root: ParentNode = document): void {
  const els = root.querySelectorAll<HTMLElement>('[data-reveal]');
  els.forEach((el) => {
    el.classList.add('is-in');
    el.style.removeProperty('opacity');
    el.style.removeProperty('transform');
    el.style.removeProperty('clip-path');
    el.style.removeProperty('scale');
  });
}
