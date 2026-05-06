"use client";

import Link from "next/link";
import { useSiteData } from "./SiteProvider";
import WhatsAppIcon from "./ui/WhatsAppIcon";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export default function FloatingActions() {
  const { site } = useSiteData();

  const hasWhatsapp = Boolean(site?.whatsapp);

  return (
    <>
      {hasWhatsapp ? (
        <a
          href={getWhatsAppUrl(site.whatsapp)}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-20 right-4 z-40 inline-flex max-w-[calc(100vw-2rem)] items-center gap-2 rounded-full bg-[#22c55e] px-3 py-2 text-xs font-semibold text-white shadow-lg shadow-emerald-500/30 sm:bottom-24 sm:right-5 sm:px-4 sm:text-sm"
          aria-label="WhatsApp chat"
        >
          <WhatsAppIcon className="h-4 w-4 shrink-0" />
          <span className="truncate">{site.floatingWhatsappLabel || "WhatsApp"}</span>
        </a>
      ) : null}
      <div className="fixed bottom-4 right-4 z-40 sm:right-5">
        <Link
          href="/contact"
          className="inline-flex items-center rounded-lg bg-white px-4 py-2.5 text-xs font-bold text-[#c23b2a] shadow-lg ring-1 ring-slate-200 sm:px-5 sm:text-sm"
        >
          {site.floatingEnrollLabel || "Enroll Now"}
        </Link>
      </div>
    </>
  );
}
