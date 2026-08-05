export default function EmailForm() {
  return (
    <div className="mt-6">
      <p className="text-lg mb-4">
        Ready to watch? Enter your email to create or restart your membership.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-xl mx-auto">
        <input
          type="email"
          placeholder="Email address"
          className="flex-1 h-14 px-4 bg-black/50 border border-gray-500 rounded text-white placeholder-gray-400"
        />
        <button className="h-14 px-8 bg-[#e50914] hover:bg-red-700 text-white text-xl font-bold rounded flex items-center justify-center gap-2">
          Get Started &rsaquo;
        </button>
      </div>
    </div>
  );
}
