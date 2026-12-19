"use client";

import { ArrowRight } from "lucide-react";
import type { CommodityId } from "@/config/site";
import { useEnquiry } from "./EnquiryContext";

export function EnquireButton({ id, label, className = "" }: { id: CommodityId; label: string; className?: string }) {
  const { enquireAbout } = useEnquiry();
  return (
    <a
      href="#enquiry"
      onClick={(e) => {
        e.preventDefault();
        enquireAbout(id);
      }}
      className={`group/btn inline-flex items-center gap-2 text-[0.74rem] font-bold tracking-[0.16em] text-forest uppercase ${className}`}
    >
      <span className="border-b border-gold/60 pb-1 transition-colors group-hover/btn:border-forest">{label}</span>
      <span className="grid h-9 w-9 place-items-center rounded-full bg-forest text-white transition duration-300 group-hover/btn:translate-x-1 group-hover/btn:bg-gold group-hover/btn:text-ink">
        <ArrowRight className="h-4 w-4" aria-hidden />
      </span>
    </a>
  );
}
