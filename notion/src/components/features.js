// Features — a light content section with a grid of feature cards.

const features = [
  {
    icon: "🗂️",
    title: "Triage product feedback",
    desc: "Agents sort and tag incoming feedback so nothing slips through.",
  },
  {
    icon: "💬",
    title: "Resolve support tickets in Slack",
    desc: "Answer common questions instantly, right where your team works.",
  },
  {
    icon: "🔔",
    title: "Respond to security alerts faster",
    desc: "Surface what matters and route it to the right people.",
  },
  {
    icon: "📊",
    title: "Automate weekly reporting",
    desc: "Pull updates together into a clean recap — every single week.",
  },
  {
    icon: "📚",
    title: "Build a team knowledge base",
    desc: "Capture decisions so answers are always one search away.",
  },
  {
    icon: "🤖",
    title: "Create your own Custom Agent",
    desc: "Describe a job in plain words and let Notion handle the rest.",
  },
];

export default function Features() {
  return (
    <section className="bg-[#f7f6f3] px-6 py-24">
      <div className="mx-auto max-w-6xl">
        {/* heading */}
        <h2 className="max-w-2xl text-4xl font-bold tracking-tight text-black md:text-5xl">
          Keep work moving 24/7.
        </h2>
        <p className="mt-4 text-lg text-gray-500">
          See what Custom Agents can do for your team.
        </p>

        {/* card grid: 1 column on phones, 2 on tablets, 3 on desktop */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gray-100 text-xl">
                {icon}
              </div>
              <h3 className="mt-4 font-semibold text-black">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
