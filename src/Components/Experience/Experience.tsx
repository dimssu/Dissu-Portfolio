import { useRef } from 'react';
import type { ReactNode } from 'react';
import styles from './Experience.module.scss';
import SectionHead from '../SectionHead/SectionHead';
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap';
import { jobs } from '../../data/jobs';

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Wraps highlight phrases in emphasis; bare percentages become count-up metrics. */
const renderHighlighted = (text: string, highlights: string[]): ReactNode[] | string => {
  if (!highlights.length) return text;
  const re = new RegExp(`(${highlights.map(escapeRegex).join('|')})`, 'gi');
  const lower = highlights.map((h) => h.toLowerCase());

  return text.split(re).map((part, i) => {
    if (!lower.includes(part.toLowerCase())) return part;
    const pct = part.match(/^(\d+)%$/);
    if (pct) {
      return (
        <span key={i} className={styles.metric} data-metric={pct[1]}>
          {part}
        </span>
      );
    }
    return (
      <em key={i} className={styles.highlight}>
        {part}
      </em>
    );
  });
};

const Experience = () => {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>('[data-bullet]').forEach((el) => {
          gsap.from(el, {
            autoAlpha: 0,
            y: 26,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%' },
          });
        });

        gsap.utils.toArray<HTMLElement>('[data-metric]').forEach((el) => {
          const target = Number(el.dataset.metric ?? 0);
          const counter = { value: 0 };
          gsap.to(counter, {
            value: target,
            duration: 1.3,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent = `${Math.round(counter.value)}%`;
            },
            scrollTrigger: { trigger: el, start: 'top 92%' },
          });
        });

        gsap.utils.toArray<HTMLElement>('[data-job-head]').forEach((el) => {
          gsap.from(el, {
            autoAlpha: 0,
            y: 30,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 86%' },
          });
        });
      });
    },
    { scope }
  );

  return (
    <section className={styles.experience} ref={scope}>
      <SectionHead index="01" kicker="Where I've shipped" title="Experience" />

      <div className={styles.jobs}>
        {jobs.map((job) => (
          <article key={job.companyName} className={styles.job}>
            <header className={styles.jobHead} data-job-head>
              <div className={styles.companyRow}>
                {job.iconSrc ? (
                  <img src={job.iconSrc} alt="" aria-hidden className={styles.companyIcon} />
                ) : (
                  <span className={styles.companyInitials} aria-hidden>
                    {job.iconInitials}
                  </span>
                )}
                <h3 className={styles.company}>{job.companyName}</h3>
              </div>
              <p className={styles.role}>{job.title}</p>
              <p className={styles.jobMeta}>
                {job.dateRange}
                <span className={styles.metaDot}> · </span>
                {job.location}
              </p>
            </header>

            <ul className={styles.bullets}>
              {job.bullets.map((bullet, i) => (
                <li key={i} data-bullet>
                  {renderHighlighted(bullet.text, bullet.highlights)}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;
