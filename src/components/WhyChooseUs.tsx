import Image from "next/image";
import { Boxes, Globe, HeartHandshake, MessageCircle, Repeat, Wheat } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const features = [
  {
    icon: Wheat,
    title: "Commodity-Focused Business",
    text: "Focus on Sugar, Rice, Maize, Millets and other selected agro commodities.",
  },
  {
    icon: Repeat,
    title: "Flexible Trading Model",
    text: "Direct trading and international brokerage.",
  },
  {
    icon: Globe,
    title: "Global Business Perspective",
    text: "Welcoming international buyer and supplier enquiries.",
  },
  {
    icon: Boxes,
    title: "Product-Oriented Sourcing",
    text: "Commercial discussions based on actual product requirements.",
  },
  {
    icon: MessageCircle,
    title: "Professional Communication",
    text: "Clear communication throughout the commercial process.",
  },
  {
    icon: HeartHandshake,
    title: "Long-Term Relationships",
    text: "Building sustainable business connections.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why" aria-labelledby="why-title" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="why-title"
          eyebrow="Why Global Roots"
          title={
            <>
              A Professional Approach to <span className="text-gold-dark italic">Global Commodity Trade.</span>
            </>
          }
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          {/* Feature image tile */}
          <Reveal className="relative min-h-72 overflow-hidden rounded-[1.75rem] md:col-span-2 lg:row-span-2">
            <Image
              src="/images/wheat-field.webp"
              alt="Ripe golden grain field ready for harvest"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition duration-[1.5s] hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
              <p className="eyebrow">Our Promise</p>
              <p className="mt-4 max-w-md font-serif text-2xl leading-snug text-white sm:text-[2rem]">
                Global Trade. Trusted Connections. Agricultural Opportunities.
              </p>
            </div>
          </Reveal>

          {features.slice(0, 4).map((f, i) => (
            <Feature key={f.title} {...f} delay={i * 90} />
          ))}
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {features.slice(4).map((f, i) => (
            <Feature key={f.title} {...f} delay={i * 90} wide />
          ))}
        </div>
      </div>
    </section>
  );
}

function Feature({
  icon: Icon,
  title,
  text,
  delay,
  wide = false,
}: (typeof features)[number] & { delay: number; wide?: boolean }) {
  return (
    <Reveal delay={delay}>
      <article
        className={`group h-full rounded-[1.75rem] border border-line bg-white p-7 shadow-card transition duration-500 hover:-translate-y-1 hover:border-forest hover:bg-forest ${
          wide ? "flex items-center gap-6" : ""
        }`}
      >
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gold/15 text-gold-dark transition duration-500 group-hover:bg-gold group-hover:text-ink">
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        <div className={wide ? "" : "mt-6"}>
          <h3 className="font-serif text-xl text-forest transition-colors duration-500 group-hover:text-white">{title}</h3>
          <p className="mt-2 text-[0.93rem] leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/70">
            {text}
          </p>
        </div>
      </article>
    </Reveal>
  );
}
