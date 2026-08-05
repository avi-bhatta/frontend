// The footer with link columns at the bottom of the page.

const footerColumns = [
  { heading: "Products", links: ["AI Gateway", "Fluid Compute", "Edge Network", "Analytics"] },
  { heading: "Resources", links: ["Docs", "Guides", "Templates", "Changelog"] },
  { heading: "Company", links: ["About", "Blog", "Careers", "Contact"] },
  { heading: "Legal", links: ["Privacy Policy", "Terms", "Cookies"] },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {footerColumns.map((column) => (
            <div key={column.heading}>
              <h3 className="text-sm font-semibold">{column.heading}</h3>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-zinc-400 hover:text-white">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-10 text-sm text-zinc-500">
          © 2026 Vercel Clone. Built for learning.
        </p>
      </div>
    </footer>
  );
}
