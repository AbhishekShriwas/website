"use client";

import { useEffect, useRef } from "react";
import { AlertTriangle, CheckCircle2, Loader2, RotateCcw, Send } from "lucide-react";
import type { SubmitStatus } from "./useEnquirySubmit";

export function SuccessPanel({ title, message, onReset, resetLabel }: { title: string; message: string; onReset: () => void; resetLabel: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
    ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      aria-live="polite"
      className="hero-in flex flex-col items-center rounded-[1.75rem] border border-forest/15 bg-white px-6 py-14 text-center shadow-card outline-none sm:px-12"
    >
      <span className="grid h-16 w-16 place-items-center rounded-full bg-forest text-gold shadow-[0_0_0_10px_rgb(18_59_43_/_0.08)]">
        <CheckCircle2 className="h-8 w-8" aria-hidden />
      </span>
      <h3 className="mt-7 font-serif text-2xl text-forest sm:text-3xl">{title}</h3>
      <p className="mx-auto mt-4 max-w-lg leading-relaxed text-muted">{message}</p>
      <button type="button" onClick={onReset} className="btn btn-outline mt-8">
        <RotateCcw className="h-4 w-4" aria-hidden /> {resetLabel}
      </button>
    </div>
  );
}

export function ErrorBanner({ message, code }: { message: string; code: string }) {
  if (!message) return null;
  const notConfigured = code === "EMAIL_NOT_CONFIGURED";
  return (
    <div
      role="alert"
      className={`flex items-start gap-3 rounded-2xl border p-4 text-sm leading-relaxed ${
        notConfigured ? "border-amber-300 bg-amber-50 text-amber-900" : "border-red-200 bg-red-50 text-red-800"
      }`}
    >
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <span>{message}</span>
    </div>
  );
}

export function SubmitButton({ status, label, busyLabel = "Sending…" }: { status: SubmitStatus; label: string; busyLabel?: string }) {
  const busy = status === "submitting";
  return (
    <button type="submit" disabled={busy} aria-busy={busy} className="btn btn-forest w-full sm:w-auto sm:min-w-64">
      {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
      {busy ? busyLabel : label}
    </button>
  );
}
