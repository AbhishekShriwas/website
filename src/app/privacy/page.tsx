import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Global Roots Agro Venture collects, uses and protects information submitted through this website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  const email = siteConfig.contact.email;
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <p>
        This Privacy Policy explains how {siteConfig.name} (“we”, “us”) handles information submitted through this
        website. We collect only the information needed to review and respond to business enquiries.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Buyer enquiries:</strong> name, company, country, business email, contact number, buyer type and the
          commodity requirement details you choose to provide (specification, quantity, origin, destination, Incoterms,
          packing, target price, payment preference and message).
        </li>
        <li>
          <strong>Supplier profiles:</strong> company and contact details, website, commodity offered, specification,
          origin, supply capacity, packing, loading port, trade terms and message.
        </li>
        <li>
          <strong>Technical data:</strong> our hosting provider may process standard server logs (such as IP address
          and browser type) for security and to prevent abuse of the enquiry forms.
        </li>
      </ul>

      <h2>How we use information</h2>
      <ul>
        <li>To review your enquiry or supplier profile and respond to you.</li>
        <li>To explore and discuss potential commercial opportunities you have asked us about.</li>
        <li>To protect the website and forms against spam and misuse.</li>
      </ul>
      <p>We do not sell your information. We do not add you to marketing lists without your permission.</p>

      <h2>How information is processed</h2>
      <p>
        Form submissions are delivered to our business inbox through a transactional email service and the website is
        operated on a third-party hosting platform. These providers process data on our behalf only to deliver those
        services. Where relevant to your enquiry, and with your agreement, we may share requirement details with
        prospective counterparties in order to facilitate a trade discussion.
      </p>

      <h2>Retention</h2>
      <p>
        We keep enquiry information only for as long as needed to respond, manage resulting business discussions and
        meet legal obligations.
      </p>

      <h2>Your choices</h2>
      <p>
        You may ask us to access, correct or delete the information you submitted
        {email ? (
          <>
            {" "}
            by writing to{" "}
            <a href={`mailto:${email}`} className="text-forest underline decoration-gold underline-offset-4">
              {email}
            </a>
          </>
        ) : (
          " by contacting us through the enquiry form on this website"
        )}
        .
      </p>

      <h2>Changes</h2>
      <p>We may update this policy from time to time. The latest version will always be published on this page.</p>

      <p className="rounded-2xl border border-line bg-white p-5 text-sm text-muted">
        This policy is a general template provided with the website. Please have it reviewed by a qualified legal
        adviser for the jurisdictions in which {siteConfig.name} operates before relying on it.
      </p>
    </LegalPage>
  );
}
