"use client";

import { motion } from "framer-motion";
import { useSiteData } from "./SiteProvider";

export default function Faculty() {
  const { site } = useSiteData();
  const faculty = site.faculty || [];

  if (!faculty.length) return null;

  return (
    <section className="mx-auto max-w-6xl bg-white px-4 py-16 sm:px-6 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        <h2 className="font-display text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          {site.facultyTitle || "Expert Faculty"}
        </h2>
      </motion.div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {faculty.map((member, idx) => (
          <motion.article
            key={`${member.name}-${idx}`}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05, duration: 0.35 }}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card"
          >
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-[#c23b2a] text-center text-sm font-bold leading-9 text-white">
                {member.name?.charAt(0)?.toUpperCase() || "F"}
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">{member.name}</h3>
                <p className="text-sm font-semibold text-[#c23b2a]">{member.role}</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-700">{member.speciality}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
