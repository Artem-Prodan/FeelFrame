// Reusable movie preview card used in explore, quiz results and watchlist

import './movieCard.css';

export function renderMovieCard(movie, options = {}) {
  // Defines how the movie card behaves on different screens
  const {
    action = null,
    isSaved = false,
    showDetails = true,
    backPath = '/explore',
  } = options;

  // Defines the content displayed inside the movie card
  const movieContent = /*html*/ `
    <img
      class="movie-card-image"
      src="${movie.image}"
      alt=""
      width="64"
      height="90"
      loading="lazy"
      decoding="async"
    />

    <div class="movie-card-info">

      <h2 class="movie-card-title">
        ${movie.title}
      </h2>

      <p class="movie-card-genres">
        ${movie.genres.join(', ')}
      </p>

    </div>
  `;

  // Opens the movie details screen and preserves the source route
  const movieLink = showDetails
    ? /*html*/ `
        <a
          class="movie-card-link"
          href="#/movie/${movie.id}?from=${encodeURIComponent(backPath)}"
        >
          ${movieContent}
        </a>
      `
    : /*html*/ `
        <div class="movie-card-link">
          ${movieContent}
        </div>
      `;

  // Displays the movie information and optional action button
  return /*html*/ `
    <article class="card movie-card">

      ${movieLink}

      ${renderMovieAction(movie.id, action, isSaved)}

    </article>
  `;
}

// Displays different action buttons depending on the screen context
function renderMovieAction(movieId, action, isSaved) {
  if (action === 'save') {
    return /*html*/ `
      <button
        type="button"
        class="movie-card-action ${isSaved ? 'is-saved' : ''}"
        data-action="save-movie"
        data-movie-id="${movieId}"
        ${isSaved ? 'disabled' : ''}
      >
        ${isSaved ? 'Saved' : 'Save'}
      </button>
    `;
  }

  if (action === 'remove') {
    return /*html*/ `
      <button
        type="button"
        class="movie-card-action"
        data-action="remove-movie"
        data-movie-id="${movieId}"
      >
        Remove
      </button>
    `;
  }

  return '';
}