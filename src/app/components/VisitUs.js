"use client";

import { motion } from "framer-motion";
import { useSiteData } from "./SiteProvider";
import { formatAddress } from "@/lib/site-helpers";
import { formatPhoneDisplayFromTel, telHref } from "@/lib/phone";
import { GradientLink } from "./ui/GradientLink";

export default function VisitUs() {
  const { site } = useSiteData();
  const address = formatAddress(site);
  const query =
    site.mapEmbedQuery ||
    address ||
    "Sankalp Academy Kirari Delhi";

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&hl=en&z=15&output=embed`;

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24" aria-labelledby="visit-heading">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c23b2a]/90">Location</p>
          <h2
            id="visit-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            {site.visitTitle || "Visit our centre"}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {site.visitSubtitle ||
              "Walk in for admissions, a campus tour, or to meet the faculty."}
          </p>

          <dl className="mt-8 space-y-5">
            {address ? (
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Address</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-slate-800">{address}</dd>
              </div>
            ) : null}
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Hours</dt>
              <dd className="mt-1.5 text-sm font-medium text-slate-800">{site.hours}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Phone</dt>
              <dd className="mt-1.5">
                <a
                  href={telHref(site.phoneTel)}
                  className="text-sm font-semibold text-[#b23626] transition hover:text-[#8f2b1f]"
                >
                  {formatPhoneDisplayFromTel(site.phoneTel)}
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <GradientLink href="/contact">Get directions help</GradientLink>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-red-200 hover:bg-red-50 hover:text-[#b23626]"
            >
              Open in Google Maps
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="relative min-h-[240px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-card sm:min-h-[320px] lg:min-h-[380px]"
        >
          <iframe
            title="Map — Sankalp Academy location"
            src={mapSrc}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </motion.div>
      </div>
    </section>
  );
}
