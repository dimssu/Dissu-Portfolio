import type Lenis from 'lenis';

let lenis: Lenis | null = null;

export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
};

/** Pause/resume smooth scrolling (e.g. while a modal or overlay is open). */
export const stopLenis = () => lenis?.stop();
export const startLenis = () => lenis?.start();

/** Scrolls to a section by element id, via Lenis when active, else natively. */
export const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) {
    lenis.scrollTo(el, { offset: 0 });
  } else {
    el.scrollIntoView({ behavior: 'smooth' });
  }
};
