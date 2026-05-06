"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useSiteData } from "./SiteProvider";
import PricingPill from "./ui/PricingPill";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const card = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function CourseListClient() {
  const { courses } = useSiteData();
  return (
    <motion.ul
      variants={container}
      initial="hidden"
      animate="show"
      className="mt-12 grid gap-6 sm:grid-cols-2"
    >
      {courses.map((c) => (
        <motion.li key={c.id} variants={card}>
          <Link href={`/courses/${c.id}`} className="block h-full">
            <motion.article
              whileHover={{
                y: -6,
                transition: { type: "spring", stiffness: 400, damping: 24 },
              }}
              className="shadow-card flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:border-[#c23b2a]/30 hover:shadow-card-hover"
            >
              <div className="mb-4">
                <PricingPill accent={c.accent} badge={c.pricing.badge} suffix={c.pricing.suffix} />
              </div>
              <h2 className="font-display text-xl font-bold text-slate-900">{c.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-700">
                {c.blurb}
              </p>
              <p className="mt-4 text-xs text-slate-600">{c.duration}</p>
              <p className="mt-4 text-sm font-bold text-[#b23626] hover:text-[#8f2b1f]">
                Open program →
              </p>
            </motion.article>
          </Link>
        </motion.li>
      ))}
    </motion.ul>
  );
}
