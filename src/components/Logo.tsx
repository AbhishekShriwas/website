type MarkProps = {
  className?: string;
  /** Colour of the globe ring, stem and roots. */
  primary?: string;
  /** Colour of the leaves and root nodes. */
  accent?: string;
  title?: string;
};

/**
 * Global Roots compact icon mark.
 * Globe ring + meridian (global reach) · sprouting leaves (agriculture) ·
 * roots that branch into connected nodes (trade relationships).
 */
export function LogoMark({ className, primary = "currentColor", accent = "#C5A46D", title }: MarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {/* Globe */}
      <circle cx="32" cy="32" r="29" stroke={primary} strokeWidth="2.2" />
      <path d="M32 3c-9 8-13.5 17.7-13.5 29S23 53 32 61" stroke={primary} strokeWidth="1.2" opacity=".35" />
      <path d="M32 3c9 8 13.5 17.7 13.5 29S41 53 32 61" stroke={primary} strokeWidth="1.2" opacity=".35" />
      <path d="M5.5 22h53M5.5 42h53" stroke={primary} strokeWidth="1.2" opacity=".22" />
      {/* Stem */}
      <path d="M32 44V25" stroke={primary} strokeWidth="2.4" strokeLinecap="round" />
      {/* Leaves */}
      <path d="M32 31.5c-8.6.3-13.6-4.6-14-12.8 8.2-.4 13.6 4.4 14 12.8Z" fill={accent} />
      <path d="M32 26.5c.3-9.2 6-15 15.6-15.3-.2 9.4-6.2 15.3-15.6 15.3Z" fill={accent} />
      {/* Roots → trade connections */}
      <path
        d="M32 44c0 4.6-4.3 6.6-10.5 8.6M32 44c0 4.6 4.3 6.6 10.5 8.6M32 44v11.5"
        stroke={primary}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="21" cy="52.8" r="2.4" fill={accent} />
      <circle cx="43" cy="52.8" r="2.4" fill={accent} />
      <circle cx="32" cy="56.5" r="2.4" fill={accent} />
    </svg>
  );
}

type LogoProps = {
  variant?: "light" | "dark";
  className?: string;
  compact?: boolean;
};

/** Full horizontal logo: icon mark + two-line wordmark. */
export function Logo({ variant = "light", className = "", compact = false }: LogoProps) {
  const text = variant === "light" ? "text-white" : "text-forest";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark
        className={`h-10 w-10 shrink-0 sm:h-11 sm:w-11 ${text}`}
        accent="#C5A46D"
      />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className={`font-serif text-[1.08rem] font-semibold tracking-[0.14em] sm:text-[1.2rem] ${text}`}>
            GLOBAL ROOTS
          </span>
          <span className="mt-1.5 flex items-center gap-2 text-[0.56rem] font-semibold tracking-[0.42em] text-gold sm:text-[0.6rem]">
            AGRO VENTURE
          </span>
        </span>
      )}
    </span>
  );
}
