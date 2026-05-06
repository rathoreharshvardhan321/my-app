"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useSiteData } from "./SiteProvider";
import { FOOTER_NAV } from "@/lib/routes";
import { formatPhoneDisplayFromTel, telHref } from "@/lib/phone";
import { formatAddress } from "@/lib/site-helpers";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { IMG_SANKALP_LOGO } from "@/lib/brand-images";

export default function Footer() {
  const { site } = useSiteData();
  const address = formatAddress(site);
  const mapQuery =
    site.mapEmbedQuery || address || `${site.name} Kirari Delhi`;

  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50/80 text-slate-600">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr,1fr,1fr] lg:gap-12">
          <div>
            <Link href="/" className="inline-flex items-center gap-3" aria-label={`${site.name} — home`}>
              <span className="relative flex h-10 w-10 shrink-0 overflow-hidden rounded-lg ring-1 ring-slate-200">
                <Image
                  src={IMG_SANKALP_LOGO}
                  alt="Sankalp Academy logo"
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="font-display text-lg font-bold tracking-tight text-slate-900">{site.name}</span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c23b2a]">
                  {site.subtitle}
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">{site.tagline}</p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Visit</p>
            {address ? <p className="mt-3 text-sm leading-relaxed text-slate-700">{address}</p> : null}
            <p className="mt-2 text-sm text-slate-600">{site.hours}</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex text-sm font-semibold text-[#b23626] transition hover:text-[#8f2b1f]"
            >
              Open in Maps →
            </a>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Contact</p>
            <a
              href={telHref(site.phoneTel)}
              className="mt-3 block text-sm font-semibold text-slate-800 transition hover:text-[#b23626]"
            >
              {formatPhoneDisplayFromTel(site.phoneTel)}
            </a>
            {site.email ? (
              <a href={`mailto:${site.email}`} className="mt-2 block text-sm text-slate-700 hover:text-[#b23626]">
                {site.email}
              </a>
            ) : null}
            {site.whatsapp ? (
              <a
                href={getWhatsAppUrl(site.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex text-sm font-semibold text-emerald-700 hover:text-emerald-800"
              >
                WhatsApp
              </a>
            ) : null}
            {site.instagramHandle ? (
              <a
                href={site.instagramUrl || `https://instagram.com/${site.instagramHandle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-sm font-semibold text-pink-700 hover:text-pink-800"
              >
                Instagram: @{site.instagramHandle}
              </a>
            ) : null}
          </div>
        </div>

        <nav className="mt-10 flex flex-wrap gap-2 border-t border-slate-200 pt-8">
          {FOOTER_NAV.map((l) => (
            <motion.div key={l.href} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link
                href={l.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-white hover:text-[#b23626]"
              >
                {l.label}
              </Link>
            </motion.div>
          ))}
        </nav>

        <div className="mt-8 flex flex-col gap-3 border-t border-slate-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">Kirari · Delhi · CBSE · JEE · Govt exams</p>
        </div>
      </div>
      <div className="bg-[#c23b2a] py-3 text-center text-sm font-semibold text-white">
        {site.stickyBarText || "Limited seats for JEE & CBSE 2025-26 batches"}
      </div>
    </footer>
  );
}
