"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, ClipboardList, Lock } from "lucide-react";
import {
  AVAILABILITY_DISCLAIMER,
  BUYER_TYPES,
  commodities,
  commodityById,
  INCOTERMS,
  SHIPMENT_FREQUENCIES,
  type CommodityId,
} from "@/config/site";
import { buyerEnquirySchema } from "@/lib/validation";
import { useEnquiry } from "./EnquiryContext";
import { Reveal } from "./Reveal";
import { CountryField, Honeypot, SelectField, TextAreaField, TextField, ConsentField } from "./forms/FormFields";
import { ErrorBanner, SubmitButton, SuccessPanel } from "./forms/FormStatus";
import { useEnquirySubmit } from "./forms/useEnquirySubmit";
import { buyerEnquiryContent } from "@/lib/enquiry-content";
import { Fieldset } from "./forms/Fieldset";

const FORM_ID = "buyer";
const commodityOptions = commodities.map((c) => ({ value: c.id, label: c.name }));

const checklist = [
  "Commodity and exact specification",
  "Quantity in metric tonnes (MT)",
  "Destination country and port",
  "Preferred Incoterms and packing",
];

export function BuyerEnquiry() {
  const { commodity, setCommodity, requestKey } = useEnquiry();
  const [spec, setSpec] = useState("");
  const [flash, setFlash] = useState(false);
  const { status, message, errorCode, errors, submit, reset, clearError } = useEnquirySubmit({
    kind: "buyer",
    buildContent: buyerEnquiryContent,
    schema: buyerEnquirySchema,
  });
  const lastKey = useRef(requestKey);

  // Briefly highlight the commodity field when it was preselected from a commodity card.
  useEffect(() => {
    if (requestKey === lastKey.current) return;
    lastKey.current = requestKey;
    const t1 = setTimeout(() => setFlash(true), 0);
    const t2 = setTimeout(() => setFlash(false), 1800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [requestKey]);

  const selected = commodityById(commodity);
  const specOptions = selected?.formSpecs ?? [];
  const freeTextSpec = commodity === "other" || spec === "Other";

  const onCommodityChange = (value: string) => {
    setCommodity(value as CommodityId);
    setSpec("");
    clearError("commodity");
    clearError("specification");
  };

  const onReset = () => {
    reset();
    setCommodity("");
    setSpec("");
  };

  const fieldProps = (name: string) => ({
    name,
    formId: FORM_ID,
    error: errors[name],
    onInput: () => clearError(name),
  });

  return (
    <section id="enquiry" aria-labelledby="enquiry-title" className="relative bg-sand py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        {/* Intro column */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="eyebrow">Buyer Enquiry</p>
            <h2 id="enquiry-title" className="heading-lg mt-5 text-forest">
              Tell Us What You Need. <span className="text-gold-dark italic">Let’s Explore the Opportunity.</span>
            </h2>
            <p className="lead mt-6">
              Share your commodity requirement with our team. Provide your product, quantity, specifications and
              destination details to help us understand your enquiry.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-10 rounded-[1.75rem] bg-forest p-7 text-white shadow-lift">
              <p className="flex items-center gap-3 text-[0.72rem] font-bold tracking-[0.2em] text-gold uppercase">
                <ClipboardList className="h-4 w-4" aria-hidden /> Helpful to include
              </p>
              <ul className="mt-5 space-y-3.5">
                {checklist.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.95rem] text-white/85">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-white/10 pt-5 text-xs leading-relaxed text-white/55">
                {AVAILABILITY_DISCLAIMER}
              </p>
            </div>
            <p className="mt-5 flex items-center gap-2 text-xs text-muted">
              <Lock className="h-3.5 w-3.5" aria-hidden /> Your details are used only to respond to your enquiry.
            </p>
          </Reveal>
        </div>

        {/* Form column */}
        <Reveal delay={80}>
          {status === "success" ? (
            <SuccessPanel
              title="Enquiry received"
              message="Thank you for contacting Global Roots Agro Venture. Your enquiry has been received. Our team will review your requirement and respond through the contact details provided."
              onReset={onReset}
              resetLabel="Submit another enquiry"
            />
          ) : (
            <form
              noValidate
              onSubmit={submit}
              aria-labelledby="enquiry-title"
              className="relative space-y-10 rounded-[1.75rem] border border-line bg-white p-6 shadow-card sm:p-10"
            >
              <Honeypot />

              <Fieldset step="01" legend="Your details">
                <TextField {...fieldProps("fullName")} label="Full name" required autoComplete="name" />
                <TextField {...fieldProps("companyName")} label="Company name" required autoComplete="organization" />
                <CountryField {...fieldProps("country")} label="Country" required />
                <TextField {...fieldProps("email")} label="Business email" type="email" required autoComplete="email" inputMode="email" />
                <TextField
                  {...fieldProps("phone")}
                  label="WhatsApp / contact number"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="+971 50 123 4567"
                />
                <SelectField {...fieldProps("buyerType")} label="Buyer type" required options={BUYER_TYPES} defaultValue="" onChange={() => clearError("buyerType")} />
              </Fieldset>

              <Fieldset step="02" legend="Commodity requirement">
                <div className={`rounded-2xl transition-shadow duration-500 ${flash ? "ring-4 ring-gold/50" : ""}`}>
                  <SelectField
                    {...fieldProps("commodity")}
                    label="Commodity required"
                    required
                    options={commodityOptions}
                    value={commodity}
                    onChange={(e) => onCommodityChange(e.target.value)}
                    placeholder="Select a commodity"
                  />
                </div>

                {commodity && commodity !== "other" ? (
                  <SelectField
                    {...fieldProps(spec === "Other" ? "specificationChoice" : "specification")}
                    error={spec === "Other" ? undefined : errors.specification}
                    label="Product specification"
                    required
                    options={specOptions}
                    value={spec}
                    onChange={(e) => {
                      setSpec(e.target.value);
                      clearError("specification");
                    }}
                    placeholder="Select specification"
                  />
                ) : !commodity ? (
                  <SelectField
                    name="specification"
                    formId={FORM_ID}
                    error={errors.specification}
                    label="Product specification"
                    required
                    options={[]}
                    value=""
                    disabled
                    placeholder="Select a commodity first"
                  />
                ) : null}

                {freeTextSpec && (
                  <TextField
                    {...fieldProps("specification")}
                    key={`spec-text-${commodity}`}
                    label={commodity === "other" ? "Commodity & specification" : "Describe the specification"}
                    required
                    className={commodity === "other" ? "" : "sm:col-span-2"}
                    placeholder={commodity === "other" ? "e.g. Chickpeas, 8mm, machine cleaned" : "Grade, moisture, admixture, etc."}
                  />
                )}

                <TextField
                  {...fieldProps("quantityMt")}
                  label="Required quantity (MT)"
                  required
                  inputMode="decimal"
                  placeholder="e.g. 12500"
                  hint="Metric tonnes, numbers only."
                />
                <SelectField {...fieldProps("shipmentFrequency")} label="Shipment frequency" required options={SHIPMENT_FREQUENCIES} defaultValue="" onChange={() => clearError("shipmentFrequency")} />
              </Fieldset>

              <Fieldset step="03" legend="Shipping & terms">
                <CountryField {...fieldProps("originCountry")} label="Preferred country of origin" />
                <CountryField {...fieldProps("destinationCountry")} label="Destination country" required />
                <TextField {...fieldProps("destinationPort")} label="Destination port" required placeholder="e.g. Jebel Ali, Lagos, Mombasa" />
                <SelectField {...fieldProps("incoterms")} label="Incoterms" required options={INCOTERMS} defaultValue="" onChange={() => clearError("incoterms")} />
                <TextField
                  {...fieldProps("packing")}
                  label="Packing requirements"
                  className="sm:col-span-2"
                  placeholder="e.g. 50 kg PP bags, 25 kg jute bags, bulk"
                />
              </Fieldset>

              <Fieldset step="04" legend="Commercial details">
                <TextField {...fieldProps("targetPrice")} label="Target price" placeholder="e.g. USD per MT, CIF" />
                <TextField {...fieldProps("paymentPreference")} label="Payment preference" placeholder="e.g. LC at sight, TT" />
                <TextAreaField
                  {...fieldProps("message")}
                  label="Additional message"
                  className="sm:col-span-2"
                  placeholder="Any other details about your requirement, quality parameters or timelines."
                />
              </Fieldset>

              <div className="space-y-5 border-t border-line pt-8">
                <ConsentField formId={FORM_ID} error={errors.consent} />
                <ErrorBanner message={status === "error" ? message : ""} code={errorCode} />
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <SubmitButton status={status} label="Submit Enquiry" />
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
