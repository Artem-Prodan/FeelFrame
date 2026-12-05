// Application state used to store the current quiz selections

import { MOODS, GENRES, CONTEXTS } from './data/movies.js';

const QUIZ_STORAGE_KEY = 'feelframe_quiz';

// Available options for each quiz step
const QUIZ_OPTIONS = {
  mood: MOODS,
  genre: GENRES,
  context: CONTEXTS,
};

// Defines the initial quiz state
function createInitialQuizState() {
  return {
    mood: null,
    genre: null,
    context: null,
  };
}

// Stores the current quiz selections
let quizState = createInitialQuizState();

// Restores quiz selections after a page reload
function loadQuizState() {
  try {
    const storedQuiz = sessionStorage.getItem(QUIZ_STORAGE_KEY);

    if (!storedQuiz) {
      return;
    }

    const parsedQuiz = JSON.parse(storedQuiz);

    // Restores only valid quiz options
    for (const step of Object.keys(QUIZ_OPTIONS)) {
      if (QUIZ_OPTIONS[step].includes(parsedQuiz[step])) {
        quizState[step] = parsedQuiz[step];
      } else {
        break;
      }
    }
  } catch (error) {
    console.warn('Failed to load quiz selections:', error);
  }
}

// Saves the current quiz selections
function saveQuizState() {
  try {
    sessionStorage.setItem(
      QUIZ_STORAGE_KEY,
      JSON.stringify(quizState)
    );
  } catch (error) {
    console.warn('Failed to save quiz selections:', error);
  }
}

// Returns a copy of the current quiz state
export function getQuizState() {
  return { ...quizState };
}

// Updates the selected option for a quiz step
export function updateQuizSelection(step, value) {
  // Prevents invalid steps and options from being saved
  if (
    !Object.hasOwn(QUIZ_OPTIONS, step) ||
    !QUIZ_OPTIONS[step].includes(value)
  ) {
    return false;
  }

  // Resets the following steps if a previous answer changes
  if (quizState[step] !== value) {
    const steps = Object.keys(QUIZ_OPTIONS);
    const currentStepIndex = steps.indexOf(step);

    steps.slice(currentStepIndex + 1).forEach(nextStep => {
      quizState[nextStep] = null;
    });
  }

  quizState[step] = value;

  saveQuizState();

  return true;
}

// Clears previous selections when starting a new quiz
export function resetQuiz() {
  quizState = createInitialQuizState();
  saveQuizState();
}

// Loads previously selected answers when the application starts
loadQuizState();