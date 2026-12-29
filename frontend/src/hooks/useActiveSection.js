import { useEffect, useState } from "react";

// Returns the id of the section crossing the upper-middle of the screen.
// A section can report a different nav entry with data-nav="team".
// Pass anything that adds or removes sections, so new ones get picked up.
export function useActiveSection(content) {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (hit) setActive(hit.target.dataset.nav || hit.target.id);
      },
      { rootMargin: "-40% 0px -59% 0px" }
    );
    document.querySelectorAll("main section").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [content]);

  return active;
}
