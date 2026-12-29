import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { fadeUp } from "./motion";

const MAX_TILT = 3; // degrees
const SPRING = { stiffness: 180, damping: 22 };

// Glass panel that fades up on scroll, tilts toward the cursor and carries a glare.
// The fade lives on the same element as the blur: a fading parent would switch the blur off.
export default function GlassCard({ delay = 0, tilt = true, className = "", children, ...rest }) {
  const reduced = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), SPRING);
  const rotateY = useSpring(useMotionValue(0), SPRING);

  function onPointerMove(e) {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    e.currentTarget.style.setProperty("--gx", `${x * 100}%`);
    e.currentTarget.style.setProperty("--gy", `${y * 100}%`);
    if (tilt && !reduced) {
      rotateX.set((0.5 - y) * 2 * MAX_TILT);
      rotateY.set((x - 0.5) * 2 * MAX_TILT);
    }
  }

  function onPointerLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      {...fadeUp(delay)}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={`glass glass-card ${className}`}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
