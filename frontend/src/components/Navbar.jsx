import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi";
import { brand } from "../data/content";
import { EASE } from "./motion";

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "team", label: "Team" },
  { id: "faq", label: "FAQ" },
];

export default function Navbar({ theme, onToggleTheme, active }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const burgerRef = useRef(null);
  const [first, ...rest] = brand.name.split(" ");

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      burgerRef.current?.focus();
    };
    const onPointer = (e) => {
      if (!headerRef.current?.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen]);

  return (
    <motion.header ref={headerRef} layoutRoot className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4">
      <nav
        aria-label="Main"
        className="glass-dense mx-auto flex h-14 max-w-[1024px] items-center justify-between rounded-full pl-5 pr-2"
      >
        <a href="#top" className="whitespace-nowrap rounded-full text-[17px] font-semibold tracking-tight">
          <span className="text-gradient">{first}</span> <span className="font-normal text-muted">{rest.join(" ")}</span>
        </a>

        <div className="hidden items-center lg:flex">
          {NAV_LINKS.map(({ id, label }) => {
            const isActive = active === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={isActive ? "true" : undefined}
                className={`relative rounded-full px-3.5 py-2 text-sm transition-colors ${isActive ? "text-ink" : "text-muted hover:text-ink"}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-full border border-violet/30 bg-gradient-to-r from-sky/20 via-violet/25 to-pink/20"
                  />
                )}
                {label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            className="flex h-10 w-10 items-center justify-center rounded-full text-lg text-muted transition-colors hover:text-ink"
          >
            {theme === "light" ? <HiOutlineMoon /> : <HiOutlineSun />}
          </button>
          <a href="#contact" className="btn btn-primary hidden !px-5 !py-2.5 !text-sm sm:inline-flex">
            Start a project
          </a>
          <button
            ref={burgerRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="relative h-10 w-10 rounded-full lg:hidden"
          >
            {[-1, 1].map((side) => (
              <motion.span
                key={side}
                className="absolute left-[11px] top-[19px] h-[2px] w-[18px] rounded-full bg-ink"
                initial={false}
                animate={menuOpen ? { y: 0, rotate: side * 45 } : { y: side * 3.5, rotate: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
              />
            ))}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="glass-dense mx-auto mt-2 max-w-[1024px] origin-top rounded-panel p-3 lg:hidden"
          >
            {NAV_LINKS.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                aria-current={active === id ? "true" : undefined}
                className={`block rounded-2xl px-4 py-3 text-base ${active === id ? "bg-violet/15 text-ink" : "text-muted"}`}
              >
                {label}
              </a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)} className="btn btn-primary mt-2 w-full sm:hidden">
              Start a project
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
