const KEY = 'introSeen';

/** True when the preloader will run this page view (first visit this session, motion allowed). */
export const shouldRunIntro = () => {
  if (typeof window === 'undefined') return false;
  try {
    if (window.sessionStorage.getItem(KEY)) return false;
  } catch {
    return false;
  }
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

export const markIntroSeen = () => {
  try {
    window.sessionStorage.setItem(KEY, '1');
  } catch {
    /* private mode */
  }
};
