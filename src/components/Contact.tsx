"use client";

import { ArrowUpRight, Briefcase, Building2, Mail, MapPin, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { useEnquiry } from "./EnquiryContext";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppButton";

export function Contact() {
  const { commodity } = useEnquiry();
  const { email, phoneDisplay, address } = siteConfig.contact;
  const wa = whatsappLink(commodity);

  const details = [
    { icon: Building2, label: "Company", value: siteConfig.name.toUpperCase() },
    { icon: Briefcase, label: "Business", value: siteConfig.business },
    email && { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
    wa && {
      icon: WhatsAppIcon,
      label: "WhatsApp",
      value: phoneDisplay || `+${siteConfig.contact.whatsapp}`,
      href: wa,
      external: true,
    },
    address && { icon: MapPin, label: "Registered address", value: address },
  ].filter(Boolean) as {
    icon: React.ComponentType<{ className?: string }>;
    label: string;
    value: string;
    href?: string;
    external?: boolean;
  }[];

  const missing = [
    !email && "NEXT_PUBLIC_CONTACT_EMAIL",
    !wa && "NEXT_PUBLIC_WHATSAPP_NUMBER",
    !address && "NEXT_PUBLIC_BUSINESS_ADDRESS",
  ].filter(Boolean);

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="grid overflow-hidden rounded-[2rem] bg-forest text-white shadow-lift lg:grid-cols-[1.15fr_1fr]">
          <Reveal className="grain relative p-8 sm:p-12 lg:p-16">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title" className="heading-lg mt-5">
              Let’s Build a Global <span className="text-gold-light italic">Trade Partnership.</span>
            </h2>
            <p className="lead mt-6 text-white/75">
              Whether you are looking to source Sugar, Basmati Rice, Non-Basmati Rice, Maize, Millets or other
              agricultural commodities, Global Roots Agro Venture welcomes genuine international business enquiries.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#enquiry" className="btn btn-gold">
                <Send className="h-4 w-4" aria-hidden /> Send an Enquiry
              </a>
              {wa && (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <WhatsAppIcon className="h-4 w-4" /> Connect on WhatsApp
                </a>
              )}
              {email && (
                <a href={`mailto:${email}?subject=${encodeURIComponent("Agro commodity enquiry")}`} className="btn btn-ghost">
                  <Mail className="h-4 w-4" aria-hidden /> Send an Email
                </a>
              )}
            </div>
          </Reveal>

          <Reveal delay={120} className="border-t border-white/10 bg-ink/40 p-8 sm:p-12 lg:border-t-0 lg:border-l lg:p-16">
            <dl className="space-y-7">
              {details.map((d) => (
                <div key={d.label} className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/[0.07] text-gold">
                    <d.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-[0.68rem] font-bold tracking-[0.2em] text-white/50 uppercase">{d.label}</dt>
                    <dd className="mt-1 text-[1.02rem] break-words text-white">
                      {d.href ? (
                        <a
                          href={d.href}
                          {...(d.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="inline-flex items-center gap-1.5 underline decoration-gold/50 underline-offset-4 transition hover:decoration-gold"
                        >
                          {d.value}
                          <ArrowUpRight className="h-3.5 w-3.5 text-gold" aria-hidden />
                        </a>
                      ) : (
                        d.value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
            {process.env.NODE_ENV === "development" && missing.length > 0 && (
              <p className="mt-10 rounded-xl border border-dashed border-gold/40 p-4 text-xs leading-relaxed text-gold-light/80">
                Developer note (hidden in production): add {missing.join(", ")} to your environment to display these
                contact details. Nothing is shown until verified details are supplied.
              </p>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
