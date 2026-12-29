import { useEffect, useRef, useState } from "react";
import { HiOutlineAcademicCap, HiOutlineBriefcase } from "react-icons/hi";
import { initials } from "../lib/initials";
import SocialLinks from "./SocialLinks";

const PIXELS_PER_SECOND = 40;

// Mini cards drifting left to right. With too few cards to fill the row they stay still,
// because looping would show the same person twice side by side.
export default function MemberMarquee({ members }) {
  const frameRef = useRef(null);
  const setRef = useRef(null);
  const [width, setWidth] = useState(0); // width of one full set of cards, 0 = don't move

  useEffect(() => {
    const measure = () => {
      const setWidthPx = setRef.current.scrollWidth;
      setWidth(setWidthPx > frameRef.current.clientWidth ? setWidthPx : 0);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(frameRef.current);
    observer.observe(setRef.current);
    return () => observer.disconnect();
  }, [members]);

  const moving = width > 0;
  return (
    <div ref={frameRef} className={`marquee mt-8 ${moving ? "marquee-moving" : ""}`}>
      <div className="marquee-track" style={{ "--marquee-time": `${width / PIXELS_PER_SECOND}s` }}>
        <ul ref={setRef} className="flex shrink-0 gap-4 pr-4" aria-label="Team members">
          {members.map((member) => <MiniCard key={member.id} member={member} />)}
        </ul>
        {moving && (
          // second copy makes the loop seamless; hidden from keyboards and screen readers
          <ul className="marquee-copy flex shrink-0 gap-4 pr-4" aria-hidden="true" inert="">
            {members.map((member) => <MiniCard key={member.id} member={member} />)}
          </ul>
        )}
      </div>
    </div>
  );
}

function MiniCard({ member }) {
  const { github, linkedin, website } = member;
  return (
    <li className="mini-card flex w-[290px] shrink-0 flex-col rounded-[20px] p-5">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-violet/40 bg-violet/15 font-semibold">
          {initials(member.name)}
        </div>
        <div className="min-w-0">
          <h3 className="truncate font-semibold tracking-tight" title={member.name}>{member.name}</h3>
          <p className="line-clamp-2 text-sm leading-snug text-sky">{member.designation}</p>
        </div>
      </div>

      <ul className="mt-4 space-y-2 text-sm text-muted">
        {member.currentJob && (
          <li className="flex gap-2">
            <HiOutlineBriefcase className="mt-0.5 shrink-0 text-base" aria-hidden="true" /> {member.currentJob}
          </li>
        )}
        {member.education && (
          <li className="flex gap-2">
            <HiOutlineAcademicCap className="mt-0.5 shrink-0 text-base" aria-hidden="true" /> {member.education}
          </li>
        )}
      </ul>

      {member.achievements.length > 0 && (
        <ul className="mt-4 space-y-1.5 border-t border-line pt-4 text-sm leading-snug">
          {member.achievements.map((item, i) => (
            <li key={i} className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      )}

      {(github || linkedin || website) && (
        <SocialLinks small links={{ github, linkedin, website }} owner={member.name} className="mt-auto pt-4" />
      )}
    </li>
  );
}
