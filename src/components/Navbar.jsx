import { useState, useEffect } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { contact, navLinks } from "../data/siteData";
import BrandMark from "./BrandMark";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = () => setIsOpen(false);

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-zinc-950/82 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-6">
        <a
          href="#"
          className="rounded-lg outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-cyan-300"
          aria-label="Abdul Baari home"
        >
          <BrandMark />
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-zinc-400 hover:text-white transition-colors duration-200 font-medium"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${contact.email}`}
              className="group inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-100 hover:shadow-lg hover:shadow-cyan-500/20"
            >
              Hire Me
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
          </li>
        </ul>

        <button
          id="mobile-menu-toggle"
          className="rounded-lg p-2 text-zinc-300 transition-colors hover:bg-white/5 hover:text-white md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="space-y-1 border-b border-white/10 bg-zinc-950/95 px-6 pb-6 backdrop-blur-xl">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="block py-3 text-sm text-zinc-300 hover:text-white hover:pl-2 transition-all duration-200 border-b border-zinc-800/30 font-medium"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`mailto:${contact.email}`}
            onClick={handleNavClick}
            className="mt-4 block rounded-lg bg-white px-5 py-3 text-center text-sm font-semibold text-zinc-950 transition-all duration-200 hover:bg-cyan-100"
          >
            Hire Me
          </a>
        </div>
      </div>
    </nav>
  );
}
