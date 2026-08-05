// The big section at the top of the page.

export default function Hero() {
  return (
    <section className="px-6 py-28 text-center">
      <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
        Build and deploy on the AI Cloud.
      </h1>

      <p className="mx-auto mt-6 max-w-xl text-lg text-zinc-400">
        Vercel provides the developer tools and cloud infrastructure to build,
        scale, and secure a faster, more personalized web.
      </p>

      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a
          href="#"
          className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black hover:bg-zinc-200"
        >
          Start Deploying
        </a>
        <a
          href="#"
          className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white hover:bg-white/10"
        >
          Get a Demo
        </a>
      </div>
    </section>
  );
}
