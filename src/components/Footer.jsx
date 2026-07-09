const footerLinks = [
  "Audio Description",
  "Help Center",
  "Gift Cards",
  "Media Center",
  "Investor Relations",
  "Jobs",
  "Terms of Use",
  "Privacy",
  "Legal Notices",
  "Cookie Preferences",
  "Corporate Information",
  "Contact Us",
];

function Footer() {
  return (
    <footer className="border-t border-zinc-900 bg-black px-4 py-12 text-zinc-500 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="mb-6 text-sm">Questions? Call 000-800-919-1694</p>

        <div className="grid gap-4 text-sm sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {footerLinks.map((link) => (
            <a
              key={link}
              href="#home"
              className="transition-colors duration-200 hover:text-zinc-300"
            >
              {link}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="mt-8 border border-zinc-700 px-4 py-2 text-sm text-zinc-400 transition-colors duration-200 hover:border-zinc-500 hover:text-zinc-200"
        >
          English
        </button>

        <p className="mt-8 text-sm">
          &copy; 2026 Netflix Clone. Built with local movie data.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
