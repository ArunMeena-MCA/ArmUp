import GlassCard from "./GlassCard";
import SectionHeading from "./SectionHeading";

export default function Partners({ partners }) {
  if (partners.length === 0) return null;
  return (
    <section id="partners" className="section">
      <div className="shell">
        <SectionHeading title="Teams we've worked with" />
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {partners.map((partner, i) => (
            <GlassCard key={partner.id} delay={(i % 4) * 0.06} className="flex h-28 items-center justify-center px-4 text-center font-medium">
              {partner.website ? (
                <a href={partner.website} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 after:rounded-panel">
                  {partner.name}
                </a>
              ) : (
                partner.name
              )}
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
