import { aiToolkit, techStack } from "../data/content";
import GlassCard from "./GlassCard";
import SectionHeading from "./SectionHeading";

export default function TechStack() {
  return (
    <section id="toolkit" className="section">
      <div className="shell">
        <SectionHeading title={<><span className="text-gradient">30+</span> technologies, one team</>}>
          We pick the stack that fits your product and the systems you already run.
        </SectionHeading>

        <GlassCard tilt={false} className="p-7 sm:p-9">
          <h3 className="text-2xl font-semibold tracking-tight">{aiToolkit.name}</h3>
          <dl className="mt-7 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {aiToolkit.capabilities.map((item) => (
              <div key={item.title}>
                <dt className="text-lg font-medium tracking-tight">{item.title}</dt>
                <dd className="mt-1.5 leading-relaxed text-muted">{item.description}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 grid gap-7 border-t border-line pt-7 lg:grid-cols-2">
            {aiToolkit.groups.map((group) => (
              <div key={group.name}>
                <h4 className="mb-3 font-medium">{group.name}</h4>
                <Tags items={group.items} accent="violet" />
              </div>
            ))}
          </div>
        </GlassCard>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {techStack.map((group, i) => (
            <GlassCard key={group.name} delay={(i % 2) * 0.08} className="p-7">
              <h3 className="mb-4 text-xl font-semibold tracking-tight">{group.name}</h3>
              <Tags items={group.items} accent={group.accent} />
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function Tags({ items, accent }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border px-3 py-1.5 font-mono text-[13px] leading-none"
          style={{ borderColor: `rgb(var(--c-${accent}) / 0.35)`, background: `rgb(var(--c-${accent}) / 0.1)` }}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
