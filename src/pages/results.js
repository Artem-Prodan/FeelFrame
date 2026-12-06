// Results screen displaying movie recommendations based on the user's quiz answers

import './results.css';

import { getQuizState } from '../state.js';
import { renderHeader } from '../components/header.js';
import { renderMovieCard } from '../components/movieCard.js';
import { getRecommendedMovies } from '../utils/movieUtils.js';

export function renderResults() {
  // Retrieves the answers selected during the quiz
  const { mood, genre, context } = getQuizState();

  // Calculates the three best movie recommendations
  const recommendedMovies = getRecommendedMovies(
    mood,
    genre,
    context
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

      <!-- Displays the three highest-ranked movie recommendations -->
      <section
        class="movie-list"
        aria-label="Recommended movies"
      >
        ${recommendedMovies.map(movie =>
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

      <!-- Final movie selection will be implemented in the next step -->
      <button
        type="button"
        class="button button-primary"
        disabled
      >
        Eliminate
      </button>

      <a
        href="#/"
        class="button button-secondary results-home-button"
      >
        Back Home
      </a>

    </main>
  `;
}