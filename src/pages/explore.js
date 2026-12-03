
// Explore screen where users will browse and search movies

import { ICONS } from '../components/icons.js';

export function renderExplore() {
  return /*html*/`
    <main class="screen explore-screen">

      <h1 class="screen-title centered-title">
        Explore
      </h1>

      <!-- Search field used to filter movies by title -->
      <input
        class="input search-input"
        type="search"
        placeholder="Search movies..."
        aria-label="Search movies"
      />

      <!-- Temporary content until the movie catalogue is added -->
      <div class="empty-state">

        <span class="empty-state-icon">
          ${ICONS.film}
        </span>

        <p class="secondary-text">
          Movie catalogue will be available soon.
        </p>

      </div>

    </main>
  `;
}