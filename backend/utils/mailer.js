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

async function sendLeadNotification(lead) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS || !process.env.NOTIFY_EMAIL) {
    throw new Error("SMTP_USER, SMTP_PASS and NOTIFY_EMAIL must be set in .env");
  }
  const transport = buildTransport();
  const { html, text } = buildNotificationEmail(lead);

  await transport.sendMail({
    from: `"${process.env.FROM_NAME || "Portfolio Website"}" <${process.env.SMTP_USER}>`,
    to: process.env.NOTIFY_EMAIL,
    replyTo: lead.email,
    subject: `New Lead: ${lead.name} - ${lead.projectType || "General Inquiry"}`,
    text,
    html,
  });
}

module.exports = { sendLeadNotification };
