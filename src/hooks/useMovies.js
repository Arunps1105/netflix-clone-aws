import { useMemo } from "react";

import { getMoviesByCategory } from "../services/movieService";

function useMovies(category) {
  const movies = useMemo(() => getMoviesByCategory(category), [category]);

  return { movies, loading: false, error: "" };
}

export default useMovies;
