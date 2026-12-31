import { useEffect } from 'react';

const EASE_DECAY = 0.095;
const MIN_DELTA = 0.45;
const DEFAULT_SCROLL_DURATION_MS = 780;

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function getMaxScrollY(): number {
  return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function normalizeWheelDelta(event: WheelEvent): number {
  if (event.deltaMode === 1) return event.deltaY * 16;
  if (event.deltaMode === 2) return event.deltaY * window.innerHeight;
  return event.deltaY;
}

function canElementScroll(el: HTMLElement, deltaY: number): boolean {
  const style = window.getComputedStyle(el);
  const overflowY = style.overflowY;
  const isScrollable = overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay';
  if (!isScrollable) return false;
  if (el.scrollHeight <= el.clientHeight + 1) return false;

  const atTop = el.scrollTop <= 0;
  const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
  if (deltaY < 0 && !atTop) return true;
  if (deltaY > 0 && !atBottom) return true;
  return false;
}

function hasScrollableAncestor(target: EventTarget | null, deltaY: number): boolean {
  if (document.body.style.overflow === 'hidden') return true;
  let node = target instanceof HTMLElement ? target : null;
  while (node && node !== document.body && node !== document.documentElement) {
    if (
      node.tagName === 'TEXTAREA' ||
      node.tagName === 'SELECT' ||
      node.getAttribute('role') === 'dialog' ||
      node.getAttribute('aria-modal') === 'true'
    ) {
      if (node.scrollHeight > node.clientHeight + 1 || node.tagName === 'TEXTAREA' || node.tagName === 'SELECT') {
        return true;
      }
    }
    if (canElementScroll(node, deltaY)) return true;
    node = node.parentElement;
  }
  return false;
}

function getElementScrollTargetY(target: HTMLElement): number {
  const computed = window.getComputedStyle(target);
  const parsedMargin = parseFloat(computed.scrollMarginTop);
  const marginTop = Number.isFinite(parsedMargin) && parsedMargin > 0 ? Math.max(parsedMargin, 72) : 80;
  const rectTop = target.getBoundingClientRect().top + window.scrollY;
  return clamp(rectTop - marginTop, 0, getMaxScrollY());
}

let cancelActiveScroll: (() => void) | null = null;
let syncWheelTarget: ((y: number) => void) | null = null;

export function smoothScrollToY(targetY: number, duration = DEFAULT_SCROLL_DURATION_MS): void {
  const clamped = clamp(targetY, 0, getMaxScrollY());

  if (cancelActiveScroll) {
    cancelActiveScroll();
    cancelActiveScroll = null;
  }

  if (prefersReducedMotion()) {
    window.scrollTo({ top: clamped, behavior: 'auto' });
    syncWheelTarget?.(clamped);
    return;
  }

  const startY = window.scrollY;
  const distance = clamped - startY;
  if (Math.abs(distance) < 1) {
    syncWheelTarget?.(clamped);
    return;
  }

  const startTime = performance.now();
  const adjustedDuration = clamp(Math.abs(distance) * 0.42, 420, Math.max(duration, 420));
  let rafId = 0;
  let cancelled = false;

  const stop = () => {
    cancelled = true;
    if (rafId) cancelAnimationFrame(rafId);
    cancelActiveScroll = null;
  };

  cancelActiveScroll = stop;

  const step = (now: number) => {
    if (cancelled) return;
    const progress = clamp((now - startTime) / adjustedDuration, 0, 1);
    const eased = easeOutCubic(progress);
    const nextY = startY + distance * eased;

    window.scrollTo({ top: nextY, behavior: 'instant' as ScrollBehavior });
    syncWheelTarget?.(nextY);

    if (progress < 1) {
      rafId = requestAnimationFrame(step);
    } else {
      cancelActiveScroll = null;
    }
  };

  rafId = requestAnimationFrame(step);
}

export function smoothScrollToElement(target: HTMLElement | null): void {
  if (!target) return;
  smoothScrollToY(getElementScrollTargetY(target));
}

export function useSmoothScroll(): void {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const root = document.documentElement;
    root.classList.add('is-smooth-scroll-active');

    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let wheelRafId = 0;
    let isAnimatingWheel = false;

    const stopWheelAnimation = () => {
      if (wheelRafId) cancelAnimationFrame(wheelRafId);
      wheelRafId = 0;
      isAnimatingWheel = false;
      targetY = window.scrollY;
      currentY = window.scrollY;
    };

    syncWheelTarget = (y: number) => {
      targetY = y;
      currentY = y;
    };

    const tickWheel = () => {
      const delta = targetY - currentY;
      if (Math.abs(delta) <= MIN_DELTA) {
        currentY = targetY;
        window.scrollTo({ top: currentY, behavior: 'instant' as ScrollBehavior });
        wheelRafId = 0;
        isAnimatingWheel = false;
        return;
      }

      currentY += delta * EASE_DECAY;
      window.scrollTo({ top: currentY, behavior: 'instant' as ScrollBehavior });
      wheelRafId = requestAnimationFrame(tickWheel);
    };

    const handleWheel = (event: WheelEvent) => {
      if (prefersReducedMotion()) return;
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;

      const deltaY = normalizeWheelDelta(event);
      if (deltaY === 0) return;

      if (hasScrollableAncestor(event.target, deltaY)) return;

      event.preventDefault();

      if (cancelActiveScroll) {
        cancelActiveScroll();
        targetY = window.scrollY;
        currentY = window.scrollY;
      }

      if (!isAnimatingWheel) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }

      targetY = clamp(targetY + deltaY, 0, getMaxScrollY());

      if (!isAnimatingWheel) {
        isAnimatingWheel = true;
        wheelRafId = requestAnimationFrame(tickWheel);
      }
    };

    const handleAnchorClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#' || href.length < 2) return;

      const targetId = decodeURIComponent(href.slice(1));
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      event.preventDefault();
      stopWheelAnimation();
      if (window.location.hash !== href) {
        window.history.pushState(null, '', href);
      }
      smoothScrollToElement(targetEl);
    };

    const handleUserInterrupt = () => {
      if (cancelActiveScroll) cancelActiveScroll();
      if (isAnimatingWheel) stopWheelAnimation();
    };

    const handleResize = () => {
      const maxY = getMaxScrollY();
      targetY = clamp(targetY, 0, maxY);
      currentY = clamp(currentY, 0, maxY);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    document.addEventListener('click', handleAnchorClick);
    window.addEventListener('touchstart', handleUserInterrupt, { passive: true });
    window.addEventListener('mousedown', handleUserInterrupt, { passive: true });
    window.addEventListener('keydown', handleUserInterrupt, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      root.classList.remove('is-smooth-scroll-active');
      syncWheelTarget = null;
      if (cancelActiveScroll) cancelActiveScroll();
      stopWheelAnimation();
      window.removeEventListener('wheel', handleWheel);
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('touchstart', handleUserInterrupt);
      window.removeEventListener('mousedown', handleUserInterrupt);
      window.removeEventListener('keydown', handleUserInterrupt);
      window.removeEventListener('resize', handleResize);
    };
  }, []);
}

export function useScrollReveal(): void {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;

    const main = document.getElementById('konten-utama');
    if (!main) return;

    const targets = Array.from(main.children).slice(2) as HTMLElement[];
    if (targets.length === 0) return;

    const viewportHeight = window.innerHeight || 900;

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportHeight * 0.92) {
        el.classList.add('reveal-on-scroll', 'is-revealed');
      } else {
        el.classList.add('reveal-on-scroll');
      }
    });

    const revealPassedOrVisible = () => {
      const vh = window.innerHeight || 900;
      for (const el of targets) {
        if (!el.classList.contains('is-revealed') && el.getBoundingClientRect().top < vh - 24) {
          el.classList.add('is-revealed');
          observer.unobserve(el);
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        }
      },
      {
        rootMargin: '0px 0px -24px 0px',
        threshold: 0,
      },
    );

    targets.forEach((el) => {
      if (!el.classList.contains('is-revealed')) {
        observer.observe(el);
      }
    });

    window.addEventListener('scroll', revealPassedOrVisible, { passive: true });
    revealPassedOrVisible();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealPassedOrVisible);
    };
  }, []);
}
