import { FaSearch } from "react-icons/fa";

function SearchBar({ value, onChange }) {
  return (
    <label className="relative block w-full">
      <span className="sr-only">Search movies</span>
      <FaSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search movies, genres, and titles"
        className="w-full rounded-md border border-zinc-800 bg-zinc-950 px-11 py-4 text-white outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-600/30"
        type="search"
      />
    </label>
  );
}

export default SearchBar;
