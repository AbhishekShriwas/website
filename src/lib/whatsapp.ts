import { commodityById, siteConfig } from "@/config/site";

export function whatsappMessage(commodityId?: string | null) {
  const commodity = commodityById(commodityId);
  const interest = commodity
    ? commodity.id === "other"
      ? "I am interested in discussing an international agro commodity requirement (other agro commodities)."
      : `I am interested in discussing an international agro commodity requirement for ${commodity.name}.`
    : "I am interested in discussing an international agro commodity requirement.";
  return `Hello Global Roots Agro Venture,\n\n${interest}\n\nPlease connect with me.`;
}

/** Returns a wa.me link, or null when no WhatsApp number has been configured. */
export function whatsappLink(commodityId?: string | null) {
  const number = siteConfig.contact.whatsapp;
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(whatsappMessage(commodityId))}`;
}
