import { navLinks, contact } from "../data/siteData";
import BrandMark from "./BrandMark";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 px-5 py-12 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col items-center justify-between gap-6 sm:flex-row">
          <a
            href="#"
            className="rounded-lg outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-cyan-300"
            aria-label="Abdul Baari home"
          >
            <BrandMark />
          </a>

          <ul className="flex flex-wrap items-center justify-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-zinc-500 transition-colors hover:text-zinc-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="glow-line mb-8" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-zinc-600">
            (c) {year} Abdul Baari. Built for freelance services.
          </p>
          <a
            href={`mailto:${contact.email}`}
            className="text-sm font-semibold text-cyan-200 transition-colors hover:text-white"
          >
            {contact.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
