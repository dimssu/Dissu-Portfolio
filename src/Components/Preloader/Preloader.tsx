import { useRef, useState } from 'react';
import styles from './Preloader.module.scss';
import { gsap, useGSAP } from '../../lib/gsap';
import { shouldRunIntro, markIntroSeen } from '../../lib/intro';

/**
 * Short, real preloader: holds until fonts are ready, plays a mark + rule
 * beat, then wipes upward. Skipped on repeat visits and reduced motion.
 */
const Preloader = () => {
  const [active, setActive] = useState(shouldRunIntro);
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!active) return;

      document.fonts.ready.then(() => {
        if (!scope.current) return;
        gsap
          .timeline({
            onComplete: () => {
              markIntroSeen();
              setActive(false);
            },
          })
          .from('[data-pre-mark]', { autoAlpha: 0, y: 26, duration: 0.5, ease: 'power3.out' })
          .to('[data-pre-rule]', { scaleX: 1, duration: 0.75, ease: 'power3.inOut' }, '-=0.15')
          .to(scope.current, {
            clipPath: 'inset(0 0 100% 0)',
            duration: 0.65,
            ease: 'power4.inOut',
            delay: 0.1,
          });
      });
    },
    { scope, dependencies: [active] }
  );

  if (!active) return null;

  return (
    <div className={styles.preloader} ref={scope} aria-hidden>
      <div className={styles.inner}>
        <span className={styles.mark} data-pre-mark>
          AS<sup>©</sup>
        </span>
        <span className={styles.rule} data-pre-rule />
      </div>
    </div>
  );
};

export default Preloader;
