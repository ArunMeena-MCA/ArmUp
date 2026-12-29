import { useEffect, useState } from "react";

const KEY = "armup-theme"; // also read by the inline script in index.html

export function useTheme() {
  // index.html has already resolved the theme before React starts
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === "light" ? "#F0F2FB" : "#080916";
  }, [theme]);

  const toggle = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // storage blocked: the choice just lasts for this visit
    }
  };

  return [theme, toggle];
}
