"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useSiteData } from "./SiteProvider";
import PricingPill from "./ui/PricingPill";
import { IMG_STUDENTS_STUDYING } from "@/lib/brand-images";

function BookIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z" />
      <path d="M20 19H6.5A2.5 2.5 0 0 0 4 21" />
    </svg>
  );
}

function TargetIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <circle cx="12" cy="12" r="7" />
      <circle cx="12" cy="12" r="3" />
      <path d="M21 3l-6.5 6.5" />
      <path d="M21 3h-4.5M21 3v4.5" />
    </svg>
  );
}

function BuildingIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <path d="M3 21h18M5 21V9l7-4 7 4v12M9 21v-7h6v7" />
      <path d="M8 11h.01M12 11h.01M16 11h.01" />
    </svg>
  );
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const card = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Courses() {
  const { site, courses } = useSiteData();
  const examIcons = [
    { key: "cbse", label: "CBSE", sub: "Nursery - 12", Icon: BookIcon, color: "text-sky-600" },
    {
      key: "jee",
      label: "JEE Main",
      sub: "& Advanced",
      Icon: TargetIcon,
      color: "text-fuchsia-600",
    },
    {
      key: "govt",
      label: "Govt Exams",
      sub: "SSC, Banking, etc.",
      Icon: BuildingIcon,
      color: "text-slate-700",
    },
  ];

  return (
    <section className="border-y border-slate-200 bg-white px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
              Exams We Prepare For
            </h2>
            <p className="mt-3 max-w-xl text-slate-700">
              Structured programs for every stage, from school to competitive exams.
            </p>
          </div>
          <motion.div whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 400 }}>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#b23626] hover:text-[#8f2b1f]"
            >
              View all courses →
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mt-8 grid gap-4 sm:grid-cols-3"
        >
          {examIcons.map(({ key, label, sub, Icon, color }) => (
            <div key={key} className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-card">
              <div className={`mx-auto mb-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 ${color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <p className="text-sm font-bold text-slate-900">{label}</p>
              <p className="text-xs font-medium text-slate-600">{sub}</p>
            </div>
          ))}
        </motion.div>

        <div className="mt-12">
          <h3 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">Our Courses</h3>
        </div>

        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {courses.map((c) => (
            <motion.li key={c.id} variants={card}>
              <Link href={`/courses/${c.id}`} className="block h-full">
                <motion.article
                  whileHover={{
                    y: -8,
                    transition: { type: "spring", stiffness: 400, damping: 25 },
                  }}
                  className="shadow-card flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-0 transition-shadow duration-300 hover:shadow-card-hover"
                >
                  <div className="bg-gradient-to-r from-[#c23b2a] to-[#a63224] p-5 text-white">
                    <h3 className="font-display text-lg font-bold">{c.title}</h3>
                  </div>
                  <div className="p-6">
                    <PricingPill
                      accent="from-[#c23b2a] to-[#a63224]"
                      badge={c.pricing.badge}
                      suffix={c.pricing.suffix}
                    />
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">{c.blurb}</p>
                    <p className="mt-4 text-xs font-medium text-slate-600">{c.duration}</p>
                    <p className="mt-4 text-sm font-bold text-[#b23626] transition-colors hover:text-[#8f2b1f]">
                      Enroll now
                    </p>
                  </div>
                </motion.article>
              </Link>
            </motion.li>
          ))}
        </motion.ul>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.5 }}
          className="relative mt-14 h-56 w-full overflow-hidden rounded-2xl ring-1 ring-slate-200 sm:h-64"
        >
          <Image
            src={IMG_STUDENTS_STUDYING}
            alt="Students learning together in an academic setting"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1152px) 100vw, 72rem"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
