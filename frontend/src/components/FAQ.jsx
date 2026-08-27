import { useState } from "react";
import { HiChevronDown } from "react-icons/hi";
import { faqs } from "../data/content";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-24 border-t border-base-line bg-base-panel/40">
      <div className="max-w-4xl mx-auto px-6">
        <p className="section-eyebrow">FAQs</p>
        <h2 className="section-heading">Frequently asked questions</h2>

        <div className="mt-10 divide-y divide-base-line border-t border-b border-base-line">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={faq.question}>
                <button
                  className="w-full flex items-center justify-between gap-4 py-5 text-left"
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                >
                  <span className="font-display font-medium text-ink">{faq.question}</span>
                  <HiChevronDown
                    className={`text-signal text-xl shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"
                  }`}
                  style={{ display: "grid" }}
                >
                  <div className="overflow-hidden">
                    <p className="text-ink-muted text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
