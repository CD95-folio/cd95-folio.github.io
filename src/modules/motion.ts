import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { buildPathLut, samplePathLut } from './journeyLut';
import type { PortraitController } from './portrait';
import { prefersReducedMotion } from './transitions';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
let mm: gsap.MatchMedia | null = null;
let heroRevealed = false;
let navListenerBound = false;
let areasTrigger: ScrollTrigger | null = null;
let areasCount = 0;
let workTrigger: ScrollTrigger | null = null;
let workCount = 0;

export interface MotionOptions {
  portrait: PortraitController;
  onAreaActivate?: (index: number) => void;
  onWorkActivate?: (index: number) => void;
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

export function scrollToImmediate(top: number): void {
  if (lenis) {
    lenis.scrollTo(top, { immediate: true });
  } else {
    window.scrollTo({ top, behavior: 'auto' });
  }
}

export function animateAreaItems(index: number): void {
  if (prefersReducedMotion()) return;
  if (!window.matchMedia('(min-width: 900px) and (min-height: 500px)').matches) return;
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

export function animateWorkCard(index: number): void {
  if (prefersReducedMotion()) return;
  if (!window.matchMedia('(min-width: 900px) and (min-height: 500px)').matches) return;
  const card = document.querySelectorAll<HTMLElement>('.work-panels article.project')[index];
  if (!card) return;
  const children = card.querySelectorAll<HTMLElement>(':scope > *');
  if (children.length === 0) return;

  gsap.fromTo(
    children,
    { y: 14, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.38,
      stagger: 0.05,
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

export function scrollToWorkIndex(index: number): boolean {
  if (!workTrigger || workCount <= 0) return false;
  const clamped = Math.min(workCount - 1, Math.max(0, index));
  const span = workTrigger.end - workTrigger.start;
  if (span <= 0) return false;
  const targetY = workTrigger.start + ((clamped + 0.18) / workCount) * span;
  if (lenis) {
    lenis.scrollTo(targetY, { duration: 0.72 });
  } else {
    window.scrollTo({ top: targetY, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
  return true;
}

interface SectionBounds {
  id: string;
  top: number;
  bottom: number;
}

let cachedMaxScroll = 1;
let cachedNavVisibleThreshold = 240;
let cachedSectionThreshold = 300;
let cachedSections: SectionBounds[] = [];
let cachedNavLinks: HTMLAnchorElement[] = [];
let lastMeasuredScrollY = -1;
let lastScrolledPastTop: boolean | null = null;
let lastLangScrolled: boolean | null = null;
let lastActiveId: string | null = null;

function measureNavLayout(): void {
  const scrollY = window.scrollY;
  cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  cachedNavVisibleThreshold = Math.min(240, window.innerHeight * 0.42);
  cachedSectionThreshold = window.innerHeight * 0.42;
  cachedNavLinks = Array.from(
    document.querySelectorAll<HTMLAnchorElement>('header nav a[href^="#"], .scroll-nav a[href^="#"]'),
  );
  cachedSections = ['contatti', 'profilo', 'progetti']
    .map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const rect = el.getBoundingClientRect();
      return {
        id,
        top: rect.top + scrollY,
        bottom: rect.bottom + scrollY,
      };
    })
    .filter((item): item is SectionBounds => item !== null);
  lastMeasuredScrollY = -1;
}

function updateActiveNav(force = false): void {
  const scrollY = window.scrollY;
  if (!force && scrollY === lastMeasuredScrollY) return;
  lastMeasuredScrollY = scrollY;

  const scrollProgress = Math.min(1, Math.max(0, scrollY / cachedMaxScroll));
  document.documentElement.style.setProperty('--scroll-p', scrollProgress.toFixed(4));

  const scrolledPastTop = scrollY > cachedNavVisibleThreshold;
  if (scrolledPastTop !== lastScrolledPastTop) {
    lastScrolledPastTop = scrolledPastTop;
    document.querySelector<HTMLElement>('.scroll-nav')?.classList.toggle('is-visible', scrolledPastTop);
  }

  const langScrolled = scrollY > 40;
  if (langScrolled !== lastLangScrolled) {
    lastLangScrolled = langScrolled;
    document.querySelector<HTMLElement>('.lang')?.classList.toggle('is-scrolled', langScrolled);
  }

  let activeId = '';
  for (const section of cachedSections) {
    if (
      section.top - scrollY <= cachedSectionThreshold &&
      section.bottom - scrollY > cachedSectionThreshold * 0.2
    ) {
      activeId = section.id;
    }
  }

  if (!activeId && scrollY > cachedMaxScroll * 0.9 && cachedSections.length > 0) {
    activeId = cachedSections[cachedSections.length - 1].id;
  }

  if (activeId !== lastActiveId || force) {
    lastActiveId = activeId;
    for (const link of cachedNavLinks) {
      const targetId = link.getAttribute('href')?.slice(1) ?? '';
      const isCurrent = Boolean(activeId && targetId === activeId);
      link.classList.toggle('is-current', isCurrent);
      if (isCurrent) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  }
}

export function initMotion(options: MotionOptions): void {
  const { portrait, onAreaActivate, onWorkActivate } = options;
  const calm = prefersReducedMotion();

  if (!navListenerBound) {
    navListenerBound = true;
    measureNavLayout();
    ScrollTrigger.addEventListener('refresh', () => {
      measureNavLayout();
      updateActiveNav(true);
    });
    window.addEventListener(
      'resize',
      () => {
        measureNavLayout();
        updateActiveNav(true);
      },
      { passive: true },
    );
    window.addEventListener('scroll', () => updateActiveNav(), { passive: true });
    document.querySelectorAll<HTMLAnchorElement>('.scroll-nav a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href')?.slice(1);
        const targetEl = targetId ? document.getElementById(targetId) : null;
        if (!targetEl) return;
        e.preventDefault();
        scrollToSection(targetEl);
      });
    });
    updateActiveNav(true);
  }

  if (calm) {
    portrait.startEntry();
    mm?.revert();
    document.querySelectorAll<HTMLElement>('.areas article, .work-panels article.project').forEach((el) => {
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

    const revealTween = gsap.fromTo(
      'h1 i',
      { yPercent: 85, opacity: 0, filter: 'blur(14px)' },
      {
        yPercent: 0,
        opacity: 1,
        filter: 'blur(0px)',
        stagger: 0.045,
        duration: 0.9,
        ease: 'power3.out',
        paused: true,
      },
    );

    let entryLaunched = false;
    const launchHeroEntry = () => {
      if (entryLaunched) return;
      entryLaunched = true;
      window.removeEventListener('scroll', onEarlyScroll);
      ScrollTrigger.refresh();
      requestAnimationFrame(() => {
        revealTween.play(0);
        portrait.startEntry();
      });
    };

    const onEarlyScroll = () => {
      if (window.scrollY > 10) launchHeroEntry();
    };
    window.addEventListener('scroll', onEarlyScroll, { passive: true });

    if (window.scrollY > 10) {
      launchHeroEntry();
    } else {
      const fontsReady = document.fonts ? document.fonts.ready.catch(() => {}) : Promise.resolve();
      const maxPreloadWait = new Promise<void>((resolve) => {
        window.setTimeout(resolve, 450);
      });
      void Promise.race([Promise.all([fontsReady, portrait.ready]), maxPreloadWait]).then(() => {
        launchHeroEntry();
      });
    }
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

    // Continuous scrubbed reveals for Contact blocks (pinned stages animate via their own ScrollTriggers)
    gsap.utils
      .toArray<HTMLElement>('section:not(.hero) > h2, .tabs, .pane')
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

  mm.add('(min-width: 900px) and (min-height: 500px)', () => {
    const areasTrack = document.querySelector<HTMLElement>('.areas-track');
    const areasStage = document.querySelector<HTMLElement>('.areas-stage');
    const areaArticles = gsap.utils.toArray<HTMLElement>('.areas article');
    const areaTabs = gsap.utils.toArray<HTMLElement>('.area-tab');
    areasTrigger = null;
    areasCount = areaArticles.length;

    if (areasTrack && areasStage && areaArticles.length > 0) {
      const areasDistance = areaArticles.length * 240;
      const syncAreasTrack = () => {
        areasTrack.style.minHeight = `${areasStage.offsetHeight + areasDistance}px`;
      };
      syncAreasTrack();

      let currentAreaIndex = -1;
      const setArea = (idx: number) => {
        if (idx === currentAreaIndex) return;
        currentAreaIndex = idx;
        onAreaActivate?.(idx);
      };

      const setTabProgress = (activeIdx: number, localProgress: number) => {
        areaTabs.forEach((tab, i) => {
          const val = i === activeIdx ? Math.max(0.15, localProgress) : i < activeIdx ? 1 : 0;
          tab.style.setProperty('--area-progress', val.toFixed(3));
        });
      };

      setArea(0);
      setTabProgress(0, 0.15);

      areasTrigger = ScrollTrigger.create({
        trigger: areasTrack,
        start: 'top top',
        end: () => `+=${Math.max(1, areasTrack.offsetHeight - areasStage.offsetHeight)}`,
        scrub: true,
        invalidateOnRefresh: true,
        onRefreshInit: syncAreasTrack,
        onUpdate: (self) => {
          const scaled = self.progress * areaArticles.length * 0.999;
          const idx = Math.min(areaArticles.length - 1, Math.max(0, Math.floor(scaled)));
          const localProgress = Math.min(1, Math.max(0, scaled - idx));
          setArea(idx);
          setTabProgress(idx, localProgress);
        },
      });
    }

    const workTrack = document.querySelector<HTMLElement>('.work-track');
    const workStage = document.querySelector<HTMLElement>('.work-stage');
    const workArticles = gsap.utils.toArray<HTMLElement>('.work-panels article.project');
    const workTabs = gsap.utils.toArray<HTMLElement>('.work-tab');
    workTrigger = null;
    workCount = workArticles.length;

    if (workTrack && workStage && workArticles.length > 0) {
      const workDistance = workArticles.length * 260;
      const syncWorkTrack = () => {
        workTrack.style.minHeight = `${workStage.offsetHeight + workDistance}px`;
      };
      syncWorkTrack();

      let currentWorkIndex = -1;
      const setWork = (idx: number) => {
        if (idx === currentWorkIndex) return;
        currentWorkIndex = idx;
        onWorkActivate?.(idx);
      };

      const setWorkTabProgress = (activeIdx: number, localProgress: number) => {
        workTabs.forEach((tab, i) => {
          const val = i === activeIdx ? Math.max(0.2, localProgress) : i < activeIdx ? 1 : 0;
          tab.style.setProperty('--work-progress', val.toFixed(3));
        });
      };

      setWork(0);
      setWorkTabProgress(0, 0.2);

      workTrigger = ScrollTrigger.create({
        trigger: workTrack,
        start: 'top top',
        end: () => `+=${Math.max(1, workTrack.offsetHeight - workStage.offsetHeight)}`,
        scrub: true,
        invalidateOnRefresh: true,
        onRefreshInit: syncWorkTrack,
        onUpdate: (self) => {
          const scaled = self.progress * workArticles.length * 0.999;
          const idx = Math.min(workArticles.length - 1, Math.max(0, Math.floor(scaled)));
          const localProgress = Math.min(1, Math.max(0, scaled - idx));
          setWork(idx);
          setWorkTabProgress(idx, localProgress);
        },
      });
    }

    return () => {
      areasTrigger = null;
      workTrigger = null;
      areasTrack?.style.removeProperty('min-height');
      workTrack?.style.removeProperty('min-height');
      areaTabs.forEach((tab) => tab.style.removeProperty('--area-progress'));
      workTabs.forEach((tab) => tab.style.removeProperty('--work-progress'));
    };
  });

  mm.add('(max-width: 899px), (max-height: 499px)', () => {
    const articles = gsap.utils.toArray<HTMLElement>('.areas article');
    articles.forEach((article) => {
      article.classList.add('is-active');
      const pill = article.querySelector<HTMLElement>('.area-index');
      if (pill) {
        ScrollTrigger.create({
          trigger: pill,
          start: 'top 86%',
          end: 'top 17%',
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

    gsap.utils.toArray<HTMLElement>('.work-panels article.project').forEach((el) => {
      el.classList.add('is-active');
      gsap.fromTo(
        el,
        { scale: 0.95, y: 26, opacity: 0.25 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 98%',
            end: 'top 80%',
            scrub: 0.45,
          },
        },
      );
    });
  });

  mm.add('all', () => {
    const journeyBand = document.querySelector<HTMLElement>('.journey-band');
    const journeyBg = document.querySelector<HTMLElement>('.journey-bg');
    const lineA = document.querySelector<SVGPathElement>('.journey-line--a');
    const lineB = document.querySelector<SVGPathElement>('.journey-line--b');
    const shadowA = document.querySelector<SVGPathElement>('.journey-line--shadow-a');
    const shadowB = document.querySelector<SVGPathElement>('.journey-line--shadow-b');
    const headA = document.querySelector<SVGGElement>('.journey-head--a');
    const headB = document.querySelector<SVGGElement>('.journey-head--b');
    const maskRect = document.getElementById('journey-mask-rect') as SVGRectElement | null;
    const ticks = Array.from(document.querySelectorAll<SVGGElement>('.journey-tick'));

    if (!journeyBand || !journeyBg || !lineA || !lineB) return;

    const lenA = lineA.getTotalLength();
    const lenB = lineB.getTotalLength();
    const lutA = buildPathLut((distance) => lineA.getPointAtLength(distance), lenA, 256);
    const lutB = buildPathLut((distance) => lineB.getPointAtLength(distance), lenB, 256);

    lineA.style.strokeDasharray = `${lenA}`;
    lineB.style.strokeDasharray = `${lenB}`;
    if (shadowA) shadowA.style.strokeDasharray = `${lenA}`;
    if (shadowB) shadowB.style.strokeDasharray = `${lenB}`;

    const applyJourneyProgress = (p: number) => {
      const clamped = Math.min(1, Math.max(0, p));
      const vis =
        clamped < 0.05
          ? clamped / 0.05
          : clamped > 0.96
            ? 1 - ((clamped - 0.96) / 0.04) * 0.35
            : 1;
      journeyBg.style.setProperty('--journey-opacity', vis.toFixed(3));

      const headVis = clamped > 0.015 && clamped < 0.99 ? 1 : 0;
      journeyBg.style.setProperty('--journey-head-opacity', String(headVis));

      const pA = Math.min(1, Math.max(0, clamped / 0.98));
      const pB = Math.min(1, Math.max(0, (clamped - 0.015) / 0.965));
      const offsetA = (lenA * (1 - pA)).toFixed(2);
      const offsetB = (lenB * (1 - pB)).toFixed(2);
      lineA.style.strokeDashoffset = offsetA;
      lineB.style.strokeDashoffset = offsetB;
      if (shadowA) shadowA.style.strokeDashoffset = offsetA;
      if (shadowB) shadowB.style.strokeDashoffset = offsetB;

      const ptA = samplePathLut(lutA, pA);

      if (maskRect) {
        maskRect.setAttribute('height', String(Math.max(85, ptA.y + 4)));
      }

      if (headA) {
        headA.setAttribute('transform', `translate(${ptA.x.toFixed(2)} ${ptA.y.toFixed(2)})`);
      }

      if (headB) {
        const ptB = samplePathLut(lutB, pB);
        headB.setAttribute('transform', `translate(${ptB.x.toFixed(2)} ${ptB.y.toFixed(2)})`);
      }

      for (const tick of ticks) {
        const at = Number(tick.dataset.at ?? '1');
        tick.classList.toggle('is-lit', clamped >= at);
      }
    };

    applyJourneyProgress(0);

    ScrollTrigger.create({
      trigger: journeyBand,
      start: 'top 62%',
      end: 'bottom 88%',
      scrub: 0.2,
      refreshPriority: -1,
      onUpdate: (self) => applyJourneyProgress(self.progress),
    });

    return () => {
      journeyBg.style.removeProperty('--journey-opacity');
      journeyBg.style.removeProperty('--journey-head-opacity');
      lineA.style.removeProperty('stroke-dasharray');
      lineA.style.removeProperty('stroke-dashoffset');
      lineB.style.removeProperty('stroke-dasharray');
      lineB.style.removeProperty('stroke-dashoffset');
      shadowA?.style.removeProperty('stroke-dasharray');
      shadowA?.style.removeProperty('stroke-dashoffset');
      shadowB?.style.removeProperty('stroke-dasharray');
      shadowB?.style.removeProperty('stroke-dashoffset');
      ticks.forEach((t) => t.classList.remove('is-lit'));
    };
  });
}
