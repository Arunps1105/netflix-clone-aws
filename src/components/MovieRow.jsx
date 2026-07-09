import { memo } from "react";

import useMovies from "../hooks/useMovies";
import Loading from "./Loading";
import MovieCard from "./MovieCard";

function MovieRow({ title, category }) {
  const { movies, loading, error } = useMovies(category);

  return (
    <section className="space-y-4">
      <h2 className="px-4 text-xl font-bold text-white sm:px-6 lg:px-8">
        {title}
      </h2>

      {loading && <Loading variant="row" />}

      {error && (
        <div className="mx-4 rounded border border-red-900/70 bg-red-950/40 p-4 text-sm text-red-200 sm:mx-6 lg:mx-8">
          {error}
        </div>
      )}

      <div className="flex gap-4 overflow-x-auto px-4 pb-4 sm:px-6 lg:px-8">
        {!loading && movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
      </div>
    </section>
  );
}

export default memo(MovieRow);
