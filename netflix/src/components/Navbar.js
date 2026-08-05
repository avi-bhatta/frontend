export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-5 absolute top-0 left-0 right-0 z-10">
      <h1 className="text-[#e50914] text-3xl font-extrabold tracking-wider">NETFLIX</h1>
      <a href="#" className="bg-[#e50914] text-white text-sm font-semibold px-4 py-1.5 rounded">
        Sign In
      </a>
    </nav>
  );
}
