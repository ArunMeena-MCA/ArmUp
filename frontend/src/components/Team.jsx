import { HiOutlineAcademicCap, HiOutlineBriefcase } from "react-icons/hi";
import { founders } from "../data/content";
import { initials } from "../lib/initials";
import GlassCard from "./GlassCard";
import MemberMarquee from "./MemberMarquee";
import SectionHeading from "./SectionHeading";
import SocialLinks from "./SocialLinks";

export default function Team({ members }) {
  return (
    <section id="team" className="section">
      <div className="shell">
        <SectionHeading title="The people writing your code">
          A group of 20+ engineers working at different companies and MNCs, brought together by two co-founders.
        </SectionHeading>

        <div className="grid gap-5 lg:grid-cols-2">
          {founders.map((founder, i) => (
            <GlassCard key={founder.id} delay={i * 0.08} className="p-7 sm:p-8">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-violet/40 bg-violet/15 text-xl font-semibold tracking-tight">
                  {initials(founder.name)}
                </div>
                <div className="min-w-0 flex-1 basis-40">
                  <h3 className="text-2xl font-semibold tracking-tight">{founder.name}</h3>
                  <p className="text-sky">{founder.designation}</p>
                </div>
                <SocialLinks links={founder.links} owner={founder.name} />
              </div>

              <ul className="mt-7 space-y-3 text-muted">
                {founder.experience.map((job) => (
                  <li key={job} className="flex gap-3">
                    <HiOutlineBriefcase className="mt-0.5 shrink-0 text-xl" aria-hidden="true" /> {job}
                  </li>
                ))}
                <li className="flex gap-3">
                  <HiOutlineAcademicCap className="mt-0.5 shrink-0 text-xl" aria-hidden="true" /> {founder.education}
                </li>
              </ul>

              <ul className="mt-6 space-y-3 border-t border-line pt-6">
                {founder.achievements.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>

        {members.length > 0 && <MemberMarquee members={members} />}
      </div>
    </section>
  );
}
