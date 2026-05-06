"use client";

import { createContext, useContext } from "react";

const SiteContext = createContext(null);

export function SiteProvider({ value, children }) {
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSiteData() {
  const v = useContext(SiteContext);
  if (!v) {
    throw new Error("useSiteData must be used inside <SiteProvider>");
  }
  return v;
}
