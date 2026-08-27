import { motion } from "framer-motion";
import {
  HiOutlineChatAlt2,
  HiOutlineGlobeAlt,
  HiOutlineTemplate,
  HiOutlineDeviceMobile,
  HiOutlineCog,
  HiOutlineSparkles,
} from "react-icons/hi";
import { services } from "../data/content";

const ICONS = {
  "ai-chatbots": HiOutlineChatAlt2,
  "web-apps": HiOutlineGlobeAlt,
  crm: HiOutlineTemplate,
  android: HiOutlineDeviceMobile,
  automation: HiOutlineCog,
  "ai-solutions": HiOutlineSparkles,
};

export default function Services() {
  return (
    <section id="services" className="py-24 border-t border-base-line">
      <div className="max-w-7xl mx-auto px-6">
        <p className="section-eyebrow">Services</p>
        <h2 className="section-heading">What we build</h2>
        <p className="section-sub">
          Six ways we typically help businesses move faster — often combined into a single
          project.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
          {services.map((service, i) => {
            const Icon = ICONS[service.id] || HiOutlineSparkles;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                className="card-surface p-6 hover:border-signal/50 transition-colors group"
              >
                <div className="w-11 h-11 rounded-lg bg-base-panel2 border border-base-line flex items-center justify-center text-signal text-xl group-hover:bg-signal group-hover:text-[#04120E] transition-colors">
                  <Icon />
                </div>
                <h3 className="font-display text-lg font-semibold text-ink mt-5">
                  {service.title}
                </h3>
                <p className="text-ink-muted text-sm mt-2 leading-relaxed">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] uppercase tracking-wide px-2 py-1 rounded bg-base-panel2 text-ink-faint border border-base-line"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
