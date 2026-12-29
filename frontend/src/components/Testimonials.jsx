import GlassCard from "./GlassCard";
import SectionHeading from "./SectionHeading";

export default function Testimonials({ testimonials }) {
  if (testimonials.length === 0) return null;
  return (
    <section id="testimonials" className="section">
      <div className="shell">
        <SectionHeading title="What clients say" />
        <div className="grid gap-5 md:grid-cols-2">
          {testimonials.map((item, i) => (
            <GlassCard key={item.id} delay={(i % 2) * 0.08} className="p-7 sm:p-8">
              <blockquote className="text-lg leading-relaxed">&ldquo;{item.quote}&rdquo;</blockquote>
              <p className="mt-5 font-medium">{item.name}</p>
              {item.role && <p className="text-muted">{item.role}</p>}
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
