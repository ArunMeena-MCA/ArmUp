import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { HiArrowDown, HiArrowRight } from "react-icons/hi";
import { brand, heroPhrases } from "../data/content";
import { EASE } from "./motion";
import SocialLinks from "./SocialLinks";

const enter = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col items-center justify-center px-5 pb-28 pt-28 text-center">
      <motion.h1
        {...enter(0)}
        className="text-[clamp(2.75rem,8.4vw,6.25rem)] font-semibold leading-[1.02] tracking-[-0.05em]"
      >
        We&rsquo;re <span className="text-gradient whitespace-nowrap">{brand.name}</span>
      </motion.h1>

      <motion.p {...enter(0.1)} className="mt-5 min-h-[1.75rem] font-mono text-base text-sky sm:text-xl">
        <Typewriter prefix="We build " phrases={heroPhrases} />
      </motion.p>

      <motion.p {...enter(0.2)} className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
        20+ engineers from different companies and MNCs, building the software that lets your business stop doing things by hand.
      </motion.p>

      <motion.div {...enter(0.3)} className="mt-9 flex flex-wrap justify-center gap-3">
        <a href="#contact" className="btn btn-primary">
          Start a project <HiArrowRight aria-hidden="true" />
        </a>
        <a href="#services" className="btn btn-glass">
          See what we build
        </a>
      </motion.div>

      <motion.div {...enter(0.4)} className="mt-9">
        <SocialLinks />
      </motion.div>

      <a href="#about" aria-label="Scroll to About" className="chip-round absolute bottom-8">
        <HiArrowDown style={{ animation: "nudge 1.8s ease-in-out infinite" }} />
      </a>
    </section>
  );
}

function Typewriter({ prefix, phrases }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const phrase = phrases[index];

  useEffect(() => {
    if (reduced) return;
    let wait = deleting ? 28 : 60;
    if (!deleting && length === phrase.length) wait = 1900;

    const timer = setTimeout(() => {
      if (!deleting && length === phrase.length) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else setLength((n) => n + (deleting ? -1 : 1));
    }, wait);
    return () => clearTimeout(timer);
  }, [reduced, deleting, length, phrase, phrases.length]);

  return (
    <>
      <span className="sr-only">
        {prefix}
        {phrases.join(", ")}
      </span>
      <span aria-hidden="true">
        {prefix}
        {reduced ? phrase : phrase.slice(0, length)}
        <span className="ml-0.5 inline-block h-[1.05em] w-[0.5em] translate-y-[0.18em] bg-current opacity-80" style={{ animation: "caret 1.1s step-end infinite" }} />
      </span>
    </>
  );
}
