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
let areasTrigger: ScrollTrigger | null = null;
let areasCount = 0;

export interface MotionOptions {
  portrait: PortraitController;
  onAreaActivate?: (index: number) => void;
}

export function refreshMotion(): void {
  ScrollTrigger.refresh();
}

export function setScrollLocked(locked: boolean): void {
  document.documentElement.classList.toggle('scroll-locked', locked);
  document.body.classList.toggle('scroll-locked', locked);
  if (!lenis) return;
  if (locked) {
    lenis.stop();
  } else {
    lenis.start();
  }
}

export function scrollToSection(el: HTMLElement): void {
  if (lenis) {
    lenis.scrollTo(el, { duration: 0.9 });
  } else {
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
}

export function animateAreaItems(index: number): void {
  if (prefersReducedMotion()) return;
  if (!window.matchMedia('(min-width: 900px) and (min-height: 600px)').matches) return;
  const article = document.querySelectorAll<HTMLElement>('.areas-panels article')[index];
  if (!article) return;
  const items = article.querySelectorAll<HTMLElement>('li');
  if (items.length === 0) return;

  gsap.fromTo(
    items,
    { y: 12, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.36,
      stagger: 0.045,
      ease: 'power2.out',
      overwrite: 'auto',
    },
  );
}

export function scrollToAreaIndex(index: number): boolean {
  if (!areasTrigger || areasCount <= 0) return false;
  const clamped = Math.min(areasCount - 1, Math.max(0, index));
  const span = areasTrigger.end - areasTrigger.start;
  if (span <= 0) return false;
  const targetY = areasTrigger.start + ((clamped + 0.12) / areasCount) * span;
  if (lenis) {
    lenis.scrollTo(targetY, { duration: 0.72 });
  } else {
    window.scrollTo({ top: targetY, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
  return true;
}

function updateActiveNav(): void {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
  document.documentElement.style.setProperty('--scroll-p', scrollProgress.toFixed(4));

  const scrollNav = document.querySelector<HTMLElement>('.scroll-nav');
  if (scrollNav) {
    scrollNav.classList.toggle('is-visible', window.scrollY > Math.min(240, window.innerHeight * 0.42));
  }

  const navLinks = document.querySelectorAll<HTMLAnchorElement>('header nav a[href^="#"], .scroll-nav a[href^="#"]');
  const sections = ['contatti', 'profilo', 'progetti']
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => Boolean(el));

  const threshold = window.innerHeight * 0.42;
  let activeId = '';

  for (const section of sections) {
    const rect = section.getBoundingClientRect();
    if (rect.top <= threshold && rect.bottom > threshold * 0.2) {
      activeId = section.id;
    }
  }

  if (!activeId && window.scrollY > maxScroll * 0.9 && sections.length > 0) {
    activeId = sections[sections.length - 1].id;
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
    document.querySelectorAll<HTMLAnchorElement>('.scroll-nav a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href')?.slice(1);
        const targetEl = targetId ? document.getElementById(targetId) : null;
        if (!targetEl) return;
        e.preventDefault();
        scrollToSection(targetEl);
      });
    });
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
      { yPercent: 85, opacity: 0, filter: 'blur(14px)' },
      {
        yPercent: 0,
        opacity: 1,
        filter: 'blur(0px)',
        stagger: 0.045,
        duration: 0.9,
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
        portrait.setScrollBlur(p * 0.5, 1 + p * 0.18);
      },
    };

    gsap.to('.me:not(.me-gl)', {
      scale: 1.18,
      transformOrigin: '50% 100%',
      scrollTrigger: heroTrigger,
    });

    gsap.fromTo(
      'h1',
      { yPercent: 0, opacity: 1, filter: 'blur(0px)', letterSpacing: '-0.02em' },
      {
        yPercent: -35,
        opacity: 0.15,
        filter: 'blur(8px)',
        letterSpacing: '0.02em',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      },
    );

    // Continuous scrubbed text/block reveals that replay smoothly up & down without staying blurry
    gsap.utils
      .toArray<HTMLElement>('section:not(.hero) > h2, .areas-nav > h2, .project > *, .tabs, .pane')
      .forEach((el) => {
        gsap.fromTo(
          el,
          { y: 42, opacity: 0.15, filter: 'blur(8px)' },
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 99%',
              end: 'top 85%',
              scrub: 0.45,
            },
          },
        );
      });

    gsap.utils.toArray<HTMLElement>('.project').forEach((el) => {
      gsap.fromTo(
        el,
        { scale: 0.94 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 99%',
            end: 'top 82%',
            scrub: 0.45,
          },
        },
      );
    });

    gsap.utils.toArray<HTMLElement>('footer p').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 20, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 100%',
            end: 'bottom 98%',
            scrub: 0.35,
          },
        },
      );
    });
  });

  mm.add('(min-width: 900px) and (min-height: 600px)', () => {
    const stage = document.querySelector<HTMLElement>('.areas-stage');
    const articles = gsap.utils.toArray<HTMLElement>('.areas article');
    const tabs = gsap.utils.toArray<HTMLElement>('.area-tab');
    areasTrigger = null;
    areasCount = articles.length;
    if (!stage || articles.length === 0) return;

    let currentIndex = -1;
    const setActive = (idx: number) => {
      if (idx === currentIndex) return;
      currentIndex = idx;
      onAreaActivate?.(idx);
    };

    const setTabProgress = (activeIdx: number, localProgress: number) => {
      tabs.forEach((tab, i) => {
        const val = i === activeIdx ? Math.max(0.12, localProgress) : i < activeIdx ? 1 : 0;
        tab.style.setProperty('--area-progress', val.toFixed(3));
      });
      articles.forEach((article, i) => {
        const pill = article.querySelector<HTMLElement>('.area-index');
        if (pill) {
          pill.classList.toggle('is-shown', i === activeIdx && localProgress < 0.42);
        }
      });
    };

    setActive(0);
    setTabProgress(0, 0.12);

    areasTrigger = ScrollTrigger.create({
      trigger: stage,
      start: 'top top',
      end: `+=${articles.length * 460}`,
      pin: true,
      anticipatePin: 1,
      scrub: true,
      onUpdate: (self) => {
        const scaled = self.progress * articles.length * 0.999;
        const idx = Math.min(articles.length - 1, Math.max(0, Math.floor(scaled)));
        const localProgress = Math.min(1, Math.max(0, scaled - idx));
        setActive(idx);
        setTabProgress(idx, localProgress);
      },
      onLeave: () => {
        articles.forEach((article) => article.querySelector('.area-index')?.classList.remove('is-shown'));
      },
      onLeaveBack: () => {
        articles.forEach((article) => article.querySelector('.area-index')?.classList.remove('is-shown'));
      },
    });

    return () => {
      areasTrigger = null;
      tabs.forEach((tab) => tab.style.removeProperty('--area-progress'));
      articles.forEach((article) => article.querySelector('.area-index')?.classList.remove('is-shown'));
    };
  });

  mm.add('(max-width: 899px), (max-height: 599px)', () => {
    const articles = gsap.utils.toArray<HTMLElement>('.areas article');
    articles.forEach((article) => {
      article.classList.add('is-active');
      const pill = article.querySelector<HTMLElement>('.area-index');
      if (pill) {
        ScrollTrigger.create({
          trigger: article,
          start: 'top 82%',
          end: 'top 28%',
          onEnter: () => pill.classList.add('is-shown'),
          onEnterBack: () => pill.classList.add('is-shown'),
          onLeave: () => pill.classList.remove('is-shown'),
          onLeaveBack: () => pill.classList.remove('is-shown'),
        });
      }

      const items = article.querySelectorAll<HTMLElement>('h3, li');
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { y: 28, opacity: 0.15, filter: 'blur(6px)' },
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            ease: 'none',
            scrollTrigger: {
              trigger: item,
              start: 'top 99%',
              end: 'top 86%',
              scrub: 0.4,
            },
          },
        );
      });
    });
  });
}
