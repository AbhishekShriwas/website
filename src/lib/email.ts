import "server-only";
import { Resend } from "resend";

export type EnquiryKind = "buyer" | "supplier";

export class EmailNotConfiguredError extends Error {
  constructor(public missing: string[]) {
    super(`Email delivery is awaiting configuration. Missing: ${missing.join(", ")}`);
    this.name = "EmailNotConfiguredError";
  }
}

export class EmailDeliveryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EmailDeliveryError";
  }
}

function getConfig(kind: EnquiryKind) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const enquiryTo = process.env.ENQUIRY_EMAIL?.trim();
  const to = kind === "supplier" ? process.env.SUPPLIER_EMAIL?.trim() || enquiryTo : enquiryTo;
  const from = process.env.RESEND_FROM_EMAIL?.trim();

  const missing: string[] = [];
  if (!apiKey) missing.push("RESEND_API_KEY");
  if (!to) missing.push(kind === "supplier" ? "SUPPLIER_EMAIL or ENQUIRY_EMAIL" : "ENQUIRY_EMAIL");
  if (!from) missing.push("RESEND_FROM_EMAIL");
  if (missing.length) throw new EmailNotConfiguredError(missing);

  return {
    apiKey: apiKey!,
    to: to!.split(",").map((s) => s.trim()).filter(Boolean),
    from: from!,
  };
}

export function isEmailConfigured(kind: EnquiryKind) {
  try {
    getConfig(kind);
    return true;
  } catch {
    return false;
  }
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export type EmailRow = { label: string; value: string };

function renderHtml(title: string, intro: string, rows: EmailRow[]) {
  const body = rows
    .map(
      (r) => `<tr>
  <td style="padding:10px 14px;border-bottom:1px solid #e7ebe6;color:#68736C;font-size:13px;width:38%;vertical-align:top">${escapeHtml(r.label)}</td>
  <td style="padding:10px 14px;border-bottom:1px solid #e7ebe6;color:#222B27;font-size:14px;white-space:pre-wrap">${escapeHtml(r.value || "—")}</td>
</tr>`,
    )
    .join("");

  return `<!doctype html><html><body style="margin:0;background:#F8F9F6;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 0"><tr><td align="center">
<table role="presentation" width="640" cellpadding="0" cellspacing="0" style="max-width:640px;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #e7ebe6">
<tr><td style="background:#123B2B;padding:22px 24px;color:#fff">
  <div style="font-size:11px;letter-spacing:3px;color:#C5A46D;text-transform:uppercase">Global Roots Agro Venture</div>
  <div style="font-size:20px;margin-top:6px;font-family:Georgia,serif">${escapeHtml(title)}</div>
</td></tr>
<tr><td style="padding:18px 24px 6px;color:#222B27;font-size:14px">${escapeHtml(intro)}</td></tr>
<tr><td style="padding:6px 10px 20px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${body}</table></td></tr>
</table></td></tr></table></body></html>`;
}

function renderText(title: string, intro: string, rows: EmailRow[]) {
  return [title, intro, "", ...rows.map((r) => `${r.label}: ${r.value || "—"}`)].join("\n");
}

export async function sendEnquiryEmail(options: {
  kind: EnquiryKind;
  subject: string;
  title: string;
  intro: string;
  rows: EmailRow[];
  replyTo: string;
  idempotencyKey: string;
}) {
  const config = getConfig(options.kind);
  const resend = new Resend(config.apiKey);

  const { data, error } = await resend.emails.send(
    {
      from: config.from,
      to: config.to,
      replyTo: options.replyTo,
      subject: options.subject,
      html: renderHtml(options.title, options.intro, options.rows),
      text: renderText(options.title, options.intro, options.rows),
    },
    { idempotencyKey: `${options.kind}-${options.idempotencyKey}` },
  );

  if (error || !data?.id) {
    throw new EmailDeliveryError(error?.message ?? "Email provider did not confirm delivery.");
  }
  return data.id;
}
