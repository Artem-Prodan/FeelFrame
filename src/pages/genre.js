// Second quiz step where users choose their preferred movie genre

import { GENRES } from '../data/movies.js';
import { getQuizState } from '../state.js';
import { renderQuizStep } from '../components/quizStep.js';

export function renderGenre() {
  const quiz = getQuizState();

  return renderQuizStep({
    title: 'Genre',
    question: 'What genre do you want?',
    step: 'genre',
    stepNumber: 2,
    options: GENRES,
    selectedValue: quiz.genre,
    backPath: '/quiz/mood',
  });
}