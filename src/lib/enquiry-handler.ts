import "server-only";
import type { z } from "zod";
import { toFieldErrors } from "@/lib/validation";
import {
  EmailDeliveryError,
  EmailNotConfiguredError,
  sendEnquiryEmail,
  type EmailRow,
  type EnquiryKind,
} from "@/lib/email";
import {
  checkTiming,
  clientIp,
  fingerprint,
  isDuplicate,
  isRateLimited,
  isSameOrigin,
  rememberSubmission,
} from "@/lib/guard";
import { isCrmConfigured, sendToCrm, type CrmEnquiry } from "@/lib/crm";

const MAX_BODY_BYTES = 32 * 1024;

export type EnquiryResponse =
  | { ok: true; reference: string }
  | {
      ok: false;
      code:
        | "INVALID"
        | "SPAM"
        | "TOO_FAST"
        | "EXPIRED"
        | "RATE_LIMITED"
        | "DUPLICATE"
        | "EMAIL_NOT_CONFIGURED"
        | "DELIVERY_FAILED"
        | "BAD_REQUEST";
      message: string;
      errors?: Record<string, string>;
    };

const json = (body: EnquiryResponse, status: number) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

type EmailContent = {
  subject: string;
  title: string;
  intro: string;
  rows: EmailRow[];
  replyTo: string;
  duplicateKey: (string | number)[];
};

export function createEnquiryHandler<S extends z.ZodType<{ submissionId: string; startedAt: number; contact_fax?: string }>>(
  kind: EnquiryKind,
  schema: S,
  buildEmail: (data: z.infer<S>) => EmailContent,
  /** Optional: map the submission for the CRM. `fields` is filled from the email rows automatically. */
  buildCrm?: (data: z.infer<S>) => Omit<CrmEnquiry, "fields" | "kind" | "submission_id">,
) {
  return async function POST(request: Request) {
    if (!isSameOrigin(request)) {
      return json({ ok: false, code: "BAD_REQUEST", message: "Request origin not allowed." }, 403);
    }
    if (!request.headers.get("content-type")?.includes("application/json")) {
      return json({ ok: false, code: "BAD_REQUEST", message: "Unsupported request format." }, 415);
    }

    let raw: unknown;
    try {
      const text = await request.text();
      if (text.length > MAX_BODY_BYTES) {
        return json({ ok: false, code: "BAD_REQUEST", message: "Enquiry is too large." }, 413);
      }
      raw = JSON.parse(text);
    } catch {
      return json({ ok: false, code: "BAD_REQUEST", message: "Invalid request body." }, 400);
    }

    // Honeypot check before full validation so bots receive a generic answer.
    if (raw && typeof raw === "object" && (raw as Record<string, unknown>).contact_fax) {
      return json({ ok: false, code: "SPAM", message: "Your submission could not be verified." }, 400);
    }

    if (isRateLimited(clientIp(request))) {
      return json(
        { ok: false, code: "RATE_LIMITED", message: "Too many submissions. Please wait a few minutes and try again." },
        429,
      );
    }

    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      return json(
        {
          ok: false,
          code: "INVALID",
          message: "Please correct the highlighted fields.",
          errors: toFieldErrors(parsed.error),
        },
        400,
      );
    }
    const data = parsed.data;

    const timing = checkTiming(data.startedAt);
    if (timing === "too-fast") {
      return json(
        { ok: false, code: "TOO_FAST", message: "Please take a moment to review your details, then submit again." },
        400,
      );
    }
    if (timing === "expired") {
      return json({ ok: false, code: "EXPIRED", message: "This form has expired. Please refresh the page and try again." }, 400);
    }

    const email = buildEmail(data);
    const keys = [`id:${data.submissionId}`, `fp:${fingerprint(email.duplicateKey)}`];
    if (isDuplicate(keys)) {
      return json(
        {
          ok: false,
          code: "DUPLICATE",
          message: "We have already received this enquiry. Our team will respond through the contact details provided.",
        },
        409,
      );
    }

    // Email and CRM run side by side. The visitor sees success if at least one of them took the enquiry,
    // so a CRM outage never loses a lead and the CRM still captures leads while email is not set up.
    const crmTask =
      buildCrm && isCrmConfigured()
        ? sendToCrm({
            ...buildCrm(data),
            kind,
            submission_id: data.submissionId,
            fields: Object.fromEntries(
              email.rows
                .filter((r) => r.value !== undefined && r.value !== null && String(r.value).trim() !== "")
                .map((r) => [r.label, String(r.value)]),
            ),
          })
        : null;
    const emailTask = sendEnquiryEmail({
      kind,
      subject: email.subject,
      title: email.title,
      intro: email.intro,
      rows: email.rows,
      replyTo: email.replyTo,
      idempotencyKey: data.submissionId,
    });
    const [emailResult, crmResult] = await Promise.allSettled([emailTask, crmTask ?? Promise.resolve(null)]);
    if (crmResult.status === "rejected") {
      const reason = crmResult.reason instanceof Error ? crmResult.reason.message : String(crmResult.reason);
      console.error(`[${kind}-enquiry] CRM intake failed: ${reason}`);
    }
    const crmReference = crmResult.status === "fulfilled" ? crmResult.value?.inquiryNumber : undefined;

    try {
      if (emailResult.status === "fulfilled") {
        rememberSubmission(keys);
        return json({ ok: true, reference: crmReference ?? emailResult.value }, 200);
      }
      if (crmReference) {
        console.warn(`[${kind}-enquiry] email not sent, but the enquiry was filed in the CRM as ${crmReference}`);
        rememberSubmission(keys);
        return json({ ok: true, reference: crmReference }, 200);
      }
      throw emailResult.reason;
    } catch (error) {
      if (error instanceof EmailNotConfiguredError) {
        console.warn(`[${kind}-enquiry] ${error.message}`);
        return json(
          {
            ok: false,
            code: "EMAIL_NOT_CONFIGURED",
            message:
              "Online enquiries are not yet connected to our inbox, so this enquiry was NOT sent. Please contact us directly using the details in the Contact section.",
          },
          503,
        );
      }
      const reason = error instanceof EmailDeliveryError ? error.message : "Unexpected error";
      console.error(`[${kind}-enquiry] delivery failed: ${reason}`);
      return json(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          message: "We could not deliver your enquiry right now. Please try again shortly.",
        },
        502,
      );
    }
  };
}
