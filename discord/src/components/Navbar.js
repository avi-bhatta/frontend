"use client";

import { useState, useEffect } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Download" },
  { label: "Nitro" },
  { label: "Discover" },
  {
    label: "Safety",
    isHorizontal: true,
    sections: [
      {
        title: "Resources",
        items: ["Family Center", "Safety Library", "Safety News"],
      },
      {
        title: "Hubs",
        items: [
          "Parent Hub",
          "Policy Hub",
          "Privacy Hub",
          "Transparency Hub",
          "Wellbeing Hub",
        ],
      },
    ],
  },
  {
    label: "Quests",
    sections: [
      {
        title: "Resources",
        items: ["Advertising", "Success Stories", "Quests FAQ"],
      },
    ],
  },
  {
    label: "Support",
    sections: [
      {
        title: "Resources",
        items: ["Help Center", "Feedback", "Submit a Request"],
      },
    ],
  },
  {
    label: "Blog",
    sections: [
      {
        title: "Collections",
        items: [
          "Featured",
          "Community",
          "Discord HQ",
          "Engineering and Developers",
          "How to Discord",
          "Policy & Safety",
          "Product & Features",
        ],
      },
    ],
  },
  {
    label: "Developers",
    sections: [
      {
        title: "Learn",
        items: [
          "Discord for Game Developers",
          "Community",
          "Discord HQ",
          "Engineering and Developers",
          "How to Discord",
          "Policy & Safety",
          "Product & Features",
        ],
      },
      {
        title: "Build",
        items: [
          "Official Game Communities",
          "Community",
          "Discord HQ",
          "Engineering and Developers",
          "How to Discord",
          "Policy & Safety",
          "Product & Features",
        ],
      },
    ],
  },
  { label: "Careers" },
];

function Section({ title, items }) {
  return (
    <div className="flex flex-col min-w-[160px]">
      <div className="px-3 py-2 text-gray-300 text-sm">{title}</div>

      {items.map((item) => (
        <a
          key={item}
          href="#"
          className="block px-3 py-2 text-sm font-bold hover:brightness-90 transition"
        >
          {item}
        </a>
      ))}
    </div>
  );
}

function Divider({ horizontal }) {
  return horizontal ? (
    <div className="w-px bg-white/20 mx-6 self-stretch" />
  ) : (
    <div className="h-px bg-white/20 my-3 mx-3" />
  );
}

export default function Navbar() {
  const [showOverlay, setShowOverlay] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const handler = () => {
      if (mq.matches) setMobileOpen(false);
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/70 backdrop-blur-xl transition-all duration-300 ${
          showOverlay || mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Fixed logo — top left */}
      <div className="fixed top-0 left-0 z-50 px-5 py-4 md:px-10 md:py-6 lg:py-10">
        <div className="text-lg md:text-xl font-extrabold text-white">Discord</div>
      </div>

      {/* Fixed right side — top right */}
      <div className="fixed top-0 right-0 z-50 px-5 py-4 md:px-10 md:py-6 lg:py-10 flex items-center gap-3">
        <a
          href="#"
          className="hidden md:flex items-center px-4 py-2 rounded-2xl font-semibold text-black bg-white hover:brightness-80 transition"
        >
          Log In
        </a>
        <button
          className="lg:hidden text-white"
          onClick={() => setMobileOpen(true)}
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Scrollable nav — center */}
      <header className="absolute top-0 z-50 w-full">
        <div className="flex justify-center px-5 py-4 md:px-10 md:py-6 lg:py-10">
          <nav className="hidden lg:flex items-center">
            {navLinks.map(({ label, sections, isHorizontal }) => {
              const hasDropdown = sections?.length > 0;

              return (
                <div
                  key={label}
                  className="relative group"
                  onMouseEnter={() => hasDropdown && setShowOverlay(true)}
                  onMouseLeave={() => setShowOverlay(false)}
                >
                  <a
                    href="#"
                    className="flex items-center py-[10px] px-[10px] xl:px-[16px] gap-1 text-sm xl:text-base font-bold rounded-xl hover:bg-[#5865F2]"
                  >
                    {label}
                    {hasDropdown && (
                      <ChevronDown className="ml-1 w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
                    )}
                  </a>

                  {hasDropdown && (
                    <div className="absolute mt-1 w-max hidden group-hover:block bg-[#5865F2] rounded-3xl p-6">
                      <div className={`flex ${isHorizontal ? "" : "flex-col"}`}>
                        {sections.map((section, i) => (
                          <div
                            key={i}
                            className={isHorizontal ? "flex items-start" : ""}
                          >
                            <Section {...section} />

                            {i !== sections.length - 1 && (
                              <Divider horizontal={isHorizontal} />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-4/5 sm:w-2/3 md:w-1/2 z-[60] bg-[#5865F2] flex flex-col rounded-l-[2.5rem] transition-transform duration-300 lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5">
          <div className="text-xl font-extrabold text-white">Discord</div>
          <button onClick={() => setMobileOpen(false)} className="text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 pt-6">
          {navLinks.map(({ label, sections }) => {
            const hasItems = sections?.length > 0;
            const isExpanded = mobileExpanded === label;

            return (
              <div key={label} className="border-b border-white/10">
                <button
                  onClick={() =>
                    hasItems && setMobileExpanded(isExpanded ? null : label)
                  }
                  className="flex items-center justify-between w-full py-4 sm:py-6 text-white font-bold text-sm sm:text-base"
                >
                  {label}
                  {hasItems && (
                    <ChevronDown
                      className={`w-4 h-4 text-white/30 transition-transform duration-200 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </button>

                {hasItems && isExpanded && (
                  <div className="pb-4 pl-2">
                    {sections.map((section) =>
                      section.items.map((item) => (
                        <a
                          key={item}
                          href="#"
                          className="block py-2 text-sm text-white/80 font-semibold"
                        >
                          {item}
                        </a>
                      )),
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="px-6 pb-8 flex flex-col gap-3">
          <a
            href="#"
            className="block text-center py-3 rounded-full border border-white/30 text-white font-semibold"
          >
            Log In
          </a>
          <a
            href="#"
            className="block text-center py-3 rounded-full bg-white text-black font-semibold"
          >
            Download for Mac
          </a>
        </div>
      </div>
    </>
  );
}
