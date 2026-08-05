"use client";

import {
  Bot,
  CalendarDays,
  ChevronDown,
  Download,
  FileText,
  Lock,
  Mail,
  Mic,
  Network,
  Rows3,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";

import { useEffect, useState } from "react";

const productItemsLeft = [
  {
    label: "Notion AI",
    desc: "AI tools for work",
    icon: Sparkles,
    iconClass: "bg-orange-50 text-orange-500",
  },
  {
    label: "Agents",
    desc: "Automate busywork",
    icon: Bot,
    iconClass: "bg-orange-50 text-orange-500",
  },
  {
    label: "AI Meeting Notes",
    desc: "Perfectly written by AI",
    icon: Mic,
    iconClass: "bg-red-50 text-red-500",
  },
  {
    label: "Enterprise Search",
    desc: "Find answers instantly",
    icon: Search,
    iconClass: "bg-purple-50 text-purple-500",
  },
];

const productItemsMiddle = [
  {
    label: "Knowledge Base",
    desc: "Centralize your knowledge",
    icon: FileText,
    iconClass: "bg-blue-50 text-blue-500",
  },
  {
    label: "Docs",
    desc: "Simple and powerful",
    icon: FileText,
    iconClass: "bg-teal-50 text-teal-600",
  },
  {
    label: "Projects",
    desc: "Manage any project",
    icon: Target,
    iconClass: "bg-yellow-50 text-yellow-500",
  },
];

const productItemsRight = [
  {
    label: "Connections",
    desc: "Connect your apps",
    icon: Network,
    iconClass: "bg-neutral-100 text-neutral-500",
  },
  {
    label: "Security",
    desc: "Safe and scalable",
    icon: Lock,
    iconClass: "bg-neutral-100 text-neutral-500",
  },
];

const aiFeatureItems = [
  {
    label: "Notion AI",
    desc: "AI tools for work",
    icon: Sparkles,
    iconClass: "bg-orange-50 text-orange-500",
  },
  {
    label: "Agents",
    desc: "Automate busywork",
    icon: Bot,
    iconClass: "bg-orange-50 text-orange-500",
  },
  {
    label: "AI Meeting Notes",
    desc: "Perfectly written by AI",
    icon: Mic,
    iconClass: "bg-red-50 text-red-500",
  },
  {
    label: "Enterprise Search",
    desc: "Find answers instantly",
    icon: Search,
    iconClass: "bg-purple-50 text-purple-500",
  },
];

const navLinks = [
  {
    label: "Product",
    type: "product",
    menuWidth: "w-[828px]",
  },
  {
    label: "AI",
    type: "ai",
    menuWidth: "w-[828px]",
  },
  {
    label: "Solutions",
    type: "simple",
    menuWidth: "w-[828px]",
    columns: [
      {
        title: "Teams",
        links: [
          { label: "Eng & Product", featured: true },
          { label: "Design", featured: true },
          { label: "Marketing", featured: true },
          { label: "IT", featured: true },
        ],
      },
      {
        title: "Company size",
        links: ["Startups", "Small businesses", "Enterprise"],
      },
      {
        title: "Use Cases",
        links: ["Education", "Personal", "Professional", "AI use cases"],
      },
    ],
  },
  {
    label: "Resources",
    type: "simple",
    menuWidth: "w-[828px]",
    columns: [
      {
        title: "Resources",
        links: [
          { label: "Help center", featured: true },
          { label: "Templates", featured: true },
          { label: "Blog", featured: true },
          { label: "Community", featured: true },
        ],
      },
      {
        title: "Learn",
        links: ["Guides", "Customer stories", "Webinars", "Notion Academy"],
      },
      {
        title: "More",
        links: ["Integrations", "Connections", "Partner programs", "API docs"],
      },
    ],
  },
  { label: "Developers" },
  { label: "Enterprise" },
  { label: "Pricing" },
  { label: "Request a demo" },
];

function DropdownItem({ item }) {
  const Icon = item.icon;

  return (
    <a href="#" className="flex gap-2 rounded-md p-2 hover:bg-neutral-100">
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${item.iconClass}`}
      >
        <Icon className="h-4 w-4" />
      </span>

      <span>
        <span className="block text-[15px] font-medium leading-tight text-neutral-950">
          {item.label}
        </span>
        <span className="block text-[13px] leading-tight text-neutral-500">
          {item.desc}
        </span>
      </span>
    </a>
  );
}

function ProductDropdown() {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-4 text-black shadow-[0_14px_40px_rgba(0,0,0,0.10)]">
      <div className="flex items-center justify-between rounded-lg bg-neutral-100 p-4">
        <a href="#" className="flex items-center gap-4">
          <span className="flex h-20 w-20 items-center justify-center rounded-lg bg-white">
            <img src="/notion-logo.svg" alt="" className="h-12 w-12" />
          </span>

          <span>
            <span className="block text-2xl font-bold leading-tight">
              Notion
            </span>
            <span className="text-sm text-neutral-500">Your AI workspace</span>
          </span>
        </a>

        <div className="mr-12 space-y-2">
          <a
            href="#"
            className="flex items-center gap-2 rounded-md p-2 hover:bg-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-white">
              <CalendarDays className="h-4 w-4" />
            </span>
            <span className="text-[15px] font-medium">Notion Calendar</span>
          </a>

          <a
            href="#"
            className="flex items-center gap-2 rounded-md p-2 hover:bg-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-white">
              <Send className="h-4 w-4" />
            </span>
            <span className="text-[15px] font-medium">Notion Mail</span>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-x-8 px-1 py-4">
        <div className="space-y-1">
          {productItemsLeft.map((item) => (
            <DropdownItem key={item.label} item={item} />
          ))}
        </div>

        <div className="space-y-1">
          {productItemsMiddle.map((item) => (
            <DropdownItem key={item.label} item={item} />
          ))}
        </div>

        <div className="space-y-1">
          {productItemsRight.map((item) => (
            <DropdownItem key={item.label} item={item} />
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-neutral-200 px-2 pt-4 text-[13px]">
        <a
          href="#"
          className="flex items-center gap-2 text-neutral-700 hover:underline underline-offset-4"
        >
          <Rows3 className="h-4 w-4 text-neutral-500" />
          Merge cells in simple tables.
          <span className="text-blue-600">See what’s new →</span>
        </a>

        <a
          href="#"
          className="flex items-center gap-2 text-neutral-700 hover:underline underline-offset-4"
        >
          <Download className="h-4 w-4 text-neutral-500" />
          Download the <span className="text-blue-600">Notion App →</span>
        </a>
      </div>
    </div>
  );
}

function AIIllustration() {
  return (
    <div className="relative h-[190px] w-[220px]">
      <div className="absolute left-4 top-5 flex h-14 w-14 items-center justify-center rounded-full bg-red-500 text-2xl">
        🦊
      </div>
      <div className="absolute left-20 top-12 h-24 w-24 rounded-full bg-neutral-950" />
      <div className="absolute left-[92px] top-[70px] flex h-20 w-20 items-center justify-center rounded-full bg-neutral-200 text-4xl">
        🙂
      </div>
      <div className="absolute right-3 top-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-neutral-300 bg-white text-3xl">
        ?
      </div>
      <div className="absolute bottom-4 left-6 flex h-14 w-14 items-center justify-center rounded-full border-2 border-neutral-300 bg-white text-2xl">
        ✦
      </div>
      <div className="absolute bottom-5 right-8 flex h-16 w-16 items-center justify-center rounded-full bg-blue-500 text-3xl text-white">
        ✓
      </div>
    </div>
  );
}

function AIDropdown() {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white px-8 py-6 text-black shadow-[0_14px_40px_rgba(0,0,0,0.10)]">
      <div className="grid grid-cols-[230px_1fr_220px] gap-10">
        <AIIllustration />

        <div>
          <p className="mb-3 text-xs font-medium text-neutral-500">
            AI features
          </p>

          <div className="space-y-1">
            {aiFeatureItems.map((item) => (
              <DropdownItem key={item.label} item={item} />
            ))}
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-medium text-neutral-500">
            Explore use cases
          </p>

          <div className="space-y-3">
            <a
              href="#"
              className="block text-[15px] font-medium hover:underline underline-offset-4"
            >
              For work
            </a>
            <a
              href="#"
              className="block text-[15px] font-medium hover:underline underline-offset-4"
            >
              For life
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function SimpleDropdown({ columns }) {
  return (
    <div className="rounded-b-xl border border-t-0 border-neutral-100 bg-white px-6 py-7 text-black shadow-[0_14px_40px_rgba(0,0,0,0.10)]">
      <div
        className="grid gap-16"
        style={{
          gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`,
        }}
      >
        {columns.map((column) => (
          <div key={column.title}>
            <p className="mb-3 text-xs font-medium text-neutral-500">
              {column.title}
            </p>

            <div className="space-y-2">
              {column.links.map((link) => {
                const item = typeof link === "string" ? { label: link } : link;

                return (
                  <a
                    key={item.label}
                    href="#"
                    className={`block py-0.5 hover:underline underline-offset-4 ${
                      item.featured
                        ? "text-[23px] font-bold leading-tight"
                        : "text-[15px] font-medium"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DropdownContent({ link }) {
  if (link.type === "product") return <ProductDropdown />;
  if (link.type === "ai") return <AIDropdown />;
  if (link.type === "simple") return <SimpleDropdown columns={link.columns} />;

  return null;
}

export default function Navbar() {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    function handleScroll() {
      const darkHero = document.getElementById("dark-hero");
      const navbar = document.getElementById("navbar");

      if (!darkHero || !navbar) return;

      const heroBottom = darkHero.getBoundingClientRect().bottom;
      const navbarHeight = navbar.offsetHeight;

      setPastHero(heroBottom <= navbarHeight);
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      id="navbar"
      style={{
        backgroundColor: pastHero ? "white" : "rgb(11,30,50)",
      }}
      className={`sticky top-0 z-50 grid w-full grid-cols-[1fr_auto_1fr] items-center px-5 py-3.5 ${
        pastHero ? "border-b border-gray-200" : "border-b border-transparent"
      }`}
    >
      <a href="#" className="flex items-center justify-self-start">
        <img src="/notion-logo.svg" alt="Notion logo" className="h-8 w-8" />
      </a>

      <nav className="hidden min-[1200px]:flex justify-self-center gap-1 text-[14px]">
        {navLinks.map((link) => {
          const hasDropdown = Boolean(link.type);

          return (
            <div key={link.label} className="group">
              <a
                href="#"
                className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 transition-colors ${
                  pastHero
                    ? "text-black hover:bg-[rgb(242,242,242)] group-hover:bg-[rgb(242,242,242)]"
                    : "text-white hover:bg-[rgb(22,24,60)] group-hover:bg-[rgb(22,24,60)]"
                }`}
              >
                {link.label}

                {hasDropdown && (
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform group-hover:rotate-180 ${
                      pastHero ? "text-black" : "text-white"
                    }`}
                  />
                )}
              </a>

              {hasDropdown && (
                <div
                  className={`invisible absolute left-1/2 top-full z-50 -translate-x-1/2 translate-y-1 opacity-0 transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 ${link.menuWidth}`}
                >
                  <DropdownContent link={link} />
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="col-start-3 flex items-center justify-self-end gap-[18px] text-sm">
        <a
          href="#"
          className={`rounded-md px-4 py-2 font-medium text-white transition hover:brightness-110 ${
            pastHero ? "bg-[rgb(29,104,211)]" : "bg-[#455dd3]"
          }`}
        >
          Get Notion free
        </a>

        <a
          href="#"
          className={`rounded-md px-2.5 py-1.5 font-medium transition-colors ${
            pastHero
              ? "text-black hover:bg-[rgb(242,242,242)]"
              : "text-white hover:bg-[rgb(22,24,60)]"
          }`}
        >
          Log in
        </a>
      </div>
    </header>
  );
}
