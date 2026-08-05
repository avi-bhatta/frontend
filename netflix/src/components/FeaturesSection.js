const features = [
  {
    title: "Enjoy on your TV",
    desc: "Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.",
  },
  {
    title: "Download your shows to watch offline",
    desc: "Save your favorites easily and always have something to watch.",
  },
  {
    title: "Watch everywhere",
    desc: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
  },
  {
    title: "Create profiles for kids",
    desc: "Send kids on adventures with their favorite characters in a space made just for them — free with your membership.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-12 px-8">
      <h2 className="text-2xl font-bold mb-6">More Reasons to Join</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="bg-[#1a1a2e] border border-[#2a2a4a] rounded-2xl p-6 flex flex-col justify-between min-h-[220px]"
          >
            <div>
              <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-400">{feature.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
