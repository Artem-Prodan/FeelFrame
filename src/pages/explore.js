
// Explore screen where users will browse and search movies

import { MOVIES } from '../data/movies.js';
import { renderMovieCard } from '../components/movieCard.js';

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


        <!-- Displays movies from the static movie catalog -->
      <section
        class="movie-list"
        aria-label="Movie catalogue"
      >
        ${MOVIES.map(movie =>
          renderMovieCard(movie, {
            showDetails: false,
          })
        ).join('')}
      </section>

    </main>
  `;
}