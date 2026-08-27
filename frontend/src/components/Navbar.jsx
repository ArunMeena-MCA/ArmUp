import { useEffect, useState } from "react";
import { HiMenu, HiMoon, HiSun, HiX } from "react-icons/hi";
import { brand } from "../data/content";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#team", label: "Team" },
  { href: "#work", label: "Work" },
  { href: "#partners", label: "Partners" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar({ theme, onThemeChange }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-base/90 backdrop-blur-md border-b border-base-line" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="font-display font-semibold text-lg tracking-tight text-ink">
          <span className="text-signal">{"</>"}</span> {brand.name}
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-sm text-ink-muted hover:text-signal transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg border border-base-line bg-base-panel/60 p-1 backdrop-blur-md" aria-label="Choose theme">
            <button
              type="button"
              onClick={() => onThemeChange("light")}
              className={`h-8 w-8 rounded-md flex items-center justify-center transition-colors ${theme === "light" ? "bg-signal text-[#04120E]" : "text-ink-muted hover:text-signal"}`}
              aria-label="Use light theme"
              aria-pressed={theme === "light"}
              title="Light theme"
            >
              <HiSun aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onThemeChange("dark")}
              className={`h-8 w-8 rounded-md flex items-center justify-center transition-colors ${theme === "dark" ? "bg-signal text-[#04120E]" : "text-ink-muted hover:text-signal"}`}
              aria-label="Use dark theme"
              aria-pressed={theme === "dark"}
              title="Dark theme"
            >
              <HiMoon aria-hidden="true" />
            </button>
          </div>

          <a href="#contact" className="hidden md:inline-flex btn-primary !py-2 !px-5 text-sm">
            Start a Project
          </a>

          <button
            className="md:hidden text-ink text-2xl p-1"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="md:hidden bg-base/95 backdrop-blur-xl border-t border-base-line px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-mono text-sm text-ink-muted hover:text-signal transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setMenuOpen(false)} className="btn-primary text-sm">
            Start a Project
          </a>
        </div>
      )}
    </header>
  );
}
