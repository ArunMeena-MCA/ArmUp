import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { HiOutlineGlobeAlt, HiOutlineMail, HiOutlinePhone } from "react-icons/hi";
import { brand } from "../data/content";

const ICONS = {
  whatsapp: { icon: FaWhatsapp, label: "WhatsApp", color: "var(--c-whatsapp)" },
  email: { icon: HiOutlineMail, label: "Email", color: "234 67 53" },
  phone: { icon: HiOutlinePhone, label: "Phone", color: "var(--c-sky)" },
  github: { icon: FaGithub, label: "GitHub", color: "var(--c-ink)" },
  linkedin: { icon: FaLinkedinIn, label: "LinkedIn", color: "var(--c-linkedin)" },
  website: { icon: HiOutlineGlobeAlt, label: "Website", color: "var(--c-violet)" },
};

const studioLinks = {
  whatsapp: brand.whatsapp,
  email: `mailto:${brand.email}`,
  phone: `tel:${brand.phone1.replace(/\s/g, "")}`,
};

// Skips empty links. Defaults to the studio's own channels; pass `links` and `owner` for a person.
export default function SocialLinks({ links = studioLinks, owner = brand.name, small = false, className = "" }) {
  return (
    <ul className={`flex gap-2.5 ${className}`}>
      {Object.entries(links).filter(([, href]) => href).map(([key, href]) => {
        const { icon: Icon, label, color } = ICONS[key];
        const external = href.startsWith("http");
        return (
          <li key={key}>
            <a
              href={href}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              aria-label={`${owner}: ${label}`}
              title={label}
              className={`chip-round ${small ? "!h-9 !w-9 !text-base" : ""}`}
              style={{ "--brand": color }}
            >
              <Icon style={{ color: `rgb(${color})` }} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
