import { useRef, useState } from "react";
import { HiArrowRight, HiOutlineLocationMarker, HiOutlineMail, HiOutlinePhone } from "react-icons/hi";
import { brand } from "../data/content";
import { api } from "../lib/api";
import Field from "./Field";
import GlassCard from "./GlassCard";
import SectionHeading from "./SectionHeading";
import SocialLinks from "./SocialLinks";

const PROJECT_TYPES = [
  "AI Chatbot / Voicebot",
  "Website / Web App",
  "CRM System",
  "Android App",
  "Process Automation",
  "Custom AI Solution",
  "Not sure yet",
];

const EMPTY_FORM = { name: "", email: "", phone: "", company: "", projectType: "", message: "", website: "" };

// Same rules and wording as backend/routes/contact.js, which has the final say
function validate(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = "Please enter a valid email address.";
  if (form.message.trim().length < 10) errors.message = "Please add a few more details about your project.";
  return errors;
}

export default function Contact() {
  const formRef = useRef(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function showFieldErrors(found) {
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) formRef.current.elements[first]?.focus();
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (status === "submitting") return;
    setStatusMessage("");

    const found = validate(form);
    if (Object.keys(found).length > 0) {
      setStatus("idle");
      showFieldErrors(found);
      return;
    }

    setStatus("submitting");
    setErrors({});
    try {
      const data = await api("/api/contact", { method: "POST", body: form });
      setStatus("success");
      setStatusMessage(data.message);
      setForm(EMPTY_FORM);
    } catch (err) {
      setStatus("error");
      setStatusMessage(
        err.offline ? "We couldn't reach the server. Try again, or message us on WhatsApp or by email." : err.message
      );
      showFieldErrors(err.errors);
    }
  }

  const field = (name) => ({ name, value: form[name], onChange: handleChange, error: errors[name] });

  return (
    <section id="contact" className="section">
      <div className="shell">
        <SectionHeading title="Tell us about your project">
          Share a few details and we&rsquo;ll reply within 24 hours to set up a quick call.
        </SectionHeading>

        <div className="grid gap-5 lg:grid-cols-[1.7fr_1fr]">
          <GlassCard tilt={false} className="p-6 sm:p-8">
            <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" required autoComplete="name" maxLength={100} {...field("name")} />
                <Field label="Email" required type="email" autoComplete="email" maxLength={254} {...field("email")} />
                <Field label="Phone" type="tel" autoComplete="tel" maxLength={40} {...field("phone")} />
                <Field label="Company" autoComplete="organization" maxLength={120} {...field("company")} />
              </div>
              <Field as="select" label="Project type" {...field("projectType")}>
                <option value="">Select one</option>
                {PROJECT_TYPES.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </Field>
              <Field
                as="textarea"
                label="Project details"
                required
                rows={5}
                maxLength={5000}
                placeholder="What are you trying to build or automate?"
                {...field("message")}
              />

              {/* Hidden from people; bots that fill it in are dropped by the API */}
              <div className="hidden" aria-hidden="true">
                <input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={handleChange} />
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <button type="submit" disabled={status === "submitting"} className="btn btn-primary w-full sm:w-auto">
                  {status === "submitting" ? "Sending…" : "Send message"} <HiArrowRight aria-hidden="true" />
                </button>
                <p role="status" className={`flex-1 basis-56 text-sm ${status === "success" ? "text-mint" : "text-danger"}`}>
                  {statusMessage}
                </p>
              </div>
            </form>
          </GlassCard>

          <GlassCard tilt={false} delay={0.08} className="flex flex-col justify-between gap-10 p-6 sm:p-8">
            <div>
              <h3 className="text-xl font-semibold tracking-tight">Prefer to talk directly?</h3>
              <p className="mt-2 leading-relaxed text-muted">Message, email or call us, whichever suits you.</p>
              <SocialLinks className="mt-5" />
            </div>
            <ul className="space-y-4 text-[15px] text-muted">
              <ContactRow icon={HiOutlineMail} href={`mailto:${brand.email}`}>{brand.email}</ContactRow>
              {[brand.phone1, brand.phone2].map((phone) => (
                <ContactRow key={phone} icon={HiOutlinePhone} href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</ContactRow>
              ))}
              <ContactRow icon={HiOutlineLocationMarker}>{brand.location}</ContactRow>
            </ul>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon: Icon, href, children }) {
  return (
    <li className="flex items-center gap-3">
      <Icon className="shrink-0 text-xl" aria-hidden="true" />
      {href ? <a href={href} className="break-all transition-colors hover:text-ink">{children}</a> : children}
    </li>
  );
}
