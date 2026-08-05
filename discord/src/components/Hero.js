import { Download } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 md:pt-40 lg:pt-48 pb-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-0">
          <div className="lg:w-1/2 text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold italic uppercase text-white leading-[1.05] tracking-tight">
              Group Chat That&apos;s All Fun &amp; Games
            </h1>
            <p className="mt-6 text-base md:text-lg text-white/70 max-w-md mx-auto lg:mx-0 leading-relaxed">
              Discord is great for playing games and chilling with friends, or
              even building a worldwide community. Customize your own space to
              talk, play, and hang out.
            </p>
          </div>

          <div className="lg:w-1/2 flex justify-center">
            <div className="w-full max-w-lg h-64 sm:h-80 md:h-96 rounded-2xl bg-white/5 flex items-center justify-center text-white/20 text-sm">
              Hero illustration
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-16">
          <a
            href="#"
            className="flex items-center gap-2 px-8 py-4 rounded-full bg-white text-black font-semibold hover:shadow-lg transition"
          >
            <Download className="w-5 h-5" />
            Download for Mac
          </a>
          <a
            href="#"
            className="px-8 py-4 rounded-full bg-[#5865F2] text-white font-semibold hover:brightness-110 transition"
          >
            Open Discord in your browser
          </a>
        </div>
      </div>
    </section>
  );
}
