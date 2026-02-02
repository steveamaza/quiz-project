'use client';

import { useState } from 'react';
import { PersonalityType } from '@/lib/types';
import { QUESTIONS } from '@/lib/quizData';
import { calculateScores } from '@/lib/scoring';
import IntroScreen from './components/IntroScreen';
import QuestionScreen from './components/QuestionScreen';
import ResultsScreen from './components/ResultsScreen';

type ScreenType = 'intro' | 'quiz' | 'results';

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, PersonalityType>>({});

  const handleStartQuiz = () => {
    setCurrentScreen('quiz');
    setCurrentQuestionIndex(0);
    setAnswers({});
  };

  const handleAnswer = (personalityType: string) => {
    const newAnswers = {
      ...answers,
      [currentQuestionIndex]: personalityType as PersonalityType,
    };
    setAnswers(newAnswers);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setCurrentScreen('results');
    }
  };

  const handleTryAgain = () => {
    setCurrentScreen('intro');
    setCurrentQuestionIndex(0);
    setAnswers({});
  };

  const results = calculateScores(answers);

  return (
    <div style={{ backgroundColor: 'var(--coffee-off-white)' }}>
      {currentScreen === 'intro' && (
        <IntroScreen onStart={handleStartQuiz} />
      )}

      {currentScreen === 'quiz' && (
        <QuestionScreen
          question={QUESTIONS[currentQuestionIndex]}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={QUESTIONS.length}
          onAnswer={handleAnswer}
        />
      )}

      {currentScreen === 'results' && (
        <ResultsScreen
          scores={results.scores}
          primaryType={results.primaryType}
          onTryAgain={handleTryAgain}
        />
      )}
    </div>
  );
}
