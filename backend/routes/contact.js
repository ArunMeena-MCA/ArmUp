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
});

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateLead(body) {
  const errors = {};
  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const message = (body.message || "").trim();

  if (!name || name.length < 2) errors.name = "Please enter your full name.";
  if (!email || !EMAIL_REGEX.test(email)) errors.email = "Please enter a valid email address.";
  if (!message || message.length < 10) errors.message = "Please add a few more details about your project.";

  return errors;
}

router.post("/", contactLimiter, async (req, res) => {
  try {
    const errors = validateLead(req.body);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ success: false, message: "Please fix the errors and try again.", errors });
    }

    const lead = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      name: req.body.name.trim(),
      email: req.body.email.trim(),
      phone: (req.body.phone || "").trim(),
      company: (req.body.company || "").trim(),
      projectType: (req.body.projectType || "").trim(),
      message: req.body.message.trim(),
      submittedAt: new Date().toISOString(),
    };

    // Always persist locally first, so the lead is never lost even if email fails
    saveLead(lead);

    try {
      await sendLeadNotification(lead);
    } catch (mailErr) {
      console.error("Email notification failed (lead was still saved):", mailErr.message);
      // Don't fail the whole request just because email delivery failed -
      // the lead is safely stored and can be checked via the admin endpoint.
      return res.status(200).json({
        success: true,
        message: "Thanks! Your message was received. We'll get back to you soon.",
        emailDelivered: false,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Thanks! Your message was received. We'll get back to you soon.",
      emailDelivered: true,
    });
  } catch (err) {
    console.error("Contact form error:", err);
    return res.status(500).json({ success: false, message: "Something went wrong. Please try again shortly." });
  }
});

module.exports = router;
