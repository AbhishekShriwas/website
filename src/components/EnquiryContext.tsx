"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { CommodityId } from "@/config/site";

type EnquiryState = {
  commodity: CommodityId | "";
  /** Bumped every time a commodity button is pressed so the form can react even if the value is unchanged. */
  requestKey: number;
  setCommodity: (id: CommodityId | "") => void;
  /** Select a commodity and scroll to the buyer enquiry form. */
  enquireAbout: (id: CommodityId) => void;
};

const EnquiryContext = createContext<EnquiryState | null>(null);

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [commodity, setCommodity] = useState<CommodityId | "">("");
  const [requestKey, setRequestKey] = useState(0);

  const enquireAbout = useCallback((id: CommodityId) => {
    setCommodity(id);
    setRequestKey((k) => k + 1);
    const target = document.getElementById("enquiry");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", "#enquiry");
    }
  }, []);

  const value = useMemo(
    () => ({ commodity, requestKey, setCommodity, enquireAbout }),
    [commodity, requestKey, enquireAbout],
  );

  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used inside <EnquiryProvider>");
  return ctx;
}
