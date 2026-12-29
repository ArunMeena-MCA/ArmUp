const nodemailer = require("nodemailer");

function buildTransport() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 465,
    secure: process.env.SMTP_SECURE !== "false", // true for port 465, false for 587
    // Give up quickly if the mail server hangs; the lead is already saved
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 12000,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildNotificationEmail(lead) {
  const rows = [
    ["Name", lead.name],
    ["Email", lead.email],
    ["Phone", lead.phone || "-"],
    ["Company", lead.company || "-"],
    ["Project Type", lead.projectType || "-"],
    ["Submitted At", lead.submittedAt],
  ];

  const rowsHtml = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:8px 12px;font-weight:600;color:#0A0E17;background:#f1f5f9;border:1px solid #e2e8f0;">${escapeHtml(
            label
          )}</td>
          <td style="padding:8px 12px;color:#0A0E17;border:1px solid #e2e8f0;">${escapeHtml(
            String(value)
          )}</td>
        </tr>`
    )
    .join("");

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;">
      <h2 style="color:#0A0E17;">New Contact Form Submission</h2>
      <p style="color:#334155;">Someone reached out through your portfolio website. Details below:</p>
      <table style="border-collapse:collapse;width:100%;margin:16px 0;">
        ${rowsHtml}
      </table>
      <p style="color:#0A0E17;font-weight:600;">Message:</p>
      <p style="white-space:pre-wrap;background:#f8fafc;padding:12px;border-radius:6px;border:1px solid #e2e8f0;color:#0f172a;">${escapeHtml(
        lead.message
      )}</p>
    </div>
  `;

  const text = rows.map(([label, value]) => `${label}: ${value}`).join("\n") + `\n\nMessage:\n${lead.message}`;

  return { html, text };
}

// Sends over HTTPS, which works on hosts that block mail ports (Render's free plan does)
async function sendWithResend({ fromName, to, replyTo, subject, text, html }) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY.trim()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: `${fromName} <${process.env.RESEND_FROM || "onboarding@resend.dev"}>`,
      to: [to],
      reply_to: replyTo,
      subject,
      text,
      html,
    }),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) {
    const { message } = await response.json().catch(() => ({}));
    throw new Error(`Resend replied ${response.status}: ${message || "no reason given"}`);
  }
}

async function sendWithSmtp({ fromName, to, replyTo, subject, text, html }) {
  await buildTransport().sendMail({
    from: `"${fromName}" <${process.env.SMTP_USER}>`,
    to,
    replyTo,
    subject,
    text,
    html,
  });
}

async function sendLeadNotification(lead) {
  const { RESEND_API_KEY, SMTP_USER, SMTP_PASS, NOTIFY_EMAIL, FROM_NAME } = process.env;
  if (!NOTIFY_EMAIL || !(RESEND_API_KEY || (SMTP_USER && SMTP_PASS))) {
    throw new Error("Set NOTIFY_EMAIL, plus either RESEND_API_KEY or SMTP_USER and SMTP_PASS");
  }

  const send = RESEND_API_KEY ? sendWithResend : sendWithSmtp;
  await send({
    fromName: FROM_NAME || "Portfolio Website",
    to: NOTIFY_EMAIL.trim(),
    replyTo: lead.email,
    subject: `New Lead: ${lead.name} - ${lead.projectType || "General Inquiry"}`.replace(/\s+/g, " "),
    ...buildNotificationEmail(lead),
  });
}

module.exports = { sendLeadNotification };
