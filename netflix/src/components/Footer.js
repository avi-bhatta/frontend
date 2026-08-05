const links = [
  "FAQ", "Help Center", "Account", "Media Center",
  "Investor Relations", "Jobs", "Ways to Watch", "Terms of Use",
  "Privacy", "Cookie Preferences", "Corporate Information", "Contact Us",
  "Speed Test", "Legal Notices", "Only on Netflix",
];

export default function Footer() {
  return (
    <footer className="py-12 px-8 border-t border-gray-800 max-w-4xl mx-auto">
      <a href="#" className="text-gray-400 underline">Questions? Contact us.</a>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 mb-6">
        {links.map((link) => (
          <a key={link} href="#" className="text-gray-500 text-sm underline hover:text-gray-300">
            {link}
          </a>
        ))}
      </div>
      <p className="text-gray-600 text-xs">Netflix Nepal</p>
    </footer>
  );
}
