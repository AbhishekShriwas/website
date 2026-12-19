import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { AVAILABILITY_DISCLAIMER, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms governing the use of the Global Roots Agro Venture website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" updated="December 2026">
      <p>
        These terms govern your use of the {siteConfig.name} website. By using this website you agree to them.
      </p>

      <h2>Information only — not an offer</h2>
      <p>
        Content on this website, including commodity names, specifications and varieties, is provided for general
        information about the commodities we handle enquiries for. It does not constitute an offer, quotation or
        commitment to buy, sell or supply any product. {AVAILABILITY_DISCLAIMER}
      </p>

      <h2>Enquiries and transactions</h2>
      <p>
        Submitting an enquiry or supplier profile does not create a contract or any obligation on either party. Any
        transaction, brokerage arrangement or commission is subject to separate written agreement between the relevant
        parties, setting out the agreed product, price, quantity, quality, packing, payment and delivery terms and each
        party’s responsibilities.
      </p>

      <h2>Accuracy of information you provide</h2>
      <p>
        You agree to provide accurate and genuine information when contacting us and not to submit misleading, unlawful
        or automated (spam) enquiries.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The {siteConfig.name} name, logo and website content are our property or used under licence and may not be
        reproduced without permission. Photography is used under the licence of its respective providers.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, we are not liable for any loss arising from reliance on information
        published on this website. Commercial decisions should be based on confirmed written terms.
      </p>

      <h2>Changes</h2>
      <p>We may update these terms from time to time. Continued use of the website means you accept the latest version.</p>

      <p className="rounded-2xl border border-line bg-white p-5 text-sm text-muted">
        These terms are a general template provided with the website. Please have them reviewed by a qualified legal
        adviser, including the governing law and jurisdiction applicable to {siteConfig.name}, before relying on them.
      </p>
    </LegalPage>
  );
}
