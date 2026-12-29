import { useEffect, useState } from "react";
import { api } from "../lib/api";

const EMPTY = { members: [], partners: [], testimonials: [] };

// Team members, partners and testimonials managed at /admin. If the API is down,
// those parts of the page stay hidden and everything else works.
export function useSiteContent() {
  const [content, setContent] = useState(EMPTY);

  useEffect(() => {
    let ignore = false;
    api("/api/content")
      .then((data) => !ignore && setContent({ ...EMPTY, ...data.content }))
      .catch((err) => console.warn("Team, partners and testimonials didn't load:", err.message));
    return () => {
      ignore = true;
    };
  }, []);

  return content;
}
