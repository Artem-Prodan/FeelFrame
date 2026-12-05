// First quiz step where users choose their current mood

import { MOODS } from '../data/movies.js';
import { getQuizState } from '../state.js';
import { renderQuizStep } from '../components/quizStep.js';

export function renderMood() {
  const quiz = getQuizState();

  return renderQuizStep({
    title: 'Mood',
    question: 'How are you feeling?',
    step: 'mood',
    stepNumber: 1,
    options: MOODS,
    selectedValue: quiz.mood,
    backPath: '/',
  });
}