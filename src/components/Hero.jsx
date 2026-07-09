import { useMemo, useState } from "react";
import { FaInfoCircle, FaPlay } from "react-icons/fa";
import { Link } from "react-router-dom";

import { useMovieContext } from "../context/MovieContext";
import useMovies from "../hooks/useMovies";
import Loading from "./Loading";

function Hero() {
  const { movies, loading, error } = useMovies("trending");
  const { openTrailer } = useMovieContext();
  const [heroSeed] = useState(() => Math.random());

  const featuredMovie = useMemo(() => {
    if (!movies.length) {
      return null;
    }

    return movies[Math.floor(heroSeed * movies.length)];
  }, [heroSeed, movies]);

  const handlePlayTrailer = () => {
    if (!featuredMovie) {
      return;
    }

    openTrailer(featuredMovie);
  };

  if (loading) {
    return <Loading message="Loading featured movie..." />;
  }

  if (error || !featuredMovie) {
    return (
      <section className="flex min-h-[70vh] items-center bg-black px-4 pt-24 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="max-w-xl rounded border border-red-900/70 bg-red-950/40 p-4 text-red-200">
            {error || "Unable to load the hero banner."}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="home"
      className="relative flex min-h-[86vh] items-center overflow-hidden bg-cover bg-center px-4 pt-24 text-white sm:px-6 lg:px-8"
      style={{ backgroundImage: `url(${featuredMovie.backdrop})` }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-red-500">
            Trending This Week
          </p>

          <h1 className="mb-5 text-4xl font-black leading-tight text-white sm:text-6xl lg:text-7xl">
            {featuredMovie.title}
          </h1>

          <p className="mb-8 max-w-xl text-base leading-7 text-zinc-200 sm:text-lg">
            {featuredMovie.overview}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handlePlayTrailer}
              className="inline-flex items-center gap-2 rounded bg-white px-6 py-3 text-base font-bold text-black transition duration-200 hover:bg-zinc-200"
            >
              <FaPlay className="text-sm" />
              Play
            </button>

            <Link
              to={`/movie/${featuredMovie.id}`}
              className="inline-flex items-center gap-2 rounded bg-zinc-500/70 px-6 py-3 text-base font-bold text-white backdrop-blur transition duration-200 hover:bg-zinc-500"
            >
              <FaInfoCircle />
              More Info
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
