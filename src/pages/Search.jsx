import { useMemo, useState } from "react";

import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";
import { searchMovies } from "../services/movieService";

function Search() {
  const [query, setQuery] = useState("");
  const movies = useMemo(() => searchMovies(query), [query]);

  const handleQueryChange = (nextQuery) => {
    setQuery(nextQuery);
  };

  return (
    <main className="min-h-screen bg-black px-4 pb-16 pt-28 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-6 text-3xl font-black sm:text-4xl">Search Movies</h1>
        <SearchBar value={query} onChange={handleQueryChange} />

        {query && movies.length === 0 && (
          <p className="mt-8 text-zinc-400">No movies found for "{query}".</p>
        )}

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </main>
  );
}

export default Search;
