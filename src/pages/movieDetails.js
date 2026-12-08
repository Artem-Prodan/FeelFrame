// Movie details screen displaying complete information about a selected movie

import './movieDetails.css';

import { renderHeader } from '../components/header.js';
import { renderEmptyState } from '../components/emptyState.js';
import { getMovieById } from '../utils/movieUtils.js';

export function renderMovieDetails(movieId, backPath = '/explore') {
  const movie = getMovieById(movieId);

  // Displays an empty state if the requested movie does not exist
  if (!movie) {
    return /*html*/ `
      <main class="screen movie-details-screen">

        ${renderHeader('Movie Details', backPath)}

        ${renderEmptyState({
          title: 'Movie not found',
          message: 'The requested movie is not available in the catalogue.',
        })}

        <a
          href="#${backPath}"
          class="button button-secondary"
        >
          Go Back
        </a>

      </main>
    `;
  }

  return /*html*/ `
    <main class="screen movie-details-screen">

      ${renderHeader('Movie Details', backPath)}

      <!-- Movie poster and main information -->
      <div class="movie-details-main">

        <img
          class="movie-details-poster"
          src="${movie.image}"
          alt="${movie.title.replace(/&/g, '&amp;').replace(/"/g, '&quot;')} poster"
          width="220"
          height="310"
          decoding="async"
        />

        <h1 class="movie-details-title">
          ${movie.title}
        </h1>

        <p class="movie-details-year">
          ${movie.year}
        </p>

        <p class="secondary-text">
          Directed by ${movie.director}
        </p>

      </div>

      ${renderMovieTags('Genres', movie.genres)}

      <!-- Movie description -->
      <section class="movie-details-section">

        <h2 class="movie-details-section-title">
          Description
        </h2>

        <p class="movie-details-description">
          ${movie.description}
        </p>

      </section>

      ${renderMovieTags('Moods', movie.moods)}

      ${renderMovieTags('Viewing context', movie.contexts)}

    </main>
  `;
}

// Displays a group of movie information tags
function renderMovieTags(title, tags) {
  return /*html*/ `
    <section class="movie-details-section">

      <h2 class="movie-details-section-title">
        ${title}
      </h2>

      <div class="movie-tags">

        ${tags.map(tag => /*html*/ `
          <span class="movie-tag">
            ${tag}
          </span>
        `).join('')}

      </div>

    </section>
  `;
}