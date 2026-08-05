// LogoCloud — the "trusted by" strip at the bottom of the dark hero.
// Real logos are image files; gray wordmarks stand in fine for practice.

const companies = [
  "OpenAI",
  "Figma",
  "Ramp",
  "Cursor",
  "Vercel",
  "Volvo",
  "Discord",
  "Lovable",
];

export default function LogoCloud() {
  return (
    <>
      <section>
        <p className="text-center text-sm text-white/70">
          Trusted by 98% of the Forbes Cloud 100
        </p>
      </section>

      <div className="sticky bottom-0 z-40 bg-[rgb(11,30,50)] py-3 mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-5">
        {companies.map((name) => (
          <span key={name} className="text-lg font-semibold text-white">
            {name}
          </span>
        ))}
      </div>
    </>
  );
}
