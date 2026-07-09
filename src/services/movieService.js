import { categories, movies } from "../data/movies";

export function getMoviesByCategory(category) {
  return categories[category] || categories.trending;
}

export function getMovieDetails(movieId) {
  return movies.find((movie) => movie.id === movieId);
}

export function searchMovies(query) {
  if (!query.trim()) {
    return [];
  }

  const normalizedQuery = query.toLowerCase();

  return movies.filter((movie) => {
    const searchableText = [
      movie.title,
      movie.overview,
      movie.releaseDate,
      movie.language,
      ...movie.genres,
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export function getFeaturedMovie(seed) {
  const trendingMovies = categories.trending;
  return trendingMovies[Math.floor(seed * trendingMovies.length)];
}
