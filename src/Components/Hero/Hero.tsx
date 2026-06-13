import { useRef, useState } from 'react';
import styles from './Hero.module.scss';
import { FiArrowUpRight } from 'react-icons/fi';
import { gsap, SplitText, useGSAP, MOTION_OK } from '../../lib/gsap';
import { shouldRunIntro } from '../../lib/intro';
import { profile, mailtoUrl } from '../../data/profile';
import portrait from '../../assets/aryan-portrait.webp';

const ROTATING_WORDS = [
  'AI-first products',
  'agentic systems',
  'real-time interfaces',
  'things that ship',
];

const Hero = () => {
  const scope = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        // Hide intro elements before first paint; revealed by the timeline.
        gsap.set('[data-hero-fade]', { autoAlpha: 0, y: 16 });
        gsap.set('[data-hero-rule]', { scaleX: 0 });
        gsap.set('[data-hero-photo]', { autoAlpha: 0, scale: 0.75, transformOrigin: 'center' });

        let split: SplitText | undefined;

        document.fonts.ready.then(() => {
          if (!scope.current) return;

          split = SplitText.create('[data-hero-split]', { type: 'chars' });
          // When the preloader runs, start as its wipe reveals the page.
          const tl = gsap.timeline({
            defaults: { ease: 'power4.out' },
            delay: shouldRunIntro() ? 1.35 : 0,
          });

          tl.from(split.chars, {
            yPercent: 115,
            duration: 1,
            stagger: 0.032,
          })
            .to('[data-hero-rule]', { scaleX: 1, duration: 0.9, ease: 'power3.inOut' }, '-=0.55')
            .to('[data-hero-photo]', { autoAlpha: 1, scale: 1, duration: 0.7 }, '-=0.5')
            .to('[data-hero-fade]', { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08 }, '-=0.55');
        });

        // Name drifts apart and thins out as the hero scrolls away.
        const lines = gsap.utils.toArray<HTMLElement>('[data-hero-line]');
        lines.forEach((line, i) => {
          gsap.to(line, {
            xPercent: i % 2 === 0 ? -7 : 7,
            ease: 'none',
            scrollTrigger: {
              trigger: scope.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        });
        gsap.to('[data-hero-inner]', {
          autoAlpha: 0.15,
          ease: 'none',
          scrollTrigger: {
            trigger: scope.current,
            start: '40% top',
            end: 'bottom top',
            scrub: true,
          },
        });

        // Rotating focus words — one clipped line, track steps down one row
        // at a time; last row duplicates the first for a seamless wrap.
        const track = scope.current?.querySelector('[data-hero-track]');
        if (track) {
          const steps = ROTATING_WORDS.length;
          const cycle = gsap.timeline({ repeat: -1, delay: 3 });
          for (let k = 1; k <= steps; k += 1) {
            cycle.to(
              track,
              { yPercent: (-100 / (steps + 1)) * k, duration: 0.55, ease: 'power3.inOut' },
              '+=2.1'
            );
          }
          cycle.set(track, { yPercent: 0 });
        }

        return () => split?.revert();
      });
    },
    { scope }
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = mailtoUrl;
    }
  };

  return (
    <section className={styles.hero} ref={scope}>
      <div data-hero-inner>
        <div className={styles.topRow} data-hero-fade>
          <p className={styles.meta}>
            {profile.role} — {profile.location}
          </p>
          <p className={styles.status}>
            <span className={styles.dot} aria-hidden />
            {profile.availability}
          </p>
        </div>

        <h1 className={styles.name} aria-label={profile.name}>
          <span className={styles.nameLine} data-hero-line aria-hidden>
            <span data-hero-split>{profile.firstName}</span>
          </span>
          <span className={styles.nameLine} data-hero-line aria-hidden>
            <span data-hero-split>{profile.lastName}</span>
            <span className={styles.rule} data-hero-rule />
            <img
              src={portrait}
              alt=""
              width={800}
              height={800}
              className={styles.namePhoto}
              data-hero-photo
            />
          </span>
        </h1>

        <div className={styles.bottom}>
          <img
            src={portrait}
            alt="Portrait of Aryan Singh"
            width={800}
            height={800}
            className={styles.mobilePhoto}
            data-hero-fade
          />
          <p className={styles.focus} data-hero-fade>
            <span>building</span>
            <span className={styles.rotator} aria-hidden>
              <span className={styles.rotatorTrack} data-hero-track>
                {[...ROTATING_WORDS, ROTATING_WORDS[0]].map((word, i) => (
                  <span key={`${word}-${i}`} className={styles.rotatorWord}>
                    {word}
                  </span>
                ))}
              </span>
            </span>
            <span className="sr-only">{ROTATING_WORDS[0]}</span>
          </p>

          <div className={styles.aside} data-hero-fade>
            <p className={styles.summary}>{profile.summary}</p>
            <div className={styles.links}>
              {profile.socials.map((social) => (
                <a
                  key={social.platform}
                  className={styles.socialLink}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.platform}
                  <FiArrowUpRight aria-hidden />
                </a>
              ))}
              <button
                className={styles.socialLink}
                onClick={copyEmail}
                aria-label="Copy email address"
              >
                {copied ? 'Copied ✓' : 'Email'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <p className={styles.scrollCue} aria-hidden>
        ( scroll )
      </p>
    </section>
  );
};

export default Hero;
