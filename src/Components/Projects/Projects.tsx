import { useRef } from 'react';
import clsx from 'clsx';
import { FiArrowUpRight } from 'react-icons/fi';
import styles from './Projects.module.scss';
import SectionHead from '../SectionHead/SectionHead';
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from '../../lib/gsap';
import { projects } from '../../data/projects';

const Projects = () => {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>('[data-proj-row]').forEach((row) => {
          gsap.from(row.querySelectorAll('[data-proj-fade]'), {
            autoAlpha: 0,
            y: 36,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: { trigger: row, start: 'top 78%' },
          });

          const media = row.querySelector('[data-proj-media]');
          if (media) {
            gsap.from(media, {
              autoAlpha: 0,
              scale: 1.05,
              duration: 1,
              ease: 'power3.out',
              scrollTrigger: { trigger: row, start: 'top 78%' },
            });

            // Inner media drifts vertically inside the clipped frame.
            const inner = media.querySelector('[data-proj-inner]');
            if (inner) {
              gsap.fromTo(
                inner,
                { yPercent: -6 },
                {
                  yPercent: 6,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: media,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                  },
                }
              );
            }
          }
        });

        // Demos only play while on screen; reduced-motion users keep posters.
        gsap.utils.toArray<HTMLVideoElement>('video[data-proj-video]').forEach((video) => {
          ScrollTrigger.create({
            trigger: video,
            start: 'top 95%',
            end: 'bottom 5%',
            onEnter: () => video.play().catch(() => {}),
            onLeave: () => video.pause(),
            onEnterBack: () => video.play().catch(() => {}),
            onLeaveBack: () => video.pause(),
          });
        });
      });
    },
    { scope }
  );

  return (
    <section className={styles.projects} ref={scope}>
      <SectionHead index="03" kicker="Selected work" title="Projects" />

      <div className={styles.rows}>
        {projects.map((project, i) => (
          <article
            key={project.name}
            className={clsx(styles.row, i % 2 === 1 && styles.rowFlip)}
            data-proj-row
          >
            <a
              className={styles.media}
              data-proj-media
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.name} live site`}
            >
              {project.video ? (
                <video
                  data-proj-video
                  data-proj-inner
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={project.poster}
                >
                  <source src={project.video} type="video/mp4" />
                </video>
              ) : (
                <span className={styles.placeholder} data-proj-inner aria-hidden>
                  <span className={styles.placeholderName}>{project.name}</span>
                  <span className={styles.placeholderMeta}>native mobile app</span>
                </span>
              )}
            </a>

            <div className={styles.info}>
              <span className={styles.ghostIndex} aria-hidden>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className={styles.name} data-proj-fade>
                {project.name}
              </h3>
              <p className={styles.tagline} data-proj-fade>
                {project.tagline}
              </p>
              <p className={styles.desc} data-proj-fade>
                {project.description}
              </p>
              <ul className={styles.tech} data-proj-fade>
                {project.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <a
                className={styles.live}
                data-proj-fade
                data-magnetic
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit live
                <FiArrowUpRight aria-hidden />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
