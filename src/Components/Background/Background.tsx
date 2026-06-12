import { useRef } from 'react';
import styles from './Background.module.scss';
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap';
import { skills, education, achievements } from '../../data/background';

const Background = () => {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('[data-bg-block]', {
          autoAlpha: 0,
          y: 30,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: scope.current, start: 'top 80%' },
        });
      });
    },
    { scope }
  );

  return (
    <section className={styles.background} ref={scope}>
      <p className="u-kicker">
        <em>(04)</em> Background
      </p>

      <div className={styles.grid}>
        <div className={styles.block} data-bg-block>
          <h3 className={styles.label}>Stack</h3>
          <ul className={styles.chips}>
            {skills.languages.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <h3 className={styles.label}>Tooling</h3>
          <ul className={styles.chips}>
            {skills.tools.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>

        <div className={styles.block} data-bg-block>
          <h3 className={styles.label}>Education</h3>
          <p className={styles.school}>{education.school}</p>
          <p className={styles.degree}>{education.degree}</p>
          <p className={styles.eduMeta}>
            {education.dates} · {education.gpa}
          </p>
        </div>

        <div className={styles.block} data-bg-block>
          <h3 className={styles.label}>Achievements</h3>
          <ul className={styles.achievements}>
            {achievements.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Background;
