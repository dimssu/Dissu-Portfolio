import { gsap, prefersReducedMotion } from './gsap';

/**
 * Delegated magnetic hover for elements tagged [data-magnetic]:
 * they lean toward the cursor and spring back on exit.
 */
export const initMagnetic = () => {
  if (
    typeof window === 'undefined' ||
    !window.matchMedia('(pointer: fine)').matches ||
    prefersReducedMotion()
  ) {
    return () => {};
  }

  let current: HTMLElement | null = null;
  const strength = 0.3;

  const release = (el: HTMLElement) =>
    gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.45)' });

  const onMove = (e: MouseEvent) => {
    const target =
      e.target instanceof Element
        ? (e.target.closest('[data-magnetic]') as HTMLElement | null)
        : null;

    if (target !== current) {
      if (current) release(current);
      current = target;
    }
    if (current) {
      const r = current.getBoundingClientRect();
      gsap.to(current, {
        x: (e.clientX - (r.left + r.width / 2)) * strength,
        y: (e.clientY - (r.top + r.height / 2)) * strength,
        duration: 0.3,
        ease: 'power3.out',
      });
    }
  };

  window.addEventListener('mousemove', onMove, { passive: true });
  return () => {
    window.removeEventListener('mousemove', onMove);
    if (current) release(current);
  };
};
