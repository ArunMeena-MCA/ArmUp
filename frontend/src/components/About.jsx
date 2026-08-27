import { motion } from "framer-motion";
import { HiOutlineLightBulb, HiOutlineUserGroup, HiOutlineClock, HiOutlineShieldCheck } from "react-icons/hi";

const points = [
  {
    icon: HiOutlineLightBulb,
    title: "We build practical tech, not just fancy tech",
    description: "Chatbots, websites, mobile apps, CRMs — whatever helps your business run smoother.",
  },
  {
    icon: HiOutlineClock,
    title: "We save you time",
    description: "We find the slow, repetitive parts of your work and automate them for you.",
  },
  {
    icon: HiOutlineShieldCheck,
    title: "We reduce costly mistakes",
    description: "Manual work leads to human error. Our solutions are built to catch and prevent that.",
  },
  {
    icon: HiOutlineUserGroup,
    title: "You work directly with us",
    description: "No sales team, no middlemen — just two engineers who understand your project end-to-end.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 border-t border-base-line">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-eyebrow">About Us</p>
          <h2 className="section-heading">Who we are, in plain terms</h2>
          <p className="section-sub">
            We're a freelance team offering full-stack development and AI engineering
            services — here to help businesses of any size get more done with less manual effort.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 mt-12">
          {points.map((point, i) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex gap-4"
            >
              <div className="w-11 h-11 shrink-0 rounded-lg bg-base-panel2 border border-base-line flex items-center justify-center text-signal text-xl">
                <point.icon />
              </div>
              <div>
                <h3 className="font-display font-semibold text-ink">{point.title}</h3>
                <p className="text-ink-muted text-sm mt-1.5 leading-relaxed">{point.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="card-surface p-6 sm:p-8 mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6"
        >
          <div className="w-12 h-12 shrink-0 rounded-full bg-signal/10 border border-signal/30 flex items-center justify-center text-signal text-2xl">
            <HiOutlineUserGroup />
          </div>
          <p className="text-ink leading-relaxed">
            We offer our services on a <span className="text-signal font-medium">freelance basis</span>{" "}
            and love partnering with{" "}
            <span className="text-signal font-medium">organisations, institutes, and firms</span>{" "}
            of any size — whether it's a one-off project or an ongoing collaboration.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
