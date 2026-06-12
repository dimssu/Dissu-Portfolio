import { useRef } from 'react';
import styles from './SectionHead.module.scss';
import { gsap, SplitText, useGSAP, MOTION_OK } from '../../lib/gsap';

interface SectionHeadProps {
  index: string;
  kicker: string;
  title: string;
}

/** Editorial section header: mono kicker rule + oversized masked-line title. */
const SectionHead = ({ index, kicker, title }: SectionHeadProps) => {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        let split: SplitText | undefined;

        gsap.from('[data-sh-kicker]', {
          autoAlpha: 0,
          y: 14,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: scope.current, start: 'top 85%' },
        });

        document.fonts.ready.then(() => {
          const heading = scope.current?.querySelector('h2');
          if (!heading) return;
          split = SplitText.create(heading, { type: 'lines', mask: 'lines' });
          gsap.from(split.lines, {
            yPercent: 110,
            duration: 0.95,
            ease: 'power4.out',
            stagger: 0.09,
            scrollTrigger: { trigger: scope.current, start: 'top 82%' },
          });
        });

        return () => split?.revert();
      });
    },
    { scope }
  );

  return (
    <div className={styles.head} ref={scope}>
      <p className="u-kicker" data-sh-kicker>
        <em>({index})</em> {kicker}
      </p>
      <h2 className={`u-display ${styles.title}`}>{title}</h2>
    </div>
  );
};

export default SectionHead;
