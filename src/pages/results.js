// Results screen displaying the user's quiz selections

import { getQuizState } from '../state.js';
import { renderHeader } from '../components/header.js';

export function renderResults() {
  const { mood, genre, context } = getQuizState();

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

      <!-- Temporary content until recommendations are implemented -->
      <div class="card quiz-results-placeholder">

        <p class="secondary-text">
          Movie recommendations will be available soon.
        </p>

      </div>

      <a
        href="#/"
        class="button button-secondary"
      >
        Back Home
      </a>

    </main>
  `;
}