import Image from "next/image";
import { Sparkles } from "lucide-react";
import type { Commodity } from "@/config/site";
import { EnquireButton } from "./EnquireButton";

export function CommodityCard({ commodity }: { commodity: Commodity }) {
  const { id, index, name, heading, description, varieties, note, image, cta } = commodity;
  return (
    <article
      id={`commodity-${id}`}
      aria-labelledby={`commodity-${id}-title`}
      className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-card transition duration-500 hover:-translate-y-1.5 hover:shadow-lift"
    >
      <div className="relative aspect-[16/11] overflow-hidden bg-forest">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1280px) 400px, (min-width: 768px) 46vw, 92vw"
          className="object-cover transition duration-[1.2s] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent" />
        <span className="glass absolute top-4 left-4 rounded-full px-3 py-1 text-[0.68rem] font-semibold tracking-[0.2em] text-white">
          {index}
        </span>
        <p className="absolute bottom-4 left-5 font-serif text-[1.75rem] leading-none text-white">{name}</p>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 id={`commodity-${id}-title`} className="font-serif text-[1.3rem] leading-snug text-forest">
          {heading}
        </h3>
        <p className="mt-3 text-[0.93rem] leading-relaxed text-muted">{description}</p>

        {varieties.length > 0 ? (
          <div className="mt-5">
            <p className="text-[0.64rem] font-bold tracking-[0.2em] text-gold-dark uppercase">
              {id === "millets" ? "Millet varieties" : "Specifications & varieties"}
            </p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {varieties.map((v) => (
                <li
                  key={v}
                  className="rounded-full border border-forest/10 bg-cream px-3 py-1.5 text-[0.76rem] leading-none font-medium text-charcoal/85 transition-colors group-hover:border-gold/40"
                >
                  {v}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          note && (
            <p className="mt-5 flex items-start gap-3 rounded-2xl border border-dashed border-gold/50 bg-gold/5 p-4 text-[0.9rem] font-medium text-forest">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden />
              {note}
            </p>
          )
        )}

        <div className="mt-auto pt-7">
          <EnquireButton id={id} label={cta} />
        </div>
      </div>
    </article>
  );
}
