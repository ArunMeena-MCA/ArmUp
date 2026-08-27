import { useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker, HiArrowRight } from "react-icons/hi";
import { brand } from "../data/content";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const PROJECT_TYPES = [
  "AI Chatbot / Voicebot",
  "Website / Web App",
  "CRM System",
  "Android App",
  "Process Automation",
  "Custom AI Solution",
  "Not sure yet",
];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  projectType: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");
    setErrors({});
    setStatusMessage("");

    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrors(data.errors || {});
        setStatusMessage(data.message || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setStatusMessage(data.message || "Thanks! We'll be in touch soon.");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setStatusMessage("Couldn't reach the server. Please check your connection and try again.");
    }
  }

  return (
    <section id="contact" className="py-24 border-t border-base-line">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-5 gap-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-2"
        >
          <p className="section-eyebrow">Get In Touch</p>
          <h2 className="section-heading">Tell us about your project</h2>
          <p className="section-sub">
            Share a few details and we'll get back to you within 24 hours to schedule a quick
            call.
          </p>

          <div className="mt-10 space-y-5">
            <a href={`mailto:${brand.email}`} className="flex items-center gap-3 text-ink-muted hover:text-signal transition-colors">
              <HiOutlineMail className="text-signal text-xl" /> {brand.email}
            </a>
            <a href={`tel:${brand.phone1}`} className="flex items-center gap-3 text-ink-muted hover:text-signal transition-colors">
              <HiOutlinePhone className="text-signal text-xl" /> {brand.phone1}
            </a>
            <a href={`tel:${brand.phone2}`} className="flex items-center gap-3 text-ink-muted hover:text-signal transition-colors">
              <HiOutlinePhone className="text-signal text-xl" /> {brand.phone2}
            </a>
            <div className="flex items-center gap-3 text-ink-muted">
              <HiOutlineLocationMarker className="text-signal text-xl" /> {brand.location}
            </div>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="lg:col-span-3 card-surface p-6 sm:p-8 space-y-5"
          noValidate
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Full Name" name="name" value={form.name} onChange={handleChange} error={errors.name} required />
            <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} required />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Phone (optional)" name="phone" value={form.phone} onChange={handleChange} />
            <Field label="Company (optional)" name="company" value={form.company} onChange={handleChange} />
          </div>

          <SelectField
            label="Project Type"
            name="projectType"
            value={form.projectType}
            onChange={handleChange}
            options={PROJECT_TYPES}
          />

          <div>
            <label htmlFor="message" className="block font-mono text-xs uppercase tracking-wide text-ink-muted mb-2">
              Project Details *
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={form.message}
              onChange={handleChange}
              placeholder="What are you trying to build or automate?"
              className={`w-full bg-base-panel2 border rounded-lg px-4 py-3 text-ink placeholder:text-ink-faint focus:border-signal outline-none transition-colors ${
                errors.message ? "border-red-500" : "border-base-line"
              }`}
            />
            {errors.message && <p className="text-red-400 text-xs mt-1.5">{errors.message}</p>}
          </div>

          <button type="submit" disabled={status === "submitting"} className="btn-primary w-full sm:w-auto disabled:opacity-60">
            {status === "submitting" ? "Sending..." : "Send Message"} <HiArrowRight />
          </button>

          {statusMessage && (
            <p
              role="status"
              className={`text-sm ${status === "success" ? "text-signal" : "text-red-400"}`}
            >
              {statusMessage}
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}

function Field({ label, name, value, onChange, type = "text", error, required = false }) {
  return (
    <div>
      <label htmlFor={name} className="block font-mono text-xs uppercase tracking-wide text-ink-muted mb-2">
        {label} {required && "*"}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        className={`w-full bg-base-panel2 border rounded-lg px-4 py-3 text-ink placeholder:text-ink-faint focus:border-signal outline-none transition-colors ${
          error ? "border-red-500" : "border-base-line"
        }`}
      />
      {error && <p className="text-red-400 text-xs mt-1.5">{error}</p>}
    </div>
  );
}

function SelectField({ label, name, value, onChange, options }) {
  return (
    <div>
      <label htmlFor={name} className="block font-mono text-xs uppercase tracking-wide text-ink-muted mb-2">
        {label}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full bg-base-panel2 border border-base-line rounded-lg px-4 py-3 text-ink focus:border-signal outline-none transition-colors"
      >
        <option value="">Select...</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
