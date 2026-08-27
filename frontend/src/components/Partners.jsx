import { partners } from "../data/content";

export default function Partners() {
  return (
    <section id="partners" className="py-20 border-t border-base-line bg-base-panel/40">
      <div className="max-w-7xl mx-auto px-6">
        <p className="section-eyebrow text-center">Partners</p>
        <h2 className="text-center font-display text-2xl font-semibold text-ink mt-3">
          Trusted by teams we've worked alongside
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mt-10">
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="card-surface h-24 flex items-center justify-center px-4 text-center"
            >
              <span className="font-display text-ink-muted font-medium tracking-tight">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
