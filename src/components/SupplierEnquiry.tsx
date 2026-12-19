"use client";

import Image from "next/image";
import { Factory, Leaf, Sprout } from "lucide-react";
import { commodities } from "@/config/site";
import { supplierEnquirySchema, TRADE_TERMS } from "@/lib/validation";
import { Reveal } from "./Reveal";
import { ConsentField, CountryField, Honeypot, SelectField, TextAreaField, TextField } from "./forms/FormFields";
import { ErrorBanner, SubmitButton, SuccessPanel } from "./forms/FormStatus";
import { Fieldset } from "./forms/Fieldset";
import { useEnquirySubmit } from "./forms/useEnquirySubmit";
import { supplierEnquiryContent } from "@/lib/enquiry-content";

const FORM_ID = "supplier";
const commodityOptions = commodities.map((c) => ({ value: c.id, label: c.name }));
const ARRAY_KEYS = ["tradeTerms"];

const audiences = [
  { icon: Sprout, label: "Producers & growers" },
  { icon: Factory, label: "Mills & processors" },
  { icon: Leaf, label: "Exporters & suppliers" },
];

export function SupplierEnquiry() {
  const { status, message, errorCode, errors, submit, reset, clearError } = useEnquirySubmit({
    kind: "supplier",
    buildContent: supplierEnquiryContent,
    schema: supplierEnquirySchema,
    arrayKeys: ARRAY_KEYS,
  });

  const fieldProps = (name: string) => ({
    name,
    formId: FORM_ID,
    error: errors[name],
    onInput: () => clearError(name),
  });

  return (
    <section
      id="supplier"
      aria-labelledby="supplier-title"
      className="grain relative isolate overflow-hidden bg-forest py-24 text-white sm:py-32"
    >
      <div aria-hidden className="absolute -top-40 -right-40 -z-10 h-[36rem] w-[36rem] rounded-full bg-emerald blur-[120px]" />
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="eyebrow">Supplier Registration</p>
            <h2 id="supplier-title" className="heading-lg mt-5 text-white">
              Become a <span className="text-gold-light italic">Sourcing Partner.</span>
            </h2>
            <p className="lead mt-6 text-white/75">
              We welcome enquiries from agricultural commodity suppliers, exporters, mills and producers interested in
              exploring international trading opportunities.
            </p>
            <ul className="mt-8 flex flex-wrap gap-3">
              {audiences.map((a) => (
                <li key={a.label} className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white/85">
                  <a.icon className="h-4 w-4 text-gold" aria-hidden />
                  {a.label}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120} className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-[1.75rem] lg:block">
            <Image
              src="/images/sorghum.webp"
              alt="Ripe sorghum heads standing in a field"
              fill
              sizes="(min-width: 1024px) 35vw, 0px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/80 to-transparent" />
            <p className="absolute bottom-5 left-6 max-w-xs font-serif text-lg text-white italic">
              From field to international market — let’s explore the opportunity together.
            </p>
          </Reveal>
        </div>

        <Reveal delay={80} className="text-charcoal">
          {status === "success" ? (
            <SuccessPanel
              title="Supplier profile received"
              message="Thank you for contacting Global Roots Agro Venture. Your supplier profile has been received. Our team will review your details and respond through the contact details provided."
              onReset={reset}
              resetLabel="Submit another profile"
            />
          ) : (
            <form
              noValidate
              onSubmit={submit}
              aria-labelledby="supplier-title"
              className="relative space-y-10 rounded-[1.75rem] bg-white p-6 shadow-lift sm:p-10"
            >
              <Honeypot />

              <Fieldset step="01" legend="Company details">
                <TextField {...fieldProps("companyName")} label="Company name" required autoComplete="organization" />
                <TextField {...fieldProps("contactPerson")} label="Contact person" required autoComplete="name" />
                <CountryField {...fieldProps("country")} label="Country" required />
                <TextField {...fieldProps("email")} label="Business email" type="email" required autoComplete="email" inputMode="email" />
                <TextField {...fieldProps("phone")} label="WhatsApp / phone" type="tel" required autoComplete="tel" placeholder="+91 98765 43210" />
                <TextField {...fieldProps("website")} label="Website" type="url" inputMode="url" placeholder="www.example.com" autoComplete="url" />
              </Fieldset>

              <Fieldset step="02" legend="Commodity offered">
                <SelectField {...fieldProps("commodity")} label="Commodity offered" required options={commodityOptions} defaultValue="" onChange={() => clearError("commodity")} placeholder="Select a commodity" />
                <TextField {...fieldProps("specification")} label="Product specification" required placeholder="e.g. ICUMSA 45, 1121 Sella, 5% broken" />
                <CountryField {...fieldProps("originCountry")} label="Country of origin" required />
                <TextField
                  {...fieldProps("monthlyCapacityMt")}
                  label="Monthly supply capacity (MT)"
                  required
                  inputMode="decimal"
                  placeholder="e.g. 5000"
                  hint="Metric tonnes per month, numbers only."
                />
                <TextField {...fieldProps("packingOptions")} label="Packing options" required placeholder="e.g. 25/50 kg PP bags, jumbo bags" />
                <TextField {...fieldProps("loadingPort")} label="Loading port" required placeholder="e.g. Mundra, Kandla, Santos" />
              </Fieldset>

              <Fieldset step="03" legend="Trade terms">
                <div className="sm:col-span-2">
                  <p id="supplier-tradeTerms-label" className="field-label">
                    Available trade terms <span className="text-gold-dark" aria-hidden>*</span>
                  </p>
                  <div
                    role="group"
                    aria-labelledby="supplier-tradeTerms-label"
                    aria-describedby={errors.tradeTerms ? "supplier-tradeTerms-error" : undefined}
                    className="flex flex-wrap gap-2.5"
                  >
                    {TRADE_TERMS.map((term) => (
                      <label key={term} className="cursor-pointer">
                        <input
                          type="checkbox"
                          name="tradeTerms"
                          value={term}
                          onChange={() => clearError("tradeTerms")}
                          className="peer sr-only"
                        />
                        <span className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm font-semibold text-charcoal/80 transition peer-checked:border-forest peer-checked:bg-forest peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-gold/40 hover:border-forest/40">
                          {term}
                        </span>
                      </label>
                    ))}
                  </div>
                  {errors.tradeTerms && (
                    <p id="supplier-tradeTerms-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.tradeTerms}
                    </p>
                  )}
                </div>
                <TextAreaField
                  {...fieldProps("message")}
                  label="Additional message"
                  className="sm:col-span-2"
                  placeholder="Certifications held, quality parameters, availability windows or anything else relevant."
                />
              </Fieldset>

              <div className="space-y-5 border-t border-line pt-8">
                <ConsentField formId={FORM_ID} error={errors.consent} />
                <ErrorBanner message={status === "error" ? message : ""} code={errorCode} />
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <SubmitButton status={status} label="Submit Supplier Profile" />
                  <p className="text-xs text-muted">
                    <span className="text-gold-dark">*</span> Required fields
                  </p>
                </div>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
