import {
  createContext,
  lazy,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useSearchParams } from 'react-router-dom';
import { startLenis, stopLenis } from '../lib/scroll';

// Lazy: the quiz pulls in react-syntax-highlighter and Lottie — none of it
// should load until someone actually opens the game.
const QuizModal = lazy(() => import('../Components/QuizModal/QuizModal'));

interface QuizModalContextValue {
  /** Opens the full quiz dialog (navbar, footer hook, or ?quiz=1 deep link). */
  openGame: () => void;
  closeModal: () => void;
}

const QuizModalContext = createContext<QuizModalContextValue | null>(null);

export function useQuizModal() {
  const ctx = useContext(QuizModalContext);
  if (!ctx) {
    throw new Error('useQuizModal must be used within QuizModalProvider');
  }
  return ctx;
}

export function QuizModalProvider({ children }: { children: React.ReactNode }) {
  const [gameOpen, setGameOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const closeModal = useCallback(() => setGameOpen(false), []);
  const openGame = useCallback(() => setGameOpen(true), []);

  const quizParam = searchParams.get('quiz');
  useEffect(() => {
    if (quizParam !== '1') return;
    setGameOpen(true);
    const next = new URLSearchParams(searchParams);
    next.delete('quiz');
    setSearchParams(next, { replace: true });
  }, [quizParam, searchParams, setSearchParams]);

  useEffect(() => {
    if (!gameOpen) return;
    stopLenis();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      startLenis();
      document.body.style.overflow = prev;
    };
  }, [gameOpen]);

  const value = useMemo(() => ({ openGame, closeModal }), [openGame, closeModal]);

  return (
    <QuizModalContext.Provider value={value}>
      {children}
      {gameOpen && (
        <Suspense fallback={null}>
          <QuizModal onClose={closeModal} />
        </Suspense>
      )}
    </QuizModalContext.Provider>
  );
}
