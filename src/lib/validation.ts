import { z } from "zod";
import { BUYER_TYPES, COMMODITY_IDS, INCOTERMS, SHIPMENT_FREQUENCIES } from "@/config/site";

const required = (label: string, max = 120) =>
  z
    .string({ error: `${label} is required.` })
    .trim()
    .min(1, { error: `${label} is required.` })
    .max(max, { error: `${label} must be ${max} characters or fewer.` });

const optional = (max = 200) =>
  z
    .string()
    .trim()
    .max(max, { error: `Please keep this under ${max} characters.` })
    .optional()
    .default("");

const email = z
  .string({ error: "Business email is required." })
  .trim()
  .min(1, { error: "Business email is required." })
  .max(160)
  .pipe(z.email({ error: "Please enter a valid email address." }));

const phone = z
  .string({ error: "Contact number is required." })
  .trim()
  .min(1, { error: "Contact number is required." })
  .regex(/^\+?[\d\s().-]{6,24}$/, {
    error: "Please enter a valid number, including country code (e.g. +971 50 123 4567).",
  });

const positiveQuantity = (label: string) =>
  z
    .string({ error: `${label} is required.` })
    .trim()
    .min(1, { error: `${label} is required.` })
    .refine((v) => /^\d+(\.\d{1,3})?$/.test(v.replace(/,/g, "")), {
      error: `${label} must be a number (metric tonnes).`,
    })
    .transform((v) => Number(v.replace(/,/g, "")))
    .refine((n) => n > 0 && n <= 10_000_000, { error: `${label} must be greater than 0.` });

const consent = z
  .union([z.literal("on"), z.literal("true"), z.literal(true)], {
    error: "Please confirm consent so we can respond to your enquiry.",
  })
  .transform(() => true as const);

/** Fields every form carries for spam and duplicate protection. */
const antiSpam = {
  // Honeypot: real visitors never see or fill this field.
  contact_fax: z.string().max(0, { error: "Spam detected." }).optional().default(""),
  // Epoch ms when the form was first rendered — submissions faster than a human are rejected.
  startedAt: z.coerce.number().int().positive(),
  // Random id generated per form fill, used as an idempotency key.
  submissionId: z.string().trim().min(8).max(64),
};

export const buyerEnquirySchema = z.object({
  fullName: required("Full name", 100),
  companyName: required("Company name", 140),
  country: required("Country", 80),
  email,
  phone,
  buyerType: z.enum(BUYER_TYPES, { error: "Please select your buyer type." }),
  commodity: z.enum(COMMODITY_IDS, { error: "Please select the commodity required." }),
  specification: required("Product specification", 200),
  quantityMt: positiveQuantity("Required quantity"),
  shipmentFrequency: z.enum(SHIPMENT_FREQUENCIES, { error: "Please select shipment frequency." }),
  originCountry: optional(80),
  destinationCountry: required("Destination country", 80),
  destinationPort: required("Destination port", 120),
  incoterms: z.enum(INCOTERMS, { error: "Please select Incoterms." }),
  packing: optional(200),
  targetPrice: optional(120),
  paymentPreference: optional(120),
  message: optional(2000),
  consent,
  ...antiSpam,
});

export const TRADE_TERMS = ["EXW", "FOB", "CFR", "CIF", "Other"] as const;

export const supplierEnquirySchema = z.object({
  companyName: required("Company name", 140),
  contactPerson: required("Contact person", 100),
  country: required("Country", 80),
  email,
  phone,
  website: z
    .string()
    .trim()
    .max(200)
    .optional()
    .default("")
    .refine((v) => !v || /^(https?:\/\/)?[\w-]+(\.[\w-]+)+([/?#].*)?$/i.test(v), {
      error: "Please enter a valid website address.",
    }),
  commodity: z.enum(COMMODITY_IDS, { error: "Please select the commodity offered." }),
  specification: required("Product specification", 200),
  originCountry: required("Country of origin", 80),
  monthlyCapacityMt: positiveQuantity("Monthly supply capacity"),
  packingOptions: required("Packing options", 200),
  loadingPort: required("Loading port", 120),
  tradeTerms: z
    .array(z.enum(TRADE_TERMS))
    .min(1, { error: "Select at least one available trade term." }),
  message: optional(2000),
  consent,
  ...antiSpam,
});

export type BuyerEnquiry = z.infer<typeof buyerEnquirySchema>;
export type SupplierEnquiry = z.infer<typeof supplierEnquirySchema>;

export type FieldErrors = Record<string, string>;

/** Flattens Zod issues into a { field: firstMessage } map for the UI. */
export function toFieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

/** Converts FormData into a plain object, collecting repeated keys into arrays. */
export function formDataToObject(form: FormData, arrayKeys: string[] = []) {
  const obj: Record<string, unknown> = {};
  for (const key of arrayKeys) obj[key] = form.getAll(key).map(String);
  for (const [key, value] of form.entries()) {
    if (arrayKeys.includes(key) || typeof value !== "string") continue;
    obj[key] = value;
  }
  return obj;
}
