// A strip showing the frameworks Vercel supports.

const frameworks = [
  "Next.js",
  "Svelte",
  "Vite",
  "Nuxt",
  "Turbopack",
  "React",
  "Astro",
  "Remix",
];

export default function Frameworks() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 text-center">
      <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Use your favorite framework
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-lg text-zinc-400">
        Vercel works with the frameworks you already know — deploy them with zero
        configuration.
      </p>

      {/* Framework cards */}
      <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
        {frameworks.map((framework) => (
          <div
            key={framework}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-6 text-sm font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
          >
            {framework}
          </div>
        ))}
      </div>
    </section>
  );
}
