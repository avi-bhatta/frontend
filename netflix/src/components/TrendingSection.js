const trendingShows = [
  "Stranger Things",
  "Wednesday",
  "Squid Game",
  "The Witcher",
  "Money Heist",
  "Bridgerton",
  "Dark",
  "Arcane",
  "The Crown",
  "Ozark",
];

export default function TrendingSection() {
  return (
    <section className="py-12 px-8">
      <h2 className="text-2xl font-bold mb-6">Trending Now</h2>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {trendingShows.map((title, i) => (
          <div key={i} className="flex items-end shrink-0">
            <span
              className="text-8xl font-black italic mr-[-12px] relative z-0"
              style={{ WebkitTextStroke: "2px #666", color: "transparent" }}
            >
              {i + 1}
            </span>
            <div className="w-36 h-52 bg-gray-800 rounded-lg relative z-10 flex items-end p-2">
              <span className="text-xs font-semibold">{title}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
