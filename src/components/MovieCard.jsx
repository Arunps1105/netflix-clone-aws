import { memo } from "react";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  const releaseYear = movie.releaseDate ? movie.releaseDate.slice(0, 4) : "N/A";

  return (
    <Link
      to={`/movie/${movie.id}`}
      className="group relative block min-w-[155px] overflow-hidden rounded-md bg-zinc-900 shadow-xl shadow-black/40 transition duration-300 hover:z-20 hover:scale-105 sm:min-w-[185px] lg:min-w-[205px]"
      aria-label={`Open details for ${movie.title}`}
    >
      <div className="aspect-[2/3] overflow-hidden">
        {movie.poster ? (
          <img
            src={movie.poster}
            alt={movie.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-zinc-800 px-4 text-center text-sm text-zinc-400">
            Poster unavailable
          </div>
        )}
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="absolute bottom-0 left-0 right-0 translate-y-4 p-3 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <h3 className="line-clamp-2 text-sm font-bold text-white">{movie.title}</h3>
        <div className="mt-2 flex items-center justify-between text-xs text-zinc-300">
          <span>{releaseYear}</span>
          <span className="flex items-center gap-1 text-yellow-400">
            <FaStar />
            {movie.voteAverage?.toFixed(1) || "N/A"}
          </span>
        </div>
      </div>
    </Link>
  );
}

export default memo(MovieCard);
