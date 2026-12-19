import Image from "next/image";
import { ArrowLeftRight, Globe2 } from "lucide-react";
import { Reveal } from "./Reveal";
import { LogoMark } from "./Logo";

const models = [
  {
    icon: ArrowLeftRight,
    title: "Direct Commodity Trading",
    text: "Facilitating international commodity transactions through sourcing, buyer requirements, supplier coordination and commercial negotiations.",
  },
  {
    icon: Globe2,
    title: "International Brokerage",
    text: "Connecting qualified buyers and suppliers and facilitating commercial opportunities through professional coordination and agreed brokerage arrangements.",
  },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden py-24 sm:py-32">
      <div className="container-x grid items-center gap-16 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        {/* Image composition */}
        <Reveal className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift sm:aspect-[5/6]">
            <Image
              src="/images/about-terraces.webp"
              alt="Lush terraced rice fields at sunrise with mountains in the distance"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/60 via-transparent to-transparent" />
          </div>
          <div className="absolute -right-3 -bottom-10 w-[48%] overflow-hidden rounded-3xl border-[6px] border-cream shadow-lift sm:-right-8">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/port-containers.webp"
                alt="Cargo ship docked at a container terminal, viewed from above"
                fill
                sizes="(min-width: 1024px) 22vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="glass absolute top-6 left-6 flex items-center gap-3 rounded-2xl bg-forest/70 p-3 pr-5 text-white shadow-card">
            <LogoMark className="h-10 w-10 text-white" />
            <div className="leading-tight">
              <p className="text-[0.62rem] font-semibold tracking-[0.25em] text-gold uppercase">Rooted in</p>
              <p className="font-serif text-lg">Agriculture</p>
            </div>
          </div>
          <div aria-hidden className="absolute -top-6 -left-6 -z-10 h-40 w-40 rounded-full border border-gold/40" />
        </Reveal>

        {/* Content */}
        <div>
          <Reveal>
            <p className="eyebrow">About Us</p>
            <h2 id="about-title" className="heading-lg mt-5 text-forest">
              Rooted in Agriculture. <span className="text-gold-dark italic">Connected to the World.</span>
            </h2>
          </Reveal>
          <Reveal delay={100} className="mt-7 space-y-5 text-[1.02rem] leading-relaxed text-muted">
            <p>
              <strong className="font-semibold text-charcoal">Global Roots Agro Venture</strong> is an international agro
              commodity trading and brokerage business focused on creating commercial connections between buyers and
              suppliers across global agricultural markets.
            </p>
            <p>
              Our principal commodity interests include Sugar, Basmati Rice, Non-Basmati Rice, Maize, Millets and other
              selected agricultural commodities.
            </p>
            <p>
              Through direct trading opportunities and international brokerage arrangements, we aim to facilitate product
              sourcing, commercial discussions and trade coordination.
            </p>
            <p>
              Our approach is built around professional communication, market understanding, responsible sourcing and
              long-term business relationships.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <blockquote className="mt-8 border-l-2 border-gold pl-6 font-serif text-xl leading-snug text-forest italic sm:text-[1.35rem]">
              “We believe successful international trade begins with trust, product knowledge and clear commercial
              coordination.”
            </blockquote>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {models.map((m, i) => (
              <Reveal key={m.title} delay={200 + i * 120}>
                <article className="group relative h-full overflow-hidden rounded-3xl border border-line bg-white p-7 shadow-card transition duration-500 hover:-translate-y-1 hover:border-gold/50 hover:shadow-lift">
                  <span className="absolute top-0 left-0 h-1 w-0 bg-gold transition-all duration-500 group-hover:w-full" />
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest text-gold transition-transform duration-500 group-hover:rotate-6">
                    <m.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-6 text-[0.8rem] font-bold tracking-[0.18em] text-forest uppercase">{m.title}</h3>
                  <p className="mt-3 text-[0.94rem] leading-relaxed text-muted">{m.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
