export default function FeatureCard() {
  return (
    <section className="px-6 md:px-12 lg:px-20 py-16">
      <div className="max-w-7xl mx-auto rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden flex flex-col md:flex-row items-stretch">
        <div className="md:w-1/2 p-10 md:p-16 flex items-center justify-center">
          <div className="w-full max-w-sm h-80 md:h-96 rounded-2xl bg-white/10 flex items-center justify-center text-white/20 text-sm">
            Video placeholder
          </div>
        </div>

        <div className="md:w-1/2 p-10 md:p-16 flex flex-col justify-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold italic uppercase text-white leading-[1.1] tracking-tight">
            Make Your Group Chats More Fun
          </h2>
          <p className="mt-5 text-base md:text-lg text-white/70 leading-relaxed max-w-md">
            Use custom emoji, stickers, soundboard effects and more to add
            your personality to your voice, video, or text chat. Set your
            avatar and a custom status, and write your own profile to show up
            in chat your way.
          </p>
        </div>
      </div>
    </section>
  );
}
