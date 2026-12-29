import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiPlus } from "react-icons/hi";
import { faqs } from "../data/content";
import GlassCard from "./GlassCard";
import SectionHeading from "./SectionHeading";
import { EASE } from "./motion";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section">
      <div className="shell grid gap-x-12 lg:grid-cols-[1fr_1.7fr]">
        <SectionHeading title="Common questions" />

        <GlassCard tilt={false} className="divide-y divide-line px-6 sm:px-8">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={faq.question}>
                <h3>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-lg font-medium tracking-tight"
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                  >
                    {faq.question}
                    <HiPlus className={`shrink-0 text-xl text-muted transition-transform duration-300 ease-aurora ${isOpen ? "rotate-45" : ""}`} aria-hidden="true" />
                  </button>
                </h3>
                <div id={`faq-${i}`}>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-8 leading-relaxed text-muted">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </GlassCard>
      </div>
    </section>
  );
}
