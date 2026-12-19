const items = [
  "ICUMSA 45 Sugar",
  "Golden Sella Basmati",
  "Parboiled Rice",
  "Yellow Maize",
  "Pearl Millet",
  "Finger Millet",
  "Sorghum",
  "Refined White Sugar",
  "Steam Basmati",
  "Foxtail Millet",
  "Feed Grade Maize",
  "Raw White Rice",
];

/** Continuous ticker of commodity specifications — decorative, so hidden from assistive tech. */
export function Marquee() {
  const row = [...items, ...items];
  return (
    <div aria-hidden className="relative overflow-hidden border-y border-gold/20 bg-forest py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-forest to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-forest to-transparent" />
      <div className="flex w-max animate-marquee items-center motion-reduce:animate-none">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8 pr-8 font-serif text-xl whitespace-nowrap text-white/85 italic sm:text-2xl">
            {item}
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-gold" fill="currentColor">
              <path d="M8 0c.6 4.2 3.8 7.4 8 8-4.2.6-7.4 3.8-8 8-.6-4.2-3.8-7.4-8-8 4.2-.6 7.4-3.8 8-8Z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
