import { FaInstagram, FaLinkedin, FaFacebook, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { ChevronDown } from "lucide-react";

const companyLinks = [
  "About us",
  "Careers",
  "Security",
  "Status",
  "Terms & privacy",
  "Your privacy rights",
];

const downloadLinks = [
  "iOS & Android",
  "Mac & Windows",
  "Mail",
  "Calendar",
  "Web Clipper",
];

const resourceLinks = [
  "Help center",
  "Pricing",
  "Blog",
  "Community",
  "Connections",
  "Templates",
  "Partner programs",
];

const notionForLinks = ["Enterprise", "Small business", "Personal"];

const SocialIcon = ({ children, label }) => (
  <a
    href="#"
    aria-label={label}
    className="flex h-8 w-8 items-center justify-center rounded-md text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-500"
  >
    {children}
  </a>
);

const LinkColumn = ({ title, links }) => (
  <div className="min-w-max">
    <h3 className="mb-4 text-xs font-medium tracking-wide text-neutral-500">
      {title}
    </h3>

    <ul className="space-y-1">
      {links.map((link) => (
        <li key={link}>
          <a
            href="#"
            className="text-sm text-neutral-900 underline-offset-4 hover:underline"
          >
            {link}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default function Footer() {
  return (
    <footer className="w-full rounded-b-2xl bg-white px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[240px_1fr]">
        {/* Left section */}
        <div className="flex flex-col items-start">
          <a href="#" className="flex items-center gap-1">
            <img
              src="/notion-logo.svg"
              alt="Notion logo"
              className="h-12 w-12"
            />
            <span className="text-3xl font-semibold tracking-tight text-black">
              Notion
            </span>
          </a>

          <div className="mt-8 flex items-center gap-2">
            <SocialIcon label="Instagram">
              <FaInstagram className="h-5 w-5" />
            </SocialIcon>

            <SocialIcon label="X">
              <FaXTwitter className="h-5 w-5" />
            </SocialIcon>

            <SocialIcon label="LinkedIn">
              <FaLinkedin className="h-5 w-5" />
            </SocialIcon>

            <SocialIcon label="Facebook">
              <FaFacebook className="h-5 w-5" />
            </SocialIcon>

            <SocialIcon label="YouTube">
              <FaYoutube className="h-5 w-5" />
            </SocialIcon>
          </div>

          <button className="mt-14 flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-sm text-neutral-900 transition hover:bg-neutral-50">
            <span>🌐</span>
            English (US)
            <ChevronDown className="h-3.5 w-3.5 transition-transform hover:rotate-180" />
          </button>

          <a
            href="#"
            className="mt-4 text-sm text-neutral-500 underline-offset-4 hover:underline"
          >
            Cookie settings
          </a>

          <p className="mt-5 text-sm text-neutral-500">
            © 2026 Notion Labs, Inc.
          </p>
        </div>

        {/* Right section */}
        {/* Right section */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4 md:gap-10">
          <LinkColumn title="Company" links={companyLinks} />
          <LinkColumn title="Download" links={downloadLinks} />
          <LinkColumn title="Resources" links={resourceLinks} />

          <div className="flex flex-col justify-between gap-10">
            <LinkColumn title="Notion for" links={notionForLinks} />

            <a
              href="#"
              className="inline-flex items-center gap-2 text-sm font-medium text-neutral-900"
            >
              <span className="underline-offset-4 hover:underline">
                Explore more
              </span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
