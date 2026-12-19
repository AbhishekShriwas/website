"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { z } from "zod";
import type { EnquiryContent } from "@/lib/enquiry-content";
import { formDataToObject, toFieldErrors, type FieldErrors } from "@/lib/validation";
import { sendViaWeb3Forms } from "@/lib/web3forms";

const NO_ARRAY_KEYS: string[] = [];
const MIN_FILL_TIME_MS = 3000;
const DUPLICATE_WINDOW_MS = 30 * 60 * 1000;
const SENT_STORAGE_KEY = "gr-sent-enquiries";

/** Remembers recently sent enquiries in this browser so an accidental resend is caught. */
function recentlySent(fingerprint: string) {
  try {
    const list = JSON.parse(localStorage.getItem(SENT_STORAGE_KEY) ?? "{}") as Record<string, number>;
    return Date.now() - (list[fingerprint] ?? 0) < DUPLICATE_WINDOW_MS;
  } catch {
    return false;
  }
}
function rememberSent(fingerprint: string) {
  try {
    const now = Date.now();
    const list = JSON.parse(localStorage.getItem(SENT_STORAGE_KEY) ?? "{}") as Record<string, number>;
    for (const [k, t] of Object.entries(list)) if (now - t > DUPLICATE_WINDOW_MS) delete list[k];
    list[fingerprint] = now;
    localStorage.setItem(SENT_STORAGE_KEY, JSON.stringify(list));
  } catch {
    /* storage unavailable (private mode) — skip */
  }
}

export type SubmitStatus = "idle" | "submitting" | "success" | "error";

const newId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;

export function useEnquirySubmit<S extends z.ZodType>({
  kind,
  schema,
  buildContent,
  arrayKeys = NO_ARRAY_KEYS,
}: {
  kind: "buyer" | "supplier";
  schema: S;
  buildContent: (data: z.infer<S>) => EnquiryContent;
  arrayKeys?: string[];
}) {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [message, setMessage] = useState("");
  const [errorCode, setErrorCode] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const startedAt = useRef(0);
  const submissionId = useRef<string | null>(null);
  const inFlight = useRef(false);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const focusFirstError = (form: HTMLFormElement, fieldErrors: FieldErrors) => {
    const first = Object.keys(fieldErrors)[0];
    if (!first) return;
    const el = form.querySelector<HTMLElement>(`[name="${CSS.escape(first)}"]`);
    el?.focus({ preventScroll: true });
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const submit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (inFlight.current) return; // duplicate-click protection
      const form = event.currentTarget;

      submissionId.current ??= newId();
      const payload = {
        ...formDataToObject(new FormData(form), arrayKeys),
        startedAt: startedAt.current || Date.now(),
        submissionId: submissionId.current,
      };

      const parsed = schema.safeParse(payload);
      if (!parsed.success) {
        const fieldErrors = toFieldErrors(parsed.error);
        setErrors(fieldErrors);
        setStatus("error");
        setErrorCode("INVALID");
        setMessage("Please correct the highlighted fields.");
        focusFirstError(form, fieldErrors);
        return;
      }

      if (Date.now() - startedAt.current < MIN_FILL_TIME_MS) {
        setStatus("error");
        setErrorCode("TOO_FAST");
        setMessage("Please take a moment to review your details, then submit again.");
        return;
      }

      const content = buildContent(parsed.data);
      const fingerprint = content.duplicateKey.map((v) => String(v).trim().toLowerCase()).join("|");
      if (recentlySent(fingerprint)) {
        setStatus("error");
        setErrorCode("DUPLICATE");
        setMessage("We have already received this enquiry. Our team will respond through the contact details provided.");
        return;
      }

      inFlight.current = true;
      setStatus("submitting");
      setErrors({});
      setMessage("");
      setErrorCode("");

      try {
        const result = await sendViaWeb3Forms(kind, content);
        if (result.ok) {
          rememberSent(fingerprint);
          setStatus("success");
          submissionId.current = null;
          form.reset();
          return;
        }
        setStatus("error");
        setErrorCode(result.code);
        setMessage(result.message);
      } finally {
        inFlight.current = false;
      }
    },
    [kind, schema, buildContent, arrayKeys],
  );

  const reset = useCallback(() => {
    setStatus("idle");
    setErrors({});
    setMessage("");
    setErrorCode("");
    submissionId.current = null;
    startedAt.current = Date.now();
  }, []);

  /** Clear a single field's error as soon as the user edits it. */
  const clearError = useCallback((name: string) => {
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }, []);

  return { status, message, errorCode, errors, submit, reset, clearError };
}
