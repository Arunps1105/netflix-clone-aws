import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

import Loading from "./components/Loading";
import Navbar from "./components/Navbar";
import TrailerModal from "./components/TrailerModal";

const Home = lazy(() => import("./pages/Home"));
const Search = lazy(() => import("./pages/Search"));
const MovieDetails = lazy(() => import("./pages/MovieDetails"));

function App() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/movie/:movieId" element={<MovieDetails />} />
          <Route
            path="*"
            element={
              <main className="flex min-h-screen items-center justify-center bg-black px-4 text-center text-white">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-500">
                    404
                  </p>
                  <h1 className="mt-4 text-4xl font-black">Page not found</h1>
                  <p className="mt-3 text-zinc-400">
                    The title you are looking for is not available.
                  </p>
                </div>
              </main>
            }
          />
        </Routes>
      </Suspense>
      <TrailerModal />
    </>
  );
}

export default App;
