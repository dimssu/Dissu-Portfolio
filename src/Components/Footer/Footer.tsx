import styles from './Footer.module.scss';
import { useQuizModal } from '../../context/QuizModalContext';
import { scrollToSection } from '../../lib/scroll';
import { profile } from '../../data/profile';

const Footer = () => {
  const { openGame } = useQuizModal();

  return (
    <footer className={styles.footer}>
      <p className={styles.copy}>
        © {new Date().getFullYear()} {profile.name}
      </p>

      <button className={styles.quizHook} onClick={openGame}>
        psst — think you can outsmart the console? <span>take the quiz</span>
      </button>

      <button className={styles.top} onClick={() => scrollToSection('home-section')}>
        Back to top ↑
      </button>
    </footer>
  );
};

export default Footer;
