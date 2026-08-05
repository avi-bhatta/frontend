import EmailForm from "./EmailForm";

const posters = Array.from({ length: 35 });

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background - tilted poster grid */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="grid grid-cols-7 gap-2 absolute inset-0"
          style={{
            transform: "rotate(-12deg) scale(1.3)",
            top: "-15%",
            left: "-5%",
            right: "-5%",
            bottom: "-15%",
            opacity: 0.3,
          }}
        >
          {posters.map((_, i) => (
            <div key={i} className="bg-gray-800 rounded-md aspect-[2/3]" />
          ))}
        </div>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl">
        <h2 className="text-4xl md:text-5xl font-black mb-4">
          Unlimited movies, TV shows, and more
        </h2>
        <p className="text-xl mb-2">Starts at USD 2.99. Cancel anytime.</p>
        <EmailForm />
      </div>
    </section>
  );
}
