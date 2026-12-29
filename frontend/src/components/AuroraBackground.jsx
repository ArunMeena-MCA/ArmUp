import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { orbits } from "../data/content";

const BLOBS = [
  { color: "sky", size: "78vmax", left: "-26vmax", top: "-24vmax", motion: "drift-a 26s" },
  { color: "violet", size: "74vmax", right: "-24vmax", top: "-6vmax", motion: "drift-b 32s" },
  { color: "pink", size: "66vmax", left: "20vw", bottom: "-38vmax", motion: "drift-c 38s" },
];

// One entry per item in `orbits`, in the same order. `depth` is how far (px) it follows the mouse.
const SYSTEMS = [
  { left: "31%", top: "95%", size: 170, time: 70, depth: 16, wide: true },
  { left: "10%", top: "25%", size: 210, time: 64, depth: 34 },
  { left: "89%", top: "21%", size: 200, time: 76, depth: 24 },
  { left: "9%", top: "76%", size: 200, time: 82, depth: 28, wide: true },
  { left: "89%", top: "74%", size: 220, time: 68, depth: 40 },
];

export default function AuroraBackground() {
  const reduced = useReducedMotion();
  const mx = useSpring(useMotionValue(0), { stiffness: 40, damping: 20 });
  const my = useSpring(useMotionValue(0), { stiffness: 40, damping: 20 });
  const { scrollY } = useScroll();
  // orbits step back once there is content to read on top of them
  const systemsOpacity = useTransform(scrollY, [0, 700], [0.9, 0.25]);

  useEffect(() => {
    if (reduced) return;
    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, mx, my]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-void" aria-hidden="true">
      <Layer mx={mx} my={my} depth={-22}>
        {BLOBS.map(({ color, size, motion: name, ...position }) => (
          <div
            key={color}
            className="aurora-blob"
            style={{ ...position, width: size, height: size, "--blob": `var(--c-${color})`, animation: `${name} ease-in-out infinite` }}
          />
        ))}
      </Layer>
      <div className="aurora-dots absolute inset-0" />
      <motion.div className="aurora-systems absolute inset-0" style={{ opacity: systemsOpacity }}>
        {orbits.map((group, i) => {
          const system = SYSTEMS[i % SYSTEMS.length];
          return (
            <Layer key={group.name} mx={mx} my={my} depth={system.depth} className={system.wide ? "hidden md:block" : ""}>
              <SkillSystem group={group} {...system} index={i} />
            </Layer>
          );
        })}
      </motion.div>
    </div>
  );
}

function Layer({ mx, my, depth, className = "", children }) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return (
    <motion.div className={`absolute inset-0 ${className}`} style={{ x, y }}>
      {children}
    </motion.div>
  );
}

function SkillSystem({ group, left, top, size, time, index }) {
  const color = `rgb(var(--c-${group.accent}))`;
  return (
    <div className="absolute" style={{ left, top, width: size, height: size, margin: -size / 2, color }}>
      <div className="h-full w-full" style={{ animation: `float ${18 + index * 3}s ease-in-out infinite` }}>
        <div className="absolute inset-[22%] rounded-full border border-current opacity-25" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
          <span className="h-2 w-2 rounded-full bg-current" style={{ boxShadow: "0 0 12px 1px currentColor" }} />
          <span className="max-w-[90px] text-center font-mono text-[9px] leading-tight text-muted">{group.name}</span>
        </div>
        <div
          className="orbit absolute inset-0"
          style={{ "--orbit-time": `${time}s`, animationDirection: index % 2 ? "reverse" : "normal" }}
        >
          <div className="absolute inset-0 rounded-full border border-dashed border-current opacity-20" />
          {group.labels.map((label, i) => {
            const angle = (i / group.labels.length) * Math.PI * 2 + index;
            return (
              <span
                key={label}
                className="orbit-label absolute rounded-full border border-line bg-void/70 px-2 py-1 font-mono text-[10px] leading-none"
                style={{
                  left: `${50 + 50 * Math.cos(angle)}%`,
                  top: `${50 + 50 * Math.sin(angle)}%`,
                  animationDirection: index % 2 ? "reverse" : "normal",
                }}
              >
                {label}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
