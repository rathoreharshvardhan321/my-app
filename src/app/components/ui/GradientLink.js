"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const basePrimary =
  "relative inline-flex items-center justify-center overflow-hidden rounded-xl px-6 py-3 text-sm font-semibold text-white transition-shadow duration-300";
const primaryClasses =
  `${basePrimary} bg-gradient-to-r from-[#d64b33] to-[#b23626] shadow-lg shadow-red-500/25 hover:shadow-xl hover:shadow-red-500/30`;

const secondaryClasses =
  "inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-all duration-300 hover:border-red-300 hover:bg-red-50 hover:text-red-700";

export function GradientLink({
  href,
  children,
  variant = "primary",
  className = "",
}) {
  const cls = variant === "primary" ? primaryClasses : secondaryClasses;
  return (
    <motion.span
      className="inline-flex"
      whileHover={{ scale: 1.03, y: -1 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      <Link href={href} className={`group relative ${cls} ${className}`}>
        {variant === "primary" && (
          <span
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            aria-hidden
          />
        )}
        <span className="relative z-10">{children}</span>
      </Link>
    </motion.span>
  );
}
