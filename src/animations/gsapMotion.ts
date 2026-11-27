import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Configures cohesive bidirectional GSAP ScrollTrigger choreography:
 * - Works smoothly both top-to-bottom (scroll down) and bottom-to-top (scroll up)
 * - Adapts displacements & parallax across mobile, desktop, and 4K viewports
 * - Respects prefers-reduced-motion automatically
 */
export function initBidirectionalMotion(scopeEl: HTMLElement | null) {
  if (!scopeEl) return () => {};

  const mm = gsap.matchMedia();

  mm.add(
    {
      isDesktop: '(min-width: 768px) and (max-width: 1919px)',
      is4K: '(min-width: 1920px)',
      isMobile: '(max-width: 767px)',
      reduceMotion: '(prefers-reduced-motion: reduce)',
    },
    (context) => {
      const { is4K, isMobile, reduceMotion } = context.conditions ?? {};

      if (reduceMotion) {
        gsap.set(scopeEl.querySelectorAll('[data-gsap]'), {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          clearProps: 'clipPath,transform',
        });
        return;
      }

      const travelY = is4K ? 46 : isMobile ? 22 : 34;
      const parallaxSpan = is4K ? 9 : isMobile ? 4 : 6.5;

      // 1. Immediate Hero Entry Timeline
      const heroItems = scopeEl.querySelectorAll('[data-gsap="hero-stagger"]');
      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          { y: travelY * 0.85, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }

      const heroMedia = scopeEl.querySelectorAll('[data-gsap="hero-media"]');
      if (heroMedia.length > 0) {
        gsap.fromTo(
          heroMedia,
          { scale: 1.07 },
          { scale: 1, duration: 1.4, ease: 'power2.out' }
        );
      }

      // 2. Top Global Scroll Progress Bar (reversible 0 <-> 1)
      const progressBars = document.querySelectorAll('[data-gsap-global="progress"]');
      progressBars.forEach((bar) => {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.25,
            },
          }
        );
      });

      // 3. Bidirectional Scrubbed Parallax (reverses cleanly top-to-bottom & bottom-to-top)
      const parallaxEls = scopeEl.querySelectorAll<HTMLElement>('[data-gsap="parallax"]');
      parallaxEls.forEach((el) => {
        const speedAttr = Number(el.dataset.speed ?? '1');
        const shift = parallaxSpan * speedAttr;
        gsap.fromTo(
          el,
          { yPercent: -shift },
          {
            yPercent: shift,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      // 4. Bidirectional Scrubbed Horizontal Drift (shifts left on scroll down, right on scroll up)
      const scrubXEls = scopeEl.querySelectorAll<HTMLElement>('[data-gsap="scrub-x"]');
      scrubXEls.forEach((el) => {
        const dir = Number(el.dataset.dir ?? '-1');
        const dist = (is4K ? 120 : isMobile ? 36 : 72) * dir;
        gsap.fromTo(
          el,
          { x: -dist * 0.4 },
          {
            x: dist,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      });

      // 5. Bidirectional Section Reveals: plays forward scrolling DOWN, plays reverse entrance scrolling UP
      const reveals = scopeEl.querySelectorAll<HTMLElement>('[data-gsap="reveal"]');
      reveals.forEach((el) => {
        gsap.set(el, { opacity: 0, y: travelY });

        ScrollTrigger.create({
          trigger: el,
          start: 'top 90%',
          end: 'bottom 10%',
          onEnter: () => {
            gsap.fromTo(
              el,
              { y: travelY, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.78, ease: 'power3.out', overwrite: 'auto' }
            );
          },
          onEnterBack: () => {
            gsap.fromTo(
              el,
              { y: -travelY * 0.75, opacity: 0.15 },
              { y: 0, opacity: 1, duration: 0.72, ease: 'power3.out', overwrite: 'auto' }
            );
          },
          onLeave: () => {
            gsap.to(el, { y: -travelY * 0.45, opacity: 0.25, duration: 0.4, ease: 'power2.in', overwrite: 'auto' });
          },
          onLeaveBack: () => {
            gsap.to(el, { y: travelY * 0.65, opacity: 0, duration: 0.4, ease: 'power2.in', overwrite: 'auto' });
          },
        });
      });

      // 6. Bidirectional Clip-Path Image Curtains (scrubbed gently both ways)
      const curtains = scopeEl.querySelectorAll<HTMLElement>('[data-gsap="curtain"]');
      curtains.forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(8% 0% 8% 0%)', scale: 1.05 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              end: 'bottom 14%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );
      });

      // 7. Bidirectional Batch Staggered Cards (Product grids, Category strips, Pillars)
      const grids = scopeEl.querySelectorAll<HTMLElement>('[data-gsap="stagger-grid"]');
      grids.forEach((grid) => {
        const items = Array.from(grid.querySelectorAll<HTMLElement>('[data-gsap-item]'));
        if (items.length === 0) return;

        gsap.set(items, { opacity: 0, y: travelY });

        ScrollTrigger.batch(items, {
          start: 'top 90%',
          end: 'bottom 8%',
          onEnter: (batch) => {
            gsap.fromTo(
              batch,
              { y: travelY, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.7,
                stagger: { each: 0.08, from: 'start' },
                ease: 'power3.out',
                overwrite: 'auto',
              }
            );
          },
          onEnterBack: (batch) => {
            gsap.fromTo(
              batch,
              { y: -travelY * 0.7, opacity: 0.15 },
              {
                y: 0,
                opacity: 1,
                duration: 0.65,
                stagger: { each: 0.07, from: 'end' },
                ease: 'power3.out',
                overwrite: 'auto',
              }
            );
          },
          onLeave: (batch) => {
            gsap.to(batch, {
              y: -travelY * 0.35,
              opacity: 0.25,
              duration: 0.35,
              overwrite: 'auto',
            });
          },
          onLeaveBack: (batch) => {
            gsap.to(batch, {
              y: travelY * 0.55,
              opacity: 0,
              duration: 0.35,
              overwrite: 'auto',
            });
          },
        });
      });

      ScrollTrigger.refresh();
    },
    scopeEl
  );

  return () => {
    mm.revert();
  };
}
