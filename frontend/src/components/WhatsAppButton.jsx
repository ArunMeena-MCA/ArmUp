import { FaWhatsapp } from "react-icons/fa";
import { brand } from "../data/content";

export default function WhatsAppButton() {
  return (
    <a
      href={brand.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-signal text-[#04120E] flex items-center justify-center text-2xl shadow-[0_0_25px_-5px_rgba(53,240,201,0.7)] hover:scale-110 transition-transform"
    >
      <FaWhatsapp />
    </a>
  );
}
