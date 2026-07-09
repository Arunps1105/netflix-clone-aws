/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, useState } from "react";

const MovieContext = createContext(null);

export function MovieProvider({ children }) {
  const [activeTrailer, setActiveTrailer] = useState(null);

  const value = useMemo(
    () => ({
      activeTrailer,
      openTrailer: setActiveTrailer,
      closeTrailer: () => setActiveTrailer(null),
    }),
    [activeTrailer],
  );

  return <MovieContext.Provider value={value}>{children}</MovieContext.Provider>;
}

export function useMovieContext() {
  const context = useContext(MovieContext);

  if (!context) {
    throw new Error("useMovieContext must be used inside MovieProvider.");
  }

  return context;
}
