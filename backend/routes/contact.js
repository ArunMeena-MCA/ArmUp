const express = require("express");
const rateLimit = require("express-rate-limit");
const { saveLead } = require("../utils/leadsStore");
const { sendLeadNotification } = require("../utils/mailer");

const router = express.Router();

// Limit contact form submissions to prevent spam/abuse: 5 requests per 15 minutes per IP
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { success: false, message: "Too many requests. Please try again later." },
  standardHeaders: true,
  legacyHeaders: false,
  skipFailedRequests: true, // a typo in the form shouldn't use up someone's attempts
});

const SUCCESS_MESSAGE = "Thanks! Your message was received. We'll get back to you soon.";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MAX_LENGTH = { name: 100, email: 254, phone: 40, company: 120, projectType: 60, message: 5000 };

// Turns whatever was posted into trimmed, length-limited strings
function cleanLead(body) {
  const lead = {};
  for (const [field, max] of Object.entries(MAX_LENGTH)) {
    let value = typeof body?.[field] === "string" ? body[field] : "";
    if (field !== "message") value = value.replace(/\s+/g, " "); // single-line fields
    lead[field] = value.trim().slice(0, max);
  }
  return lead;
}

function validateLead({ name, email, message }) {
  const errors = {};

  if (!name || name.length < 2) errors.name = "Please enter your full name.";
  if (!email || !EMAIL_REGEX.test(email)) errors.email = "Please enter a valid email address.";
  if (!message || message.length < 10) errors.message = "Please add a few more details about your project.";

  return errors;
}

router.post("/", contactLimiter, async (req, res) => {
  try {
    // Honeypot: people never see this field, so anything in it came from a bot
    if (req.body?.website) {
      return res.status(200).json({ success: true, message: SUCCESS_MESSAGE });
    }

    const fields = cleanLead(req.body);
    const errors = validateLead(fields);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ success: false, message: "Please fix the errors and try again.", errors });
    }

    const lead = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      ...fields,
      submittedAt: new Date().toISOString(),
    };

    // Saving and emailing back each other up: the visitor only sees an error if both fail
    let saved = true;
    try {
      await saveLead(lead);
    } catch (err) {
      saved = false;
      console.error("Lead could not be saved:", err.message);
    }

    let emailDelivered = true;
    try {
      await sendLeadNotification(lead);
    } catch (err) {
      emailDelivered = false;
      console.error(`Email notification failed (lead was ${saved ? "still" : "NOT"} saved):`, err.message);
    }

    if (!saved && !emailDelivered) throw new Error("Lead was neither saved nor emailed.");
    return res.status(200).json({ success: true, message: SUCCESS_MESSAGE, emailDelivered });
  } catch (err) {
    console.error("Contact form error:", err);
    return res.status(500).json({ success: false, message: "Something went wrong. Please try again shortly." });
  }
});

module.exports = router;
