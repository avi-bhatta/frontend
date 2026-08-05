// // Hero — the dark top section: headline, subtext, buttons, and an app mockup.
// // The dark background comes from the wrapper in page.js.

// export default function Hero() {
//   return (
//     <section className="mx-auto flex max-w-5xl flex-col items-center px-6 pb-20 pt-16 text-center">
//       {/* Headline */}
//       <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight text-white md:text-7xl">
//         Meet the night shift.
//       </h1>

//       {/* Subtext */}
//       <p className="mt-6 max-w-xl text-lg text-white/55">
//         Notion agents keep work moving 24/7. They capture knowledge, answer
//         questions, and push projects forward — all while you sleep.
//       </p>

//       {/* Buttons */}
//       <div className="mt-8 flex gap-3">
//         <a
//           href="#"
//           className="rounded-md bg-[#455dd3] px-5 py-2.5 font-medium text-white transition hover:brightness-110"
//         >
//           Get Notion free
//         </a>
//         <a
//           href="#"
//           className="rounded-md bg-white/10 px-5 py-2.5 font-medium text-white transition hover:bg-white/20"
//         >
//           Request a demo
//         </a>
//       </div>

//       {/* App screenshot mockup — a fake browser window built entirely from divs */}
//       <div className="mt-16 w-full overflow-hidden rounded-xl border border-white/10 bg-white shadow-2xl">
//         {/* window toolbar with the three traffic-light dots */}
//         <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-100 px-4 py-3">
//           <span className="h-3 w-3 rounded-full bg-red-400" />
//           <span className="h-3 w-3 rounded-full bg-yellow-400" />
//           <span className="h-3 w-3 rounded-full bg-green-400" />
//         </div>

//         {/* window body: a narrow sidebar + a main content area */}
//         <div className="flex">
//           <div className="hidden w-48 shrink-0 flex-col gap-3 border-r border-gray-200 bg-gray-50 p-4 sm:flex">
//             {Array.from({ length: 6 }).map((_, i) => (
//               <span key={i} className="h-3 rounded bg-gray-200" />
//             ))}
//           </div>
//           <div className="flex flex-1 flex-col gap-4 p-6 text-left">
//             <span className="h-6 w-1/3 rounded bg-gray-300" />
//             {Array.from({ length: 5 }).map((_, i) => (
//               <span key={i} className="h-3 w-full rounded bg-gray-200" />
//             ))}
//             <span className="h-3 w-2/3 rounded bg-gray-200" />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// Hero — the dark top section: headline, subtext, buttons, and hero video.
// The dark background comes from the wrapper in page.js.

const heroVideo =
  "https://videos.ctfassets.net/spoqsaf9291f/1EL7UZIXfcqngxsNSbL8tR/28ea847e3a4fceba7280d2b3239a73c1/web-homepage-hero-new_desktop_final.mp4";

export default function Hero() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col items-center px-6 pb-20 pt-16 text-center">
      {/* Headline */}
      <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight text-white md:text-7xl">
        Meet the night shift.
      </h1>

      {/* Subtext */}
      <p className="mt-6 max-w-xl text-lg text-white/55">
        Notion agents keep work moving 24/7. They capture knowledge, answer
        questions, and push projects forward — all while you sleep.
      </p>

      {/* Buttons */}
      <div className="mt-8 flex gap-3">
        <a
          href="#"
          className="rounded-md bg-[#455dd3] px-5 py-2.5 font-medium text-white transition hover:brightness-110"
        >
          Get Notion free
        </a>
        <a
          href="#"
          className="rounded-md bg-white/10 px-5 py-2.5 font-medium text-white transition hover:bg-white/20"
        >
          Request a demo
        </a>
      </div>

      {/* Hero video */}
      <div className="mt-16 w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-2 shadow-2xl">
        <video
          src={heroVideo}
          autoPlay
          muted
          loop
          playsInline
          className="w-full rounded-xl"
        />
      </div>
    </section>
  );
}
