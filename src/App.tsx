import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import IntroScreen from './components/IntroScreen';
import QuizScreen from './components/QuizScreen';
import RevealScreen from './components/RevealScreen';
import { useComparison } from './hooks/useComparison';
import type { UserDemographics, QuizAnswers, AppState } from './types';

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.25, ease: 'easeIn' } },
};

export default function App() {
  const [state, setState] = useState<AppState>('intro');
  const [demographics, setDemographics] = useState<UserDemographics | null>(null);
  const [results, setResults] = useState<ReturnType<typeof useComparison> | null>(null);

  const handleIntroComplete = (d: UserDemographics) => {
    setDemographics(d);
    setState('quiz');
  };

  const handleQuizComplete = (answers: QuizAnswers) => {
    if (!demographics) return;
    const r = useComparison(demographics, answers);
    setResults(r);
    setState('reveal');
  };

  const handleRestart = () => {
    setState('intro');
    setDemographics(null);
    setResults(null);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <AnimatePresence mode="wait">
        {state === 'intro' && (
          <motion.div key="intro" {...pageVariants}>
            <IntroScreen onComplete={handleIntroComplete} />
          </motion.div>
        )}
        {state === 'quiz' && (
          <motion.div key="quiz" {...pageVariants}>
            <QuizScreen onComplete={handleQuizComplete} />
          </motion.div>
        )}
        {state === 'reveal' && demographics && results && (
          <motion.div key="reveal" {...pageVariants}>
            <RevealScreen
              demographics={demographics}
              results={results}
              onRestart={handleRestart}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
