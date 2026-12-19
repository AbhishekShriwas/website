import "server-only";
import type { EnquiryKind } from "@/lib/email";

/**
 * Files website enquiries into the Global Roots CRM (lead + inquiry in the Daily Tracker).
 *
 * Server-to-server only: CRM_WEBSITE_KEY never reaches the browser. If CRM_API_URL or
 * CRM_WEBSITE_KEY is empty the CRM step is skipped and the email flow works exactly as before.
 */
export type CrmEnquiry = {
  kind: EnquiryKind;
  submission_id: string;
  company_name: string;
  contact_name?: string;
  email: string;
  phone?: string;
  country?: string;
  website?: string;
  commodity?: string;
  specification?: string;
  quantity_mt?: number;
  destination_country?: string;
  destination_port?: string;
  incoterms?: string;
  packing?: string;
  target_price?: string;
  payment_preference?: string;
  message?: string;
  /** Every labelled field of the form, as shown in the email. */
  fields: Record<string, string>;
};

export type CrmResult = { inquiryNumber: string; duplicate: boolean };

export class CrmNotConfiguredError extends Error {
  constructor() {
    super("CRM intake is not configured (CRM_API_URL / CRM_WEBSITE_KEY).");
    this.name = "CrmNotConfiguredError";
  }
}

export function isCrmConfigured() {
  return Boolean(process.env.CRM_API_URL?.trim() && process.env.CRM_WEBSITE_KEY?.trim());
}

const TIMEOUT_MS = 10_000;

export async function sendToCrm(enquiry: CrmEnquiry): Promise<CrmResult> {
  const base = process.env.CRM_API_URL?.trim().replace(/\/+$/, "");
  const key = process.env.CRM_WEBSITE_KEY?.trim();
  if (!base || !key) throw new CrmNotConfiguredError();

  // Drop empty optional values so the CRM's validation sees only what the visitor filled in.
  const body = Object.fromEntries(
    Object.entries({ ...enquiry, submitted_at: new Date().toISOString() }).filter(
      ([, v]) => v !== "" && v !== undefined && v !== null,
    ),
  );

  const res = await fetch(`${base}/api/v1/public/enquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Website-Key": key },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`CRM responded ${res.status}: ${detail.slice(0, 300)}`);
  }
  const data = (await res.json()) as { inquiry_number: string; duplicate?: boolean };
  return { inquiryNumber: data.inquiry_number, duplicate: Boolean(data.duplicate) };
}
