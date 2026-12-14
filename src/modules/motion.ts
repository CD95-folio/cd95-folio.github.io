import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import type { PortraitController } from './portrait';
import { prefersReducedMotion } from './transitions';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
let mm: gsap.MatchMedia | null = null;
let heroRevealed = false;
let navListenerBound = false;

export interface MotionOptions {
  portrait: PortraitController;
  onAreaActivate?: (index: number) => void;
}

export function refreshMotion(): void {
  ScrollTrigger.refresh();
}

export function setScrollLocked(locked: boolean): void {
  document.documentElement.classList.toggle('scroll-locked', locked);
  if (!lenis) return;
  if (locked) {
    lenis.stop();
  } else {
    lenis.start();
  }
}

function updateActiveNav(): void {
  const navLinks = document.querySelectorAll<HTMLAnchorElement>('header nav a[href^="#"]');
  const sections = ['contatti', 'profilo', 'progetti']
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => Boolean(el));

  const threshold = window.innerHeight * 0.42;
  let activeId = '';

  for (const section of sections) {
    const rect = section.getBoundingClientRect();
    if (rect.top <= threshold && rect.bottom > threshold * 0.35) {
      activeId = section.id;
    }
  }

  navLinks.forEach((link) => {
    const targetId = link.getAttribute('href')?.slice(1) ?? '';
    const isCurrent = Boolean(activeId && targetId === activeId);
    link.classList.toggle('is-current', isCurrent);
    if (isCurrent) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

export function initMotion(options: MotionOptions): void {
  const { portrait, onAreaActivate } = options;
  const calm = prefersReducedMotion();

  if (!navListenerBound) {
    navListenerBound = true;
    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();
  }

  if (calm) {
    mm?.revert();
    document.querySelectorAll<HTMLElement>('.areas article').forEach((el) => {
      el.classList.add('is-active');
    });
    return;
  }

  if (!lenis) {
    lenis = new Lenis({
      anchors: true,
      prevent: (node: HTMLElement) => Boolean(node.closest?.('#drawer, dialog, .chips, iframe')),
    });
    lenis.on('scroll', () => {
      ScrollTrigger.update();
      updateActiveNav();
    });
    gsap.ticker.add((time) => {
      lenis?.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  if (!heroRevealed) {
    heroRevealed = true;
    document.querySelectorAll<HTMLElement>('h1 span').forEach((span) => {
      const text = span.textContent ?? '';
      span.innerHTML = [...text].map((ch) => `<i>${ch}</i>`).join('');
    });
    gsap.fromTo(
      'h1 i',
      { yPercent: 75, opacity: 0, filter: 'blur(12px)' },
      {
        yPercent: 0,
        opacity: 1,
        filter: 'blur(0px)',
        stagger: 0.04,
        duration: 0.85,
        ease: 'power3.out',
      },
    );
  }

  mm?.revert();
  mm = gsap.matchMedia();

  mm.add('all', () => {
    const heroTrigger: ScrollTrigger.Vars = {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        portrait.setScrollBlur(p * 0.45, 1 + p * 0.16);
      },
    };

    gsap.to('.me:not(.me-gl)', {
      scale: 1.16,
      transformOrigin: '50% 100%',
      scrollTrigger: heroTrigger,
    });

    gsap.fromTo(
      'h1',
      { yPercent: 0, opacity: 1, filter: 'blur(0px)' },
      {
        yPercent: -30,
        opacity: 0.18,
        filter: 'blur(6px)',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      },
    );

    gsap.utils
      .toArray<HTMLElement>('section:not(.hero) > h2, .project > *, .tabs, .pane')
      .forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0, filter: 'blur(6px)' },
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.55,
            ease: 'power2.out',
            clearProps: 'filter,transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              toggleActions: 'play none none none',
            },
          },
        );
      });

    gsap.utils.toArray<HTMLElement>('.project').forEach((el) => {
      gsap.fromTo(
        el,
        { scale: 0.96 },
        {
          scale: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 94%',
            toggleActions: 'play none none none',
          },
        },
      );
    });
  });

  mm.add('(min-width: 900px) and (min-height: 600px)', () => {
    const stage = document.querySelector<HTMLElement>('.areas-stage');
    const articles = gsap.utils.toArray<HTMLElement>('.areas article');
    if (!stage || articles.length === 0) return;

    let currentIndex = -1;
    const setActive = (idx: number) => {
      if (idx === currentIndex) return;
      currentIndex = idx;
      onAreaActivate?.(idx);
    };

    setActive(0);

    ScrollTrigger.create({
      trigger: stage,
      start: 'top top',
      end: `+=${articles.length * 420}`,
      pin: true,
      anticipatePin: 1,
      scrub: true,
      onUpdate: (self) => {
        const idx = Math.min(
          articles.length - 1,
          Math.max(0, Math.floor(self.progress * articles.length * 0.999)),
        );
        setActive(idx);
      },
    });
  });

  mm.add('(max-width: 899px), (max-height: 599px)', () => {
    const articles = gsap.utils.toArray<HTMLElement>('.areas article');
    articles.forEach((article) => {
      article.classList.add('is-active');
      gsap.fromTo(
        article,
        { y: 24, opacity: 0, filter: 'blur(4px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.5,
          ease: 'power2.out',
          clearProps: 'filter,transform',
          scrollTrigger: {
            trigger: article,
            start: 'top 94%',
            toggleActions: 'play none none none',
          },
        },
      );
    });
  });
}
