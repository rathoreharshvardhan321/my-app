"use client";

import { motion } from "framer-motion";
import { useSiteData } from "./SiteProvider";

export default function CourseFaculty() {
  const { site } = useSiteData();
  const entries = site.courseFaculty || [];

  if (!entries.length) return null;

  return (
    <section className="border-y border-slate-200 bg-slate-50/70 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {site.courseFacultyTitle || "Class-wise faculty allocation"}
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Subject-wise teaching responsibility for each class group.
          </p>
        </motion.div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
          <div className="grid grid-cols-1 gap-px bg-slate-200 text-sm sm:grid-cols-[1.1fr,1fr,1.1fr]">
            <div className="bg-slate-100 px-4 py-3 font-semibold text-slate-700">Class group</div>
            <div className="bg-slate-100 px-4 py-3 font-semibold text-slate-700">Subjects</div>
            <div className="bg-slate-100 px-4 py-3 font-semibold text-slate-700">Faculty</div>
            {entries.map((item, idx) => (
              <div key={`${item.level}-${item.subjects}-${idx}`} className="contents">
                <div className="bg-white px-4 py-3 text-slate-800">{item.level}</div>
                <div className="bg-white px-4 py-3 text-slate-700">{item.subjects}</div>
                <div className="bg-white px-4 py-3 font-medium text-[#b23626]">{item.faculty}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
