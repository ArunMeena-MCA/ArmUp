import { brand } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-muted">
        <p>© {new Date().getFullYear()} {brand.name}</p>
        <a href="#top" className="transition-colors hover:text-ink">Back to top</a>
      </div>
    </footer>
  );
}
