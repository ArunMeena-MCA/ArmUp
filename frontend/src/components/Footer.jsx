import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";
import { brand } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-base-line py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="font-display font-semibold text-ink">
          <span className="text-signal">{"</>"}</span> {brand.name}
        </div>

        <p className="font-mono text-xs text-ink-faint text-center">
          © {new Date().getFullYear()} {brand.name}. We build digital experiences that matter.
        </p>

        <div className="flex items-center gap-4 text-ink-muted text-xl">
          {/* <a href="#" aria-label="LinkedIn" className="hover:text-signal transition-colors">
            <FaLinkedin />
          </a>
          <a href="#" aria-label="GitHub" className="hover:text-signal transition-colors">
            <FaGithub />
          </a>
          <a href="#" aria-label="Twitter" className="hover:text-signal transition-colors">
            <FaTwitter />
          </a> */}
        </div>
      </div>
    </footer>
  );
}
