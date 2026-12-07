// Helper functions for filtering, finding and recommending movies

import { MOVIES } from '../data/movies.js';

// Search movies by title regardless of letter case
export function searchMoviesByTitle(query) {
  const normalizedQuery = query.trim().toLowerCase();

  return MOVIES.filter(movie =>
    movie.title.toLowerCase().includes(normalizedQuery)
  );
}

// Find a movie using its unique identifier
export function getMovieById(movieId) {
  return MOVIES.find(movie => movie.id === movieId);
}

/*
  Recommendation Algorithm

  Each movie starts with a score of 0.

  +1 point if the movie matches the selected mood.
  +1 point if the movie matches the selected genre.
  +1 point if the movie matches the selected context.

  Movies are sorted by score and the top 3 are displayed.
*/

export function getRecommendedMovies(
  selectedMood,
  selectedGenre,
  selectedContext
) {
  const scoredMovies = MOVIES.map(movie => {
    let score = 0;

    if (movie.moods.includes(selectedMood)) {
      score += 1;
    }

    if (movie.genres.includes(selectedGenre)) {
      score += 1;
    }

    if (movie.contexts.includes(selectedContext)) {
      score += 1;
    }

    return {
      ...movie,
      score,
    };
  });

  // Sorts movies by score and returns the three best matches
  return scoredMovies
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

// Randomly selects one movie from the provided recommendations
export function getRandomMovie(movies) {
  // Prevents selection from an empty movie list
  if (movies.length === 0) {
    return null;
  }

  const randomIndex = Math.floor(
    Math.random() * movies.length
  );

  return movies[randomIndex];
}