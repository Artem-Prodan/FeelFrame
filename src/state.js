// Application state used to store the current quiz selections

import { MOODS, GENRES, CONTEXTS } from './data/movies.js';
import { getRecommendedMovies } from './utils/movieUtils.js';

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
    finalMovieId: null,
  };
}

// Stores the current quiz selections
let quizState = createInitialQuizState();

// Checks if the selected movie belongs to the current recommendations
function isRecommendedMovie(movieId) {
  const { mood, genre, context } = quizState;

  // Requires all quiz steps to be completed
  if (!mood || !genre || !context) {
    return false;
  }

  const recommendedMovies = getRecommendedMovies(
    mood,
    genre,
    context
  );

  return recommendedMovies.some(movie =>
    movie.id === movieId
  );
}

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

    // Restores the final movie if it still matches the recommendations
    if (isRecommendedMovie(parsedQuiz.finalMovieId)) {
      quizState.finalMovieId = parsedQuiz.finalMovieId;
    }

  } catch (error) {
    console.warn('Failed to load quiz selections:', error);
  }
}

// Saves the current quiz selections and final movie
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

    // Clears the final movie when quiz selections change
    quizState.finalMovieId = null;
  }

  quizState[step] = value;

  saveQuizState();

  return true;
}

// Stores the movie selected by the eliminate function
export function setFinalMovie(movieId) {
  // Prevents selecting a movie outside the current recommendations
  if (!isRecommendedMovie(movieId)) {
    return false;
  }

  quizState.finalMovieId = movieId;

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