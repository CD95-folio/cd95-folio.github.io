import { scrollToImmediate } from './motion';

export function initGlassScrollbar(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (document.querySelector('.page-scrollbar')) return;

  const track = document.createElement('div');
  track.className = 'page-scrollbar';
  track.setAttribute('aria-hidden', 'true');

  const thumb = document.createElement('div');
  thumb.className = 'page-scrollbar-thumb';
  track.appendChild(thumb);
  document.body.appendChild(track);

  let thumbHeight = 48;
  let maxThumbTravel = 0;
  let maxScroll = 0;
  let dragging = false;
  let dragStartY = 0;
  let dragStartScroll = 0;
  let rafId = 0;

  const measureAndPosition = () => {
    rafId = 0;
    const viewportH = window.innerHeight;
    const scrollH = document.documentElement.scrollHeight;
    maxScroll = Math.max(0, scrollH - viewportH);

    if (maxScroll <= 1) {
      track.classList.add('is-hidden');
      return;
    }

    track.classList.remove('is-hidden');
    const trackRect = track.getBoundingClientRect();
    const trackH = trackRect.height || Math.max(1, viewportH - 12);

    thumbHeight = Math.max(46, Math.min(trackH * 0.45, Math.round((viewportH / scrollH) * trackH)));
    maxThumbTravel = Math.max(0, trackH - thumbHeight);

    const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    const offsetY = progress * maxThumbTravel;

    thumb.style.height = `${thumbHeight}px`;
    thumb.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0)`;
  };

  const scheduleUpdate = () => {
    if (rafId) return;
    rafId = window.requestAnimationFrame(measureAndPosition);
  };

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(scheduleUpdate);
    ro.observe(document.documentElement);
  }

  thumb.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || maxScroll <= 0 || maxThumbTravel <= 0) return;
    e.preventDefault();
    e.stopPropagation();
    dragging = true;
    dragStartY = e.clientY;
    dragStartScroll = window.scrollY;
    track.classList.add('is-dragging');
    thumb.setPointerCapture(e.pointerId);
  });

  thumb.addEventListener('pointermove', (e) => {
    if (!dragging || maxThumbTravel <= 0) return;
    const deltaY = e.clientY - dragStartY;
    const nextScroll = Math.min(
      maxScroll,
      Math.max(0, dragStartScroll + (deltaY / maxThumbTravel) * maxScroll),
    );
    scrollToImmediate(nextScroll);
  });

  const endDrag = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    track.classList.remove('is-dragging');
    if (thumb.hasPointerCapture(e.pointerId)) {
      thumb.releasePointerCapture(e.pointerId);
    }
  };

  thumb.addEventListener('pointerup', endDrag);
  thumb.addEventListener('pointercancel', endDrag);

  track.addEventListener('pointerdown', (e) => {
    if (e.target !== track || e.button !== 0 || maxScroll <= 0 || maxThumbTravel <= 0) return;
    e.preventDefault();
    const rect = track.getBoundingClientRect();
    const clickY = e.clientY - rect.top - thumbHeight / 2;
    const ratio = Math.min(1, Math.max(0, clickY / maxThumbTravel));
    scrollToImmediate(ratio * maxScroll);
  });

  measureAndPosition();
}
