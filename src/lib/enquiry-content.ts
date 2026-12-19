import { commodityById } from "@/config/site";
import type { BuyerEnquiry, SupplierEnquiry } from "@/lib/validation";

/**
 * Email subject, intro and labelled rows for each enquiry type.
 * Shared by the browser-side Web3Forms sender (free static hosting) and the
 * preserved server routes in src/server-routes (Resend + CRM, paid hosting).
 */
export type EmailRow = { label: string; value: string };
export type EnquiryContent = {
  subject: string;
  title: string;
  intro: string;
  rows: EmailRow[];
  replyTo: string;
  duplicateKey: (string | number)[];
};

export function buyerEnquiryContent(d: BuyerEnquiry): EnquiryContent {
  const commodity = commodityById(d.commodity)?.name ?? d.commodity;
  const qty = `${d.quantityMt.toLocaleString("en-US")} MT`;
  return {
    subject: `Buyer Enquiry: ${commodity} · ${qty} · ${d.destinationCountry} — ${d.companyName}`,
    title: "New Buyer Enquiry",
    intro: `${d.fullName} (${d.companyName}, ${d.country}) submitted a commodity requirement via the website. Reply to this email to respond directly.`,
    replyTo: d.email,
    duplicateKey: [d.email, d.commodity, d.specification, d.quantityMt, d.destinationPort, d.message],
    rows: [
      { label: "Full Name", value: d.fullName },
      { label: "Company Name", value: d.companyName },
      { label: "Country", value: d.country },
      { label: "Business Email", value: d.email },
      { label: "WhatsApp / Contact Number", value: d.phone },
      { label: "Buyer Type", value: d.buyerType },
      { label: "Commodity Required", value: commodity },
      { label: "Product Specification", value: d.specification },
      { label: "Required Quantity", value: qty },
      { label: "Shipment Frequency", value: d.shipmentFrequency },
      { label: "Preferred Country of Origin", value: d.originCountry },
      { label: "Destination Country", value: d.destinationCountry },
      { label: "Destination Port", value: d.destinationPort },
      { label: "Incoterms", value: d.incoterms },
      { label: "Packing Requirements", value: d.packing },
      { label: "Target Price", value: d.targetPrice },
      { label: "Payment Preference", value: d.paymentPreference },
      { label: "Additional Message", value: d.message },
      { label: "Privacy Consent", value: "Given" },
    ],
  };
}

export function supplierEnquiryContent(d: SupplierEnquiry): EnquiryContent {
  const commodity = commodityById(d.commodity)?.name ?? d.commodity;
  const capacity = `${d.monthlyCapacityMt.toLocaleString("en-US")} MT / month`;
  return {
    subject: `Supplier Profile: ${commodity} · ${d.originCountry} — ${d.companyName}`,
    title: "New Supplier Profile",
    intro: `${d.contactPerson} of ${d.companyName} (${d.country}) submitted a supplier profile via the website. Reply to this email to respond directly.`,
    replyTo: d.email,
    duplicateKey: [d.email, d.commodity, d.specification, d.originCountry, d.loadingPort, d.message],
    rows: [
      { label: "Company Name", value: d.companyName },
      { label: "Contact Person", value: d.contactPerson },
      { label: "Country", value: d.country },
      { label: "Business Email", value: d.email },
      { label: "WhatsApp / Phone", value: d.phone },
      { label: "Website", value: d.website },
      { label: "Commodity Offered", value: commodity },
      { label: "Product Specification", value: d.specification },
      { label: "Country of Origin", value: d.originCountry },
      { label: "Monthly Supply Capacity", value: capacity },
      { label: "Packing Options", value: d.packingOptions },
      { label: "Loading Port", value: d.loadingPort },
      { label: "Available Trade Terms", value: d.tradeTerms.join(", ") },
      { label: "Additional Message", value: d.message },
      { label: "Privacy Consent", value: "Given" },
    ],
  };
}
