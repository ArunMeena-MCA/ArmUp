import {
  HiOutlineChatAlt2,
  HiOutlineCog,
  HiOutlineDeviceMobile,
  HiOutlineGlobeAlt,
  HiOutlineSparkles,
  HiOutlineTemplate,
} from "react-icons/hi";
import { services } from "../data/content";
import GlassCard from "./GlassCard";
import SectionHeading from "./SectionHeading";

const LOOK = {
  "ai-chatbots": { icon: HiOutlineChatAlt2, accent: "violet" },
  "web-apps": { icon: HiOutlineGlobeAlt, accent: "sky" },
  crm: { icon: HiOutlineTemplate, accent: "pink" },
  android: { icon: HiOutlineDeviceMobile, accent: "mint" },
  automation: { icon: HiOutlineCog, accent: "amber" },
};
const DEFAULT_LOOK = { icon: HiOutlineSparkles, accent: "violet" };

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="shell">
        <SectionHeading title="What we build">
          Each one stands alone, and most projects combine a few of them.
        </SectionHeading>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const { icon: Icon, accent } = LOOK[service.id] || DEFAULT_LOOK;
            return (
              <GlassCard key={service.id} delay={(i % 3) * 0.08} className="flex flex-col p-7">
                <Icon className="text-3xl" style={{ color: `rgb(var(--c-${accent}))` }} aria-hidden="true" />
                <h3 className="mt-5 text-xl font-semibold tracking-tight">{service.title}</h3>
                <p className="mb-6 mt-2.5 leading-relaxed text-muted">{service.description}</p>
                <ul className="mt-auto flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <li key={tag} className="tag">{tag}</li>
                  ))}
                </ul>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
