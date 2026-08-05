// A row of company names to show "social proof".

const companies = [
  "Notion",
  "OpenAI",
  "Stripe",
  "Adobe",
  "Zapier",
  "eBay",
  "Loom",
  "Box",
];

export default function Logos() {
  return (
    <section className="border-y border-white/10 px-6 py-14">
      <p className="text-center text-sm text-zinc-500">
        The best teams in the world ship with Vercel
      </p>
      <div className="mx-auto mt-8 flex max-w-5xl flex-wrap items-center justify-center gap-x-12 gap-y-6">
        {companies.map((company) => (
          <span
            key={company}
            className="text-xl font-semibold text-zinc-600 transition-colors hover:text-zinc-300"
          >
            {company}
          </span>
        ))}
      </div>
    </section>
  );
}
