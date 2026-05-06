"use client";

import { motion } from "framer-motion";
import { useSiteData } from "./SiteProvider";

function stars(n = 5) {
  return "★".repeat(Math.max(1, Math.min(5, n)));
}

export default function Testimonials() {
  const { site } = useSiteData();
  const testimonials = site.testimonials || [];

  if (!testimonials.length) return null;

  return (
    <section className="mx-auto max-w-6xl bg-white px-4 py-16 sm:px-6 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        <h2 className="font-display text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          {site.testimonialsTitle || "Students & Parents Love Sankalp Academy"}
        </h2>
        <p className="mt-3 text-center text-slate-700">
          {site.testimonialsSubtitle || "Real feedback from our students and their families"}
        </p>
      </motion.div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, idx) => (
          <motion.article
            key={`${t.name}-${idx}`}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.07, duration: 0.4 }}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card"
          >
            <p className="text-sm font-bold tracking-[0.05em] text-amber-500">{stars(t.rating)}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-800">
              &quot;{t.quote}&quot;
            </p>
            <div className="mt-5 flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-[#c23b2a] text-center text-sm font-bold leading-9 text-white">
                {t.name?.charAt(0)?.toUpperCase() || "S"}
              </div>
              <div>
                <p className="font-display text-sm font-bold text-slate-900">{t.name}</p>
                <p className="text-xs text-slate-600">{t.role}</p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
