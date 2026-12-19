import { Info } from "lucide-react";
import { AVAILABILITY_DISCLAIMER, commodities } from "@/config/site";
import { CommodityCard } from "./CommodityCard";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function CommoditySection() {
  return (
    <section id="commodities" aria-labelledby="commodities-title" className="relative bg-sand py-24 sm:py-32">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="commodities-title"
            eyebrow="Our Commodities"
            title={
              <>
                Our Agro <span className="text-gold-dark italic">Commodities</span>
              </>
            }
            intro="Connecting buyers and suppliers across essential agricultural commodity markets."
          />
          <Reveal delay={100}>
            <a href="#enquiry" className="btn btn-outline shrink-0">
              Submit a Requirement
            </a>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-7">
          {commodities.map((c, i) => (
            <Reveal as="li" key={c.id} delay={(i % 3) * 110}>
              <CommodityCard commodity={c} />
            </Reveal>
          ))}
        </ul>

        <Reveal>
          <p className="mx-auto mt-12 flex max-w-3xl items-start justify-center gap-3 text-center text-sm leading-relaxed text-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden />
            <span>
              {AVAILABILITY_DISCLAIMER} Listed varieties indicate the scope of enquiries we handle and do not imply
              continuous availability.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
