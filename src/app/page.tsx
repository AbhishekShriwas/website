import { commodities, siteConfig } from "@/config/site";
import { About } from "@/components/About";
import { BuyerEnquiry } from "@/components/BuyerEnquiry";
import { CommoditySection } from "@/components/CommoditySection";
import { Contact } from "@/components/Contact";
import { EnquiryProvider } from "@/components/EnquiryContext";
import { Footer } from "@/components/Footer";
import { CountryDatalist } from "@/components/forms/FormFields";
import { GlobalMarkets } from "@/components/GlobalMarkets";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Navbar } from "@/components/Navbar";
import { SupplierEnquiry } from "@/components/SupplierEnquiry";
import { TradingApproach } from "@/components/TradingApproach";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WhyChooseUs } from "@/components/WhyChooseUs";

/** Organization structured data — only verified, configured details are included. */
function StructuredData() {
  const { email, address, whatsapp } = siteConfig.contact;
  const sameAs = Object.values(siteConfig.social).filter(Boolean);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
        logo: `${siteConfig.url}/logo/global-roots-icon.svg`,
        slogan: siteConfig.tagline,
        description: siteConfig.seoDescription,
        knowsAbout: commodities.map((c) => c.name),
        ...(email ? { email } : {}),
        ...(address ? { address } : {}),
        ...(email || whatsapp
          ? {
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "sales",
                availableLanguage: ["English"],
                ...(email ? { email } : {}),
                ...(whatsapp ? { telephone: `+${whatsapp}` } : {}),
              },
            }
          : {}),
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        publisher: { "@id": `${siteConfig.url}/#organization` },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function Home() {
  return (
    <EnquiryProvider>
      <StructuredData />
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <CommoditySection />
        <TradingApproach />
        <WhyChooseUs />
        <GlobalMarkets />
        <BuyerEnquiry />
        <SupplierEnquiry />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <CountryDatalist />
    </EnquiryProvider>
  );
}
