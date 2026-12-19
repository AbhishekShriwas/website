import Image from "next/image";
import { FileSearch, MessagesSquare, Scale, Route } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const steps = [
  {
    n: "01",
    icon: FileSearch,
    title: "Product Sourcing",
    text: "Identifying suitable sourcing opportunities based on product specifications, origin preferences and buyer requirements.",
  },
  {
    n: "02",
    icon: MessagesSquare,
    title: "Buyer & Supplier Coordination",
    text: "Facilitating professional communication between international buyers and suppliers.",
  },
  {
    n: "03",
    icon: Scale,
    title: "Commercial Negotiation",
    text: "Supporting discussions around pricing, quantity, quality specifications, packaging, payment conditions and delivery terms.",
  },
  {
    n: "04",
    icon: Route,
    title: "Trade Coordination",
    text: "Coordinating relevant commercial and shipment-related communication throughout the transaction, subject to agreed responsibilities.",
  },
];

export function TradingApproach() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-title"
      className="grain relative isolate overflow-hidden bg-deep py-24 text-white sm:py-32"
    >
      <Image
        src="/images/cargo-ship.webp"
        alt=""
        fill
        sizes="100vw"
        quality={60}
        className="-z-10 object-cover opacity-[0.14]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-deep via-deep/80 to-deep" />

      <div className="container-x">
        <SectionHeading
          id="approach-title"
          eyebrow="Our Trading Approach"
          tone="light"
          align="center"
          title={
            <>
              Trade with Clarity. <span className="text-gold-light italic">Build with Confidence.</span>
            </>
          }
          intro="A structured, transparent process that keeps every enquiry focused on the product, the specification and the people involved."
        />

        <ol className="relative mt-16 grid gap-6 md:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-5">
          {/* Connecting line (desktop) */}
          <span
            aria-hidden
            className="absolute top-[2.25rem] right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-gold/0 via-gold/60 to-gold/0 lg:block"
          />
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 140} className="relative flex flex-col">
              <div className="flex flex-1 flex-col items-start lg:items-center lg:text-center">
                <div className="relative z-10 grid h-[4.5rem] w-[4.5rem] place-items-center rounded-full border border-gold/40 bg-deep shadow-[0_0_0_8px_rgb(16_45_35)]">
                  <span className="absolute inset-1.5 rounded-full border border-dashed border-gold/25" aria-hidden />
                  <s.icon className="h-6 w-6 text-gold" aria-hidden />
                </div>
                <div className="glass mt-7 w-full flex-1 rounded-3xl p-6 transition duration-500 hover:border-gold/40 hover:bg-white/[0.09]">
                  <p className="font-serif text-4xl text-gold/90 italic">{s.n}</p>
                  <h3 className="mt-3 text-[0.82rem] font-bold tracking-[0.18em] uppercase">{s.title}</h3>
                  <p className="mt-3 text-[0.93rem] leading-relaxed text-white/70">{s.text}</p>
                </div>
              </div>
              {/* Connector (mobile/tablet) */}
              {i < steps.length - 1 && (
                <span aria-hidden className="mx-9 mt-0 block h-8 w-px bg-gold/40 md:hidden" />
              )}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
