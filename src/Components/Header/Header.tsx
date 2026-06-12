import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import styles from './Header.module.scss';
import resume from '../../assets/Aryan Resume.pdf';
import { useQuizModal } from '../../context/QuizModalContext';
import { scrollToSection, startLenis, stopLenis } from '../../lib/scroll';

const NAV_LINKS = [
  { label: 'Experience', target: 'experience-section' },
  { label: 'Open Source', target: 'opensource-section' },
  { label: 'Projects', target: 'projects-section' },
  { label: 'Contact', target: 'contact-section' },
] as const;

const Header = () => {
  const { openGame } = useQuizModal();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > lastY.current && y > 200);
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    stopLenis();
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      startLenis();
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const goTo = (target: string) => {
    setMenuOpen(false);
    scrollToSection(target);
  };

  const openResume = () => {
    setMenuOpen(false);
    window.open(resume, '_blank');
  };

  const startQuiz = () => {
    setMenuOpen(false);
    openGame();
  };

  return (
    <>
      <header
        className={clsx(
          styles.header,
          scrolled && styles.scrolled,
          hidden && !menuOpen && styles.hiddenBar
        )}
      >
        <button
          className={styles.mark}
          onClick={() => goTo('home-section')}
          aria-label="AS — back to top"
        >
          AS<sup>©</sup>
        </button>

        <nav className={styles.nav} aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <button key={link.target} className={styles.link} onClick={() => goTo(link.target)}>
              {link.label}
            </button>
          ))}
          <button className={styles.link} onClick={startQuiz}>
            Quiz
          </button>
          <button className={styles.resume} onClick={openResume} data-magnetic>
            Resume
          </button>
        </nav>

        <button
          className={clsx(styles.burger, menuOpen && styles.burgerOpen)}
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          <span />
          <span />
        </button>
      </header>

      <div className={clsx(styles.overlay, menuOpen && styles.overlayOpen)} aria-hidden={!menuOpen}>
        <nav className={styles.overlayNav} aria-label="Mobile">
          {NAV_LINKS.map((link, i) => (
            <button
              key={link.target}
              className={styles.overlayLink}
              onClick={() => goTo(link.target)}
              tabIndex={menuOpen ? 0 : -1}
              style={{ transitionDelay: menuOpen ? `${0.12 + i * 0.05}s` : '0s' }}
            >
              <span className={styles.overlayIndex}>0{i + 1}</span>
              {link.label}
            </button>
          ))}
          <button
            className={styles.overlayLink}
            onClick={startQuiz}
            tabIndex={menuOpen ? 0 : -1}
            style={{ transitionDelay: menuOpen ? `${0.12 + NAV_LINKS.length * 0.05}s` : '0s' }}
          >
            <span className={styles.overlayIndex}>05</span>
            Quiz
          </button>
          <button
            className={styles.overlayLink}
            onClick={openResume}
            tabIndex={menuOpen ? 0 : -1}
            style={{ transitionDelay: menuOpen ? `${0.12 + (NAV_LINKS.length + 1) * 0.05}s` : '0s' }}
          >
            <span className={styles.overlayIndex}>06</span>
            Resume
          </button>
        </nav>
      </div>
    </>
  );
};

export default Header;
