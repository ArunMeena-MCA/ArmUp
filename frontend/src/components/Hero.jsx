import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";
import ChatFlow from "./ChatFlow";
import { brand } from "../data/content";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-40 pb-20 sm:pt-32 sm:pb-28">
      {/* faint grid backdrop */}
      <div
        className="absolute inset-0 bg-grid-pattern opacity-[0.04]"
        style={{ backgroundSize: "48px 48px" }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-eyebrow">Freelance Full-Stack &amp; AI Engineering Team</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.1] text-ink mt-4">
            We build the software that lets your business{" "}
            <span className="text-signal">stop doing things by hand.</span>
          </h1>
          <p className="text-ink-muted mt-6 text-lg leading-relaxed max-w-xl">
            {brand.name} is a two-person full-stack &amp; AI engineering team. We design and ship
            chatbots, voicebots, websites, CRMs, and Android apps that remove manual delays and
            reduce costly errors — for businesses that want to move faster.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-9">
            <a href="#contact" className="btn-primary">
              Start a Project <HiArrowRight />
            </a>
            <a href="#work" className="btn-secondary">
              View Our Work
            </a>
          </div>

          <div className="flex items-center gap-6 mt-10 text-xs text-ink-faint">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-signal animate-pulseSlow" /> Accepting new
              projects
            </span>
            <span>Avg. reply time: &lt; 24 hrs</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <div className="card-surface p-6 sm:p-8">
            <ChatFlow />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
