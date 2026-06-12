import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import styles from './OpenSource.module.scss';
import SectionHead from '../SectionHead/SectionHead';
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap';
import { contributions, githubUsername } from '../../data/contributions';

const repoCount = new Set(contributions.map((c) => c.name)).size;

// Off the critical path: the calendar's JS and contributions API fetch only
// load once the section approaches the viewport.
const GitHubCalendar = lazy(() => import('react-github-calendar'));

const OpenSource = () => {
  const scope = useRef<HTMLElement>(null);
  const calRef = useRef<HTMLDivElement>(null);
  const [calVisible, setCalVisible] = useState(false);

  useEffect(() => {
    const el = calRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setCalVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '600px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        gsap.from('[data-os-cal]', {
          autoAlpha: 0,
          y: 30,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: '[data-os-cal]', start: 'top 88%' },
        });

        gsap.utils.toArray<HTMLElement>('[data-os-row]').forEach((el) => {
          gsap.from(el, {
            autoAlpha: 0,
            y: 34,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%' },
          });
        });
      });
    },
    { scope }
  );

  return (
    <section className={styles.openSource} ref={scope}>
      <SectionHead index="02" kicker="I ship in public" title="Open Source" />

      <div className={styles.statLine}>
        <span>
          {contributions.length} merged PRs <em>/</em> {repoCount} repositories
        </span>
        <a
          href={`https://github.com/${githubUsername}`}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.calLink}
        >
          github.com/{githubUsername}
          <FiArrowUpRight aria-hidden />
        </a>
      </div>

      <div className={styles.calWrap} data-os-cal ref={calRef}>
        {calVisible ? (
          <Suspense fallback={<div className={styles.calSkeleton} aria-hidden />}>
            <GitHubCalendar
              username={githubUsername}
              colorScheme="dark"
              fontSize={12}
              blockSize={11}
              blockMargin={3}
              theme={{
                light: ['#ebedf0', '#ffd3bd', '#ff9c6b', '#ff7233', '#ff4d00'],
                dark: ['#191917', '#48200e', '#823413', '#cc4708', '#ff4d00'],
              }}
            />
          </Suspense>
        ) : (
          <div className={styles.calSkeleton} aria-hidden />
        )}
      </div>

      <ul className={styles.list}>
        {contributions.map((item, i) => (
          <li key={item.prUrl} data-os-row>
            <a className={styles.row} href={item.prUrl} target="_blank" rel="noopener noreferrer">
              <span className={styles.index}>{String(i + 1).padStart(2, '0')}</span>
              <img src={item.logo} alt="" aria-hidden loading="lazy" className={styles.logo} />
              <div className={styles.rowMain}>
                <h3 className={styles.repo}>
                  {item.name}
                  <span className={styles.prBadge}>{item.prNumber}</span>
                </h3>
                <p className={styles.meta}>{item.meta}</p>
                <p className={styles.desc}>{item.description}</p>
              </div>
              <FiArrowUpRight className={styles.arrow} aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default OpenSource;
