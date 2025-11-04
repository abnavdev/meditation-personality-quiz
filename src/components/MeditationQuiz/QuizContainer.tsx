import React, { useCallback, useEffect, useMemo, useState } from 'react';
import './MeditationQuiz.css';
import { questions, personalityDescriptions } from './questions.ts';
import type { Question, PersonalityKey } from './questions.ts';
import { calculatePersonality } from './utils.ts';
import { QuestionCard } from './QuestionCard.tsx';
import { ProgressBar } from './ProgressBar.tsx';
import { QuizNavigation } from './QuizNavigation.tsx';
import { ResultsDisplay } from './ResultsDisplay.tsx';

export type Personality = PersonalityKey;

export interface MeditationQuizProps {
  onComplete?: (personality: Personality) => void;
  theme?: 'light' | 'dark';
}

const LS_KEY_PREFIX = 'meditationQuiz';
const LS_ANSWERS_KEY = `${LS_KEY_PREFIX}:answers`;
const LS_INDEX_KEY = `${LS_KEY_PREFIX}:index`;

// personality calculation moved to utils for fast-refresh friendliness

export const QuizContainer: React.FC<MeditationQuizProps> = ({ onComplete, theme = 'light' }) => {
  const total = questions.length;
  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    const saved = localStorage.getItem(LS_INDEX_KEY);
    return saved ? Math.min(Number(saved) || 0, total - 1) : 0;
  });
  const [answers, setAnswers] = useState<Array<Personality | undefined>>(() => {
    const saved = localStorage.getItem(LS_ANSWERS_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Array<Personality | undefined>;
        return Array.isArray(parsed) ? parsed.slice(0, total) : new Array(total).fill(undefined);
      } catch {
        return new Array(total).fill(undefined);
      }
    }
    return new Array(total).fill(undefined);
  });
  const [showResults, setShowResults] = useState(false);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');

  const currentQuestion: Question = questions[currentIndex];
  const selectedForCurrent = answers[currentIndex];

  useEffect(() => {
    localStorage.setItem(LS_INDEX_KEY, String(currentIndex));
  }, [currentIndex]);

  useEffect(() => {
    localStorage.setItem(LS_ANSWERS_KEY, JSON.stringify(answers));
  }, [answers]);

  const canGoBack = currentIndex > 0;
  const canGoNext = selectedForCurrent !== undefined;
  const isLast = currentIndex === total - 1;

  const handleSelect = useCallback(
    (type: Personality) => {
      setAnswers((prev) => {
        const next = [...prev];
        next[currentIndex] = type;
        return next;
      });
    },
    [currentIndex]
  );

  const goNext = useCallback(() => {
    if (!canGoNext) return;
    setDirection('forward');
    if (isLast) {
      // Move to results/email page
      setShowResults(true);
    } else {
      setCurrentIndex((i) => Math.min(i + 1, total - 1));
    }
  }, [canGoNext, isLast, total]);

  const goBack = useCallback(() => {
    setDirection('backward');
    setCurrentIndex((i) => Math.max(i - 1, 0));
  }, []);

  const onSubmit = useCallback(() => {
    // This is now only called from email page
    const compact = answers.filter((a): a is Personality => !!a);
    const result = calculatePersonality(compact);
    onComplete?.(result);
  }, [answers, onComplete]);

  const progress = useMemo(() => ((currentIndex + 1) / total) * 100, [currentIndex, total]);

  const restart = useCallback(() => {
    setCurrentIndex(0);
    setAnswers(new Array(total).fill(undefined));
    setShowResults(false);
    localStorage.removeItem(LS_INDEX_KEY);
    localStorage.removeItem(LS_ANSWERS_KEY);
  }, [total]);

  if (showResults) {
    const compact = answers.filter((a): a is Personality => !!a);
    const result = calculatePersonality(compact);
    return (
      <div className={`mq-container mq-fullscreen mq-theme-${theme}`}>
        <ResultsDisplay
          personality={result}
          description={personalityDescriptions[result]}
          scores={(compact || []).reduce<Record<Personality, number>>((acc, a) => {
            acc[a] = (acc[a] || 0) + 1;
            return acc;
          }, { quiet: 0, action: 0, imaginative: 0, social: 0 })}
          onRestart={restart}
        />
      </div>
    );
  }

  return (
    <div className={`mq-container mq-fullscreen mq-theme-${theme}`}>
      <ProgressBar currentIndex={currentIndex} total={total} progress={progress} />
      <div className={`mq-question-wrap mq-parallax-${direction}`} key={currentIndex}>
        <QuestionCard
          question={currentQuestion}
          index={currentIndex}
          total={total}
          selected={selectedForCurrent}
          onSelect={handleSelect}
        />
      </div>
      <QuizNavigation
        canGoBack={canGoBack}
        canGoNext={canGoNext}
        isLast={false}
        onBack={goBack}
        onNext={goNext}
        onSubmit={onSubmit}
      />
    </div>
  );
};

export default QuizContainer;
export const MeditationQuiz = QuizContainer;
