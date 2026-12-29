import { HiOutlineCheckCircle } from "react-icons/hi";
import { stats, whyUs } from "../data/content";
import GlassCard from "./GlassCard";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./motion";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="shell">
        <SectionHeading title="20+ engineers, one team">
          We work at different companies and MNCs, and come together here as a freelance team covering full-stack development and AI engineering for organisations,
          institutes and firms of any size, from one-off projects to ongoing work.
        </SectionHeading>

        <div className="grid gap-5 sm:grid-cols-3">
          {stats.map((fact, i) => (
            <GlassCard key={fact.label} delay={i * 0.08} className="p-7">
              <p className="text-6xl font-semibold tracking-[-0.05em]">
                <span className="text-gradient">{fact.value}</span>
              </p>
              <p className="mt-3 text-muted">{fact.label}</p>
            </GlassCard>
          ))}
        </div>

        <div className="mt-14 grid gap-x-12 gap-y-9 sm:grid-cols-2">
          {whyUs.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 0.08} className="flex gap-4">
              <HiOutlineCheckCircle className="mt-0.5 shrink-0 text-2xl text-mint" aria-hidden="true" />
              <div>
                <h3 className="text-lg font-medium tracking-tight">{item.title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
