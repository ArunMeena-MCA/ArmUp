import { AnimatePresence, motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { brand } from "../data/content";
import { EASE } from "./motion";

// Hidden on the hero and contact sections, which already show the WhatsApp link
export default function WhatsAppButton({ active }) {
  const visible = active !== "top" && active !== "contact";
  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={brand.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="glass-dense fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full text-[28px] text-[rgb(var(--c-whatsapp))]"
        >
          <FaWhatsapp />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
