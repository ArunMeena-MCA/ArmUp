import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  HiOutlinePaperAirplane,
  HiOutlineSparkles,
  HiOutlineGlobeAlt,
  HiOutlineDeviceMobile,
  HiOutlineCog,
  HiOutlineTrendingUp,
} from "react-icons/hi";

// A vertical "signal path" that lights up stage by stage, like current
// travelling through a circuit — each stage represents one part of the
// journey from first contact to a scaled-up business.
const STAGES = [
  {
    icon: HiOutlinePaperAirplane,
    label: "Reach out to us",
    detail: "One message is all it takes to get started.",
  },
  {
    icon: HiOutlineSparkles,
    label: "AI-powered applications",
    detail: "Chatbots, voicebots, and intelligent tools.",
  },
  {
    icon: HiOutlineGlobeAlt,
    label: "Modern web platforms",
    detail: "Fast, responsive sites built to convert visitors.",
  },
  {
    icon: HiOutlineDeviceMobile,
    label: "Android Apps & iOS Apps",
    detail: "Native apps your customers carry with them.",
  },
  {
    icon: HiOutlineCog,
    label: "CRM & process automation",
    detail: "Systems that cut manual work down to zero.",
  },
  {
    icon: HiOutlineTrendingUp,
    label: "Your business, leveled up",
    detail: "Less friction, fewer errors, more room to grow.",
  },
];

const STEP_INTERVAL = 1200; // ms between each stage lighting up
const HOLD_AT_END = 2400; // ms to pause once every stage is lit
const RESTART_DELAY = 500; // ms pause on a blank path before the loop restarts

export default function ChatFlow({ className = "" }) {
  const [activeIndex, setActiveIndex] = useState(-1); // -1 = nothing lit yet

  useEffect(() => {
    let timer;

    if (activeIndex < STAGES.length - 1) {
      timer = setTimeout(
        () => setActiveIndex((i) => i + 1),
        activeIndex === -1 ? RESTART_DELAY : STEP_INTERVAL
      );
    } else {
      timer = setTimeout(() => setActiveIndex(-1), HOLD_AT_END);
    }

    return () => clearTimeout(timer);
  }, [activeIndex]);

  return (
    <div className={className}>
      {/* Header strip */}

      <div className="flex flex-col">
        {STAGES.map((stage, i) => {
          const isActive = i <= activeIndex;
          const isLast = i === STAGES.length - 1;
          const Icon = stage.icon;

          return (
            <div key={stage.label} className="flex gap-4">
              {/* icon + connector column */}
              <div className="flex flex-col items-center">
                <motion.div
                  animate={
                    isActive
                      ? { scale: [0.75, 1.15, 1], opacity: 1 }
                      : { scale: 1, opacity: 1 }
                  }
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className={`relative w-9 h-9 shrink-0 rounded-full flex items-center justify-center border transition-colors duration-300 ${
                    isActive
                      ? "bg-signal border-signal text-[#04120E]"
                      : "bg-base-panel2 border-base-line text-ink-faint"
                  }`}
                  style={
                    isActive
                      ? { boxShadow: "0 0 16px 2px rgba(53,240,201,0.55)" }
                      : undefined
                  }
                >
                  <Icon className="text-base" />
                  {isActive && (
                    <motion.span
                      className="absolute inset-0 rounded-full border border-signal"
                      initial={{ scale: 1, opacity: 0.6 }}
                      animate={{ scale: 1.8, opacity: 0 }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  )}
                </motion.div>

                {!isLast && (
                  <div className="relative w-[2px] flex-1 min-h-[2.25rem] my-1 rounded-full bg-base-line overflow-hidden">
                    <motion.div
                      className="absolute inset-x-0 top-0 rounded-full bg-gradient-to-b from-signal to-volt"
                      style={{ boxShadow: "0 0 10px 1px rgba(53,240,201,0.6)" }}
                      animate={{ height: i < activeIndex ? "100%" : "0%" }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                    />
                  </div>
                )}
              </div>

              {/* content column */}
              <div className={isLast ? "pb-1" : "pb-6"}>
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="pt-1.5"
                    >
                      <p className="font-display text-ink font-medium leading-snug">
                        {stage.label}
                      </p>
                      <p className="text-ink-muted text-xs mt-1 leading-relaxed">
                        {stage.detail}
                      </p>
                      {isLast && <GrowthSparkline />}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Small animated upward bar-chart used to visually punctuate the final
// "leveled up" stage — bars grow from the baseline like a real metric would.
function GrowthSparkline() {
  const bars = [34, 52, 44, 68, 58, 88];

  return (
    <div className="flex items-end gap-1.5 h-11 mt-3" aria-hidden="true">
      {bars.map((height, i) => (
        <motion.div
          key={i}
          className="w-2.5 rounded-sm bg-gradient-to-t from-signal/30 to-signal"
          style={{ height: `${height}%`, transformOrigin: "bottom" }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.5, delay: 0.15 + i * 0.08, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}