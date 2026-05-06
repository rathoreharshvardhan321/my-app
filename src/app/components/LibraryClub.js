"use client";

import { motion } from "framer-motion";
import { useSiteData } from "./SiteProvider";
import { GradientLink } from "./ui/GradientLink";

export default function LibraryClub() {
  const { site } = useSiteData();
  const library = site.library;

  if (!library) return null;

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
        <div className="bg-gradient-to-r from-[#c23b2a] to-[#8f2b1f] px-6 py-5 text-white sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-100">New addition</p>
          <h2 className="font-display mt-2 text-2xl font-bold sm:text-3xl">{library.title}</h2>
          <p className="mt-2 text-sm text-red-50/90 sm:text-base">{library.subtitle}</p>
        </div>

        <div className="grid gap-8 px-6 py-8 sm:px-8 lg:grid-cols-[1.3fr,0.7fr]">
          <div>
            <p className="text-sm leading-relaxed text-slate-700">{library.description}</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {(library.features || []).map((feature) => (
                <li
                  key={feature}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700"
                >
                  <span className="mr-2 font-semibold text-[#b23626]">•</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-red-100 bg-red-50/70 p-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b23626]">
              Readers Club
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Half-time and full-time reading plans are available. Seats are limited, so early booking
              is recommended.
            </p>
            <div className="mt-5">
              <GradientLink href={library.ctaHref || "/contact"}>
                {library.ctaText || "Book your library seat"}
              </GradientLink>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
