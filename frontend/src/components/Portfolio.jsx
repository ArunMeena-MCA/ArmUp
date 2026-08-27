import { motion } from "framer-motion";
import { projects } from "../data/content";

export default function Portfolio() {
  return (
    <section id="work" className="py-24 border-t border-base-line">
      <div className="max-w-7xl mx-auto px-6">
        <p className="section-eyebrow">Our Work</p>
        <h2 className="section-heading">Selected work</h2>
        <p className="section-sub">
          Illustrative examples of the kind of problems we solve.{" "}
          <span className="text-ink-faint">(Sample case studies — ask us for references.)</span>
        </p>

        <div className="grid lg:grid-cols-3 gap-6 mt-12">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="card-surface p-6 flex flex-col"
            >
              <h3 className="font-display font-semibold text-ink text-lg">{project.title}</h3>

              <div className="mt-5 space-y-4 flex-1">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wide text-ink-faint">
                    Problem
                  </p>
                  <p className="text-ink-muted text-sm mt-1">{project.problem}</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wide text-ink-faint">
                    Solution
                  </p>
                  <p className="text-ink-muted text-sm mt-1">{project.solution}</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wide text-signal">
                    Result
                  </p>
                  <p className="text-ink text-sm mt-1">{project.result}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] px-2 py-1 rounded bg-base-panel2 text-ink-faint border border-base-line"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
