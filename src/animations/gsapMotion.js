import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Configures bidirectional GSAP ScrollTrigger choreography:
 * - Works smoothly top-to-bottom (scroll down) and bottom-to-top (scroll up)
 * - Adapts displacements & parallax across mobile, desktop, and 4K (1920px–3840px)
 * - Respects prefers-reduced-motion automatically
 */
export function initBidirectionalMotion(scopeEl) {
  if (!scopeEl || typeof window === 'undefined') return () => {};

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

      // 1. Immediate Hero Entry Timeline (runs once per page load; never re-hides on resize)
      const heroItems = scopeEl.querySelectorAll('[data-gsap="hero-stagger"]');
      if (heroItems.length > 0 && !scopeEl.dataset.heroAnimated) {
        scopeEl.dataset.heroAnimated = 'true';
        gsap.fromTo(
          heroItems,
          { y: travelY * 0.6, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      } else if (heroItems.length > 0) {
        gsap.set(heroItems, { opacity: 1, y: 0, clearProps: 'transform' });
      }

      const heroMedia = scopeEl.querySelectorAll('[data-gsap="hero-media"]');
      if (heroMedia.length > 0 && !scopeEl.dataset.heroMediaAnimated) {
        scopeEl.dataset.heroMediaAnimated = 'true';
        gsap.fromTo(heroMedia, { scale: 1.06 }, { scale: 1, duration: 1.2, ease: 'power2.out' });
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
      const parallaxEls = scopeEl.querySelectorAll('[data-gsap="parallax"]');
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

      // 4. Bidirectional Scrubbed Horizontal Drift
      const scrubXEls = scopeEl.querySelectorAll('[data-gsap="scrub-x"]');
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

      // 5. Bidirectional Section Reveals (scroll down & scroll up)
      const reveals = scopeEl.querySelectorAll('[data-gsap="reveal"]');
      reveals.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const alreadyVisible = rect.top < window.innerHeight * 0.96;
        if (!alreadyVisible) {
          gsap.set(el, { opacity: 0, y: travelY });
        } else {
          gsap.set(el, { opacity: 1, y: 0 });
        }

        ScrollTrigger.create({
          trigger: el,
          start: 'top 95%',
          end: 'bottom 8%',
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
            gsap.to(el, {
              y: -travelY * 0.45,
              opacity: 0.25,
              duration: 0.4,
              ease: 'power2.in',
              overwrite: 'auto',
            });
          },
          onLeaveBack: () => {
            gsap.to(el, {
              y: travelY * 0.65,
              opacity: 0,
              duration: 0.4,
              ease: 'power2.in',
              overwrite: 'auto',
            });
          },
        });
      });

      // 6. Bidirectional Clip-Path Image Curtains
      const curtains = scopeEl.querySelectorAll('[data-gsap="curtain"]');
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

      // 7. Bidirectional Batch Staggered Cards
      const grids = scopeEl.querySelectorAll('[data-gsap="stagger-grid"]');
      grids.forEach((grid) => {
        const items = Array.from(grid.querySelectorAll('[data-gsap-item]'));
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
