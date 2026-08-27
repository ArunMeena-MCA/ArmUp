import { motion } from "framer-motion";
import { HiCheckCircle } from "react-icons/hi";
import { whyUs } from "../data/content";

export default function WhyUs() {
  return (
    <section className="py-24 border-t border-base-line bg-base-panel/40">
      <div className="max-w-7xl mx-auto px-6">
        <p className="section-eyebrow">Why Us</p>
        <h2 className="section-heading">Why teams choose to work with us</h2>

        <div className="grid sm:grid-cols-2 gap-6 mt-12">
          {whyUs.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex gap-4"
            >
              <HiCheckCircle className="text-signal text-2xl shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display font-semibold text-ink">{item.title}</h3>
                <p className="text-ink-muted text-sm mt-1.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
