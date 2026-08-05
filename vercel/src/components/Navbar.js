// Top navigation bar.

const navLinks = ["Products", "Solutions", "Resources", "Enterprise", "Pricing"];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 text-lg font-semibold">
          <svg viewBox="0 0 76 65" className="h-5 w-5 fill-white">
            <path d="M37.53 0 75.06 65H0z" />
          </svg>
          Vercel
        </a>

        {/* Links (hidden on small screens) */}
        <ul className="hidden gap-6 md:flex">
          {navLinks.map((link) => (
            <li key={link}>
              <a href="#" className="text-sm text-zinc-400 hover:text-white">
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Buttons */}
        <div className="flex items-center gap-3">
          <a href="#" className="text-sm text-zinc-400 hover:text-white">
            Log In
          </a>
          <a
            href="#"
            className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-black hover:bg-zinc-200"
          >
            Sign Up
          </a>
        </div>
      </nav>
    </header>
  );
}
