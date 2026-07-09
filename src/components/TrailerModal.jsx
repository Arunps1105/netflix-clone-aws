import { FaTimes } from "react-icons/fa";

import { useMovieContext } from "../context/MovieContext";

function TrailerModal() {
  const { activeTrailer, closeTrailer } = useMovieContext();

  if (!activeTrailer) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 px-4">
      <div className="relative w-full max-w-5xl overflow-hidden rounded-lg bg-black shadow-2xl shadow-black">
        <button
          type="button"
          onClick={closeTrailer}
          className="absolute right-3 top-3 z-10 rounded-full bg-black/70 p-3 text-white transition hover:bg-red-600"
          aria-label="Close trailer"
        >
          <FaTimes />
        </button>

        <div className="aspect-video">
          <div
            className="flex h-full w-full items-center justify-center bg-cover bg-center"
            style={{ backgroundImage: `url(${activeTrailer.backdrop})` }}
          >
            <div className="h-full w-full bg-black/70 p-8 text-white sm:p-12">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-red-500">
                Preview
              </p>
              <h2 className="mt-4 text-3xl font-black sm:text-5xl">{activeTrailer.title}</h2>
              <p className="mt-4 max-w-2xl text-zinc-300">{activeTrailer.overview}</p>
              <p className="mt-8 text-sm text-zinc-500">
                Local demo trailer panel. No external video service is required.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrailerModal;
