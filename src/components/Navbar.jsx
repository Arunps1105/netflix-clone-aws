import { useEffect, useState } from "react";
import { FaBars, FaBell, FaSearch, FaTimes } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";

const navLinks = ["Home", "TV Shows", "Movies", "New & Popular", "My List"];

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-colors duration-300 ${
        isScrolled ? "bg-black" : "bg-gradient-to-b from-black/90 via-black/50 to-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 text-white sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="text-2xl font-black tracking-tight text-red-600 sm:text-3xl"
            aria-label="Netflix home"
          >
            NETFLIX
          </Link>

          <ul className="hidden items-center gap-5 text-sm font-medium text-zinc-200 lg:flex">
            {navLinks.map((link) => (
              <li key={link}>
                <NavLink
                  to={link === "Home" ? "/" : "/"}
                  className="transition-colors duration-200 hover:text-white"
                >
                  {link}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-4">
          <Link
            to="/search"
            className="hidden text-zinc-200 transition-colors duration-200 hover:text-white sm:inline-flex"
            aria-label="Search"
          >
            <FaSearch className="text-lg" />
          </Link>

          <button
            type="button"
            className="hidden text-zinc-200 transition-colors duration-200 hover:text-white sm:inline-flex"
            aria-label="Notifications"
          >
            <FaBell className="text-lg" />
          </button>

          <div
            className="hidden h-8 w-8 rounded bg-gradient-to-br from-red-600 to-red-900 shadow-lg shadow-black/40 sm:block"
            aria-label="User avatar"
          />

          <button
            type="button"
            className="rounded bg-red-600 px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-red-700"
          >
            Sign In
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((current) => !current)}
            className="text-xl text-white lg:hidden"
            aria-label="Toggle mobile menu"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="border-t border-zinc-900 bg-black px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-4 text-sm font-medium text-zinc-200">
            {navLinks.map((link) => (
              <Link key={link} to="/" onClick={() => setIsMenuOpen(false)}>
                {link}
              </Link>
            ))}
            <Link to="/search" onClick={() => setIsMenuOpen(false)}>
              Search
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
