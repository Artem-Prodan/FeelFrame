// Handles navigation between application screens using URL hashes

import { renderHome } from './pages/home.js';

import {
  renderExplore,
  updateExploreResults,
  restoreExploreSearch,
} from './pages/explore.js';

import { renderProfile } from './pages/profile.js';
import { renderMood } from './pages/mood.js';
import { renderGenre } from './pages/genre.js';
import { renderContext } from './pages/context.js';
import { renderResults } from './pages/results.js';
import { renderMovieDetails } from './pages/movieDetails.js';

import { renderNavigation } from './components/navigation.js';

import {
  getQuizState,
  updateQuizSelection,
  setFinalMovie,
  resetQuiz,
} from './state.js';

import {
  getRecommendedMovies,
  getRandomMovie,
} from './utils/movieUtils.js';

// Main application routes and their corresponding screens
const ROUTES = {
  '/': {
    render: renderHome,
    showNavigation: true,
    title: 'Quiz',
  },

  '/explore': {
    render: renderExplore,
    showNavigation: true,
    title: 'Explore',
  },

  '/profile': {
    render: renderProfile,
    showNavigation: true,
    title: 'Profile',
  },

  '/quiz/mood': {
    render: renderMood,
    showNavigation: false,
    title: 'Mood',
  },

  '/quiz/genre': {
    render: renderGenre,
    showNavigation: false,
    title: 'Genre',
  },

  '/quiz/context': {
    render: renderContext,
    showNavigation: false,
    title: 'Context',
  },

  '/quiz/results': {
    render: renderResults,
    showNavigation: false,
    title: 'Results',
  },
};

// Valid source routes for the movie details screen
const MOVIE_BACK_ROUTES = [
  '/explore',
  '/quiz/results',
  '/profile',
];

// Defines the next route for each quiz step
const QUIZ_NEXT_ROUTES = {
  mood: '/quiz/genre',
  genre: '/quiz/context',
  context: '/quiz/results',
};

// Defines which screen each quiz selection belongs to
const QUIZ_STEP_ROUTES = {
  mood: '/quiz/mood',
  genre: '/quiz/genre',
  context: '/quiz/context',
};

// Returns the current route without query parameters
export function getCurrentPath() {
  const hash = window.location.hash.slice(1);

  return hash.split('?')[0] || '/';
}

// Returns query parameters from the current URL hash
function getRouteParams() {
  const hash = window.location.hash.slice(1);
  const queryIndex = hash.indexOf('?');

  const query = queryIndex === -1
    ? ''
    : hash.slice(queryIndex + 1);

  return new URLSearchParams(query);
}

// Resolves static and dynamic application routes
function resolveRoute(currentPath) {
  // Returns an existing static route
  if (Object.hasOwn(ROUTES, currentPath)) {
    return ROUTES[currentPath];
  }

  // Matches dynamic movie details routes
  const movieMatch = currentPath.match(/^\/movie\/([^/]+)$/);

  if (movieMatch) {
    const movieId = movieMatch[1];
    const params = getRouteParams();
    const sourcePath = params.get('from');

    // Uses only valid application routes as back destinations
    const backPath = MOVIE_BACK_ROUTES.includes(sourcePath)
      ? sourcePath
      : '/explore';

    return {
      render: () => renderMovieDetails(movieId, backPath),
      showNavigation: false,
      title: 'Movie Details',
    };
  }

  return null;
}

// Prevents users from skipping required quiz steps
function getQuizRedirect(currentPath) {
  const quiz = getQuizState();

  if (
    currentPath === '/quiz/genre' ||
    currentPath === '/quiz/context' ||
    currentPath === '/quiz/results'
  ) {
    if (!quiz.mood) {
      return '/quiz/mood';
    }
  }

  if (
    currentPath === '/quiz/context' ||
    currentPath === '/quiz/results'
  ) {
    if (!quiz.genre) {
      return '/quiz/genre';
    }
  }

  if (currentPath === '/quiz/results' && !quiz.context) {
    return '/quiz/context';
  }

  return null;
}

// Displays the screen associated with the current route
function renderRoute(app) {
  const currentPath = getCurrentPath();
  const route = resolveRoute(currentPath);

  // Returns to the home screen if the requested route does not exist
  if (!route) {
    window.location.replace('#/');
    return;
  }

  // Returns the user to the first incomplete quiz step
  const redirectPath = getQuizRedirect(currentPath);

  if (redirectPath) {
    window.location.replace(`#${redirectPath}`);
    return;
  }

  // Displays navigation only on the main application screens
  app.innerHTML = /*html*/ `
    <div class="app-layout ${route.showNavigation ? 'with-navigation' : ''}">

      <div class="app-content">
        ${route.render()}
      </div>

      ${route.showNavigation ? renderNavigation(currentPath) : ''}

    </div>
  `;

  // Restores the search field after returning to explore
  if (currentPath === '/explore') {
    restoreExploreSearch(app);
  }

  // Updates the browser tab title
  document.title = `Feel Frame — ${route.title}`;

  // Returns the user to the top when opening another screen
  window.scrollTo(0, 0);
}

// Randomly selects one movie from the current recommendations
function handleEliminate(app) {
  const {
    mood,
    genre,
    context,
    finalMovieId,
  } = getQuizState();

  if (!mood || !genre || !context || finalMovieId !== null) {
    return;
  }

  const recommendedMovies = getRecommendedMovies(
    mood,
    genre,
    context
  );

  const finalMovie = getRandomMovie(recommendedMovies);

  if (!finalMovie) {
    return;
  }

  // Saves the final movie and updates the results screen
  if (setFinalMovie(finalMovie.id)) {
    renderRoute(app);

    app.querySelector('.final-pick-title')?.focus({
      preventScroll: true,
    });
  }
}

// Handles application actions using a single event listener
function handleAppClick(event) {
  const actionElement = event.target.closest('[data-action]');

  if (!actionElement) {
    return;
  }

  const { action, step, value } = actionElement.dataset;

  // Clears previous answers when starting a new quiz
  if (action === 'start-quiz') {
    resetQuiz();
    return;
  }

  // Saves the selected answer and opens the next quiz step
  if (action === 'select-quiz-option') {
    if (
      !Object.hasOwn(QUIZ_NEXT_ROUTES, step) ||
      getCurrentPath() !== QUIZ_STEP_ROUTES[step]
    ) {
      return;
    }

    const isUpdated = updateQuizSelection(step, value);

    if (isUpdated) {
      window.location.hash = QUIZ_NEXT_ROUTES[step];
    }

    return;
  }

  // Handles the final movie selection on the results screen
  if (
    action === 'eliminate-movies' &&
    getCurrentPath() === '/quiz/results'
  ) {
    handleEliminate(event.currentTarget);
  }
}

// Handles input changes on dynamically rendered screens
function handleAppInput(event) {
  if (
    getCurrentPath() === '/explore' &&
    event.target.id === 'movie-search'
  ) {
    updateExploreResults(
      event.currentTarget,
      event.target.value
    );
  }
}

// Initializes navigation and listens for route changes
export function initRouter(app) {
  window.addEventListener('hashchange', () => {
    renderRoute(app);
  });

  // Handles actions from dynamically rendered application screens
  app.addEventListener('click', handleAppClick);

  // Handles input changes from dynamically rendered screens
  app.addEventListener('input', handleAppInput);

  // Displays the initial screen when the application starts
  renderRoute(app);
}