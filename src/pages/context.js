// Third quiz step where users choose who they are watching with

import { CONTEXTS } from '../data/movies.js';
import { getQuizState } from '../state.js';
import { renderQuizStep } from '../components/quizStep.js';

export function renderContext() {
  const quiz = getQuizState();

  return renderQuizStep({
    title: 'Context',
    question: 'Who are you watching with?',
    step: 'context',
    stepNumber: 3,
    options: CONTEXTS,
    selectedValue: quiz.context,
    backPath: '/quiz/genre',
  });
}