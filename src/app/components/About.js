"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useSiteData } from "./SiteProvider";
import { IMG_TEACHER_SUPPORTING_STUDENT } from "@/lib/brand-images";

export default function About() {
  const { site } = useSiteData();
  const whyChoose = site.whyChoose || [
    { title: "Small Batches (Max 15)", text: "Personal attention for every student." },
    { title: "Concept-First Teaching", text: "Clear fundamentals before advanced problems." },
    { title: "Weekly Tests & Feedback", text: "Regular assessment with parent updates." },
    { title: "Doubt Support", text: "24/7 doubt sessions and revision support." },
  ];
  return (
    <section className="relative mx-auto max-w-6xl bg-white px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="font-display text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          {site.whyChooseTitle || "Why 500+ Families Chose Sankalp Academy"}
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((b, idx) => (
            <article key={b.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
              <p className="text-xs font-bold tracking-[0.1em] text-[#c23b2a]">0{idx + 1}</p>
              <h3 className="mt-2 font-display text-lg font-bold text-slate-900">{b.title}</h3>
              <p className="mt-2 text-sm text-slate-700">{b.text}</p>
            </article>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="mt-16 max-w-3xl"
      >
        <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
          About {site.name}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-slate-700">
          Under Rathore Sir, we have built a results-focused coaching culture with concept
          clarity, discipline, and measurable outcomes for every learner.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.55 }}
        className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-2xl ring-1 ring-slate-200 sm:aspect-[2.2/1]"
      >
        <Image
          src={IMG_TEACHER_SUPPORTING_STUDENT}
          alt="Teacher supporting students in the classroom"
          fill
          className="object-cover object-[center_20%]"
          sizes="(max-width: 1152px) 100vw, 72rem"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.45 }}
        className="mx-auto mt-10 max-w-3xl"
      >
        <ul className="grid gap-3 sm:grid-cols-2">
          {(site.features || []).map((f) => (
            <li
              key={f}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800"
            >
              <span className="mt-0.5 text-[#c23b2a]">✓</span>
              {f}
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
