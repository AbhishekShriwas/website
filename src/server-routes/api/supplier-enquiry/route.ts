import { commodityById } from "@/config/site";
import { createEnquiryHandler } from "@/lib/enquiry-handler";
import { supplierEnquiryContent } from "@/lib/enquiry-content";
import { supplierEnquirySchema } from "@/lib/validation";

export const POST = createEnquiryHandler(
  "supplier",
  supplierEnquirySchema,
  supplierEnquiryContent,
  (d) => ({
    company_name: d.companyName,
    contact_name: d.contactPerson,
    email: d.email,
    phone: d.phone,
    country: d.country,
    website: d.website,
    commodity: commodityById(d.commodity)?.name ?? d.commodity,
    specification: d.specification,
    quantity_mt: d.monthlyCapacityMt,
    packing: d.packingOptions,
    message: d.message,
  }),
);
