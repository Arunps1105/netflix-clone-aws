import Footer from "../components/Footer";
import Hero from "../components/Hero";
import MovieRow from "../components/MovieRow";

const rows = [
  { title: "Trending", category: "trending" },
  { title: "Popular", category: "popular" },
  { title: "Top Rated", category: "topRated" },
  { title: "Action", category: "action" },
  { title: "Comedy", category: "comedy" },
  { title: "Horror", category: "horror" },
  { title: "Romance", category: "romance" },
  { title: "Documentary", category: "documentary" },
  { title: "Animation", category: "animation" },
];

function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Hero />

      <main className="-mt-16 space-y-9 pb-12">
        {rows.map((row) => (
          <MovieRow key={row.category} title={row.title} category={row.category} />
        ))}
      </main>

      <Footer />
    </div>
  );
}

export default Home;
