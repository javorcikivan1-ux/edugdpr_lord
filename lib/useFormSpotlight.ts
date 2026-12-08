import { useEffect, useRef } from 'react';

export function useFormSpotlight(cardId: string) {
  const cleanup = useRef<(() => void) | null>(null);
  useEffect(() => () => cleanup.current?.(), []);

  return () => {
    cleanup.current?.();
    const card = document.getElementById(cardId);
    if (!card) return;

    const spotlight = document.createElement('div');
    spotlight.setAttribute('aria-hidden', 'true');
    spotlight.style.cssText = 'position:fixed;pointer-events:none;z-index:3000;opacity:0;box-shadow:0 0 0 200vmax rgba(0,29,53,.28);transition:opacity 180ms ease';
    spotlight.style.borderRadius = getComputedStyle(card).borderRadius;
    document.body.append(spotlight);

    let timer: number;
    let visible = false;
    const reveal = () => {
      const { left, top, width, height } = card.getBoundingClientRect();
      Object.assign(spotlight.style, {
        left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px`, opacity: '1',
      });
      visible = true;
    };
    const dismiss = () => {
      window.clearTimeout(timer);
      spotlight.remove();
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', dismiss);
      window.removeEventListener('wheel', dismiss);
      window.removeEventListener('touchmove', dismiss);
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
      cleanup.current = null;
    };
    const onScroll = () => {
      if (visible) return dismiss();
      window.clearTimeout(timer);
      timer = window.setTimeout(reveal, 120);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !card.contains(event.target)) dismiss();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Tab') dismiss();
    };

    cleanup.current = dismiss;
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', dismiss);
    window.addEventListener('wheel', dismiss, { passive: true });
    window.addEventListener('touchmove', dismiss, { passive: true });
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    card.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' });
    onScroll();
  };
}
