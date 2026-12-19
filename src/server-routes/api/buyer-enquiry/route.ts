import { commodityById } from "@/config/site";
import { createEnquiryHandler } from "@/lib/enquiry-handler";
import { buyerEnquiryContent } from "@/lib/enquiry-content";
import { buyerEnquirySchema } from "@/lib/validation";

export const POST = createEnquiryHandler(
  "buyer",
  buyerEnquirySchema,
  buyerEnquiryContent,
  (d) => ({
    company_name: d.companyName,
    contact_name: d.fullName,
    email: d.email,
    phone: d.phone,
    country: d.country,
    commodity: commodityById(d.commodity)?.name ?? d.commodity,
    specification: d.specification,
    quantity_mt: d.quantityMt,
    destination_country: d.destinationCountry,
    destination_port: d.destinationPort,
    incoterms: d.incoterms,
    packing: d.packing,
    target_price: d.targetPrice,
    payment_preference: d.paymentPreference,
    message: d.message,
  }),
);
