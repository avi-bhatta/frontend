// The final call-to-action section before the footer.

export default function CTA() {
  return (
    <section className="px-6 py-24 text-center">
      <h2 className="text-3xl font-bold sm:text-4xl">Ready to deploy?</h2>
      <p className="mt-3 text-zinc-400">
        Start building with a free account today.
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
          Talk to an Expert
        </a>
      </div>
    </section>
  );
}
