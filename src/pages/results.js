// Results screen displaying movie recommendations based on the user's quiz answers

import './results.css';

import { getQuizState } from '../state.js';
import { renderHeader } from '../components/header.js';
import { renderMovieCard } from '../components/movieCard.js';
import { getRecommendedMovies } from '../utils/movieUtils.js';

export function renderResults() {
  // Retrieves the answers selected during the quiz
  const {
    mood,
    genre,
    context,
    finalMovieId,
   } = getQuizState();

  // Calculates the three best movie recommendations
  const recommendedMovies = getRecommendedMovies(
    mood,
    genre,
    context
  );

   // Finds the final movie within the current recommendations
  const finalMovie = recommendedMovies.find(movie =>
    movie.id === finalMovieId
  );

  return /*html*/ `
    <main class="screen results-screen">

      ${renderHeader('Results', '/quiz/context')}

      <h1 class="section-title">
        Your movie matches
      </h1>

      <p class="secondary-text">
        Based on your picks:
      </p>

      <!-- Displays the selected mood, genre and context -->
      <ul class="quiz-summary">
        <li>${mood}</li>
        <li>${genre}</li>
        <li>${context}</li>
      </ul>

      ${finalMovie
        ? renderFinalPick(finalMovie)
        : renderRecommendations(recommendedMovies)
      }

    </main>
  `;
}

// Displays the three highest-ranked movie recommendations
function renderRecommendations(movies) {
  return /*html*/ `
    <section
      class="movie-list"
      aria-label="Recommended movies"
    >
      ${movies.map(movie =>
        renderMovieCard(movie, {
          showDetails: false,
        })
      ).join('')}
    </section>

    <!-- Introduction to the final movie selection -->
    <div class="eliminate-container">

      <h2 class="eliminate-title">
        Can’t choose one?
      </h2>

      <p class="secondary-text">
        Let Feel Frame decide for you.
      </p>

    </div>

    <!-- Randomly selects one of the recommended movies -->
    <button
      type="button"
      class="button button-primary"
      data-action="eliminate-movies"
    >
      Eliminate
    </button>

    <a
      href="#/"
      class="button button-secondary results-home-button"
    >
      Back Home
    </a>
  `;
}

// Displays only the movie selected by the eliminate function
function renderFinalPick(movie) {
  return /*html*/ `
    <section
      class="final-pick"
      aria-label="Final movie recommendation"
    >

      <h2
        class="final-pick-title"
        tabindex="-1"
      >
        Final pick:
      </h2>

      ${renderMovieCard(movie, {
        showDetails: false,
      })}

    </section>

    <!-- Returns the user to the home screen -->
    <a
      href="#/"
      class="button button-secondary"
    >
      Back Home
    </a>
  `;
}