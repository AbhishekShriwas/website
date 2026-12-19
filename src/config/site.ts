/**
 * Central site configuration.
 *
 * Contact details are read ONLY from environment variables so that nothing is
 * invented. Any value left empty is simply not displayed on the website.
 * NEXT_PUBLIC_* values are inlined at build time — redeploy after changing them.
 */

const clean = (value: string | undefined) => (value ?? "").trim();

export const siteConfig = {
  name: "Global Roots Agro Venture",
  legalName: "Global Roots Agro Venture",
  shortName: "Global Roots",
  tagline: "Connecting Global Markets Through Agro Commodities.",
  statement: "Global Trade. Trusted Connections. Agricultural Opportunities.",
  business: "International Agro Commodity Trading & Brokerage",
  seoTitle: "Global Roots Agro Venture | International Sugar, Rice, Maize & Millet Trading",
  seoDescription:
    "Global Roots Agro Venture facilitates international agro commodity trading and brokerage, specialising in Sugar, Basmati Rice, Non-Basmati Rice, Maize, Millets and other agricultural commodities.",
  url: (clean(process.env.NEXT_PUBLIC_SITE_URL) || "http://localhost:3000").replace(/\/$/, ""),
  contact: {
    email: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    /** Digits only, international format without "+" — e.g. 919876543210 */
    whatsapp: clean(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER).replace(/[^\d]/g, ""),
    phoneDisplay: clean(process.env.NEXT_PUBLIC_PHONE_DISPLAY),
    address: clean(process.env.NEXT_PUBLIC_BUSINESS_ADDRESS),
  },
  social: {
    linkedin: clean(process.env.NEXT_PUBLIC_LINKEDIN_URL),
    instagram: clean(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    facebook: clean(process.env.NEXT_PUBLIC_FACEBOOK_URL),
    x: clean(process.env.NEXT_PUBLIC_X_URL),
  },
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Commodities", href: "#commodities" },
  { label: "Our Approach", href: "#approach" },
  { label: "Global Markets", href: "#markets" },
  { label: "Contact", href: "#contact" },
] as const;

export const COMMODITY_IDS = [
  "sugar",
  "basmati-rice",
  "non-basmati-rice",
  "maize",
  "millets",
  "other",
] as const;

export type CommodityId = (typeof COMMODITY_IDS)[number];

export type Commodity = {
  id: CommodityId;
  index: string;
  name: string;
  heading: string;
  description: string;
  varieties: string[];
  /** Options for the buyer form's specification dropdown. Empty = free-text field. */
  formSpecs: string[];
  image: { src: string; alt: string; width: number; height: number };
  cta: string;
  note?: string;
};

export const commodities: Commodity[] = [
  {
    id: "sugar",
    index: "01",
    name: "Sugar",
    heading: "Quality Sugar for Global Markets",
    description:
      "Global Roots Agro Venture facilitates international sugar trading enquiries, connecting buyers and suppliers for refined sugar and other commercially available sugar specifications.",
    varieties: [
      "ICUMSA 45 Sugar",
      "ICUMSA 150 Sugar",
      "Refined White Sugar",
      "Other commercially available sugar specifications",
    ],
    formSpecs: ["ICUMSA 45", "ICUMSA 150", "Refined White Sugar", "Other"],
    image: {
      src: "/images/sugar.webp",
      alt: "Refined white sugar crystals in a glass jar with a spoon",
      width: 1200,
      height: 800,
    },
    cta: "Enquire about Sugar",
  },
  {
    id: "basmati-rice",
    index: "02",
    name: "Basmati Rice",
    heading: "Premium Basmati Rice",
    description:
      "Explore Basmati rice sourcing opportunities for international importers, distributors and food businesses, with product specifications tailored to buyer requirements.",
    varieties: [
      "Traditional Basmati",
      "Steam Basmati",
      "Sella Basmati",
      "Golden Sella Basmati",
      "Other available Basmati varieties",
    ],
    formSpecs: ["Traditional", "Steam", "Sella", "Golden Sella", "Other"],
    image: {
      src: "/images/basmati.webp",
      alt: "Close-up of long, slender uncooked Basmati rice grains",
      width: 1200,
      height: 800,
    },
    cta: "Enquire about Basmati Rice",
  },
  {
    id: "non-basmati-rice",
    index: "03",
    name: "Non-Basmati Rice",
    heading: "Non-Basmati Rice for International Trade",
    description:
      "Facilitating international enquiries for different Non-Basmati rice varieties, including white, parboiled and other commercially available specifications.",
    varieties: [
      "5% Broken White Rice",
      "25% Broken White Rice",
      "100% Broken Rice",
      "Parboiled Rice",
      "Raw White Rice",
      "Other buyer-specific specifications",
    ],
    formSpecs: ["5% Broken", "25% Broken", "100% Broken", "Parboiled", "Raw White", "Other"],
    image: {
      src: "/images/non-basmati.webp",
      alt: "A plate of white rice served on a dark ceramic dish",
      width: 1200,
      height: 800,
    },
    cta: "Enquire about Non-Basmati Rice",
  },
  {
    id: "maize",
    index: "04",
    name: "Maize",
    heading: "Maize for Food, Feed & Industrial Requirements",
    description:
      "Connecting international buyers and suppliers for maize and corn requirements across food, feed and industrial applications.",
    varieties: ["Yellow Maize", "Feed Grade Maize", "Other commercially available maize specifications"],
    formSpecs: ["Yellow Maize", "Feed Grade", "Other"],
    image: {
      src: "/images/maize.webp",
      alt: "Macro view of golden yellow maize kernels on the cob",
      width: 1200,
      height: 1600,
    },
    cta: "Enquire about Maize",
  },
  {
    id: "millets",
    index: "05",
    name: "Millets",
    heading: "Millets – Traditional Grains for Global Markets",
    description:
      "Global Roots Agro Venture facilitates international trading enquiries for a range of millets, connecting buyers and suppliers for food, processing and other commercial requirements.",
    varieties: [
      "Pearl Millet (Bajra)",
      "Finger Millet (Ragi)",
      "Sorghum (Jowar)",
      "Foxtail Millet",
      "Little Millet",
      "Proso Millet",
      "Barnyard Millet",
      "Kodo Millet",
    ],
    formSpecs: [
      "Pearl Millet",
      "Finger Millet",
      "Sorghum",
      "Foxtail Millet",
      "Little Millet",
      "Proso Millet",
      "Barnyard Millet",
      "Kodo Millet",
      "Other",
    ],
    image: {
      src: "/images/millets.webp",
      alt: "Assorted millets and whole grains arranged in bowls, viewed from above",
      width: 1200,
      height: 1800,
    },
    cta: "Enquire about Millets",
  },
  {
    id: "other",
    index: "06",
    name: "Other Agro Commodities",
    heading: "Expanding Agricultural Trade Opportunities",
    description:
      "Beyond our principal commodities, we explore additional agricultural commodity requirements based on buyer demand, supplier availability and mutually agreed commercial specifications.",
    varieties: [],
    formSpecs: [],
    note: "Additional agricultural commodities available upon enquiry.",
    image: {
      src: "/images/other-commodities.webp",
      alt: "Glass jars of pulses, seeds and grains on a wooden table",
      width: 1200,
      height: 800,
    },
    cta: "Discuss your requirement",
  },
];

export const commodityById = (id: string | null | undefined) =>
  commodities.find((c) => c.id === id);

export const BUYER_TYPES = [
  "Importer",
  "Wholesaler",
  "Distributor",
  "Manufacturer / Mill",
  "Commodity Trader",
  "Other",
] as const;

export const SHIPMENT_FREQUENCIES = [
  "One-Time Requirement",
  "Monthly Requirement",
  "Quarterly Requirement",
  "Long-Term Contract",
] as const;

export const INCOTERMS = ["FOB", "CFR", "CIF", "Other / To Be Discussed"] as const;

export const AVAILABILITY_DISCLAIMER =
  "Product availability, origin, quality, packing and specifications are subject to confirmation at the time of each enquiry.";
