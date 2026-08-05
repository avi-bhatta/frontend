// A simple grid of cards showing what you can build with Vercel.

const useCases = [
  { title: "AI Apps", text: "Add AI features to any product using the latest models." },
  { title: "Web Apps", text: "Ship fast, modern interfaces with your favorite framework." },
  { title: "Ecommerce", text: "Launch fast storefronts that convert and scale." },
  { title: "Agents", text: "Run complex AI workflows automatically for your users." },
  { title: "Marketing", text: "Publish landing pages without waiting on engineers." },
  { title: "Platforms", text: "Build multi-tenant platforms with isolated, fast sites." },
];

export default function UseCases() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="text-center text-3xl font-bold sm:text-4xl">
        Your product, delivered.
      </h2>
      <p className="mt-3 text-center text-zinc-400">
        Everything you need to build, ship, and scale on the web.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {useCases.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-white/10 bg-white/5 p-6"
          >
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm text-zinc-400">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
