import nodemailer from "nodemailer";

function escapeHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Email staff when a new enquiry is saved. Skips if SMTP_HOST or ENQUIRY_NOTIFY_EMAIL is unset.
 * Swallows errors (logs only) so enquiry submission still succeeds.
 */
export async function notifyEnquiryCreated(payload) {
  const host = process.env.SMTP_HOST?.trim();
  const notifyRaw = process.env.ENQUIRY_NOTIFY_EMAIL?.trim();
  if (!host || !notifyRaw) {
    return;
  }

  const to = notifyRaw
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);
  if (to.length === 0) return;

  const port = Number(process.env.SMTP_PORT || "587");
  const secure = process.env.SMTP_SECURE === "true" || port === 465;
  const user = process.env.SMTP_USER?.trim() || undefined;
  const pass = process.env.SMTP_PASS || undefined;
  const from =
    process.env.SMTP_FROM?.trim() ||
    (user ? user : to[0]);

  const lines = [
    `New enquiry received`,
    ``,
    `ID: ${payload.id}`,
    `Name: ${payload.name}`,
    `Phone: ${payload.phone}`,
    `Course: ${payload.course ?? "—"}`,
    `Area: ${payload.area ?? "—"}`,
    `Message: ${payload.message ?? "—"}`,
    ``,
    `Submitted: ${payload.createdAt?.toISOString?.() ?? String(payload.createdAt)}`,
  ];
  const text = lines.join("\n");

  const html = `
    <p><strong>New enquiry</strong></p>
    <table style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
      <tr><td style="padding:4px 12px 4px 0;color:#666">ID</td><td>${escapeHtml(payload.id)}</td></tr>
      <tr><td style="padding:4px 12px 4px 0;color:#666">Name</td><td>${escapeHtml(payload.name)}</td></tr>
      <tr><td style="padding:4px 12px 4px 0;color:#666">Phone</td><td>${escapeHtml(payload.phone)}</td></tr>
      <tr><td style="padding:4px 12px 4px 0;color:#666">Course</td><td>${escapeHtml(payload.course || "—")}</td></tr>
      <tr><td style="padding:4px 12px 4px 0;color:#666">Area</td><td>${escapeHtml(payload.area || "—")}</td></tr>
      <tr><td style="padding:4px 12px 4px 0;vertical-align:top;color:#666">Message</td><td>${escapeHtml(payload.message || "—")}</td></tr>
    </table>
  `.trim();

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: user && pass ? { user, pass } : undefined,
    });

    const site = process.env.SITE_NAME?.trim() || "Site";
    await transporter.sendMail({
      from,
      to,
      subject: `[${site}] New enquiry from ${payload.name}`,
      text,
      html,
    });
  } catch (err) {
    console.error("[notifyEnquiryCreated]", err);
  }
}
