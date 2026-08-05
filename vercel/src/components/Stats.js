// Customer-result metrics shown right after the logos (social proof).

const stats = [
  { value: "6x", label: "Faster time to market" },
  { value: "90%", label: "Less time spent on infrastructure" },
  { value: "30%", label: "Faster page loads on average" },
  { value: "99.99%", label: "Uptime guaranteed" },
];

export default function Stats() {
  return (
    <section className="border-y border-white/10 px-6 py-20">
      <div className="mx-auto grid max-w-5xl gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="text-4xl font-bold sm:text-5xl">{stat.value}</p>
            <p className="mt-2 text-sm text-zinc-400">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
