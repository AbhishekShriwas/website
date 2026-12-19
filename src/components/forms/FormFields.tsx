"use client";

import { AlertCircle } from "lucide-react";
import { COUNTRIES } from "@/lib/countries";

type BaseProps = {
  name: string;
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  className?: string;
  formId: string;
};

function FieldShell({
  name,
  label,
  error,
  required,
  hint,
  className = "",
  formId,
  children,
}: BaseProps & { children: React.ReactNode }) {
  const id = `${formId}-${name}`;
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
        {required ? (
          <span className="ml-1 text-gold-dark" aria-hidden>
            *
          </span>
        ) : (
          <span className="ml-1.5 font-medium tracking-normal text-muted normal-case">(optional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden />
          {error}
        </p>
      )}
    </div>
  );
}

const describedBy = (formId: string, name: string, error?: string, hint?: string) =>
  error ? `${formId}-${name}-error` : hint ? `${formId}-${name}-hint` : undefined;

type InputProps = BaseProps &
  Omit<React.InputHTMLAttributes<HTMLInputElement>, "name" | "className"> & { list?: string };

export function TextField({ name, label, error, required, hint, className, formId, ...rest }: InputProps) {
  return (
    <FieldShell {...{ name, label, error, required, hint, className, formId }}>
      <input
        id={`${formId}-${name}`}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(formId, name, error, hint)}
        className="field-input"
        {...rest}
      />
    </FieldShell>
  );
}

export function CountryField(props: Omit<InputProps, "list">) {
  return <TextField {...props} list="country-list" autoComplete={props.autoComplete ?? "off"} placeholder="Start typing a country" />;
}

/** Rendered once on the page; shared by every country input. */
export function CountryDatalist() {
  return (
    <datalist id="country-list">
      {COUNTRIES.map((c) => (
        <option key={c} value={c} />
      ))}
    </datalist>
  );
}

type SelectProps = BaseProps &
  Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "name" | "className"> & {
    options: readonly { value: string; label: string }[] | readonly string[];
    placeholder?: string;
  };

export function SelectField({
  name,
  label,
  error,
  required,
  hint,
  className,
  formId,
  options,
  placeholder = "Select an option",
  ...rest
}: SelectProps) {
  const opts = options.map((o) => (typeof o === "string" ? { value: o, label: o } : o));
  return (
    <FieldShell {...{ name, label, error, required, hint, className, formId }}>
      <select
        id={`${formId}-${name}`}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(formId, name, error, hint)}
        className="field-input"
        {...rest}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {opts.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}

type TextAreaProps = BaseProps & Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "name" | "className">;

export function TextAreaField({ name, label, error, required, hint, className, formId, ...rest }: TextAreaProps) {
  return (
    <FieldShell {...{ name, label, error, required, hint, className, formId }}>
      <textarea
        id={`${formId}-${name}`}
        name={name}
        required={required}
        rows={4}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(formId, name, error, hint)}
        className="field-input resize-y"
        {...rest}
      />
    </FieldShell>
  );
}

/** Invisible honeypot field. Humans never see or fill it; bots usually do. */
export function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[10000px] h-px w-px overflow-hidden">
      <label>
        Fax number (leave blank)
        <input type="text" name="contact_fax" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

export function ConsentField({ formId, error }: { formId: string; error?: string }) {
  const id = `${formId}-consent`;
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted">
        <input
          id={id}
          type="checkbox"
          name="consent"
          required
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-1 h-4 w-4 shrink-0 accent-forest"
        />
        <span>
          I consent to Global Roots Agro Venture using the information provided to review and respond to this enquiry,
          as described in the{" "}
          <a href="/privacy" className="font-medium text-forest underline decoration-gold underline-offset-4">
            Privacy Policy
          </a>
          .
        </span>
      </label>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
          <AlertCircle className="h-3.5 w-3.5" aria-hidden />
          {error}
        </p>
      )}
    </div>
  );
}
