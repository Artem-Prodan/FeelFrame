// Explore screen where users browse and search movies

import './explore.css';

import { MOVIES } from '../data/movies.js';
import { ICONS } from '../components/icons.js';
import { renderMovieCard } from '../components/movieCard.js';
import { renderEmptyState } from '../components/emptyState.js';
import { searchMoviesByTitle } from '../utils/movieUtils.js';

export function renderExplore() {
  return /*html*/ `
    <main class="screen explore-screen">

      <h1 class="screen-title centered-title">
        Explore
      </h1>

      <!-- Search field used to filter movies by title -->
      <div class="search-container">

        <span class="search-icon">
          ${ICONS.search}
        </span>

        <input
          id="movie-search"
          class="input search-input"
          type="search"
          placeholder="Search movies..."
          aria-label="Search movies"
          autocomplete="off"
          spellcheck="false"
        />

      </div>

      <!-- Displays the number of matching movies -->
      <p
        id="movie-count"
        class="secondary-text movie-count"
        role="status"
        aria-live="polite"
      >
        ${formatMovieCount(MOVIES.length)}
      </p>

      <!-- Displays movies from the static movie catalog -->
      <section
        id="movie-list"
        class="movie-list"
        aria-label="Movie catalogue"
      >
        ${renderMovieList(MOVIES)}
      </section>

    </main>
  `;
}

// Formats the number of movies displayed in the catalog
function formatMovieCount(count) {
  return `${count} ${count === 1 ? 'movie' : 'movies'} found`;
}

// Displays movie cards or an empty state when no movies are found
function renderMovieList(movies) {
  if (movies.length === 0) {
    return renderEmptyState({
      title: 'No movies found',
      message: 'Try searching for a different movie title.',
    });
  }

  return movies.map(movie =>
    renderMovieCard(movie, {
      showDetails: false,
    })
  ).join('');
}

// Updates the visible movie list based on the search query
export function updateExploreResults(app, query) {
  const movieList = app.querySelector('#movie-list');
  const movieCount = app.querySelector('#movie-count');

  // Prevents updates when the explore screen is not displayed
  if (!movieList || !movieCount) {
    return;
  }

  const filteredMovies = searchMoviesByTitle(query);

  movieList.innerHTML = renderMovieList(filteredMovies);
  movieCount.textContent = formatMovieCount(filteredMovies.length);
}