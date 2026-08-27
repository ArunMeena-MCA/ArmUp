import { HiOutlineChatAlt } from "react-icons/hi";
import { testimonials } from "../data/content";

export default function Testimonials() {
  return (
    <section className="py-24 border-t border-base-line">
      <div className="max-w-7xl mx-auto px-6">
      {testimonials.map((t) => (
        <div>
        <p className="section-eyebrow">Client Feedback</p>
        <h2 className="section-heading">What clients say</h2>

        <div className="grid sm:grid-cols-2 gap-6 mt-12">
            <div key={t.id} className="card-surface p-7">
              <HiOutlineChatAlt className="text-signal text-2xl" />
              <p className="text-ink mt-4 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              <p className="font-mono text-xs text-ink-muted mt-4">
                {t.name} <span className="text-ink-faint">— {t.role}</span>
              </p>
            </div>
        </div>
      </div>
      ))}
      </div>
    </section>
  );
}
