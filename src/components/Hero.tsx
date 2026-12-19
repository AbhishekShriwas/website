import Image from "next/image";
import { ArrowDown, ArrowRight, Handshake, Ship } from "lucide-react";

const slides = [
  { src: "/images/hero-harvest.webp", alt: "Combine harvester working a golden grain field under a wide sky" },
  { src: "/images/hero-port.webp", alt: "Aerial view of a cargo vessel loading containers at an international seaport" },
  { src: "/images/hero-sunrise.webp", alt: "Sunrise over rice fields in the countryside" },
];

const commodityStrip = ["Sugar", "Rice", "Maize", "Millets", "Agro Commodities"];

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-white"
    >
      {/* Background imagery */}
      <div className="absolute inset-0 -z-10">
        {slides.map((slide, i) => (
          <div
            key={slide.src}
            className={`absolute inset-0 overflow-hidden ${i === 0 ? "" : "hero-slide"}`}
            style={i === 0 ? undefined : ({ "--d": `${i === 1 ? 6 : 13}s` } as React.CSSProperties)}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="100vw"
              quality={70}
              preload={i === 0}
              loading={i === 0 ? "eager" : "lazy"}
              className="hero-zoom object-cover"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-forest/75 to-forest/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      </div>

      <div className="container-x flex flex-1 flex-col justify-center pt-32 pb-16 sm:pt-36 lg:pb-24">
        <div className="max-w-4xl">
          <p className="eyebrow hero-in" style={d(100)}>
            International Agro Commodity Trading &amp; Brokerage
          </p>
          <h1 id="hero-title" className="heading-xl hero-in mt-6 text-white" style={d(250)}>
            Connecting Global Markets Through{" "}
            <span className="relative text-gold-light italic sm:whitespace-nowrap">
              Agro Commodities.
              <svg
                aria-hidden
                viewBox="0 0 300 12"
                className="absolute -bottom-2 left-0 hidden h-3 w-full text-gold/70 sm:block"
                preserveAspectRatio="none"
              >
                <path d="M2 9c60-6 150-8 296-3" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="hero-in mt-8 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg" style={d(400)}>
            Global Roots Agro Venture facilitates international agro commodity trading and brokerage, connecting buyers
            and suppliers through product-focused sourcing, commercial coordination and trusted business relationships.
          </p>

          <div className="hero-in mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4" style={d(550)}>
            <a href="#commodities" className="btn btn-gold">
              Explore Our Commodities <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a href="#enquiry" className="btn btn-ghost">
              Submit Your Requirement
            </a>
          </div>

          <div className="hero-in mt-10 flex flex-wrap gap-3" style={d(700)}>
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-white/85">
              <Ship className="h-4 w-4 text-gold" aria-hidden /> Direct Commodity Trading
            </span>
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-white/85">
              <Handshake className="h-4 w-4 text-gold" aria-hidden /> International Brokerage
            </span>
          </div>
        </div>
      </div>

      {/* Commodity strip */}
      <div className="hero-in border-t border-white/10 bg-ink/40 backdrop-blur-md" style={d(850)}>
        <div className="container-x flex items-center justify-between gap-6 py-5">
          <ul
            aria-label="Our commodities"
            className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.68rem] font-semibold tracking-[0.3em] text-white/75 sm:text-xs"
          >
            {commodityStrip.map((c, i) => (
              <li key={c} className="flex items-center gap-3">
                {i > 0 && <span className="text-gold" aria-hidden>|</span>}
                <span className="uppercase">{c}</span>
              </li>
            ))}
          </ul>
          <a
            href="#about"
            aria-label="Scroll to About Us"
            className="hidden h-11 w-11 shrink-0 place-items-center rounded-full border border-white/25 text-white/80 transition hover:border-gold hover:text-gold md:grid"
          >
            <ArrowDown className="h-4 w-4 animate-float" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
