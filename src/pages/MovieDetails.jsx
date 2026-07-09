import { useMemo } from "react";
import { FaPlay, FaStar } from "react-icons/fa";
import { Link, useParams } from "react-router-dom";

import { useMovieContext } from "../context/MovieContext";
import { getMovieDetails } from "../services/movieService";

function MovieDetails() {
  const { movieId } = useParams();
  const { openTrailer } = useMovieContext();
  const movie = useMemo(() => getMovieDetails(movieId), [movieId]);

  const handlePlayTrailer = () => openTrailer(movie);

  if (!movie) {
    return (
      <main className="min-h-screen bg-black px-4 pt-28 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded border border-red-900/70 bg-red-950/40 p-4 text-red-200">
          Movie details unavailable.
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <section
        className="relative min-h-[68vh] bg-cover bg-center px-4 pt-28 sm:px-6 lg:px-8"
        style={{ backgroundImage: `url(${movie.backdrop})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />

        <div className="relative z-10 mx-auto grid max-w-7xl gap-8 md:grid-cols-[260px_1fr]">
          <img
            src={movie.poster}
            alt={movie.title}
            className="hidden rounded-lg shadow-2xl shadow-black/60 md:block"
          />

          <div className="max-w-3xl self-end pb-12">
            <Link to="/" className="text-sm font-semibold text-red-500 hover:text-red-400">
              Back to Home
            </Link>
            <h1 className="mt-4 text-4xl font-black sm:text-6xl">{movie.title}</h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-200">{movie.overview}</p>

            <div className="mt-6 flex flex-wrap gap-3 text-sm text-zinc-300">
              <span className="flex items-center gap-1 text-yellow-400">
                <FaStar /> {movie.voteAverage?.toFixed(1)}
              </span>
              <span>{movie.releaseDate || "Release date unavailable"}</span>
              <span>{movie.runtime ? `${movie.runtime} min` : "Runtime unavailable"}</span>
              <span>{movie.language}</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {movie.genres.map((genre) => (
                <span key={genre} className="rounded-full bg-zinc-800 px-3 py-1 text-sm">
                  {genre}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={handlePlayTrailer}
              className="mt-8 inline-flex items-center gap-2 rounded bg-white px-6 py-3 font-bold text-black transition hover:bg-zinc-200"
            >
              <FaPlay className="text-sm" />
              Play Trailer
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default MovieDetails;
