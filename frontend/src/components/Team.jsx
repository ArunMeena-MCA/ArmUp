import { motion } from "framer-motion";
import { HiOutlineBriefcase, HiOutlineAcademicCap, HiOutlineStar } from "react-icons/hi";
import { founders, extendedTeam } from "../data/content";

function initials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Team() {
  return (
    <section id="team" className="py-24 border-t border-base-line">
      <div className="max-w-7xl mx-auto px-6">
        <p className="section-eyebrow">Our Team</p>
        <h2 className="section-heading">The people behind the work</h2>
        <p className="section-sub">
          A core team, backed by additional collaborators when a project calls for more
          hands.
        </p>

        {/* Founders */}
        <div className="grid sm:grid-cols-2 gap-6 mt-12">
          {founders.map((founder, i) => (
            <motion.div
              key={founder.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="card-surface p-7"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-base-panel2 border border-signal/40 flex items-center justify-center font-display font-semibold text-signal">
                  {initials(founder.name)}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-ink text-lg">{founder.name}</h3>
                  <p className="text-signal text-sm">{founder.designation}</p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex gap-3">
                  <HiOutlineBriefcase className="text-ink-faint text-lg shrink-0 mt-0.5" />
                  <div>
                    <p className="text-ink-faint text-[11px] uppercase tracking-wide">Current Role</p>
                    <p className="text-ink-muted text-sm mt-0.5">{founder.currentJob}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <HiOutlineAcademicCap className="text-ink-faint text-lg shrink-0 mt-0.5" />
                  <div>
                    <p className="text-ink-faint text-[11px] uppercase tracking-wide">Education</p>
                    <p className="text-ink-muted text-sm mt-0.5">{founder.education}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <HiOutlineStar className="text-ink-faint text-lg shrink-0 mt-0.5" />
                  <div>
                    <p className="text-ink-faint text-[11px] uppercase tracking-wide">Achievements</p>
                    <ul className="mt-1 space-y-1">
                      {founder.achievements.map((item) => (
                        <li key={item} className="text-ink-muted text-sm leading-relaxed">
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Extended bench */}
        <div className="mt-16">
          {extendedTeam.map((member, i) => (
          <div>
            <h3 className="font-display font-semibold text-ink text-xl">
              Extended bench{" "}
              <span className="text-ink-muted font-normal text-base">— brought in as projects scale</span>
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="card-surface p-5"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-display font-semibold text-ink">{member.name}</h4>
                  <span className="text-[11px] text-signal">{member.experienceYears}y</span>
                </div>
                <p className="text-ink-muted text-sm mt-1">{member.role}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {member.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[10px] px-2 py-0.5 rounded bg-base-panel2 text-ink-faint border border-base-line"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
            ))}
        </div>
      </div>
    </section>
  );
}
