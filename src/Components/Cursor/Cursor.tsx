import { useRef } from 'react';
import styles from './Cursor.module.scss';
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/gsap';

/**
 * Trailing accent cursor (dot + ring) for fine pointers only. The native
 * cursor stays visible; this is an accent layer, not a replacement.
 * Interactive elements grow the ring.
 */
const Cursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!window.matchMedia('(pointer: fine)').matches || prefersReducedMotion()) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    gsap.set([dot, ring], { autoAlpha: 0 });

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.06, ease: 'power2.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.06, ease: 'power2.out' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3.out' });

    let shown = false;
    const onMove = (e: MouseEvent) => {
      if (!shown) {
        shown = true;
        gsap.to([dot, ring], { autoAlpha: 1, duration: 0.3 });
      }
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const isInteractive = (el: EventTarget | null) =>
      el instanceof Element && el.closest('a, button, input, textarea, [data-magnetic]');

    const onOver = (e: MouseEvent) => {
      if (isInteractive(e.target)) gsap.to(ring, { scale: 1.9, duration: 0.3, ease: 'power3.out' });
    };
    const onOut = (e: MouseEvent) => {
      if (isInteractive(e.target)) gsap.to(ring, { scale: 1, duration: 0.3, ease: 'power3.out' });
    };
    const onLeave = () => {
      shown = false;
      gsap.to([dot, ring], { autoAlpha: 0, duration: 0.25 });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('mouseout', onOut, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      window.removeEventListener('mouseout', onOut);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  });

  return (
    <>
      <div className={styles.dot} ref={dotRef} aria-hidden />
      <div className={styles.ring} ref={ringRef} aria-hidden />
    </>
  );
};

export default Cursor;
