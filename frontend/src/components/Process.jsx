import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { processSteps } from "../data/content";
import GlassCard from "./GlassCard";
import SectionHeading from "./SectionHeading";

export default function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section id="process" className="section">
      <div className="shell">
        <SectionHeading title="From first message to launch" />

        <ol ref={ref} className="relative space-y-5 pl-9 sm:pl-14">
          <div className="absolute bottom-3 left-[7px] top-3 w-[2px] rounded-full bg-line sm:left-[11px]" aria-hidden="true">
            <motion.div
              className="h-full w-full origin-top rounded-full"
              style={{ scaleY, background: "linear-gradient(rgb(var(--c-sky)), rgb(var(--c-violet)), rgb(var(--c-pink)))" }}
            />
          </div>

          {processSteps.map((step, i) => (
            <li key={step.title} className="relative">
              <span
                className="absolute -left-9 top-8 h-4 w-4 rounded-full border-[3px] border-violet bg-void sm:-left-[52px]"
                aria-hidden="true"
              />
              <GlassCard tilt={false} className="grid gap-2 p-7 md:grid-cols-[1fr_1.6fr] md:gap-8">
                <h3 className="text-xl font-semibold tracking-tight">
                  <span className="mr-3 font-mono text-sm font-normal text-muted">{i + 1}</span>
                  {step.title}
                </h3>
                <p className="leading-relaxed text-muted">{step.description}</p>
              </GlassCard>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
