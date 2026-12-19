import type { EnquiryContent } from "@/lib/enquiry-content";

/**
 * Sends an enquiry straight from the browser to Web3Forms, which emails it to the inbox
 * the access key was created for. Used on free static hosting, where there is no server.
 *
 * The access key is public by design (per Web3Forms' docs); it only lets someone send
 * mail to your inbox, never read it.
 */
const ENDPOINT = "https://api.web3forms.com/submit";

export const web3formsKey = (process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "").trim();

export type SendResult =
  | { ok: true }
  | { ok: false; code: "EMAIL_NOT_CONFIGURED" | "DELIVERY_FAILED" | "RATE_LIMITED" | "NETWORK"; message: string };

export async function sendViaWeb3Forms(kind: "buyer" | "supplier", content: EnquiryContent): Promise<SendResult> {
  if (!web3formsKey) {
    return {
      ok: false,
      code: "EMAIL_NOT_CONFIGURED",
      message:
        "Online enquiries are not yet connected to our inbox, so this enquiry was NOT sent. Please contact us directly using the details in the Contact section.",
    };
  }

  const body: Record<string, string> = {
    access_key: web3formsKey,
    subject: content.subject,
    from_name: kind === "buyer" ? "Global Roots Website: Buyer Enquiry" : "Global Roots Website: Supplier Profile",
    replyto: content.replyTo,
    "Enquiry type": content.title,
  };
  // Labelled rows become the email body, in form order. Empty optional fields are shown as "—".
  for (const row of content.rows) body[row.label] = row.value || "—";

  let res: Response;
  try {
    res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    return { ok: false, code: "NETWORK", message: "We could not reach the server. Please check your connection and try again." };
  }

  const data = (await res.json().catch(() => null)) as { success?: boolean } | null;
  // Success is shown only when Web3Forms explicitly confirms it.
  if (res.ok && data?.success === true) return { ok: true };

  if (res.status === 429) {
    return { ok: false, code: "RATE_LIMITED", message: "Too many submissions. Please wait a few minutes and try again." };
  }
  return {
    ok: false,
    code: "DELIVERY_FAILED",
    message: "We could not deliver your enquiry right now. Please try again shortly, or contact us on WhatsApp or email.",
  };
}
