"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useSiteData } from "./SiteProvider";
import { GradientLink } from "./ui/GradientLink";
import EnrollIcon from "./ui/EnrollIcon";
import { IMG_TEACHER_SUPPORTING_STUDENT } from "@/lib/brand-images";
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const { site } = useSiteData();
  const hero = site.hero || {};
  const trustPoints = hero.trustPoints || ["Free Demo Class", "Max 15 per batch", "4.8+ Parent Rating"];
  const metrics = hero.metrics || [
    { value: "500+", label: "Students mentored" },
    { value: "10+", label: "Years experience" },
    { value: "4.8", label: "Parent rating" },
    { value: "15", label: "Students per batch" },
  ];
  return (
    <section className="relative overflow-hidden border-b border-slate-200">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#b23626]/95 via-[#c23b2a]/90 to-[#8f2b1f]/90" />
      <motion.div
        className="pointer-events-none absolute left-1/2 top-24 h-64 w-64 -translate-x-1/2 rounded-full bg-white/10 blur-[80px]"
        animate={{ scale: [1, 1.08, 1], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr,min(44%,28rem)] lg:items-start lg:gap-12 xl:gap-16">
          <div className="lg:col-start-1 lg:row-start-1">
            <motion.p
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="font-display mb-6 text-2xl font-extrabold uppercase tracking-[0.14em] text-white sm:mb-8 sm:text-3xl md:text-4xl"
            >
              <span>{site.name}</span>
            </motion.p>
            <motion.p
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="text-xs font-semibold uppercase tracking-[0.2em] text-red-100/90"
            >
              Delhi · Kirari · Smart classrooms
            </motion.p>
            <motion.h1
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="font-display mt-4 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              {hero.headline || "Your Child's Journey to IIT, Top Colleges & Govt Jobs Starts Here"}
            </motion.h1>
            <motion.p
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="mt-6 max-w-2xl text-base leading-relaxed text-red-50/95 sm:text-lg"
            >
              {hero.subline ||
                "CBSE (Nursery-12) · JEE Preparation · Government Exams · Small batches · Expert faculty"}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[16/10] w-full max-w-xl overflow-hidden rounded-2xl ring-1 ring-white/15 shadow-2xl shadow-black/20 lg:hidden"
          >
            <Image
              src={IMG_TEACHER_SUPPORTING_STUDENT}
              alt="Teacher supporting students during a lesson"
              fill
              className="object-cover object-[center_22%] scale-110"
              sizes="(max-width: 1024px) 100vw, 32rem"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:col-start-2 lg:row-start-1 lg:row-span-4 lg:block lg:self-center"
          >
            <div className="relative aspect-[4/3] w-full max-w-2xl overflow-hidden rounded-2xl ring-1 ring-white/[0.08] shadow-2xl shadow-violet-950/40 lg:max-w-none">
              <Image
                src={IMG_TEACHER_SUPPORTING_STUDENT}
                alt="Teacher supporting students during a lesson"
                fill
                className="object-cover object-[center_22%] scale-110"
                sizes="(max-width: 1024px) 100vw, 28rem"
                priority
              />
            </div>
          </motion.div>

          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="lg:col-start-1 lg:row-start-2 mt-2 flex flex-wrap items-center gap-3 sm:gap-4 lg:mt-0"
          >
            <GradientLink href="/contact">{hero.primaryCta || "Book Free Demo Class"}</GradientLink>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-xl border border-white/60 bg-transparent px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/10"
              aria-label="Enroll now"
            >
              <EnrollIcon className="h-5 w-5 shrink-0 text-white" />
              {hero.secondaryCta || "Admission Enquiry"}
            </motion.a>
            <p className="text-xs font-semibold text-red-100/90">
              {trustPoints.map((point) => `✓ ${point}`).join(" · ")}
            </p>
          </motion.div>

          <motion.div
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="lg:col-start-1 lg:row-start-3 grid gap-4 sm:grid-cols-3"
          >
            {(site.stats || []).map((s, idx) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 + idx * 0.1, duration: 0.45 }}
                whileHover={{
                  y: -4,
                  transition: { type: "spring", stiffness: 400, damping: 20 },
                }}
                className="rounded-2xl border border-white/20 bg-white/10 p-6 transition-shadow duration-300"
              >
                <p className="font-display text-3xl font-bold text-white">{s.value}</p>
                <p className="mt-1 text-sm font-medium text-red-100">{s.label}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85, duration: 0.6 }}
            className="lg:col-start-1 lg:row-start-4 mt-6 max-w-2xl rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm leading-relaxed text-red-100 lg:mt-0"
          >
            {hero.badge || "Trusted by 500+ families in Delhi · 10+ years of excellence"}
          </motion.p>
        </div>
      </div>
      <div className="bg-[#161b22] py-8 text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 text-center sm:grid-cols-4 sm:gap-6 sm:px-6">
          {metrics.map((item) => (
            <div key={item.label} className="min-w-0 px-1">
              <p className="font-display text-3xl font-extrabold leading-none sm:text-4xl">{item.value}</p>
              <p className="mt-2 text-[10px] uppercase leading-snug tracking-[0.1em] text-slate-300 sm:text-xs sm:tracking-[0.12em]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
