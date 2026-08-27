import { techStack } from "../data/content";

export default function TechStack() {
  return (
    <section className="py-16 border-t border-base-line">
      <div className="max-w-7xl mx-auto px-6">
        <p className="section-eyebrow text-center">Our Toolkit</p>
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-xs px-3 py-1.5 rounded-full bg-base-panel border border-base-line text-ink-muted hover:border-signal hover:text-signal transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
